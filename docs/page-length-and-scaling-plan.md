# Plan: page length on phones, and room for more widgets, carriers and partners

Status: PLAN ONLY. Nothing on the site was changed for this document.
Date: 2026-12-11. Trigger: the client says the Business hub is too long on a phone, more widgets are coming, and asked for a deep dive on all pages, main pages included.

## 1. Short answers

1. **Where are Thimble and Blitz today?**
   - **Blitz** is already in our carrier list (`carriers.js`, with a logo, shown on business pages and in carrier facts for general liability, commercial property and builder's risk). It is not on the Partners page.
   - **Thimble** is in neither the carrier list nor the Partners page. The only place it appears is one carrier fact: Propeller says its general liability quote is completed on Thimble's site.
   - Neither is on the Partners page (`/coverage-partners`), which lists only the eight referral programs: Device Protection, Surety Bonds, Sola, Premium Lock, Estate Planning, Pet, Travel and Medicare.
2. **What are they, in insurance terms?** The three groups behave differently, and the site should keep them apart:
   - **Carriers** are insurers that carry the risk. Compare, quote and place with them.
   - **Online quote platforms** are digital agencies or wholesale platforms where a customer can quote and buy on their own site, and our agency is the agent on the sale. Thimble is one: the text Bret pasted says "Thimble Insurance Services" is a trade name of Verifly Insurance Services, LLC, an insurance producer owned by Arch Insurance Group, and that the policies come from A-rated partner insurers. Blitz is a platform for surplus lines (E&S) insurers.
   - **Referral partners** are products we refer to a partner's own site (the eight above). The customer's relationship is with the partner.
   Bret's note says all of these are "the insurance companies we work with" and that sales through them pay full commission and can be saved and sent to him. That makes them appointments or broker platforms, so they belong with the carriers we place with. The recommendation in section 6 is a single registry with a `type` field, so each entry appears in the right places and nowhere else.
3. **Is the hub too long?** Yes. It is the third longest main page. Section 3 has the numbers. The fix is not cutting words. It is a smaller default view, with everything else folded, capped or merged, plus a rule that lets the page grow without getting longer.

## 2. How the numbers were measured

The build already estimates how many phone screens the default view takes (a 390 px wide phone, about 640 px of usable height, text that is folded away not counted). It is an estimate, good for comparing pages, not a measurement. All page numbers below use it. It cannot see images, so the real figures are a little higher.

## 3. Current length, every page type

| Page | Screens | Folds | Main reason |
|---|---|---|---|
| Privacy policy | 26 | 0 | 14 long legal sections, all open |
| Lee's Summit and Northland office pages | 24 and 23.5 | 0 | the review list prints every review (19 screens) |
| Home | 17 | 9 | nine blocks stacked: start chooser, what we cover, explainer band, specialty, why BIG, reviews, blog answers, two FAQ lists, offices |
| Business hub | 12.3 | 3 | line grid, why choose, quote cards, two FAQ lists, plus 10 lines |
| Terms | 12 | 0 | long legal text, all open |
| General liability | 10.9 | 17 | over the 10.5 target since the quote cards were added |
| Personal hub | 10.3 | 7 | line grid and two FAQ lists |
| Farmers page | 10.0 | 15 | at target |
| Other product, partner and carrier pages | 8 to 10 | 15 to 22 | at target |
| About | 9.0 | 0 | flat, no folds |
| Blog posts | 7.7 to 9 | 0 | normal for an article |
| Specialized, contractor, restaurant, life, forms, contact | 3 to 7 | | fine |

Finding: the carrier and partner product pages that were rebuilt are already near 8 to 9 screens. The long ones are the older or never reworked pages: legal text, office pages, home, and the two hubs.

### Business hub, section by section (default view)

| Block | About screens | Note |
|---|---|---|
| Top: title, intro, quote buttons | 2.5 | |
| Why businesses choose BIG | 1.2 | the client's own text |
| Ten business lines with blurbs and logo chips | 3.0 | the biggest block |
| Request a business quote | 0.5 | |
| Quote online (Thimble, Blitz) | 1.6 | grows by about 0.8 screen per added tool |
| Related coverage | 0.6 | repeats the line list |
| Two FAQ blocks, "our answers" and "common questions" | 1.6 | two lists that say related things |
| Folded now: carriers by line, industries, how we handle a quote | summary only | the hub's longest content is already hidden |

## 4. Targets and rules

Phone default view budgets, as the build will enforce (estimate):

| Page type | Budget | Today |
|---|---|---|
| Home | 9 | 17 |
| Hubs (personal, business, life) | 8 | 12.3 and 10.3 |
| Product, partner, Farmers pages | 10 | 8 to 10.9 |
| Office pages | 9 | 24 |
| Legal (privacy, terms) | sections folded behind a contents list, 8 | 26 and 12 |
| About | 8 | 9 |
| Blog posts | no cap, but a "In this article" jump list | 7.7 to 9 |

Rules that make pages stay short as content grows:

1. **No list grows a page.** Any list of items that can grow (carriers, quote tools, partners, reviews, FAQs, lines) shows a fixed number, then "Show all N". It uses a plain `<details>` so it works without JavaScript, and the hidden items stay in the page for search engines.
2. **Data drives pages, not copy.** A new tool or carrier is one entry in a registry file. The pages that list it come from tags on that entry (which lines, which hubs). No page is edited by hand to add one.
3. **One idea, one place.** Two FAQ lists on a hub become one. A grid and a "related" list that show the same lines become one.
4. **Folds hold detail, not headings.** Each fold has a one line teaser so a tap is a choice, not a guess.
5. **Phone first, desktop shows more.** Several folds already open by default at 1024 px and up. That stays.
6. **The build enforces it.** A page budget table in the gate fails the build when an estimate goes over. The estimate can be calibrated with one real phone measurement.

## 5. Page by page plan

### 5.1 Business hub (target 7 screens)

1. Compact top. Title and one line, two buttons: Get a quote, Call.
2. **Line picker, not a list.** Ten tiles in two columns (icon and name, no blurb), each a link. About 1.5 screens instead of 3. The blurb moves to the line page, where it already exists.
3. **Quote online strip.** One block with a heading and a row of up to three tool buttons (logo and name). A fourth and beyond go under "More tools". Tapping a button opens the full screen panel already built. This replaces two tall cards and scales to ten tools without growing.
4. Why businesses choose BIG: fold, teaser kept.
5. Carriers, industries and how we handle a quote: stay folded (already).
6. One FAQ list, first four shown.
7. Quote call to action.
Removed as a separate block: the "Related coverage" list (the line picker does that job).

### 5.2 Personal hub (target 7 screens)
Same layout as the business hub: tile picker, merged FAQ, folds. Nine lines become a two column tile grid.

### 5.3 Home (target 9 screens)

| Block | Now | Change |
|---|---|---|
| Hero | 1.8 | keep |
| Where would you like to start + What we cover | 4.3 | merge into one tile grid (Home, Auto, Business, Life, Other, plus the three hubs). About 2 screens |
| Farmers agency that compares carriers (required text) | 1.4 | keep the heading and short answer visible, fold the longer text |
| Specialty and additional coverage | 0.9 | fold, teaser "Surety, travel, pet, device protection, wind and hail" |
| Why clients choose BIG | 1.4 | fold |
| Client reviews | 2.7 | show two, then "Read more reviews" |
| Plain answers (blog) and FAQ | 3.2 | one FAQ list, four shown, blog links folded |
| Quote, already a customer, offices | 1.3 | keep |

### 5.4 Office pages (target 9 screens)
The review list is the problem: it prints every review, 19 screens. Show three reviews plus the rating and count, then "More reviews" folded, with a link to the Google profile. Check first that the review structured data still describes only reviews that are in the page. Keep the folded reviews in the page so the data matches the page.

### 5.5 Legal pages
Privacy and Terms become one folded section per numbered heading, with a contents list at the top. All text stays in the page and indexed. Keep the SMS section (6) open by default, because the SMS program reviewers look for the consent and opt out terms first. The legal text itself is not changed. Compliance confirms that folding is acceptable.

### 5.6 About (target 8)
Fold the team bios (each person: photo and name visible, bio folded), as the team is five people today and will grow.

### 5.7 Blog
No fold change. Add an "In this article" jump list at the top and a related post link at the bottom. Reading length is fine for an article.

### 5.8 Product, carrier, partner and Farmers pages
Keep the layout. Three changes: (a) the quote online block becomes one compact row on every business line page, not a tall card; (b) the carrier logo tiles show 8 and "Show all" when more are added; (c) the general liability page comes back under the 10.5 target as a result of (a).

### 5.9 Partners page
Add a section "Online quote tools" listing Thimble, Blitz and later tools, with a short plain description and the same new tab link and notices, so the page that explains our partners is complete. The section is a folded list of the registry entries.

## 6. A single registry for carriers, platforms and partners

Today the data sits in `carriers.js`, `partners.js`, `quote-online.js` and `carrier-facts.js`. A new tool means touching several files. Plan:

1. Keep those files. Add `type` to each quote tool entry: `platform` for Thimble and Blitz, with `lines` (which business lines it quotes) and `hubs` (where it shows), `states`, `notes` and `source`.
2. Business line pages read their tools from the registry by line, so Thimble appears on every line it lists: general liability, professional liability and E&O, business owners policy, commercial property, workers' compensation, cyber, inland marine, commercial auto, event insurance and surety bonds. Blitz appears on general liability, commercial property, builder's risk and the programs it names.
3. Blitz stays in the carrier list (already there). Thimble is added only if Bret confirms it is appointed, or only as a platform (not counted in the "50+ carriers"). Bret decides which, see section 9.
4. The Partners page and the hub read the same registry, so one entry updates everywhere.
5. Each entry carries its own required notices (Blitz: surplus lines). The build fails if a tool lacks a source, a notice or a logo.

## 7. What the Thimble text Bret pasted can and cannot be used for

| Item in the pasted text | Use? |
|---|---|
| Product list (small business, general liability, professional liability, E&O, BOP, commercial property, workers' comp, cyber, inland marine, commercial auto, event insurance, surety bonds) | Yes, attributed to Thimble. It maps to our own lines. Not every product is offered in every state or to every class |
| "Products are subject to state and class availability" | Yes, copy as our notice |
| Who is behind it: Thimble Insurance Services is the trade name of Verifly Insurance Services, LLC, an insurance producer owned by Arch Insurance Group | Yes, as a plain fact in the tool notice, attributed to Thimble's page |
| "A-rated or better insurers", "250k+ policies", "4.7 stars on Google", "4.1 from 2383 Trustpilot reviews", testimonials | No. These are marketing claims that change, belong to Thimble, and a review count printed on our page can mislead. If wanted later, only with a date and a link |
| Policy terms (any size, pause or cancel instantly, buy by the job) | No. They are Thimble's offers and may change |
| Thimble's logo | Needs a permission check and a clean file. Do not print the star ratings |

## 8. Order of work

1. **Registry and components.** Capped list component, quote tools strip, registry fields. Gate: budgets and registry checks. About 1 day.
2. **Business and Personal hubs.** About 0.5 day.
3. **Home.** About 0.5 day.
4. **Office pages and About.** About 0.5 day.
5. **Legal pages.** About 0.5 day, plus compliance sign off.
6. **Line page quote strip, Partners page section, Thimble on matching lines.** About 0.5 day.
7. **Phone check on every changed page and a Lighthouse run.** The client's phone for the first pass.

Each step is its own commit with the build green, so any step can be reverted alone.

## 9. Decisions needed

1. Approve the budgets in section 4, and the tile picker for the hubs.
2. Bret: are Thimble and Blitz appointments (counted in the "50+ carriers") or only platforms we send business to? This decides whether Thimble joins the carrier list.
3. Bret: which of Thimble's lines should show on which of our pages? The plan lists the matching ten. The widget itself is one Thimble page for all lines.
4. Compliance: may the privacy and terms pages be folded behind a contents list, with the SMS section open?
5. Reviews on the office pages: three shown, the rest folded. OK?
6. Does the client have Thimble's permission to show its logo?
7. Do we remove the older "referral fee" disclosure on the other partner pages, as was done for the quote cards? That is a separate question from this plan.

## 10. Built, 2026-12-11 (client approved the plan)

Decisions received: budgets and the tile picker approved; Thimble and Blitz classified by me (see below); privacy and terms stay open (no fold); the Thimble logo may be used; reviews on the office pages are handled as below; the compensation wording was reviewed.

Classification, decided from the evidence: Thimble is a platform Bret holds a broker id with, so it counts as a carrier we place with and belongs to the "50+". It is in `carriers.js` (no logo file yet, so it shows by name) and has eight sourced facts from the text Bret pasted. Blitz was already a carrier. The eight referral programs stay a separate group on the Partners page. The Partners page now has an "Online quote tools" section for the tools.

Results (estimate of phone screens, default view, before then after): Home 17 to 9.5. Business hub 12.3 to 6.5. Personal hub 10.3 to 5.2. Lee's Summit 24 to 6.6. Northland 23.5 to 6.3. General liability 10.9 to 9.0. About 9.0 (bios open in the estimate, closed on a phone). The build now fails if a main page goes over its budget (home 10, hubs 8, offices 9, about 10, partners 10). Privacy and terms have no budget.

What changed:
- Hero logo emblem is larger on every screen size.
- Quote tools: one registry (`quote-online.js`), a compact strip (three visible, the rest under "More tools"), shown on every business line the tool lists. The build reads the registry, so adding a tool needs no gate edit.
- Hubs: two column tile picker (blurbs only from tablet up), intro and "why choose" in one fold, answers folded, one short FAQ list, the "Related coverage" list removed.
- Home: tighter section spacing on phones, compact start tiles, hub cards without the full line lists on phones, folded explainer, team and answers, one review per office on phones, the decorative photo hidden on phones.
- Office pages: three reviews shown, the rest in a closed section (still in the page for crawlers), and a "Leave a review on Google" button. Until Bret supplies a direct Google review link (`reviewUrl` on the office in site.js) the button opens the Maps profile.
- About: bios fold on phones only. Blog: "In this article" jump list.
- Partners page: compensation wording is now "Some partners pay us" (the word commission is gone), in one place, which the quote strip links to.
- The word "independent" was also removed from the bracketed page templates (hub, service, office pages) that an earlier search missed.