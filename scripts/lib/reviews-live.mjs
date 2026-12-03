/**
 * Turns the raw Google review feed (n8n "BIG - Reviews Feed") into the file the
 * site reads, src/content/data/reviews-live.json.
 *
 * What it does, in order:
 *   1. Checks the feed is complete and sane (both offices, real stars, real dates).
 *   2. Keeps the Google totals (count, average rating) from ALL reviews.
 *   3. Lists only displayable reviews: written text, and not from agency staff.
 *   4. Carries over the editorial tags (featured, serviceContext, staffMentioned)
 *      from the older hand kept Northland list, matched by name and opening words.
 *
 * Throws on anything that looks wrong, so the caller keeps the last good copy.
 */
import { isStaffReviewer } from '../../src/config/review-rules.js';

export const OFFICES = ['northland', 'lees-summit'];

const clean = (v) => String(v ?? '').trim();
const key = (author, text) => `${clean(author).toLowerCase()}|${clean(text).slice(0, 60).toLowerCase()}`;
const LONG = { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' };

export function buildLive(feed, { curated = [], previous = null, now = new Date() } = {}) {
  if (!feed || typeof feed !== 'object' || !feed.offices) throw new Error('feed has no offices');
  const curatedByKey = new Map(curated.map((c) => [key(c.author, c.text), c]));
  const out = {};
  let newest = '';

  for (const office of OFFICES) {
    const o = feed.offices[office];
    if (!o || !Array.isArray(o.reviews) || o.reviews.length === 0) throw new Error(`feed has no reviews for ${office}`);
    if (!clean(o.profileName)) throw new Error(`feed has no profile name for ${office}`);

    const all = [];
    for (const r of o.reviews) {
      if (!clean(r.id)) throw new Error(`${office}: a review has no id`);
      if (!Number.isInteger(r.rating) || r.rating < 1 || r.rating > 5) throw new Error(`${office}: review ${r.id} has stars ${r.rating}`);
      const d = new Date(r.date);
      if (Number.isNaN(d.getTime())) throw new Error(`${office}: review ${r.id} has no valid date`);
      if (d > new Date(now.getTime() + 864e5)) throw new Error(`${office}: review ${r.id} is dated in the future`);
      all.push({ ...r, _d: d });
    }

    const count = all.length;
    const rating = Math.round((all.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10;
    if (typeof o.count === 'number' && Math.abs(o.count - count) > 0) throw new Error(`${office}: feed says ${o.count} reviews but lists ${count}`);

    const prev = previous?.offices?.[office];
    if (prev && count < Math.floor(prev.count * 0.8)) {
      throw new Error(`${office}: feed shows ${count} reviews, down from ${prev.count}. Looks wrong, keeping the saved copy.`);
    }

    const shown = all
      .filter((r) => clean(r.text) && !isStaffReviewer(r.author))
      .sort((a, b) => b._d - a._d)
      .map((r) => {
        const base = {
          id: clean(r.id),
          author: clean(r.author) || 'A Google user',
          rating: r.rating,
          text: clean(r.text),
          date: r._d.toISOString().slice(0, 10),
          dateText: r._d.toLocaleDateString('en-US', LONG),
        };
        if (clean(r.reply)) base.response = clean(r.reply);
        const tag = office === 'northland' ? curatedByKey.get(key(r.author, r.text)) : null;
        if (tag) {
          if (tag.featured) base.featured = true;
          if (tag.serviceContext) base.serviceContext = tag.serviceContext;
          if (Array.isArray(tag.staffMentioned) && tag.staffMentioned.length) base.staffMentioned = tag.staffMentioned;
        }
        return base;
      });
    if (shown.length === 0) throw new Error(`${office}: no displayable reviews after filtering`);

    const synced = clean(o.syncedAt) || clean(feed.generatedAt);
    if (synced > newest) newest = synced;
    out[office] = {
      profileName: clean(o.profileName),
      rating,
      count,
      observedOn: (synced || now.toISOString()).slice(0, 10),
      reviews: shown,
    };
  }

  return {
    source: 'google-business-profile via n8n review sync',
    syncedAt: newest || now.toISOString(),
    offices: out,
  };
}
