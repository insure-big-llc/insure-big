/**
 * Gate for the quote forms (src/config/forms.js, src/lib/lead-handler.js and the
 * built /get-a-quote page). Runs as part of `npm run verify`.
 *
 *   1. The field definitions are sane: unique names per form, every select has
 *      options, every step has a title.
 *   2. The validator accepts a good personal and business lead and rejects bad
 *      ones, field by field.
 *   3. The /api/lead handler, run against a fake fetch: rejects other origins and
 *      other methods, silently drops honeypot and too fast posts (and never
 *      forwards them), forwards a good lead exactly once with the secret and the
 *      consent record, retries once on a 5xx, and reports a 502 when n8n is down.
 *   4. The built page: both forms, every field name, the /api/lead action, the
 *      honeypot, and no trace of Jotform anywhere in dist.
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { QUOTE_FORMS, FORMS, allFields, validateSubmission, validateField, validateFields, isVisible, formSchema, allowedOrigin, formatPhone, CONSENT } from '../src/config/forms.js';
import { SERVICE_FORMS } from '../src/config/forms-service.js';
import { handleLead } from '../src/lib/lead-handler.js';
import { QR_TARGETS, QR_ALL, qrShortUrl, qrDestination, qrFile } from '../src/config/qr.js';
import { AGENTS, AGENT_CODE_RE, agentByCode } from '../src/config/agents.js';
import jsQR from 'jsqr';
import sharp from 'sharp';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const errors = [];
const fail = (m) => errors.push(m);
const notes = [];

// ── 1. Definitions ───────────────────────────────────────────────────────────
for (const [type, form] of Object.entries(QUOTE_FORMS)) {
  const seen = new Set();
  if (form.steps.length < 2) fail(`${type}: needs at least two steps`);
  for (const step of form.steps) {
    if (!step.title) fail(`${type}: a step has no title`);
    for (const f of step.fields) {
      if (seen.has(f.name)) fail(`${type}: duplicate field name "${f.name}"`);
      seen.add(f.name);
      if ((f.type === 'select' || f.type === 'radio' || f.type === 'checkbox-group') && !f.options?.length) {
        fail(`${type}.${f.name}: choice field without options`);
      }
      if (!f.label) fail(`${type}.${f.name}: no label`);
    }
  }
  for (const need of ['fullName', 'email', 'phone', 'lines']) {
    if (!seen.has(need)) fail(`${type}: required field "${need}" is missing`);
  }
}
if (formatPhone('8165550100') !== '(816) 555-0100') fail('formatPhone does not format a 10 digit number');

// ── 2. Validator ─────────────────────────────────────────────────────────────
const goodPersonal = {
  fullName: 'Sarah Chen', email: 'sarah@example.com', phone: '(816) 555-0100',
  lines: ['Home', 'Auto'], street: '16 SE 3rd St', city: "Lee's Summit", state: 'mo', zip: '64063',
};
const goodBusiness = {
  businessName: 'Chen Landscaping LLC', entityType: 'LLC', natureOfBusiness: 'Landscaping', ownerNames: 'Sarah Chen',
  fullName: 'Sarah Chen', email: 'sarah@chenlandscaping.com', phone: '8165550100',
  street: '200 NE 91st St', city: 'Kansas City', state: 'MO', zip: '64155', lines: ['General Liability'],
};
{
  const p = validateSubmission('personal', goodPersonal);
  if (!p.ok) fail(`a good personal lead was rejected: ${JSON.stringify(p.errors)}`);
  else if (p.clean.state !== 'MO' || p.clean.phone !== '(816) 555-0100') fail('personal lead was not normalised (state, phone)');
  const b = validateSubmission('business', goodBusiness);
  if (!b.ok) fail(`a good business lead was rejected: ${JSON.stringify(b.errors)}`);
  else if (b.clean.phone !== '(816) 555-0100') fail('business phone was not normalised');
}
const mustReject = [
  ['personal', { ...goodPersonal, email: 'not-an-email' }, 'email'],
  ['personal', { ...goodPersonal, phone: '12345' }, 'phone'],
  ['personal', { ...goodPersonal, lines: [] }, 'lines'],
  ['personal', { ...goodPersonal, lines: ['Yacht'] }, 'lines'],
  ['personal', { ...goodPersonal, zip: 'ABCDE' }, 'zip'],
  ['personal', { ...goodPersonal, state: 'Missouri' }, 'state'],
  ['personal', { ...goodPersonal, fullName: '' }, 'fullName'],
  ['personal', { ...goodPersonal, dob: '2024-01-01' }, 'dob'],
  ['personal', { ...goodPersonal, comments: 'x'.repeat(1600) }, 'comments'],
  ['business', { ...goodBusiness, entityType: 'Cult' }, 'entityType'],
  ['business', { ...goodBusiness, businessName: '' }, 'businessName'],
  ['business', { ...goodBusiness, fein: '123' }, 'fein'],
  ['business', { ...goodBusiness, businessStartYear: '1066' }, 'businessStartYear'],
];
for (const [type, data, field] of mustReject) {
  const r = validateSubmission(type, data);
  if (r.ok || !r.errors[field]) fail(`${type}: bad ${field} was accepted`);
}
if (validateSubmission('mystery', goodPersonal).ok) fail('an unknown form type was accepted');
if (!validateSubmission('personal', { ...goodPersonal, dob: '' }).ok) fail('an empty date of birth must be allowed');
if (!validateSubmission('business', { ...goodBusiness, fein: '' }).ok) fail('an empty FEIN must be allowed');
for (const o of ['https://insure-big.com', 'https://www.insure-big.com', 'https://insurebig.netlify.app', 'https://deploy-preview-3--insurebig.netlify.app']) {
  if (!allowedOrigin(o)) fail(`origin ${o} should be allowed`);
}
for (const o of ['https://evil.example', 'https://insure-big.com.evil.example', '', 'null']) {
  if (allowedOrigin(o)) fail(`origin "${o}" should be refused`);
}

// ── 3. Handler against a fake n8n ────────────────────────────────────────────
const SECRET = 'test-secret';
const URL_N8N = 'https://n8n.invalid/webhook/lead';
const URL_SERVICE = 'https://n8n.invalid/webhook/service';
function makeFetch(plan) {
  const calls = [];
  const impl = async (url, init) => {
    calls.push({ url, init });
    const next = plan[Math.min(calls.length - 1, plan.length - 1)];
    if (next === 'network') throw new Error('down');
    return new Response('{}', { status: next });
  };
  return { impl, calls };
}
const post = (body, { origin = 'https://insure-big.com', method = 'POST', type = 'application/json' } = {}) =>
  new Request('https://insure-big.com/api/lead', {
    method,
    headers: { 'Content-Type': type, ...(origin ? { Origin: origin } : {}) },
    body: method === 'GET' ? undefined : type.includes('json') ? JSON.stringify(body) : new URLSearchParams(body).toString(),
  });
const T0 = 1_800_000_000_000;
const run = async (req, plan = [200], extra = {}) => {
  const f = makeFetch(plan);
  const res = await handleLead(req, {
    webhookUrl: URL_N8N, serviceWebhookUrl: URL_SERVICE, webhookSecret: SECRET, ip: '203.0.113.9', fetchImpl: f.impl,
    now: () => T0, rand: () => 0.5, log: () => {}, ...extra,
  });
  return { res, calls: f.calls };
};
const lead = { formType: 'personal', renderedAt: T0 - 60_000, consent: true, pageFrom: '/personal-insurance/home', utm_source: 'google', ...goodPersonal };

// Agent credit: registry sanity, and what the handler does with a code.
{
  const seenIds = new Set();
  const seenCodes = new Set();
  const slugs = new Set(QR_TARGETS.map((q) => q.slug));
  for (const a of AGENTS) {
    if (!a.id || !a.name) fail('agents: every agent needs an id and a name');
    if (seenIds.has(a.id)) fail(`agents: duplicate id "${a.id}"`);
    if (seenCodes.has(a.code)) fail(`agents: duplicate code "${a.code}"`);
    seenIds.add(a.id);
    seenCodes.add(a.code);
    if (!AGENT_CODE_RE.test(a.code)) fail(`agents: the code for ${a.id} must be 4 characters from a-h j k m n p-z 2-9`);
    if (slugs.has(a.code)) fail(`agents: the code "${a.code}" clashes with a QR address`);
  }
  if (agentByCode(' ' + AGENTS[0].code.toUpperCase() + ' ')?.id !== AGENTS[0].id) fail('agents: a code must be found whatever its case and spaces');
  for (const bad of ['', 'nope', AGENTS[0].id, 'zzzz', '0000', null, undefined, 42, AGENTS[0].code + 'x']) {
    if (agentByCode(bad)) fail(`agents: "${bad}" must not credit anyone`);
  }

  const first = AGENTS[0];
  const credited = await run(post({ ...lead, agent: first.code }));
  const cs = credited.calls[0] && JSON.parse(credited.calls[0].init.body);
  if (credited.res.status !== 200 || cs?.meta?.agent?.id !== first.id || cs?.meta?.agent?.name !== first.name) fail('agent: a known code must be credited by id and name');
  if (cs && (cs.meta.agentRaw !== '' || JSON.stringify(cs.lead).includes(first.code))) fail('agent: a known code must not leak into the lead fields or the raw field');
  if (cs && cs.meta.agent && Object.keys(cs.meta.agent).sort().join() !== 'id,name') fail('agent: only the id and name go to n8n, never the code or a webhook');

  for (const wrong of ['dillon', 'ZZZZ', 'x'.repeat(40)]) {
    const r = await run(post({ ...lead, agent: wrong }));
    const s = r.calls[0] && JSON.parse(r.calls[0].init.body);
    if (r.res.status !== 200 || r.calls.length !== 1) fail(`agent: a wrong code "${wrong.slice(0, 8)}" must not stop the lead`);
    if (s && (s.meta.agent !== null || s.meta.agentRaw !== wrong.slice(0, 12))) fail(`agent: a wrong code "${wrong.slice(0, 8)}" must credit nobody and be kept short as raw`);
  }
  const none = await run(post(lead));
  const ns = none.calls[0] && JSON.parse(none.calls[0].init.body);
  if (!ns || ns.meta.agent !== null || ns.meta.agentRaw !== '') fail('agent: no code must mean no credit and an empty raw value');
}

{
  const ok = await run(post(lead));
  const body = await ok.res.json().catch(() => ({}));
  if (ok.res.status !== 200 || !body.ok || !/^BIG-/.test(body.ref ?? '')) fail(`good lead: expected 200 with a BIG- reference, got ${ok.res.status} ${JSON.stringify(body)}`);
  if (ok.calls.length !== 1) fail(`good lead: forwarded ${ok.calls.length} times, expected 1`);
  else {
    const c = ok.calls[0];
    if (c.url !== URL_N8N) fail('good lead: forwarded to the wrong URL');
    if (c.init.headers['X-Lead-Secret'] !== SECRET) fail('good lead: the shared secret header is missing');
    const sent = JSON.parse(c.init.body);
    if (sent.type !== 'personal' || sent.lead.email !== goodPersonal.email) fail('good lead: payload is missing the lead');
    if (sent.consent?.given !== true || sent.consent?.version !== CONSENT.version || !sent.consent?.text) fail('good lead: the consent record is missing');
    if (sent.meta?.pageFrom !== '/personal-insurance/home' || sent.meta?.utm?.source !== 'google') fail('good lead: attribution is missing');
    if (sent.ref !== body.ref) fail('good lead: the reference sent to n8n differs from the one returned');
  }

  const noConsent = await run(post({ ...lead, consent: false }));
  const nc = noConsent.calls[0] && JSON.parse(noConsent.calls[0].init.body);
  if (!nc || nc.consent.given !== false || nc.consent.text !== '') fail('unticked consent must be recorded as not given, with no text');

  const wrongOrigin = await run(post(lead, { origin: 'https://evil.example' }));
  if (wrongOrigin.res.status !== 403 || wrongOrigin.calls.length) fail('another origin must get 403 and never reach n8n');
  const noOrigin = await run(post(lead, { origin: '' }));
  if (noOrigin.res.status !== 403 || noOrigin.calls.length) fail('a request with no origin must get 403');
  const get = await run(post(null, { method: 'GET' }));
  if (get.res.status !== 405) fail('GET must get 405');

  const honey = await run(post({ ...lead, hp_website: 'http://spam.example' }));
  if (honey.res.status !== 200 || honey.calls.length) fail('honeypot posts must look successful and must not be forwarded');
  const fast = await run(post({ ...lead, renderedAt: T0 - 800 }));
  if (fast.res.status !== 200 || fast.calls.length) fail('too fast posts must look successful and must not be forwarded');

  const bad = await run(post({ ...lead, email: 'nope' }));
  const badBody = await bad.res.json().catch(() => ({}));
  if (bad.res.status !== 422 || !badBody.errors?.email || bad.calls.length) fail('an invalid lead must get 422 with the field error and not be forwarded');

  const retry = await run(post(lead), [503, 200]);
  if (retry.res.status !== 200 || retry.calls.length !== 2) fail(`a 5xx from n8n must be retried once (calls: ${retry.calls.length}, status ${retry.res.status})`);
  const down = await run(post(lead), [500, 500]);
  if (down.res.status !== 502 || down.calls.length !== 2) fail(`n8n down must give 502 after one retry (status ${down.res.status}, calls ${down.calls.length})`);
  const rejected = await run(post(lead), [401]);
  if (rejected.res.status !== 502 || rejected.calls.length !== 1) fail('a 4xx from n8n must give 502 without a retry');

  const noEnv = await run(post(lead), [200], { webhookUrl: '', webhookSecret: '' });
  if (noEnv.res.status !== 500) fail('a missing webhook configuration must give 500, not a false success');

  const formPost = await run(post({ ...lead, lines: 'Home', consent: 'true' }, { type: 'application/x-www-form-urlencoded' }));
  const loc = formPost.res.headers.get('location') ?? '';
  if (formPost.res.status !== 303 || !loc.startsWith('/quote-received?ref=BIG-')) fail(`a plain form post must redirect to /quote-received, got ${formPost.res.status} ${loc}`);

  const biz = await run(post({ formType: 'business', renderedAt: T0 - 60_000, ...goodBusiness }));
  if (biz.res.status !== 200 || JSON.parse(biz.calls[0]?.init.body ?? '{}').type !== 'business') fail('a good business lead must forward as type business');
}

// ── 4. The built page ────────────────────────────────────────────────────────
function walk(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir)) {
    const full = join(dir, e);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (/\.(html|js|css|txt|xml|json)$/.test(e) || e === '_headers') out.push(full);
  }
  return out;
}
const page = join(DIST, 'get-a-quote.html');
if (!existsSync(page)) fail('dist/get-a-quote.html is missing');
else {
  const html = readFileSync(page, 'utf8');
  for (const type of Object.keys(QUOTE_FORMS)) {
    if (!new RegExp(`<form[^>]*data-type="${type}"`).test(html)) fail(`/get-a-quote: the ${type} form is missing`);
    for (const f of allFields(type)) {
      if (!html.includes(`name="${f.name}"`)) fail(`/get-a-quote: field "${f.name}" is missing from the ${type} form`);
    }
  }
  if ((html.match(/action="\/api\/lead"/g) || []).length !== Object.keys(QUOTE_FORMS).length) fail('/get-a-quote: every form must post to /api/lead');
  if ((html.match(/name="hp_website"/g) || []).length !== Object.keys(QUOTE_FORMS).length) fail('/get-a-quote: every form needs the honeypot');
  if (!html.includes('method="post"')) fail('/get-a-quote: forms must use method="post"');
  if (/id="quote-bar"/.test(html)) fail('/get-a-quote: the sticky call bar must be hidden on the quote page');
}
for (const needed of ['quote-received.html']) {
  if (!existsSync(join(DIST, needed))) fail(`dist/${needed} is missing`);
}
const qr = join(DIST, 'quote-received.html');
if (existsSync(qr) && !/name="robots" content="noindex/.test(readFileSync(qr, 'utf8'))) fail('/quote-received must be noindex');

let jot = 0;
for (const file of walk(DIST)) {
  if (/jotform/i.test(readFileSync(file, 'utf8'))) {
    jot += 1;
    fail(`Jotform is still referenced in ${file.slice(DIST.length)}`);
  }
}
for (const slug of ['home', 'auto']) {
  const f = join(DIST, 'personal-insurance', `${slug}.html`);
  if (existsSync(f)) {
    const html = readFileSync(f, 'utf8');
    if (!/data-quote-cta/.test(html) || !/href="\/get-a-quote\?type=personal&(amp;|#38;)?line=/.test(html)) {
      fail(`/personal-insurance/${slug}: the quote card must link to /get-a-quote with the type and line`);
    }
  }
}

// ── 6. The service forms and the engine behind them ──────────────────────────
{
  // 6a. Every service form is defined sanely.
  for (const [id, form] of Object.entries(SERVICE_FORMS)) {
    const seen = new Set();
    const order = [];
    if (form.id !== id) fail(`${id}: the id inside the form does not match its key`);
    if (form.page !== `/forms/${id}`) fail(`${id}: page must be /forms/${id}`);
    if (!form.route) fail(`${id}: no route (which team gets the lead)`);
    if (!form.title || !form.intro) fail(`${id}: needs a title and an intro`);
    if (!form.success?.title || !form.success?.list?.length) fail(`${id}: needs a success message`);
    if (form.steps.length < 2) fail(`${id}: needs at least two steps`);
    for (const step of form.steps) {
      if (!step.title) fail(`${id}: a step has no title`);
      for (const f of step.fields) {
        if (f.type !== 'heading') {
          if (seen.has(f.name)) fail(`${id}: duplicate field name "${f.name}"`);
          seen.add(f.name);
          order.push(f.name);
          if (!f.label) fail(`${id}.${f.name}: no label`);
          if (['select', 'radio', 'checkbox-group'].includes(f.type) && !f.options?.length) fail(`${id}.${f.name}: choice field without options`);
        }
        if (f.showIf) {
          if (!order.includes(f.showIf.field)) fail(`${id}.${f.name}: showIf points at "${f.showIf.field}", which is not an earlier field`);
          else {
            const parent = allFields(id).find((x) => x.name === f.showIf.field);
            if (f.showIf.equals !== undefined && parent?.options && !parent.options.includes(f.showIf.equals)) fail(`${id}.${f.name}: showIf value "${f.showIf.equals}" is not an option of ${f.showIf.field}`);
          }
          if (f.required && f.type !== 'heading') notes.push(`${id}.${f.name}: required only while shown`);
        }
      }
    }
    for (const g of form.oneOf ?? []) for (const n of g.fields) if (!seen.has(n)) fail(`${id}: oneOf names "${n}", which is not a field`);
    for (const need of ['fullName', 'phone']) if (!seen.has(need)) fail(`${id}: the lead needs a "${need}" field`);
    const schema = formSchema(id);
    const inSchema = new Set(schema.flatMap((s) => s.items.map((i) => i.name)));
    for (const n of seen) if (!inSchema.has(n)) fail(`${id}: field "${n}" is missing from the team email schema`);
  }

  // 6b. Conditions: a hidden field is not required, not validated, and not kept.
  const demo = [
    { name: 'trade', label: 'Trade', type: 'select', options: ['HVAC', 'Roofing'], required: true },
    { name: 'gas', label: 'Gas lines', type: 'radio', options: ['Yes', 'No'], required: true, showIf: { field: 'trade', equals: 'HVAC' } },
    { name: 'gasDetail', label: 'Detail', type: 'text', required: true, showIf: { field: 'gas', equals: 'Yes' } },
    { name: 'amount', label: 'Amount', type: 'number', money: true, max: 5000000 },
    { name: 'ok', label: 'Confirm', type: 'attest', required: true },
  ];
  const by = Object.fromEntries(demo.map((f) => [f.name, f]));
  const v1 = { trade: 'Roofing', gas: '', gasDetail: '', amount: '', ok: 'true' };
  if (Object.keys(validateFields(demo, v1)).length) fail('conditions: a hidden required field must not be asked for');
  const v2 = { trade: 'HVAC', gas: '', gasDetail: '', amount: '', ok: 'true' };
  if (!validateFields(demo, v2).gas) fail('conditions: a shown required field must be asked for');
  const v3 = { trade: 'HVAC', gas: 'Yes', gasDetail: '', amount: '', ok: 'true' };
  if (!validateFields(demo, v3).gasDetail) fail('conditions: a field shown by a shown field must be asked for');
  const v4 = { trade: 'Roofing', gas: 'Yes', gasDetail: '', amount: '', ok: 'true' };
  if (validateFields(demo, v4).gasDetail) fail('conditions: a field under a HIDDEN field must stay hidden even if its parent still holds an old answer');
  if (isVisible(by.gasDetail, v4, by)) fail('isVisible: chain through a hidden parent must be hidden');
  if (!isVisible(by.gasDetail, v3, by)) fail('isVisible: chain through a shown parent must be shown');

  // 6c. Number, money and certification.
  for (const good of ['0', '12', '1,250,000', '$500.50', ' 42 ']) {
    if (validateField(demo[3], good)) fail(`number: "${good}" should be accepted`);
  }
  for (const bad of ['abc', '12a', '1.234', '-5', '9'.repeat(14), '6000000']) {
    if (!validateField(demo[3], bad)) fail(`number: "${bad}" should be refused`);
  }
  if (!validateField(demo[4], '')) fail('attest: an empty required certification must be refused');
  if (!validateField(demo[4], 'maybe')) fail('attest: only "true" counts as ticked');
  if (validateField(demo[4], 'true')) fail('attest: "true" must be accepted');
  if (validateField({ name: 'd', label: 'D', type: 'date', pattern: 'date' }, '2026-13-40') === '') fail('date: an impossible date must be refused');
  if (validateField({ name: 'd', label: 'D', type: 'date', pattern: 'date' }, '2026-12-01') !== '') fail('date: a real date must be accepted');

  // 6d. The referral form, end to end through the validator.
  const goodReferral = { referrerName: 'Pat Lee', referrerEmail: 'pat@example.com', fullName: 'Sam Roe', phone: '816-555-0111', permission: 'true' };
  const r1 = validateSubmission('referral', goodReferral);
  if (!r1.ok) fail(`referral: a good referral was rejected: ${JSON.stringify(r1.errors)}`);
  else if (r1.clean.phone !== '(816) 555-0111') fail('referral: the phone was not formatted');
  const r2 = validateSubmission('referral', { ...goodReferral, referrerEmail: '', referrerPhone: '' });
  if (r2.ok || !r2.errors.referrerPhone) fail('referral: a referrer with no phone and no email must be refused');
  if (!validateSubmission('referral', { ...goodReferral, referrerEmail: '', referrerPhone: '816 555 0100' }).ok) fail('referral: a phone alone must be enough');
  if (validateSubmission('referral', { ...goodReferral, permission: '' }).ok) fail('referral: the permission tick is required');
  if (validateSubmission('referral', { ...goodReferral, phone: '' }).ok) fail('referral: the referred phone is required');
  if (!validateSubmission('referral', { ...goodReferral, email: '' }).ok) fail('referral: the referred email is optional');

  // 6e. The handler with files: a fake upload form is added for the test and removed after.
  FORMS._upload_test = {
    id: '_upload_test', label: 'Test', title: 'Test', route: 'test', page: '/forms/_upload_test',
    upload: { label: 'Files', hint: 'Any.' },
    steps: [{ id: 'a', title: 'A', fields: [{ name: 'fullName', label: 'Name', type: 'text', required: true }, { name: 'phone', label: 'Phone', type: 'tel', pattern: 'phone', required: true }] }],
  };
  const bytes = (...b) => new Uint8Array(b);
  const pdf = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3]);
  const exe = new Uint8Array([0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00, 0x00, 0x00]);
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0]);
  const zipDoc = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00, 0x06, 0x00]);
  const multi = (files, { accept = 'application/json', extra = {} } = {}) => {
    const fd = new FormData();
    fd.append('formType', '_upload_test');
    fd.append('renderedAt', String(T0 - 60_000));
    fd.append('fullName', 'Sam Roe');
    fd.append('phone', '8165550111');
    for (const [k, v] of Object.entries(extra)) fd.append(k, v);
    for (const [name, data] of files) fd.append('files', new File([data], name));
    return new Request('https://insure-big.com/api/lead', { method: 'POST', headers: { Origin: 'https://insure-big.com', Accept: accept }, body: fd });
  };
  const sentOf = (r) => JSON.parse(r.calls[0]?.init.body ?? '{}');
  const bodyOf = async (r) => r.res.json().catch(() => ({}));

  const okFiles = await run(multi([['Dec Page.pdf', pdf], ['photo.png', png], ['Loss runs.docx', zipDoc]]));
  const okBody = await bodyOf(okFiles);
  if (okFiles.res.status !== 200 || !okBody.ok) fail(`uploads: three good files were refused (${okFiles.res.status} ${JSON.stringify(okBody)})`);
  else {
    const s = sentOf(okFiles);
    if (s.files?.length !== 3) fail('uploads: the three files were not forwarded');
    else {
      if (s.files[0].name !== '1-Dec Page.pdf' || s.files[0].type !== 'application/pdf') fail(`uploads: file name or type wrong: ${JSON.stringify({ n: s.files[0].name, t: s.files[0].type })}`);
      if (Buffer.from(s.files[0].data, 'base64').compare(Buffer.from(pdf)) !== 0) fail('uploads: the file bytes changed on the way');
      if (s.files[2].type !== 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') fail('uploads: docx type wrong');
    }
    if (!s.schema?.length || s.route !== 'test' || s.formLabel !== 'Test') fail('payload: schema, route and form label must be sent');
  }
  const spoof = await run(multi([['invoice.pdf', exe]]));
  if (spoof.res.status !== 422 || spoof.calls.length) fail('uploads: a program renamed .pdf must be refused and not forwarded');
  const badExt = await run(multi([['run.exe', pdf]]));
  if (badExt.res.status !== 422 || badExt.calls.length) fail('uploads: a .exe name must be refused even with PDF bytes');
  const macro = await run(multi([['macro.docm', zipDoc]]));
  if (macro.res.status !== 422 || macro.calls.length) fail('uploads: a macro enabled .docm must be refused');
  const mismatch = await run(multi([['photo.jpg', pdf]]));
  if (mismatch.res.status !== 422 || mismatch.calls.length) fail('uploads: a PDF named .jpg must be refused');
  const four = await run(multi([['a.pdf', pdf], ['b.pdf', pdf], ['c.pdf', pdf], ['d.pdf', pdf]]));
  if (four.res.status !== 422 || four.calls.length) fail('uploads: four files must be refused');
  const big = new Uint8Array(4 * 1024 * 1024 + 1000); big.set(pdf);
  const tooBig = await run(multi([['big.pdf', big]]));
  if (tooBig.res.status !== 422 || tooBig.calls.length) fail('uploads: files over 4 MB must be refused');
  const huge = new Uint8Array(6_000_000); huge.set(pdf);
  const hugeReq = multi([['huge.pdf', huge]]);
  const tooHuge = await run(new Request(hugeReq.url, { method: 'POST', headers: { Origin: 'https://insure-big.com', 'Content-Type': hugeReq.headers.get('content-type'), 'content-length': '6100000' }, body: await hugeReq.arrayBuffer() }));
  if (tooHuge.res.status !== 413 || tooHuge.calls.length) fail('uploads: a request over the size limit must get 413');
  const dirty = await run(multi([['..\\..\\etc\\pass wd?.pdf', pdf]]));
  const dn = sentOf(dirty).files?.[0]?.name ?? '';
  if (!/^1-[A-Za-z0-9._ ()-]+\.pdf$/.test(dn) || dn.includes('..') || dn.includes('/') || dn.includes('\\')) fail(`uploads: the file name was not cleaned: "${dn}"`);
  const empty = await run(multi([['empty.pdf', new Uint8Array(0)]]));
  if (empty.res.status !== 200 || sentOf(empty).files?.length) fail('uploads: an empty file part must be ignored, not forwarded');
  const plainPost = await run(multi([['Dec Page.pdf', pdf]], { accept: 'text/html' }));
  const loc2 = plainPost.res.headers.get('location') ?? '';
  if (plainPost.res.status !== 303 || !loc2.startsWith('/quote-received?ref=BIG-') || !loc2.endsWith('&form=_upload_test')) fail(`uploads: a plain multipart post must redirect with the form id, got ${plainPost.res.status} ${loc2}`);
  delete FORMS._upload_test;

  // A form with no upload drops any files it is sent.
  const noUpload = await run(new Request('https://insure-big.com/api/lead', {
    method: 'POST', headers: { Origin: 'https://insure-big.com', Accept: 'application/json' },
    body: (() => { const fd = new FormData(); fd.append('formType', 'referral'); fd.append('renderedAt', String(T0 - 60_000)); for (const [k, v] of Object.entries({ ...goodReferral })) fd.append(k, v); fd.append('files', new File([pdf], 'x.pdf')); return fd; })(),
  }));
  if (noUpload.res.status !== 200 || sentOf(noUpload).files?.length) fail('uploads: a form without an upload must drop files it is sent');
  const ref = sentOf(noUpload);
  if (ref.type !== 'referral' || ref.route !== 'referral' || ref.lead.fullName !== 'Sam Roe' || !ref.attestations?.[0]?.given) fail('referral: the payload is missing the type, route, lead or attestation');
  if (!ref.schema?.some((s) => s.items.some((i) => i.name === 'referrerName'))) fail('referral: the schema must list the referrer');

  // Routing: quote forms go to the quote workflow, service forms to the service workflow, and a
  // service form with no service address is refused rather than sent to the quote workflow.
  const toQuote = await run(post({ formType: 'personal', renderedAt: T0 - 60_000, ...goodPersonal }));
  if (toQuote.calls[0]?.url !== URL_N8N) fail('routing: a quote form must go to the quote workflow');
  const toService = await run(new Request('https://insure-big.com/api/lead', { method: 'POST', headers: { Origin: 'https://insure-big.com', 'Content-Type': 'application/json' }, body: JSON.stringify({ formType: 'referral', renderedAt: T0 - 60_000, ...goodReferral }) }));
  if (toService.calls[0]?.url !== URL_SERVICE) fail('routing: a service form must go to the service workflow');
  const noService = await run(new Request('https://insure-big.com/api/lead', { method: 'POST', headers: { Origin: 'https://insure-big.com', 'Content-Type': 'application/json' }, body: JSON.stringify({ formType: 'referral', renderedAt: T0 - 60_000, ...goodReferral }) }), [200], { serviceWebhookUrl: '' });
  if (noService.res.status !== 500 || noService.calls.length) fail('routing: a service form with no service address must be refused (500), never sent to the quote workflow');

  // The schema marks the sensitive fields, so the team email can leave them out.
  const wcSchema = formSchema('workers-comp').flatMap((s) => s.items);
  if (!wcSchema.find((i) => i.name === 'fein')?.sensitive) fail('schema: FEIN must be marked sensitive');
  if (formSchema('restaurant').flatMap((s) => s.items).filter((i) => i.sensitive).map((i) => i.name).join() !== 'fein') fail('schema: only FEIN is sensitive on the restaurant form');

  // An unknown form id is refused, including inherited object names.
  for (const id of ['__proto__', 'constructor', 'toString', 'nope']) {
    const r = await run(post({ formType: id, renderedAt: T0 - 60_000, fullName: 'A', phone: '8165550111' }));
    if (r.res.status !== 422 || r.calls.length) fail(`handler: formType "${id}" must be refused`);
  }

  // 6e1. The home replacement cost review keeps the Jotform's rules and adds the contact details.
  {
    const base = {
      street: '303 SW Market St', city: "Lee's Summit", state: 'MO', zip: '64063', mailingSame: 'Yes',
      yearBuilt: '1998', sqft: '2450', stories: '2', bedrooms: '4', baths: '2.5', basement: 'About 50% finished',
      construction: 'Wood frame', exteriorMaterial: ['Brick', 'Vinyl'], roofType: 'Shingle', roofAge: '8', garage: '2 cars',
      pool: 'No', fenced: 'Yes', detached: 'No', floors: ['Carpet', 'Hardwood'], claims5yr: 'No',
      fullName: 'Pat Lee', email: 'pat@example.com', phone: '8165550111', preferredContact: 'Email',
    };
    const good = validateSubmission('home-valuation', base);
    if (!good.ok) fail(`home-valuation: a good review was rejected: ${JSON.stringify(good.errors)}`);
    const check = (extra, field, why) => { const r = validateSubmission('home-valuation', { ...base, ...extra }); if (r.ok || !r.errors[field]) fail(`home-valuation: ${why}`); };
    check({ mailingSame: 'No' }, 'mailStreet', 'a different mailing address must ask for it');
    if (!validateSubmission('home-valuation', { ...base, mailingSame: 'Yes', mailStreet: '' }).ok) fail('home-valuation: the same mailing address must not ask for one');
    check({ roofType: 'Other' }, 'roofTypeOther', 'an Other roof must ask for a description');
    const pool = validateSubmission('home-valuation', { ...base, pool: 'No', poolSqft: '325', poolScreened: 'Yes' });
    if (!pool.ok || pool.clean.poolSqft !== '' || pool.clean.poolScreened !== '') fail('home-valuation: pool answers must be dropped when there is no pool');
    const det = validateSubmission('home-valuation', { ...base, detached: 'No', detachedValue: '9000' });
    if (det.clean.detachedValue !== '') fail('home-valuation: a detached structure value must be dropped when there are none');
    check({ yearBuilt: '1750' }, 'yearBuilt', 'a year before 1800 must be refused');
    check({ yearBuilt: String(new Date().getFullYear() + 3) }, 'yearBuilt', 'a year more than two ahead must be refused');
    if (!validateSubmission('home-valuation', { ...base, yearBuilt: String(new Date().getFullYear() + 1) }).ok) fail('home-valuation: a home finished next year must be accepted');
    check({ sqft: '9999999' }, 'sqft', 'an absurd size must be refused');
    check({ sqft: '' }, 'sqft', 'the size is required');
    check({ phone: '' }, 'phone', 'the phone is required');
    check({ exteriorMaterial: [] }, 'exteriorMaterial', 'at least one wall material is required');
    check({ floors: [] }, 'floors', 'at least one floor type is required');
    if (allFields('home-valuation').some((f) => ['fein', 'dob'].includes(f.name) || f.sensitive)) fail('home-valuation: it must not collect FEIN or date of birth');
  }

  // 6e1b. The commercial insurance discovery form keeps the paper form's questions and follow up rules.
  {
    const base = {
      businessName: 'Roe Mechanical LLC', street: '200 NE 91st St', city: 'Kansas City', state: 'MO', zip: '64155',
      entityType: 'LLC', businessStartYear: '2015', ownerYears: '12', operations: 'Commercial HVAC service.',
      annualRevenue: '900000', fullTime: '5', partTime: '2', payroll: '300000', has1099: 'No', claims5yr: 'No',
      premises: 'Lease space', workAway: 'Yes', subcontractors: 'No', personalVehicles: 'No', ownedVehicles: 'No', work15ft: 'No',
      fullName: 'Sam Roe', email: 'sam@roemech.com', phone: '8165550111', preferredContact: 'Call',
    };
    const good = validateSubmission('commercial-intake', base);
    if (!good.ok) fail(`commercial-intake: a good form was rejected: ${JSON.stringify(good.errors)}`);
    const needs = (extra, field, why) => { const r = validateSubmission('commercial-intake', { ...base, ...extra }); if (r.ok || !r.errors[field]) fail(`commercial-intake: ${why}`); };
    if (validateSubmission('commercial-intake', { ...base, has1099: 'Yes', count1099: '6' }).clean.count1099 !== '6') fail('commercial-intake: 1099 contractors Yes must keep the approximate number');
    needs({ has1099: 'Yes', count1099: 'many' }, 'count1099', 'the 1099 number must be digits');
    needs({ claims5yr: 'Yes' }, 'claimsDetail', 'claims Yes must require the description');
    needs({ operations: '' }, 'operations', 'the operations description is required');
    needs({ premises: '' }, 'premises', 'own or lease is required');
    needs({ phone: '' }, 'phone', 'the phone is required');
    needs({ annualRevenue: 'lots' }, 'annualRevenue', 'revenue must be an amount');
    needs({ yearBuilt: '1750' }, 'yearBuilt', 'a year built before 1800 must be refused');
    if (validateSubmission('commercial-intake', { ...base, has1099: 'No', count1099: '40' }).clean.count1099 !== '') fail('commercial-intake: the 1099 count must be dropped when there are none');
    const none = validateSubmission('commercial-intake', { ...base, premises: 'No physical location', yearBuilt: '1990', sqft: '4000', buildingValue: '500000', sprinkler: 'Yes', contentsValue: '9000' });
    if (!none.ok || none.clean.yearBuilt !== '' || none.clean.sqft !== '' || none.clean.buildingValue !== '' || none.clean.sprinkler !== '' || none.clean.contentsValue !== '') fail('commercial-intake: building and contents answers must be dropped when there is no physical location');
    const lease = validateSubmission('commercial-intake', { ...base, premises: 'Lease space', buildingValue: '500000', sqft: '4000' });
    if (lease.clean.buildingValue !== '' || lease.clean.sqft !== '4000') fail('commercial-intake: a leased space keeps the building details but never the building value');
    const own = validateSubmission('commercial-intake', { ...base, premises: 'Own building', buildingValue: '500000' });
    if (own.clean.buildingValue !== '500000') fail('commercial-intake: an owned building keeps its value');
    const home = validateSubmission('commercial-intake', { ...base, premises: 'Home-based business', contentsValue: '9000', sqft: '1200' });
    if (home.clean.contentsValue !== '9000' || home.clean.sqft !== '') fail('commercial-intake: a home based business keeps contents but not building details');
    const noVeh = validateSubmission('commercial-intake', { ...base, ownedVehicles: 'No', vehicles: '4', drivers: '3', trailers: 'Yes' });
    if (noVeh.clean.vehicles !== '' || noVeh.clean.drivers !== '' || noVeh.clean.trailers !== '') fail('commercial-intake: the commercial auto answers must be dropped when the business owns no vehicles');
    const veh = validateSubmission('commercial-intake', { ...base, ownedVehicles: 'Yes', vehicles: '4', drivers: '3' });
    if (veh.clean.vehicles !== '4' || veh.clean.drivers !== '3') fail('commercial-intake: owned vehicles keeps the commercial auto answers');
    if (validateSubmission('commercial-intake', { ...base, work15ft: 'No', work30ft: 'Yes' }).clean.work30ft !== '') fail('commercial-intake: 30 feet must be dropped unless work above 15 feet');
    if (validateSubmission('commercial-intake', { ...base, subcontractors: 'No', subCois: 'Yes' }).clean.subCois !== '') fail('commercial-intake: the subcontractor certificate answer must be dropped without subcontractors');
    if (validateSubmission('commercial-intake', { ...base, coverages: ['Umbrella'], coverageOther: 'Boat' }).clean.coverageOther !== '') fail('commercial-intake: the other coverage box must be dropped unless Other is ticked');
    if (validateSubmission('commercial-intake', { ...base, coverages: ['Umbrella', 'Other'], coverageOther: 'Boat' }).clean.coverageOther !== 'Boat') fail('commercial-intake: the other coverage box is kept when Other is ticked');
    if (!SERVICE_FORMS['commercial-intake'].upload) fail('commercial-intake: it must take the declarations pages and loss runs upload');
    if (formSchema('commercial-intake').flatMap((s) => s.items).filter((i) => i.sensitive).map((i) => i.name).join() !== 'fein') fail('commercial-intake: only FEIN is sensitive');
    if (allFields('commercial-intake').length < 55) fail('commercial-intake: fewer fields than the paper form had questions');
  }

  // 6e2. The restaurant questionnaire keeps the Jotform's rules.
  {
    const base = {
      businessName: 'Roe Grill LLC', street: '16 SE 3rd St', city: "Lee's Summit", state: 'MO', zip: '64063',
      phone: '8165550111', email: 'sam@roegrill.com', businessStartYear: '2015', ownerYears: '4', locations: '1',
      operations: 'Family restaurant and bar.', grossSales: '1800000', totalEmployees: '32', annualPayroll: '640000',
      businessHours: '11 to 10 daily', maxOccupancy: '140', ownOrLease: 'Lease', tenantImprovements: '90000',
      hadClaims: 'No', desiredEffective: '2027-01-01', certify: 'true', fullName: 'Sam Roe', jobTitle: 'Owner',
    };
    const good = validateSubmission('restaurant', base);
    if (!good.ok) fail(`restaurant: a good questionnaire was rejected: ${JSON.stringify(good.errors)}`);
    const total = allFields('restaurant').length;
    if (total < 95) fail(`restaurant: only ${total} fields, the Jotform had about 96 questions`);
    const needs = (extra, field, why) => {
      const r = validateSubmission('restaurant', { ...base, ...extra });
      if (r.ok || !r.errors[field]) fail(`restaurant: ${why}`);
    };
    needs({ thirdPartyDelivery: 'Yes' }, 'deliveryServices', 'third party delivery Yes must require the services');
    if (!validateSubmission('restaurant', { ...base, thirdPartyDelivery: 'Yes', deliveryServices: ['DoorDash'] }).ok) fail('restaurant: services given, delivery Yes, must pass');
    if (!validateSubmission('restaurant', { ...base, thirdPartyDelivery: 'No', deliveryServices: [] }).ok) fail('restaurant: delivery No must not need services');
    needs({ security: 'Yes' }, 'securityDetails', 'security Yes must require the details');
    needs({ alcoholClaims: 'Yes' }, 'alcoholClaimsDetail', 'alcohol claims Yes must require the explanation');
    needs({ hadClaims: 'Yes' }, 'claimsDetail', 'claims Yes must require the details');
    needs({ ownOrLease: 'Own', tenantImprovements: '' }, 'replacementCost', 'Own must require the replacement cost');
    needs({ ownOrLease: 'Lease', tenantImprovements: '' }, 'tenantImprovements', 'Lease must require the improvements value');
    if (!validateSubmission('restaurant', { ...base, ownOrLease: 'Own', replacementCost: '800000', tenantImprovements: '' }).ok) fail('restaurant: Own with a replacement cost must pass without improvements');
    const own = validateSubmission('restaurant', { ...base, ownOrLease: 'Own', replacementCost: '800000', tenantImprovements: '55' });
    if (own.clean.tenantImprovements !== '') fail('restaurant: a value under a hidden field (lease only) must not be kept');
    if (!validateSubmission('restaurant', { ...base, liquorLicense: 'No', licenseType: 'x' }).ok) fail('restaurant: a hidden license type must be ignored');
    if (validateSubmission('restaurant', { ...base, liquorLicense: 'Yes', licenseType: '' }).ok === false) fail('restaurant: the license type is optional when shown');
    for (const [k, v] of [['grossSales', '12ab'], ['maxOccupancy', ''], ['businessHours', ''], ['ownerYears', ''], ['desiredEffective', ''], ['certify', ''], ['jobTitle', ''], ['hadClaims', '']]) {
      needs({ [k]: v }, k, `${k} must be required`);
    }
    needs({ desiredEffective: '2027-02-31x' }, 'desiredEffective', 'a bad date must be refused');
  }

  // 6e3. The contractor questionnaire: trade follow ups show only for the ticked trade.
  {
    const base = {
      businessName: 'Roe Mechanical LLC', entityType: 'Limited Liability Company (LLC)', street: '16 SE 3rd St', city: "Lee's Summit", state: 'MO', zip: '64063',
      fullName: 'Sam Roe', phone: '8165550111', email: 'sam@roemech.com', operations: 'Heating and cooling service.',
      trades: ['HVAC'], annualReceipts: '900000', annualPayroll: '300000', totalEmployees: '8',
      pctResidential: '70', pctCommercial: '30', pctNew: '20', pctRemodel: '10', pctService: '70',
      largestJob: '60000', avgJob: '4500', maxPlannedJob: '90000', maxHeight: '12', maxDepth: '4', statesWorked: 'MO, KS', outOfState: 'Yes',
    };
    const ok = validateSubmission('contractor', { ...base, hvacResidential: '70', lcLawn: '40' });
    if (!ok.ok) fail(`contractor: a good questionnaire was rejected: ${JSON.stringify(ok.errors)}`);
    else {
      if (ok.clean.hvacResidential !== '70') fail('contractor: an HVAC answer must be kept when HVAC is ticked');
      if (ok.clean.lcLawn !== '') fail('contractor: a landscaping answer must be dropped when landscaping is not ticked');
    }
    const land = validateSubmission('contractor', { ...base, trades: ['Roofing', 'Landscaping or Lawn Care'], lcLawn: '60', hvacResidential: '99' });
    if (land.clean.lcLawn !== '60' || land.clean.hvacResidential !== '') fail('contractor: two trades must show their own follow ups only');
    if (validateSubmission('contractor', { ...base, trades: [] }).ok) fail('contractor: at least one trade is required');
    if (validateSubmission('contractor', { ...base, trades: ['Astronaut'] }).ok) fail('contractor: an unknown trade must be refused');
    if (validateSubmission('contractor', { ...base, pctResidential: '120' }).ok) fail('contractor: a percentage over 100 must be refused');
    if (validateSubmission('contractor', { ...base, hvacResidential: '101' }).ok) fail('contractor: a shown percentage over 100 must be refused');
    if (!validateSubmission('contractor', { ...base, trades: ['Roofing'], hvacResidential: '101' }).ok) fail('contractor: a hidden bad HVAC value must not block the form');
    for (const k of ['annualReceipts', 'maxHeight', 'statesWorked', 'outOfState', 'operations']) {
      const r = validateSubmission('contractor', { ...base, [k]: '' });
      if (r.ok || !r.errors[k]) fail(`contractor: ${k} must be required`);
    }
    const trades = FORMS.contractor.steps.flatMap((s) => s.fields).find((f) => f.name === 'trades');
    if (trades.options.length !== 17) fail(`contractor: expected the 17 trades of the Jotform, found ${trades.options.length}`);
  }

  // 6f. The built pages: each service form, noindex, no sitemap entry, every field present.
  const sitemap = existsSync(join(DIST, 'sitemap.xml')) ? readFileSync(join(DIST, 'sitemap.xml'), 'utf8') : '';
  for (const [id, form] of Object.entries(SERVICE_FORMS)) {
    const f = join(DIST, 'forms', `${id}.html`);
    if (!existsSync(f)) { fail(`dist/forms/${id}.html is missing`); continue; }
    const html = readFileSync(f, 'utf8');
    if (!/name="robots" content="noindex/.test(html)) fail(`/forms/${id} must be noindex`);
    if (sitemap.includes(`/forms/${id}`)) fail(`/forms/${id} must stay out of the sitemap`);
    if (!new RegExp(`<form[^>]*data-type="${id}"`).test(html)) fail(`/forms/${id}: the form is missing`);
    if (!html.includes('action="/api/lead"') || !html.includes('name="hp_website"')) fail(`/forms/${id}: needs the /api/lead action and the honeypot`);
    for (const fld of allFields(id)) if (!html.includes(`name="${fld.name}"`)) fail(`/forms/${id}: field "${fld.name}" is missing from the page`);
    const hasUpload = /enctype="multipart\/form-data"/.test(html);
    if (Boolean(form.upload) !== hasUpload) fail(`/forms/${id}: the upload box must appear exactly when the form defines an upload`);
    if (form.upload && !/type="file"[^>]*name="files"|name="files"[^>]*type="file"/.test(html)) fail(`/forms/${id}: the file input is missing`);
    for (const fld of form.steps.flatMap((s) => s.fields).filter((x) => x.showIf)) {
      if (!html.includes('data-showif=')) fail(`/forms/${id}: conditional fields must carry data-showif`);
      break;
    }
  }
  notes.push(`${Object.keys(SERVICE_FORMS).length} service form(s): definitions, conditions, number and certification rules, uploads (type from bytes, size, count, name cleaning), built pages noindex`);
}

// ── 5. QR codes: each image decodes to its short address, and the redirect exists ──
{
  const redirects = existsSync(join(DIST, '_redirects')) ? readFileSync(join(DIST, '_redirects'), 'utf8') : '';
  const slugs = new Set();
  for (const target of QR_ALL) {
    if (slugs.has(target.slug)) fail(`qr: duplicate slug "${target.slug}"`);
    slugs.add(target.slug);
    const want = qrShortUrl(target);
    for (const ext of ['png', 'svg']) {
      if (!existsSync(join(DIST, 'qr', `${qrFile(target)}.${ext}`))) fail(`qr: dist/qr/${qrFile(target)}.${ext} is missing (run npm run qr)`);
    }
    if (target.agent && !qrDestination(target).includes(`agent=${target.agentCode}`)) fail(`qr: ${target.slug} does not carry its agent code`);
    if (!target.agent && qrDestination(target).includes('agent=')) fail(`qr: the agency's own ${target.slug} must not carry an agent code`);
    const png = join(DIST, 'qr', `${qrFile(target)}.png`);
    if (existsSync(png)) {
      const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const decoded = jsQR(new Uint8ClampedArray(data), info.width, info.height);
      if (!decoded) fail(`qr: ${target.slug}.png does not decode`);
      else if (decoded.data !== want) fail(`qr: ${target.slug}.png decodes to "${decoded.data}", expected "${want}"`);
    }
    const rule = `/q/${target.slug}    ${qrDestination(target)}    302`;
    if (!redirects.includes(rule)) fail(`qr: the redirect for /q/${target.slug} is missing from _redirects`);
    if (!existsSync(join(DIST, (target.path === '/' ? 'index' : target.path.replace(/^\//, '').split('?')[0]) + (target.path === '/' ? '.html' : '.html')))) fail(`qr: the target ${target.path} is not a built page`);
  }
  notes.push(`${QR_ALL.length} QR codes (${QR_TARGETS.length} for the agency, ${QR_ALL.length - QR_TARGETS.length} for ${AGENTS.length} agents) decode to their short address and redirect (302) to a tagged, built page`);
}

// AgencyZoom webhook addresses are secrets: they live only in the n8n Settings nodes, never in the site or its source.
{
  const hits = [];
  const walk = (dir) => {
    if (!existsSync(dir)) return;
    for (const name of readdirSync(dir)) {
      const f = join(dir, name);
      if (statSync(f).isDirectory()) walk(f);
      else if (/\.(html|js|mjs|json|txt|xml|css|astro|ts|mts|md)$/.test(name) && /agencyzoom\.com\/v1\/api\/lead\/webhook/i.test(readFileSync(f, 'utf8'))) hits.push(f);
    }
  };
  walk(DIST);
  walk(new URL('../src/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
  walk(new URL('../netlify/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
  if (hits.length) fail(`an AgencyZoom webhook address appears in the site files: ${hits.map((h) => h.split(/[\\/]/).slice(-2).join('/')).join(', ')}`);
  notes.push('no AgencyZoom webhook address in the built site or its source');
}

if (errors.length) {
  console.error(`\n✗  ${errors.length} error(s) in the quote forms:`);
  for (const e of errors) console.error(`   • ${e}`);
  process.exit(1);
}
console.log('\n✓  Quote forms are valid.');
notes.push('field definitions, validator, /api/lead handler (origin, bots, retry, consent record) and the built /get-a-quote page');
for (const n of notes) console.log(`   • ${n}`);
