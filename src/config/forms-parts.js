/**
 * Shared building blocks for the form definitions (forms.js, forms-service.js).
 *
 * Pure module: no DOM, no JSON files. The function bundle, the browser script and the
 * verify script all import it.
 *
 * Field options a definition can use (read by QuoteForm.astro and forms.js):
 *   type        text | email | tel | date | textarea | select | radio | checkbox-group
 *               number     digits only (money and counts); `money: true` shows a $ sign
 *               attest     a single required tick box carrying a statement (`text`)
 *               heading    a sub heading inside a step; carries no value
 *   showIf      { field, equals } or { field, in: [...] }: shown, and checked, only when
 *               the other answer matches. A hidden field is never required and is never sent.
 *   compact     lay a Yes/No question out as one line (label left, answer right)
 *   sensitive   kept out of the saved draft and never put in an email (FEIN, date of birth)
 *   pattern     phone | state | zip | year | yearbuilt | fein | dob | date
 *               (yearbuilt is like year but allows the year after next, for a home still being built)
 */

export const address = [
  { name: 'street', label: 'Street address', type: 'text', required: true, autocomplete: 'street-address', maxLength: 120, width: 'full' },
  { name: 'city', label: 'City', type: 'text', required: true, autocomplete: 'address-level2', maxLength: 80, width: 'half' },
  { name: 'state', label: 'State', type: 'text', required: true, autocomplete: 'address-level1', maxLength: 2, width: 'quarter', placeholder: 'MO', pattern: 'state' },
  { name: 'zip', label: 'ZIP code', type: 'text', required: true, autocomplete: 'postal-code', inputmode: 'numeric', maxLength: 10, width: 'quarter', placeholder: '64063', pattern: 'zip' },
];

export const BEST_TIME = ['Morning', 'Midday', 'Afternoon', 'Anytime'];

export const YES_NO = ['Yes', 'No'];

const merge = (base, extra) => ({ ...base, ...extra });

/** A sub heading inside a step. */
export const heading = (label, extra = {}) => merge({ name: `_h_${label}`, label, type: 'heading', width: 'full' }, extra);

/** A text box. */
export const text = (name, label, extra = {}) => merge({ name, label, type: 'text', maxLength: 160, width: 'half' }, extra);

/** A long answer. */
export const area = (name, label, extra = {}) => merge({ name, label, type: 'textarea', maxLength: 1500, width: 'full' }, extra);

/** A whole number or amount. */
export const num = (name, label, extra = {}) =>
  merge({ name, label, type: 'number', inputmode: 'numeric', maxLength: 14, width: 'half' }, extra);

/** An amount in dollars. */
export const money = (name, label, extra = {}) => num(name, label, merge({ money: true, inputmode: 'decimal' }, extra));

/** A Yes or No question, laid out on one line. */
export const yn = (name, label, extra = {}) =>
  merge({ name, label, type: 'radio', options: YES_NO, compact: true, width: 'full' }, extra);

/** A choice from a short list, as a drop down. */
export const pick = (name, label, options, extra = {}) =>
  merge({ name, label, type: 'select', options, placeholder: 'Select one', width: 'half' }, extra);

/** One or more choices from a list. */
export const many = (name, label, options, extra = {}) =>
  merge({ name, label, type: 'checkbox-group', options, width: 'full' }, extra);

/** The condition "this other answer is Yes". */
export const whenYes = (field) => ({ field, equals: 'Yes' });

export const ENTITY_TYPES = ['Sole Proprietorship', 'Partnership', 'LLC', 'Corporation', 'S Corporation', 'Nonprofit', 'Other'];

/** The two contact fields every form that needs a call back carries. */
export const contactFields = (extra = {}) => [
  { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email', inputmode: 'email', maxLength: 120, placeholder: 'you@yourbusiness.com', width: 'half', ...extra.email },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autocomplete: 'tel', inputmode: 'tel', maxLength: 20, placeholder: '(816) 555-0100', pattern: 'phone', width: 'half', ...extra.phone },
];
