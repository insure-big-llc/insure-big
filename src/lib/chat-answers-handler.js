/**
 * GET /api/chat-answers handler (spec 0010 option C). Returns the answers the
 * bridge stored while the visitor was away, keyed by the chat session, so the
 * widget can recover a reply generated during a page navigation.
 */
import { allowedOrigin } from '../config/forms.js';

const json = (status, body, extra = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });

/**
 * @param {Request} req
 * @param {{ store?: { get?: (k: string, o?: object) => Promise<any> } | null, log?: (o: object) => void }} opts
 */
export async function handleChatAnswers(req, opts = {}) {
  const { store = null, log = (o) => console.log(JSON.stringify(o)) } = opts;

  if (req.method !== 'GET') return json(405, { ok: false, message: 'GET only.' }, { Allow: 'GET' });

  const origin = req.headers.get('origin') || '';
  if (!allowedOrigin(origin)) {
    log({ evt: 'chat-answers', status: 'blocked-origin' });
    return json(403, { ok: false, message: 'Not allowed.' });
  }

  const url = new URL(req.url);
  const sessionId = (url.searchParams.get('sessionId') || '').slice(0, 80);
  if (!sessionId || !store) return json(400, { ok: false, message: 'Missing session.' });

  let answers = [];
  try {
    const data = await store.get(`chat:${sessionId}`, { type: 'json' });
    if (Array.isArray(data)) answers = data;
  } catch {
    /* treat as empty */
  }
  return json(200, { ok: true, answers });
}
