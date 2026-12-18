# Scope: On-site chat widget (Project 1)

A floating AI assistant on insure-big.com. Visitors ask about the business and get answers grounded only in the site's own content, with links to the source pages. It is not an advisor: it declines quote, coverage and claims questions and hands off to a person. Project 2 (the AI crawler and agent facing layer) is a separate scope.

**Build approach:** Skateboard (ship the thinnest usable whole, a typed chat grounded and cited, then grow it release by release: voice, lead capture, analytics).
**Workflow:** GA (after /develop: /check verify, then /test, then a fresh model /check review, then /document). This is the project default, set high because the assistant is public, regulated, discloses it is AI, and captures leads. `/architect` is the first stop for every feature here because each owes a decision; skip it only when you already know the build.

_These are recommendations to keep your build orderly, not requirements. Skip anything that does not fit. You decide when a feature is `done`._

## Builds on (already exists, not re-planned here)

- The Astro site, its security headers, and the build and verify gate. code in `site/`
- The `llms.txt` and `llms-full.txt` machine readable corpus, the RAG source. code in `site/src/pages/llms.txt.ts`
- The lead intake path: Netlify function to n8n webhook to AgencyZoom. code in `site/netlify/functions/lead.mts`, `docs/forms-setup.md`
- The n8n agent, webhook and MCP patterns. `docs/ai-agents-foundation.md`, `n8n-workflows-inventory.md`
- The compliance rules every public agent must follow. `docs/ai-agents-foundation.md` section 5

## At a glance

| # | Feature | Phase | Status |
|---|---------|-------|--------|
| 1 | RAG index | Foundation | done |
| 2 | Chat widget | Release 1 | done |
| 3 | Chat delivery | Release 1 | done |
| 4 | Chat brain | Release 1 | done |
| 5 | Voice input | Release 2 | planned |
| 6 | Chat lead capture | Release 3 | planned |
| 7 | Chat analytics | Release 4 | planned |
| 8 | Human handoff | Release 5 | planned |

## Foundation

### 1. RAG index · done
Turn the site's published content into a searchable index so the chat can ground every answer in a real page, and refresh it on every deploy so it never drifts from the site. The store is a hosted and managed service, not something run on the n8n host, because that host is a managed n8n rather than a server the team controls.
**Done when:** every indexable page is chunked and searchable in a hosted store; a deploy rebuilds the index; a sample question returns the right page with its link.
- [x] Design it (spec): `/architect RAG index`
- [x] Build it: `/develop RAG index`
   - [x] Site markdown output: per page `.md` plus the manifest (AC-1, AC-7)
   - [x] Supabase schema: chunks with `run_id` and ingest_runs (AC-1, AC-4)
   - [x] Ingest workflow: fetch, chunk, embed, swap, guard, alert, reconcile (AC-1 to AC-5)
   - [x] Search sub workflow: query embedding, cosine search, top 5, floor (AC-6, AC-8)
   - [x] Wire the deploy notification and run the end to end test (AC-3, AC-4, AC-6, AC-7)
- [x] Move the relevance floor and chunk count into one Settings node (AC-8, follow up: the search hardcodes 5 and 0.5 today)
- [x] Verify it: `/check verify RAG index`
- [x] Test it: `/test RAG index`
- [x] Review it (fresh model): `/check review RAG index`
- [x] Document it: `/document RAG index`
Spec [0007](../../specs/0007-rag-index/index.md) · code in `site/scripts/emit-rag.mjs`, `site/package.json` (build chain), `site/scripts/rag-schema.sql` (applied to Supabase, RLS enabled), and the JSON import attributes in `site/src/config/{site,services,team,reviews}.js`

## Release 1: typed chat (the thinnest usable whole)

### 2. Chat widget · done
The floating launcher and chat panel, lazy loaded so it never hurts Core Web Vitals, accessible and mobile friendly. It shows the launcher plus a one time delayed teaser, streams the answer as text, and makes each source page a clickable citation.
**Done when:** the launcher and teaser open a streamed typed chat; answers show clickable source page links; keyboard and screen reader work; the widget injects nothing into the crawlable HTML, so it cannot create indexable duplicate content; Lighthouse holds 99/100 with the widget present.
- [x] Design it (spec): `/architect chat widget`
- [x] Build it: `/develop chat widget`
   - [x] Bootstrap, avatar, and lazy Preact panel (AC-1, AC-7)
   - [x] Panel UI, stream wiring, citations, session reuse (AC-3, AC-4)
   - [x] Transcript persistence and teaser (AC-2, AC-5)
   - [x] Failure states, accessibility, and the 99 score gate (AC-6, AC-7, AC-8)
- [x] Verify it: `/check verify chat widget` (scripts/chat-check.mjs, 25/25, and the PageSpeed ratification)
- [x] Test it: `/test chat widget` (scripts/chat-check.mjs and verify-chat.mjs are the durable tests)
- [x] Review it (fresh model): `/check review chat widget` (docs/reviews/2026-12-18-chat-widget.md, Changes requested: one major, see the review)
- [x] Document it: `/document chat widget` (docs/ai-assistant-handbook.md)
Spec [0010](../../specs/0010-chat-widget/index.md) · code in `site/src/lib/chat-widget/` (bootstrap, panel, stream, storage), `site/src/styles/chat-widget.css` and `chat-widget-panel.css`, `site/src/layouts/BaseLayout.astro`, `site/src/pages/404.astro`, and `site/astro.config.mjs`

### 3. Chat delivery · done
The same origin serverless bridge that holds the secrets, limits abuse, and streams the answer from n8n to the browser without exposing anything to the client.
**Done when:** a message streams back over a same origin endpoint; no secret ever reaches the client; a per visitor rate limit and message length cap hold under test; the stream passes through without buffering the whole answer.
- [x] Design it (spec): `/architect chat delivery`
- [x] Build it: `/develop chat delivery`
   - [x] Rework the n8n brain to stream + trailing metadata and audit ordering (AC-4, AC-5)
   - [x] The Netlify function with Origin check and stream assert (AC-1, AC-2)
   - [x] The cap and rate limit (AC-3)
   - [x] The timeout, heartbeat, and failure handling (AC-6)
   - [x] Wire env vars and run the end to end test (AC-1, AC-2, AC-3, AC-6)
- [x] Verify it: `/check verify chat delivery`
- [x] Test it: `/test chat delivery`
- [x] Review it (fresh model): `/check review chat delivery` (DeepSeek V4 Pro, then Claude Opus cross model)
- [x] Document it: `/document chat delivery`
Spec [0009](../../specs/0009-chat-delivery/index.md) · code in `site/netlify/functions/chat.mts`, `site/src/lib/chat-handler.js`, and the `BIG - RAG Chat` workflow

### 4. Chat brain · done
The n8n agent that answers only from the site's content, cites its sources, refuses anything out of scope, says it is AI in its first line, and hands off to a person when it cannot answer.
**Done when:** the agent answers from the index with citations; it declines every quote, coverage and claims question; it discloses AI and offers the office phone numbers on refusal; it runs on `n8n.insure-big.com` with a fallback model.
- [x] Design it (spec): `/architect chat brain`
- [x] Build it: `/develop chat brain`
   - [x] Ratify the answer chain and add the citation-subset check (AC-1)
   - [x] Refusal branch: intent, jailbreak threshold, refusal message (AC-2)
   - [x] Gemini fallback and fail-closed handling for models and guardrails (AC-3, AC-8)
   - [x] Audit row with redaction and minted session id (AC-4)
   - [x] Settings node, prompt file, and the secret header (AC-5, AC-6, AC-7)
- [x] Verify it: `/check verify chat brain`
- [ ] Test it: `/test chat brain` (skipped: n8n workflow has no repo code; `verify.md` holds the runtime checks)
- [ ] Review it (fresh model): `/check review chat brain`
- [ ] Document it: `/document chat brain`
Spec [0008](../../specs/0008-chat-brain/index.md) · code in the n8n workflow `BIG - RAG Chat`, the `BIG - RAG Search` sub workflow, and `docs/agents/chat/prompt.md`

## Release 2: voice

### 5. Voice input · needs a decision
Let visitors speak a question into the mic and have it transcribed into the chat. The reply stays text; nothing reads the answer aloud in this release.
**Done when:** a visitor taps the mic, speaks, sees the transcription in the chat, and gets a text answer; permission denied and unsupported browser paths are handled; no audio is ever played automatically.
- [ ] Design it (spec): `/architect voice input`

## Release 3: lead capture

### 6. Chat lead capture · needs a decision
When a visitor is ready, collect name, phone, email and a one line need inside the chat and send it through the existing lead workflow, tagged with the chat source and the agent credit.
**Done when:** a chat lead flows through the existing lead workflow tagged `source=chat` with correct agent credit; consent wording matches the site's forms; no sensitive data is collected.
- [ ] Design it (spec): `/architect chat lead capture`

## Release 4: analytics

### 7. Chat analytics · needs a decision
Record the questions asked and the ones the assistant could not answer, so you can tune content and spot gaps, without keeping anything personal.
**Done when:** top and unanswered questions are queryable; question text is stored without names, emails or other identifiers; a retention or purge rule is in place.
- [ ] Design it (spec): `/architect chat analytics`

## Release 5: human handoff

### 8. Human handoff · needs a decision
A "talk to a person" path inside the chat that routes a visitor to a real agent. When an agent is online in business hours, it opens a live chat; when no agent is online, it falls back to lead capture so the visitor is never left hanging.
**Done when:** a visitor who wants a person reaches one live in business hours or can leave their details after hours; the handoff reuses the lead capture from feature 6; the agent sees the chat context so they do not make the visitor repeat the question.
- [ ] Design it (spec): `/architect human handoff`

## Deferred

Out of scope for this build pass, kept so the plan stays honest.

- **Spoken replies (text to speech)**: the assistant reads answers aloud. Deferred: replies are text only for now, your call.
- **Proactive messaging beyond the teaser** (auto popup, follow up nudges): out of scope. The launcher plus the one time teaser is the whole surface.
- **Multi agent orchestration** (router, verifier): out of scope. A single grounded agent is enough and cheaper.

## Legend

**The decision box.** Every feature here carries exactly one `Design it (spec)` box, its entry command. Each feature owes a decision, so `/architect` is the first step; it captures a spec, then the feature's boxes become `Build it`, `Verify it`, `Test it`, `Review it`, `Document it`.

**Feature lifecycle.** `planned` (one decision box) to `in-progress` (spec captured, then built and verified) to `done` when you decide it is. `existing` predates this scope and is never touched; `dropped` keeps history. Status shows in the At a glance table and beside each heading.

**Workflow (GA).** After `/develop`, a feature runs `/check verify`, `/test`, a fresh model `/check review`, then `/document`. `/architect` still applies first to any feature that owes a decision, which is all seven here.

**Build approach (Skateboard).** Ship the thinnest usable whole first (Release 1), then grow it release by release, each release shippable.
