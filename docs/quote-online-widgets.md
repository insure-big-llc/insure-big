# Online quote widgets from Thimble and Blitz

Date: 2026-12-11. Source: Bret's message with two iframe embed codes. He says they are for business insurance quotes: the customer quotes online, then either saves the quote and sends it to him or buys online, and either way the agency is paid.

## What was built

A card on four business pages (the Business hub, General liability, Builders risk and Commercial property) with a button that opens the partner's own quote page in a new tab. The address is the exact `src` from Bret's embed code, brokerid and tracking id included. Thimble appears on the hub and General liability. Blitz appears on those two and on Builders risk and Commercial property. The card says the partner is a separate company, that we may be paid a commission, and, for Blitz, that surplus lines cover is generally not backed by state guaranty funds.

The build fails if: a button goes anywhere else, loses `rel="sponsored noopener noreferrer"` or the new tab, the commission or surplus lines notice is missing, the cards appear on any other page, or any iframe other than Google Maps appears.

## Why not the iframes as supplied

1. **They would not load.** The site sends a Content-Security-Policy that allows frames only from Google Maps (`frame-src https://maps.google.com https://www.google.com`). Both iframes would be blocked. Netlify joins duplicate headers into one value, so a looser rule for one page cannot be added on top of the strict global one. The only ways around it are to loosen the policy for the whole site or to generate per page headers that skip the global rule. Both are bigger and riskier than the benefit.
2. **Geolocation is blocked too.** The Thimble snippet asks for the visitor's location. The site sends `Permissions-Policy: geolocation=()`, which stops that.
3. **It breaks a site rule.** Since 6 November 2026 partner pages carry no third party form, only one button to the partner. An embedded form looks like our form, but the visitor's answers, consent and quote sit with a third party, and we keep no record of consent.
4. **Snippet problems.** The Thimble iframe has no title (an accessibility failure), no sandbox, `allow="geolocation *"` (too permissive) and a fixed 700 px height that is awkward on a phone. The Blitz iframe has `height: 100%` with no parent height, so it can collapse to nothing. Both load a third party page on every visit, even for people who never use it.

## Findings from checking the two tools

| Item | Finding |
|---|---|
| Thimble link | Loads "Small Business Insurance, Thimble". Thimble's own site blocked my fetch, so I could not read its products or states. |
| Blitz link | Loads the Blitz Insurance Application. It lists Missouri, Texas and Kansas as issuable states. |
| Blitz programs in the form | Cannabis operators, lessor's risk, builder's risk, contractors, special events, retail and services, auto services (including car washes), vacant commercial buildings, and bars, taverns and restaurants. |
| Blitz paper | Blitz describes its products as E&S (excess and surplus lines). Surplus lines policies are generally not covered by state guaranty funds, so the card says so. A compliance contact should confirm the exact wording Missouri and Kansas require. |
| Blitz site claims | "Bindable quotes in 5 minutes" and "A- XV rated paper". They are Blitz's claims, so they are not repeated on our pages. Its pages also give two different class counts for contractors (80+ and 100+). |
| "Full commission" | Not published. The page says "we may be paid a commission". |

## Needs a human

| Item | Owner |
|---|---|
| Cannabis operators and special events appear inside the Blitz form. Does the agency, and does Farmers, want those programs reachable from a site tied to the Farmers name? | Bret and Farmers compliance |
| Does Farmers compliance need to approve a non-Farmers quote tool on the agency site? Bret said Farmers reviews website copy. | Bret |
| The exact surplus lines notice that Missouri and Kansas require for a consumer facing page | Compliance contact |
| Do Thimble and Blitz notify Bret of started and saved quotes? Without a notification, leads that never buy are lost. | Bret |
| Thimble: which lines and states it writes for this broker id. I could not read its site. | Bret |
| Privacy policy: add a line that these partner tools collect their own data | Compliance contact |

## What an inline embed would need (if Bret still wants it)

1. Compliance sign-off on the items above.
2. A click to load facade: a button that loads the iframe only after the visitor chooses, with a notice. This keeps the third party page out of the first load.
3. A security policy change for one page or one path only, tested on a Netlify deploy preview. Allow only `https://app.thimble.com` and `https://app.blitzinsurance.com` in `frame-src`, and `geolocation=(self "https://app.thimble.com")` if Thimble needs location. Netlify's behavior for overlapping header rules should be checked on the preview before relying on it.
4. Cleaned snippets: a `title`, `loading="lazy"`, `referrerpolicy`, a sandbox that lists only what the form needs, a set height on mobile.
5. The build check changed to allow exactly those two hosts.

My recommendation is to keep the button version. It does the same job for the business, with no policy change and no third party form on our pages.

## More codes from Bret

Bret said more are coming. Each new tool goes into `src/config/quote-online.js` with its name, address, short description and any notice, and into the list of pages in `verify-carrier-content.mjs`. Before adding one: read its terms, note the states it issues in, and check whether it is a surplus lines product.

## Update: answers from the client and the surplus lines research (2026-12-11)

Answers from the client:
- Farmers compliance may approve the pages and the new quote tools.
- Cannabis and special events programs: the Blitz link stays exactly as Bret supplied it. The online quote cards are not tied to the Farmers name; they follow Bret's instructions.
- Thimble and Blitz do notify Bret of started and saved quotes.

Research on the surplus lines notice, since Blitz describes its products as E&S:

| State | What I found | Source | Strength |
|---|---|---|---|
| Kansas | The agent must get the buyer's written consent before placing with an eligible nonadmitted insurer, and give a statement that coverage comes from a nonadmitted insurer, a notice that the insurer's financial condition, policy forms and rates are not subject to the commissioner's review, and a statement that guaranty association protection is not afforded. The policy itself must be stamped: "This policy is issued by an eligible nonadmitted insurer in Kansas and, as such, the form, financial condition and rates are not subject to review by the commissioner of insurance and the insured is not protected by any guaranty fund." An agent who is not an excess lines agent may place such business through one and share in the commission. The statute also says a rate difference alone is not grounds to use a nonadmitted insurer when an admitted one would accept the risk. | K.S.A. 40-246b, read on ksrevisor.gov | Primary source |
| Missouri | Surplus lines policies are generally not protected by the Missouri property and casualty guaranty association. A surplus lines license is generally needed to place them. The policy must carry a disclosure that the insurer is not admitted. The tax is stated as 5 percent of taxable premium. Missouri's statute site (Chapter 384) blocked my fetches, so I could not read it directly. | A law firm summary dated 13 November 2026 (bridgelegal.org), pointing to Chapter 384 | Secondary source. Confirm against RSMo Chapter 384 |

What this means for the site:
- The card wording now says surplus lines policies are generally not reviewed by the state insurance department and not protected by state guaranty funds. This matches both states and is general, so it does not quote a statute.
- The binding notices, consent and stamped policy wording belong to the platform and the licensed excess lines agent that places the policy. Bret should confirm that Blitz acts as that licensed party in Missouri and Kansas, and that it gives the consent and notices in its own flow.
- The agency's own role is to refer. It does not need to give the statutory notice itself unless it acts as the excess lines agent, which is a question for the compliance contact.
- Do not tell a visitor that surplus lines is a way to get a lower price. Kansas treats a rate difference alone as insufficient grounds.

Still open for the compliance contact: final wording on the card, whether the agency needs an excess lines license for this referral arrangement, and the Missouri primary source check.
## Update 2: the client decided to embed the widgets (2026-12-11)

The client asked for the widgets inside the page so visitors do not leave the site. The "no third party form embed" convention was an internal rule in site/AGENTS.md, set earlier by the build team, not a legal rule, so it was changed to allow these two tools. The earlier "button only" version stays as the fallback link on each card.

What is built:
- Each card has "Quote with X here" (loads the tool in a sandboxed iframe on this page, only after the click) and "Open in a new tab".
- The iframe has no `src` until the click, so nothing is requested from Thimble or Blitz on page load. Closing the panel unloads it.
- Sandboxed with no top navigation, a title, a referrer policy, a height capped at 85% of the screen, geolocation allowed for Thimble only.
- Security headers now allow exactly `app.thimble.com` and `app.blitzinsurance.com` as frames, plus Google Maps as before. The build fails if any other host is added, if a frame has a `src` at load, if `frame-ancestors` or `X-Frame-Options` weaken, or if an iframe appears on a page not on the list.
- Notice above each tool: run by the partner, entries go to the partner, the partner's privacy policy applies, we may be paid a commission. Blitz also carries the surplus lines notice. The site privacy policy section 12 has a matching paragraph (draft wording for compliance).
- Rule text in site/AGENTS.md updated.

Not testable here, so Bret or Francis must test on a Netlify deploy preview on a phone and a laptop:
1. The Thimble and Blitz panels load, and the forms accept input and submit.
2. Neither partner sends a header (X-Frame-Options or a frame-ancestors rule) that blocks framing from insure-big.com. Their sample embed codes suggest they allow it, but I could not read their response headers from here. If one blocks it, the panel shows blank and the "Open in a new tab" link is the fallback. The partner can add insure-big.com to its allowed sites.
3. Thimble's location prompt works and a quote started inside the panel reaches Bret as a lead.
4. The page does not jump or trap keyboard focus when the panel opens and closes.
## Update 3: commission line removed, widths, phone layout (2026-12-11)
- The "we may be paid a commission" line is removed from the cards and from the privacy policy paragraph, at the client's request. The build now fails if "commission" appears on those cards. The links still carry rel="sponsored", which is a technical label for search engines, not visible text.
- Desktop: Thimble's panel is up to 560 px wide (Bret's snippet was 400 px). Blitz's panel fills the column up to 1100 px (Bret's snippet was 100 percent).
- Phone: opening a tool now fills the whole screen (fixed, full width and height, page scroll locked), with a Close button at the top and the Escape key. This removes the card padding that squeezed Blitz to about 290 px, which is why it needed a sideways drag. If Blitz still scrolls sideways at full phone width, its own page has a minimum width; then the fix is either the partner's embed settings or scaling the frame, and it needs the width Blitz expects.