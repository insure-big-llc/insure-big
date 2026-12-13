/**
 * Google reviews for both offices. SINGLE SOURCE OF TRUTH for testimonials.
 *
 * WHERE THE REVIEWS COME FROM
 * `src/content/data/reviews-live.json` is refreshed from the Google Business
 * Profiles before every build (`scripts/fetch-reviews.mjs`, fed by the n8n
 * "BIG - Reviews Sync" workflow). It holds the real star ratings, the real
 * review dates, the owner replies, and the Google totals for each office.
 * That file is committed, so a build always has the last good copy even when
 * n8n is unreachable.
 *
 * If the live file is ever missing or empty, the pages fall back to the older
 * hand kept lists (`reviews-northland.json`, `reviews-lees-summit.json`, edited
 * in the CMS). Those carry relative dates only.
 *
 * RULES (the build gate enforces them)
 * - Reviews are reproduced in the reviewer's own words, in full.
 * - Staff reviews are never shown or marked up (`review-rules.js`). Google's
 *   policy prohibits marking up reviews that are not from genuine customers.
 * - Reviews without written text are not shown.
 * - `datePublished` is emitted only when the date is a real calendar date, which
 *   the live feed provides. The hand kept fallback has none, so it emits none.
 */

import live from '../content/data/reviews-live.json' with { type: 'json' };
import northland from '../content/data/reviews-northland.json' with { type: 'json' };
import leesSummit from '../content/data/reviews-lees-summit.json' with { type: 'json' };
import { isStaffReviewer } from './review-rules.js';
import { LOCATIONS } from './site.js';

const listingOf = (id) => LOCATIONS.find((l) => l.id === id).listingName;

const liveOk =
  Array.isArray(live?.offices?.northland?.reviews) &&
  live.offices.northland.reviews.length > 0 &&
  Array.isArray(live?.offices?.['lees-summit']?.reviews) &&
  live.offices['lees-summit'].reviews.length > 0;

/** Newest first, written text only, never staff. */
const displayable = (list) =>
  list
    .filter((r) => r.text && !isStaffReviewer(r.author))
    .slice()
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

const shape = (x, office) => ({
  author: x.author,
  rating: x.rating ?? 5,
  dateText: x.dateText,
  date: x.date || null,
  text: x.text,
  staffMentioned: x.staffMentioned ?? [],
  locations: x.locations ?? [office],
  serviceContext: x.serviceContext || null,
  featured: Boolean(x.featured),
  ...(x.response || x.ownerResponse ? { response: x.response || x.ownerResponse } : {}),
});

const northlandSource = liveOk ? live.offices.northland : northland;
const leesSource = liveOk ? live.offices['lees-summit'] : leesSummit;

export const REVIEWS = displayable(northlandSource.reviews.map((x) => shape(x, 'northland')));

/**
 * The Google Business Profile figures for the Northland profile (the agency
 * level rating on the home page and in the organization markup).
 */
export const GOOGLE_REVIEWS = {
  profileName: listingOf('northland'),
  rating: northlandSource.rating,
  count: northlandSource.count,
  bestRating: 5,
  source:
    'https://www.google.com/maps/place/Farmers+Insurance+-+Bret+Ballentine/@39.259383,-94.577399,17z',
  /** The date these figures were read from the profile. */
  observedOn: northlandSource.observedOn,
};

/** Only genuine customer reviews may be rendered or marked up. */
export const CUSTOMER_REVIEWS = REVIEWS.filter((r) => r.rating && r.text);

/** Reviews to lead with on the homepage. */
export const FEATURED_REVIEWS = CUSTOMER_REVIEWS.filter((r) => r.featured);

/** Reviews that mention a given service line, for surfacing on that page. */
export function reviewsForService(serviceSlug) {
  return CUSTOMER_REVIEWS.filter((r) => r.serviceContext === serviceSlug);
}

/** Reviews left at a given office. */
export function reviewsForLocation(locationSlug) {
  return CUSTOMER_REVIEWS.filter((r) => r.locations?.includes(locationSlug));
}

/**
 * Per-office Google Business Profiles, so each location page shows its own
 * rating and its own reviews, and the Review markup points at the right
 * LocalBusiness node.
 *
 * Northland: the "Farmers Insurance - Bret Ballentine" profile.
 * Lee's Summit: the "Farmers Insurance - Ballentine Insurance Group" profile
 * (controlled by Farmers compliance: never rename it).
 */
export const LOCATION_PROFILES = {
  'lees-summit': {
    profileName: listingOf('lees-summit'),
    rating: leesSource.rating,
    count: leesSource.count,
    observedOn: leesSource.observedOn,
    reviews: displayable(leesSource.reviews.map((x) => shape(x, 'lees-summit'))),
  },
  northland: {
    profileName: GOOGLE_REVIEWS.profileName,
    rating: GOOGLE_REVIEWS.rating,
    count: GOOGLE_REVIEWS.count,
    observedOn: GOOGLE_REVIEWS.observedOn,
    reviews: REVIEWS,
  },
};

/** How the pages describe the two ratings: "5.0" when they match, else both. */
export function ratingsPhrase() {
  const a = LOCATION_PROFILES.northland.rating.toFixed(1);
  const b = LOCATION_PROFILES['lees-summit'].rating.toFixed(1);
  return a === b ? `${a} on Google at both offices` : `${a} and ${b} on Google at its two offices`;
}
