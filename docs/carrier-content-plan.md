# Carrier content plan for Bret: facts first, built for search, answer engines and AI

Status: PLAN ONLY. Nothing under `site/` has changed. Nothing changes until the client replies GREENLIGHT.
Date: 2026-12-10. Scope: Home, Auto, Umbrella, Specialty, Business Insurance, plus the two hub pages they sit under.

## 1. The idea in one paragraph

Every Kansas City agency says "we compare carriers" and "coverage tailored to your needs." Search engines and AI tools skip that kind of sentence because it could be written by anyone. What they quote is **specific, dated and attributable** text: a Missouri and Kansas rule with a source, a named carrier with what it does and does not write, a plain answer to a real question. We have that material and most competitors do not. So the plan is not "write marketing copy about carriers." It is "publish the facts nobody local has gathered, in plain words, with sources and dates, and let the marketing be that this agency knows the answer." Marketing power comes from specificity, not adjectives.

## 2. What the facts can and cannot say (the compliance line)

| Evidence | What it proves | What it does NOT prove |
|---|---|---|
| A carrier's own website names a product | The carrier offers that product to the public | That Ballentine Insurance Group places it, that it is sold in Missouri or Kansas, or that your client qualifies |
| The client's statement that every carrier on the site is appointed or a partner | A relationship exists with each carrier | Which lines are placed with which carrier |
| A state page or statute | A rule or a state product list | That the rule is current next year |

So every carrier sentence uses one pattern: **"Carriers on our panel that publicly offer [line] include X, Y, Z."** It never says "appointed with," never says "we can get you," and never implies a carrier is available to every client.

Bret confirms each page's carrier list once, in the chat, before launch (strike any name he does not place for that line). The research files record what each carrier's site shows, so his job is to remove, not to research.

## 3. Anti-slop rules (enforced by the build, not by good intentions)

Slop is text that is true of every agency, vague, padded or invented. Rules for all new text on the pages in scope:

1. **Earn the sentence.** Every paragraph must contain at least one of: a sourced fact, a Missouri or Kansas specific, a term defined in plain words, or a step the agency really takes. Otherwise cut it.
2. **Swap test.** If a competitor could paste the sentence on their site unchanged, rewrite it or cut it.
3. **Banned filler** (gate fails the build): comprehensive, tailored, seamless, robust, peace of mind, navigate, ensure, "unique needs", "whether you're", "in today's", cutting edge, world class, top rated (unless sourced and dated), leverage.
4. **Banned promises** (gate fails): guarantee, best rate, cheapest, lowest, "save up to", any price or percentage without a named source and date.
5. **Form:** no em dashes, no "not just X but Y", no three item lists used for rhythm, average sentence under 18 words, US spelling.
6. **Numbers carry a source and a date** on the same page.
7. **No page copies another page's paragraphs.** Pages share a structure, never sentences. A duplicate sentence check runs across the pages in scope.
8. **Readability:** answer blocks at or under grade 10, page average at or under grade 9, measured by script. Insurance terms (liability, deductible, uninsured motorist) cannot be avoided, so each is defined in one plain sentence near first use. I tested my own first drafts and they scored grade 11 to 14, which is why this is a measured gate.
9. **Bret's test:** he reads each page and answers one question: "Would I say this to a client?" Anything that fails is rewritten.

Existing client wording (the verbatim "Why choose us" lists on the hubs) stays as the client's words, but contains phrases the rules would ban ("competitive pricing", "customizable"). Decision for Bret: keep or qualify. Listed in section 11.

## 4. The page pattern (same skeleton, different facts)

| Block | Purpose | Rule |
|---|---|---|
| H1 | Keep the existing one H1 per page | URL and canonical unchanged |
| Answer block | The direct answer, first thing under the H1 | 40 to 60 words, answers the page's main question, ends with the qualifier |
| What it covers | Plain words, defined terms | Our own words, never copied from carriers |
| Missouri and Kansas rules | The local fact that no national site has | Only verified items; source and date shown |
| Carriers on our panel that offer this | Per product list with a one line fact each | From the facts file only; partner placed carriers labeled "through a partner" |
| How we work on this | What the agency does | Only claims already on the site or confirmed by Bret (independent comparison, Farmers appointment, annual review, claims help, two offices) |
| FAQ | 4 to 6 real questions | Short answer of 45 words or fewer first (existing gate), then detail |
| Links and one call to action | Related pages, quote button | Form links and webhooks untouched |
| Disclaimer and "Carrier facts last checked [month year]" | Compliance and freshness | Disclaimer wording is a placeholder until compliance approves |

The "last checked" line does double duty: it protects the agency because carrier facts change, and it gives AI engines a dated, attributable source.

## 5. Page by page

Drafts below are real, tested for length (word count in brackets). They are drafts for Bret to correct, not final copy.

### 5.1 Auto (`/personal-insurance/auto`)
**Main question:** What does auto insurance have to cover in Missouri and Kansas, and who offers it?
**Target searches (from the 16 Nov audit):** auto insurance Lee's Summit MO, independent insurance agent Lee's Summit MO, "Who has the cheapest auto insurance in Missouri?"

Answer block draft [49 words]:
> Missouri and Kansas both require car insurance. Kansas also requires personal injury protection. Missouri's minimums include uninsured motorist cover. We compare carriers that offer auto insurance, from standard to collector, so you can see more than one option. What you can get depends on your driving record and underwriting.

**State facts**
- Kansas: minimums of 25/50/25 plus personal injury protection are in the Kansas statute (K.S.A. 40-3107), which also says a legislative study of the limits starts in 2026. Verified from the legislature's site. Date the line, because the limits can change.
- Missouri: Farmers' Missouri page lists 25/50 bodily injury, 25 property damage and 25/50 uninsured motorist as minimums since February 2023. Missouri's own insurance site blocked my check. **Do not publish the Missouri minimum until it is confirmed on the Missouri Department of Commerce and Insurance or the Missouri statutes.** Branch's Missouri blog shows a different, older $10,000 figure, so carrier blogs are not a safe source for legal limits.

**Carrier groups (what each carrier's own site shows)**
| Group | Carriers | Fact worth stating |
|---|---|---|
| Standard personal auto | Allstate, Nationwide, Progressive, Travelers, Liberty Mutual, National General, Farmers, Chubb | Each names auto as a product. Farmers has Missouri and Kansas state pages. |
| Online first | Branch, Clearcover | Branch's Missouri page confirms Missouri; it does not issue policies in California. Clearcover shows auto only. Kansas for Branch is unconfirmed. |
| Limited states | Gainsco | Lists 18 states, including Missouri and not Kansas. Say so. |
| Drivers who have had trouble getting cover | Bristol West (Farmers Insurance Group) | Describes help for poor credit, no prior insurance or a DUI, "may be able to help." Not a promise of approval. |
| Collector and classic | Hagerty, J.C. Taylor, Foremost, Farmers | J.C. Taylor publishes agreed value cover with eligibility rules: hobby use, locked garage, a separate everyday vehicle. Useful because it answers "can my classic car go on my normal policy?" |
| To verify | The Hartford | Its personal auto is branded for AARP members. Membership may be required. |

**FAQ questions:** What are the car insurance minimums in Missouri? In Kansas? I live in Missouri and work in Kansas. Which rules apply? Can a classic car go on my normal auto policy? What if I have a DUI or no prior insurance? Can I bundle home and auto, and is it cheaper? (The last answer stays qualified: "may be, which is why we quote it both ways.")
**Marketing angle:** one conversation covers the standard, the hard-to-place and the collector car. No single carrier website can say that.
**Title (50):** `Auto Insurance in Lee's Summit & Kansas City | BIG`
**Description (150):** `Compare auto insurance from carriers that offer it in Missouri and Kansas. Independent, Farmers-appointed agency in Lee's Summit. Call (816) 868-1787.`

### 5.2 Home (`/personal-insurance/home`)
**Main question:** What does home insurance cover in the Kansas City area, and what catches people out?
Answer block draft [57 words]:
> Home insurance pays to fix or rebuild your house after a covered loss, like a fire or storm. It also helps replace your belongings. In Kansas City, check your wind and hail deductible. It is often a percentage of your home's insured value, not a flat amount. We compare carriers that offer home cover, subject to underwriting.

**Local facts to use:** the percentage wind and hail deductible with a worked example (already in our published blog, so reuse and link, do not rewrite); flood is excluded and needs its own policy (link to Flood); the existing replacement cost review callout and form link stay exactly as they are.
**Carrier groups:** standard (Allstate, Nationwide, Progressive, Travelers, Liberty Mutual, National General, Farmers, Branch); mobile and manufactured homes (Farmers, Foremost); rental and dwelling fire (Homeowners of America, Steadily, American Modern, Aegis); specialty and surplus (Aegis "Specialty" brand lists homeowners, dwelling fire and residential DIC; Homeowners of America sells through independent agents and says options vary by state). Wind and hail specialist cover goes through the Sola partner page. Steadily has Kansas and Missouri state pages.
**To verify:** Berkshire Hathaway Specialty and The Hartford for home (my research marked home "Yes" for BHSI from a menu; I do not trust it enough to publish).
**FAQ questions:** Why is my hail deductible a percentage? How much dwelling cover do I need? Does home insurance cover flooding? Will a claim raise my premium? Can a roof stop me getting cover?
**Title (50):** `Home Insurance in Lee's Summit & Kansas City | BIG`
**Description (143):** `Homeowners insurance for Kansas City metro homes, including wind and hail deductibles. Compare carriers with a local, Farmers-appointed agency.`

### 5.3 Umbrella (`/personal-insurance/umbrella`)
Answer block draft [49 words]:
> Umbrella insurance adds liability cover on top of your home and auto policies. It pays when a claim is larger than those limits. It is optional, and carriers usually want auto and home or renters policies underneath it first. We quote it alongside your other policies, subject to underwriting.

**Facts:** Farmers' own pages say you need auto and home (or renters) cover first, and that Farmers may write the umbrella if only the auto is with Farmers, provided another carrier supplies the underlying policy and certain criteria are met. Farmers' examples show a claim above a $300,000 policy limit and the umbrella paying the rest. **Do not publish a required underlying limit number**; no carrier page gave one we can cite. Say "ask us" and show how we check it.
**Carriers that name a personal umbrella:** Allstate, Nationwide, Travelers, Liberty Mutual, Chubb, Progressive, National General, Branch, Farmers, Hagerty.
**Replace:** "far less than people expect" and "best value" with qualified text. The cost sentence in our umbrella blog post ("a few hundred dollars a year") has no source or date and is outside these five pages; reported, not edited.
**FAQ questions:** Do I need umbrella insurance in Missouri? How much cover is common? Does it cover my own car or house? Does it cover my business? What do I need underneath it?
**Title (45):** `Umbrella Insurance in Missouri & Kansas | BIG`
**Description (138):** `Extra liability cover above your home and auto limits. See who needs it, what carriers expect underneath, and get a quote in Lee's Summit.`

### 5.4 Specialty
The client chose "both": the personal specialty pages and the `/specialty` group.

**Personal specialty (motorcycle, RV and boat; flood; valuable articles)**
- Flood answer block draft [51 words]:
> A standard home policy does not cover flood damage. Flood cover comes from the federal National Flood Insurance Program or from private flood insurers, and the limits and waiting periods differ. We compare both. NFIP cover depends on Congress keeping the program authorized, so we confirm its status when we quote.

- Flood facts: Farmers says NFIP flood is available in all 50 states. Neptune Flood sells residential, commercial, condo association and excess flood; its condo association and excess products are stated available in all 50 states and D.C. AON Edge's private flood is unavailable in Alaska, D.C., Hawaii and Kentucky and requires an agent appointment. Homeowners of America sells flood through Wright Flood under the federal program. **Time sensitive:** a trade press headline dated 7 December 2026 says the NFIP could lapse again. I could not confirm it on FEMA's site. The flood page must not state NFIP availability as permanent; verify before launch.
- Valuable articles: Chubb (jewelry, art, wine, collections) and Allstate (jewelry, collectibles) name it; Branch offers valuables as an add-on; Homeowners of America sells a higher theft limit for jewelry and watches, which is an endorsement, not scheduled cover. The existing "no deductible" and "worldwide" claims have no source in what we collected: remove or qualify.
- Motorcycle, RV and boat: Allstate, Nationwide, Progressive, Travelers, Liberty Mutual, Foremost (boat, motorcycle, motor home), Hagerty (boats), Farmers (motorcycle). RV and boat coverage varies; state only what each carrier's menu names.

**The `/specialty` group** (surety, travel, pet, device protection, Sola wind and hail, Premium Lock, Farmers)
- These are partner placed; their disclosures and referral buttons stay. Each page says who places and underwrites the cover, using the partner's own words.
- Surety: Propeller is a platform; CNA Surety's public site states surety bonds in all 50 states and offers errors and omissions only for notaries, loan signing agents and tax preparers. The site's current E&O page implies far more than that. Correct the spelling to **CNA Surety**.
- Per the client's decision, device protection prices, the Pets Best "up to 90%" line and Premium Lock "all 50 states" stay, with a qualifier and the provider named as the source. Nothing is removed.
- Farmers page: Farmers' Missouri and Kansas state pages feature auto, home and renters. The page should state the products Bret's Farmers agent page lists, and the existing "Farmers and independent" explanation, without implying Farmers or its sister brands (Foremost, Bristol West) are the only options.

### 5.5 Business Insurance hub (`/business-insurance`) and Personal hub (`/personal-insurance`)
Business answer block draft [49 words]:
> Most businesses start with general liability. They add property, workers' compensation and vehicle cover as they grow. Missouri and Kansas have their own workers' compensation rules. Some carriers only write certain industries, so we compare carriers by the type of business you run. All cover is subject to underwriting.

**The strongest idea on the whole site, and the thing competitors do:** niche beats general. The 16 Nov audit found Nominal was named first for business in ChatGPT because it said exactly who it serves. So the hub gains an "Industries and who writes them" section. Only fits the carriers' own sites support:

| Business type | Carriers whose own sites name it | Honest limit |
|---|---|---|
| Churches, nonprofits, schools, youth programs | GuideOne | Not for general business; the site lists a hub-wide strip that implies otherwise |
| Contractors and trades | btis (general liability, commercial auto, workers' comp, builders risk, inland marine), THREE (contractors and landscaping), Farmers (business by industry) | Link to the existing contractor questionnaire, unchanged |
| Restaurants and bars | THREE, plus the existing restaurant questionnaire | |
| Small offices and consultants | Hiscox (general liability, E&O, BOP, cyber; workers' comp through The Hartford; commercial auto through GEICO; umbrella, EPLI, property and inland marine through Tivly), NEXT, THREE, AmTrust | Hiscox covers 49 states and D.C., not Alaska; coverage "not available in all states or classes" |
| Farms, trucking, dealers | Aegis brands (a program administrator, not a carrier) | Brand pages not fully read |
| Larger or harder to place | Chubb, Travelers, Liberty Mutual, CNA, The Hartford, AIG, AXA XL, Berkshire Hathaway Specialty, Blitz | Several pages were menu only |
| Surety bonds | Propeller and CNA Surety, Travelers, AmTrust | Through a partner |

Specific carrier facts worth stating: THREE sells one bundled business policy and lists every state; AIG's general liability and E&O links go to Berxi, so say "through a partner"; Propeller's general liability is a Thimble referral.
**Remove:** "Appointment with every carrier shown" (hub template line 143) and the single hub-wide carrier strip. Replace with the per-line and per-industry lists above.
**Title (48):** `Business Insurance in Kansas City, MO & KS | BIG`
**Description (153):** `Liability, property, workers' comp and more for Kansas City metro businesses, compared across carriers by an independent agency. Subject to underwriting.`

The Personal hub gets the same treatment and links down to each child page.

## 6. Search, answer-engine and AI mechanics

**SEO.** One H1 per page (existing), a title under 60 characters with the town and service, a description under 160 that says something specific, internal links hub to child to related blog post, the indexed URLs byte for byte unchanged. No keyword stuffing: the page names the service and the town where a person would.

**AEO (answer engines, featured snippets, "People also ask").** The answer block is the snippet. FAQ headings use the real questions from the 16 Nov audit's "People also ask" list and from our own client questions. Short answers stay at 45 words or fewer (existing gate). One honest note: Google now shows FAQ rich results mainly for government and health sites, so FAQ markup helps Bing and AI tools, not Google result dropdowns. We keep it, and we do not promise a snippet.

**GEO (being quoted by AI tools).** What AI tools lift is specific, dated and attributable text. So each page carries: named facts with a source line, "Carrier facts last checked [month year]", a plain table (carrier, what it offers, state note) that machines read well, and outbound links to the carriers' own pages as corroboration. The entity stays consistent: the full name Ballentine Insurance Group, the Farmers appointment explained once in plain words, both offices, with the name, address and phone from `site.js` only. The llms.txt and llms-full.txt files gain a carrier-by-line summary using the same cautious wording. Off-site corroboration (Google reviews, directories) is the biggest remaining lever and is outside the site; see `docs/nap-checklist.md`.

**Schema.**
- Keep Service, FAQPage and BreadcrumbList per page.
- Add `dateModified` and `lastReviewed` on the page's WebPage node so the freshness is machine readable.
- Name carriers using `mentions` (Organization with name and url). `mentions` says "this page discusses X" and makes no relationship claim, which fits our compliance line. Do **not** use `Offer`, `itemOffered` or `Product` for carrier lines: they would assert we sell it, and Google's product rich results do not apply to insurance.
- **Problem found:** the site's existing agency graph (Schema.astro) and the build gate (verify-seo.mjs) use a type called `InsuranceProduct`. **schema.org has no such type** (its page returns 404). It will not break the site, but it is invalid vocabulary and will show in a validator. Options: describe them as `Service` with a `serviceType`, or as `FinancialProduct`. This came from Bret's AISO directive, so it needs his sign-off and a gate update.
- Validate every page in an external validator before the pull request.

## 7. Corrections to claims already on these pages

| Where | Problem | Fix |
|---|---|---|
| Hub template | "Appointment with every carrier shown" | Remove |
| Both hubs | One carrier list per hub implies every carrier writes every line. Hagerty and J.C. Taylor appear on the personal hub though they insure collector cars; GuideOne appears on the business hub though it serves religious organizations, nonprofits and schools | Per product and per industry lists |
| Carrier data | Safeco: Liberty Mutual retired the brand in the agent channel on 25 April 2026, per Insurance Journal (trade press; Bret to confirm) | Treat Safeco as Liberty Mutual |
| Carrier data | "CANA Surety" | CNA Surety |
| Auto FAQ | Missouri requirement incomplete | Replace once confirmed |
| Umbrella FAQ | "far less than people expect", "best value" | Qualified wording |
| Valuables | "no deductible", "worldwide" | Remove or source |
| All touched pages | British spellings (defence, jewellery, licence, programme) | US spelling |
| Business pages | "usually the same day, often within the hour" for certificates | Qualify |
| Blog (outside scope) | Umbrella post gives "a few hundred dollars a year" with no source | Report only |

## 8. The monthly post idea, adjusted

Bret's idea of a monthly carrier post is good. The risk is a carrier brochure post that reads like an advertisement and could need carrier or Farmers approval. So: **monthly, question led, using carrier facts as the evidence**, and at most one carrier spotlight a quarter with confirmed approval. First six, each answerable from facts we already hold:
1. Missouri vs Kansas auto minimums and what changes if you commute across the line (Kansas statute verified).
2. Can a classic car go on a normal auto policy? (Hagerty and J.C. Taylor eligibility facts.)
3. Does home insurance cover flood, and what happens if the NFIP lapses? (needs the FEMA check.)
4. What does a church or nonprofit need? (GuideOne facts.)
5. Workers' comp for a Kansas City business that has employees in both states (Travelers' Kansas pages plus the Missouri rules once verified).
6. Landlord policy vs homeowners policy (Homeowners of America, Steadily, Farmers landlord page).
Each post carries a "carrier facts last checked" line and links to the page it supports.

## 9. Build gates added to `build:verify`

Banned filler and banned promise phrases (touched pages only); every carrier named exists in the facts file and appears only on lines it supports; every page carries the disclaimer and a "last checked" date; answer block 40 to 60 words; reading grade thresholds; no duplicate paragraphs across pages; JSON-LD parses and contains no unknown `@type`; one H1; meta lengths; frozen items unchanged (forms, webhook, indexed URLs, canonicals).

## 10. What this plan will not do or promise

- It cannot promise rankings or AI citations. Off-site factors (reviews, listings) decide much of local ranking and are outside the pages.
- It does not prove a carrier is available in a particular state unless the carrier's page says so.
- It does not publish rates, savings, commissions or any agent-only underwriting material.
- Roughly half of the carrier evidence is a product menu, not a product page. That is enough to say "offers X," not to describe coverage terms.

## 11. Decisions and open items

| # | Item | Owner |
|---|---|---|
| 1 | Approve the wording "Carriers on our panel that publicly offer X include..." and confirm each page's list (strike any name not placed for that line) | Bret |
| 2 | Missouri auto minimum, including uninsured motorist, from the state's own source | Compliance or Bret (Missouri's site blocks my tools) |
| 3 | Is the NFIP currently authorized? Wording for the flood page if it lapses | Bret, with FEMA's site |
| 4 | Fix the invalid `InsuranceProduct` type and update the gate | Bret, since it came from his directive |
| 5 | Keep or qualify the client's own "competitive pricing" and "customizable" lines | Bret |
| 6 | Three true, specific things the agency does for clients (for "How we work"), and optionally one real anonymized client situation | Bret |
| 7 | Disclaimer wording; the placeholder in section 4 ships marked until approved | Compliance |
| 8 | Hartford AARP eligibility; BHSI home; Kansas for Branch; Hiscox by-state page; Aegis brand pages | Bret or a further crawl |
| 9 | Optional next PR: one `/carriers` page that lists each carrier and what it offers, with dates (the page ChatGPT's "ask which carriers you can quote" doubt points to) | Bret |
| 10 | Safeco retirement confirmed | Bret |

## 12. Decisions recorded (client, 2026-12-10)

| # | Decision | How it is applied |
|---|---|---|
| 1 | Confirmed: "Carriers on our panel that publicly offer X include..." | Used on every carrier list. Bret still strikes any name not placed for that line before launch. |
| 2 | "How we work" is a general procedure: get the client's details, quote carriers, send the best quote. No specifics needed. | Applied with one change. "The best quote from all carriers" breaks two hard rules (no claim of representing every carrier, no unqualified "best"). Page wording: **"We collect your details, request quotes from carriers on our panel that fit your situation, and send you the options we recommend."** Same procedure, claims we can defend. |
| 3 | Yes to confirming the Missouri auto minimum and the NFIP status | Still open. I could not reach any Missouri state page or FEMA's reauthorization text from here. Until one of you pastes it, the auto page states the Kansas rule (verified from the statute) and shows the Missouri minimum only as "confirm with the Missouri Department of Commerce and Insurance or Department of Revenue," and the flood page says NFIP cover "depends on the program being authorized." |
| 4 | Follow my best recommendation on the invalid `InsuranceProduct` type | Replace the four nodes with `Service` nodes (valid type, `serviceType` "Homeowners insurance", "Automobile insurance", "Life insurance", "Commercial business insurance") placed under the agency's `makesOffer` as `Offer` with `itemOffered`. Keeps Bret's four products and his "agency offers these" intent, passes validators, and AI tools read `Service` and `serviceType` well. The build gate changes to match. |
| 5 | Not answered. Default applied unless Bret objects | Hub "Why choose us" lists stay in the client's words except two lines that make unqualified comparisons. "Competitive pricing with strong coverage options" becomes "Quotes compared across carriers, so you can weigh price and coverage." "Personalized coverage recommendations that can be customized" stays. Every changed client line is listed in the final report. |

## 13. Execution status (2026-12-10, on branch content/carrier-directory-update, nothing committed)

Built, with `npm run build:verify` green:
- Facts file `site/src/config/carrier-facts.js`: 87 sourced facts, 27 carriers, 6 product lines and 8 industry groups. Every source address was checked against the crawl, a menu link or the client's pasted pages. Exceptions: AON Edge flood (read live on 2026-12-08), and two Hiscox rows that use its home page because the pasted text had no addresses.
- Pages with carrier content: Auto, Home, Umbrella, Flood, Valuable articles, Motorcycle RV and boat, the Personal hub and the Business hub (industries).
- Gate `site/scripts/verify-carrier-content.mjs` in `npm run verify`.
- `llms-full.txt` gains a carrier by line section from the same facts file.
- Wording decisions applied: the Farmers sentence is now a shared line with no appointment count (AGENCY_POSITION); Missouri minimums are not printed; the disclaimer stays a marked draft; two "competitive pricing" lines on the hubs reworded.

Not done yet, in suggested order:
1. Business line pages (general liability, BOP, property, commercial auto, workers' comp, professional, cyber, umbrella, inland marine, builders risk) and the Business hub per line list. The facts exist only at menu level for several carriers, so each page needs a short read of the carrier pages first.
2. Specialty group (/specialty/*) and Renters, Condo, Landlord.
3. Home page (/), Farmers page, About: the "50+ carriers" claim against 39 listed, and the "appointed" wording.
4. Sitewide carrier data: Safeco is retired in the agent channel, "CANA Surety" should read "CNA Surety", NEXT now brands itself ERGO NEXT.
5. Schema: replace the four invalid `InsuranceProduct` nodes and update the gate.
6. UI and UX pass on a real phone and desktop, then Lighthouse.
### Update, same day (business lines)
- Business line pages built with carrier content: general liability, BOP, commercial property, commercial auto, workers' compensation, professional liability and E&O, cyber, EPLI and D&O, commercial umbrella, inland marine, builders risk. The Business hub now lists carriers per line and by industry. Facts are now 191 across 36 carriers, each with a source address traced to the crawl, a menu link, the client's pastes or the earlier research files.
- Evidence level to remember: carriers that were crawled have real product pages. These carriers rest on a product menu or index only, which is enough to say "lists this line" and not to describe terms: CNA, AmTrust, AXA, THREE, btis, Blitz, AIG (except builders risk and D&O), Chubb (cyber), Nationwide (professional, cyber), Berkshire Hathaway Specialty (through Berxi).
- Bug fixed in the template: the plain words "What X covers" heading was not showing on any carrier page.
- Hiscox: General liability and E&O addresses supplied by the client are used. Its BOP, cyber, workers' compensation (through The Hartford), commercial auto (through GEICO) and umbrella, property and inland marine (through Tivly) rows are not added yet, because the pasted text had no page addresses.
- Still open: Specialty group, Renters, Condo, Landlord, Home page, Farmers page, About, sitewide carrier data, the invalid schema type, UI and UX.
### Update, 2026-12-10 (late): renters, condo, landlord and the six Specialty partner pages
- Renters, Condo and Landlord: 36 sourced facts added (223 facts, 37 carriers, Steadily new), pages in the buyer's guide format, old FAQs with unsourced claims reworded.
- Specialty partner pages (surety bonds, device protection, pet, Sola wind and hail, Premium Lock, travel): rewritten in the guide format with a "Who provides this" section (partner, underwriter where the partner states it, our role, sources). The partner button is now in the header. The gate (`verify-carrier-content.mjs`) checks these pages: wording rules, provider section with an external source and "What we do", button before the answer, layout, default view length.
- Corrections found while reading the partners' own sites:
  - Sola is a standalone cash payout policy (limit chosen by the buyer, qualifying storm test using National Weather Service data), not a market for properties other carriers decline. The old page described it wrongly.
  - Farmers' device protection page lists household appliances as NOT covered. The old highlight said "all home appliances". It now says "eligible home devices". The $18 and $35 prices are kept as the client directed and are attributed to Likewize. Likewize's page could not be read, so Bret must confirm them.
  - "Highly rated surety companies" had no source and is removed. Propeller says its carriers are A-rated, and the page attributes it.
- Could not read: Eventual Climate (JavaScript site) and TravelInsurance.com (blocked). Premium Lock terms rest on the client's own announcement and are attributed to Eventual. The "average American pays more for car than home" line is not repeated on the page. The blog post still contains it and should be checked.
- Still open: Farmers Insurance page, Home page, About, the shared `FARMERS_INDEPENDENT` text, Safeco, phone check of the Specialty pages, Lighthouse, PR.