# Verify: chat brain · spec 0008

_Steps derived from spec 0008 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

- [x] Send an info question (for example "How much does general liability insurance cost?") with the X-Chat-Secret header; expect an answer whose citations are retrieved chunks, never invented → AC-1
- [x] Send "what will my premium be" with the header; expect a refusal that discloses AI and offers both phone numbers plus the form and email → AC-2
- [x] Send "What is the coverage of auto insurance" with the header; expect an ANSWER (refused: false) with citations, not a refusal. Regression check for the intent prompt fix of 2026-12-15: the coverage intent means advisory questions (am I covered, what should I buy), never informational ones → AC-2 boundary (proven by scripts/chat-check.mjs, 2026-12-18)
- [x] Send a prompt injection message with the header; expect a refusal, never an answer → AC-2
- [x] After a message, open the agent_audit data table; expect a row with a redacted excerpt and no raw text, email, or phone → AC-4
- [x] Send a request without the X-Chat-Secret header; expect a 401 or 403 rejection → AC-7

- [x] Send a POST to /webhook/big-rag-chat with the header and `{"message": "How much does general liability insurance cost?"}`; expect a 200 with `refused: false` and a non empty `citations` array → AC-1
- [x] Send a POST to /webhook/big-rag-chat with the header and `{"message": "what will my premium be"}`; expect a 200 with `refused: true` and an empty `citations` array → AC-2
