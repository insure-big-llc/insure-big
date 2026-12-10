/**
 * Online quote tools from platform carriers (Bret, 11 Dec 2026). THE REGISTRY.
 *
 * Bret sent embed codes (Thimble, Blitz) so business customers can quote online without leaving the
 * site, and said more are coming. To add a tool: add one entry below with the lines and hubs it
 * appears on, add its host to frame-src in public/_headers and to FRAME_HOSTS in
 * scripts/verify-carrier-content.mjs, and add the carrier (carriers.js) and its facts if it is a
 * carrier we place with. Pages pick it up by tag. No page is edited by hand.
 *
 * What the client decided on 11 December 2026 (docs/quote-online-widgets.md):
 *   - The widgets are allowed on our pages (this overrides the older "no third party embeds" rule).
 *   - They load in a sandboxed iframe only after the visitor taps a button. Nothing is requested from
 *     the partner until then. A new tab link is always next to it.
 *   - The visible notice says the tool is run by the partner and the partner's privacy policy applies.
 *     No visible text about payment or commission appears on these pages (client decision, 11 Dec 2026).
 *     The Partners page says "ask us how it works". The build fails if payment wording returns.
 *   - Blitz carries the surplus lines notice (Kansas K.S.A. 40-246b, Missouri Chapter 384).
 *   - The security headers allow exactly the hosts of the tools listed here.
 *
 * Phone layout: the strip shows at most MAX_VISIBLE tools and the rest sit under "More tools", so
 * the page does not grow as tools are added. The page length budgets are in the build.
 */
export const MAX_VISIBLE = 3;

export const QUOTE_ONLINE = {
  thimble: {
    name: 'Thimble',
    label: 'Quote with Thimble',
    // The iframe src from Bret's embed code. Checked 11 Dec 2026: it loads "Small Business Insurance | Thimble".
    url: 'https://app.thimble.com/home?brokerid=PKWX6Y4GYC&widget_source=embed',
    // Thimble's home page lists these products (text pasted by Bret, 11 Dec 2026). Availability is by state and class.
    text: 'A small business insurance platform. Thimble Insurance Services is a trade name of Verifly Insurance Services, LLC, an insurance producer. Products are subject to state and class availability.',
    note: null,
    lines: ['general-liability', 'professional-liability-eo', 'bop', 'commercial-property', 'workers-compensation', 'cyber-epli-do', 'inland-marine', 'commercial-auto'],
    hubs: ['business-insurance'],
    embed: {
      title: 'Thimble small business insurance quote',
      height: 700,
      maxWidth: 560,
      // Bret's snippet asked for the visitor's location. Allowed for Thimble's origin only.
      allow: 'geolocation',
    },
  },
  blitz: {
    name: 'Blitz Insurance',
    label: 'Quote with Blitz',
    // The iframe src from Bret's embed code. Checked 11 Dec 2026: the page lists Missouri, Texas and Kansas as issuable states.
    url: 'https://app.blitzinsurance.com/digital/ad48f561-9c6e-4d8e-8d25-dd37a0913666?embed=true',
    text: 'Online quotes for contractors, retail and services, restaurants and bars, builder\u2019s risk and vacant buildings. Its page lists Missouri and Kansas among its issuable states.',
    note: 'Blitz places cover with surplus lines insurers. Their policy forms, rates and finances are generally not reviewed by the state insurance department, and state guaranty funds generally do not protect the policyholder. Not every business qualifies.',
    lines: ['general-liability', 'commercial-property', 'builders-risk'],
    hubs: ['business-insurance'],
    embed: {
      title: 'Blitz Insurance business quote',
      height: 780,
      maxWidth: 1100,
      allow: '',
    },
  },
};

/** Tools that quote a given line (a service slug, such as "general-liability"). */
export const toolsForLine = (slug) => Object.keys(QUOTE_ONLINE).filter((id) => QUOTE_ONLINE[id].lines?.includes(slug));
/** Tools shown on a hub page. */
export const toolsForHub = (slug) => Object.keys(QUOTE_ONLINE).filter((id) => QUOTE_ONLINE[id].hubs?.includes(slug));

/** Sandbox flags from the Blitz snippet. No top navigation, so a partner page cannot take over ours. */
export const EMBED_SANDBOX = 'allow-forms allow-downloads allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts';

export const QUOTE_ONLINE_COPY = {
  heading: 'Prefer to quote online yourself?',
  intro: 'Get a quote on a partner\u2019s own tool, right on this page. Then buy online or talk it through with us first.',
  aboutHeading: 'About these tools',
  aboutIntro: 'Each tool is run by a separate company that sets its own terms. Availability depends on your business type, your state and underwriting.',
  embedNotice: 'This tool is run by the partner, not by us. What you enter goes to the partner, and the partner\u2019s own privacy policy applies. The tool loads only after you choose to start it.',
  partnerPage: { label: 'How our partner tools work', href: '/coverage-partners#quote-tools' },
};
