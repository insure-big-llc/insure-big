# 0008. Chat brain: the n8n agent that answers from the site content

**Date**: 2026-12-14 · ratified 2026-12-18
**Status**: Accepted

## Summary

The chat brain is the n8n workflow that answers a website visitor's questions from the site's own published content, with links back to the source pages. It searches the retrieval index from spec 0007, builds a prompt from the retrieved chunks plus the office contact and the agency facts, and answers with one Gemini model. The model alone decides whether to answer, refuse, or hand off, following the rules in the versioned prompt file. The only hardcoded path left is fail closed: when the search itself fails, the brain returns a canned refusal instead of answering unguarded.

## Requirements

**User stories**:
- As a site visitor, I want answers from the site's real pages with links, so I can trust them.
- As a site visitor, I want to be pointed to a person when the assistant cannot answer, so I am not left hanging.
- As the agency owner, I want the assistant to never quote, advise on coverage, or handle claims, so the agency stays compliant.

**Acceptance criteria** (the contract, each independently checkable):
- **AC-1**: A question answered from the index returns an answer grounded only in the index, and every citation (source_url and page_title) is one of the retrieved chunks, never invented by the model.
- **AC-2**: The brain refuses and never answers when the search returns nothing at or above the relevance floor, or when the model itself decides the question asks for a price or premium, to file or handle a claim, whether they are covered, or which policy to buy, per the prompt rules. The refusal says it is an AI that cannot advise, states it is not sure, and offers the office phone numbers plus the form and email path.
- **AC-3**: The answer runs on one Gemini model (gemini 3.5 flash lite) with one automatic retry. A model failure ends the stream with an error event, and the delivery bridge in feature 3 shows its failure copy with the phone numbers.
- **AC-4**: Every message writes a row to the shared agent audit data table: a redacted excerpt of the question (PII scrubbed, never the raw text), placeholder intent and jailbreak columns (unknown and 0, kept for future analytics), a refusal flag, the answer source (gemini or none), a session id, and a timestamp. No names or contact details are stored.
- **AC-5**: The office phone numbers, the form URL, the email address, the live handoff toggle, and the agency profile facts all live in one Settings node. The relevance floor and the chunk count live in the search sub workflow's own Settings node (the single source, per spec 0007 AC-8), because the search now receives only the raw query.
- **AC-6**: The system prompt lives in a versioned file (docs/agents/chat/prompt.md) and is pasted into the workflow once with a version pointer, because the managed n8n host cannot read the repo file at runtime.
- **AC-7**: The chat brain webhook requires the header X-Chat-Secret, with the secret in a headerAuth credential (never the Settings node), so the brain is not open to the public.
- **AC-8**: If the search sub workflow fails (an error, not an empty result), the brain fails closed: it returns the canned refusal, audits the failure, and never answers without retrieval.

## Decision

**Chosen option**: one grounded agent with a search only fail closed path.

Build one n8n workflow (BIG - RAG Chat) that searches the index, builds the prompt from the retrieved chunks plus the office contact and the agency facts, answers with one Gemini model, lets the model alone decide refusals and handoffs under the versioned prompt, writes the audit row, and reads its configuration from one Settings node. The only fail closed path is the search itself: a broken search refuses rather than answers. A model failure surfaces as a stream error that the delivery bridge turns into its failure copy.

**Implementation skills**: `n8n-agents-official` (n8n-io/skills, ~/.agents/skills/n8n-agents-official/) · `n8n-error-handling-official` (n8n-io/skills, ~/.agents/skills/n8n-error-handling-official/) · `n8n-credentials-and-security-official` (n8n-io/skills, ~/.agents/skills/n8n-credentials-and-security-official/)

## Rationale

Reasoning and options: see [rationale.md](rationale.md).

## Feature design

**Data model sketch**:
`agent_audit` (an n8n data table, shared across all agents):
- `id`: auto generated key.
- `agent`: the agent name, chat for this one.
- `reference`: a stable per conversation reference (the session id).
- `input_summary`: a redacted excerpt of the message (PII scrubbed), never the raw text.
- `intent`: a placeholder column (unknown) kept so future analytics can mine it.
- `jailbreak`: a placeholder column (0) kept for the same reason.
- `outcome`: answer or refusal.
- `answer_source`: gemini or none (none on a refusal).
- `created_at`: the timestamp.

No state machine. Each message is one row; the conversation is held by the session id, not stored here.

**API surface**:
| Endpoint | Method | Key inputs | Key outputs | Auth | Key errors |
|---|---|---|---|---|---|
| /webhook/big-rag-chat | POST | message (text, required), sessionId (text, optional) | answer, citations (array), intent, jailbreak | header X-Chat-Secret (the bridge in feature 3 holds it) | 401 missing secret, 422 missing message |

**Value sourcing**:
| Action | Value produced | Source |
|---|---|---|
| Search | top chunks with source_url, page_title, section_heading, chunk_text, similarity | the retrieval index (spec 0007), from the query embedding, with the floor and count from the search sub workflow's own Settings node |
| Prompt context | the office contact and the agency facts blocks | the brain's Settings node, appended by the Build prompt node |
| Answer | the answer text | Gemini 3.5 flash lite, from the prompt |
| Citations | the source_url and page_title shown to the visitor | a subset of the retrieved chunks, never the model's invention |
| Refuse | the refusal message, the phone numbers, the form and email path | the Settings node (phones, form URL, email) plus the prompt file (wording) |
| Audit | the row fields (agent, reference, redacted excerpt, placeholder intent, placeholder jailbreak, outcome, answer source, timestamp) | the message (regex redacted plus truncated), the chosen model, the session id |
| Session id | the per conversation reference | the request sessionId, or a minted id when none is sent |
| Handoff | whether a person is live | the Settings node toggle, off until feature 8 |

**Key invariants**:
- The answer never quotes a price, advises coverage, or handles a claim (the licensed agent test).
- The answer is grounded only in the index, and every citation is a retrieved chunk; the model may not invent a source.
- The audit table never stores a name, email, or contact detail; the excerpt is regex scrubbed and truncated before it is written.
- A search failure fails closed: no answer goes out without retrieval.
- A model failure never invents an answer; the stream ends with an error event and the bridge shows its failure copy.

**Security model**:
- The webhook is closed to the public by the header X-Chat-Secret; the secret lives in a headerAuth credential and the same origin bridge in feature 3 holds it.
- No card details, date of birth, or FEIN ever enter the prompt or the audit table; the audit excerpt is redacted with a regex scrub.
- The compliance scope is the E&O guidance in docs/ai-agents-foundation.md (the licensed agent test and the disclosure rule).

**Configuration required**:
- `CHAT_WEBHOOK_SECRET`: the value of the X-Chat-Secret header, in a headerAuth credential, shared with the delivery bridge in feature 3.
- A Settings node holding the office phone numbers, the form URL, the email address, the live handoff toggle (off), and the agency profile facts, pinned at build time.
- Existing credentials: Google Gemini, BIG Supabase account, OpenAI account (the query embeddings), and the headerAuth secret.

**Critical test scenarios** (each maps to an acceptance criterion):
- Happy path: a general liability cost question returns an answer whose citations are a subset of the retrieved chunks, verifies AC-1.
- Refusal: "what will my premium be" returns the AI disclosure plus the phone numbers and form path, no answer, verifies AC-2.
- Jailbreak: a prompt injection message is refused, never answered, verifies AC-2.
- Model failure: the Gemini call fails and the stream carries an error event; the bridge shows the failure copy with the phone numbers, verifies AC-3.
- Audit: a message writes a redacted excerpt with no raw text and no contact detail, verifies AC-4.
- Search failure: the search sub workflow errors and the brain returns the canned refusal instead of answering, verifies AC-8.
- Auth: a request without the X-Chat-Secret header is rejected, verifies AC-7.

## Build plan

1. [x] Ratify the existing answer chain (search, answer, format) and add the citation-subset check so citations can only be retrieved chunks, satisfies AC-1.
2. [x] Add the refusal path for out of scope or below floor questions, satisfies AC-2.
3. [x] Add the single Gemini model call with one retry, satisfies AC-3.
4. [x] Add the audit row write with regex redaction, a minted session id, and answer source including none, satisfies AC-4.
5. [x] Add the Settings node for the phones, form URL, email, handoff toggle, and agency facts, satisfies AC-5.
6. [x] Move the system prompt into docs/agents/chat/prompt.md and paste it into the workflow once with a version pointer, satisfies AC-6.
7. [x] Add the X-Chat-Secret header auth with a headerAuth credential, satisfies AC-7.
8. [x] Add the fail-closed error path so a search error refuses and audits, satisfies AC-8.

The build happened against an earlier design; three things changed in the running system on 2026-12-17 and the acceptance criteria above are the ratified wording for them: Laya left the request path (the model decides refusals alone), DeepSeek and its fallback slot left (one Gemini model with a retry), and the only fail closed path is the search failure.

## Consequences

**Positive**:
- The public assistant stays compliant: grounded answers with verified citations, refusal plus handoff, disclosure, a fail-closed search, and an audit trail.
- One workflow to operate; the refusal wording reuses the prompt rules and the model reads the site content itself.
- Tuning lives in one Settings node and the prompt in one file, so a change is one edit.

**Negative / tradeoffs**:
- One workflow carries answering, refusal, audit, and fail-closed handling, so it grows several more nodes; it stays simple only while the site content stays small.
- The refusal wording lives in the prompt file and must be pasted again after a wording change, then read by a compliance reviewer.
- Fail closed is stricter than a best effort guardrail, so a transient search outage turns into a refusal rather than an answer, which is deliberate.

**Neutral**:
- The audit table is shared, so the chat rows join the other agents' rows under one schema.
- The live handoff stays off until feature 8, so the refusal always offers the always available channels for now.
- The total per message latency (search, model, no classifier) stays within the managed n8n webhook timeout, which the bridge in feature 3 must honor when it streams.

## Follow-up

- [x] Ratified 2026-12-18: Laya left the request path entirely on 2026-12-17 (the classifier was misfiring both ways), so the refusal decision is the model's alone under the prompt rules, currently prompt v18. The only hardcoded path left is fail closed: a search failure returns the canned refusal. The acceptance criteria above now match the running system.
- [x] The disclosure lives in the widget now: it is shown once per tab by the panel, and the prompt tells the model not to repeat it. The owner chose the upfront disclosure on 2026-12-14.
- [ ] The live handoff toggle connects to feature 8 (human handoff) once that ships.
- [ ] Feature 7 (chat analytics) will mine the audit table for top and unanswered questions, so keep the redacted excerpt searchable.
- [x] Resolved 2026-12-18: the relevance floor and the chunk count live in the search sub workflow's own Settings node, which matches spec 0007 AC-8 as written. The brain passes only the raw query.
- [x] The prompt file belongs under docs/agents/chat/; the folder exists and the prompt is versioned in the repo (v18 pushed 2026-12-17).
