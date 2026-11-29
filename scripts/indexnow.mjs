/**
 * Tell IndexNow search engines (Bing and others that share the protocol) that the site's
 * pages changed. RUN BY HAND, only AFTER the site is live on insure-big.com:
 *
 *     npm run indexnow
 *
 * The protocol checks the key file at https://insure-big.com/<key>.txt, so nothing is
 * accepted before the new site is deployed there. The URL list is the built sitemap, so it
 * can only ever name real pages. Google does not use IndexNow (use Search Console for it).
 * Safe to run again after each deploy that changes content.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const HOST = 'insure-big.com';
const keyFile = readdirSync('public').find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) {
  console.error('indexnow: no key file in public/ (a 32 character hex name ending in .txt)');
  process.exit(1);
}
const key = keyFile.replace(/\.txt$/, '');
if (readFileSync(`public/${keyFile}`, 'utf8').trim() !== key) {
  console.error('indexnow: the key file content must equal its file name');
  process.exit(1);
}
if (!existsSync('dist/sitemap.xml')) {
  console.error('indexnow: run npm run build first (dist/sitemap.xml is missing)');
  process.exit(1);
}
const urlList = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
  m[1].replace(/&amp;/g, '&'),
);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList }),
});
console.log(`indexnow: submitted ${urlList.length} URL(s), response ${res.status} ${res.statusText}`);
if (res.status === 200 || res.status === 202) {
  console.log('indexnow: accepted. 202 means the key file is still being validated, which is normal.');
} else {
  console.log('indexnow: not accepted. 403 means the key file is not reachable yet; 422 means a URL is not on the host.');
  process.exitCode = 1;
}
