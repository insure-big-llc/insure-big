# Verify: chat delivery · spec 0009

_Steps derived from spec 0009 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

- [x] POST `/api/chat` with `{"message": "How much does general liability insurance cost?"}` on a deploy preview; expect a stream that opens with `thinking`, then `item` chunks of the answer, then one `meta` with citations, intent, refused, and a session id, then `end` → AC-1, AC-5
- [x] Inspect the stream and the browser bundle; expect no `X-Chat-Secret` value anywhere → AC-2
- [x] POST `/api/chat` with a 600 character message; expect 400 → AC-3 (proven by scripts/chat-check.mjs, the 600 character step, 2026-12-18)
- [x] POST `/api/chat` more than 20 times in one minute from the same visitor; expect 429 → AC-3 (proven by scripts/chat-check.mjs, the rate limit step: the widget showed the rate copy with the phone, which only renders on the 429, 2026-12-18)
- [x] Set `N8N_CHAT_WEBHOOK_URL` to a bad address and POST; expect a 502 with the handoff message → AC-6
- [x] POST `/api/chat` with `{"message": "what will my premium be"}`; expect a stream with a single `item` refusal then `meta` with `refused: true` → AC-4

- [ ] `curl -N -H "X-Chat-Secret: $N8N_CHAT_WEBHOOK_SECRET" -d '{"message":"How much does general liability insurance cost?"}' https://n8n.insure-big.com/webhook/big-rag-chat` → expect newline delimited `{"type":"item",...}` events, not a single buffered blob → AC-4 (superseded: the brain is non streaming by design now; the bridge delivers one item and the widget reveals it)
