#!/usr/bin/env node
/**
 * Build time review refresh. Runs before every build (npm prebuild).
 *
 * Asks the n8n "BIG - Reviews Feed" for the latest Google reviews and writes
 * src/content/data/reviews-live.json, which the pages read. The site stays plain
 * HTML, so crawlers read every review.
 *
 * It NEVER fails the build: if the address is not set, n8n is down, or the data
 * looks wrong, the last saved reviews-live.json (committed in git) is kept and a
 * clear line is printed. The deploy gate (verify-content, verify-seo) then checks
 * whatever file is in place.
 *
 * Settings (Netlify environment variables):
 *   REVIEWS_FEED_URL      https://<n8n>/webhook/big-reviews-feed
 *   REVIEWS_FEED_SECRET   the same shared secret the lead forms use
 *                         (N8N_LEAD_WEBHOOK_SECRET is used when this one is absent)
 *
 * Local test from a saved feed:  node scripts/fetch-reviews.mjs --from reports/raw-feed.json
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { buildLive } from './lib/reviews-live.mjs';

const ROOT = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const LIVE = `${ROOT}src/content/data/reviews-live.json`;
const CURATED = `${ROOT}src/content/data/reviews-northland.json`;

const say = (m) => console.log(`reviews: ${m}`);
const readJson = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8').replace(/^\uFEFF/, '')) : null);

async function getFeed() {
  const fromIdx = process.argv.indexOf('--from');
  if (fromIdx > -1) return JSON.parse(readFileSync(process.argv[fromIdx + 1], 'utf8').replace(/^\uFEFF/, ''));

  const url = process.env.REVIEWS_FEED_URL || process.env.N8N_REVIEWS_FEED_URL;
  const secret = process.env.REVIEWS_FEED_SECRET || process.env.N8N_REVIEWS_FEED_SECRET || process.env.N8N_LEAD_WEBHOOK_SECRET;
  if (!url) {
    say('REVIEWS_FEED_URL is not set, keeping the saved reviews.');
    return null;
  }
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { Accept: 'application/json', ...(secret ? { 'X-Lead-Secret': secret } : {}) },
        signal: AbortSignal.timeout(30000),
      });
      if (!res.ok) throw new Error(`feed answered HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      lastErr = e;
      say(`attempt ${attempt} failed: ${e.cause?.code || e.message}`);
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
  say(`could not reach the feed (${lastErr?.cause?.code || lastErr?.message}), keeping the saved reviews.`);
  return null;
}

const feed = await getFeed();
if (!feed) process.exit(0);

try {
  const previous = readJson(LIVE);
  const live = buildLive(feed, { curated: readJson(CURATED)?.reviews ?? [], previous });
  const next = JSON.stringify(live, null, 2) + '\n';
  const same = previous && JSON.stringify({ ...previous, syncedAt: '' }) === JSON.stringify({ ...live, syncedAt: '' });
  if (!same) writeFileSync(LIVE, next);
  for (const [k, v] of Object.entries(live.offices)) say(`${k}: ${v.count} reviews on Google, ${v.rating.toFixed(1)} stars, ${v.reviews.length} shown`);
  say(same ? 'no change from the saved copy.' : 'saved reviews-live.json.');
} catch (e) {
  say(`feed rejected: ${e.message}. Keeping the saved reviews.`);
}
