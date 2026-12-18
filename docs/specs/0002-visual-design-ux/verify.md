# Verify: visual design & UX · spec 0002 · updated 2026-10-15
_Steps derived from spec 0002 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

## Commands
- [ ] `npm run build:verify` → green, including the artwork files check and the home adjacent-section rhythm check → AC-1, AC-5, AC-6
- [x] Performance ratified 2026-12-18 via public PageSpeed Insights (the owner overrode the local `npm run measure` method: the public throttled run is the realistic one). Mobile emulation, Slow 4G: LCP 1.2s, CLS 0, TBT 0ms. Desktop: LCP 0.3s, CLS 0.029, TBT 0ms. Performance, Accessibility, Best Practices, and SEO all 100 on both, plus 3/3 Agentic Browsing. The four core pages keep LCP well under 2.0s and CLS under 0.05 → AC-5
- [ ] Open `site/reports/screenshots/index.html` → the hero reads as a real hero at 360, 768, and 1440, no card monotony, clear hierarchy → AC-5 (your ratification)
- [ ] `dist/images/art/hero-art.webp` and `band-art.webp` exist → AC-1, AC-2

## UI / manual
- [ ] On a phone or a narrow window: scroll past the first screenful → the Call and Get a Quote bar reveals; the bar is absent or harmless on desktop → AC-4
- [ ] Visit a short page (404, privacy) on a phone → the bar is visible without scrolling → AC-4
- [ ] Disable JavaScript and reload → the bar stays visible → AC-4
- [ ] Open the mobile menu → Call and Get a Quote sit at the top, the three hubs and specialty are collapsed accordions, and each expands with its services → AC-3
- [ ] Home at 360 by 640 and 1440 by 900 → the headline, line, and action are visible without scrolling → AC-1
- [ ] Hub pages show the band header; a service page shows the breadcrumb, title, gold rule, and the quote action → AC-2
- [ ] Reviews, about, contact, and 404 read restyled; legal pages stay plain; every indexed URL and canonical is unchanged → AC-6

## Acceptance-criteria coverage
- AC-1 covered by the first Commands step and the fold check · AC-2 by the hub and service check · AC-3 by the menu check · AC-4 by the three bar checks · AC-5 by the measure run, the sheet ratification, and the rhythm check · AC-6 by the page checks
