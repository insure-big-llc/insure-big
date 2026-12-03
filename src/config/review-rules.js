/**
 * Which Google reviewers are agency staff.
 *
 * Their reviews stay on Google but are never shown on the site or marked up as
 * customer reviews: Google's structured data policy prohibits marking up reviews
 * that are not from genuine customers. Confirmed by the client on 2026-12-03.
 *
 * Plain ESM with no imports, so the build scripts, the gate and the pages all
 * use this one list. Add a name here to hide that reviewer everywhere.
 * Names are matched whole, ignoring case and extra spaces. "bret" alone also
 * matches, because a reviewer may sign in with only a first name.
 */
export const STAFF_REVIEWERS = [
  'Ashley Neugebauer',
  'Pete Carroll',
  'Dillon Schallenberg',
  'Bret Ballentine',
  'Bret',
];

const norm = (s) => String(s ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
const STAFF_SET = new Set(STAFF_REVIEWERS.map(norm));

/** True when the reviewer name is on the staff list. */
export function isStaffReviewer(name) {
  return STAFF_SET.has(norm(name));
}
