/**
 * Single source of truth for every fact that repeats across the site.
 *
 * website-scope.md §1 and §5:
 *   - NAP must be IDENTICAL everywhere (footer, JSON-LD, contact page, location pages).
 *     Nothing may hardcode an address, phone number or hour anywhere else.
 *   - The market statement is verbatim, everywhere, no variants.
 *   - The 7 indexed URLs are protected: see `indexedUrls` below.
 *
 * If a fact changes, it changes HERE and nowhere else.
 */

import hours from '../content/data/hours.json' with { type: 'json' };

export const SITE = {
  /** Bare domain, no www, no trailing slash. Matches sitemap.website.xml. */
  url: 'https://insure-big.com',

  /** Must match the <title> brand and the Google Business Profile exactly. */
  name: 'Ballentine Insurance Group',
  shortName: 'BIG',

  /**
   * ⚠️ ENTITY-NAME ALIGNMENT
   *
   * This agency is referred to by four different names across the surfaces an AI
   * or a search engine reads:
   *
   *   insurer's website + GBP ... "Farmers Insurance - Bret Ballentine"
   *   the website + this file ..... "Ballentine Insurance Group"
   *   Downtown LS directory ....... "Ballentine Insurance Agency"
   *   Microsoft/Google tenant ..... "Insure-BIG"
   *
   * Inconsistent naming makes a business harder to recognise confidently, which is
   * one of the recorded AI-visibility blockers. Declaring the variants here is the
   * cheap half of the fix: it tells machines these all refer to one entity. The
   * other half — aligning the Google Business Profile and the directory listing —
   * is a client task, recorded in website-scope.md §14.
   */
  alternateNames: [
    'BIG',
    'Ballentine Insurance Agency',
    'Ballentine Insurance',
    'Insure-BIG',
    'Farmers Insurance - Bret Ballentine',
    'Farmers Insurance - Ballentine Insurance Group',
  ],

  /** Verbatim, sitewide. Fixes the old "Kansas" vs "Missouri, Kansas" contradiction. */
  marketStatement:
    'Serving the Kansas City metro area and communities throughout Missouri and Kansas.',

  tagline: 'Feel the BIG Difference',

  /**
   * THE carrier claim, in one place (Bret's figure, 16 Nov 2026). The trust strip lists the
   * carriers shown with a logo, which is a selection, so every page says "50+ carriers,
   * including" and never a different number. verify-seo fails if another figure appears.
   */
  carriersClaim: '50+',

  founded: 2018,
  foundedWhere: "Downtown Lee's Summit",

  facebook: 'https://www.facebook.com/184676192224260',

  /**
   * Other public profiles that identify the SAME entity (supplied by Francis from Bret's
   * Google Business Profile, 16 Nov 2026). Used in schema sameAs and llms.txt only.
   *   agency   profiles of the business (the Facebook page above is also one)
   *   office   the Lee's Summit office's own listing
   *   bret     Bret Ballentine's LinkedIn only, on his Person node. His personal Facebook and
   *            Instagram are deliberately NOT used (Francis, 16 Nov 2026): the business Facebook
   *            page above already covers social.
   * Left out on purpose: ZoomInfo, Yahoo Local and the Vaia job board. Data brokers and job
   * boards carry stale or different names, which weakens the entity instead of tying it.
   */
  profiles: {
    agency: ['https://www.hagerty.com/Apps/Resources/AgentLocator/Agency/644530/Bret_Ballentine'],
    office: {
      'lees-summit': ['https://www.yelp.com/biz/farmers-insurance-bret-ballentine-lees-summit-2'],
    },
    bret: [
      'https://www.linkedin.com/in/ballentinebret',
    ],
  },
};

/**
 * Two offices, each with its OWN Google Business Profile, listing name and
 * phone number and its own hours. Every surface publishes an office under
 * its own exact name and number: the Google profile, each directory, the office
 * page, the footer and the JSON-LD. They must not be merged or made identical.
 *
 * - Lee's Summit: the profile is controlled by Farmers compliance and Bret is
 *   only a manager. Its name, address, number and hours are whatever that profile and
 *   Farmers' own agent page show (checked 4 Dec 2026: name "Farmers Insurance - Bret
 *   Ballentine", 303 SW Market St, (816) 868-1787, Monday to Friday 8:30am to 5:30pm).
 *   Do not change them here until the profile itself changes. Both offices now carry
 *   the same listing name; they are told apart by address, phone and page.
 * - Northland (Kansas City): Bret's own profile. From 29 Nov 2026 the number is
 *   (816) 867-0761, the AI receptionist line, which answers and transfers to the
 *   team. The old Front Desk number (816) 272-8786 is retired from the site.
 *
 * `CONTACT` below is the agency main line (the Lee's Summit number). It is used
 * for the Organization and for pages that are not about one office.
 * docs/nap-checklist.md carries the strings for the directories.
 * Decision: Francis, 5 November 2026.
 */
export const LOCATIONS = [
  {
    id: 'lees-summit',
    slug: 'lees-summit',
    name: "Lee's Summit Office",
    locality: "Lee's Summit",
    region: 'MO',
    postalCode: '64063',
    street: '303 SW Market St',
    /** The spelling Google, Farmers and the post office use for the city (no apostrophe). Used in every address block and in the markup. Prose keeps "Lee's Summit" (`locality`). */
    postalCity: 'Lees Summit',
    /** Verbatim string used in schema and the footer — must not drift. */
    full: '303 SW Market St, Lees Summit, MO 64063',
    isPrimary: true,
    /** Bret's official Farmers agent page for this office (farmers.com). */
    farmersUrl: 'https://agents.farmers.com/mo/lees-summit/bret-ballentine/',
    // Direct Google link for leaving a review, from Bret (11 Dec 2026).
    reviewUrl: 'https://g.page/r/CaO-nlOetG2lEBM/review',
    /** The exact Google Business Profile name. ASCII hyphen. */
    listingName: 'Farmers Insurance - Bret Ballentine',
    phone: '(816) 868-1787',
    phoneHref: 'tel:+18168681787',
    /** Pin for 303 SW Market St (geocoded from the address, OpenStreetMap, 4 Dec 2026). */
    geo: { latitude: 38.9113064, longitude: -94.3787653 },
    /** The client's Google Maps place URL for this office. */
    /** Google's own place link for this profile (its cid). */
    mapLink: 'https://maps.google.com/maps?cid=11920382380820315811',
  },
  {
    id: 'northland',
    slug: 'northland',
    name: 'Northland Office',
    locality: 'Kansas City',
    region: 'MO',
    postalCode: '64155',
    street: '200 NE 91st St',
    full: '200 NE 91st St, Kansas City, MO 64155',
    postalCity: 'Kansas City',
    isPrimary: false,
    farmersUrl: 'https://agents.farmers.com/mo/kansas-city/bret-ballentine/',
    // Direct Google link for leaving a review, from Bret (11 Dec 2026).
    reviewUrl: 'https://g.page/r/CXfn-wLLdR3vEAI/review',
    /** The exact Google Business Profile name. ASCII hyphen. */
    listingName: 'Farmers Insurance - Bret Ballentine',
    phone: '(816) 867-0761',
    phoneHref: 'tel:+18168670761',
    /** Exact pin from the Google Business Profile (client supplied the map link). */
    geo: { latitude: 39.259383, longitude: -94.577399 },
    mapLink:
      'https://www.google.com/maps/place/Farmers+Insurance+-+Bret+Ballentine/@39.2593871,-94.5799739,17z/data=!4m15!1m8!3m7!1s0x87c0583bd2db3ecf:0x4338d6e8c29e1566!2s200+NE+91+St,+Kansas+City,+MO+64155,+USA!3b1!8m2!3d39.259383!4d-94.577399!16s%2Fg%2F11cshtr74f!3m5!1s0x87c0f71054d5f9c9:0xef1d75cb02fbe777!8m2!3d39.259383!4d-94.577399!16s%2Fg%2F11bw5m8yn2',
  },
];

/** Each office's own opening hours, from src/content/data/hours.json (editable in the CMS). */
function officeHours(id) {
  const h = hours.offices[id];
  return {
    days: h.days,
    opens: h.opens,
    closes: h.closes,
    display: h.display,
    note: h.note || '',
    /** schema.org openingHoursSpecification */
    spec: { '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes },
  };
}
for (const loc of LOCATIONS) loc.hours = officeHours(loc.id);

/**
 * Keyless Google Maps embed for an office, from its exact pin and name. The
 * embed loads Google's script only when the visitor's browser reaches the
 * iframe, so the site's own page weight does not grow.
 */
export function mapEmbedUrl(loc) {
  const q = `${loc.geo.latitude},${loc.geo.longitude}(${encodeURIComponent(loc.name)})`;
  return `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
}

/**
 * Facts about Bret from his official Farmers agent page (agents.farmers.com, read by the client on
 * 4 Dec 2026). Shown on the About page and the blog author box, and in his Person markup.
 * The license number is the "Agent License #" printed on that Farmers page: confirm it in the
 * national producer lookup before relying on it elsewhere.
 */
export const BRET_FACTS = {
  licensedStates: ['Arizona', 'Illinois', 'Kansas', 'Missouri', 'Nebraska'],
  licensedText: 'Arizona, Illinois, Kansas, Missouri and Nebraska',
  licenseNumber: '8437398',
  appointed: 'Appointed with Farmers for over 5 years',
  education: 'Northwest Missouri State University',
  award: { name: 'Farmers Toppers Club', text: 'Farmers Toppers Club, top 10% of the company, 2021 and 2022' },
};

/**
 * Bret's official Farmers agent pages on farmers.com (one per office), linked from the
 * Farmers Insurance page. The agency's own profiles, so plain links, not paid referrals.
 */
export const FARMERS_AGENT = {
  pages: [
    { office: "Lee's Summit", url: LOCATIONS[0].farmersUrl, label: "Bret's Lee's Summit Farmers page" },
    { office: 'Northland', url: LOCATIONS[1].farmersUrl, label: "Bret's Northland Farmers page" },
  ],
  kicker: 'Your Farmers agent',
  heading: "Bret's official Farmers agent pages",
  body: "Farmers publishes an official page for Bret Ballentine for each of our two offices. They sit on farmers.com, so you can check him out with Farmers directly.",
  // Taken from his Farmers profile on 9 Nov 2026 (Lee's Summit page); the Northland page was added 16 Nov 2026. Re-check if Farmers changes it.
  // Deliberately NOT here: the star rating and review count. They change, and the
  // site already shows its own Google ratings, so two different numbers would confuse.
  facts: [
    'Appointed with Farmers for over 5 years',
    'Farmers Toppers Club in 2021 and 2022, ranking in the top 10 percent of the company',
    `Licensed in ${BRET_FACTS.licensedText}`,
    `Agent license #${BRET_FACTS.licenseNumber}`,
    `Education: ${BRET_FACTS.education}`,
  ],
  thereHeading: 'On his Farmers pages you can',
  there: [
    'Get an online quote for auto, home, renters, life, business or condo',
    'Bundle auto with home or renters',
    'Pick up a quote you saved earlier',
    'Make an appointment with Bret',
  ],
  note: 'This opens Farmers\' own website in a new tab. Want Farmers compared against other carriers? Use Start your quote on this page and we will do the comparing.',
};

/**
 * Farmers agent that also compares other carriers, explained once. Every figure and claim here
 * comes from the agency's own pages and Bret's Farmers profile: appointed Farmers
 * agent (over 5 years per his Farmers page), Farmers named on both office listings,
 * appointments with 50+ carriers (Bret, 16 Nov 2026). Nothing is added beyond that.
 * The answer a customer is really asking is "which carriers can quote MY cover?"
 */
export const FARMERS_INDEPENDENT = {
  kicker: 'Farmers and more carriers',
  heading: 'Farmers agency that compares other carriers: how does that work?',
  short: `We are appointed with Farmers Insurance, and we also have access to ${SITE.carriersClaim} carriers. So we can quote Farmers directly and still tell you when another carrier is the better fit.`,
  body: [
    "Bret Ballentine is an appointed Farmers agent, and the Farmers name is on both of our office listings. On top of Farmers, we place cover with other carriers, directly or through partners, so for each quote we compare rather than steer you to one company.",
    "Which carriers can quote you depends on the type of cover and your details. Ask us. It is a fair question, and we answer it before you decide anything.",
  ],
};

/** The agency main line (the Lee's Summit number), the email and the hours both offices share. */
export const CONTACT = {
  /** Display form. `tel` below is the machine form. */
  phone: '(816) 868-1787',
  phoneHref: 'tel:+18168681787',
  email: 'bret@insure-big.com',
  /** The offices keep different hours, so this is only the short summary for pages that are not about one office. Each office's own hours: `LOCATIONS[i].hours`. */
  hours: {
    display: `Monday to Friday: ${LOCATIONS.map((l) => `${l.name.replace(' Office', '')} ${l.hours.display.replace(/^Monday to Friday, /, '')}`).join(', ')}`,
  },
};


/** The one quote route every action points at (spec 0002, shared constant). */
export const QUOTE_URL = "/get-a-quote";

/**
 * Brand line art per page type. The drawings themselves live in
 * src/components/Art.astro as inline SVG (crisp at every size); this map only
 * says which motif each hub and the specialty pages use.
 */
export const ART = {
  hub: {
    'personal-insurance': 'home',
    'business-insurance': 'business',
    'life-insurance': 'life',
    specialty: 'specialty',
  },
};

/**
 * The agency's own photos, processed from its public Facebook pictures by
 * scripts/process-photos.mjs into public/images/photos/. Sizes are real file
 * dimensions so the browser reserves the right space (no layout shift).
 *
 * Alt text describes what is visible and names nobody: we do not label
 * individuals in photos.
 */
export const PHOTOS = {
  officeMeeting: {
    src: '/images/photos/office-meeting-960.webp',
    srcset: '/images/photos/office-meeting-640.webp 640w, /images/photos/office-meeting-960.webp 960w',
    width: 960,
    height: 720,
    alt: 'Two members of the Ballentine Insurance Group team going over a policy together at a desk in the office',
  },
  agentOnPhone: {
    src: '/images/photos/agent-on-phone-960.webp',
    srcset: '/images/photos/agent-on-phone-640.webp 640w, /images/photos/agent-on-phone-960.webp 960w',
    width: 960,
    height: 720,
    alt: 'A Ballentine Insurance Group agent on the phone with a client at his desk',
  },
  teamStorefront: {
    src: '/images/photos/team-storefront-768.webp',
    srcset: '/images/photos/team-storefront-480.webp 480w, /images/photos/team-storefront-768.webp 768w',
    width: 768,
    height: 1024,
    alt: "Three members of the Ballentine Insurance Group team standing outside the agency's storefront",
  },
  /** Group portrait, graded by scripts/process-team-photos.mjs. */
  teamGroup: {
    src: '/team/team-group-638.webp',
    srcset: '/team/team-group-480.webp 480w, /team/team-group-638.webp 638w',
    width: 638,
    height: 957,
    alt: 'The five members of the Ballentine Insurance Group team standing together in a black and white group portrait',
  },
};

/**
 * The 7 URLs that are indexed TODAY, in the exact form they appear in
 * https://insure-big.com/sitemap.website.xml — HTTPS, bare domain, NO trailing slash.
 *
 * website-scope.md §4: these must survive byte-identical. `scripts/verify-seo.mjs`
 * asserts this after every build. Do not "tidy" them.
 */
export const INDEXED_URLS = [
  '/',
  '/personal-insurance',
  '/business-insurance',
  '/life-insurance',
  '/get-a-quote',
  '/privacy-policy',
  '/terms-%26-conditions',
];

/**
 * Old GoDaddy paths that will die at cutover, and where they should land.
 * Keep the list short and each hop single — no chains. website-scope.md §4.
 */
export const LEGACY_REDIRECTS = [
  // The unencoded ampersand. GoDaddy serves this today; the new site does not.
  { from: '/terms-&-conditions', to: '/terms-%26-conditions' },
  { from: '/home', to: '/' },
  { from: '/index.html', to: '/' },
  { from: '/quote', to: '/get-a-quote' },
  { from: '/contact-us', to: '/contact' },
  { from: '/about-us', to: '/about' },
];

/** Absolute URL for a site-relative path. Used by canonicals, OG tags, sitemap. */
export function absoluteUrl(path = '/') {
  if (path === '/') return `${SITE.url}/`;
  return `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
}

/** The NAP block, rendered identically in the footer and referenced by schema. */
export function napLines() {
  return LOCATIONS.map((loc) => ({
    name: loc.name,
    address: loc.full,
  }));
}
