/**
 * The BIG chat panel, built with Preact's hyperscript API (no JSX transform
 * needed, so the module is a plain .ts file). Spec 0010.
 *
 * This module is only ever loaded through the bootstrap's dynamic import, so
 * the Preact bundle never ships with a page. The panel owns the stream state
 * machine, the transcript persistence, the failure copy, and the accessibility
 * behavior (focus, Esc, the polite live region).
 */
import { h, render } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import '../../styles/chat-widget-panel.css';
import { postChat, mapCitations, type Citation, type MetaEvent } from './stream';
import {
  loadMessages,
  loadSessionId,
  saveMessages,
  saveSessionId,
  isDisclosed,
  markDisclosed,
  type StoredMessage,
} from './storage';

const CAP = 500;
const PLACEHOLDER = 'Ask about coverage, office hours, or anything on the site.';
const WELCOME = "Hi, I'm the BIG AI assistant. Ask me about the coverage on this site, office hours, and more.";
const SUGGESTIONS = [
  'What do you cover?',
  'What are your office hours?',
  'What is general liability insurance?',
];

const COPY = {
  cap: 'That message is too long. Keep it under 500 characters.',
  rate: 'You are asking faster than I can type. Give me a moment, then try again.',
  outage: 'I could not reach the assistant. Please try again.',
  drop: 'The connection dropped. Try again when you are ready.',
  dropNoSources: 'The connection dropped before the sources loaded.',
};

/**
 * Progressive reveal: the received answer is shown gradually, like a person
 * typing, even when the network delivers it in one piece. Kept honest: the
 * full text is always revealed, and reduced motion reveals it instantly.
 */
const REVEAL_TICK_MS = 30;
const REVEAL_CHARS_PER_TICK = 18;
/** A short thinking pause before the typewriter starts, like real assistants. */
const REVEAL_PAUSE_MS = 600;
const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

type Phase = 'idle' | 'thinking' | 'streaming';

interface PanelProps {
  phone: string;
  onClose: () => void;
}

function iconChat() {
  return h('svg', {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }, h('path', {
    d: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 0 1-1.4-4.6 8.5 8.5 0 0 1 8.5-8.5h.5a8.5 8.5 0 0 1 8.5 9.3Z',
  }));
}

function iconX() {
  return h('svg', {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    'aria-hidden': 'true',
  }, h('path', { d: 'M6 6l12 12M18 6L6 18' }));
}

function iconSend() {
  return h('svg', {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }, h('path', { d: 'M12 19V5M5 12l7-7 7 7' }));
}

function ThinkingDots() {
  return h(
    'div',
    { class: 'bigc-thinking', role: 'status', 'aria-label': 'The assistant is thinking' },
    h('i', {}),
    h('i', {}),
    h('i', {}),
    h('span', { class: 'bigc-thinking-static' }, 'Thinking…'),
  );
}

function Sources({ citations }: { citations: Citation[] }) {
  if (!citations.length) return null;
  return h(
    'div',
    { class: 'bigc-sources' },
    h('span', {}, 'Sources'),
    ...citations.map((c) =>
      h(
        'a',
        { href: c.url, target: '_blank', rel: 'noopener noreferrer' },
        c.title,
      ),
    ),
  );
}

/** Render assistant text with https links turned into real clickable links. */
function renderRich(text: string) {
  // The model is asked for plain text, but scrub any stray markdown emphasis
  // so asterisks never show up or leak into a link.
  const clean = text
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/__/g, '')
    .replace(/_/g, '');
  const parts = clean.split(/(https?:\/\/[^\s)"'<>*]+)/g);
  return parts.map((part, i) => {
    if (/^https?:\/\//.test(part)) {
      const url = part.replace(/[.,;]+$/, '');
      return h('a', { key: i, href: url, target: '_blank', rel: 'noopener noreferrer', class: 'bigc-link' }, url);
    }
    return part;
  });
}

/** The disclosure is shown once per tab, prepended to the first assistant message. */
function withDisclosure(text: string): string {
  if (!text || isDisclosed()) return text;
  markDisclosed();
  return `I'm the BIG AI assistant, here to answer your questions.\n\n${text}`;
}

function Message({
  msg,
  index,
  onRetry,
}: {
  msg: StoredMessage;
  index: number;
  onRetry: (index: number) => void;
}) {
  const isUser = msg.role === 'user';
  return h(
    'div',
    { class: isUser ? 'bigc-msg bigc-msg-user' : 'bigc-msg bigc-msg-assistant' },
    isUser ? msg.text : renderRich(msg.text),
    msg.state === 'failed' && h('div', { class: 'bigc-note' }, msg.note ?? COPY.drop),
    msg.state === 'failed' && h('button', {
      class: 'bigc-retry',
      type: 'button',
      onClick: () => onRetry(index),
    }, 'Try again'),
    !isUser && h(Sources, { citations: msg.citations }),
  );
}

function Panel({ phone, onClose }: PanelProps) {
  const [messages, setMessages] = useState<StoredMessage[]>(() => loadMessages());
  const [input, setInput] = useState('');
  const [phase, setPhase] = useState<Phase>('idle');
  const [liveText, setLiveText] = useState('');
  const [displayedText, setDisplayedText] = useState('');
  const [liveCitations, setLiveCitations] = useState<Citation[]>([]);
  const [liveFailed, setLiveFailed] = useState(false);
  const [liveNote, setLiveNote] = useState<string | null>(null);

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const liveRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const sessionRef = useRef<string | null>(loadSessionId());
  const messagesRef = useRef(messages);
  const lastPersistRef = useRef(0);
  const gotTextRef = useRef('');
  const displayedLenRef = useRef(0);
  const revealTimerRef = useRef<number | null>(null);
  const pendingCommitRef = useRef<{ final: StoredMessage; announceText: string } | null>(null);
  const sendAtRef = useRef(0);
  const firstTextAtRef = useRef(0);
  const phaseRef = useRef<Phase>('idle');
  phaseRef.current = phase;

  const stopReveal = () => {
    if (revealTimerRef.current !== null) {
      window.clearInterval(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  };

  const startReveal = () => {
    revealTimerRef.current = window.setInterval(() => {
      const target = gotTextRef.current.length;
      displayedLenRef.current = Math.min(target, displayedLenRef.current + REVEAL_CHARS_PER_TICK);
      setDisplayedText(gotTextRef.current.slice(0, displayedLenRef.current));
      if (displayedLenRef.current >= target) {
        stopReveal();
        commitPending();
      }
    }, REVEAL_TICK_MS);
  };

  const ensureReveal = () => {
    if (prefersReducedMotion()) {
      setDisplayedText(gotTextRef.current);
      return;
    }
    if (revealTimerRef.current !== null) return;
    // The pause is measured from the moment the first text arrives, so the
    // thinking dots always hold briefly before the typing starts.
    const base = firstTextAtRef.current || sendAtRef.current;
    const wait = Math.max(0, base + REVEAL_PAUSE_MS - Date.now());
    revealTimerRef.current = window.setTimeout(startReveal, wait);
  };

  messagesRef.current = messages;

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, liveText, phase]);

  const persist = (next: StoredMessage[]) => {
    saveMessages(next);
    setMessages(next);
  };

  const persistPartial = (force = false) => {
    const now = Date.now();
    if (!force && now - lastPersistRef.current < 500) return;
    lastPersistRef.current = now;
    setLiveText((text) => {
      if (!text) return text;
      const draft: StoredMessage = {
        role: 'assistant',
        text,
        citations: [],
        refused: false,
        state: 'failed',
      };
      saveMessages([...messagesRef.current, draft]);
      return text;
    });
  };

  const announce = (text: string) => {
    if (liveRef.current) {
      const trimmed = text.length > 240 ? `${text.slice(0, 240)}…` : text;
      liveRef.current.textContent = trimmed ? `The assistant replied: ${trimmed}` : 'The assistant replied.';
    }
  };

  const finishStream = (final: StoredMessage, announceText: string) => {
    // The wire delivers one item, so the stream ends almost at once. Keep the
    // live bubble and let the typewriter finish before committing, so the
    // reveal is visible instead of being killed in its start pause. Reduced
    // motion commits instantly, as designed.
    pendingCommitRef.current = { final, announceText };
    if (prefersReducedMotion() || displayedLenRef.current >= gotTextRef.current.length) {
      commitPending();
      return;
    }
    if (revealTimerRef.current === null) ensureReveal();
  };

  const commitPending = () => {
    const pending = pendingCommitRef.current;
    if (!pending) return;
    pendingCommitRef.current = null;
    const next = [...messagesRef.current, pending.final];
    persist(next);
    stopReveal();
    setPhase('idle');
    setLiveText('');
    setDisplayedText('');
    setLiveCitations([]);
    setLiveFailed(false);
    setLiveNote(null);
    announce(pending.announceText);
  };

  const run = async (text: string) => {
    const messageId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    const userMsg: StoredMessage = { role: 'user', text, citations: [], refused: false, state: 'done', messageId };
    const withUser = [...messagesRef.current, userMsg];
    persist(withUser);
    setPhase('thinking');
    setLiveText('');
    setLiveCitations([]);
    setLiveFailed(false);
    setLiveNote(null);

    const controller = new AbortController();
    abortRef.current = controller;

    let gotText = '';
    let meta: MetaEvent | null = null;
    stopReveal();
    gotTextRef.current = '';
    displayedLenRef.current = 0;
    firstTextAtRef.current = 0;
    setDisplayedText('');
    sendAtRef.current = Date.now();

    const result = await postChat(
      text,
      sessionRef.current,
      messageId,
      {
        onThinking: () => setPhase('streaming'),
        onItem: (content) => {
          gotText += content;
          gotTextRef.current = gotText;
          if (firstTextAtRef.current === 0) firstTextAtRef.current = Date.now();
          setLiveText(gotText);
          ensureReveal();
          // Save the draft immediately on the first chunk so a page
          // navigation never loses the whole answer.
          persistPartial(gotText.length === content.length);
        },
        onMeta: (m) => {
          meta = m;
          if (m.sessionId) {
            sessionRef.current = m.sessionId;
            saveSessionId(m.sessionId);
          }
        },
      },
      controller.signal,
    );

    if (result.kind === 'done' && meta) {
      finishStream(
        {
          role: 'assistant',
          text: withDisclosure(gotText || 'I have nothing to add.'),
          citations: mapCitations(meta),
          refused: Boolean(meta.refused),
          state: 'done',
        },
        gotText,
      );
      return;
    }

    const failed: StoredMessage = {
      role: 'assistant',
      text: withDisclosure(gotText),
      citations: mapCitations(meta),
      refused: Boolean(meta?.refused),
      state: 'failed',
      note,
    };
    const note = result.error === 'end-no-meta'
      ? COPY.dropNoSources
      : result.error === 'drop' || result.error === 'aborted'
        ? COPY.drop
        : result.error === 'rate'
          ? `${COPY.rate} Or call ${phone}.`
          : result.error === 'cap'
            ? COPY.cap
            : `${COPY.outage} Or call ${phone}.`;
    const next = [...messagesRef.current, failed];
    persist(next);
    stopReveal();
    setPhase('idle');
    setLiveText('');
    setDisplayedText('');
    setLiveCitations([]);
    setLiveFailed(true);
    setLiveNote(note);
    announce(note);
  };

  const send = () => {
    const text = input.trim();
    if (!text || text.length > CAP || phase !== 'idle') return;
    setInput('');
    void run(text);
  };

  const retry = (index: number) => {
    if (phase !== 'idle') return;
    const target = messages[index];
    if (!target) return;
    let text = '';
    for (let i = index - 1; i >= 0; i -= 1) {
      if (messages[i].role === 'user') {
        text = messages[i].text;
        break;
      }
    }
    if (text) void run(text);
  };

  /** Recover an answer that was generated while the visitor was on another page. */
  const recoverPending = async () => {
    const sessionId = sessionRef.current;
    if (!sessionId) return;
    const msgs = messagesRef.current;
    const lastUser = [...msgs].reverse().find((m) => m.role === 'user');
    if (!lastUser || !lastUser.messageId) return;
    const lastUserIdx = msgs.lastIndexOf(lastUser);
    const after = msgs.slice(lastUserIdx + 1);
    if (after.some((m) => m.state === 'done')) return;

    for (let attempt = 0; attempt < 12; attempt += 1) {
      try {
        const res = await fetch(`/api/chat-answers?sessionId=${encodeURIComponent(sessionId)}`);
        if (res.ok) {
          const body = (await res.json()) as {
            answers?: Array<{ messageId?: string; answer?: string; citations?: Array<{ source_url?: string; page_title?: string }>; refused?: boolean }>;
          };
          const found = (body.answers || []).find((a) => a.messageId === lastUser.messageId);
          if (found) {
            const assistant: StoredMessage = {
              role: 'assistant',
              text: withDisclosure(found.answer || ''),
              citations: (found.citations || [])
                .map((c) => ({ title: c.page_title || '', url: c.source_url || '' }))
                .filter((c) => c.url),
              refused: Boolean(found.refused),
              state: 'done',
            };
            const next = [...msgs];
            const draftIdx = next.findIndex((m, i) => i > lastUserIdx && m.role === 'assistant' && m.state === 'failed');
            if (draftIdx >= 0) next.splice(draftIdx, 1);
            next.push(assistant);
            persist(next);
            return;
          }
        }
      } catch {
        /* retry */
      }
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  };

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    // A full page navigation tears the page down without unmount hooks, so
    // save a retry placeholder when leaving mid answer with no text yet.
    const onPageHide = () => {
      if (phaseRef.current !== 'idle' && !gotTextRef.current) {
        const last = messagesRef.current[messagesRef.current.length - 1];
        const isDraft = last?.role === 'assistant' && last?.state === 'failed' && !last?.text;
        if (!isDraft) {
          saveMessages([...messagesRef.current, { role: 'assistant', text: '', citations: [], refused: false, state: 'failed' }]);
        }
      }
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('pagehide', onPageHide);
    void recoverPending();
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('pagehide', onPageHide);
      stopReveal();
      abortRef.current?.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const overCap = input.length > CAP;
  const canSend = phase === 'idle' && input.trim().length > 0 && !overCap;

  return h(
    'div',
    {
      class: 'bigc-panel',
      role: 'dialog',
      'aria-modal': 'false',
      'aria-label': 'BIG AI assistant chat',
    },
    h(
      'div',
      { class: 'bigc-header' },
      h('strong', {}, 'BIG AI assistant'),
      h('button', {
        type: 'button',
        'aria-label': 'Close chat',
        onClick: () => {
          abortRef.current?.abort();
          onClose();
        },
      }, iconX()),
    ),
    h(
      'div',
      {
        class: 'bigc-messages',
        ref: (el: HTMLDivElement | null) => {
          listRef.current = el;
        },
      },
      messages.length === 0 && phase === 'idle' && !liveText && h(
        'div',
        { class: 'bigc-welcome' },
        h('div', { class: 'bigc-msg bigc-msg-assistant' }, WELCOME),
        h(
          'div',
          { class: 'bigc-chips' },
          ...SUGGESTIONS.map((s) =>
            h('button', {
              type: 'button',
              class: 'bigc-chip',
              onClick: () => {
                if (phase === 'idle') void run(s);
              },
            }, s),
          ),
        ),
      ),
      ...messages.map((msg, i) => h(Message, { key: i, msg, index: i, onRetry: retry })),
      phase !== 'idle' && h(ThinkingDots),
      liveText && h(
        'div',
        { class: 'bigc-msg bigc-msg-assistant' },
        renderRich(displayedText),
        phase === 'streaming' && h('span', { class: 'bigc-caret', 'aria-hidden': 'true' }),
        liveFailed && h('div', { class: 'bigc-note' }, liveNote),
        liveFailed && h('button', {
          class: 'bigc-retry',
          type: 'button',
          onClick: () => {
            const lastUser = [...messagesRef.current].reverse().find((m) => m.role === 'user');
            if (lastUser) void run(lastUser.text);
          },
        }, 'Try again'),
        h(Sources, { citations: liveCitations }),
      ),
    ),
    h(
      'div',
      { class: 'bigc-input-row' },
      h(
        'div',
        { class: 'bigc-input-wrap' },
        h('textarea', {
          class: 'bigc-input',
          id: 'big-chat-input',
          name: 'big-chat-input',
          ref: (el: HTMLTextAreaElement | null) => {
            inputRef.current = el;
          },
          rows: 1,
          maxLength: CAP,
          value: input,
          placeholder: PLACEHOLDER,
          'aria-label': 'Your question for the BIG AI assistant',
          onInput: (e: Event) => {
            const el = e.currentTarget as HTMLTextAreaElement;
            el.style.height = 'auto';
            el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
            setInput(el.value);
          },
          onKeyDown: (e: KeyboardEvent) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          },
        }),
        h('button', {
          class: 'bigc-send',
          type: 'button',
          disabled: !canSend,
          'aria-label': 'Send message',
          onClick: send,
        }, iconSend()),
      ),
      h(
        'div',
        { class: 'bigc-meta' },
        h('span', {}, overCap ? `Over the ${CAP} character limit` : `${input.length}/${CAP}`),
        h('span', { class: 'bigc-ai-tag' }, 'AI assistant'),
      ),
    ),
    h('div', {
      class: 'bigc-live',
      ref: (el: HTMLDivElement | null) => {
        liveRef.current = el;
      },
      'aria-live': 'polite',
      'aria-atomic': 'true',
    }),
  );
}

export function mountPanel(container: HTMLElement, phone: string, onClose: () => void): void {
  render(h(Panel, { phone, onClose }), container);
}
