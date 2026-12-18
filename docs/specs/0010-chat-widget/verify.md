# Verify: chat widget · spec 0010 · updated 2026-12-15

_Steps derived from spec 0010 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

## UI / manual

- [ ] Visit any service page: the avatar sits bottom right; after 3 seconds the teaser bubble shows the disclosure line; dismissing with the X sticks after reload and the bubble stays gone → AC-2
- [ ] Visit /get-a-quote, any /forms/ page, and /404: no avatar appears on any of them → AC-1
- [ ] Click the avatar: the panel opens with the "BIG AI assistant" header and the input focused → AC-3
- [ ] Send a coverage question: the answer streams word by word, accumulates, and stays put when finished; the Sources links under the answer open in a new tab → AC-3, AC-4
- [ ] Ask "what will my premium be": the refusal text shows with the phone numbers, the AI disclosure first → AC-4
- [ ] Navigate to another page and back, then reload: the conversation and the session id survive within the tab → AC-5
- [ ] Keyboard only: Tab to the avatar, Enter opens, type, send, Esc closes and returns focus to the avatar; a screen reader announces the completed answer once, never each chunk → AC-6
- [ ] Turn on reduced motion: no entrance animations run and the thinking indicator is the static "Thinking…" label → AC-6
- [ ] Drop the stream mid answer (offline in dev tools): the partial answer stays with the retry note and a Try again button; sending 21 messages in a minute shows the rate limit copy with the phone → AC-8
- [x] View source on any page: no chat copy (no "BIG AI assistant" text) in the HTML, only a script tag (checked on the built dist from the deployed source: zero matches for the chat copy, one script tag) → AC-1

## Commands

- [x] `npm run build:verify` → green, and the emitted pages carry only the bootstrap chunk reference (the Preact chunks are lazy) → AC-1, AC-7
- [x] Performance ratified 2026-12-18 via public PageSpeed Insights instead of the local run (the owner overrode the method: the public throttled CDN run is the realistic one, and the local `npm run measure` numbers were environment noise on a busy machine). Desktop: 100 performance with LCP 0.3s, TBT 0ms, CLS 0.029. Mobile (Moto G Power emulation, Slow 4G): 100 performance with LCP 1.2s, TBT 0ms, CLS 0. Accessibility, Best Practices, and SEO all 100 on both, plus 3/3 Agentic Browsing → AC-7

## Acceptance-criteria coverage

- AC-1 covered by the excluded pages step, the view source step, and the build gate step · AC-2 covered by the teaser step · AC-3 covered by the panel and stream steps · AC-4 covered by the happy path and refusal steps · AC-5 covered by the navigation step · AC-6 covered by the keyboard and reduced motion steps · AC-7 covered by the measure command · AC-8 covered by the stream drop and rate limit step
