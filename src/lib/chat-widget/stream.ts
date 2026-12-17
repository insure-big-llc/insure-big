/**
 * Stream consumer for the chat bridge (spec 0009 event contract).
 *
 * POSTs to the same origin /api/chat and reads the response body as a stream
 * (EventSource cannot POST). The bridge emits data-only server sent events,
 * one JSON object per `data:` line, blank line separated:
 * thinking, item {content}, meta {citations,intent,refused,sessionId}, end.
 * A clean `end` with no preceding `meta` means the stream died mid answer.
 *
 * Timing diagnostics are logged at console.debug level with the [big-chat]
 * prefix, so the wire behavior is provable from the browser console when
 * verbose logging is enabled.
 */

export interface MetaEvent {
  citations?: Array<{ source_url?: string; page_title?: string }>;
  intent?: string;
  refused?: boolean;
  sessionId?: string;
}

export interface Citation {
  title: string;
  url: string;
}

export interface StreamHandlers {
  onThinking: () => void;
  onItem: (content: string) => void;
  onMeta: (meta: MetaEvent) => void;
}

export interface StreamResult {
  kind: 'done' | 'failed';
  /** The failure message to show, or null when done. */
  error: string | null;
  meta: MetaEvent | null;
}

/** Map the brain's citation objects (source_url, page_title) to {title, url},
 *  deduplicated per page and capped, so section chunks never repeat a link. */
export function mapCitations(meta: MetaEvent | null): Citation[] {
  if (!meta || !Array.isArray(meta.citations)) return [];
  const out: Citation[] = [];
  const seen = new Set<string>();
  for (const c of meta.citations) {
    if (!c || !c.source_url) continue;
    let url = c.source_url;
    if (url.startsWith('/')) url = 'https://insure-big.com' + url;
    const title = c.page_title || url;
    const key = `${url}|${title}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ title, url });
    if (out.length >= 4) break;
  }
  return out;
}

async function readErrorBody(res: Response): Promise<string | null> {
  try {
    const body = (await res.json()) as { message?: string } | null;
    return body && typeof body.message === 'string' ? body.message : null;
  } catch {
    return null;
  }
}

/**
 * Send one message and consume the stream. `onItem` receives each token chunk
 * as it arrives; nothing is buffered or replaced. Resolves when the stream
 * ends, fails, or is aborted (abort resolves with kind 'failed' and the drop
 * copy the caller supplies via onAbortError).
 */
export async function postChat(
  message: string,
  sessionId: string | null,
  messageId: string,
  handlers: StreamHandlers,
  signal: AbortSignal,
): Promise<StreamResult> {
  let res: Response;
  try {
    res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, sessionId, messageId }),
      signal,
    });
  } catch (err) {
    if (signal.aborted) return { kind: 'failed', error: 'aborted', meta: null };
    return { kind: 'failed', error: 'network', meta: null };
  }

  if (!res.ok || res.status !== 200) {
    const status = res.status;
    const upstream = await readErrorBody(res);
    if (status === 429) return { kind: 'failed', error: 'rate', meta: null };
    if (status === 400) return { kind: 'failed', error: 'cap', meta: null };
    return { kind: 'failed', error: upstream ? `outage:${upstream}` : 'outage', meta: null };
  }

  if (!res.body) return { kind: 'failed', error: 'outage', meta: null };

  handlers.onThinking();

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let sawMeta = false;
  let meta: MetaEvent | null = null;
  let sawEnd = false;
  let gotItems = false;
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const log = (label: string, detail = '') =>
    console.debug(`[big-chat] ${label} ${(t0 ? (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0 : 0).toFixed(0)}ms ${detail}`);

  const dispatch = (block: string): void => {
    for (const line of block.split('\n')) {
      if (!line.startsWith('data: ')) continue;
      const payload = line.slice(6).trim();
      if (!payload) continue;
      let obj: { type?: string; content?: string } & MetaEvent;
      try {
        obj = JSON.parse(payload) as { type?: string; content?: string } & MetaEvent;
      } catch {
        continue;
      }
      if (obj.type === 'item' && typeof obj.content === 'string') {
        gotItems = true;
        log('item', `+${obj.content.length} chars`);
        handlers.onItem(obj.content);
      } else if (obj.type === 'meta') {
        sawMeta = true;
        meta = obj;
        log('meta', `refused=${String(Boolean(obj.refused))}`);
        handlers.onMeta(obj);
      } else if (obj.type === 'end') {
        sawEnd = true;
        log('end');
      }
    }
  };

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let splitAt: number;
      while ((splitAt = buffer.indexOf('\n\n')) !== -1) {
        const block = buffer.slice(0, splitAt);
        buffer = buffer.slice(splitAt + 2);
        dispatch(block);
      }
    }
    if (buffer.trim()) dispatch(buffer);
  } catch (err) {
    if (signal.aborted) return { kind: 'failed', error: 'aborted', meta: sawMeta ? meta : null };
    // The bridge closes the stream cleanly on an upstream failure; a raw
    // network error here means the connection dropped mid answer.
    return { kind: 'failed', error: gotItems ? 'drop' : 'outage', meta: sawMeta ? meta : null };
  }

  if (sawEnd && sawMeta) return { kind: 'done', error: null, meta };
  if (sawEnd && !sawMeta) return { kind: 'failed', error: 'end-no-meta', meta: null };
  if (gotItems) return { kind: 'failed', error: 'drop', meta: sawMeta ? meta : null };
  return { kind: 'failed', error: 'outage', meta: null };
}
