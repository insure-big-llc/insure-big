# Review: chat widget feature (spec 0010 and its bridge)

**Date**: 2026-12-18
**Reviewed by**: deepseek-v4-pro (same model that wrote the code; no contrasting model is available in this harness, so this review shares the author's blind spots and is labeled degraded)
**Scope**: `site/src/lib/chat-widget/*`, `site/src/lib/chat-handler.js`, `site/src/lib/chat-answers-handler.js`, `site/netlify/functions/chat.mts`, `site/netlify/functions/chat-answers.mts`, `site/src/styles/chat-widget*.css`, `site/scripts/chat-check.mjs`, `site/scripts/verify-chat.mjs`, `site/src/layouts/BaseLayout.astro`, `site/src/pages/404.astro`, `site/astro.config.mjs`
**Verdict**: Changes requested (one major, the rest minor)

## Blockers

None.

## Major

1. **A visitor who closes the panel mid answer poisons the 24 hour answer cache with a truncated answer.** `site/src/lib/chat-handler.js`, the `relay` stream. The `finally` block always calls `onAnswer(answerAcc, metaRef)`, and `onAnswer` is `persistAnswer`, which writes to the question cache key (`chatcache:v18:...`). On an abort (the visitor closes the panel, or the 26 second timeout fires) `answerAcc` holds a partial answer, and that partial is stored and served to the next visitor who asks the same question, for 24 hours. The fix is small: only persist when the stream ended cleanly (pass the `ended` flag into `onAnswer`, or check it before storing). The session recovery store should keep persisting partials, only the question cache must wait for a clean end.

## Minor

2. **A dead condition in the bridge gate.** `site/scripts/verify-chat.mjs`, the missing configuration check: `!noEnvBody.ok === false` is always false (it parses as `(!ok) === false`), so a 502 response whose body claims `ok: true` would pass. The status check still catches the real case; fix the condition to `noEnvBody.ok !== false`.

3. **The Origin check is spoofable for cache priming.** Any client can set an `Origin: https://insure-big.com` header and prime the question cache. The stored answer is always the brain's own grounded output (never attacker text), so the harm is limited to extra model cost, not content injection. Accepted for now; worth a note if the cache ever stores anything user shaped.

4. **The rate limit is per function instance.** Netlify's in memory rate limit does not coordinate across instances, so a burst spread over several instances can exceed 20 per minute per visitor. Recorded in spec 0009 as a known tradeoff; move to a shared store only when traffic makes it real.

5. **A stranded failed draft never cleans itself up.** `panel.ts` saves a `failed` placeholder on pagehide, and `recoverPending` removes it only when a matching server answer arrives. A crash with no server answer leaves the draft with a Try again button, which is honest behavior, just worth knowing it is permanent until the tab closes.

6. **The recovery poll is fixed at 12 attempts of 2 seconds with no backoff** and no in flight guard, so a second panel in another tab can poll alongside the first. Harmless (read only GET), noted for the future.

## Strengths

- The security model holds where it matters: streamed text renders as text content only, never HTML; the secret never reaches the client; citations render from the retrieved chunks only; the CSP needs no change.
- The lazy load discipline is real: the Preact bundle is reached only through the dynamic import, and the page cost is a tiny bootstrap, proven by the 100/100/100/100 PageSpeed ratification.
- Failure handling is complete: every failure mode (cap, rate, outage, drop, no meta) has copy with a phone number and a retry path, and reduced motion is honored everywhere.

Reviewed over 12 files. Full findings in this file.
