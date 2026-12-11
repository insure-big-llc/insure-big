/**
 * The /api/lead handler, kept free of Netlify specifics so the build gate can
 * run it against a fake fetch (scripts/verify-forms.mjs). The Netlify function
 * in netlify/functions/lead.mts is a thin wrapper around `handleLead`.
 *
 * What it does, in order:
 *   1. POST only, small bodies only.
 *   2. The request must come from one of our own origins.
 *   3. Bots: a filled honeypot or a submission under 2.5 seconds after the page
 *      rendered gets a convincing success and goes nowhere. No feedback to learn from.
 *   4. The same validator the page uses (src/config/forms.js), for every form in the
 *      registry. Forms with an upload also get their files checked: count, size, and the
 *      real type read from the first bytes (never trusted from the name).
 *   5. Forward to the n8n webhook with a shared secret, 8 second timeout, one retry. The two
 *      quote forms go to the quote workflow (webhookUrl); every service form goes to its own
 *      workflow (serviceWebhookUrl). A service form with no service address configured is
 *      refused, never sent to the quote workflow.
 *   6. Success only when n8n has said so. Otherwise a 502 and the visitor is told
 *      to call. Logs carry the reference and the status, never personal details.
 */
import { validateSubmission, allowedOrigin, makeRef, allFields, formSchema, FORMS, CONSENT } from '../config/forms.js';
import { agentByCode } from '../config/agents.js';

const MAX_BODY_BYTES = 60_000; // a form with no files, JSON
const MAX_MULTIPART_BYTES = 5_800_000; // Netlify accepts about 6 MB a request
const MAX_FILES = 3;
const MAX_FILE_TOTAL = 4 * 1024 * 1024; // 4 MB of files, which grow by a third once encoded
const MIN_FILL_MS = 2_500;
const FORWARD_TIMEOUT_MS = 8_000;

const json = (status, body, extra = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });

const redirect = (location) =>
  new Response(null, { status: 303, headers: { Location: location, 'Cache-Control': 'no-store' } });

const cleanPath = (v) => (typeof v === 'string' && /^\/[A-Za-z0-9/_\-%.?=&]{0,200}$/.test(v) ? v : '');
const short = (v, n = 120) => (typeof v === 'string' ? v.slice(0, n) : '');

const asksForJson = (req) => (req.headers.get('accept') ?? '').includes('application/json');
const isFile = (v) => v && typeof v === 'object' && typeof v.arrayBuffer === 'function';

async function readBody(req) {
  const type = req.headers.get('content-type') ?? '';
  if (type.includes('application/json')) {
    const data = await req.json();
    return { data: data && typeof data === 'object' ? data : {}, wantsJson: true, files: [] };
  }
  const form = await req.formData();
  const data = {};
  const files = [];
  for (const key of new Set(form.keys())) {
    const all = form.getAll(key);
    if (key === 'files') {
      files.push(...all.filter((v) => isFile(v) && v.size > 0));
      continue;
    }
    const strings = all.filter((v) => typeof v === 'string');
    data[key] = strings.length > 1 ? strings : (strings[0] ?? '');
  }
  return { data, wantsJson: asksForJson(req), files };
}

/** What a file really is, from its first bytes. */
function sniff(b) {
  if (b.length < 4) return '';
  if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return 'pdf';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  if (b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04) return 'zip'; // docx, xlsx
  if (b[0] === 0xd0 && b[1] === 0xcf && b[2] === 0x11 && b[3] === 0xe0) return 'ole'; // doc, xls
  return '';
}
const EXTENSIONS = { pdf: ['pdf'], jpg: ['jpg', 'jpeg'], png: ['png'], zip: ['docx', 'xlsx'], ole: ['doc', 'xls'] };
const MIME = {
  pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  doc: 'application/msword', xls: 'application/vnd.ms-excel',
};

/** A safe file name: no folders, plain characters, a known extension, short. */
export function safeFileName(name, index) {
  const base = String(name ?? '').split(/[\\/]/).pop().replace(/[^A-Za-z0-9._ ()-]/g, '_').replace(/\s+/g, ' ').trim();
  const dot = base.lastIndexOf('.');
  const ext = dot > 0 ? base.slice(dot + 1).toLowerCase() : '';
  const stem = (dot > 0 ? base.slice(0, dot) : base).replace(/^\.+/, '').slice(0, 60) || 'file';
  return { name: `${index + 1}-${stem}.${ext}`, ext };
}

/** Check the uploads. Returns { files } ready to send on, or { error }. */
async function checkFiles(files) {
  if (files.length > MAX_FILES) return { error: `Please attach ${MAX_FILES} files or fewer.` };
  const out = [];
  let total = 0;
  for (let i = 0; i < files.length; i += 1) {
    const buf = new Uint8Array(await files[i].arrayBuffer());
    total += buf.length;
    if (total > MAX_FILE_TOTAL) return { error: 'The files are over 4 MB together. Please send smaller files, or email them to us.' };
    const kind = sniff(buf);
    const { name, ext } = safeFileName(files[i].name, i);
    if (!kind || !EXTENSIONS[kind].includes(ext)) {
      return { error: `${name.replace(/^\d+-/, '')} is not a PDF, JPG, PNG, Word or Excel file.` };
    }
    out.push({ name, type: MIME[ext], size: buf.length, data: Buffer.from(buf).toString('base64') });
  }
  return { files: out };
}

async function forward(fetchImpl, url, secret, payload) {
  let last = 'no attempt';
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), FORWARD_TIMEOUT_MS);
    try {
      const res = await fetchImpl(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Lead-Secret': secret },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });
      if (res.ok) return { ok: true, status: res.status };
      last = `http ${res.status}`;
      if (res.status < 500) return { ok: false, status: res.status, reason: last };
    } catch (err) {
      last = err?.name === 'AbortError' ? 'timeout' : 'network';
    } finally {
      clearTimeout(timer);
    }
  }
  return { ok: false, status: 0, reason: last };
}

/**
 * @param {Request} req
 * @param {{ webhookUrl?: string, webhookSecret?: string, ip?: string, fetchImpl?: typeof fetch,
 *           now?: () => number, rand?: () => number, log?: (o: object) => void }} opts
 */
export async function handleLead(req, opts = {}) {
  const {
    webhookUrl, serviceWebhookUrl, webhookSecret, ip = '', fetchImpl = fetch,
    now = () => Date.now(), rand = Math.random,
    log = (o) => console.log(JSON.stringify(o)),
  } = opts;

  if (req.method !== 'POST') return json(405, { ok: false, message: 'POST only.' }, { Allow: 'POST' });

  const length = Number(req.headers.get('content-length') ?? 0);
  const multipart = (req.headers.get('content-type') ?? '').includes('multipart/form-data');
  if (length > (multipart ? MAX_MULTIPART_BYTES : MAX_BODY_BYTES)) {
    return json(413, { ok: false, errors: { files: 'That was too large. Please send smaller files, or email them to us.' }, message: 'That was too large.' });
  }

  let origin = req.headers.get('origin') || '';
  if (!origin && req.headers.get('referer')) {
    try {
      origin = new URL(req.headers.get('referer')).origin;
    } catch {
      origin = '';
    }
  }
  if (!allowedOrigin(origin)) {
    log({ evt: 'lead', status: 'blocked-origin' });
    return json(403, { ok: false, message: 'Not allowed.' });
  }

  let body;
  try {
    body = await readBody(req);
  } catch {
    return json(400, { ok: false, message: 'We could not read that.' });
  }
  const { data, wantsJson, files } = body;
  const type = typeof data.formType === 'string' && Object.hasOwn(FORMS, data.formType) ? data.formType : '';
  const form = type ? FORMS[type] : null;
  const ref = makeRef(now(), rand);

  const success = () =>
    wantsJson
      ? json(200, { ok: true, ref })
      : redirect(`/quote-received?ref=${encodeURIComponent(ref)}${type && form?.page ? `&form=${type}` : ''}`);
  const retryUrl = () => (form?.page ? `${form.page}?retry=1` : `/get-a-quote?type=${type || 'personal'}&retry=1`);

  // Bots get a convincing success and nothing else.
  const renderedAt = Number(data.renderedAt);
  const tooFast = Number.isFinite(renderedAt) && renderedAt > 0 && now() - renderedAt < MIN_FILL_MS;
  if (short(String(data.hp_website ?? ''), 5) !== '' || tooFast) {
    log({ evt: 'lead', status: 'dropped', why: tooFast ? 'fast' : 'honeypot' });
    return success();
  }

  const result = validateSubmission(type, data);
  if (!type || !result.ok) {
    if (wantsJson) return json(422, { ok: false, errors: result.errors });
    return redirect(retryUrl());
  }

  // Uploads: only a form that asks for them accepts them; anything else is dropped.
  let sentFiles = [];
  if (form.upload && files.length) {
    const checked = await checkFiles(files);
    if (checked.error) {
      if (wantsJson) return json(422, { ok: false, errors: { files: checked.error } });
      return redirect(retryUrl());
    }
    sentFiles = checked.files;
  }

  const targetUrl = form.page ? serviceWebhookUrl : webhookUrl;
  if (!targetUrl || !webhookSecret) {
    log({ evt: 'lead', ref, status: 'misconfigured' });
    return json(500, { ok: false, message: 'Please call us and we will take it from here.' });
  }

  const payload = {
    ref,
    type,
    receivedAt: new Date(now()).toISOString(),
    formLabel: form.title ?? form.label,
    route: form.route ?? 'quote',
    schema: formSchema(type),
    lead: result.clean,
    attestations: allFields(type)
      .filter((f) => f.type === 'attest')
      .map((f) => ({ name: f.name, statement: f.label, given: result.clean[f.name] === 'true' })),
    files: sentFiles,
    consent: {
      given: result.consentGiven,
      version: CONSENT.version,
      text: result.consentGiven ? CONSENT.text : '',
    },
    meta: {
      ip: short(ip, 64),
      userAgent: short(req.headers.get('user-agent') ?? '', 300),
      pageFrom: cleanPath(data.pageFrom),
      landingUrl: short(String(data.landingUrl ?? ''), 300),
      // Who handed out the flyer. A known code is credited by name; anything else is kept only as a short
      // raw value for audit and never credits anyone. A lead is never refused for its code.
      agent: (() => {
        const found = agentByCode(String(data.agent ?? ''));
        return found ? { id: found.id, name: found.name } : null;
      })(),
      agentRaw: agentByCode(String(data.agent ?? '')) ? '' : short(String(data.agent ?? '').trim(), 12),
      utm: {
        source: short(String(data.utm_source ?? '')),
        medium: short(String(data.utm_medium ?? '')),
        campaign: short(String(data.utm_campaign ?? '')),
        term: short(String(data.utm_term ?? '')),
        content: short(String(data.utm_content ?? '')),
      },
    },
  };

  const sent = await forward(fetchImpl, targetUrl, webhookSecret, payload);
  log({ evt: 'lead', ref, type, status: sent.ok ? 'forwarded' : 'failed', reason: sent.reason ?? '', files: sentFiles.length });
  if (!sent.ok) {
    if (wantsJson) {
      return json(502, { ok: false, message: 'We could not send that just now. Please call us and we will take it from here.' });
    }
    return redirect(retryUrl());
  }
  return success();
}
