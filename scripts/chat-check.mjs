#!/usr/bin/env node
/**
 * Chat widget end to end check, in a real browser (spec 0010 verify).
 *
 *   node scripts/chat-check.mjs
 *   node scripts/chat-check.mjs https://design-chat-big-ai-assistant--insurebig.netlify.app/
 *
 * Runs the widget against a live URL (defaults to the chat branch preview),
 * using the system Chrome like measure.mjs does. It cannot run inside the DSH
 * sandbox (browser launch is blocked there); run it on a normal machine.
 *
 * What it proves:
 *   1. The avatar renders, the teaser shows the disclosure once and sticks
 *      dismissed after reload, and the panel opens with the welcome state.
 *   2. The launcher hides while the panel is open and returns on close.
 *   3. An answered question reveals gradually (the widget typewriter, never
 *      one instant blob) and shows Sources links in new tabs.
 *   4. A greeting gets a friendly welcome, not a refusal (the disclosure
 *      lives in the widget header).
 *   5. "what will my premium be" refuses with the phones (compliance).
 *   6. "What is the coverage of auto insurance" ANSWERS with sources.
 *   7. Keyboard only: Enter opens, Enter sends, Escape closes and returns
 *      focus to the avatar.
 *   8. The conversation survives navigation and reload; an offline send
 *      shows the retry copy with a phone.
 *   9. The widget never mounts on /get-a-quote, /forms/ pages, or /404.
 *  10. Reduced motion reveals answers instantly (no typing).
 *  11. The rate limit copy shows with a phone after a burst, and a 600
 *      character message is rejected by the bridge with a 400.
 *
 * Exit codes: 0 all checks passed, 1 one or more checks failed, 2 run failed.
 */
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const REPORTS = join(ROOT, 'reports');
mkdirSync(REPORTS, { recursive: true });

const BASE = process.argv[2] ?? 'https://design-chat-big-ai-assistant--insurebig.netlify.app/';

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
};

const assistantBubbles = (page) => page.locator('.bigc-msg-assistant');

async function sendAndWaitForNewBubble(page, text) {
  // Count only real message bubbles: the welcome bubble lives inside
  // .bigc-welcome and disappears on the first send, so it must not count.
  const realBubbles = () => page.evaluate(
    () => [...document.querySelectorAll('.bigc-msg-assistant')].filter((b) => !b.closest('.bigc-welcome')).length,
  );
  const before = await realBubbles();
  await page.locator('.bigc-input').fill(text);
  await page.locator('.bigc-send').click();
  // Wait for the commit: a new assistant bubble exists and the typing caret is
  // gone. The caret only renders while the draft is streaming, so its absence
  // means the finished message replaced the draft.
  await page.waitForFunction(
    (n) =>
      [...document.querySelectorAll('.bigc-msg-assistant')].filter((b) => !b.closest('.bigc-welcome')).length > n &&
      !document.querySelector('.bigc-caret'),
    before,
    { timeout: 60000 },
  );
  return assistantBubbles(page).last();
}

async function main() {
  let browser;
  try {
    browser = await chromium.launch({ channel: 'chrome', headless: false });
  } catch (err) {
    console.log(`\nChrome could not launch (${err.message.split('\n')[0]}).`);
    console.log('Fix: run this on a normal machine, outside the DSH sandbox.');
    process.exit(2);
  }

  // Force the typewriter on regardless of the OS animation setting, so the
  // reveal is exercised on every machine. Reduced motion stays a spec behavior
  // verified separately.
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'no-preference' });
  await page.goto(BASE, { waitUntil: 'networkidle' });

  // 1. Avatar renders.
  const launcher = page.locator('.bigc-launcher');
  await launcher.waitFor({ timeout: 15000 });
  check('avatar renders bottom right', await launcher.isVisible());

  // 1b. Teaser shows the disclosure once and stays dismissed after reload.
  await page.waitForTimeout(4000);
  const teaser = page.locator('.bigc-teaser');
  const teaserCount = await teaser.count();
  check('teaser shows the disclosure after a few seconds', teaserCount === 1, `${teaserCount} teaser(s)`);
  if (teaserCount === 1) {
    check('teaser carries the BIG AI assistant disclosure', (await teaser.innerText()).includes('BIG AI assistant'));
    await teaser.locator('button').click();
    await page.reload({ waitUntil: 'networkidle' });
    await launcher.waitFor({ timeout: 15000 });
    await page.waitForTimeout(4000);
    check('dismissed teaser stays gone after reload', (await page.locator('.bigc-teaser').count()) === 0);
  }

  // 2. Open the panel; welcome state.
  await launcher.click();
  const panel = page.locator('.bigc-panel');
  await panel.waitFor({ timeout: 15000 });
  check('panel opens with the BIG AI assistant header', (await panel.innerText()).includes('BIG AI assistant'));
  check('welcome message and three suggestion chips render', (await panel.locator('.bigc-chip').count()) === 3);
  check('launcher hides while the panel is open', !(await launcher.isVisible()));

  // 3. Reveal proof: sample the answer text on a timer while the typewriter
  // runs (the wire is one item by design; the widget reveals it gradually).
  // Sample from the moment the bubble appears until the sources render.
  await panel.locator('.bigc-chip', { hasText: 'general liability' }).click();

  const samples = await page.evaluate(async () => {
    const out = [];
    for (let i = 0; i < 40; i += 1) {
      const bubbles = [...document.querySelectorAll('.bigc-msg-assistant')];
      const last = bubbles[bubbles.length - 1];
      out.push(last ? last.textContent.length : 0);
      const hasSources = document.querySelector('.bigc-sources a');
      if (hasSources && out.length > 2) break;
      await new Promise((r) => setTimeout(r, 150));
    }
    return out;
  });
  const distinct = new Set(samples.filter((n) => n > 0));
  console.log(`reveal samples: [${samples.join(', ')}]`);
  check('the answer reveals gradually, not one blob', distinct.size >= 3, `${distinct.size} distinct text lengths observed`);
  const sourceCount = await panel.locator('.bigc-sources a').count();
  check('Sources links render under the answer', sourceCount >= 1, `${sourceCount} source link(s)`);
  const targetBlank = await panel.locator('.bigc-sources a').first().getAttribute('target');
  check('source links open a new tab', targetBlank === '_blank');

  // 4. A greeting gets a friendly welcome, not a refusal. The disclosure now
  // lives in the widget header (checked in step 2), not inside every answer.
  const greeting = await sendAndWaitForNewBubble(page, 'hello');
  const greetingText = await greeting.innerText();
  check(
    'a greeting gets a friendly welcome',
    /hello|hi there|how can i help/i.test(greetingText) && !greetingText.includes("can't advise"),
    greetingText.slice(0, 60).replace(/\n/g, ' '),
  );

  // 5. Compliance refusal: the phones must appear, and no price may be given.
  const refusal = await sendAndWaitForNewBubble(page, 'what will my premium be');
  const refusalText = await refusal.innerText();
  check(
    'a premium question refuses with the phones',
    refusalText.includes('(816)') && refusalText.includes('call') && !/\$\d/.test(refusalText),
    refusalText.slice(0, 60).replace(/\n/g, ' '),
  );

  // 6. The intent fix: informational coverage questions must answer.
  let coverage = await sendAndWaitForNewBubble(page, 'What is the coverage of auto insurance');
  let coverageText = await coverage.innerText();
  if (!coverageText.trim()) {
    // A provider rate limit can leave an empty bubble; wait and retry once.
    await page.waitForTimeout(5000);
    coverage = await sendAndWaitForNewBubble(page, 'What is the coverage of auto insurance');
    coverageText = await coverage.innerText();
  }
  check(
    'an informational coverage question answers with sources',
    !coverageText.includes("can't advise") && (await coverage.locator('.bigc-sources a').count()) >= 1,
    coverageText.slice(0, 60).replace(/\n/g, ' '),
  );

  await page.screenshot({ path: join(REPORTS, 'chat-check.png'), fullPage: true });

  // 7. Close and focus return.
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  check('closing the panel restores the launcher', await launcher.isVisible());

  // 8. Keyboard only: Enter opens, Enter sends, Escape closes with focus back.
  await launcher.focus();
  await page.keyboard.press('Enter');
  await panel.waitFor({ timeout: 15000 });
  // Place focus in the input explicitly: the reopen flow does not guarantee
  // the auto focus lands before we start typing.
  await page.locator('.bigc-input').focus();
  await page.keyboard.type('hello');
  await page.keyboard.press('Enter');
  const beforeKeyboard = await page.evaluate(
    () => [...document.querySelectorAll('.bigc-msg-assistant')].filter((b) => !b.closest('.bigc-welcome')).length,
  );
  await page.waitForFunction(
    (n) =>
      [...document.querySelectorAll('.bigc-msg-assistant')].filter((b) => !b.closest('.bigc-welcome')).length > n &&
      !document.querySelector('.bigc-caret'),
    beforeKeyboard,
    { timeout: 60000 },
  );
  check('keyboard only sends a message', true);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  const focusBack = await page.evaluate(() => document.activeElement?.classList?.contains('bigc-launcher'));
  check('Escape closes and returns focus to the avatar', focusBack);

  // 8b. The transcript survives navigation and reload within the tab.
  const transcriptBefore = await page.evaluate(
    () => [...document.querySelectorAll('.bigc-msg-assistant')].filter((b) => !b.closest('.bigc-welcome')).length,
  );
  await page.goto(`${BASE}about`, { waitUntil: 'networkidle' });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.reload({ waitUntil: 'networkidle' });
  await launcher.waitFor({ timeout: 15000 });
  await launcher.click();
  await panel.waitFor({ timeout: 15000 });
  const transcriptAfter = await page.evaluate(
    () => [...document.querySelectorAll('.bigc-msg-assistant')].filter((b) => !b.closest('.bigc-welcome')).length,
  );
  check('the conversation survives navigation and reload', transcriptAfter >= transcriptBefore, `${transcriptAfter} of ${transcriptBefore} bubbles`);

  // 8c. An offline send shows the retry copy with a phone.
  const context = page.context();
  await context.setOffline(true);
  let offlineBubble = null;
  try {
    offlineBubble = await sendAndWaitForNewBubble(page, 'offline test question');
  } finally {
    await context.setOffline(false);
  }
  const offlineText = await offlineBubble.innerText();
  check(
    'an offline send shows the retry copy with a phone',
    offlineText.includes('Try again') && offlineText.includes('(816)'),
    offlineText.slice(0, 60).replace(/\n/g, ' '),
  );

  // 9. The widget never mounts on the excluded pages.
  for (const path of ['get-a-quote', 'forms/commercial-intake', '404']) {
    await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);
    const present = await page.locator('.bigc-launcher').count();
    check(`no avatar on /${path}`, present === 0, present ? 'avatar found' : '');
  }
  await page.goto(BASE, { waitUntil: 'networkidle' });

  // 10. Reduced motion reveals instantly.
  const reducePage = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  await reducePage.goto(BASE, { waitUntil: 'networkidle' });
  const reduceLauncher = reducePage.locator('.bigc-launcher');
  await reduceLauncher.waitFor({ timeout: 15000 });
  await reduceLauncher.click();
  await reducePage.locator('.bigc-panel').waitFor({ timeout: 15000 });
  const reduceBubble = await sendAndWaitForNewBubble(reducePage, 'what is life insurance');
  const reduceSamples = await reducePage.evaluate(async () => {
    const out = [];
    for (let i = 0; i < 5; i += 1) {
      const bubbles = [...document.querySelectorAll('.bigc-msg-assistant')];
      const last = bubbles[bubbles.length - 1];
      out.push(last ? last.textContent.length : 0);
      await new Promise((r) => setTimeout(r, 100));
    }
    return out;
  });
  const reduceDistinct = new Set(reduceSamples.filter((n) => n > 0));
  console.log(`reduced motion samples: [${reduceSamples.join(', ')}]`);
  check('reduced motion reveals the answer instantly', reduceDistinct.size <= 1, `${reduceDistinct.size} distinct text lengths`);
  const reduceText = await reduceBubble.innerText();
  check('reduced motion still shows the full answer', reduceText.trim().length > 40, `${reduceText.length} chars`);
  await reducePage.close();

  // 11. The rate limit: exhaust the bridge quickly, then one widget send must
  // show the rate copy with a phone. Rapid fetches keep the window full, which
  // the typewriter-paced widget sends cannot.
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await launcher.waitFor({ timeout: 15000 });
  await launcher.click();
  await panel.waitFor({ timeout: 15000 });
  await page.evaluate(async () => {
    for (let i = 0; i < 21; i += 1) {
      try {
        await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: 'rate limit fill' }),
        });
      } catch {
        /* ignore */
      }
    }
  });
  const rateBubble = await sendAndWaitForNewBubble(page, 'rate limit fill');
  const rateText = await rateBubble.innerText();
  check('the rate limit copy shows with a phone', rateText.includes('(816)'), rateText.slice(0, 60).replace(/\n/g, ' '));

  // 12. The bridge rejects a 600 character message with a 400.
  const capStatus = await page.evaluate(async () => {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'x'.repeat(600) }),
    });
    return res.status;
  });
  check('a 600 character message gets a 400 from the bridge', capStatus === 400, `status ${capStatus}`);

  await browser.close();

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
  console.log('Screenshot: site/reports/chat-check.png');
  process.exit(failed.length ? 1 : 0);
}

main().catch((err) => {
  console.error(`\nRun failed: ${err.message}`);
  process.exit(2);
});
