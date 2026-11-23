/**
 * The service forms: the Jotforms moved onto the site. Same engine as the two quote
 * forms (forms.js), same /api/lead handler, same n8n workflow.
 *
 * Each form is reached by its own page (/forms/<id>, noindex) and by its own QR code.
 * Every question and rule comes from the Jotform it replaces, with the changes the
 * agency approved listed in docs/forms-setup.md.
 *
 * Form level options:
 *   page         where the form lives
 *   route        which team the lead is for (n8n assigns by it): commercial | referral
 *   intro        the lead in paragraph on the page
 *   consent      show the optional text message box (default true)
 *   consentNote  a plain line shown above the button, as the original forms had
 *   upload       { label, hint } adds a document upload (PDF, JPG, PNG, Word, Excel)
 *   oneOf        [{ fields: [a, b], message }]: at least one of these must be filled
 *   attest       the name of a field that is a typed certification
 *   submitLabel  the button words
 *   success      { title, list } what the visitor sees afterwards
 *
 * Pure module: imports only forms-parts.js.
 */
import { contactFields } from './forms-parts.js';

export const SERVICE_FORMS = {
  referral: {
    id: 'referral',
    label: 'Referral',
    blurb: 'Refer a friend or family member.',
    page: '/forms/referral',
    route: 'referral',
    title: 'Referral form',
    intro:
      'Know someone who may benefit from our services? Refer a friend and/or family member and receive a $5 gift card for each successful referral.',
    consent: false,
    consentNote: 'We will contact the person you refer by phone or email. We will not text them.',
    submitLabel: 'Send my referral',
    oneOf: [{ fields: ['referrerPhone', 'referrerEmail'], message: 'Please give a phone number or an email so we can send your gift card.' }],
    success: {
      title: 'Thank you for the referral.',
      list: [
        'We will reach out to the person you referred by phone or email.',
        'When a referral becomes a client, we will send your $5 gift card.',
        'You can refer as many people as you like.',
      ],
    },
    steps: [
      {
        id: 'you',
        title: 'About you',
        intro: 'So we know who to thank.',
        fields: [
          { name: 'referrerName', label: 'Your name', type: 'text', required: true, autocomplete: 'name', maxLength: 100, width: 'full' },
          { name: 'referrerPhone', label: 'Your phone', type: 'tel', autocomplete: 'tel', inputmode: 'tel', maxLength: 20, placeholder: '(816) 555-0100', pattern: 'phone', width: 'half', hint: 'Please give a phone or an email so we can send your gift card.' },
          { name: 'referrerEmail', label: 'Your email', type: 'email', autocomplete: 'email', inputmode: 'email', maxLength: 120, placeholder: 'you@example.com', width: 'half' },
        ],
      },
      {
        id: 'them',
        title: 'Who are you referring?',
        intro: 'The person you think we can help.',
        fields: [
          { name: 'fullName', label: 'Their name', type: 'text', required: true, maxLength: 100, width: 'full' },
          ...contactFields({ email: { required: false, placeholder: 'name@example.com' }, phone: { hint: 'We will call or email. We will not text.' } }),
          { name: 'permission', label: 'I have their permission to share these details with Ballentine Insurance Group.', type: 'attest', required: true, requiredMessage: 'Please confirm you have their permission.', width: 'full' },
        ],
      },
    ],
  },
};
