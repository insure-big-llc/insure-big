/**
 * QR codes: what each one points at. SINGLE SOURCE OF TRUTH.
 *
 * Each printed code does NOT hold the real page address. It holds a short permanent
 * address on our own site, https://insure-big.com/q/<slug>, and that address redirects
 * (302) to the real page with a source tag. That buys two things:
 *
 *   1. If a page address ever changes, we change one line here and rebuild. Nothing
 *      has to be reprinted.
 *   2. The form already records utm_source, utm_medium and utm_campaign, so every
 *      lead in the Sheet and the team email shows WHICH flyer it came from.
 *
 * `scripts/build-qr.mjs` draws the images into public/qr/, `scripts/postbuild.mjs`
 * writes the redirects, and `scripts/verify-forms.mjs` decodes every image and checks
 * the redirect exists. Pure data, no imports: the build scripts import it directly.
 */

export const QR_ORIGIN = 'https://insure-big.com';

export const QR_TARGETS = [
  { slug: 'site', label: 'Website', caption: 'Scan to visit our website', path: '/' },
  { slug: 'quote', label: 'Get a quote', caption: 'Scan to get a quote', path: '/get-a-quote' },
  { slug: 'restaurant', label: 'Restaurant questionnaire', caption: 'Scan for a restaurant insurance quote', path: '/forms/restaurant' },
  { slug: 'contractor', label: 'Contractor questionnaire', caption: 'Scan for a contractor insurance quote', path: '/forms/contractor' },
  { slug: 'workers-comp', label: 'Workers\u2019 compensation quote', caption: 'Scan for a workers\u2019 comp quote', path: '/forms/workers-comp' },
  { slug: 'referral', label: 'Referral form', caption: 'Scan to refer a friend', path: '/forms/referral' },
  { slug: 'home-valuation', label: 'Home replacement cost review', caption: 'Scan to check your home is insured for enough', path: '/forms/home-valuation' },
];

/** The short address printed into the code. */
export const qrShortUrl = (t) => `${QR_ORIGIN}/q/${t.slug}`;

/** Where the short address redirects to, tagged so the lead records its source. */
export const qrDestination = (t) =>
  `${t.path}${t.path.includes('?') ? '&' : '?'}utm_source=qr&utm_medium=print&utm_campaign=${t.slug}`;
