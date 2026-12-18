# BIG AI assistant — operations handbook

**Written**: 2026-12-18, at production launch. This is the one file that explains
how the site's AI chat assistant works, what was built, and how to operate it.
The specs hold the design; this file holds the map.

## What it is

A chat assistant on insure-big.com that answers visitor questions strictly from
the site's own published content, with links to the source pages. It refuses to
quote prices, handle claims, or recommend policies, and it never invents data.

## The pipeline, end to end

1. **Widget** (the visitor's side): a small avatar bottom right on every page
   except `/get-a-quote`, `/forms/*`, and `/404`. A teaser shows once after
   three seconds and stays dismissed. Clicking opens the panel, which lazy
   loads Preact only then, so pages stay fast. The answer types itself out
   (600ms pause, then progressive reveal), Sources links open in new tabs,
   failures show a retry with the office numbers, and the conversation survives
   navigation within the tab (sessionStorage, 50 message cap). Reduced motion
   reveals instantly. The AI disclosure shows once per tab.
2. **Bridge** (Netlify function): `POST /api/chat`. Checks the origin, caps
   messages at 500 characters, rate limits at 20 per minute per visitor, and
   relays to n8n with the shared secret header. It converts n8n's stream into
   the widget's contract (thinking, item, meta, end), times out at 26 seconds,
   and returns a handoff message when n8n is unreachable. `GET /api/chat-answers`
   recovers an answer generated while the visitor was on another page.
3. **Brain** (n8n workflow `BIG - RAG Chat`): receives the message, calls the
   search sub workflow, builds a prompt from the retrieved chunks plus two fixed
   blocks (the office contact details and the agency facts: founding, owner,
   ratings, hours), and answers with one Gemini model. The model alone decides
   to answer, refuse, or hand off, under the rules in the versioned prompt.
   The only hardcoded path is fail closed: a search failure returns a canned
   refusal. Every exchange writes one redacted row to the `agent_audit` data
   table.
4. **Search** (n8n workflow `BIG - RAG Search`): rewrites noisy questions into
   search phrases (skipped for short clean ones), embeds the phrase with
   OpenAI text-embedding-3-small, and queries the Supabase index (top 12 above
   a 0.3 similarity floor, deduplicated, kept to 6).
5. **Index** (Supabase): `public.chunks`, 748 rows across 56 pages, each with a
   1536 number embedding. Chunks are embedded WITH their page and section
   identity (contextual chunking), which lifted retrieval from the 0.30s into
   the 0.5 to 0.7 band.
6. **Ingest** (n8n workflow `BIG - RAG Ingest`): fetches the manifest and the
   page markdown from production, chunks, embeds, inserts, and atomically swaps
   the old chunks. The nightly reconcile rebuilds the index from production
   every night. The webhook requires a valid signed Netlify deploy notification.

## The answer cache

The bridge stores each completed answer under the normalized question text for
24 hours, so repeated questions answer instantly with zero model cost. The key
carries a prompt version (`chatcache:v18:...`): bump the version whenever the
prompt changes so stale answers never replay. The version lives in
`src/lib/chat-handler.js`, one line.

## The prompt

`docs/agents/chat/prompt.md`, versioned in the repo (v18 at launch). Pasted into
the brain's AI Agent system message; the managed n8n host cannot read the repo
file at runtime, so every wording change means: edit the file, paste it into
the node, bump the cache version, push all three.

## Key decisions worth remembering

- **No classifier in the request path.** Laya (intent and jailbreak scoring) was
  removed after it misfired both ways; the LLM decides refusals alone under the
  prompt rules. The audit table's intent and jailbreak columns are placeholders
  (unknown and 0) kept for future analytics.
- **One model, no fallback.** Gemini 3.5 flash lite, one automatic retry, no
  streaming (stability over wire streaming; the widget's typewriter provides the
  visual). The Google key is on the FREE tier (15 requests per minute): upgrade
  to paid when traffic makes bursts real.
- **Performance is ratified by public PageSpeed Insights** (100/100/100/100,
  desktop and mobile, 3/3 Agentic Browsing) after the owner overrode the local
  measurement method; the local runs were busy machine noise.
- **The reviews pipeline never touches GitHub main as a commit.** `BIG - Reviews
  Sync (Google profiles)` refreshes the feed and fires a Netlify build hook;
  every production build re-fetches the freshest reviews in prebuild. The
  committed `reviews-live.json` is only the fallback.
- **The merge that shipped the chat was rebuilt from current main** (PR #3) so
  the client content files (NAP, hours, team, reviews) merged untouched; the
  first PR conflicted on JSON import attributes and was closed.

## Operations

- **Rebuild the index by hand**: the ingest webhook accepts only signed Netlify
  notifications, so a manual rebuild means the temporary bypass pattern
  (add a Bypass code node after the webhook, activate, trigger
  `POST https://n8n.insure-big.com/webhook/big-rag-ingest`, restore, activate).
  The nightly reconcile already handles the routine.
- **Acceptance sweep**: `node scripts/chat-check.mjs` inside `site/` proves the
  whole widget against the live preview in a real browser (25 checks at launch:
  teaser, panel, typewriter, sources, refusals, keyboard, session survival,
  offline retry, exclusions, reduced motion, rate limit, the 600 character 400).
  It needs a normal machine (the sandbox cannot launch Chrome) and a minute's
  wait between runs because the rate limit step exhausts the window.
- **Deploy**: `npm run build:verify` is the gate; the site publishes from
  `main` in Netlify, which the owner locks between releases.
- **Secrets** live in n8n credentials (Gemini, OpenAI, Supabase, the chat
  headerAuth secret) and in the Netlify production environment
  (`N8N_CHAT_WEBHOOK_URL`, `N8N_CHAT_WEBHOOK_SECRET`, the lead and reviews
  secrets, `BIG_RAG_Ingest_Secret`). Never in code.

## Where everything lives

- Site code: `site/src/lib/chat-widget/` (bootstrap, panel, stream, storage),
  `site/src/lib/chat-handler.js`, `chat-answers-handler.js`,
  `site/netlify/functions/chat.mts`, `chat-answers.mts`,
  `site/scripts/chat-check.mjs`, `verify-chat.mjs`, `emit-rag.mjs`,
  `rag-schema.sql`.
- n8n workflows on n8n.insure-big.com: `BIG - RAG Chat`, `BIG - RAG Search`,
  `BIG - RAG Ingest`, `BIG - Reviews Sync (Google profiles)`.
- Data: Supabase `public.chunks` and `public.ingest_runs`; the n8n `agent_audit`
  data table; Netlify Blobs store `big-chat` for the answer cache and the
  session recovery.
- Specs: `docs/specs/0007` (index), `0008` (brain), `0009` (delivery),
  `0010` (widget) — all verified and ticked. The system audit lives in
  `docs/rag-system-audit.md`; the launch checklist in `docs/rag-chat-go-live.md`.
