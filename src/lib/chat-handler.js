/**
 * The /api/chat handler, kept free of Netlify specifics so the build gate can
 * test it. The Netlify function in netlify/functions/chat.mts is a thin wrapper.
 *
 * What it does, in order:
 *   1. POST only, 500 characters max.
 *   2. The request must come from one of our own origins (the same check the forms use).
 *   3. Serve a recent answer to the same question from the cache (24 h).
 *   4. Forward to the n8n chat brain with the shared secret and relay its stream
 *      to the visitor, prefixed with a "thinking" event and normalized to the
 *      widget contract: thinking, item, meta, end.
 *   5. On an n8n failure or timeout, return the handoff message.
 *   6. Every completed answer is stored per session (message id keyed) so a
 *      visitor who navigated away mid answer can recover it from the next page,
 *      and per question for the cache (clean ends only).
 */
import { allowedOrigin } from '../config/forms.js';
import { CONTACT, LOCATIONS, QUOTE_URL, SITE } from '../config/site.js';

const MAX_MESSAGE_CHARS = 500;
const FORWARD_TIMEOUT_MS = 26_000;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

const json = (status, body, extra = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });

const northland = LOCATIONS.find((l) => l.id === 'northland');

const handoff = () =>
  json(502, {
    ok: false,
    message: `I could not reach the assistant. Please call ${CONTACT.phone} or ${northland?.phone ?? CONTACT.phone}, email ${CONTACT.email}, or use the form at ${SITE.url}${QUOTE_URL}.`,
  });

const normalizeQuestion = (message) =>
  message.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);

/** A ready made answer stream with the same contract the relay produces. */
function cachedResponse(answer, citations, refused, sessionId) {
  const encoder = new TextEncoder();
  const send = (obj) => encoder.encode(`data: ${JSON.stringify(obj)}\n\n`);
  const parts = [
    send({ type: 'thinking' }),
    send({ type: 'item', content: answer }),
    send({ type: 'meta', citations: citations || [], intent: 'unknown', refused: refused === true, sessionId }),
    send({ type: 'end' }),
  ];
  return new Response(new Blob(parts).stream(), {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
    },
  });
}

/**
 * Pipe the n8n stream into a normalized event stream. The n8n stream is newline
 * delimited JSON: {"type":"item","content":"…","metadata":{"nodeName":"…"}}.
 * Map it to the widget contract: thinking, then item (answer tokens), then one
 * meta (citations, intent, refused, sessionId), then end.
 */
function relay(n8nBody, { signal, onDone, onAnswer } = {}) {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  let buffer = '';
  let ended = false;
  let reader;
  let answerAcc = '';
  let metaRef = null;

  const send = (controller, obj) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));

  const onAbort = () => {
    try {
      reader?.cancel();
    } catch {
      /* ignore */
    }
  };
  signal?.addEventListener('abort', onAbort, { once: true });

  return new ReadableStream({
    async start(controller) {
      send(controller, { type: 'thinking' });
      reader = n8nBody.getReader();

      const handleLine = (raw) => {
        let obj;
        try {
          obj = JSON.parse(raw);
        } catch {
          return;
        }
        const nodeName = obj.metadata?.nodeName;
        const isRespond = nodeName === 'Respond' || nodeName === 'Respond refusal' || nodeName === 'Respond welcome';
        if (obj.type === 'item') {
          if (isRespond) {
            let meta;
            try {
              meta = JSON.parse(obj.content);
            } catch {
              meta = { content: obj.content };
            }
            if (meta && typeof meta === 'object' && typeof meta.answer === 'string') {
              // Any responder payload that carries an answer (a refusal, a
              // canned welcome, or the answer metadata) goes out as one
              // item, then a clean meta without the answer.
              send(controller, { type: 'item', content: meta.answer });
              answerAcc += meta.answer;
              const { answer, ...rest } = meta;
              metaRef = rest;
              send(controller, { ...rest, type: 'meta' });
            } else {
              metaRef = meta && typeof meta === 'object' ? meta : metaRef;
              send(controller, { ...(meta && typeof meta === 'object' ? meta : {}), type: 'meta' });
            }
          } else {
            answerAcc += obj.content;
            send(controller, { type: 'item', content: obj.content });
          }
        } else if (obj.type === 'end' && isRespond) {
          send(controller, { type: 'end' });
          ended = true;
        }
      };

      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let nl;
          while ((nl = buffer.indexOf('\n')) >= 0) {
            const raw = buffer.slice(0, nl).trim();
            buffer = buffer.slice(nl + 1);
            if (!raw) continue;
            handleLine(raw);
          }
        }
        // Flush the tail: a stream that ends without a trailing newline still
        // carries its final event (usually the brain's end). Without this, the
        // clean end flag would stay false and the answer cache would never fill.
        if (buffer.trim()) handleLine(buffer.trim());
        if (!ended) send(controller, { type: 'end' });
      } catch {
        // The stream died mid answer. Flush any final line the upstream had
        // already sent (best effort), then end the stream cleanly so the
        // widget stops. The persist step below keeps the partial under the
        // session key, and the question cache skips it because ended is false.
        try {
          if (buffer.trim()) handleLine(buffer.trim());
        } catch {
          /* ignore */
        }
        if (!ended) send(controller, { type: 'end' });
      } finally {
        try {
          signal?.removeEventListener('abort', onAbort);
        } catch {
          /* ignore */
        }
        try {
          // The third argument tells the caller whether the stream ended
          // cleanly (the brain's own `end` event arrived). The question cache
          // must only store complete answers; the session recovery store keeps
          // partials so a visitor who navigated away can still recover them.
          await onAnswer?.(answerAcc, metaRef, ended);
        } catch {
          /* ignore */
        }
        try {
          await onDone?.();
        } catch {
          /* ignore */
        }
        try {
          controller.close();
        } catch {
          /* already closed */
        }
      }
    },
    cancel() {
      try {
        reader?.cancel();
      } catch {
        /* ignore */
      }
    },
  });
}

/**
 * @param {Request} req
 * @param {{ webhookUrl?: string, webhookSecret?: string, fetchImpl?: typeof fetch, store?: { get?: (k: string, o?: object) => Promise<any>, setJSON?: (k: string, v: any) => Promise<void> } | null, log?: (o: object) => void }} opts
 */
export async function handleChat(req, opts = {}) {
  const { webhookUrl, webhookSecret, fetchImpl = fetch, store = null, log = (o) => console.log(JSON.stringify(o)) } = opts;

  if (req.method !== 'POST') return json(405, { ok: false, message: 'POST only.' }, { Allow: 'POST' });

  let origin = req.headers.get('origin') || '';
  if (!origin && req.headers.get('referer')) {
    try {
      origin = new URL(req.headers.get('referer')).origin;
    } catch {
      origin = '';
    }
  }
  if (!allowedOrigin(origin)) {
    log({ evt: 'chat', status: 'blocked-origin' });
    return json(403, { ok: false, message: 'Not allowed.' });
  }

  let data;
  try {
    data = await req.json();
  } catch {
    return json(400, { ok: false, message: 'We could not read that.' });
  }
  const message = typeof data?.message === 'string' ? data.message.trim() : '';
  if (!message) return json(400, { ok: false, message: 'Send a question.' });
  if (message.length > MAX_MESSAGE_CHARS) {
    return json(400, { ok: false, message: 'That is too long. Please shorten it.' });
  }
  const sessionId =
    typeof data?.sessionId === 'string' && data.sessionId ? data.sessionId.slice(0, 80) : crypto.randomUUID();
  const messageId = typeof data?.messageId === 'string' && data.messageId ? data.messageId.slice(0, 80) : crypto.randomUUID();

  if (!webhookUrl || !webhookSecret) {
    log({ evt: 'chat', sessionId, status: 'misconfigured' });
    return handoff();
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FORWARD_TIMEOUT_MS);

  // The cache key carries a prompt version: bump it whenever the answer
  // prompt changes so stale answers never replay.
  const cacheKey = `chatcache:v18:${normalizeQuestion(message)}`;

  // Serve a recent answer to the same question instantly (24 h window).
  if (store && cacheKey) {
    try {
      const cached = await store.get(cacheKey, { type: 'json' });
      if (cached && typeof cached.answer === 'string' && Date.now() - (cached.at || 0) < CACHE_TTL_MS) {
        log({ evt: 'chat', sessionId, messageId, status: 'cache-hit' });
        return cachedResponse(cached.answer, cached.citations, cached.refused, sessionId);
      }
    } catch {
      /* ignore */
    }
  }

  // Store the completed answer under the session so a visitor who navigated
  // away mid answer can recover it from the next page. Best effort: a store
  // failure never breaks the chat response itself.
  //
  // The question cache (chatcache) only stores CLEAN ends: an aborted stream,
  // a timeout, or a dead upstream leaves `clean` false, and a truncated answer
  // must never be served to the next visitor for 24 hours. The session store
  // keeps partials regardless, which is the intended recovery behavior.
  const persistAnswer = async (answer, meta, clean) => {
    if (!store || !answer || !meta) return;
    try {
      const key = `chat:${sessionId}`;
      const existing = (await store.get(key, { type: 'json' })) || [];
      const list = Array.isArray(existing) ? existing : [];
      list.push({
        messageId,
        question: message.slice(0, 300),
        answer,
        citations: meta.citations || [],
        intent: meta.intent || 'unknown',
        refused: meta.refused === true,
        createdAt: new Date().toISOString(),
      });
      await store.setJSON(key, list.slice(-50));
      if (clean && answer.trim()) {
        await store.setJSON(cacheKey, {
          answer,
          citations: meta.citations || [],
          refused: meta.refused === true,
          at: Date.now(),
        });
      }
    } catch {
      /* ignore */
    }
  };

  try {
    const res = await fetchImpl(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Chat-Secret': webhookSecret, Accept: 'text/event-stream' },
      body: JSON.stringify({ message, sessionId, messageId }),
      signal: ctrl.signal,
    });
    if (!res.ok || !res.body) {
      clearTimeout(timer);
      log({ evt: 'chat', sessionId, status: 'upstream-failed', reason: `http ${res.status}` });
      return handoff();
    }
    log({ evt: 'chat', sessionId, messageId, status: 'streaming' });
    return new Response(relay(res.body, { signal: ctrl.signal, onDone: () => clearTimeout(timer), onAnswer: persistAnswer }), {
      status: 200,
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
      },
    });
  } catch (err) {
    clearTimeout(timer);
    log({ evt: 'chat', sessionId, status: 'failed', reason: err?.name === 'AbortError' ? 'timeout' : 'network' });
    return handoff();
  }
}
