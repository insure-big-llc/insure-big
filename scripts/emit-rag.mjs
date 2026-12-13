/**
 * Emit one markdown file per public page plus a manifest (spec 0007, task 1).
 * Runs after `astro build`, so dist/ exists. Reads the same config the pages and
 * sitemap are built from, so the markdown can never drift from the live site.
 *
 * Excludes the noindex forms and the 404 the same way sitemap.xml.ts does: by
 * never adding them.
 *
 * Output: one .md next to each page's .html (the llms.txt v2.1 convention, so a
 * page at /personal-insurance/auto also serves /personal-insurance/auto.md), and
 * dist/rag-manifest.json listing every page.
 */
import { mkdirSync, writeFileSync, readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';

import {
  SITE, LOCATIONS, CONTACT, absoluteUrl,
  BRET_FACTS, FARMERS_AGENT, FARMERS_INDEPENDENT,
} from '../src/config/site.js';
import {
  HUBS, SERVICES, SPECIALTY_GROUP, HUB_FAQ, HOME_FAQ, HOME_OFFER_COPY, servicePath,
} from '../src/config/services.js';
import { extractFaqs } from '../src/lib/blog-posts.js';
import { SPECIALTY_EXPLAINERS } from '../src/config/specialty-explainers.js';
import { TEAM } from '../src/config/team.js';
import { LOCATION_PROFILES, CUSTOMER_REVIEWS, reviewsForLocation } from '../src/config/reviews.js';
import { SHIPPABLE_PARTNERS } from '../src/config/partners.js';
import { CARRIER_BY_SLUG } from '../src/config/carriers.js';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

// ── small helpers ──────────────────────────────────────────────────────────

/** Relative .md path for a page path. '/' -> 'index.md', else `<path>.md`. */
const mdRel = (path) => (path === '/' ? 'index.md' : `${path.replace(/^\//, '')}.md`);

function writeDist(rel, text) {
  const target = join(DIST, rel);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, 'utf8');
}

const bulletList = (arr) => (arr || []).filter(Boolean).map((s) => `- ${s}`).join('\n');

const joinMd = (parts) => parts.filter(Boolean).join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';

const carrierName = (slug) => {
  const c = CARRIER_BY_SLUG[slug];
  return c ? c.display : slug;
};

/**
 * Read the raw blog markdown and its frontmatter, mirroring lib/blog-posts.js
 * but keeping the raw body (the loader only exposes rendered HTML). Only this
 * script needs the raw markdown so the ingest can chunk on the post's headings.
 */
function readBlogSources() {
  const dir = join(process.cwd(), 'src', 'content', 'blog');
  const posts = [];
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.md')) continue;
    const raw = readFileSync(join(dir, name), 'utf8');
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!m) continue;
    const fields = {};
    for (const line of m[1].split(/\r?\n/)) {
      const f = line.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/);
      if (!f) continue;
      let v = f[2].trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
      fields[f[1]] = v;
    }
    posts.push({
      slug: fields.slug || '',
      title: fields.title || '',
      description: fields.description || '',
      draft: fields.draft === 'true',
      body: m[2].trim(),
    });
  }
  return posts;
}

// ── markdown builders ──────────────────────────────────────────────────────

function faqSection(faqs) {
  if (!faqs || !faqs.length) return '';
  const out = ['## Frequently asked questions', ''];
  for (const f of faqs) {
    out.push(`### ${f.q}`, '');
    if (f.s) out.push(f.s, '');
    if (f.a) out.push(f.a, '');
  }
  return out.join('\n');
}

function serviceMarkdown(s) {
  const out = [`# ${s.h1 || s.name}`, ''];
  if (s.blurb) out.push(s.blurb, '');

  if (s.covers && s.covers.length) {
    out.push(`## ${s.coversHeading || 'What it covers'}`, '', bulletList(s.covers), '');
  }

  const cc = s.carrierContent;
  if (cc) {
    if (cc.answer) out.push('## In short', '', cc.answer, '');
    if (cc.stateRules) {
      out.push(`## ${cc.stateRules.heading}`, '');
      if (cc.stateRules.intro) out.push(cc.stateRules.intro, '');
      for (const it of cc.stateRules.items || []) {
        out.push(`### ${it.state}`, '');
        if (it.text) out.push(it.text, '');
        if (it.source) out.push(`Source: ${it.source.label} (${it.source.url})`, '');
      }
    }
    if (cc.carrierGroups && cc.carrierGroups.length) {
      out.push(`## ${cc.carrierHeading || 'Carriers on our panel that offer this'}`, '');
      if (cc.carrierIntro) out.push(cc.carrierIntro, '');
      for (const g of cc.carrierGroups) {
        out.push(`### ${g.heading}`, '', bulletList((g.items || []).map(carrierName)), '');
      }
    }
    if (cc.howWeWork) {
      out.push(`## ${cc.howWeWork.heading}`, '');
      out.push((cc.howWeWork.steps || []).map((st, i) => `${i + 1}. ${st}`).join('\n'), '');
    }
  }

  const g = s.guide || {};
  if (g.glance) {
    out.push('## At a glance', '');
    for (const it of g.glance) out.push(`- **${it.label}**: ${it.text}`);
    out.push('');
  }
  if (g.isForYou) {
    out.push(`## ${g.isForYou.heading}`, '');
    if (g.isForYou.intro) out.push(g.isForYou.intro, '');
    out.push(bulletList(g.isForYou.items), '');
  }
  if (g.covered || g.notCovered) {
    out.push(`## ${g.coveredHeading || 'What it covers and what it leaves out'}`, '');
    if (g.coveredIntro) out.push(g.coveredIntro, '');
    if (g.covered && g.covered.length) out.push(bulletList(g.covered), '');
    if (g.notCovered && g.notCovered.length) {
      out.push('Not covered:', '');
      for (const it of g.notCovered) out.push(`- **${it.item}** ${it.why}`);
      out.push('');
    }
  }
  if (g.scenarios && g.scenarios.length) {
    out.push('## How it may respond', '');
    if (g.scenariosIntro) out.push(g.scenariosIntro, '');
    for (const sc of g.scenarios) {
      out.push(`### ${sc.title}`, '');
      if (sc.setup) out.push(sc.setup);
      if (sc.pays) out.push(`Pays: ${sc.pays}`);
      if (sc.notPays) out.push(`Does not pay: ${sc.notPays}`);
      out.push('');
    }
  }
  if (g.compare) {
    out.push(`## ${g.compare.heading}`, '');
    if (g.compare.intro) out.push(g.compare.intro, '');
    for (const r of g.compare.rows || []) out.push(`- **${r.left}**: ${r.right}`);
    out.push('');
  }
  if (g.choosing) {
    out.push(`## ${g.choosing.heading}`, '');
    if (g.choosing.driversHeading) out.push(`### ${g.choosing.driversHeading}`, '');
    out.push(bulletList(g.choosing.drivers), '');
    if (g.choosing.limits) out.push(g.choosing.limits, '');
  }
  if (g.advice) {
    out.push(`## ${g.advice.kicker || 'Our advice'}`, '');
    if (g.advice.text) out.push(g.advice.text, '');
  }
  if (g.checklist && g.checklist.length) {
    out.push('## What to have ready', '');
    if (g.checklistIntro) out.push(g.checklistIntro, '');
    out.push(bulletList(g.checklist), '');
  }

  out.push(faqSection(s.faq));
  return joinMd(out);
}

function hubMarkdown(h) {
  const out = [`# ${h.h1 || h.title}`, ''];
  if (h.blurb) out.push(h.blurb, '');
  if (h.intro && h.intro.length) for (const p of h.intro) out.push(p, '');
  if (h.whyChoose) {
    out.push(`## ${h.whyChoose.heading}`, '', bulletList(h.whyChoose.items), '');
  }
  const cc = h.carrierContent;
  if (cc) {
    if (cc.answer) out.push('## In short', '', cc.answer, '');
    if (cc.howWeWork) {
      out.push(`## ${cc.howWeWork.heading}`, '');
      out.push((cc.howWeWork.steps || []).map((st, i) => `${i + 1}. ${st}`).join('\n'), '');
    }
  }
  out.push(faqSection(HUB_FAQ[h.slug] || []));
  return joinMd(out);
}

function specialtyMarkdown(s) {
  const out = [`# ${s.h1 || s.name}`, ''];
  if (s.blurb) out.push(s.blurb, '');
  const explainer = SPECIALTY_EXPLAINERS[s.slug];
  if (explainer && explainer.length) {
    out.push('## What this covers', '');
    for (const p of explainer) out.push(p, '');
  }
  out.push(faqSection(s.faq));
  return joinMd(out);
}

function blogPostMarkdown(p) {
  const out = [`# ${p.title}`, ''];
  if (p.description) out.push(p.description, '');
  out.push(p.body, '');
  out.push(faqSection(extractFaqs(p.body)));
  return joinMd(out);
}

function blogIndexMarkdown(posts) {
  const out = ['# Blog', '', 'Plain answers to insurance questions Kansas City families ask.', ''];
  for (const p of posts) out.push(`- ${p.title} (${absoluteUrl(`/blog/${p.slug}`)})`);
  return joinMd(out);
}

function reviewsSummary() {
  const parts = [];
  for (const loc of LOCATIONS) {
    const profile = LOCATION_PROFILES[loc.id];
    if (!profile) continue;
    parts.push(`${loc.name}: ${profile.rating.toFixed(1)} from ${profile.count} Google reviews.`);
  }
  return parts.join(' ');
}

function reviewLines(reviews) {
  return (reviews || [])
    .filter((r) => r && r.text)
    .slice(0, 12)
    .map((r) => `- "${r.text}"${r.author ? ` — ${r.author}` : ''}${r.rating ? ` (${r.rating}/5)` : ''}`)
    .join('\n');
}

function homeMarkdown() {
  const out = [`# ${SITE.name}`, ''];
  out.push(`${SITE.tagline}. ${SITE.marketStatement}`, '');
  out.push(`Founded ${SITE.founded} in ${SITE.foundedWhere}. A Farmers-appointed agency with access to ${SITE.carriersClaim} carriers.`, '');
  out.push('## What we offer', '');
  for (const [slug, text] of Object.entries(HOME_OFFER_COPY)) {
    const hub = HUBS.find((h) => h.slug === slug);
    out.push(`- **${hub ? hub.title : slug}**: ${text}`);
  }
  out.push('');
  out.push('## Farmers and independent, explained', '');
  out.push(FARMERS_INDEPENDENT.short, '');
  out.push(...(FARMERS_INDEPENDENT.body || []), '');
  out.push('## Reviews', '');
  out.push(reviewsSummary(), '');
  if (CUSTOMER_REVIEWS.length) {
    out.push(reviewLines(CUSTOMER_REVIEWS), '');
  }
  out.push(faqSection(HOME_FAQ));
  return joinMd(out);
}

function contactMarkdown() {
  const out = ['# Contact', ''];
  out.push(`Phone: ${CONTACT.phone}`, `Email: ${CONTACT.email}`, `Hours: ${CONTACT.hours.display}`, '');
  for (const loc of LOCATIONS) {
    out.push(`## ${loc.name}`, '');
    out.push(`Address: ${loc.full}`, `Phone: ${loc.phone}`, `Hours: ${loc.hours.display}${loc.hours.note ? `. ${loc.hours.note}` : ''}`, '');
  }
  return joinMd(out);
}

function aboutMarkdown() {
  const out = ['# About', ''];
  out.push(`Founded ${SITE.founded} in ${SITE.foundedWhere}. ${SITE.marketStatement}`, '');
  out.push('## About Bret Ballentine', '');
  out.push(
    `Appointed with Farmers for over 5 years. Licensed in ${BRET_FACTS.licensedText}. Agent license #${BRET_FACTS.licenseNumber}. ${BRET_FACTS.award.text}. Education: ${BRET_FACTS.education}.`,
    '',
  );
  out.push('## Farmers and independent, explained', '');
  out.push(FARMERS_INDEPENDENT.short, '');
  out.push(...(FARMERS_INDEPENDENT.body || []), '');
  if (TEAM && TEAM.length) {
    out.push('## The team', '');
    for (const m of TEAM) out.push(`- ${m.name}${m.role ? `, ${m.role}` : ''}`);
    out.push('');
  }
  return joinMd(out);
}

function locationMarkdown(loc) {
  const out = [`# ${loc.name}`, ''];
  out.push(`Address: ${loc.full}`, `Phone: ${loc.phone}`, `Hours: ${loc.hours.display}${loc.hours.note ? `. ${loc.hours.note}` : ''}`, '');
  const profile = LOCATION_PROFILES[loc.id];
  if (profile) out.push(`Google rating: ${profile.rating.toFixed(1)} from ${profile.count} reviews.`, '');
  const reviews = reviewsForLocation(loc.slug);
  if (reviews && reviews.length) {
    out.push('## Reviews', '', reviewLines(reviews), '');
  }
  return joinMd(out);
}

function quoteMarkdown() {
  const out = ['# Get a quote', ''];
  out.push('Start a personal or business insurance quote. Tell us about what you want to protect and we compare carriers on our panel.', '');
  out.push(`The quote form is at ${absoluteUrl('/get-a-quote')}.`, '');
  return joinMd(out);
}

function partnersMarkdown() {
  const out = ['# Coverage partners', ''];
  out.push('How we place specialty cover with partner programs.', '');
  for (const p of SHIPPABLE_PARTNERS) {
    out.push(`- **${p.product || p.slug}** (through ${p.partner || ''}): ${p.highlight || p.disclosure || ''}`);
  }
  return joinMd(out);
}

function areasMarkdown() {
  const out = ['# Areas we serve', ''];
  out.push(SITE.marketStatement, '');
  out.push(`Offices: ${LOCATIONS.map((l) => `${l.name} (${l.full})`).join('; ')}.`, '');
  return joinMd(out);
}

function legalMarkdown(title) {
  const out = [`# ${title}`, ''];
  out.push(`This page is published at ${SITE.url}. Its full text is on the live page.`);
  return joinMd(out);
}

// ── assemble the page list ─────────────────────────────────────────────────

const pages = [];
pages.push({ path: '/', title: SITE.name, md: homeMarkdown() });

for (const hub of HUBS) {
  pages.push({ path: `/${hub.slug}`, title: hub.title, md: hubMarkdown(hub) });
  for (const s of SERVICES.filter((x) => x.hub === hub.slug)) {
    pages.push({ path: `/${hub.slug}/${s.slug}`, title: s.name, md: serviceMarkdown(s) });
  }
}

for (const s of SERVICES.filter((x) => x.hub === 'specialty')) {
  pages.push({ path: servicePath(s), title: s.name, md: specialtyMarkdown(s) });
}

const blogPosts = readBlogSources().filter((p) => !p.draft);
pages.push({ path: '/blog', title: 'Blog', md: blogIndexMarkdown(blogPosts) });
for (const p of blogPosts) {
  pages.push({ path: `/blog/${p.slug}`, title: p.title, md: blogPostMarkdown(p) });
}

pages.push({ path: '/get-a-quote', title: 'Get a quote', md: quoteMarkdown() });
pages.push({ path: '/contact', title: 'Contact', md: contactMarkdown() });
pages.push({ path: '/about', title: 'About', md: aboutMarkdown() });
pages.push({ path: '/coverage-partners', title: 'Coverage partners', md: partnersMarkdown() });
pages.push({ path: '/areas-we-serve', title: 'Areas we serve', md: areasMarkdown() });
for (const loc of LOCATIONS) {
  pages.push({ path: `/${loc.slug}`, title: loc.name, md: locationMarkdown(loc) });
}
pages.push({ path: '/privacy-policy', title: 'Privacy Policy', md: legalMarkdown('Privacy Policy') });
pages.push({ path: '/terms-%26-conditions', title: 'Terms & Conditions', md: legalMarkdown('Terms & Conditions') });

// ── write ──────────────────────────────────────────────────────────────────

const siteUrl = process.env.URL || SITE.url;

const manifest = {
  site: siteUrl,
  generatedAt: new Date().toISOString(),
  pages: pages.map((p) => ({
    path: p.path,
    url: absoluteUrl(p.path),
    markdown: `/${mdRel(p.path)}`,
    title: p.title,
  })),
};

for (const p of pages) writeDist(mdRel(p.path), p.md);
writeDist('rag-manifest.json', JSON.stringify(manifest, null, 2) + '\n');

console.log(`emit-rag: wrote ${pages.length} markdown pages and rag-manifest.json`);
