# 0007. Build a retrieval index over the site content for the chat

**Date**: 2026-12-13
**Status**: Accepted
**Shipped**: production published 2026-12-18 (the client unlocked deploys; the contextual index was rebuilt and the nightly reconcile enabled). The launch checklist lives in [rag-chat-go-live.md](../../rag-chat-go-live.md).

## Summary

Turn the site's public pages and blog posts into a searchable index of small text chunks, each carrying a link back to its page. The index lives in Supabase with vector search (pgvector), and every chunk gets an embedding, a numeric fingerprint of its meaning, so the chat can find the passages most relevant to any question. A Netlify deploy notification rebuilds the index after every site change; a failed rebuild keeps the last good index and alerts the team. This is the grounding layer the chat assistant reads, so its answers cite real pages instead of guessing.

## Requirements

**User stories**:
- As a site visitor using the chat, I want answers grounded in the site's real pages so I can trust them and click through to the source.
- As the agency owner, I want the index to stay current with the site automatically so the chat never quotes a stale page.

**Acceptance criteria** (the contract, each independently checkable):
- **AC-1**: Every public page and blog post is represented as chunks in Supabase, and every chunk carries `source_url`, `page_title`, `section_heading` (when present), `chunk_text`, and an embedding.
- **AC-2**: Chunks follow heading and FAQ boundaries, roughly 500 tokens each, with light overlap, so a question and its answer stay together.
- **AC-3**: A Netlify deploy notification triggers the ingest webhook, and the webhook verifies an HMAC signature in the `X-Webhook-Signature` header before starting a run; deploy notifications for previews and branches are skipped.
- **AC-4**: On a successful deploy the index is fully rebuilt, and the new index replaces the old one only after it builds, so the index never sits empty between builds.
- **AC-5**: A failed ingest keeps the last good index in place, logs a failed run in `ingest_runs`, and sends an error alert email.
- **AC-6**: A search for a sample question returns up to 5 chunks ordered by relevance, each with `source_url`, `page_title`, and a snippet; an off topic question returns nothing because it falls below the relevance floor.
- **AC-7**: The index never contains the noindex forms or the 404 page.
- **AC-8**: The relevance floor and the chunk count are configurable in one place (a Settings node), so the chat can tune refusal without a rebuild.

## Decision

**Chosen option**: Option 1: Supabase with pgvector.

Build a retrieval index whose chunks and embeddings live in Supabase (pgvector), embedded with OpenAI `text-embedding-3-small`, sourced from per page markdown published next to each page and listed in a manifest, fetched over HTTPS, chunked on heading and FAQ boundaries, and rebuilt by an n8n ingest workflow fired by the production deploy notification and verified with an HMAC signature.

**Implementation skills**: `n8n-agents-official` (n8n-io/skills) · `n8n-error-handling-official` (n8n-io/skills) · `n8n-credentials-and-security-official` (n8n-io/skills) · `geo-llmstxt` (zubair-trabzada/geo-seo-claude, `site/.agents/skills/geo-llmstxt/`)

## Rationale

Reasoning and options: see [rationale.md](rationale.md).

## Feature design

**Data model sketch**:

`chunks` (in Supabase, pgvector):
- `id`: unique id per chunk, primary key
- `source_url`: text, required, the page the chunk came from
- `page_title`: text, required
- `section_heading`: text, nullable, the heading or FAQ question the chunk sits under
- `chunk_text`: text, required
- `embedding`: vector(1536), required, from text-embedding-3-small
- `chunk_index`: integer, order within the page
- `run_id`: id of the ingest_runs row that wrote this chunk, required

`ingest_runs` (a small log):
- `id`: unique id per run, primary key
- `started_at`, `finished_at`: timestamps
- `status`: running, done, or failed
- `page_count`, `chunk_count`: integers
- `error`: text, nullable, the failure message

One page has many chunks (one to many), grouped by `source_url`. No pages table, a page is just a URL.

**State transitions**: `ingest_runs.status` moves from running to done or to failed. The chunks have no lifecycle state; a full rebuild swaps them atomically.

**API surface**:

| Endpoint | Method | Key inputs | Key outputs | Auth | Key errors |
|---|---|---|---|---|---|
| n8n ingest webhook | POST | deploy context (production or preview) | immediate ack | header `X-Rag-Ingest-Secret` | 401 missing secret, skipped for preview |
| Tool: Search site content (n8n sub workflow) | internal | `query` (text, required) | top chunks with `source_url`, `page_title`, `section_heading`, snippet, similarity | internal (agent only) | empty when below floor |

The ingest webhook responds immediately and does the fetching, embedding, and upsert after the response, so a slow ingest never blocks Netlify. It only ingests production deploys and skips preview deploys.

**Value sourcing**:

| Action | Value produced or displayed | Source |
|---|---|---|
| Generate markdown and manifest | `source_url` (canonical absolute), `page_title`, `section_heading`, `chunk_text`, the page list | the site build, from the same config as `sitemap.xml` |
| Fetch | each per page `.md` | the live site over HTTPS, following the manifest |
| Chunk | `chunk_index`, chunk boundaries, token size and overlap | the ingest, using the tiktoken cl100k_base tokenizer over heading and FAQ markers, at ~500 tokens with ~15% overlap |
| Chunk | `section_heading` when a page has no heading | the page title as a fallback |
| Embed | `embedding` | text-embedding-3-small over `chunk_text`, in batches |
| Rebuild | `run_id` on each chunk, and which chunks get deleted | the ingest, writing the new `run_id` then deleting every other `run_id` |
| Search | similarity score and ranking | pgvector cosine similarity (higher is more relevant) |
| Search | snippet | about 180 characters from the start of `chunk_text` |
| Search | relevance floor, chunk count, chunk size, overlap, model | one config node holding every tunable |

**Key invariants**:
- The index is never empty after a successful deploy.
- A failed rebuild never empties the index.
- Every chunk has a `source_url` that matches a live page in the manifest.
- The index never contains the noindex forms or the 404 page.
- Only one ingest runs at a time.
- After a successful run, the set of chunked pages equals the manifest.

**Security model**:
- The ingest webhook is open to the internet but requires the header `X-Rag-Ingest-Secret`; without it, requests are rejected. It only ingests production deploys and skips previews.
- The search sub workflow is internal to n8n, not exposed publicly.
- Supabase and OpenAI credentials live in n8n credentials, never in code or the site.
- Public content only, no PII enters the index.

**Configuration required**:
- Supabase project URL and service role key (n8n credential)
- OpenAI API key (n8n credential)
- `RAG_INGEST_SECRET`: the secret header value, shared between Netlify and n8n, sent as `X-Rag-Ingest-Secret`
- Netlify deploy notification (outgoing webhook) pointing at the n8n ingest webhook URL, filtered to production deploys
- A nightly reconcile schedule (n8n schedule) as a safety net for missed notifications

**Critical test scenarios**:
- Happy path: a deploy fires the notification, the ingest rebuilds the index, and a sample question returns the right page as the top chunk, verifies AC-3, AC-4, AC-6
- Failure case: the embedding API is down mid ingest, the run logs failed, the old index stays, and an alert email fires, verifies AC-5
- Auth: a request without the secret header is rejected, verifies AC-3

## Build plan

1. [x] Generate per page `.md` next to each page and a manifest of every page at build time in the site, from the same config as `sitemap.xml`, excluding noindex forms and the 404, satisfies AC-1, AC-7
2. Create the Supabase schema (chunks with `run_id` and ingest_runs with pgvector) and the Supabase credential, satisfies AC-1, AC-4
3. Build the ingest sub workflow: fetch the manifest then each `.md` over HTTPS, chunk on heading and FAQ boundaries with the tiktoken tokenizer, embed in batches, and upsert with the new `run_id`, behind the `X-Rag-Ingest-Secret` webhook that skips previews, satisfies AC-1, AC-2, AC-3, AC-4
4. Add the swap (delete every other `run_id` only after the write succeeds), the one-ingest-at-a-time guard, the error alert, and ingest_runs logging, satisfies AC-4, AC-5
5. Add a nightly reconcile schedule that re-runs the ingest if the last run predates the latest deploy, satisfies AC-4, AC-5
6. Build the search sub workflow: embed the query, cosine similarity search, return the top 5 with citations, and enforce the configurable floor and count from the config node, satisfies AC-6, AC-8
7. Wire the Netlify deploy notification (production only) to the ingest webhook and run an end to end test, satisfies AC-3, AC-4, AC-6, AC-7

## Consequences

**Positive**:
- The chat can cite real pages, and grounding never drifts from the live site.
- No server to run: Supabase and n8n are both hosted and managed.
- Cost is tiny: embeddings for the whole corpus cost a fraction of a cent, and the Supabase free tier covers the storage.

**Negative / tradeoffs**:
- A new third party (Supabase) and an OpenAI API key to manage, on top of the providers already in use.
- Per page markdown is a new site build output to maintain; a page added without updating the generator would silently drop out of the index.
- The index only refreshes on deploy; any content changed outside a deploy would not refresh (none today).

**Neutral**:
- The corpus is small enough that a full rebuild is cheap now; it needs rework only if the site grows to thousands of pages.
- pgvector makes the database and the vector store the same service, one less moving part.
- The nightly reconcile is a small extra job that catches any missed deploy notification.

## Follow-up

- [x] The n8n RAG skills (n8n-agents-official and the others) are referenced globally but not in the project's root AGENTS.md; decide whether to add a pointer so future builds find them. (Resolved 2026-12-18: the pointer is now in the root AGENTS.md.)
- [x] The search sub workflow is consumed by the chat brain (feature 4 in the scope); the relevance floor and chunk count live in its config node.
- [x] Confirm the Supabase free tier (database size) is enough before go live; the corpus is tiny, so it should be, but confirm. (Confirmed 2026-12-18: 748 chunks across 56 pages, far inside the tier.)
- [x] Confirm the managed n8n execution timeout is long enough for a full ingest with batched embeddings; if not, process pages in parallel or split the ingest. (Confirmed 2026-12-18: the full rebuild finishes in about a minute, inside the limits.)
