# Plan: Bret's hero text, the hero picture, and the Farmers Insurance page

Status: ASSESSMENT AND PLAN ONLY. Nothing on the site has been changed by this document.
Date: 2026-12-11. Inputs: Bret's two messages of 4 December (a text block and "still need to change this picture"), and the question of what the Farmers Insurance page should say.

## 1. Short answers

1. **Farmers Insurance page: profile or products?** Both, with products first. Today about half of the page is Bret's profile (credentials, license number, official Farmers pages). People who search "Farmers insurance agent Lee's Summit" want to know three things in order: can this person quote what I need, is the agent real and local, and how does this agency differ from calling Farmers. The profile answers only the second. Plan: lead with what Farmers offers in Missouri and Kansas, then how we compare, then fold the profile into a "Meet your Farmers agent" row.
2. **Bret's text:** use the parts that are true and specific, rewrite the parts that are generic or that we cannot support, and do not use "Serving the Midwest" until Bret confirms where he is licensed and writes business. Section 3 goes line by line. A ready to use draft is in section 4.
3. **Hero picture:** change it, as Bret asks. The best option in what we already have is the storefront photo. Section 5.

## 2. What the site says now, and why

The hero was written on purpose. The SEO study (docs/seo-aeo-competitor-gap.md) found that the agencies winning local search put the city and the word "independent" in the title and headline, state one countable carrier claim, and tie their profiles to one entity. The site also has a build check that fails if these slip:

| Rule in the build | Where |
|---|---|
| Home title and H1 say "independent" and "Lee's Summit"; H1 also says "Kansas City" | verify-seo.mjs |
| The home text says "Farmers-appointed independent agency" | verify-seo.mjs |
| The only carrier number on any page is "50+ carriers" | verify-seo.mjs |
| The market statement is verbatim everywhere: "Serving the Kansas City metro area and communities throughout Missouri and Kansas." | site.js |
| Home, About and both offices explain "Farmers agency and independent agency" | verify-seo.mjs |

Current hero: H1 "Independent insurance in Lee's Summit and Kansas City", then "Ballentine Insurance Group is a Farmers-appointed independent agency. We compare 50+ carriers for home, auto, business, life and specialty cover, from offices in Downtown Lee's Summit and the Kansas City Northland. Feel the BIG Difference."

Bret's text is a longer, more general version of the same idea. It is closer to a business profile description than to a page headline.

## 3. Bret's text, line by line

| Bret's wording | Verdict | Why | Replacement |
|---|---|---|---|
| "Kansas City Based." | Keep | True, short, matches how people search | Keep as written |
| "Serving the Midwest." | Hold | The site's market statement is Missouri and Kansas, and it is built into every page and the build check. "The Midwest" is about 12 states. Bret's Farmers page lists licenses in Arizona, Illinois, Kansas, Missouri and Nebraska. Saying "serving" a region implies we can quote in states where he may not be licensed, which is an insurance advertising risk. It also dilutes the local signal that is winning search | "Serving Missouri and Kansas." If Bret writes in Illinois and Nebraska too, say "Licensed in Missouri, Kansas, Illinois and Nebraska" as a fact on the About or Farmers page. Needs Bret and, if Farmers reviews agent copy, Farmers compliance |
| "Ballentine Insurance Group (BIG) is a Kansas City-based insurance agency" | Keep, adjust | Good and plain. It drops "Farmers-appointed" and "independent", which the build requires and which answer the question people actually ask | "...a Farmers-appointed independent agency based in the Kansas City area" |
| "comprehensive insurance solutions" | Replace | Filler. Every agency says it. It tells a reader and an AI answer engine nothing, and it is on our banned list | Name the lines: "home, auto, business, life and specialty insurance" |
| "to individuals, families, and businesses throughout the Midwest" | Keep the people, change the place | "Individuals, families and businesses" is good and specific | "individuals, families and businesses in Missouri and Kansas" |
| "With access to over 50 insurance carriers" | Keep | "Access to" is the right verb. It is accurate for carriers we place with directly or through partners, and it avoids saying we are appointed with each one. Bret's figure is "50+", which the build enforces. The site lists 39 carriers with logos, so the page keeps saying "including" wherever it shows a subset | "With access to 50+ carriers" |
| "tailored ... solutions designed around your unique needs" | Replace | Filler, and "tailored" and "unique needs" are on the banned list | Say what we do: "we compare options before you decide" |
| "we combine local expertise, extensive carrier relationships, and personalized service" | Rewrite | Three abstract nouns. "Extensive carrier relationships" is the one claim we can show, so show it | "we pair local service with a wide choice of carriers" |
| "to deliver exceptional coverage and competitive pricing" | Remove or qualify | "Exceptional" is a superlative we cannot support. "Competitive pricing" is a price claim with no basis. Our rule is no best rate or savings claim without a qualifier | If Bret wants a price line: "so you can weigh price and coverage across carriers" (already used on the hubs) |
| "Feel the BIG Difference." | Keep | It is the tagline, already in the hero and in site.js | Keep as the last line |

Where the problem lies in plain words: the original has seven phrases that any agency could print. The site's pages now work because they say specific, checkable things. The hero should do the same.

## 4. Proposed hero, for Bret to approve

Kicker line (the small line above the headline): **Kansas City based. Serving Missouri and Kansas.**

Headline (unchanged, because the build and the search study depend on it): **Independent insurance in Lee's Summit and Kansas City**

Paragraph:

> Ballentine Insurance Group (BIG) is a Farmers-appointed independent agency based in the Kansas City area. With access to 50+ carriers, we offer home, auto, business, life and specialty insurance for individuals, families and businesses. From our offices in Downtown Lee's Summit and the Kansas City Northland, we pair local service with a wide choice of carriers, and we compare options before you decide. Feel the BIG Difference.

This keeps Bret's structure, his "BIG" short name, "access to", "individuals, families and businesses", both offices and the tagline. It passes the current build checks without changing them.

Three options for Bret:

| Option | What it means | My view |
|---|---|---|
| A. The draft above | Bret's shape, with the unsupportable parts rewritten | Recommended |
| B. Bret's text word for word | Needs three build checks changed, adds a Midwest service claim, and uses words the site otherwise bans | Not recommended. Raises compliance risk |
| C. Keep the current hero, use Bret's text elsewhere | Bret's version goes to the Google profile and directory descriptions (section 6) | Good fallback |

## 5. The hero picture

Bret says "still need to change this picture". The current picture is two men at a desk with a "5.0 on Google" badge.

What we have:

| Photo | Real? | Fit | Notes |
|---|---|---|---|
| Storefront (three men in front of the Downtown Lee's Summit office, Farmers sign and window decal "Farmers Insurance, Bret Ballentine") | Yes, from the agency's own Facebook | Best. Shows the real office, the Farmers tie and the town in one frame | It is a portrait photo. The hero frame is 4:3, so crop to the middle band (people from the chest down to the window decal), or change the frame to 4:5 on desktop. I would crop, so the phone hero does not get taller |
| Desk meeting (current) | Yes | Fine but generic | Bret wants it changed |
| Agent on the phone | Yes | Weaker | Stock feel |
| "Team" and "Team 2" group portraits in the client files | Unclear | Strong look | They look retouched or generated: the five people are the same in both, but the man on the right differs between the two files. Ask Bret whether these are real photos. If they are composites, do not use them. Visitors cannot tell, and the site's photo rule is real photos of the real team |

Recommendation: the storefront crop, with the "5.0 on Google" badge kept. Ask Bret for a real, recent team or office photo if he wants something newer. The badge reads "5.0 on Google" from the reviews data; the SEO study counted 84 reviews on 16 November. I would show the count next to the rating, because a rating with a count is more believable, but only from live data.

Work: add the cropped image at two sizes, point the hero at it, rewrite the alt text (it describes what is visible and names nobody, as the site rule says), re-check Lighthouse on a normal machine.

## 6. Where Bret's text should also go

The same description helps wherever the agency describes itself. Keeping these identical, within each place's length limit, is part of the entity consistency work.

| Place | Notes |
|---|---|
| Home page hero paragraph | Section 4 |
| Google Business Profile description (Northland) | Bret controls it. Limit is 750 characters. His text and the draft both fit |
| Google Business Profile description (Lee's Summit) | Controlled by Farmers compliance. The name must not be changed. Ask whether the description can be |
| Facebook About, LinkedIn, Bing Places, Apple Business Connect | Same paragraph |
| The site's agency description in the structured data | One line, taken from the same paragraph |
| llms.txt opening lines | Same paragraph, so AI tools quote it |
| FARMERS_INDEPENDENT short text in site.js | Used on Home, About, the offices and the Farmers page. Stay consistent with the hero and with the carrier wording |

The directories should say "Serving Missouri and Kansas" until Bret confirms any wider area.

## 7. The Farmers Insurance page

Today: title and headline are right for the search "Farmers insurance agent Lee's Summit" (kept). Body: a short covers list, Bret's official Farmers agent pages with credentials, two paragraphs, five FAQs. About 710 words, half of it profile.

Proposed order, using the same layout as the product pages (answer first, folded rows, chips, one quote button):

1. **Answer block** (40 to 60 words): Bret is a Farmers agent in Lee's Summit and the Northland. We quote Farmers directly and compare it with other carriers on our panel. What Farmers offers and where.
2. **At a glance:** products we can quote, offices, how to start.
3. **What Farmers offers in Missouri and Kansas.** One card per line, linking to our own page and to Farmers' own page. Farmers' own pages name state specific products: a Missouri car page (Farmers Flex Personal Auto), a Kansas car page (Farmers Smart Plan Auto), Missouri and Kansas renters pages, a condo page, a life insurance page and a bundling page. I would verify each name against Farmers' live page before printing it.
4. **How we work with Farmers and other carriers.** The agency position text already approved in the carrier pages: we place with Farmers and with other carriers, directly or through partners.
5. **When Farmers is a good fit, and when we check others.** Plain criteria, no claims about competitors. Bret should supply the real rules of thumb. This is the honest part visitors remember.
6. **What Farmers says about saving.** Farmers' bundling page gives percentages with an asterisk. Our rule is no savings figure without a qualifier. Plan: describe the types of discounts in words, attribute them to Farmers, link to its page, and print no percentages unless Bret and Farmers compliance approve.
7. **Meet your Farmers agent (folded).** The existing card, tightened: official Farmers pages for each office, appointed over five years, Toppers Club 2021 and 2022, licensed states. The license number stays here, as the build requires it not to be on About. Confirm it in the national producer lookup before relying on it.
8. **FAQs**, first four shown: keep the five and reword "we also hold appointments with a wider panel" to the approved position text. Add "How do I report a claim?" after reading Farmers' claims page, and "Which Farmers products are different in Missouri and Kansas?"
9. Draft disclaimer and one quote button.

New facts needed: read Farmers' claims, discounts and life pages (some are already crawled), and the Missouri and Kansas product pages for names and state notes. Estimated new content: about 1,500 words, matching the other pages.

## 8. What would change in the build

| Area | Change |
|---|---|
| index.astro | New hero props: kicker, paragraph, photo, chip count |
| public/images/photos | Cropped storefront image at two sizes |
| site.js | `FARMERS_INDEPENDENT.short` aligned; no change to the market statement |
| Schema.astro, llms.txt.ts | Agency description lines |
| services.js | Farmers Insurance page entry rewritten in the guide format |
| specialty/[service].astro | Farmers page uses the guide layout (it is the one specialty page not yet moved) |
| verify-seo.mjs | No rule removed. Add one: the words "Midwest" and "comprehensive" must not appear in the home hero or the market statement, so they cannot creep back |
| carrier-facts.js | A few new Farmers facts with sources |

Pages sharing the Farmers wording (About, both office pages) are reviewed together so the position text stays identical.

## 9. Risks

| Risk | Handling |
|---|---|
| A service area wider than the licensed states | Missouri and Kansas only, until Bret confirms |
| Claims such as "exceptional" or "competitive pricing" | Removed or qualified |
| Farmers compliance review of agent website copy | Ask Bret. The Lee's Summit profile is already theirs to control |
| Using a composite or generated team photo as if real | Ask Bret for provenance. Use the storefront photo |
| Percentages from Farmers' bundling page | Not printed without approval |
| Product names that Farmers renames | Verified at build time, dated on the page, re-check quarterly |

## 10. Decisions needed

1. Approve the section 4 hero text (Option A), or choose B or C.
2. Bret: in which states do you write business today? Missouri and Kansas only, or also Illinois and Nebraska?
3. Bret: does Farmers compliance review the website text?
4. Approve the storefront photo for the hero. Are the "Team" group photos real?
5. Farmers page: approve the order in section 7, and send the rules of thumb for "when Farmers is a good fit".
6. Are percentages from Farmers' pages acceptable if Farmers approves them, or should the site never print them?

## 11. Decisions received and what was built (2026-12-11)

Decisions from the client:
1. Wording: follow the recommended text, but drop the word "independent" everywhere the agency describes itself, because Bret wants to stay tied to Farmers.
2. Service area: Missouri and Kansas City. The market statement is unchanged.
3. Farmers compliance reviews the website text, so every changed line below needs their approval before launch.
4. Photo: Bret does not want it. The BIG logo is used instead, edited to look more attractive.
5. Farmers page order approved.
6. No percentages from Farmers' pages.

Built:
- Home: title "Farmers Insurance & More in Lee's Summit & Kansas City", H1 "Farmers insurance and more in Lee's Summit and Kansas City", kicker "Kansas City based", the new paragraph, the BIG logo as a gold emblem on a dark disc with a soft glow and fine rings, and the Google rating under it. No photo.
- The word "independent" removed from the home page, footer, About, areas page, the agency structured data, llms files, home FAQ, the Farmers explainer and the product page meta descriptions. The shared explainer is now "Farmers agency that compares other carriers: how does that work?".
- Left alone on purpose: the blog post "Independent Insurance Agents in Lee's Summit" (it calls the agency independent and shows on the Farmers page under "From the blog"; Bret needs to decide whether to rewrite or unpublish it), carrier facts that describe how other carriers sell, subcontractor FAQs, and the history in Rodney Roberts' bio.
- The build now requires Farmers in the home title, H1 and first paragraph, and fails if "Midwest", "comprehensive", "tailored", "unique needs", "exceptional", "competitive pricing" or "independent" return to the hero.
- Farmers Insurance page rebuilt: answer, at a glance, seven product cards (Missouri and Kansas names from Farmers' own pages, each linking to ours and Farmers'), how we work, when Farmers fits and when we check others, how Farmers describes saving (no percentages), Bret's profile folded, six FAQs. About 1,380 words.
- Not done here: Farmers compliance approval, the "when Farmers fits" rules of thumb need Bret's OK, the Farmers claims page was not read so there is no claims FAQ, the OG share image needs its own commit because it carries earlier logo work.
- The Thimble and Blitz iframe codes are covered in docs/quote-online-widgets.md.