/**
 * Gate for the RAG index output (spec 0007, AC-1, AC-7). Runs after the build,
 * which calls emit-rag.mjs to write dist/rag-manifest.json plus one markdown
 * file per page. Checks the manifest lists pages with canonical URLs, never
 * includes the noindex forms or the 404, and that every markdown file it names
 * was actually written.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

const errors = [];
const fail = (m) => errors.push(m);

const manifestPath = join(DIST, 'rag-manifest.json');
let pages = [];

if (!existsSync(manifestPath)) {
  fail('dist/rag-manifest.json is missing; run the build (emit-rag) first');
} else {
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  } catch {
    fail('dist/rag-manifest.json is not valid JSON');
    manifest = null;
  }
  if (manifest) {
    pages = Array.isArray(manifest.pages) ? manifest.pages : [];
    if (!pages.length) fail('the manifest lists no pages');

    const forbidden = pages.filter((p) => /\/forms|\/404|\/admin/i.test(`${p.path || ''} ${p.url || ''}`));
    if (forbidden.length) fail(`the manifest includes forbidden pages: ${forbidden.map((p) => p.path).join(', ')}`);

    const badUrl = pages.filter((p) => !/^https:\/\/insure-big\.com\//.test(p.url || ''));
    if (badUrl.length) fail(`the manifest has non canonical URLs: ${badUrl.map((p) => p.url).join(', ')}`);

    const trailing = pages.filter((p) => p.path && p.path !== '/' && /\/$/.test(p.path));
    if (trailing.length) fail(`the manifest has trailing slash paths: ${trailing.map((p) => p.path).join(', ')}`);

    const missingMd = pages.filter((p) => !p.markdown || !existsSync(join(DIST, p.markdown.replace(/^\//, ''))));
    if (missingMd.length) fail(`markdown files are missing for: ${missingMd.map((p) => p.path).join(', ')}`);
  }
}

if (errors.length) {
  console.error(`\n✗  ${errors.length} error(s) in the RAG index output:`);
  for (const e of errors) console.error(`   • ${e}`);
  process.exit(1);
}
console.log(`\n✓  RAG index output is valid (${pages.length} pages, no forbidden paths).`);
