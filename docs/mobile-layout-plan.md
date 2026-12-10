# Plan: shorter pages on a phone, and bringing the carrier logos back

Status: PLAN ONLY. No page has been changed by this document.
Date: 2026-12-10. Follows the approved content in `docs/content-quality-plan.md` (pilot pages: General liability and Home).

## 1. What is wrong, measured

Estimated with a simple model (360px wide phone, 18px text, closed accordions not counted). The numbers are estimates, not a browser measurement.

| Page | Screens now | Longest parts |
|---|---|---|
| General liability | about 18 | Examples 3.0, "is this for you" 2.1, covered and not covered 2.0, "at a glance" 1.4, "how we work" 1.1, quote checklist 1.0 |
| Home | about 19 | Examples 3.1, the local facts 2.4, "is this for you" 1.0, covered 1.9 |

The carrier detail (about 7 more screens) is already folded away, but that fold has no logos, which is the second problem. A visitor should be able to get the answer, see if it fits and reach a quote button inside about 8 screens, with everything else one tap away.

Logos: the carrier logo strip was replaced by text names when I moved the list to the bottom. The 38 logo files are still in `public/carriers/` (only Progressive has none, and falls back to a text tile as before). The old strip component still runs on the home page and the Life hub.

## 2. Rules I must respect

From `site/AGENTS.md`: motion was rejected as unprofessional once. Allowed: hover and press feedback, one entrance on hero extras, a scroll tied header shadow, view transitions, the FAQ glide. Not allowed: marquee, orbs, tilt, floating, word reveals, scroll triggered reveals. Everything honors reduced motion. So "animation" here means smooth open and close of sections and a slide up panel the visitor triggers, nothing that moves on its own.

## 3. The approach: show the decision first, fold the rest

A visitor wants three things: does this cover what I worry about, is it right for me, and how do I get a quote. Everything else supports those. So each page shows those first and keeps the rest one tap away. Nothing is removed. It is all still in the page for Google and AI tools.

### Mobile, default view (target about 8 screens)
1. Title, short answer, Get a quote and Call buttons (about 1.5 screens)
2. A row of 5 to 6 carrier logos with "+N more" (0.3)
3. A sticky "On this page" chip row: Overview, For you, Examples, Covered, Cost, Carriers, Questions (always visible, one line)
4. At a glance, as a compact card list (about 1)
5. Is this for you, open (about 1.5)
6. Then one-line folded rows, each with a short teaser, tap to open (about 0.2 each):
   - How it plays out: 3 examples
   - What it covers and leaves out
   - Missouri and Kansas facts
   - Choosing it, and our advice
   - What to pair it with
   - What we need to quote you
   - Carriers we compare (logos)
7. Questions: first 4 shown, "More questions" opens the rest (about 2)
8. Draft disclaimer and the Get a quote form

### Desktop
Same content and the existing sticky quote form on the right. The chip row becomes a sticky bar. The folded sections open by default on screens wide enough, so a desktop visitor is not forced to click. A visitor can still collapse any of them.

## 4. The parts, and what each one does

| Part | Behavior | Motion | Works without JavaScript |
|---|---|---|---|
| Folded sections | Native expand and collapse. The title row shows a one line teaser | Smooth height glide and a turning arrow, like the FAQ today | Yes |
| Examples | One example open at a time. Tapping another closes the first | Same glide | Yes (all can be opened) |
| On this page chips | Tap to jump to a section | Smooth scroll, off for reduced motion | Yes (plain links) |
| Carrier logos | Logo tiles. Tapping one opens a slide up panel with that carrier's note and a link to its own page, then close | A short slide up the visitor triggers | Yes: the full list with sources stays on the page |
| FAQ | First 4 shown, "More questions" folds out the rest | Existing glide | Yes |
| Sticky bar on phones | The existing call bar gains a Get a quote button | None | Yes |

One small script (about 30 lines, loaded deferred, not blocking the page) does three things only: opens the folded sections on desktop, opens the carrier panel, and fills the panel from the page. Everything else is plain HTML and CSS.

## 5. Logos: where they go

1. **Product pages:** a row of 5 or 6 logos right under the answer ("Carriers on our panel include") with "+N more" that jumps to the carrier section. The full set is a grid of logo tiles at the bottom, 3 per row on a phone, in the same style and equal height as the old strip. Tapping a tile opens its panel.
2. **Hub pages:** the carriers each line offers become a folded row per line, with that line's logos inside, plus a short strip at the top of the hub.
3. **Home page and Life hub:** unchanged, they already show the strip.
4. Progressive (no logo file) shows a text tile like before. I would ask Bret for its logo, or leave the tile.
5. The wording stays as is: "carriers on our panel that publicly offer this line." A logo does not imply a carrier will quote every customer, so the caption and the date stay next to it.

## 6. Build order

1. Folded section and chip row components, applied to General liability and Home.
2. Logo tiles and the carrier panel, applied to the same two pages.
3. FAQ and sticky bar changes.
4. Gate updates: logos need alt text, width and height, and lazy loading. The folded content still has to be in the page. The default visible length is estimated by script and held under about 9 screens.
5. You check the two pages on your phone (`npm run local`) and on desktop.
6. Roll out to all other carrier pages and the hubs.

I cannot open a browser from here, so I can build and test the HTML, the gate and the estimate, but you will be the real check on a phone. If anything feels wrong, tell me what you saw and I will fix it.

## 7. Decisions needed

| # | Question | My recommendation |
|---|---|---|
| 1 | Allow one tiny deferred script (opening folded sections on desktop, carrier panel)? | Yes. Without it the pages still work, desktop sections just start folded |
| 2 | Tapping a logo opens a slide up panel with the carrier's note? | Yes |
| 3 | Fold most sections by default on phones, keeping "at a glance" and "is this for you" open? | Yes |
| 4 | Show only the first 4 FAQs, with "More questions"? | Yes |
| 5 | Add a Get a quote button to the sticky bottom bar on phones? | Yes |
| 6 | Ask Bret for a Progressive logo? | Yes, or keep the text tile |

## Update, same day: pilot built (2026-12-10)
Built on General liability and Home, build:verify green. Default view estimated at about 8.3 phone screens (General liability) and 8.7 (Home), down from about 18 and 19.
- Logo row under the answer, "+N more" link, "On this page" chips, folded rows with teasers, one example open at a time, FAQ shows 4 then "More questions".
- Carrier section: logo tiles (3 per row on a phone); tapping one opens a slide up panel with that carrier's note and a link. The full list with sources stays inside a disclosure.
- One deferred script (opens folded rows on desktop and from chips, runs the panel). Everything works without it.
- The phone bottom bar already had Call and Get a Quote, so nothing was added there.
- Gate: logos need alt, size and lazy loading; folded sections, chips, panel and script must exist; default view capped at 10.5 phone screens (estimate).
- Still open: Progressive logo file (export a 3:2, white background `progressive.webp`, at least 300 by 200, into `site/public/carriers/`), the real phone and desktop check, and the roll out to all other pages and the hubs.