/**
 * Gate for the chat delivery bridge (src/lib/chat-handler.js, wrapped by
 * netlify/functions/chat.mts). Runs as part of `npm run verify`.
 *
 *   1. The handler guards the door: POST only, an allowed Origin, and a message
 *      that is present and at most 500 characters.
 *   2. The handler against a fake n8n: forwards exactly once with the shared
 *      secret header and the message plus session id, streams the answer, and
 *      reports a 502 with the handoff when n8n is unreachable or misconfigured.
 *   3. The stream normalises n8n's newline delimited JSON into the widget's SSE
 *      contract: thinking, then item chunks, then one meta, then end.
 *   4. The question cache stores only clean ends: a dying stream keeps the
 *      partial under the session key, never under the question cache key.
 */
import { handleChat } from '../src/lib/chat-handler.js';

const errors = [];
const fail = (m) => errors.push(m);
const notes = [];

const URL_N8N = 'https://n8n.invalid/webhook/big-rag-chat';
const SECRET = 'test-secret';

function makeFetch(plan) {
  const calls = [];
  const impl = async (url, init) => {
    calls.push({ url, init });
    const next = plan[Math.min(calls.length - 1, plan.length - 1)];
    if (next === 'network') throw new Error('down');
    if (next === 'stream') {
      const meta = { citations: ['https://insure-big.com'], intent: 'info', refused: false, sessionId: 'abc' };
      const ndjson = [
        '{"type":"begin","event":"begin"}',
        '{"type":"item","content":"I","metadata":{"nodeName":"Agent"}}',
        '{"type":"item","content":" can help","metadata":{"nodeName":"Agent"}}',
        JSON.stringify({ type: 'item', content: JSON.stringify(meta), metadata: { nodeName: 'Respond' } }),
        '{"type":"end","metadata":{"nodeName":"Respond"}}',
      ].join('\n');
      return new Response(ndjson, { status: 200, headers: { 'Content-Type': 'application/x-ndjson' } });
    }
    if (next === 'refusal') {
      const meta = { answer: 'I cannot advise on that. Please call the office.', citations: [], intent: 'info', refused: true, sessionId: 'abc' };
      const ndjson = [
        '{"type":"begin","event":"begin"}',
        JSON.stringify({ type: 'item', content: JSON.stringify(meta), metadata: { nodeName: 'Respond refusal' } }),
        '{"type":"end","metadata":{"nodeName":"Respond refusal"}}',
      ].join('\n');
      return new Response(ndjson, { status: 200, headers: { 'Content-Type': 'application/x-ndjson' } });
    }
    if (next === 'die') {
      // The upstream sends part of an answer, then the connection dies before
      // the brain's end event. The bridge must end the stream cleanly for the
      // widget, but the question cache must not store the partial.
      const meta = { citations: ['https://insure-big.com'], intent: 'info', refused: false, sessionId: 'abc' };
      const ndjson = [
        '{"type":"begin","event":"begin"}',
        '{"type":"item","content":"I","metadata":{"nodeName":"Agent"}}',
        '{"type":"item","content":" can help","metadata":{"nodeName":"Agent"}}',
        JSON.stringify({ type: 'item', content: JSON.stringify(meta), metadata: { nodeName: 'Respond' } }),
      ].join('\n');
      const stream = new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(ndjson));
          // The death lands after the chunk is delivered, like a real network
          // drop mid stream, not before the consumer ever reads.
          setTimeout(() => controller.error(new Error('upstream died')), 0);
        },
      });
      return new Response(stream, { status: 200, headers: { 'Content-Type': 'application/x-ndjson' } });
    }
    return new Response('{}', { status: next });
  };
  return { impl, calls };
}

const post = (body, { origin = 'https://insure-big.com', method = 'POST' } = {}) =>
  new Request('https://insure-big.com/api/chat', {
    method,
    headers: origin ? { Origin: origin } : {},
    body: method === 'GET' ? undefined : body,
  });

const run = async (req, plan = ['stream'], extra = {}) => {
  const f = makeFetch(plan);
  const res = await handleChat(req, {
    webhookUrl: URL_N8N, webhookSecret: SECRET, fetchImpl: f.impl, log: () => {}, ...extra,
  });
  return { res, calls: f.calls };
};

function parseSse(text) {
  const events = [];
  for (const line of text.split('\n')) {
    const s = line.trim();
    if (s.startsWith('data: ')) events.push(JSON.parse(s.slice(6)));
  }
  return events;
}

// ── 1. The door ───────────────────────────────────────────────────────────────
{
  const get = await run(post(null, { method: 'GET' }));
  if (get.res.status !== 405) fail(`GET must get 405, got ${get.res.status}`);

  const wrongOrigin = await run(post('{"message":"hi"}', { origin: 'https://evil.example' }));
  if (wrongOrigin.res.status !== 403 || wrongOrigin.calls.length) fail('another origin must get 403 and never reach n8n');
  const noOrigin = await run(post('{"message":"hi"}', { origin: '' }));
  if (noOrigin.res.status !== 403 || noOrigin.calls.length) fail('a request with no origin must get 403');

  const badJson = await run(post('not json'));
  if (badJson.res.status !== 400) fail(`bad JSON must get 400, got ${badJson.res.status}`);

  const empty = await run(post('{"message":"   "}'));
  if (empty.res.status !== 400 || empty.calls.length) fail('an empty message must get 400 and not be forwarded');

  const tooLong = await run(post(JSON.stringify({ message: 'x'.repeat(501) })));
  if (tooLong.res.status !== 400 || tooLong.calls.length) fail('a message over 500 characters must get 400 and not be forwarded');
}

// ── 2. Forwarding and failure handling ───────────────────────────────────────
{
  const noEnv = await run(post('{"message":"hi"}'), ['stream'], { webhookUrl: '', webhookSecret: '' });
  const noEnvBody = await noEnv.res.json().catch(() => ({}));
  if (noEnv.res.status !== 502 || noEnvBody.ok !== false || noEnv.calls.length) fail('missing configuration must get 502 and not be forwarded');

  const upstream = await run(post('{"message":"hi"}'), [500]);
  const upstreamBody = await upstream.res.json().catch(() => ({}));
  if (upstream.res.status !== 502 || upstreamBody.ok !== false || upstream.calls.length !== 1) fail(`n8n down must get 502 (got ${upstream.res.status})`);

  const network = await run(post('{"message":"hi"}'), ['network']);
  if (network.res.status !== 502 || network.calls.length !== 1) fail('a network error must get 502');
}

// ── 3. The stream ─────────────────────────────────────────────────────────────
{
  const ok = await run(post('{"message":"How much does general liability insurance cost?","sessionId":"abc"}'));
  if (ok.res.status !== 200) fail(`a good question must stream with 200, got ${ok.res.status}`);
  if ((ok.res.headers.get('content-type') ?? '') !== 'text/event-stream; charset=utf-8') fail('the stream must be text/event-stream');
  if (ok.calls.length !== 1) fail(`a good question must forward once, got ${ok.calls.length} calls`);
  else {
    const c = ok.calls[0];
    if (c.url !== URL_N8N) fail('the answer must go to the chat webhook URL');
    if (c.init.headers['X-Chat-Secret'] !== SECRET) fail('the shared secret header is missing');
    if (c.init.headers['Accept'] !== 'text/event-stream') fail('the upstream call must ask for text/event-stream');
    const sent = JSON.parse(c.init.body);
    if (sent.message !== 'How much does general liability insurance cost?') fail('the message was not forwarded');
    if (sent.sessionId !== 'abc') fail('the session id was not forwarded');
  }

  const raw = await ok.res.text();
  const events = parseSse(raw);
  if (events[0]?.type !== 'thinking') fail(`the stream must open with thinking, got ${JSON.stringify(events[0])}`);
  if (events[1]?.type !== 'item' || events[1]?.content !== 'I') fail('the first answer chunk is missing');
  if (events[2]?.type !== 'item' || events[2]?.content !== ' can help') fail('the second answer chunk is missing');
  const meta = events[3];
  if (meta?.type !== 'meta') fail(`the meta event is missing, got ${JSON.stringify(meta)}`);
  else {
    if (!meta.citations || meta.citations[0] !== 'https://insure-big.com') fail('the meta must carry the citations');
    if (meta.intent !== 'info' || meta.refused !== false) fail('the meta must carry the intent and refusal flag');
    if (meta.sessionId !== 'abc') fail('the meta must echo the session id');
  }
  if (events[4]?.type !== 'end') fail('the stream must close with end');

  if (raw.includes(SECRET)) fail('the shared secret must never appear in the response');
}

// ── 4. The refusal ─────────────────────────────────────────────────────────────
{
  const ref = await run(post('{"message":"quote me a price"}'), ['refusal']);
  if (ref.res.status !== 200) fail(`a refusal must stream with 200, got ${ref.res.status}`);
  const raw = await ref.res.text();
  const events = parseSse(raw);
  if (events[0]?.type !== 'thinking') fail('the refusal stream must open with thinking');
  if (events[1]?.type !== 'item' || events[1]?.content !== 'I cannot advise on that. Please call the office.') fail('the refusal text must arrive as an item');
  if (events[2]?.type !== 'meta') fail('the refusal meta is missing');
  else {
    if (events[2].refused !== true) fail('the refusal meta must carry refused true');
    if (events[2].answer !== undefined) fail('the refusal meta must not carry the answer again');
    if (events[2].sessionId !== 'abc') fail('the refusal meta must echo the session id');
  }
  if (events[3]?.type !== 'end') fail('the refusal stream must close with end');
}

// ── 5. The question cache stores only clean ends ──────────────────────────────
{
  const mkStore = () => {
    const writes = [];
    return {
      writes,
      async get() {
        return null;
      },
      async setJSON(key, value) {
        writes.push({ key, value });
      },
    };
  };

  // A clean stream: the session store and the question cache both get the answer.
  {
    const store = mkStore();
    const ok = await run(post('{"message":"How much does general liability insurance cost?","sessionId":"abc"}'), ['stream'], { store });
    if (ok.res.status !== 200) fail('the clean stream must answer with 200');
    await ok.res.text(); // drive the stream so the persist callbacks run
    const sessionWrite = store.writes.find((w) => w.key === 'chat:abc');
    if (!sessionWrite || !Array.isArray(sessionWrite.value) || sessionWrite.value[0]?.answer !== 'I can help') {
      fail('the clean stream must store the answer under the session key');
    }
    const cacheWrite = store.writes.find((w) => w.key.startsWith('chatcache:v18:'));
    if (!cacheWrite || cacheWrite.value.answer !== 'I can help') {
      fail('the clean stream must store the complete answer under the question cache key');
    }
  }

  // A stream that dies mid answer: the session store keeps the partial (recovery),
  // but the question cache must never see it (no truncated answers for 24 hours).
  {
    const store = mkStore();
    const died = await run(post('{"message":"How much does general liability insurance cost?","sessionId":"abc"}'), ['die'], { store });
    if (died.res.status !== 200) fail(`a dying upstream must still stream with 200, got ${died.res.status}`);
    await died.res.text(); // drive the stream so the persist callbacks run
    const sessionWrite = store.writes.find((w) => w.key === 'chat:abc');
    if (!sessionWrite || !Array.isArray(sessionWrite.value) || sessionWrite.value[0]?.answer !== 'I can help') {
      fail('a dying stream must keep the partial under the session key for recovery');
    }
    const cacheWrite = store.writes.find((w) => w.key.startsWith('chatcache:v18:'));
    if (cacheWrite) fail('a dying stream must never write the question cache key');
  }
}

if (errors.length) {
  console.error(`\n✗  ${errors.length} error(s) in the chat bridge:`);
  for (const e of errors) console.error(`   • ${e}`);
  process.exit(1);
}
console.log('\n✓  Chat bridge is valid.');
notes.push('origin check, message cap, secret header, stream normalisation (thinking, item, meta, end), the 502 handoff, and the clean-end cache gate');
for (const n of notes) console.log(`   • ${n}`);
