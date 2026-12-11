/**
 * The agents who hand out flyers, and the unique code that credits a lead to each of them.
 *
 * How credit works:
 *   - Each agent has a QR code per form. It holds a short address, /q/<target>-<code>, which
 *     redirects to the form with agent=<code> attached (src/config/qr.js, scripts/postbuild.mjs).
 *   - The form sends the code with the lead. The server (src/lib/lead-handler.js) checks it against
 *     this list and tells n8n who the lead is credited to. n8n puts the name in the sheet, the team
 *     email and the AgencyZoom notes, and sends the lead to that agent's own AgencyZoom webhook.
 *   - The code, not the name, is the identity: typing ?agent=dillon credits nobody.
 *
 * Rules:
 *   - A code is 4 characters from the alphabet below (no 0, 1, i, l, o), unique, never reused.
 *   - A retired agent keeps their entry (set active: false), so flyers already out still credit
 *     them. To stop routing their leads, remove their webhook in n8n (see docs/agent-qr.md).
 *   - Webhook addresses are secrets. They live ONLY in the n8n Settings nodes, never here.
 *   - This list is internal. Nobody here is shown on the website: the public team page is
 *     src/content/data/team.json.
 *
 * Pure module (no imports): the Netlify function, the build scripts and the gate all import it.
 */

export const AGENT_CODE_RE = /^[a-hjkmnp-z2-9]{4}$/;

export const AGENTS = [
  { id: 'dillon', name: 'Dillon Schallenberg', code: '7pqr', active: true },
  { id: 'ashley', name: 'Ashley Neugebauer', code: 'j6uu', active: true },
  { id: 'pete', name: 'Pete Carroll', code: 'quf2', active: true },
  { id: 'emma', name: 'Emma Coffey', code: 'ds73', active: true },
  { id: 'owen', name: 'Owen Scoles', code: 'gfuy', active: true },
  { id: 'bret', name: 'Bret Ballentine', code: 'udmj', active: true },
];

/** The agent behind a code, or null. Case and spaces are forgiven; anything else is not an agent. */
export function agentByCode(raw) {
  if (typeof raw !== 'string') return null;
  const code = raw.trim().toLowerCase();
  if (!AGENT_CODE_RE.test(code)) return null;
  return AGENTS.find((a) => a.code === code) ?? null;
}
