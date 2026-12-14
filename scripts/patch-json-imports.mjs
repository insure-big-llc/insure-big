/**
 * Adds the `with { type: 'json' }` attribute to every top-level JSON import in
 * the four config files that still lacks one.
 *
 * Why this runs in prebuild: main's config files import JSON without the
 * attribute that Node 22 requires for plain node scripts. The Astro build
 * tolerates that (Vite resolves JSON itself), but scripts like emit-rag.mjs run
 * under plain node and crash with ERR_IMPORT_ATTRIBUTE_MISSING. The chat branch
 * already carries the attributes in these files; until that branch merges, this
 * patch keeps the production build's plain node scripts working.
 *
 * It is safe to run every build: imports that already carry `with` do not
 * match, and when nothing is left to patch it exits 0 silently.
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
  }
}

if (!any) {
  console.log('nothing to patch: config JSON imports already carry attributes');
}
