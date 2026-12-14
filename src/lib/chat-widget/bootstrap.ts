/**
 * The BIG chat widget bootstrap (spec 0010). Vanilla TypeScript, no framework
 * import at the top level, so the page cost is a tiny module plus its styles.
 * It mounts the branded avatar and the one time teaser, and only loads the
 * Preact panel on first open (dynamic import, never a client:* island).
 *
 * Everything here is created at runtime: no chat markup or copy ever appears
 * in the prerendered HTML.
 */
import '../../styles/chat-widget.css';
import { dismissTeaser, isTeaserDismissed } from './storage';

const TEASER_COPY = "Hi, I am BIG AI assistant, I'm here to answer your question.";
const TEASER_DELAY_MS = 3000;
const LAUNCHER_LABEL = 'Open the BIG AI assistant';

function pageExcluded(): boolean {
  const body = document.body;
  if (body.dataset.noChat === '1') return true;
  const path = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  if (path === '/get-a-quote') return true;
  if (path.startsWith('/forms/')) return true;
  return false;
}

export function initChatWidget(): void {
  if (pageExcluded()) return;

  const phone = document.body.dataset.chatPhone ?? '';

  const root = document.createElement('div');
  root.className = 'bigc-root';

  const launcher = document.createElement('button');
  launcher.type = 'button';
  launcher.className = 'bigc-launcher';
  launcher.setAttribute('aria-label', LAUNCHER_LABEL);
  // Static trusted markup: the image is a repo asset, the strings are constants.
  launcher.innerHTML =
    '<img src="/images/big-logo.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />';

  let teaser: HTMLDivElement | null = null;
  let panelOpen = false;

  const showTeaser = () => {
    if (teaser || panelOpen || isTeaserDismissed()) return;
    teaser = document.createElement('div');
    teaser.className = 'bigc-teaser';
    teaser.innerHTML =
      `<p>${TEASER_COPY}</p>` +
      '<button type="button" aria-label="Dismiss the message"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
    const dismissBtn = teaser.querySelector('button') as HTMLButtonElement;
    const bubble = teaser.querySelector('p') as HTMLParagraphElement;
    dismissBtn.addEventListener('click', () => {
      dismissTeaser();
      teaser?.remove();
      teaser = null;
    });
    bubble.addEventListener('click', openPanel);
    root.prepend(teaser);
  };

  const openPanel = () => {
    if (panelOpen) return;
    panelOpen = true;
    dismissTeaser();
    teaser?.remove();
    teaser = null;
    // The panel replaces the launcher while it is open; the logo returns on close.
    launcher.hidden = true;

    const mount = document.createElement('div');
    mount.className = 'bigc-panel-mount';
    root.prepend(mount);

    void import('./panel').then(({ mountPanel }) => {
      mountPanel(mount, phone, () => {
        panelOpen = false;
        mount.remove();
        launcher.hidden = false;
        launcher.focus();
      });
    });
  };

  launcher.addEventListener('click', openPanel);
  root.append(launcher);
  document.body.append(root);

  window.setTimeout(showTeaser, TEASER_DELAY_MS);
}
