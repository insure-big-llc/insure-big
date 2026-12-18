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
 *   1. The avatar renders and the panel opens with the welcome state.
 *   2. The launcher hides while the panel is open and returns on close.
 *   3. An answered question reveals gradually (the widget typewriter, never
 *      one instant blob) and shows Sources links.
 *   4. A greeting gets a friendly welcome, not a refusal (the disclosure
 *      lives in the widget header).
 *   5. "what will my premium be" refuses with the phones (compliance).
 *   6. "What is the coverage of auto insurance" ANSWERS with sources (the
 *      coverage label no longer refuses informational questions).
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
  const before = await assistantBubbles(page).count();
  await page.locator('.bigc-input').fill(text);
  await page.locator('.bigc-send').click();
  await page.waitForFunction(
    (n) => document.querySelectorAll('.bigc-msg-assistant').length > n,
    before,
    { timeout: 60000 },
  );
  // Wait for the commit: the send button re-enables once the exchange is done,
  // so the bubble we read is the finished message, not the typing draft.
  await page.waitForFunction(
    () => {
      const btn = document.querySelector('.bigc-send');
      return btn && !btn.hasAttribute('disabled');
    },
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
