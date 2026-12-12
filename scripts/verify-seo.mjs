#!/usr/bin/env node
/**
 * Post-build SEO verification. website-scope.md §5.4.
 *
 * This is the automated half of the machine-readability gate. It asserts the
 * things that would silently cost rankings if they regressed:
 *
 *   1. Every one of the 7 currently-indexed URLs exists as a real static file
 *   2. Canonicals are absolute, HTTPS, bare-domain and have NO trailing slash
 *   3. Exactly one <h1> per page
 *   4. Every JSON-LD block parses, and the organization node is present
 *   5. NAP appears on every page (the live site has it on none)
 *   6. Meta description present, unique, and a sensible length
 *   7. sitemap.xml lists exactly the pages that exist
 *   8. No page has a duplicate title
 *
 * Run: npm run verify   (after npm run build)
 *
 * Exit code 1 on any failure, so it can gate a deploy.
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { STAFF_REVIEWERS } from '../src/config/review-rules.js';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SITE = 'https://insure-big.com';

/** The 7 indexed URLs, in the exact form sitemap.website.xml uses. */
const INDEXED_URLS = [
  '/',
  '/personal-insurance',
  '/business-insurance',
  '/life-insurance',
  '/get-a-quote',
  '/privacy-policy',
  '/terms-%26-conditions',
];

/** Pages added by the rebuild. Additive only — never a substitute for the above. */
const NEW_PAGES = ['/coverage-partners', '/areas-we-serve'];

/**
 * The partner destinations the live insure-big.com site links to, supplied by
 * the client on 2026-10-15. Every one must ship as a 302 /go/ redirect in
 * dist/_redirects, byte for byte. Spec 0003.
 */
const LIVE_PARTNER_URLS = [
  'https://protect.likewize.com/farmers/electronic-device-insurance?refid=ball00q&utm_medium=agent',
  'https://www.travelinsurance.com/?utm_source=pap&a_aid=65f07b225c0a4',
  'https://www.petsbest.com/enroll/step1?qv1=14089F&qv2=AGENTLINK&ci=FIGAGTLNK',
  'https://summitpointeins.com/',
  'https://fastwill.com/advisors/invite/aa4afaab2b',
  'https://14089f.propeller.insure/axelerator-public/',
  'https://solainsurance.com/quote-application/get-quote?email=bballentine%40farmersagent.com',
  'https://eventualclimate.com/request-quote/4ddde0ee-b28b-4015-918c-6d4b853d00d6',
];

const errors = [];
const warnings = [];
const notes = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

/** Walk dist/ and collect every emitted .html file. */
function walkHtml(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...walkHtml(full));
    } else if (entry.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

/** Map a dist html path to the site-relative URL path it serves. */
function urlPathFor(file) {
  let rel = relative(DIST, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'/index.html'.length);
  if (rel.endsWith('.html')) return '/' + rel.slice(0, -'.html'.length);
  return '/' + rel;
}

const htmlFiles = walkHtml(DIST);

/**
 * Tool pages, not site pages: the CMS admin lives in public/admin/ and is
 * excluded from the sitewide page checks (no canonical, no NAP, no schema)
 * and from the sitemap completeness check.
 */
const TOOL_PATHS = ['/admin'];

const siteHtmlFiles = htmlFiles.filter((f) => !TOOL_PATHS.some((p) => urlPathFor(f) === p || urlPathFor(f).startsWith(`${p}/`)));

// ── 1. Indexed URLs must exist ────────────────────────────────────────────────
if (!existsSync(DIST)) {
  fail('dist/ does not exist — run `npm run build` first.');
} else {
  for (const url of INDEXED_URLS) {
    const candidates =
      url === '/'
        ? [join(DIST, 'index.html')]
        : [join(DIST, `${url.slice(1)}.html`), join(DIST, url.slice(1), 'index.html')];
    if (!candidates.some(existsSync)) {
      fail(`INDEXED URL MISSING from build: ${url} — this URL is indexed today and must survive.`);
    }
  }

  // Pages added by the rebuild must also be present and linkable.
  // NOTE: build.format is 'file', so /reviews emits dist/reviews.html. Both forms
  // are checked so an Astro config change cannot silently break this assertion.
  for (const url of NEW_PAGES) {
    const candidates = [
      join(DIST, url.slice(1) + '.html'),
      join(DIST, url.slice(1), 'index.html'),
    ];
    if (!candidates.some(existsSync)) fail(`NEW PAGE MISSING from build: ${url}`);
  }
}

// ── Per-page checks ───────────────────────────────────────────────────────────
const titles = new Map();
const descriptions = new Map();
const canonicals = new Map();
const emitted = new Set();

for (const file of siteHtmlFiles) {
  const urlPath = urlPathFor(file);
  emitted.add(urlPath);
  const html = readFileSync(file, 'utf8');

  // 2. Canonical
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/)?.[1];
  if (!canonical) {
    fail(`${urlPath}: no <link rel="canonical">`);
  } else {
    if (!canonical.startsWith(SITE)) {
      fail(`${urlPath}: canonical is not on ${SITE} — got ${canonical}`);
    }
    if (canonical.includes('://www.')) {
      fail(`${urlPath}: canonical uses www — must be the bare domain`);
    }
    if (canonical.length > SITE.length + 1 && canonical.endsWith('/')) {
      fail(`${urlPath}: canonical has a TRAILING SLASH — got ${canonical}`);
    }
    if (canonicals.has(canonical)) {
      fail(`duplicate canonical ${canonical} on ${urlPath} and ${canonicals.get(canonical)}`);
    }
    canonicals.set(canonical, urlPath);
  }

  // 3. Exactly one h1
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count === 0) fail(`${urlPath}: no <h1>`);
  if (h1Count > 1) fail(`${urlPath}: ${h1Count} <h1> elements — must be exactly 1`);

  // 5. NAP present
  if (!html.includes('(816) 868-1787')) fail(`${urlPath}: phone number missing`);
  // NAP strings match the Google Business Profiles exactly (scope 21).
  if (!html.includes('303 SW Market St')) fail(`${urlPath}: Lee's Summit address missing`);
  if (html.includes('16 SE 3rd')) fail(`${urlPath}: still shows the old Lee's Summit address`);
  if (!html.includes('200 NE 91st St')) fail(`${urlPath}: Northland address missing`);
  // Each office publishes its own hours (Farmers agent page for Lee's Summit, Google profile for Northland).
  if (!html.includes('8:30am to 5:30pm') || !html.includes('8:00am to 5:00pm')) fail(`${urlPath}: each office's own hours are missing`);
  // Each office has its OWN number (memo point 4). Both appear on every page in the
  // footer, next to their own address.
  if (!html.includes('(816) 867-0761')) fail(`${urlPath}: Northland phone missing`);
  // An office page shows only its own number in the header and the main content.
  if (urlPath === '/northland' || urlPath === '/lees-summit') {
    const own = urlPath === '/northland' ? 'tel:+18168670761' : 'tel:+18168681787';
    const other = urlPath === '/northland' ? 'tel:+18168681787' : 'tel:+18168670761';
    for (const [label, re] of [['header', /<header[\s\S]*?<\/header>/], ['main content', /<main[\s\S]*?<\/main>/]]) {
      const part = html.match(re)?.[0] ?? '';
      if (!part.includes(own)) fail(`${urlPath}: its own phone link is missing from the ${label}`);
      if (part.includes(other)) fail(`${urlPath}: shows the other office's phone in the ${label}`);
    }
  }

  // Market statement, verbatim
  if (
    !html.includes('Kansas City metro area and communities throughout Missouri and Kansas')
  ) {
    fail(`${urlPath}: market statement missing or paraphrased`);
  }

  // 4. JSON-LD parses
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocks.length === 0) {
    fail(`${urlPath}: no JSON-LD`);
  } else {
    for (const [, body] of blocks) {
      try {
        const parsed = JSON.parse(body);
        const graph = parsed['@graph'] ?? [parsed];
        if (!graph.some((n) => n['@type'] === 'InsuranceAgency')) {
          fail(`${urlPath}: JSON-LD has no InsuranceAgency node`);
        }
      } catch (e) {
        fail(`${urlPath}: JSON-LD does not parse — ${e.message}`);
      }
    }
  }

  // 6. Title + description uniqueness
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1]?.trim();

  if (!title) {
    fail(`${urlPath}: no <title>`);
  } else {
    if (titles.has(title)) fail(`duplicate title "${title}" on ${urlPath} and ${titles.get(title)}`);
    titles.set(title, urlPath);
    const shown = title.replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');
    if (shown.length > 65) warn(`${urlPath}: title is ${shown.length} chars (aim ≤60): "${shown}"`);
  }

  // The 404 page is intentionally noindex and may share boilerplate.
  const isNoindex = /<meta\s+name="robots"\s+content="[^"]*noindex/.test(html);
  if (!isNoindex) {
    if (!desc) {
      fail(`${urlPath}: no meta description`);
    } else {
      if (descriptions.has(desc)) {
        fail(`duplicate meta description on ${urlPath} and ${descriptions.get(desc)}`);
      }
      descriptions.set(desc, urlPath);
      if (desc.length < 70) warn(`${urlPath}: meta description only ${desc.length} chars`);
      if (desc.length > 165) warn(`${urlPath}: meta description ${desc.length} chars (aim ≤160)`);
    }
  }
}

// ── 7. Sitemap matches what was emitted ───────────────────────────────────────
// /sitemap.xml is generated by src/pages/sitemap.xml.ts (we removed
// @astrojs/sitemap so we control the output exactly). It must exist, list every
// indexed URL, and contain no trailing slashes or ignored elements.
const sitemapPath = join(DIST, 'sitemap.xml');
if (!existsSync(sitemapPath)) {
  fail('dist/sitemap.xml not found — the live site serves this path and it must survive');
} else {
  const xml = readFileSync(sitemapPath, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length === 0) fail('sitemap.xml contains no <loc> entries');

  for (const loc of locs) {
    if (loc.endsWith('/') && loc !== `${SITE}/`) {
      fail(`sitemap has a trailing-slash URL: ${loc}`);
    }
    if (!loc.startsWith(SITE)) fail(`sitemap entry off-domain: ${loc}`);
  }
  for (const url of INDEXED_URLS) {
    const abs = url === '/' ? `${SITE}/` : `${SITE}${url}`;
    if (!locs.includes(abs)) fail(`sitemap is missing indexed URL: ${abs}`);
  }
  if (xml.includes('<changefreq>') || xml.includes('<priority>')) {
    fail('sitemap contains changefreq/priority, which Google ignores and we deliberately omit');
  }
  if (locs.some((l) => l.includes('/404'))) {
    fail('sitemap must not list the 404 page');
  }
  const nonPage = new Set(['/404', '/quote-received', '/llms.txt', '/sitemap.xml', ...TOOL_PATHS]);
  // A noindex page (a blog draft, for example) is meant to stay out of the sitemap.
  const noindexPaths = new Set(
    siteHtmlFiles.filter((f) => /<meta\s+name="robots"\s+content="[^"]*noindex/.test(readFileSync(f, 'utf8'))).map(urlPathFor),
  );
  const orphaned = [...emitted].filter(
    (u) => !nonPage.has(u) && !noindexPaths.has(u) && !locs.includes(u === '/' ? `${SITE}/` : `${SITE}${u}`),
  );
  if (orphaned.length) fail(`pages missing from sitemap: ${orphaned.join(', ')}`);

  const notBuilt = locs
    .map((l) => l.replace(SITE, '') || '/')
    .filter((p) => !emitted.has(p));
  if (notBuilt.length) fail(`sitemap lists pages that were not built: ${notBuilt.join(', ')}`);
}

// ── 8. llms.txt + llms-full.txt built ─────────────────────────────────────────
const llms = join(DIST, 'llms.txt');
if (!existsSync(llms)) {
  fail('dist/llms.txt missing');
} else {
  const body = readFileSync(llms, 'utf8');
  const linked = (body.match(/\]\(https:\/\/insure-big\.com/g) || []).length;
  if (linked < 30) {
    fail(`llms.txt links only ${linked} pages — it must cover the whole site`);
  }
}

// llms-full.txt is what an answer engine can actually QUOTE. The AI-visibility
// finding is that too little citable material exists about the agency, so an
// empty or thin file here is a real failure, not a cosmetic one.
const llmsFull = join(DIST, 'llms-full.txt');
if (!existsSync(llmsFull)) {
  fail('dist/llms-full.txt missing');
} else {
  const body = readFileSync(llmsFull, 'utf8');
  const kb = Buffer.byteLength(body, 'utf8') / 1024;
  if (kb < 20) fail(`llms-full.txt is only ${kb.toFixed(1)} KB — expected the whole site`);
  // Spot-check that it carries real prose, not just a link list.
  if (!body.includes('Q:')) fail('llms-full.txt contains no FAQ answers');
  if (!body.includes('(816) 868-1787')) fail('llms-full.txt is missing the phone number');
  if (!/carriers/i.test(body)) warn('llms-full.txt may be missing the carrier list');
  const serviceHeadings = (body.match(/^### /gm) || []).length;
  if (serviceHeadings < 26) {
    fail(`llms-full.txt has only ${serviceHeadings} sections — expected all 26 service lines`);
  }
  notes.push(
    `llms-full.txt is ${kb.toFixed(0)} KB, ${serviceHeadings} sections — quotable content for answer engines`,
  );
}

// ── 9. Partner links must match the live set (spec 0003) ─────────────────────
// Parity with the live site is asserted in section 12 against dist/_redirects.
notes.push('partner parity: checked against the live URL set in section 12');

// ── 10. Partner links must be safe and labelled ───────────────────────────────
// A partner link carries noopener/noreferrer, and never leaks a window handle.
for (const file of siteHtmlFiles) {
  const html = readFileSync(file, 'utf8');
  const urlPath = urlPathFor(file);
  const outbound = [...html.matchAll(/<a\b[^>]*href="\/go\/[^"]*"[^>]*>/g)].map((m) => m[0]);
  for (const tag of outbound) {
    if (!/rel="[^"]*noopener/.test(tag)) {
      fail(`${urlPath}: partner link missing rel="noopener" — ${tag.slice(0, 90)}`);
    }
  }
}

// ── 11. Reviews ───────────────────────────────────────────────────────────────
// The /reviews page was removed by the client (2026-10-26); the home page keeps
// the organization-level review markup and each location page keeps its own
// office's reviews and aggregate. The same guards run against those pages.
const homePage = join(DIST, 'index.html');
if (!existsSync(homePage)) {
  fail('dist/index.html missing');
} else {
  const html = readFileSync(homePage, 'utf8');
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!ld) {
    fail('/: no JSON-LD');
  } else {
    let parsed;
    try {
      parsed = JSON.parse(ld[1]);
    } catch (e) {
      fail(`/: JSON-LD does not parse — ${e.message}`);
    }
    if (parsed) {
      const org = (parsed['@graph'] ?? []).find((n) => n['@id'] === `${SITE}/#organization`);
      if (!org) {
        fail('/: organization node missing');
      } else {
        const reviews = org.review ?? [];
        if (reviews.length === 0) fail('/: no Review nodes');
        if (!org.aggregateRating) {
          fail('/: no aggregateRating');
        } else if (org.aggregateRating.reviewCount < 10) {
          warn(`/: aggregateRating.reviewCount is ${org.aggregateRating.reviewCount}`);
        }
        // ⚠️ A staff member's rating-only submission must NEVER be marked up as a
        // customer review. Rendered as a testimonial it would be misleading, and
        // Google's policy prohibits marking up non-genuine reviews.
        const staffNames = STAFF_REVIEWERS;
        for (const r of reviews) {
          const name = r.author?.name ?? '';
          if (staffNames.includes(name)) {
            fail(`/: STAFF review "${name}" is present in Review markup — must be excluded`);
          }
          // datePublished must only exist where a real calendar date is known.
          if ('datePublished' in r && !/^\d{4}-\d{2}-\d{2}$/.test(r.datePublished)) {
            fail(`/: malformed datePublished "${r.datePublished}"`);
          }
          // A review nested in the node it reviews must not repeat that node (Google review snippet report).
          if ('itemReviewed' in r) fail('/: a nested Review carries itemReviewed (Google calls it a directional conflict)');
        }
        notes.push(
          `/: ${reviews.length} Review nodes, aggregate ${org.aggregateRating?.ratingValue}/${org.aggregateRating?.reviewCount}, 0 staff reviews`,
        );
      }
    }
  }

  // Reviews must be reproduced in full, not truncated with an ellipsis.
  if (/&hellip;|\.\.\.<\/blockquote>/.test(html)) {
    fail('/: a review appears to be truncated — reviews must be reproduced in full');
  }
}

// Each office page carries its own reviews and aggregate, attributed to the
// right LocalBusiness node.
// The expected review counts come from the CMS data files, so the markup is checked against
// the data the editors maintain rather than a number frozen in this script.
const dataPath = (file) => new URL(`../src/content/data/${file}`, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const liveReviews = existsSync(dataPath('reviews-live.json')) ? JSON.parse(readFileSync(dataPath('reviews-live.json'), 'utf8')) : null;
const reviewCountOf = (office, file) => liveReviews?.offices?.[office]?.count ?? JSON.parse(readFileSync(dataPath(file), 'utf8')).count;
for (const [slug, expectedCount] of [['lees-summit', reviewCountOf('lees-summit', 'reviews-lees-summit.json')], ['northland', reviewCountOf('northland', 'reviews-northland.json')]]) {
  const page = join(DIST, `${slug}.html`);
  if (!existsSync(page)) {
    fail(`dist/${slug}.html missing`);
    continue;
  }
  const html = readFileSync(page, 'utf8');
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!ld) {
    fail(`/${slug}: no JSON-LD`);
    continue;
  }
  let parsed;
  try {
    parsed = JSON.parse(ld[1]);
  } catch (e) {
    fail(`/${slug}: JSON-LD does not parse — ${e.message}`);
    continue;
  }
  const officeId = `${SITE}/#location-${slug}`;
  const org = (parsed['@graph'] ?? []).find((n) => n['@id'] === `${SITE}/#organization`);
  const node = (org?.location ?? []).find((n) => n['@id'] === officeId);
  if (!node) {
    fail(`/${slug}: office node ${officeId} missing`);
    continue;
  }
  const reviews = node.review ?? [];
  if (reviews.length === 0) fail(`/${slug}: no Review nodes on the office node`);
  if (node.aggregateRating?.reviewCount !== expectedCount) {
    fail(`/${slug}: office aggregate reviewCount is ${node.aggregateRating?.reviewCount}, expected ${expectedCount}`);
  }
  for (const r of reviews) {
    if ('itemReviewed' in r) {
      fail(`/${slug}: a nested Review carries itemReviewed (Google calls it a directional conflict)`);
    }
    if (STAFF_REVIEWERS.some((s) => s.toLowerCase() === String(r.author?.name ?? '').toLowerCase())) {
      fail(`/${slug}: STAFF review "${r.author?.name}" is present in Review markup`);
    }
    if ('datePublished' in r && !/^\d{4}-\d{2}-\d{2}$/.test(r.datePublished)) fail(`/${slug}: malformed datePublished "${r.datePublished}"`);
  }
  notes.push(`/${slug}: ${reviews.length} Review nodes, aggregate ${node.aggregateRating?.ratingValue}/${node.aggregateRating?.reviewCount}`);
}

// ── 12. Partner redirects generated, all eight live URLs shipped ──────────────
const redirects = join(DIST, '_redirects');
if (!existsSync(redirects)) {
  fail('dist/_redirects missing');
} else {
  const body = readFileSync(redirects, 'utf8');
  const goRules = (body.match(/^\/go\//gm) || []).length;
  if (goRules === 0) fail('_redirects has no /go/ partner rules — postbuild did not run');
  for (const url of LIVE_PARTNER_URLS) {
    if (!body.includes(url)) {
      fail(`_redirects is missing the live partner URL: ${url}`);
    }
  }
  // Every /go/ rule must be a 302: a permanent redirect would hand the partner
  // the authority for that path.
  const badStatus = body
    .split('\n')
    .filter((l) => l.startsWith('/go/') && !/\s302(\s|$)/.test(l));
  if (badStatus.length) {
    fail(`${badStatus.length} /go/ rule(s) are not 302: ${badStatus.join(' | ')}`);
  }
  notes.push(`_redirects: ${goRules} tracked partner redirect(s), all ${LIVE_PARTNER_URLS.length} live URLs shipped`);
}
// ── 13. FONTS — the claim must be true ───────────────────────────────────────
// W2: the site must actually ship self-hosted brand fonts. This assertion exists
// because an earlier build pass named the fonts in CSS while shipping none.
const fontsCssPath = join(DIST, 'fonts.css');
if (!existsSync(fontsCssPath)) {
  fail('dist/fonts.css missing — @font-face declarations not generated');
} else {
  const faces = (readFileSync(fontsCssPath, 'utf8').match(/@font-face/g) || []).length;
  if (faces < 5) fail(`fonts.css declares only ${faces} faces — expected 5`);
  notes.push(`fonts: ${faces} @font-face declarations`);
}
const fontDir = join(DIST, 'fonts');
if (!existsSync(fontDir)) {
  fail('dist/fonts/ missing — no self-hosted font files shipped');
} else {
  const woff2 = readdirSync(fontDir).filter((f) => f.endsWith('.woff2'));
  if (woff2.length < 5) fail(`dist/fonts has only ${woff2.length} woff2 files — expected 5`);
  notes.push(`fonts: ${woff2.length} woff2 files (${(woff2.reduce((n, f) => n + statSync(join(fontDir, f)).size, 0) / 1024).toFixed(1)} KB)`);
}

// ── 14. TYPOGRAPHY — no content below 16px, prose at 18px ────────────────────
// W1: 456 paragraphs used to render at 14px. The escalation lives in global.css
// and lands in the built CSS, so assert the declaration made it through the build.
// Local CSS walk — walkHtml above is html-only, so recurse here instead.
function walkCss(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walkCss(full));
    else if (entry.endsWith('.css')) out.push(full);
  }
  return out;
}
let builtCss = '';
for (const f of walkCss(DIST)) {
  builtCss += readFileSync(f, 'utf8');
}
if (!builtCss.includes('font-size:1.125rem')) {
  fail('built CSS has no 18px prose rule — .prose-page p is not 1.125rem');
}
if (!builtCss.includes('main p.text-sm')) {
  fail('built CSS has no content-size escalation rule — text-sm paragraphs still render at 14px');
}
notes.push('typography: 18px prose + 16px content floor rules present');

// ── 14b. ACCESSIBILITY — focus visibility, skip link, no gold as text ────────
// The brand gold #bd9b01 is 2.6:1 on white and fails WCAG AA for any text. It
// is allowed for borders, icons and fills only. The focus rule and the skip
// link must survive every build, or keyboard users lose their way in.
if (!builtCss.includes(':focus-visible')) {
  fail('built CSS has no :focus-visible rule — keyboard focus would be invisible');
}
if (!builtCss.includes('.skip-link:focus')) {
  fail('built CSS has no .skip-link:focus rule — the skip link could never appear');
}
let goldAsText = 0;
for (const file of siteHtmlFiles) {
  goldAsText += (readFileSync(file, 'utf8').match(/text-\[var\(--color-brand-500\)\]/g) || []).length;
}
if (goldAsText > 0) {
  fail(`built HTML uses the brand gold as text color on ${goldAsText} element(s) — 2.6:1 on white fails WCAG AA`);
}
notes.push('accessibility: focus-visible rule, skip link rule, and no gold-as-text asserted');

// ── 15. OG IMAGE — every page must carry one ──────────────────────────────────
for (const file of siteHtmlFiles) {
  const html = readFileSync(file, 'utf8');
  const urlPath = urlPathFor(file);
  if (!/<meta property="og:image"/.test(html)) {
    fail(`${urlPath}: no og:image — shared links would render as bare text`);
  }
}

// ── 16. SPECIALIST PAGES — original content floor + FAQ ───────────────────────
// W3: every specialist page must carry substantive original content and a FAQ
// block. Word count is measured on the visible text inside <main>.
const SPECIALIST_SLUGS = ['surety-bonds','travel','pet','device-protection','sola-wind-hail','premium-lock','farmers-insurance'];
for (const slug of SPECIALIST_SLUGS) {
  const f = join(DIST, 'specialty', `${slug}.html`);
  if (!existsSync(f)) { fail(`/specialty/${slug} missing`); continue; }
  const html = readFileSync(f, 'utf8');
  // A page with the buyer's guide layout (data-partner-guide) carries its original content in the guide blocks.
  if (!html.includes('Understanding') && !html.includes('data-partner-guide') && !html.includes('data-farmers-guide')) {
    fail(`/specialty/${slug}: missing the original explanatory section`);
  }
  if (!html.includes('<summary')) {
    fail(`/specialty/${slug}: no FAQ block`);
  }
  const main = (html.match(/<main[\s\S]*?<\/main>/) || [''])[0]
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ');
  const words = (main.match(/\b[a-z]{2,}\b/gi) || []).length;
  if (words < 300) {
    fail(`/specialty/${slug}: only ${words} words of visible content — floor is 300`);
  }
}
notes.push(`specialty pages: content floor checked for ${SPECIALIST_SLUGS.length} pages`);

// ── Team: the About page names every member from the CMS data ───────────────
{
  const aboutFile = join(DIST, 'about.html');
  const teamData = JSON.parse(readFileSync(new URL('../src/content/data/team.json', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'), 'utf8').replace(/^\uFEFF/, ''));
  if (!existsSync(aboutFile)) fail('dist/about.html missing');
  else {
    const aboutHtml = readFileSync(aboutFile, 'utf8');
    for (const m of teamData.members) {
      if (!aboutHtml.includes(m.name)) fail(`/about: team member "${m.name}" is missing from the page`);
      if (!aboutHtml.includes(m.photo)) fail(`/about: photo for "${m.name}" (${m.photo}) is missing from the page`);
    }
    notes.push(`/about lists all ${teamData.members.length} team members`);
  }
}

// ── 17. PARTNER PRODUCT PAGES: no form, one referral button ──────────────────
// Rule (6 Nov 2026): each of the eight partner product pages carries ONE quote
// button that goes straight to the partner's referral link, opens in a new tab,
// is rel="sponsored noopener noreferrer", and has no on-site form in front of it.
// Medicare and Estate Planning are Life & Health pages (under /life-insurance) and
// are not listed under Specialty. "Continue to" / "Go to" labels stay banned.
{
  const decode = (s) => s.replace(/&#38;|&amp;/g, '&');
  const PARTNER_PAGES = {
    '/specialty/device-protection': 'https://protect.likewize.com/farmers/electronic-device-insurance?refid=ball00q&utm_medium=agent',
    '/specialty/travel': 'https://www.travelinsurance.com/?utm_source=pap&a_aid=65f07b225c0a4',
    '/specialty/pet': 'https://www.petsbest.com/enroll/step1?qv1=14089F&qv2=AGENTLINK&ci=FIGAGTLNK',
    '/life-insurance/medicare': 'https://summitpointeins.com/',
    '/life-insurance/estate-planning': 'https://fastwill.com/advisors/invite/aa4afaab2b',
    '/specialty/surety-bonds': 'https://14089f.propeller.insure/axelerator-public/',
    '/specialty/sola-wind-hail': 'https://solainsurance.com/quote-application/get-quote?email=bballentine%40farmersagent.com',
    '/specialty/premium-lock': 'https://eventualclimate.com/request-quote/4ddde0ee-b28b-4015-918c-6d4b853d00d6',
  };
  for (const [pagePath, url] of Object.entries(PARTNER_PAGES)) {
    const file = join(DIST, pagePath.slice(1) + '.html');
    if (!existsSync(file)) { fail(`partner page ${pagePath} is missing`); continue; }
    const html = decode(readFileSync(file, 'utf8'));
    const ctas = [...html.matchAll(/<a\b[^>]*data-partner-cta[^>]*>/g)].map((m) => m[0]);
    if (ctas.length === 0) { fail(`${pagePath}: no partner quote button`); continue; }
    for (const tag of ctas) {
      if (!tag.includes(`href="${url}"`)) fail(`${pagePath}: partner button does not go to ${url}`);
      if (!/rel="[^"]*sponsored[^"]*"/.test(tag) || !/rel="[^"]*noopener/.test(tag)) {
        fail(`${pagePath}: partner button must be rel="sponsored noopener noreferrer"`);
      }
      if (!/target="_blank"/.test(tag)) fail(`${pagePath}: partner button must open in a new tab`);
    }
    if (/data-quote-cta|id="quote-form"|<form\b/.test(html)) fail(`${pagePath}: a partner page must not carry an on-site form or quote card`);
    if (/jotform/i.test(html)) fail(`${pagePath}: still references Jotform`);
  }
  // Non partner product pages must NOT carry a partner button.
  const nonPartner = join(DIST, 'personal-insurance', 'home.html');
  if (existsSync(nonPartner) && /data-partner-cta/.test(readFileSync(nonPartner, 'utf8'))) {
    fail('/personal-insurance/home: a non partner page carries a partner button');
  }
  // The Specialty menu lists the seven /specialty pages only. Medicare and Estate
  // Planning belong to the Life & Health hub and are reached from there.
  const homeHtml = readFileSync(join(DIST, 'index.html'), 'utf8');
  const menuStart = homeHtml.indexOf('href="/specialty/surety-bonds"');
  const menuEnd = homeHtml.indexOf('href="/about"', menuStart);
  const menu = menuStart >= 0 && menuEnd > menuStart ? homeHtml.slice(menuStart, menuEnd) : '';
  if (!menu.includes('href="/specialty/device-protection"')) fail('Specialty menu is missing /specialty/device-protection');
  for (const stray of ['/life-insurance/medicare', '/life-insurance/estate-planning']) {
    if (menu.includes(`href="${stray}"`)) fail(`Specialty menu must not list ${stray}; it belongs to Life & Health`);
  }
  for (const file of siteHtmlFiles) {
    const html = readFileSync(file, 'utf8');
    for (const banned of ['Continue to', 'Go to']) {
      if (new RegExp(`<a[^>]*data-partner-cta[^>]*>[^<]*${banned}`).test(html)) {
        fail(`${urlPathFor(file)}: partner button uses transactional label "${banned}"`);
      }
    }
  }
  notes.push(`partner pages: ${Object.keys(PARTNER_PAGES).length} pages carry one referral button and no form`);
  // Medicare pages carry the CMS style notice and never the old partner name.
  for (const p of ['/life-insurance/medicare']) {
    const f = join(DIST, p.slice(1) + '.html');
    if (!existsSync(f)) continue;
    const html = readFileSync(f, 'utf8');
    if (!/data-medicare-notice/.test(html)) fail(`${p}: the Medicare notice block is missing`);
    for (const need of ['1-800-MEDICARE', 'Medicare.gov', 'State Health Insurance Assistance Program']) {
      if (!html.includes(need)) fail(`${p}: the Medicare notice must mention "${need}"`);
    }
    if (/Chris Bell Insurance, a licensed/.test(html)) fail(`${p}: stale Chris Bell Insurance partner wording`);
  }
}
// ── 17b. Farmers Insurance page: Bret's official Farmers agent pages ─────────
// Two plain outbound buttons (one per office, not paid referrals), new tab, noopener noreferrer.
{
  const FARMERS_URLS = [
    'https://agents.farmers.com/mo/lees-summit/bret-ballentine/',
    'https://agents.farmers.com/mo/kansas-city/bret-ballentine/',
  ];
  const file = join(DIST, 'specialty', 'farmers-insurance.html');
  if (!existsSync(file)) fail('/specialty/farmers-insurance is missing');
  else {
    const html = readFileSync(file, 'utf8');
    const tags = [...html.matchAll(/<a\b[^>]*data-farmers-agent-link[^>]*>/g)].map((m) => m[0]);
    if (tags.length !== FARMERS_URLS.length) fail(`/specialty/farmers-insurance: expected ${FARMERS_URLS.length} Farmers agent buttons, found ${tags.length}`);
    for (const url of FARMERS_URLS) {
      if (!tags.some((t) => t.includes(`href="${url}"`))) fail(`Farmers agent button to ${url} is missing`);
    }
    for (const tag of tags) {
      if (!/target="_blank"/.test(tag)) fail('Farmers agent button must open in a new tab');
      if (!/rel="[^"]*noopener[^"]*noreferrer/.test(tag)) fail('Farmers agent button must be rel="noopener noreferrer"');
      if (/sponsored/.test(tag)) fail('Farmers agent button is the agency profile, not a paid referral: no rel="sponsored"');
    }
    notes.push("Farmers page: buttons to Bret's two official Farmers agent pages");
  }
}
// ── 18. Local intent, one carrier claim, entity links (16 Nov 2026) ──────────
// From docs/seo-aeo-competitor-gap.md: the winners say the city in the title and headline,
// state ONE countable carrier claim, and tie their profiles to one entity. These checks keep
// those wins from regressing. 11 Dec 2026: Bret asked to drop the word "independent" so the
// agency stays tied to Farmers, so the title, headline and first paragraph now say Farmers
// and the city instead. docs/home-hero-and-farmers-page-plan.md has the reasoning.
{
  const decodeAll = (s) => s.replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&rsquo;|&#8217;/g, "'");
  const read = (p) => (existsSync(join(DIST, p)) ? decodeAll(readFileSync(join(DIST, p), 'utf8')) : '');
  const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const h1Of = (h) => text((h.match(/<h1[\s\S]*?<\/h1>/) || [''])[0]).trim();
  const titleOf = (h) => (h.match(/<title>([^<]*)/) || [])[1] || '';

  // Home: city and Farmers in the title and headline, quotable first paragraph.
  const home = read('index.html');
  if (!/Lee's Summit/.test(titleOf(home)) || !/Farmers/.test(titleOf(home))) fail("/: the title must say Farmers and Lee's Summit");
  if (!/Lee's Summit/.test(h1Of(home)) || !/Kansas City/.test(h1Of(home)) || !/Farmers/.test(h1Of(home))) fail("/: the <h1> must say Farmers, Lee's Summit and Kansas City");
  if (!/Farmers-appointed agency/.test(text(home))) fail('/: the first paragraph must say Farmers-appointed agency');
  // The hero must not drift back to filler or to a service area wider than Missouri and Kansas.
  const heroText = text(home.slice(home.indexOf('<h1'), home.indexOf('<h1') + 3500));
  for (const bad of [/\bMidwest\b/i, /comprehensive/i, /tailored/i, /unique needs/i, /exceptional/i, /competitive pric/i, /\bindependent\b/i]) {
    if (bad.test(heroText)) fail(`/: the hero contains ${bad}. Keep the service area to Missouri and Kansas and avoid filler (docs/home-hero-and-farmers-page-plan.md)`);
  }

  // Farmers page: local title and headline.
  const farmers = read('specialty/farmers-insurance.html');
  if (!/Lee's Summit/.test(titleOf(farmers)) || !/Lee's Summit/.test(h1Of(farmers))) fail("/specialty/farmers-insurance: title and <h1> must say Lee's Summit");

  // One carrier claim: any "<number>+ carriers" on any page must be the single claim.
  const CLAIM = '50+';
  for (const file of siteHtmlFiles) {
    const t = text(decodeAll(readFileSync(file, 'utf8')));
    for (const m of t.matchAll(/(\d+\+?)\s+(?:top[- ]rated\s+)?carriers/gi)) {
      if (m[1] !== CLAIM) fail(`${urlPathFor(file)}: carrier claim "${m[0]}" must be "${CLAIM} carriers" (src/config/site.js carriersClaim)`);
    }
  }

  // Farmers agency that also compares other carriers, explained on the home page, About and both offices.
  for (const p of ['index.html', 'about.html', 'lees-summit.html', 'northland.html']) {
    if (!/Farmers agency that compares other carriers/.test(read(p))) fail(`/${p.replace(/\.html$/, '').replace(/^index$/, '')}: the Farmers and other carriers explanation is missing`);
  }

  // Entity links: each office ties to its own official Farmers agent page.
  const graphOf = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => { try { const o = JSON.parse(m[1]); return o['@graph'] || [o]; } catch { return []; } });
  const org = graphOf(readFileSync(join(DIST, 'index.html'), 'utf8')).find((n) => n['@type'] === 'InsuranceAgency');
  const wantSameAs = { 'lees-summit': 'https://agents.farmers.com/mo/lees-summit/bret-ballentine/', northland: 'https://agents.farmers.com/mo/kansas-city/bret-ballentine/' };
  for (const [id, url] of Object.entries(wantSameAs)) {
    const loc = (org?.location || []).find((l) => l['@id']?.endsWith('#location-' + id));
    if (!loc?.sameAs?.includes(url)) fail(`schema: the ${id} office node must have sameAs ${url}`);
  }
  const site = graphOf(readFileSync(join(DIST, 'index.html'), 'utf8')).find((n) => n['@type'] === 'WebSite');
  if (!site?.alternateName) fail('schema: WebSite must carry alternateName (BIG) so Google can show the short site name');

  // Profiles: the business's own on the agency node, Bret's on his Person node, Yelp on the Lee's Summit office.
  const graph = graphOf(readFileSync(join(DIST, 'index.html'), 'utf8'));
  const bret = graph.find((n) => n['@type'] === 'Person' && /#bret-ballentine$/.test(n['@id'] || ''));
  if (!bret) fail('schema: the Bret Ballentine Person node is missing');
  else {
    for (const need of ['https://www.linkedin.com/in/ballentinebret', 'https://agents.farmers.com/mo/lees-summit/bret-ballentine/']) {
      if (!bret.sameAs?.includes(need)) fail(`schema: Bret's Person node must have sameAs ${need}`);
    }
    if (org?.founder?.['@id'] !== bret['@id']) fail('schema: the agency node must name Bret as founder');
  }
  if (!org?.sameAs?.some((u) => /hagerty\.com/.test(u))) fail('schema: the agency node must carry the Hagerty agency profile in sameAs');
  const lsNode = (org?.location || []).find((l) => l['@id']?.endsWith('#location-lees-summit'));
  if (!lsNode?.sameAs?.some((u) => /yelp\.com\/biz\/farmers-insurance-bret-ballentine-lees-summit/.test(u))) fail("schema: the Lee's Summit office must carry its Yelp listing in sameAs");
  // About: Bret must be the same entity, not a second Bret.
  const aboutHtml = read('about.html');
  if (!/#bret-ballentine/.test(aboutHtml)) fail('/about: the team entry for Bret must carry the shared Person @id');

  notes.push('local intent: home and Farmers page carry the city and Farmers; one carrier claim (50+); Farmers and other carriers explained; offices tied to their Farmers pages');
}

// ── 13. Blog (spec 0004) ─────────────────────────────────────────────────────
// Duplicate slugs or malformed frontmatter already fail the build itself
// (the collection schema and Astro's duplicate path check). This section
// guards the visibility rules: drafts stay out of the sitemap, published
// posts appear in it, and the blog index exists.
const blogContentDir = new URL('../src/content/blog/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const blogIndexHtml = join(DIST, 'blog.html');
if (!existsSync(blogIndexHtml)) {
  fail('dist/blog.html missing');
} else {
  const sitemapBody = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  if (!sitemapBody.includes(`${SITE}/blog`)) fail('/blog missing from the sitemap');
  const seen = new Map();
  for (const name of readdirSync(blogContentDir)) {
    if (!name.endsWith('.md')) continue;
    const raw = readFileSync(join(blogContentDir, name), 'utf8');
    const slug = (raw.match(/^slug:\s*['"]?([\w-]+)/m) ?? [])[1];
    const draft = /^draft:\s*true/m.test(raw);
    if (!slug) {
      fail(`blog post ${name}: no slug in frontmatter`);
      continue;
    }
    if (seen.has(slug)) fail(`blog: duplicate slug "${slug}" (${seen.get(slug)} and ${name})`);
    seen.set(slug, name);
    const inSitemap = sitemapBody.includes(`${SITE}/blog/${slug}`);
    if (draft && inSitemap) fail(`blog: draft post "${slug}" appears in the sitemap`);
    if (!draft && !inSitemap) fail(`blog: published post "${slug}" missing from the sitemap`);
    const postHtml = join(DIST, 'blog', `${slug}.html`);
    if (!existsSync(postHtml)) {
      fail(`blog: post page dist/blog/${slug}.html missing`);
      continue;
    }
    const html = readFileSync(postHtml, 'utf8');
    if (draft && !html.includes('name="robots" content="noindex')) {
      fail(`blog: draft post "${slug}" is not noindexed`);
    }
    // E-E-A-T: every post names a real author, shows the byline and the author box, carries the author
    // in BlogPosting markup, and has a described cover that is also its social image.
    if (!draft) {
      const author = (raw.match(/^author:\s*(.+)$/m) ?? [])[1]?.trim();
      if (!author) fail(`blog: "${slug}" has no author`);
      if (!/data-byline/.test(html)) fail(`blog: "${slug}" shows no byline`);
      if (/^Bret/i.test(author ?? '') && !/data-author-box/.test(html)) fail(`blog: "${slug}" has no author box`);
      const ldm = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      const post = ldm ? (JSON.parse(ldm[1])['@graph'] ?? []).find((n) => n['@type'] === 'BlogPosting') : null;
      if (!post) fail(`blog: "${slug}" has no BlogPosting markup`);
      else {
        if (!post.author || (!post.author['@id'] && !post.author.name)) fail(`blog: "${slug}" BlogPosting has no author`);
        if (/^Bret/i.test(author ?? '') && post.author?.['@id'] !== `${SITE}/#bret-ballentine`) fail(`blog: "${slug}" author is not linked to Bret's Person node`);
        if (!post.image?.url) fail(`blog: "${slug}" BlogPosting has no image`);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(post.dateModified ?? '')) fail(`blog: "${slug}" has no dateModified`);
      }
      const cover = (raw.match(/^cover:\s*(.+)$/m) ?? [])[1]?.trim();
      if (!cover) fail(`blog: "${slug}" has no cover image`);
      else {
        const og = (html.match(/<meta property="og:image" content="([^"]+)"/) ?? [])[1] ?? '';
        if (!og.endsWith(cover)) fail(`blog: "${slug}" social image (${og}) is not its cover (${cover})`);
        const alt = (html.match(new RegExp(`<img[^>]*src="${cover.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}"[^>]*alt="([^"]*)"`)) ?? [])[1];
        if (!alt) fail(`blog: "${slug}" cover has no alt text on the page`);
      }
    }
  }
  if (seen.size) notes.push(`blog posts: ${[...seen.keys()].join(', ')}`);
}

// ── 12.5. AISO schema and zero-click FAQs (scope 19 and 20) ─────────────────
// The org node must carry Bret's broad capability phrases and the four
// product nodes (an Offer whose itemOffered is a Service; schema.org has no InsuranceProduct
// type). Every FAQ on a page must open with a short answer
// of 45 words or fewer, the zero-click pattern.
{
  const homeHtml = readFileSync(join(DIST, 'index.html'), 'utf8');
  const blocks = [...homeHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => {
    try {
      return JSON.parse(m[1]);
    } catch {
      return null;
    }
  });
  const flat = blocks.flatMap((b) => (Array.isArray(b) ? b : b?.['@graph'] ?? (b ? [b] : [])));
  const org = (flat.find((n) => n?.['@id'] === `${SITE}/#organization`) ?? null);
  if (!org) {
    fail('org node missing from the homepage graph');
  } else {
    const knows = org.knowsAbout ?? [];
    for (const phrase of ['Commercial Risk Management', 'Asset Protection', 'Estate Planning', 'Property and Casualty Insurance']) {
      if (!knows.includes(phrase)) fail(`org knowsAbout missing "${phrase}"`);
    }
    const offers = org.makesOffer ?? [];
    if (offers.length !== 4) {
      fail(`org makesOffer must carry exactly 4 Offer nodes, found ${offers.length}`);
    } else {
      for (const name of ['Homeowners Insurance', 'Automobile Insurance', 'Life Insurance', 'Commercial Business Insurance']) {
        const hit = offers.find((o) => o['@type'] === 'Offer' && o.itemOffered?.['@type'] === 'Service' && o.itemOffered.name === name);
        if (!hit) fail(`org makesOffer missing an Offer with a Service "${name}"`);
        else if (!hit.itemOffered.serviceType) fail(`org makesOffer Service "${name}" has no serviceType`);
      }
    }

    // Service area (memo point 1): counties and neighborhoods must survive.
    const areas = (org.areaServed ?? []).map((a) => a?.name);
    for (const area of [
      'Jackson County, Missouri',
      'Cass County, Missouri',
      'Clay County, Missouri',
      'Platte County, Missouri',
      'Johnson County, Kansas',
      'Wyandotte County, Kansas',
      "Downtown Lee's Summit",
      'Northland',
    ]) {
      if (!areas.includes(area)) fail(`org areaServed missing "${area}"`);
    }

    // Each office is its own Google Business Profile. Bret does not control the Lee's Summit
    // profile (Farmers compliance does) and it is named like Northland, so the two offices share
    // the listing name and are told apart by address and phone: those must never be the same.
    const OFFICES = {
      [`${SITE}/#location-lees-summit`]: { name: 'Farmers Insurance - Bret Ballentine', phone: '(816) 868-1787' },
      [`${SITE}/#location-northland`]: { name: 'Farmers Insurance - Bret Ballentine', phone: '(816) 867-0761' },
    };
    if (org.telephone !== '(816) 868-1787') {
      fail(`org telephone must be the main line (816) 868-1787, found "${org.telephone}"`);
    }
    for (const [id, want] of Object.entries(OFFICES)) {
      const office = (org.location ?? []).find((l) => l?.['@id'] === id);
      if (!office) {
        fail(`org location node missing: ${id}`);
        continue;
      }
      if (office.name !== want.name) fail(`office ${id} name "${office.name}" must be exactly "${want.name}"`);
      if (office.telephone !== want.phone) fail(`office ${id} telephone "${office.telephone}" must be exactly "${want.phone}"`);
    }
    const [o1, o2] = (org.location ?? []);
    if (o1 && o2 && (o1.address?.streetAddress === o2.address?.streetAddress || o1.telephone === o2.telephone)) fail('the two offices must not share an address or a phone number');
    // Bret's credentials are in his Person markup and visible on the About page.
    const bretNode = flat.find((n) => n?.['@id'] === `${SITE}/#bret-ballentine`);
    if (!bretNode?.hasCredential?.identifier) fail('Bret Person node has no license credential');
    const farmersPage = join(DIST, 'specialty', 'farmers-insurance.html');
    if (existsSync(farmersPage)) {
      const fh = readFileSync(farmersPage, 'utf8');
      for (const need of ['Licensed in Arizona, Illinois, Kansas, Missouri and Nebraska', 'Agent license #8437398']) if (!fh.includes(need)) fail(`/specialty/farmers-insurance must show "${need}"`);
    }
    const aboutPage = join(DIST, 'about.html');
    if (existsSync(aboutPage) && readFileSync(aboutPage, 'utf8').includes('data-bret-facts')) fail('the About page must not carry the licence and credentials block (it lives on the Farmers Insurance page)');
  }
}

for (const file of siteHtmlFiles) {
  const html = readFileSync(file, 'utf8');
  // Count only inside the FAQ section (the nav also uses details/summary). The
  // FaqBlock component marks its section with data-faq so this never depends on
  // spacing classes.
  const faqSections = html.split('<section data-faq').slice(1);
  for (const chunk of faqSections) {
    // The block has no nested sections, so its first </section> closes it.
    const section = chunk.split('</section>')[0];
    // The "More questions" wrapper (data-faq-more) is a folder, not a question.
    const detailsCount = (section.match(/<details(?![^>]*data-faq-more)[\s>]/g) || []).length;
    const shorts = [...section.matchAll(/<p class="faq-short[^"]*"[^>]*>([\s\S]*?)<\/p>/g)].map((m) =>
      m[1].replace(/<[^>]+>/g, '').trim(),
    );
    const urlPath = urlPathFor(file);
    if (shorts.length !== detailsCount) {
      fail(`${urlPath}: ${detailsCount} FAQ question(s) but ${shorts.length} short answer(s) — every FAQ needs a zero-click lead`);
    }
    for (const s of shorts) {
      const words = s.split(/\s+/).filter(Boolean).length;
      if (words > 45) fail(`${urlPath}: a short answer runs ${words} words (ceiling 45)`);
    }
  }
}

// ── 18. INDEXING READINESS: Google, Bing, Apple and Brave must be able to find every page ──
// Brave follows Googlebot and ignores robots.txt for delisting, so the checks below (crawlable,
// in the sitemap, linked, self canonical, no stray noindex) cover all four engines.
{
  const decode = (s) => s.replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&rsquo;/g, '\u2019');
  const sitemapFile = join(DIST, 'sitemap.xml');
  const sitemapPaths = new Set(
    existsSync(sitemapFile)
      ? [...readFileSync(sitemapFile, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].replace(/&amp;/g, '&')).pathname)
      : [],
  );
  const inbound = new Map();
  const pages = [];
  for (const file of siteHtmlFiles) {
    const html = readFileSync(file, 'utf8');
    const p = urlPathFor(file);
    if (p === '/404') continue;
    const noindex = /name="robots" content="[^"]*noindex/.test(html);
    pages.push({ p, html, noindex });
    for (const m of html.matchAll(/<a\s[^>]*href="(\/[^"#?]*)/g)) {
      const t = m[1].replace(/\/$/, '') || '/';
      if (t === p) continue;
      if (!inbound.has(t)) inbound.set(t, new Set());
      inbound.get(t).add(p);
    }
  }
  let indexable = 0;
  for (const { p, html, noindex } of pages) {
    if (noindex) {
      if (sitemapPaths.has(p)) fail(`${p}: is noindex but listed in the sitemap`);
      continue;
    }
    indexable++;
    if (!sitemapPaths.has(p)) fail(`${p}: indexable but missing from sitemap.xml`);
    const n = inbound.get(p)?.size ?? 0;
    if (p !== '/' && n < 3) fail(`${p}: only ${n} internal link(s) point here (need 3 or more so crawlers find it)`);
    const canon = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (!canon || new URL(canon).pathname !== p) fail(`${p}: canonical must point to itself (got ${canon})`);
  }
  for (const sp of sitemapPaths) {
    if (!pages.some((x) => x.p === sp)) fail(`sitemap lists ${sp} but no such page was built`);
  }
  // robots.txt: no engine that matters may be blocked from the whole site.
  const robotsFile = join(DIST, 'robots.txt');
  if (!existsSync(robotsFile)) {
    fail('dist/robots.txt is missing');
  } else {
    const groups = [];
    let cur = null;
    for (const raw of readFileSync(robotsFile, 'utf8').split(/\r?\n/)) {
      const line = raw.replace(/#.*/, '').trim();
      const m = line.match(/^(user-agent|disallow|allow|sitemap):\s*(.*)$/i);
      if (!m) continue;
      const k = m[1].toLowerCase();
      if (k === 'user-agent') { if (!cur || cur.rules.length) { cur = { agents: [], rules: [] }; groups.push(cur); } cur.agents.push(m[2].toLowerCase()); }
      else if (cur) cur.rules.push([k, m[2]]);
    }
    for (const bot of ['googlebot', 'bingbot', 'applebot', '*']) {
      const g = groups.find((x) => x.agents.includes(bot)) ?? groups.find((x) => x.agents.includes('*'));
      if (g?.rules.some(([k, v]) => k === 'disallow' && v === '/')) fail(`robots.txt blocks ${bot} from the whole site`);
    }
    if (!/^sitemap:\s*https:\/\/insure-big\.com\/sitemap\.xml/im.test(readFileSync(robotsFile, 'utf8'))) fail('robots.txt must point to https://insure-big.com/sitemap.xml');
  }
  // IndexNow key file (Bing): present, and its content equals its name.
  const keyFiles = existsSync(DIST) ? readdirSync(DIST).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f)) : [];
  if (keyFiles.length !== 1) fail('exactly one IndexNow key file (<32 hex>.txt) must ship in dist/');
  else if (readFileSync(join(DIST, keyFiles[0]), 'utf8').trim() !== keyFiles[0].replace('.txt', '')) fail('IndexNow key file content must equal its file name');
  // Blog posts: FAQPage markup must match the visible questions.
  for (const { p, html, noindex } of pages) {
    if (noindex || !/^\/blog\/[^/]+$/.test(p) || !html.includes('Questions we have been asked')) continue;
    const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
      try { const o = JSON.parse(m[1]); return o['@graph'] || [o]; } catch { return []; }
    });
    const faq = nodes.find((n) => n['@type'] === 'FAQPage');
    if (!faq?.mainEntity?.length) { fail(`${p}: has a Questions block but no FAQPage markup`); continue; }
    const visible = decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
    for (const q of faq.mainEntity) if (!visible.includes(q.name)) fail(`${p}: FAQ question not visible on the page: "${q.name}"`);
  }
  notes.push(`indexing: ${indexable} indexable pages are in the sitemap, self canonical and linked 3+ times; robots.txt allows Google, Bing, Apple; IndexNow key ships`);
}

// ── Report ────────────────────────────────────────────────────────────────────
const n = emitted.size;
console.log(`\nSEO verification — ${n} page(s) in dist/\n`);

if (notes.length) {
  for (const note of notes) console.log(`ℹ  ${note}`);
  console.log('');
}

if (warnings.length) {
  console.log(`⚠  ${warnings.length} warning(s):`);
  for (const w of warnings) console.log(`   • ${w}`);
  console.log('');
}

if (errors.length) {
  console.log(`✗  ${errors.length} error(s):`);
  for (const e of errors) console.log(`   • ${e}`);
  console.log('');
  process.exit(1);
}

console.log('✓  All checks passed.');
console.log(`   • 7 indexed URLs present`);
console.log(`   • canonicals absolute, no-slash, unique`);
console.log(`   • one <h1> per page`);
console.log(`   • NAP + market statement sitewide`);
console.log(`   • JSON-LD parses with an InsuranceAgency node`);
console.log(`   • titles and descriptions unique`);
console.log(`   • sitemap.xml and llms.txt complete\n`);
