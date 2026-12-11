/**
 * Where the long forms are offered on the website (docs/forms-placement-plan.md, client decisions 12 Dec 2026).
 *
 * Rule: the quick quote stays the main button on every page. A long form is a second step, one short
 * line in one place, and always says how long it takes. The forms are noindex: they stay out of the
 * sitemap and llms.txt, and the referral form is linked only from the home page "Already a customer?"
 * block. verify-carrier-content.mjs enforces all of this.
 *
 * To offer a form somewhere new: add its copy here, add it to the placement helper at the bottom, and
 * render <FormLink id="..." campaign="..." /> where it belongs. Times match the form intros in
 * forms-service.js. Do not mention the referral reward in these lines (state rules on inducements).
 */
export const FORM_LINKS = {
  'commercial-intake': {
    href: '/forms/commercial-intake',
    minutes: 10,
    text: 'Own a business with several policies? Send us everything at once.',
    cta: 'Start the business review',
  },
  'workers-comp': {
    href: '/forms/workers-comp',
    minutes: 5,
    text: 'Have employees? Send your payroll details now.',
    cta: 'Start the workers\u2019 comp form',
  },
  restaurant: {
    href: '/forms/restaurant',
    minutes: 10,
    text: 'Run a restaurant or bar?',
    cta: 'Start the restaurant questionnaire',
  },
  contractor: {
    href: '/forms/contractor',
    minutes: 10,
    text: 'Work in the trades?',
    cta: 'Start the contractor questionnaire',
  },
  'home-valuation': {
    href: '/forms/home-valuation',
    minutes: 5,
    text: 'Not sure your home is insured for enough?',
    cta: 'Check your replacement cost',
  },
  referral: {
    href: '/forms/referral',
    minutes: 2,
    text: 'Know someone who needs insurance?',
    cta: 'Refer a friend',
  },
};

/** The link as the site uses it, with the same tracking parameters the industry pages already use. */
export const formHref = (id, campaign = 'site') =>
  `${FORM_LINKS[id].href}?utm_source=site&utm_medium=link&utm_campaign=${campaign}`;

/** The eight business lines where the full business review is offered. */
export const BUSINESS_REVIEW_LINES = [
  'general-liability',
  'professional-liability-eo',
  'bop',
  'commercial-property',
  'commercial-auto',
  'workers-compensation',
  'cyber-epli-do',
  'inland-marine',
];

/** Forms offered on a service page (a line, an industry or a partner page), in order. */
export const formIdsForLine = (slug) => {
  const ids = [];
  if (slug === 'workers-compensation') ids.push('workers-comp');
  if (BUSINESS_REVIEW_LINES.includes(slug)) ids.push('commercial-intake');
  if (slug === 'contractor-insurance' || slug === 'restaurant-insurance') ids.push('workers-comp');
  if (slug === 'specialized-industries') ids.push('restaurant', 'contractor');
  return ids;
};

/** Forms offered on a hub page. */
export const formIdsForHub = (hub) => (hub === 'business-insurance' ? ['commercial-intake'] : hub === 'personal-insurance' ? ['home-valuation'] : []);
