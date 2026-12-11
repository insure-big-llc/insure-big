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
 * the redirect exists. Pure data (it imports only the agent list): the build scripts import it directly.
 */

import { AGENTS } from './agents.js';

export const QR_ORIGIN = 'https://insure-big.com';

export const QR_TARGETS = [
  { slug: 'site', label: 'Website', caption: 'Scan to visit our website', path: '/' },
  { slug: 'quote', label: 'Get a quote', caption: 'Scan to get a quote', path: '/get-a-quote' },
  { slug: 'quote-business', label: 'Get a business quote', caption: 'Scan to get a business insurance quote', path: '/get-a-quote?type=business' },
  { slug: 'restaurant', label: 'Restaurant questionnaire', caption: 'Scan for a restaurant insurance quote', path: '/forms/restaurant' },
  { slug: 'contractor', label: 'Contractor questionnaire', caption: 'Scan for a contractor insurance quote', path: '/forms/contractor' },
  { slug: 'workers-comp', label: 'Workers\u2019 compensation quote', caption: 'Scan for a workers\u2019 comp quote', path: '/forms/workers-comp' },
  { slug: 'referral', label: 'Referral form', caption: 'Scan to refer a friend', path: '/forms/referral' },
  { slug: 'home-valuation', label: 'Home replacement cost review', caption: 'Scan to check your home is insured for enough', path: '/forms/home-valuation' },
  { slug: 'commercial-intake', label: 'Commercial insurance discovery form', caption: 'Scan to start your commercial insurance review', path: '/forms/commercial-intake' },
];

/**
 * One set of codes per agent (src/config/agents.js), so a lead can be credited to whoever handed out the
 * flyer. Each agent gets every target above except the generic ones the agency prints for itself, and the
 * address carries the agent's unique code: /q/quote-7pqr. The destination adds agent=<code>; the
 * utm_campaign stays the plain target name, so reports group by form and the credit is its own field.
 */
export const AGENT_QR_TARGETS = AGENTS.flatMap((a) =>
  QR_TARGETS.map((t) => ({
    ...t,
    slug: `${t.slug}-${a.code}`,
    campaign: t.slug,
    agent: a.id,
    agentName: a.name,
    agentCode: a.code,
    path: t.path,
  })),
);

/** Every code: the agency's own, then each agent's. */
export const QR_ALL = [...QR_TARGETS, ...AGENT_QR_TARGETS];

/** Where a target's image files live under public/qr/. */
export const qrFile = (t) => (t.agent ? `agents/${t.agent}/${t.slug.slice(0, -(t.agentCode.length + 1))}` : t.slug);

/** The short address printed into the code. */
export const qrShortUrl = (t) => `${QR_ORIGIN}/q/${t.slug}`;

/** Where the short address redirects to, tagged so the lead records its source. */
export const qrDestination = (t) =>
  `${t.path}${t.path.includes('?') ? '&' : '?'}utm_source=qr&utm_medium=print&utm_campaign=${t.campaign ?? t.slug}${t.agentCode ? `&agent=${t.agentCode}` : ''}`;
