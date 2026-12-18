/**
 * Browser storage for the BIG chat widget (spec 0010 data model).
 *
 * sessionStorage: the brain session id and the tab transcript (capped at the
 * last 50 messages, oldest dropped first). localStorage: the one time teaser
 * flag. Every read and write degrades to a memory fallback when storage is
 * blocked (private browsing), so the widget still works, just with less memory.
 */

export interface Citation {
  title: string;
  url: string;
}

export interface StoredMessage {
  role: 'user' | 'assistant';
  text: string;
  citations: Citation[];
  refused: boolean;
  state: 'done' | 'failed';
  /** The per question id the bridge stores answers under, for recovery. */
  messageId?: string;
  /** The specific failure note (rate, outage, drop); falls back to the drop copy. */
  note?: string;
}

const SESSION_KEY = 'big-chat-session';
const MESSAGES_KEY = 'big-chat-messages';
const DISCLOSED_KEY = 'big-chat-disclosed';
const MAX_MESSAGES = 50;

const memory = new Map<string, string>();

function read(store: 'session' | 'local', key: string): string | null {
  try {
    const raw = (store === 'session' ? sessionStorage : localStorage).getItem(key);
    return raw;
  } catch {
    return memory.get(key) ?? null;
  }
}

function write(store: 'session' | 'local', key: string, value: string): void {
  try {
    (store === 'session' ? sessionStorage : localStorage).setItem(key, value);
  } catch {
    memory.set(key, value);
  }
}

export function loadSessionId(): string | null {
  return read('session', SESSION_KEY);
}

export function saveSessionId(id: string): void {
  write('session', SESSION_KEY, id);
}

export function loadMessages(): StoredMessage[] {
  try {
    const raw = read('session', MESSAGES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(-MAX_MESSAGES);
  } catch {
    return [];
  }
}

export function saveMessages(messages: StoredMessage[]): void {
  const capped = messages.slice(-MAX_MESSAGES);
  try {
    write('session', MESSAGES_KEY, JSON.stringify(capped));
  } catch {
    // The transcript is best effort; losing it never breaks the chat.
  }
}

export function isTeaserDismissed(): boolean {
  return read('local', 'big-chat-teaser-dismissed') === '1';
}

export function dismissTeaser(): void {
  write('local', 'big-chat-teaser-dismissed', '1');
}

/** The AI disclosure is prepended to the first assistant message of the tab only. */
export function isDisclosed(): boolean {
  return read('session', DISCLOSED_KEY) === '1';
}

export function markDisclosed(): void {
  write('session', DISCLOSED_KEY, '1');
}
