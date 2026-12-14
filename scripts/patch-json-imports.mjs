/**
 * One-off patch run by the json-import-attributes workflow.
 *
 * Main's config files import JSON without the `with { type: 'json' }` attribute
 * that Node 22 requires for plain node scripts. The Astro build tolerates that
 * (Vite resolves JSON itself), which is why the site built, but emit-rag.mjs
 * runs under plain node and crashed with ERR_IMPORT_ATTRIBUTE_MISSING.
 *
 * This adds the attribute to every top-level JSON import in the four config
 * files that still lacks one, matching what the chat branch already has.
 * It is safe to run repeatedly: imports that already carry `with` do not match.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const FILES = [
  'src/config/site.js',
  'src/config/services.js',
  'src/config/team.js',
  'src/config/reviews.js',
];

// Top-level `import X from '....json'` lines (with or without trailing
// semicolon) that do not yet carry a `with` clause.
const IMPORT_RE = /^(\s*import\s+[^;"\n]*?from\s+['"][^'"]+\.json['"])(;?)\s*$/gm;

let any = false;
for (const f of FILES) {
  const src = readFileSync(f, 'utf8');
  const out = src.replace(IMPORT_RE, (match, head) => {
    any = true;
    return `${head} with { type: 'json' };`;
  });
  if (out !== src) {
    writeFileSync(f, out);
    console.log(`patched ${f}`);
  } else {
    console.log(`no change in ${f}`);
  }
}

if (!any) {
  console.error('no plain JSON imports found; nothing to patch');
  process.exit(1);
}
