# 0010. Chat widget: the floating assistant on the site

**Date**: 2026-12-15
**Status**: Accepted

## Summary

The floating chat widget every visitor sees on insure-big.com: a small branded avatar bottom right, a one time teaser bubble that says the AI disclosure, and a panel that streams the answer word by word from the same origin bridge (spec 0009) with clickable links to the source pages. A tiny bootstrap script mounts the avatar and teaser, and the panel (built with Preact, a 4 KB component library) loads only when the visitor first opens it, so page speed stays at 99 and nothing chat related ever enters the crawlable HTML.

## Requirements

**User stories**:
- As a visitor, I want a small assistant available on any content page, so I can ask about coverage in plain words and see the answer stream in with links to the real pages.
- As the agency, I want the widget to never appear in the indexed HTML and never slow the page, so the site keeps its ranking and its speed.

**Acceptance criteria** (the contract, each criterion is IDed and independently checkable):
- **AC-1**: The launcher (a branded avatar) renders bottom right on every public page except `/get-a-quote`, the `/forms/` pages, and the 404. The widget adds only a script tag to the prerendered HTML: no chat copy, teaser text, or panel markup appears in the static output, so nothing can create indexable duplicate content.
- **AC-2**: Three seconds after page load, a teaser bubble appears once per browser with the disclosure line "Hi, I am BIG AI assistant, I'm here to answer your question." After it is dismissed it never appears again, and clicking the bubble or the avatar opens the panel.
- **AC-3**: A sent message streams word by word over `POST /api/chat` using the spec 0009 event contract (`thinking`, `item`, `meta`, `end`). The text accumulates and stays (nothing is removed when the answer finishes), and a 500 character cap mirrors the server cap with a live counter.
- **AC-4**: The `meta` event's citations render under the answer as clickable links (the page title, opening a new tab). A refusal renders the brain's fixed message with the office phone numbers, and the returned session id is stored and reused.
- **AC-5**: The conversation survives navigation and reloads within the tab (session id and transcript in sessionStorage). The panel header reads "BIG AI assistant", and the brain's answers keep their AI disclosure line.
- **AC-6**: Keyboard and screen reader work: the launcher and panel are focusable with clear labels, answers announce through a polite live region, Esc closes the panel and returns focus to the launcher, and reduced motion turns the entrance animations off.
- **AC-7**: Lighthouse holds 99/100 with the widget present: the initial script is a tiny bootstrap and the Preact panel bundle loads only on first open.
- **AC-8**: Failures are graceful: a dropped stream keeps the partial answer with a quiet retry note, a rate limit or an outage shows a friendly message with the office phone line, and no error exposes anything about the backend.

## Decision

**Chosen option**: Option 2: a tiny framework free bootstrap that mounts the avatar and teaser, plus a Preact panel that loads lazily on first open.

Build the widget as a small external bootstrap module emitted and hashed by the Astro build, referenced by the base layout. It mounts the branded avatar and the teaser and skips the excluded pages, then lazy loads the Preact panel on first open. The Preact bundle is never referenced by any `client:*` island directive: the bootstrap imports it dynamically and renders it by hand into a runtime created mount node, so the bundle can never ship with a page. The widget follows the site's theme, with full, optimized motion (the client overrode the site's motion restraint for this feature), while still honoring the reduced motion preference.

**Implementation skills**: `astro` (`terminalskills/skills`, `site/.agents/skills/astro/`) · `tailwind-css` (`cosmicstack-labs/mercury-agent-skills`, `site/.agents/skills/tailwind-css/`) · `web-design-guidelines` (`vercel-labs/agent-skills`, `site/.agents/skills/web-design-guidelines/`)

## Rationale

Reasoning and options: see [rationale.md](rationale.md).

## Feature design

**Data model sketch** (browser storage only, no server data, no cookies):
- `localStorage`:
  - `big-chat-teaser-dismissed`: boolean, the one time teaser flag, per browser. If localStorage is unavailable (private browsing), the flag degrades to a memory variable for the page, and the teaser may reappear on later pages; accepted.
- `sessionStorage`:
  - `big-chat-session`: string, the brain's session id.
  - `big-chat-messages`: JSON array of `{ role: 'user' | 'assistant', text: string, citations: [{ title, url }], refused: boolean, state: 'done' | 'failed' }`, the transcript for the tab. Capped at the last 50 messages; when the quota is hit, the oldest messages drop first.
- In memory only (never stored): the streaming buffer, the thinking flag, the panel open or closed state, the teaser timer, the AbortController for the in-flight request.
- Mid stream navigation: each `item` also persists the partial answer into sessionStorage (throttled to at most once per 500 ms), so a navigation restores the partial message marked `failed` with the retry note. An unsent draft in the input is lost on navigation; accepted.

**State transitions**:
- Panel: `closed` → `opening` → `open` → `closing` → `closed` (Esc and the close button both run `closing`).
- A message stream: `idle` → `thinking` → `streaming` → `done`, with failure branches from `thinking` or `streaming` to `failed` (partial kept). Closing the panel while streaming aborts the request via AbortController and marks the in-flight message `failed` with the retry note.

**API surface** (consumes the existing bridge, no new endpoints):
| Endpoint | Method | Key inputs | Key outputs | Auth | Key errors |
|---|---|---|---|---|---|
| /api/chat | POST | message: string (required, at most 500), sessionId: string (optional) | an SSE stream: `thinking`, `item` per token chunk, `meta` (citations, intent, refused, sessionId), `end` | public, same origin, rate limited (spec 0009) | 400 over cap, 429 rate limited, 502 upstream down |

**Stream consumption**: the widget uses `fetch` with a JSON POST body and reads `response.body` as a stream (EventSource cannot POST). It splits `data:` lines on blank line boundaries and JSON parses each payload, then dispatches by the event `type`. An `end` event that arrives without a preceding `meta` renders the accumulated text as a failed partial with the note "The connection dropped before the sources loaded", never as a finished answer.

**Value sourcing** (every value each action produces, computes, or displays names its source):
| Action | Value produced / displayed | Source |
|---|---|---|
| Mount launcher | the avatar, its position, which pages to skip | the brand asset `public/images/big-logo.webp` inside the round button; bottom right; the excluded list: a case insensitive pathname check without trailing slash for `/get-a-quote` and any path starting `/forms/`, plus a layout flag the 404 page sets (the pathname cannot see a 404) |
| Teaser | the teaser copy, the 3 second delay, the once per browser rule, the dismiss affordance | the copy decided here (client wording); the delay constant decided here; the flag `big-chat-teaser-dismissed` in localStorage (memory fallback); a close X on the bubble dismisses without opening, clicking the bubble body opens the panel, and the timer is cancelled if the panel opens first |
| Open panel | the header text | the constant "BIG AI assistant", decided here |
| Send | the POST body | the trimmed user input, capped at 500 UTF-16 code units via `message.length` (the unit and the cap from spec 0009 AC-3); the session id from sessionStorage `big-chat-session` |
| Counter and placeholder | the "N/500" counter, the input placeholder | the counter derived from the input length; the placeholder "Ask about coverage, office hours, or anything on the site.", decided here |
| Thinking | the thinking indicator | three small pulsing dots; on reduced motion a static "Thinking…" text label |
| Stream | the answer text | the accumulated `item` events from the spec 0009 stream, appended in order, never replaced |
| Citations | link titles and urls under the answer | the `meta` event citations mapped from the brain's `source_url` and `page_title` (spec 0008) into `{ title, url }`; a relative url resolves against `https://insure-big.com`; rendered as links opening a new tab |
| Refusal | the refusal text and the phone numbers | the streamed refusal `item` and `meta` with `refused: true` (the wording and the phones are the brain's, spec 0008); the widget never appends phones to a refusal |
| Session | the session id to store and reuse | the `meta` event sessionId (spec 0009 value sourcing); a resend reuses the stored id when one exists and sends none otherwise |
| Error line | the rate limit, outage, and drop copy, the phone | the copy decided here; the phone from `src/config/site.js` `CONTACT.phone` |
| Retry | the retry affordance | a "Try again" button on a failed message resends the same text (counts against the rate limit); never an automatic resend |
| Accessibility | aria labels and the live region | the launcher button aria-label "Open the BIG AI assistant"; the panel `role="dialog"` with aria-label "BIG AI assistant chat" (non modal, no focus trap); the close button "Close chat"; the polite live region announces only the completed answer, never each chunk; opening focuses the input; Esc returns focus to the launcher |
| Failure mapping | which copy each failure shows | the HTTP status before the stream (400 shows the cap message, 429 the rate limit copy, 502 the outage copy), a network throw before any item shows the outage copy, and a clean `end` without `meta` shows the drop note |

**Key invariants**:
- Nothing chat related appears in the prerendered HTML: only a script tag is injected by the layout, and every piece of chat markup and copy is created at runtime in the browser.
- The Preact bundle is only ever reached through a dynamic import from the bootstrap; no `client:*` directive exists anywhere.
- Bundle budgets: the bootstrap is at most 2 KB gzipped and the panel bundle at most 15 KB gzipped.
- Answer text is always inserted as text content, never as HTML, so streamed output can never inject markup.
- The 500 character cap mirrors the server cap from spec 0009, counted in UTF-16 code units after trimming, and the client never sends more.
- One request in flight at a time: the send control is disabled while streaming.
- The teaser appears at most once per browser, and its bubble is fixed position with transform and opacity animation only, so it contributes no layout shift.
- Under `prefers-reduced-motion`, no CSS transition or animation runs for the widget; the streaming appends and the static thinking label stay.

**Security model**:
- Public, no login. The widget only calls the same origin `/api/chat`, where spec 0009 enforces the Origin check and the rate limit.
- All streamed text renders as text content (never innerHTML), so brain output cannot inject scripts.
- No visitor data goes anywhere except the chat POST. Nothing is stored beyond the tab transcript and the teaser flag, and no cookies are set.
- The widget ships inside the site's own bundle, so the strict content security policy (`script-src 'self'`) holds with no change.

**Configuration required**:
None. The endpoint and its secrets already exist from spec 0009; the widget needs no new environment variables or credentials.

**Critical test scenarios** (each maps to an acceptance criterion):
- Happy path: ask a coverage question on a service page, the answer streams in with citations, verifies **AC-3**, **AC-4**.
- Refusal: ask for a premium, the refusal text with the phone numbers shows, verifies **AC-4**.
- Excluded pages: `/get-a-quote`, the `/forms/` pages, and the 404 carry no launcher, verifies **AC-1**.
- Teaser once: dismiss the bubble with the X, reload, it stays gone; opening the panel first cancels the timer, verifies **AC-2**.
- Navigation: move between pages mid stream and reload, the partial restores as failed with the retry note and the session id is kept, verifies **AC-5**, **AC-8**.
- Failure: drop the stream mid answer and the partial stays with the retry note; hit the rate limit and the friendly line with the phone shows; `end` without `meta` shows the drop note, verifies **AC-8**.
- Accessibility: keyboard only opens, types, reads the completed answer, and closes with focus returned; reduced motion removes the animations, verifies **AC-6**.
- Performance: Lighthouse scores 99/100 with the widget present, and the page never ships the panel bundle until first open, verifies **AC-7**.

## Build plan

1. [x] Add the Preact integration (`@astrojs/preact` plus `preact`) and the tiny bootstrap module emitted by the Astro build and referenced from the base layout. The bootstrap runs the excluded page check (pathname blocklist plus the 404 layout flag), mounts the branded avatar bottom right with its aria label, and dynamically imports and hand renders the panel module on first open (no `client:*` directive), satisfies **AC-1**, **AC-7**.
2. [x] Build the Preact panel: the "BIG AI assistant" header, the message list, the input with the 500 character cap (trimmed, UTF-16 units), the live counter, the placeholder, the send control, and the thinking indicator with its reduced motion form, satisfies **AC-3**.
3. [x] Wire the stream with fetch and ReadableStream parsing: POST `/api/chat`, dispatch the event contract (`thinking`, `item`, `meta`, `end`), accumulate the text, map citations from `source_url` and `page_title`, render them as links, handle `end` without `meta`, and store and reuse the session id, satisfies **AC-3**, **AC-4**, **AC-8**.
4. [x] Persist the transcript and session id in sessionStorage (50 message cap, oldest dropped, throttled partial saves) and restore them on navigation and reload, satisfies **AC-5**.
5. [x] Add the teaser bubble (3 seconds, the disclosure line, the close X, the once per browser flag, click opens the panel, timer cancelled by an open panel, fixed position with no layout shift), satisfies **AC-2**.
6. [x] Add the failure states and copy: keep the partial answer with the retry note and the "Try again" button, the 429 and outage copy with the phone line, and abort the in-flight request when the panel closes, satisfies **AC-8**.
7. [x] Run the accessibility pass: the exact aria labels, the dialog role, focus into the input on open, the polite live region announcing only completed answers, Esc returning focus, and reduced motion support, satisfies **AC-6**.
8. [x] Run the build gate (`npm run build:verify`) and the measurement to prove the 99/100 score with the widget present and the bundle budgets met, satisfies **AC-7**. The gate passed locally (2026-12-15); the performance was ratified by public PageSpeed Insights on 2026-12-18 (100/100/100/100 on desktop and on mobile emulation, 3/3 Agentic Browsing) after the owner overrode the local measurement method.

## Consequences

**Positive**:
- The visitor gets a fast, grounded chat on the site's own address, with sources they can click, and the page stays fast because the panel loads only on first open.
- Nothing new enters the indexed HTML, so the site's ranking surface is untouched.
- The panel reuses the already built brain and bridge; the widget is a pure consumer of spec 0009.

**Negative / tradeoffs**:
- Preact is the site's first client framework, so the static site gains one small dependency and a split bundle discipline (the tiny bootstrap plus the lazy panel), and the build must keep the island trap rule (no `client:*` directives) or the performance gate silently regresses.
- The widget's motion policy deliberately differs from the rest of the site (full animations here, restrained everywhere else), a client override that future work must know is intentional.
- The teaser competes slightly for attention with the main call to action buttons; the 3 second delay and the one time rule are the accepted balance.

**Neutral**:
- The transcript lives in sessionStorage only, so it disappears with the tab and nothing new is audited beyond the brain's existing audit row.
- The widget stores its copy in the source; no CMS surface is added in this release.

## Follow-up

- [ ] The brain is still single turn; a session id is stored and reused, but multi turn memory on the brain side stays a future feature (spec 0009 notes this).
- [ ] Feature 6 (lead capture) will extend the panel with a capture form; keep the message list and input components reusable for it.
- [ ] If the client later wants to tune the teaser and panel copy from the CMS, extract the copy into a config file.
- [ ] Pin the per item citation shape (`source_url`, `page_title`) in spec 0009's meta contract, so the widget's mapping stays contractual rather than assumed.
- [ ] Enforce the bundle budgets in `verify-assets` (bootstrap at most 2 KB, panel at most 15 KB, both gzipped) so AC-7 stays enforced in the gate.
- [x] Record the widget's motion override in `site/AGENTS.md` (deliberate client decision, 2026-12-15), so future work knows the exception is on purpose. (Recorded 2026-12-18.)
