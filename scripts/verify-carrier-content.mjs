#!/usr/bin/env node
/**
 * Carrier content gate (docs/carrier-content-plan.md, section 9).
 *
 * Reads the built pages that carry carrier directory content (the <article> marked
 * data-carrier-page) and fails the build on: banned filler or promise phrases, an answer
 * block outside 40 to 60 words or above reading grade 10, a missing disclaimer, "last
 * checked" line, or carrier source link, a carrier card without a source, invalid JSON-LD
 * types, title or description out of range, more than one H1, or a paragraph repeated on
 * another carrier page. A draft disclaimer prints a notice, it does not fail.
 *
 * Run after `astro build`: node scripts/verify-carrier-content.mjs
 */
import { QUOTE_ONLINE, toolsForHub, toolsForLine, MAX_VISIBLE } from '../src/config/quote-online.js';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { COVERAGE_DISCLAIMER, AGENCY_POSITION } from '../src/config/carrier-facts.js';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const failures = [];
const notes = [];
const fail = (m) => failures.push(m);

// Filler and promises we never ship on these pages (plan, section 3).
// Text that is meant to be identical on every carrier page (compliance and template text).
const SHARED_TEXT = [COVERAGE_DISCLAIMER.text, AGENCY_POSITION];
const SHARED_PREFIX = ['Own a business with several policies', 'Have employees? Send your payroll', 'Run a restaurant or bar', 'Work in the trades', 'Not sure your home is insured for enough', 'Know someone who needs insurance', 'Tell us a little about what you need', 'Carrier facts last checked', 'States:', 'For some business cover you can get a quote', 'Online quotes for', 'Small business insurance that you quote', 'Blitz places cover with surplus', 'This tool is run by the partner', 'Availability depends on your business type', 'Get a quote on a partner', 'Each tool is run by a separate company', 'A small business insurance platform']; // the last five are the online quote cards, which repeat on purpose
const BANNED_FILLER = [
  'comprehensive', 'tailored', 'seamless', 'robust', 'peace of mind', 'navigate', 'unique needs',
  "in today's", 'cutting edge', 'cutting-edge', 'world class', 'world-class', 'leverage', 'top rated', 'top-rated',
];
const BANNED_PROMISES = ['guarantee', 'best rate', 'cheapest rate', 'lowest price', 'lowest rate', 'save up to'];
// Phrases allowed because they deny the promise ("We do not promise a lowest price").
const ALLOWED_CONTEXT = [/does not promise a lowest price/i, /do not promise a lowest price/i, /No single carrier is cheapest/i, /Who has the cheapest/i];

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const strip = (html) =>
  html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&rsquo;|&#8217;|&#x2019;/g, "'").replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

const syll = (w) => {
  w = w.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return 0;
  const n = (w.match(/[aeiouy]+/g) || []).length - (w.endsWith('e') && !w.endsWith('le') ? 1 : 0);
  return Math.max(1, n);
};
function grade(text) {
  const words = text.match(/[A-Za-z0-9'$,]+/g) || [];
  const sents = Math.max(1, (text.match(/[.!?]/g) || []).length);
  const sy = words.reduce((a, w) => a + syll(w), 0);
  return 0.39 * (words.length / sents) + 11.8 * (sy / Math.max(1, words.length)) - 15.59;
}

// Rough phone model (360px wide, 18px text): how many ~640px screens the default view takes.
// Content inside a closed <details> is not counted, except its summary. This is an estimate, not a measurement.
// Elements a phone does not show: class "hidden" (shown again only from sm up) or "max-sm:hidden".
function dropPhoneHidden(html) {
  const open = /<(ul|ol|li|div|span|p|a|section|figure|img|svg)\b[^>]*\sclass="([^"]*)"[^>]*>/g;
  let out = '';
  let last = 0;
  let m;
  while ((m = open.exec(html))) {
    const toks = m[2].split(/\s+/);
    if (!(toks.includes('hidden') || toks.includes('max-sm:hidden'))) continue;
    if (m.index < last) continue;
    const tag = m[1];
    if (tag === 'img') { out += html.slice(last, m.index); last = m.index + m[0].length; open.lastIndex = last; continue; }
    // walk to the matching close tag
    const re = new RegExp('<(/?)' + tag + '\\b[^>]*>', 'g');
    re.lastIndex = m.index + m[0].length;
    let depth = 1;
    let mm;
    while (depth > 0 && (mm = re.exec(html))) depth += mm[1] ? -1 : 1;
    const end = mm ? mm.index + mm[0].length : html.length;
    out += html.slice(last, m.index);
    last = end;
    open.lastIndex = end;
  }
  return out + html.slice(last);
}

function visibleScreens(html) {
  html = dropPhoneHidden(html);
  // A review tab (ReviewDrawer) shows its text clamped to one or two lines until tapped. The full text is in the
  // HTML for crawlers, so count each closed tab as one fixed two line row (about 84 px, a little over the real height).
  html = html.replace(/<summary class="rd-tab">[\s\S]*?<\/summary>/g, '<summary>' + 'x'.repeat(50) + '</summary>');
  // The online quote tool panels are hidden until the visitor clicks, so they do not count.
  html = html.replace(/<div id="embed-[^"]*"[\s\S]*?<\/iframe>\s*<\/div>\s*<\/div>/g, '');
  const stack = [];
  let inSummary = false;
  let out = '';
  let last = 0;
  const re = /<(\/?)(details|summary)\b([^>]*)>/g;
  const visible = () => {
    const closed = stack.filter((d) => !d.open).length;
    return closed === 0 || (closed === 1 && !stack[stack.length - 1].open && inSummary);
  };
  let m;
  while ((m = re.exec(html))) {
    if (visible()) out += html.slice(last, m.index);
    last = m.index + m[0].length;
    const [, close, tag, attrs] = m;
    if (tag === 'details') {
      if (close) stack.pop();
      else stack.push({ open: /\sopen(\s|=|$)/.test(attrs + ' ') });
    } else inSummary = !close;
  }
  if (visible()) out += html.slice(last);
  let px = 0;
  for (const m2 of out.matchAll(/<(h1|h2|h3|p|li|dt|dd|summary|span)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
    const tag = m2[1];
    const inner = strip(m2[2]);
    if (!inner || tag === 'span') continue;
    const cpl = { h1: 20, h2: 24, h3: 28 }[tag] ?? 34;
    const lh = { h1: 40, h2: 34 }[tag] ?? 29;
    px += Math.ceil(inner.length / cpl) * lh + (['p', 'dd'].includes(tag) ? 22 : ['li', 'dt'].includes(tag) ? 14 : 26);
  }
  return px / 640;
}

if (!existsSync(DIST)) {
  console.error('verify-carrier-content: dist/ not found. Run the build first.');
  process.exit(1);
}

const pages = walk(DIST).filter((f) => f.endsWith('.html'));
const carrierPages = [];
for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  if (html.includes('data-carrier-page') || html.includes('data-carrier-hub')) carrierPages.push({ f, html, path: '/' + relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '') });
}

if (carrierPages.length === 0) {
  fail('no built page carries carrier content (data-carrier-page). Expected at least the Auto page.');
}

const paragraphSeen = new Map();
for (const { html, path } of carrierPages) {
  const where = path || '/';
  const isHub = html.includes('data-carrier-hub');
  // Scenario cards are <article> tags too, so take everything from the page article to the end of the document.
  const artStart = html.search(/<article[^>]*data-carrier-(?:page|hub)/);
  const art = artStart >= 0 ? html.slice(artStart) : html;
  // Text checks cover the main column only: from the end of the hero <header> to the sticky
  // sidebar. The hero kicker and sidebar are shared template text outside this work.
  const from = art.indexOf('</header>');
  const to = art.indexOf('<aside class="lg:sticky');
  // A hub keeps the client's own intro verbatim, so only the answer block and the carrier section are checked.
  const hubParts = [(art.match(/<section[^>]*aria-label="The short answer"[\s\S]*?<\/section>/) || [''])[0], (art.match(/<section[^>]*data-hub-carriers[\s\S]*?<\/section>/) || [''])[0]];
  const body = isHub ? hubParts.join(' ') : art.slice(from >= 0 ? from : 0, to > from ? to : undefined);
  // "Comprehensive" is also the name of a coverage. Allow that use, ban the filler use.
  // Hub line cards are comma lists of carrier names. They have no sentences, so they are left out of the reading grade.
  const text = strip(body.replace(/<li[^>]*data-line=[\s\S]*?<\/li>/g, ' ')).replace(/\bcomprehensive\b(?=\s*(:|claim|insurance|cover\b))/gi, 'coverage-type').replace(/(collision|liability),? (and )?comprehensive\b/gi, '$1 and coverage-type').replace(/\bcomprehensive and\b/gi, 'coverage-type and');

  for (const w of BANNED_FILLER) if (text.toLowerCase().includes(w)) fail(`${where}: banned filler "${w}"`);
  for (const w of BANNED_PROMISES) {
    const idx = text.toLowerCase().indexOf(w);
    if (idx >= 0) {
      const ctx = text.slice(Math.max(0, idx - 80), idx + 80);
      if (!ALLOWED_CONTEXT.some((re) => re.test(ctx))) fail(`${where}: banned promise "${w}" near "${ctx.trim()}"`);
    }
  }
  if (/[\u2013\u2014]/.test(text)) fail(`${where}: contains an em or en dash`);
  if (/\b(defence|jewellery|licence|programme|colour|cheque)\b/i.test(text)) fail(`${where}: British spelling`);

  // Answer block: 40 to 60 words, readable.
  const ans = html.match(/<p[^>]*data-answer[^>]*>([\s\S]*?)<\/p>/);
  if (!ans) fail(`${where}: no answer block (data-answer)`);
  else {
    const a = strip(ans[1]);
    const n = (a.match(/[A-Za-z0-9'$,]+/g) || []).length;
    if (n < 40 || n > 60) fail(`${where}: answer block is ${n} words (must be 40 to 60)`);
    const g = grade(a);
    if (g > 10.5) fail(`${where}: answer block reads at grade ${g.toFixed(1)} (limit 10.5)`);
    notes.push(`${where}: answer ${n} words, grade ${g.toFixed(1)}`);
  }
  if (html.includes('Appointment with every carrier shown')) fail(`${where}: still says "Appointment with every carrier shown"`);
  const pg = grade(text);
  if (pg > 11) fail(`${where}: page text averages grade ${pg.toFixed(1)} (limit 11)`);

  // Required blocks.
  if (!/data-disclaimer/.test(html)) fail(`${where}: missing disclaimer`);
  if (!/data-facts-checked/.test(html)) fail(`${where}: missing "carrier facts last checked" line`);
  if (!/data-how-we-work/.test(html)) fail(`${where}: missing how we work block`);
  if (!(isHub ? /data-hub-carriers/ : /data-carrier-section/).test(html)) fail(`${where}: missing carrier section`);

  // Every carrier card has a source link.
  const cards = [...art.matchAll(/<li[^>]*data-carrier="([^"]+)"[\s\S]*?<\/li>/g)];
  if (cards.length === 0 && !isHub) fail(`${where}: no carrier cards`);
  for (const c of cards) if (!/data-source/.test(c[0]) || !/href="https?:\/\//.test(c[0])) fail(`${where}: carrier "${c[1]}" has no source link`);
  const dupes = new Set();
  // A hub may list one carrier under several industries. A product page may not list a carrier twice.
  if (!isHub) for (const c of cards) (dupes.has(c[1]) ? fail(`${where}: carrier "${c[1]}" listed twice`) : dupes.add(c[1]));

  // Hub layout rules (docs/mobile-layout-plan.md): folded carrier sections, chips, logos, short default view.
  if (isHub) {
    const cnt = (s, re) => (s.match(re) || []).length;
    if (cnt(html, /<details[^>]*data-fold/g) < 2) fail(`${where}: expected folded carrier sections on the hub`);
    if (!/data-page-chips[^>]*>\s*<ul class="flex[^"]*overflow-x-auto/.test(html)) fail(`${where}: the chip row must scroll inside its own box`);
    if (cnt((html.match(/<div[^>]*data-logo-row[\s\S]*?<\/ul>/) || [''])[0], /<img/g) < 3) fail(`${where}: the hub logo row needs at least 3 logos`);
    if (!/<script[^>]*type="module"/.test(html)) fail(`${where}: the deferred enhancement script is missing`);
    const hs = visibleScreens(art);
    notes.push(`${where}: hub default view about ${hs.toFixed(1)} phone screens (estimate)`);
    // 15: the Business hub carries ten product lines and the online quote cards.
    if (hs > 15) fail(`${where}: hub default view is about ${hs.toFixed(1)} phone screens (limit 15, estimate)`);
  }

  // Buyer's guide rules (docs/content-quality-plan.md, section 3). Only pages with a guide.
  if (html.includes('data-guide')) {
    const sec = (attr) => (html.match(new RegExp('<section[^>]*' + attr + '[\\s\\S]*?</section>')) || [''])[0];
    const count = (s, re) => (s.match(re) || []).length;
    const words = text.split(/\s+/).filter(Boolean).length;
    if (words < 1400 || words > 2600) fail(`${where}: guide page has ${words} words (target 1400 to 2600)`);
    notes.push(`${where}: guide ${words} words`);
    const glance = sec('data-glance');
    if (count(glance, /<dt/g) !== 5) fail(`${where}: "At a glance" must have 5 rows, found ${count(glance, /<dt/g)}`);
    if (count(sec('data-is-for-you'), /<li/g) < 4) fail(`${where}: "Is this for you" needs at least 4 situations`);
    const scen = [...html.matchAll(/<article[^>]*data-scenario[\s\S]*?<\/article>/g)].map((m) => strip(m[0]));
    if (scen.length < 2) fail(`${where}: needs at least 2 scenarios, found ${scen.length}`);
    for (const s of scen) {
      if (!/\bExample\b/.test(s)) fail(`${where}: a scenario is not labeled "Example"`);
      if (!/\bmay\b/i.test(s)) fail(`${where}: a scenario states an outcome without "may"`);
    }
    if (!/hypothetical|made up/i.test(strip(sec('data-scenarios')))) fail(`${where}: scenarios are not introduced as made up examples`);
    if (count(sec('data-covered'), /<li/g) < 8) fail(`${where}: covered and not covered lists need at least 4 items each`);
    if (count(sec('data-quote-checklist'), /<li/g) < 5) fail(`${where}: quote checklist needs at least 5 items`);
    if (!/data-advice/.test(html)) fail(`${where}: missing the advice block`);
    if (!/data-pairs/.test(html)) fail(`${where}: missing "what to pair it with"`);
    if (/\b(a client of ours|one of our clients|our client[s]? (told|had|said)|we once|last year we|a customer of ours)\b/i.test(text)) fail(`${where}: reads like a real client story. Scenarios must be made up and labeled`);
    // Made up scenarios must not invent amounts. Sourced facts elsewhere on the page (state minimums, payroll thresholds) may.
    if (scen.some((s) => /\$\s?\d/.test(s.replace(/\$\s?300,000|\$\s?6,000/g, '')))) fail(`${where}: a made up scenario contains a dollar figure other than the worked deductible example`);
    // Layout rules (docs/mobile-layout-plan.md): folded sections, chips, logos, short default view.
    if (count(html, /<details[^>]*data-fold/g) < 5) fail(`${where}: expected at least 5 folded sections`);
    if (!/data-page-chips/.test(html)) fail(`${where}: missing the "On this page" chips`);
    // A single non-wrapping row (the chips) must not stretch the page past a phone screen, which makes
    // the phone zoom out so the page looks like a desktop. The column needs a minmax(0,1fr) track and min-w-0.
    if (!/<div class="grid grid-cols-\[minmax\(0,1fr\)\]/.test(html)) fail(`${where}: the page grid has no minmax(0,1fr) mobile track (a wide row can stretch the page on a phone)`);
    if (!/<div class="min-w-0">/.test(html)) fail(`${where}: the main column is missing min-w-0 (a wide row can stretch the page on a phone)`);
    if (!/data-page-chips[^>]*>\s*<ul class="flex[^"]*overflow-x-auto/.test(html)) fail(`${where}: the chip row must scroll inside its own box (overflow-x-auto)`);
    if (!/<script[^>]*type="module"/.test(html)) fail(`${where}: the deferred enhancement script is missing`);
    const logoRow = (html.match(/<div[^>]*data-logo-row[\s\S]*?<\/ul>/) || [''])[0];
    if (count(logoRow, /<img/g) < 3) fail(`${where}: the logo row needs at least 3 logos`);
    const tiles = [...html.matchAll(/<button[^>]*data-carrier-open[\s\S]*?<\/button>/g)].map((m) => m[0]);
    if (tiles.length < 3) fail(`${where}: expected carrier logo tiles, found ${tiles.length}`);
    for (const img of [logoRow, ...tiles].flatMap((x) => x.match(/<img[^>]*>/g) || [])) {
      if (!/alt="[^"]+"/.test(img) || !/width="\d+"/.test(img) || !/height="\d+"/.test(img) || !/loading="lazy"/.test(img)) fail(`${where}: a logo image lacks alt, size or lazy loading: ${img.slice(0, 80)}`);
    }
    if (!/<dialog[^>]*data-carrier-dialog/.test(html)) fail(`${where}: missing the carrier panel`);
    const screens = visibleScreens(art.slice(0, art.indexOf('<aside class="lg:sticky') > 0 ? art.indexOf('<aside class="lg:sticky') : undefined));
    notes.push(`${where}: default view about ${screens.toFixed(1)} phone screens (estimate)`);
    if (screens > 10.5) fail(`${where}: default view is about ${screens.toFixed(1)} phone screens (limit 10.5, estimate)`);
    const cardWords = [...html.matchAll(/<li[^>]*data-carrier="[^"]+"[\s\S]*?<\/li>/g)].reduce((n, m) => n + strip(m[0]).split(/\s+/).length, 0);
    if (cardWords / words > 0.2) fail(`${where}: carrier cards are ${(100 * cardWords / words).toFixed(0)}% of the page (limit 20%)`);
  }

  // One H1, meta lengths.
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`${where}: ${h1s} H1 elements`);
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  if (strip(title).length > 62) fail(`${where}: title is ${strip(title).length} chars (limit 62)`);
  if (desc.length < 70 || desc.length > 160) fail(`${where}: meta description is ${desc.length} chars (70 to 160)`);

  // JSON-LD: parses, valid types only, WebPage carries dates and mentions.
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const nodes = [];
  for (const b of blocks) {
    try {
      const j = JSON.parse(b);
      nodes.push(...(j['@graph'] ?? [j]));
    } catch {
      fail(`${where}: JSON-LD does not parse`);
    }
  }
  const types = nodes.flatMap((n) => [].concat(n['@type'] ?? []));
  // schema.org has no InsuranceProduct type. Kept out of these pages.
  if (types.includes('InsuranceProduct')) fail(`${where}: JSON-LD uses InsuranceProduct, which is not a schema.org type`);
  const wp = nodes.find((n) => n['@type'] === 'WebPage' && n.mentions);
  if (!wp) fail(`${where}: no WebPage node with mentions`);
  else {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(wp.dateModified ?? '')) fail(`${where}: WebPage dateModified missing or not ISO`);
    if (!wp.lastReviewed) fail(`${where}: WebPage lastReviewed missing`);
    if (JSON.stringify(nodes).includes('"itemOffered"') && JSON.stringify(wp).includes('itemOffered')) fail(`${where}: carrier mentions must not use itemOffered`);
    if (wp.mentions.length !== cards.length - (cards.length - new Set(cards.map((c) => c[1])).size) && wp.mentions.length < 1) fail(`${where}: WebPage mentions empty`);
  }
  if (!types.includes('FAQPage')) fail(`${where}: no FAQPage node`);

  // Duplicate paragraphs across carrier pages (longer than 80 chars).
  for (const m of body.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)) {
    const p = strip(m[1]);
    if (p.length < 80) continue;
    const plain = p.replace(/\u2019/g, "'");
    if (SHARED_TEXT.some((s) => s.replace(/\u2019/g, "'") === plain) || SHARED_PREFIX.some((s) => plain.startsWith(s))) continue;
    if (paragraphSeen.has(p) && paragraphSeen.get(p) !== where) fail(`${where}: paragraph repeated from ${paragraphSeen.get(p)}: "${p.slice(0, 60)}..."`);
    paragraphSeen.set(p, where);
  }
}

// ── Partner product pages (specialty): same wording rules, plus a provider section ──────────────
// These pages describe products a partner provides. Every partner claim must sit in the provider section
// with a source link, the quote button must be in the first screen, and the layout rules match the carrier pages.
const PARTNER_NAMES = {
  '/specialty/device-protection': 'Likewize', '/specialty/pet': 'Pets Best', '/specialty/surety-bonds': 'Propeller',
  '/specialty/sola-wind-hail': 'Sola', '/specialty/premium-lock': 'Eventual', '/specialty/travel': 'TravelInsurance.com',
};
let partnerCount = 0;
for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  if (!html.includes('data-partner-guide')) continue;
  partnerCount++;
  const where = '/' + relative(DIST, f).replace(/\\/g, '/').replace(/\.html$/, '');
  const count = (s, re) => (s.match(re) || []).length;
  const sec = (attr) => (html.match(new RegExp('<section[^>]*' + attr + '[\\s\\S]*?</section>')) || [''])[0];
  const start = html.search(/<article[^>]*data-partner-guide/);
  const art = html.slice(start);
  const from = art.indexOf('</header>');
  const to = art.indexOf('<aside class="lg:sticky');
  const body = art.slice(from >= 0 ? from : 0, to > from ? to : undefined);
  const text = strip(body);
  const words = text.split(/\s+/).filter(Boolean).length;

  for (const w of BANNED_FILLER) if (text.toLowerCase().includes(w)) fail(`${where}: banned filler "${w}"`);
  for (const w of BANNED_PROMISES) {
    // A surety bond is a guarantee by definition, so the word is allowed on that page only.
    if (w === 'guarantee' && where === '/specialty/surety-bonds') continue;
    const idx = text.toLowerCase().indexOf(w);
    if (idx >= 0) {
      const ctx = text.slice(Math.max(0, idx - 80), idx + 80);
      if (!ALLOWED_CONTEXT.some((re) => re.test(ctx))) fail(`${where}: banned promise "${w}" near "${ctx.trim()}"`);
    }
  }
  if (/[\u2013\u2014]/.test(text)) fail(`${where}: contains an em or en dash`);
  if (/\b(defence|jewellery|licence|programme|programmes|colour|cheque|hospitalisation|enrolment|enrol|favour|centre|recognise|organisation)\b/i.test(text)) fail(`${where}: British spelling`);

  const ans = html.match(/<p[^>]*data-answer[^>]*>([\s\S]*?)<\/p>/);
  if (!ans) fail(`${where}: no answer block`);
  else {
    const a = strip(ans[1]);
    const n = (a.match(/[A-Za-z0-9'$,]+/g) || []).length;
    if (n < 40 || n > 60) fail(`${where}: answer block is ${n} words (must be 40 to 60)`);
    const g = grade(a);
    if (g > 10.5) fail(`${where}: answer block reads at grade ${g.toFixed(1)} (limit 10.5)`);
    notes.push(`${where}: partner answer ${n} words, grade ${g.toFixed(1)}`);
  }
  const pg = grade(text);
  if (pg > 11) fail(`${where}: page text averages grade ${pg.toFixed(1)} (limit 11)`);
  if (words < 1100 || words > 2600) fail(`${where}: partner page has ${words} words (target 1100 to 2600)`);
  notes.push(`${where}: partner page ${words} words`);

  // Structure.
  if (count(sec('data-glance'), /<dt/g) !== 5) fail(`${where}: "At a glance" must have 5 rows`);
  if (count(sec('data-is-for-you'), /<li/g) < 4) fail(`${where}: "Is this for you" needs at least 4 situations`);
  const scen = [...html.matchAll(/<article[^>]*data-scenario[\s\S]*?<\/article>/g)].map((m) => strip(m[0]));
  if (scen.length < 2) fail(`${where}: needs at least 2 scenarios`);
  for (const s of scen) {
    if (!/\bExample\b/.test(s)) fail(`${where}: a scenario is not labeled "Example"`);
    if (!/\bmay\b/i.test(s)) fail(`${where}: a scenario states an outcome without "may"`);
    if (/\$\s?\d/.test(s)) fail(`${where}: a made up scenario contains a dollar figure`);
  }
  if (!/made up/i.test(strip(sec('data-scenarios')))) fail(`${where}: scenarios are not introduced as made up examples`);
  if (count(sec('data-covered'), /<li/g) < 8) fail(`${where}: covered and not covered lists need at least 4 items each`);
  if (count(sec('data-quote-checklist'), /<li/g) < 5) fail(`${where}: checklist needs at least 5 items`);
  if (!/data-advice/.test(html) || !/data-pairs/.test(html)) fail(`${where}: missing the advice or "what to pair it with" block`);
  if (/\b(a client of ours|one of our clients|our client[s]? (told|had|said)|we once|last year we|a customer of ours)\b/i.test(text)) fail(`${where}: reads like a real client story`);

  // Provider section: names the partner, links at least one external source, states our role.
  const prov = sec('data-provider');
  if (!prov) fail(`${where}: missing the provider section`);
  else {
    const name = PARTNER_NAMES[where];
    if (name && !strip(prov).includes(name)) fail(`${where}: the provider section does not name ${name}`);
    if (!/<a[^>]*href="https?:\/\/[^"]+"[^>]*data-source/.test(prov)) fail(`${where}: the provider section has no external source link`);
    if (!/What we do/.test(prov)) fail(`${where}: the provider section does not state our role ("What we do")`);
  }
  if (!/data-disclaimer/.test(html) || !/data-facts-checked/.test(html)) fail(`${where}: missing the disclaimer or the "facts last checked" line`);

  // The partner button must be in the first screen (before the answer) and unchanged by this work.
  const firstCta = html.indexOf('data-partner-cta');
  const answerAt = html.indexOf('data-answer');
  if (firstCta < 0 || firstCta > answerAt) fail(`${where}: the partner quote button must appear in the header, before the answer`);

  // Layout.
  if (count(html, /<details[^>]*data-fold/g) < 4) fail(`${where}: expected at least 4 folded sections`);
  if (!/data-page-chips[^>]*>\s*<ul class="flex[^"]*overflow-x-auto/.test(html)) fail(`${where}: the chip row must scroll inside its own box`);
  if (!/<div class="grid grid-cols-\[minmax\(0,1fr\)\]/.test(html) || !/<div class="min-w-0">/.test(html)) fail(`${where}: the page grid is missing its mobile width guard`);
  if (!/<script[^>]*type="module"/.test(html)) fail(`${where}: the deferred enhancement script is missing`);
  const screens = visibleScreens(art.slice(0, to > 0 ? to : undefined));
  notes.push(`${where}: default view about ${screens.toFixed(1)} phone screens (estimate)`);
  if (screens > 10.5) fail(`${where}: default view is about ${screens.toFixed(1)} phone screens (limit 10.5, estimate)`);

  // Meta, H1, JSON-LD.
  if (count(html, /<h1[\s>]/g) !== 1) fail(`${where}: expected one H1`);
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  if (desc.length < 70 || desc.length > 160) fail(`${where}: meta description is ${desc.length} chars (70 to 160)`);
  if (strip((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '').length > 62) fail(`${where}: title is over 62 characters`);
  const pnodes = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => { try { const j = JSON.parse(m[1]); return j['@graph'] ?? [j]; } catch { fail(`${where}: JSON-LD does not parse`); return []; } });
  const ptypes = pnodes.flatMap((n) => [].concat(n['@type'] ?? []));
  if (ptypes.includes('InsuranceProduct')) fail(`${where}: JSON-LD uses InsuranceProduct`);
  if (!ptypes.includes('FAQPage')) fail(`${where}: no FAQPage node`);

  // Paragraphs repeated from another page.
  for (const m of body.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)) {
    const para = strip(m[1]);
    if (para.length < 80) continue;
    const plain = para.replace(/\u2019/g, "'");
    if (SHARED_TEXT.some((s) => s.replace(/\u2019/g, "'") === plain) || SHARED_PREFIX.some((s) => plain.startsWith(s)) || plain.startsWith('Partner facts last checked')) continue;
    if (paragraphSeen.has(para) && paragraphSeen.get(para) !== where) fail(`${where}: paragraph repeated from ${paragraphSeen.get(para)}: "${para.slice(0, 60)}..."`);
    paragraphSeen.set(para, where);
  }
}
// ── The Farmers Insurance page (data-farmers-guide) ────────────────────────────────────────────────
for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  if (!html.includes('data-farmers-guide')) continue;
  const where = '/' + relative(DIST, f).replace(/\\/g, '/').replace(/\.html$/, '');
  const count = (s, re) => (s.match(re) || []).length;
  const sec = (attr) => (html.match(new RegExp('<section[^>]*' + attr + '[\\s\\S]*?</section>')) || [''])[0];
  const art = html.slice(html.search(/<article[^>]*data-farmers-guide/));
  const from = art.indexOf('</header>');
  const to = art.indexOf('<aside class="lg:sticky');
  let body = art.slice(from >= 0 ? from : 0, to > from ? to : undefined);
  // The related blog posts are separate content (the blog is checked on its own), so leave them out here.
  const bi = body.indexOf('From the blog');
  if (bi > 0) { const s0 = body.lastIndexOf('<section', bi); const e0 = body.indexOf('</section>', bi); if (s0 >= 0 && e0 > bi) body = body.slice(0, s0) + body.slice(e0 + 10); }
  const text = strip(body);
  const words = text.split(/\s+/).filter(Boolean).length;
  for (const w of BANNED_FILLER) if (text.toLowerCase().includes(w)) fail(`${where}: banned filler "${w}"`);
  for (const w of BANNED_PROMISES) {
    const idx = text.toLowerCase().indexOf(w);
    if (idx >= 0) { const ctx = text.slice(Math.max(0, idx - 80), idx + 80); if (!ALLOWED_CONTEXT.some((re) => re.test(ctx))) fail(`${where}: banned promise "${w}" near "${ctx.trim()}"`); }
  }
  if (/[\u2013\u2014]/.test(text)) fail(`${where}: contains an em or en dash`);
  if (/\b(defence|jewellery|licence|programme|programmes|colour|cheque|hospitalisation|enrolment|enrol|favour|centre|recognise|organisation)\b/i.test(text)) fail(`${where}: British spelling`);
  if (/\bindependent\b/i.test(text)) fail(`${where}: the word "independent" is not used for the agency (Bret, 11 Dec 2026)`);
  const ans = html.match(/<p[^>]*data-answer[^>]*>([\s\S]*?)<\/p>/);
  if (!ans) fail(`${where}: no answer block`);
  else {
    const a = strip(ans[1]); const n = (a.match(/[A-Za-z0-9'$,]+/g) || []).length;
    if (n < 40 || n > 60) fail(`${where}: answer block is ${n} words (must be 40 to 60)`);
    if (grade(a) > 10.5) fail(`${where}: answer block reads at grade ${grade(a).toFixed(1)} (limit 10.5)`);
    if (!/50\+ carriers/.test(a)) fail(`${where}: the answer must state the single carrier claim, "50+ carriers"`);
  }
  if (grade(text) > 11) fail(`${where}: page text averages grade ${grade(text).toFixed(1)} (limit 11)`);
  if (words < 1100 || words > 2600) fail(`${where}: Farmers page has ${words} words (target 1100 to 2600)`);
  notes.push(`${where}: Farmers page ${words} words`);
  if (count(sec('data-glance'), /<dt/g) !== 5) fail(`${where}: "At a glance" must have 5 rows`);
  const cards = [...html.matchAll(/<li[^>]*data-offer="[^"]+"[\s\S]*?<\/ul>\s*<\/li>/g)].map((m) => m[0]);
  if (cards.length < 6) fail(`${where}: expected at least 6 product cards, found ${cards.length}`);
  for (const c of cards) if (!/href="https:\/\/www\.farmers\.com\/[^"]+"[^>]*data-source|data-source[^>]*href="https:\/\/www\.farmers\.com\//.test(c)) fail(`${where}: a product card has no link to Farmers' own page`);
  if (/\d+\s?%|save up to|\$\s?\d/i.test(strip(sec('data-savings')))) fail(`${where}: the savings section prints a percentage or an amount. Describe discounts in words only`);
  if (!/data-fit/.test(html) || !/data-how-we-work/.test(html) || !/data-farmers-agent/.test(html)) fail(`${where}: missing the fit, how we work or agent profile block`);
  if (!/data-disclaimer/.test(html) || !/data-facts-checked/.test(html)) fail(`${where}: missing the disclaimer or the facts last checked line`);
  if (count(html, /<details[^>]*data-fold/g) < 5) fail(`${where}: expected at least 5 folded sections`);
  if (!/data-page-chips[^>]*>\s*<ul class="flex[^"]*overflow-x-auto/.test(html)) fail(`${where}: the chip row must scroll inside its own box`);
  if (!/<div class="grid grid-cols-\[minmax\(0,1fr\)\]/.test(html) || !/<div class="min-w-0">/.test(html)) fail(`${where}: the page grid is missing its mobile width guard`);
  if (!/<script[^>]*type="module"/.test(html)) fail(`${where}: the deferred enhancement script is missing`);
  const screens = visibleScreens(art.slice(0, to > 0 ? to : undefined));
  notes.push(`${where}: default view about ${screens.toFixed(1)} phone screens (estimate)`);
  if (screens > 10.5) fail(`${where}: default view is about ${screens.toFixed(1)} phone screens (limit 10.5, estimate)`);
}

// ── Online quote tools (Thimble, Blitz) and iframes (client decision, 11 Dec 2026) ───────────────────
// Each card has a button that loads the partner's quote tool in a sandboxed iframe after a click, and a
// link that opens the partner's page in a new tab. The iframe has no src until the click. Any other
// iframe, any other framed host, or a looser security header fails the build.
const QUOTE_URLS = {
  thimble: 'https://app.thimble.com/home?brokerid=PKWX6Y4GYC&widget_source=embed',
  blitz: 'https://app.blitzinsurance.com/digital/ad48f561-9c6e-4d8e-8d25-dd37a0913666?embed=true',
};
// Which pages carry which tools comes from the registry (src/config/quote-online.js), so adding a tool
// there needs no edit here. The two tools Bret supplied are pinned to his exact addresses above.
const QUOTE_PAGES = {};
for (const [id, tool] of Object.entries(QUOTE_ONLINE)) {
  for (const hub of tool.hubs ?? []) (QUOTE_PAGES['/' + hub] ??= []).push(id);
  for (const line of tool.lines ?? []) for (const hub of tool.hubs ?? []) (QUOTE_PAGES[`/${hub}/${line}`] ??= []).push(id);
}
for (const [id, tool] of Object.entries(QUOTE_ONLINE)) {
  if (!QUOTE_URLS[id] && !FRAME_HOSTS.some((h) => tool.url.startsWith(h + '/'))) fail(`quote-online.js: ${id} points at a host that is not an approved frame host`);
  if (!tool.text || !tool.embed?.title) fail(`quote-online.js: ${id} needs a description and an iframe title`);
}
const FRAME_HOSTS = ['https://maps.google.com', 'https://www.google.com', 'https://app.thimble.com', 'https://app.blitzinsurance.com'];
{
  const hp = join(DIST, '_headers');
  const headers = existsSync(hp) ? readFileSync(hp, 'utf8') : '';
  const csp = (headers.match(/^\s*Content-Security-Policy: default-src[^\n]*/m) || [''])[0];
  const fs = ((csp.match(/frame-src ([^;]*)/) || [])[1] || '').split(/\s+/).filter(Boolean);
  if (!csp) fail('_headers: the site-wide Content-Security-Policy is missing');
  for (const h of fs) if (!FRAME_HOSTS.includes(h)) fail(`_headers: frame-src allows ${h}, which is not an approved host (${FRAME_HOSTS.join(', ')})`);
  for (const h of FRAME_HOSTS) if (!fs.includes(h)) fail(`_headers: frame-src is missing ${h}`);
  if (/frame-ancestors (?!'none')/.test(csp)) fail('_headers: frame-ancestors must stay none (our pages are never framed)');
  if (!/X-Frame-Options: DENY/.test(headers)) fail('_headers: X-Frame-Options: DENY is missing');
  const pp = (headers.match(/Permissions-Policy: [^\n]*/) || [''])[0];
  if (!/geolocation=\(("https:\/\/app\.thimble\.com")?\)/.test(pp)) fail(`_headers: geolocation may only be allowed for https://app.thimble.com (${pp})`);
  if (/camera=\([^)]+\)|microphone=\([^)]+\)/.test(pp)) fail('_headers: camera and microphone must stay off');
}
for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  const where = '/' + relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');
  for (const m of html.matchAll(/<iframe\b[^>]*>/g)) {
    const tag = m[0].replace(/&#38;|&amp;/g, '&');
    const id = (tag.match(/data-quote-embed="([^"]+)"/) || [])[1];
    if (id) {
      if (/\ssrc="/.test(tag)) fail(`${where}: the ${id} iframe has a src at load. It must load only after the visitor clicks (data-src)`);
      if (!tag.includes(`data-src="${QUOTE_URLS[id] ?? QUOTE_ONLINE[id]?.url}"`)) fail(`${where}: the ${id} iframe data-src is not the registry address`);
      if (!/\stitle="[^"]+"/.test(tag)) fail(`${where}: the ${id} iframe needs a title`);
      if (!/\ssandbox="[^"]+"/.test(tag) || /allow-top-navigation/.test(tag)) fail(`${where}: the ${id} iframe needs a sandbox without top navigation`);
      if (!/referrerpolicy="/.test(tag)) fail(`${where}: the ${id} iframe needs a referrer policy`);
      if (/allow="[^"]*\*/.test(tag)) fail(`${where}: the ${id} iframe must not use a wildcard allow`);
    } else if (!/src="https:\/\/(maps\.google\.com|www\.google\.com)\//.test(tag)) fail(`${where}: an iframe that is not Google Maps or an approved quote tool: ${tag.slice(0, 90)}`);
  }
  const want = QUOTE_PAGES[where];
  if (want) {
    const block = (html.match(/<section[^>]*data-quote-online[\s\S]*?<\/section>/) || [''])[0];
    if (!block) { fail(`${where}: the online quote cards are missing`); continue; }
    for (const id of want) {
      const li = (block.match(new RegExp('<li[^>]*data-quote-online-item="' + id + '"[\\s\\S]*?</li>')) || [''])[0];
      const tag = (li.match(/<a\b[^>]*data-quote-link[^>]*>/) || [''])[0];
      const expectUrl = QUOTE_URLS[id] ?? QUOTE_ONLINE[id].url;
      if (!tag.replace(/&#38;|&amp;/g, '&').includes('href="' + expectUrl + '"')) fail(`${where}: the ${id} new tab link does not go to ${expectUrl}`);
      if (!/rel="[^"]*sponsored[^"]*"/.test(tag) || !/rel="[^"]*noopener/.test(tag) || !/target="_blank"/.test(tag)) fail(`${where}: the ${id} link must open in a new tab with rel="sponsored noopener noreferrer"`);
      if (!new RegExp('data-embed-open="' + id + '"').test(li)) fail(`${where}: the ${id} card has no button that loads the tool in the page`);
      if (!new RegExp('data-embed-panel="' + id + '"[\\s\\S]*?<iframe[^>]*data-quote-embed="' + id + '"').test(block)) fail(`${where}: the ${id} tool panel is missing`);
      if (/>\s*(Continue to|Go to)/.test(li)) fail(`${where}: the ${id} button uses a transactional label`);
    }
    const bt = strip(block);
    // The strip stays compact: at most MAX_VISIBLE tools in view, the rest under "More tools".
    const visibleItems = (block.replace(/<details[^>]*data-more-tools[\s\S]*?<\/details>/, '').match(/data-quote-online-item=/g) || []).length;
    if (visibleItems > MAX_VISIBLE) fail(`${where}: ${visibleItems} quote tools in view, the limit is ${MAX_VISIBLE} (the rest go under "More tools")`);
    if (want.length > MAX_VISIBLE && !/data-more-tools/.test(block)) fail(`${where}: more than ${MAX_VISIBLE} tools need a "More tools" fold`);
    if (!/data-tools-about/.test(block)) fail(`${where}: the "About these tools" fold is missing`);
    if (!/privacy policy/i.test(bt)) fail(`${where}: the tool notice must say the partner's own privacy policy applies`);
    if (want.includes('blitz') && !/surplus lines/i.test(bt)) fail(`${where}: the Blitz card must carry the surplus lines notice`);
    if (/commission/i.test(bt)) fail(`${where}: the online quote cards must not mention commission (client decision, 11 Dec 2026)`);
  } else if (html.includes('data-quote-online')) fail(`${where}: online quote cards appear on a page that is not on the approved list`);
}

// ── No visible payment or commission wording on partner and quote tool pages (client decision, 11 Dec 2026) ──
// The links keep rel="sponsored", a technical label. Visible text invites questions instead ("ask us how it works").
// Whether the site must say more is a compliance question for Bret and Farmers (docs/quote-online-widgets.md).
for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  const where = '/' + relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');
  if (!(/^\/coverage-partners$/.test(where) || html.includes('data-quote-online') || html.includes('data-partner-guide'))) continue;
  const vis = strip((html.match(/<main[\s\S]*?<\/main>/) || [html])[0]);
  const m = vis.match(/\b((?<!notary )commissions?|referral fees?|we are paid|pay us|paid us|pays us|paid for referrals)\b/i);
  if (m) fail(`${where}: visible payment wording "${m[0]}". Use "ask us how it works" instead`);
}

// ── Where the long forms are offered (docs/forms-placement-plan.md, client decisions 12 Dec 2026) ──
// The commercial discovery form is linked from the Business hub, the eight business lines, the quote page and the
// contact page. The referral form is linked only from the home page "Already a customer?" block. No form page may be
// indexable, and none may be in the sitemap or llms.txt.
{
  const readPage = (r) => { const f = join(DIST, r === '/' ? 'index.html' : r.slice(1) + '.html'); return existsSync(f) ? readFileSync(f, 'utf8') : ''; };
  const need = ['/business-insurance', '/get-a-quote', '/contact', ...['general-liability', 'professional-liability-eo', 'bop', 'commercial-property', 'commercial-auto', 'workers-compensation', 'cyber-epli-do', 'inland-marine'].map((s) => `/business-insurance/${s}`)];
  for (const r of need) if (!/href="\/forms\/commercial-intake\?/.test(readPage(r))) fail(`${r}: no link to the commercial insurance discovery form`);
  if (!/href="\/forms\/workers-comp\?/.test(readPage('/business-insurance/workers-compensation'))) fail('/business-insurance/workers-compensation: no link to the workers compensation form');
  if (!/href="\/forms\/referral\?/.test(readPage('/'))) fail('/: no referral link in the Already a customer block');
  for (const f of pages) {
    const where = '/' + relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');
    const html = readFileSync(f, 'utf8');
    if (where !== '/' && /href="\/forms\/referral/.test(html)) fail(`${where}: links to the referral form (only the home page may)`);
    if (/^\/forms\//.test(where) && !/name="robots" content="[^"]*noindex/.test(html)) fail(`${where}: a form page must stay noindex`);
  }
  for (const n of ['sitemap.xml', 'llms.txt', 'llms-full.txt']) {
    const f = join(DIST, n);
    if (existsSync(f) && /\/forms\//.test(readFileSync(f, 'utf8'))) fail(`${n}: lists a form page (forms stay out of the sitemap and llms files)`);
  }
}

// ── Reviews drawer (ReviewDrawer.astro, 12 Dec 2026) ─────────────────────────────────────────────────
// Every review stays in the page as full text, every reply stays, the office names link to their pages, and every
// "Leave a review on Google" button uses that office's own review link from site.js.
{
  const dataDir = join(DIST, '..', 'src');
  const live = JSON.parse(readFileSync(join(dataDir, 'content', 'data', 'reviews-live.json'), 'utf8').replace(/^\uFEFF/, ''));
  const siteJs = readFileSync(join(dataDir, 'config', 'site.js'), 'utf8');
  const reviewUrl = {};
  for (const m of siteJs.matchAll(/id:\s*'(lees-summit|northland)'[\s\S]*?reviewUrl:\s*'([^']+)'/g)) reviewUrl[m[1]] = m[2];
  const readPage = (r) => { const f = join(DIST, r === '/' ? 'index.html' : r.slice(1) + '.html'); return existsSync(f) ? readFileSync(f, 'utf8') : ''; };
  const offices = ['lees-summit', 'northland'];
  for (const o of offices) {
    if (!/^https:\/\/g\.page\/r\/[A-Za-z0-9_-]+\/review$/.test(reviewUrl[o] ?? '')) fail(`site.js: ${o} has no Google review link (g.page/r/.../review)`);
    const shown = live.offices[o].reviews;
    const drawerOf = (html) => (html.match(new RegExp(`<ul[^>]*data-review-drawer="${o}(?:-more)?"[\\s\\S]*?</ul>`, 'g')) || []).join('\n');
    // Office page: up to 30 tabs, every reply, the quote in full.
    const page = readPage('/' + o);
    const tabs = (drawerOf(page).match(/data-review-tab/g) || []).length;
    const wantTabs = Math.min(30, shown.length);
    if (tabs !== wantTabs) fail(`/${o}: ${tabs} review tabs, expected ${wantTabs}`);
    const wantReplies = shown.slice(0, 30).filter((r) => r.response).length;
    const replies = (drawerOf(page).match(/class="rd-reply"/g) || []).length;
    if (replies !== wantReplies) fail(`/${o}: ${replies} replies in the drawer, expected ${wantReplies}`);
    const longest = [...shown.slice(0, 30)].sort((a, b) => b.text.length - a.text.length)[0];
    const plain = (s) => s.replace(/&#39;|&#x27;|&rsquo;|\u2019/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ');
    if (longest && !plain(strip(page)).includes(plain(longest.text).slice(0, 120))) fail(`/${o}: the longest review is not in the page in full`);
    const links = [...page.matchAll(/<a[^>]*href="([^"]+)"[^>]*data-review-link/g)].map((m) => m[1]);
    if (links.length < 2 || links.some((h) => h !== reviewUrl[o])) fail(`/${o}: Google review buttons must all use ${reviewUrl[o]} (found ${links.join(', ') || 'none'})`);
    // Home page: up to 6 tabs per office, the office name links to its page, and its own review button.
    const home = readPage('/');
    const homeTabs = (drawerOf(home).match(/data-review-tab/g) || []).length;
    if (homeTabs !== Math.min(6, shown.length)) fail(`/: ${homeTabs} ${o} review tabs, expected ${Math.min(6, shown.length)}`);
    if (!new RegExp(`<h3[^>]*>\\s*<a[^>]*href="/${o}"`).test(home)) fail(`/: the ${o} office name does not link to /${o}`);
    if (!new RegExp(`href="${reviewUrl[o].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*data-review-link`).test(home)) fail(`/: no Google review button for ${o} with its own review link`);
  }
  for (const f of pages) {
    const html = readFileSync(f, 'utf8');
    if (/<script[^>]*>[^<]*review-drawer/i.test(html)) fail('the review drawer must work without JavaScript');
  }
}

// ── Phone length budgets for the main pages (docs/page-length-and-scaling-plan.md) ────────────────
// The estimate counts the default view of <main> on a 390 px phone: folded sections count only their
// heading and teaser, and elements hidden on phones are skipped. It is an estimate, not a measurement.
// Privacy and terms are legal text, kept open on purpose, so they have no budget.
const PAGE_BUDGETS = { '/': 10, '/business-insurance': 8, '/personal-insurance': 8, '/life-insurance': 8, '/lees-summit': 9, '/northland': 9, '/about': 10, '/coverage-partners': 10 };
for (const [route, budget] of Object.entries(PAGE_BUDGETS)) {
  const file = join(DIST, route === '/' ? 'index.html' : route.slice(1) + '.html');
  if (!existsSync(file)) { fail(`page budget: ${route} was not built`); continue; }
  const h = readFileSync(file, 'utf8');
  const main = (h.match(/<main[\s\S]*?<\/main>/) || [h])[0];
  const sc = visibleScreens(main);
  notes.push(`page budget ${route}: about ${sc.toFixed(1)} phone screens (limit ${budget})`);
  if (sc > budget) fail(`${route}: default view is about ${sc.toFixed(1)} phone screens, over its budget of ${budget} (estimate). Fold, cap or merge content (docs/page-length-and-scaling-plan.md)`);
}

if (partnerCount === 0) fail('no partner page carries data-partner-guide. Expected the six specialty partner pages.');
else notes.push(`partner pages checked: ${partnerCount}`);

if (COVERAGE_DISCLAIMER.status !== 'approved') notes.push('NOTICE: the disclaimer wording is a DRAFT. Get approval, then set status to "approved" in src/config/carrier-facts.js.');

console.log(`\nCarrier content verification, ${carrierPages.length} page(s)`);
for (const n of notes) console.log('ℹ  ' + n);
if (failures.length) {
  console.error(`\n✗  ${failures.length} problem(s):`);
  for (const m of failures) console.error('   • ' + m);
  process.exit(1);
}
console.log('\n✓  Carrier content checks passed.');
