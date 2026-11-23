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
import { address, contactFields, ENTITY_TYPES, heading, text, area, num, money, yn, pick, many, whenYes } from './forms-parts.js';

const WC_CONTACT = ['Call', 'Text', 'Email'];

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

  // ── Workers' compensation quote request ─────────────────────────────────────
  // From the Jotform "Workers Compensation Quote request form". Changes, all approved:
  //   - "Year business established" and "Year business started" were the same question
  //     twice; it is asked once.
  //   - The address is split into street, city, state and ZIP (the original was one box).
  //   - "Your name" is added: the original had only owner names, and a lead needs a person.
  //   - "Owner payroll (if applicable)" is optional (it was marked required).
  //   - "Corporation" was listed twice in the entity types.
  //   - The consent line asks only for a call or email; a text message is a separate
  //     optional box, as on the quote form.
  'workers-comp': {
    id: 'workers-comp',
    label: 'Workers\u2019 compensation',
    blurb: 'A workers\u2019 compensation quote.',
    page: '/forms/workers-comp',
    route: 'commercial',
    title: 'Workers\u2019 compensation quote request',
    intro:
      'Tell us about your business and your payroll, and a licensed agent will compare workers\u2019 compensation options across our carriers. It takes about five minutes.',
    consentNote:
      'By sending this form you agree to be contacted by Ballentine Insurance Group by phone or email about your quote. Your information will never be sold or shared.',
    upload: { label: 'Your current policy or other documents', hint: 'Optional. It helps us quote faster.' },
    submitLabel: 'Send my quote request',
    success: {
      title: 'Thank you. We have your request.',
      list: [
        'A licensed agent reviews your details, usually the same business day.',
        'We compare options across our carriers and come back with a recommendation, not just a price.',
        'Nothing is bound and nothing is charged until you say yes.',
      ],
    },
    steps: [
      {
        id: 'business',
        title: 'Your business',
        intro: 'The basics, so we can price it properly.',
        fields: [
          text('businessName', 'Legal business name', { required: true, autocomplete: 'organization', maxLength: 120, width: 'full' }),
          text('dba', 'DBA or trade name', { hint: 'If different.', maxLength: 120, width: 'full' }),
          ...address.map((f) => (f.name === 'street' ? { ...f, label: 'Address of operations', hint: 'The physical location where the work is done.' } : f)),
          yn('multipleLocations', 'Do you operate at multiple locations?', { width: 'full' }),
          { name: 'businessStartYear', label: 'Year the business was established', type: 'text', required: true, inputmode: 'numeric', maxLength: 4, placeholder: '2018', pattern: 'year', width: 'half' },
          pick('entityType', 'Entity type', ENTITY_TYPES, { required: true }),
          text('ownerNames', 'Owner name(s)', { required: true, maxLength: 140 }),
          { name: 'fein', label: 'FEIN', type: 'text', inputmode: 'numeric', maxLength: 10, placeholder: '12-3456789', pattern: 'fein', hint: 'Optional. Used only for quoting, never shared or published.', sensitive: true, width: 'half' },
          pick('industry', 'Primary industry category', ['Retail', 'Service', 'Construction', 'Manufacturing', 'Medical', 'Office', 'Other'], { width: 'full' }),
          area('operations', 'Detailed description of operations', { required: true, hint: 'What kind of work is performed? What do employees do day to day?' }),
        ],
      },
      {
        id: 'people',
        title: 'Employees and payroll',
        intro: 'Roughly is fine. We will confirm the detail.',
        fields: [
          num('fullTimeEmployees', 'Number of full time employees', { required: true, hint: '30 or more hours a week.' }),
          num('partTimeEmployees', 'Number of part time employees', { required: true, hint: 'Less than 30 hours a week.' }),
          money('annualPayroll', 'Annual payroll estimate', { required: true, hint: 'For the current or the coming year.' }),
          money('ownerPayroll', 'Owner payroll, if applicable', { hint: 'Leave blank if there are no owners to cover.' }),
          money('annualRevenue', 'Estimated annual revenue', { required: true, hint: 'A new venture can give an estimate.', width: 'full' }),
          yn('subcontractors', 'Do you use subcontractors?', { required: true }),
          yn('employeeDriving', 'Do any employees travel or drive personal or company vehicles?', { required: true }),
          yn('outOfState', 'Do employees travel out of state or work remotely?', { required: true }),
          yn('benefits', 'Do you provide health insurance or other employee benefits?', { required: true }),
          yn('safetyPrograms', 'Any safety or training programs in place?', { required: true }),
        ],
      },
      {
        id: 'history',
        title: 'Coverage and history',
        intro: 'What you have now, and what has happened.',
        fields: [
          yn('currentlyCovered', 'Do you currently have workers\u2019 compensation coverage?', { required: true }),
          text('currentCarrier', 'Current carrier', { hint: 'Leave blank if this is new business.', maxLength: 100, width: 'full' }),
          yn('claims5yr', 'Any claims in the past 5 years?', { required: true }),
          many('otherQuotes', 'Interested in other quotes for your business?', [
            'General Liability', 'Property Coverage', 'Commercial Auto', 'Professional Liability (E&O or D&O)', 'Key Man Life policy', 'Umbrella',
          ]),
          area('comments', 'Anything else we should know about your operations?'),
        ],
      },
      {
        id: 'contact',
        title: 'How to reach you',
        intro: 'So we know who to come back to.',
        fields: [
          { name: 'fullName', label: 'Your name', type: 'text', required: true, autocomplete: 'name', maxLength: 100, width: 'full' },
          ...contactFields(),
          { name: 'preferredContact', label: 'Preferred contact method', type: 'radio', required: true, options: WC_CONTACT, width: 'full' },
        ],
      },
    ],
  },

  // ── Commercial restaurant insurance questionnaire ───────────────────────────
  // From the Jotform "Commercial Restaurant Insurance Questionnaire": 98 questions in 11
  // sections, kept in the original order with the original 14 rules. Changes, all approved:
  //   - Legal business name, phone and email are required (the original left them open, but
  //     a quote needs someone to call back).
  //   - The address uses the standard street, city, state and ZIP boxes.
  //   - The certification date is stamped when the form is sent, not typed.
  //   - "Section 1 - Business information" style headings are plain headings.
  //   - The claims follow up is one box (the Jotform used a custom table widget).
  restaurant: {
    id: 'restaurant',
    label: 'Restaurant',
    blurb: 'A commercial restaurant insurance quote.',
    page: '/forms/restaurant',
    route: 'commercial',
    title: 'Restaurant insurance questionnaire',
    intro:
      'Please fill out this form to request an insurance quote. We will contact you with more information. Roughly is fine, and you can leave a box blank if you do not know.',
    consentNote:
      'By sending this form you agree to be contacted by Ballentine Insurance Group by phone or email about your quote. Today\u2019s date is recorded with your certification when you send it.',
    upload: {
      label: 'Please upload any of the following if available',
      hint: 'Current insurance policy, current declarations pages, five year loss runs, payroll report, profit and loss statement, alcohol sales report, lease agreement (if leased), building information (if owned).',
    },
    submitLabel: 'Send my questionnaire',
    success: {
      title: 'Thank you. We have your questionnaire.',
      list: [
        'A licensed agent reviews your details, usually the same business day.',
        'We compare options across our carriers and come back with a recommendation, not just a price.',
        'Nothing is bound and nothing is charged until you say yes.',
      ],
    },
    steps: [
      {
        id: 'business',
        title: 'Your business',
        intro: 'Who you are and where the restaurant is.',
        fields: [
          text('businessName', 'Legal business name', { required: true, autocomplete: 'organization', maxLength: 120, width: 'full' }),
          text('dba', 'DBA (doing business as)', { maxLength: 120, width: 'full' }),
          { name: 'fein', label: 'FEIN', type: 'text', inputmode: 'numeric', maxLength: 10, placeholder: '12-3456789', pattern: 'fein', hint: 'Optional. We can collect it on the call.', sensitive: true, width: 'half' },
          pick('entityType', 'Entity type', ['Sole Proprietorship', 'LLC', 'Corporation', 'Partnership', 'Other']),
          ...address.map((f) => (f.name === 'street' ? { ...f, label: 'Business address' } : f)),
          ...contactFields({ email: { placeholder: 'you@yourrestaurant.com' } }),
          text('website', 'Website', { maxLength: 160, width: 'full' }),
          { name: 'businessStartYear', label: 'Year business started', type: 'text', required: true, inputmode: 'numeric', maxLength: 4, placeholder: '2018', pattern: 'year', width: 'half' },
          num('ownerYears', 'Years the current owner has owned the business', { required: true }),
          num('locations', 'Number of locations', { required: true }),
          area('operations', 'Describe business operations', { required: true }),
        ],
      },
      {
        id: 'sales',
        title: 'Sales and employees',
        intro: 'Last year, or your best estimate for this year.',
        fields: [
          heading('Annual sales'),
          money('grossSales', 'Total annual gross sales', { required: true }),
          money('foodSales', 'Food sales'),
          money('beerSales', 'Beer sales'),
          money('wineSales', 'Wine sales'),
          money('liquorSales', 'Liquor or cocktail sales'),
          money('cateringRevenue', 'Catering revenue'),
          money('deliveryRevenue', 'Delivery revenue'),
          yn('thirdPartyDelivery', 'Third party delivery?'),
          many('deliveryServices', 'If yes, select the third party delivery services', ['DoorDash', 'Uber Eats', 'Grubhub'], { required: true, requiredMessage: 'Please pick at least one service.', showIf: whenYes('thirdPartyDelivery') }),
          heading('Employees'),
          num('totalEmployees', 'Total employees', { required: true }),
          num('managers', 'Managers'),
          num('servers', 'Servers'),
          num('bartenders', 'Bartenders'),
          num('cooks', 'Cooks'),
          num('dishwashers', 'Dishwashers'),
          num('hosts', 'Hosts'),
          num('deliveryDrivers', 'Delivery drivers'),
          money('annualPayroll', 'Annual payroll', { required: true }),
        ],
      },
      {
        id: 'operations',
        title: 'Operations and entertainment',
        intro: 'How the restaurant runs day to day.',
        fields: [
          heading('Restaurant operations'),
          text('businessHours', 'Business hours', { required: true, width: 'full' }),
          num('maxOccupancy', 'Maximum occupancy', { required: true }),
          num('indoorSeating', 'Indoor seating capacity'),
          yn('outdoorPatio', 'Outdoor patio?'),
          num('patioSeats', 'Patio seats'),
          yn('privateEvents', 'Private parties or events?'),
          num('avgEventSize', 'Average event size'),
          num('largestEvent', 'Largest event'),
          text('eventFrequency', 'Frequency of events'),
          yn('offsiteCatering', 'Off site catering?'),
          heading('Entertainment'),
          yn('liveMusic', 'Live music?'),
          yn('djs', 'DJs?'),
          yn('karaoke', 'Karaoke?'),
          yn('dancing', 'Dancing?'),
          yn('trivia', 'Trivia nights?'),
          yn('holidayEvents', 'Holiday or special events?'),
          yn('coverCharges', 'Cover charges?'),
          yn('security', 'Security?'),
          area('securityDetails', 'If yes, describe the security arrangements', { required: true, showIf: whenYes('security') }),
        ],
      },
      {
        id: 'liquor',
        title: 'Liquor and kitchen',
        intro: 'Alcohol service and how the kitchen is equipped.',
        fields: [
          heading('Liquor liability'),
          yn('liquorLicense', 'Liquor license?'),
          text('licenseType', 'License type', { showIf: whenYes('liquorLicense'), width: 'full' }),
          yn('happyHour', 'Happy hour?'),
          yn('drinkSpecials', 'Drink specials?'),
          yn('pitchers', 'Pitchers?'),
          yn('shots', 'Shots or shot specials?'),
          yn('tipsCertified', 'TIPS certified bartenders?'),
          yn('checkIds', 'Employees check IDs?'),
          yn('idScanner', 'Electronic ID scanner?'),
          yn('alcoholClaims', 'Alcohol claims or citations in the past 5 years?'),
          area('alcoholClaimsDetail', 'If yes, explain', { required: true, showIf: whenYes('alcoholClaims') }),
          heading('Kitchen operations'),
          yn('deepFryers', 'Deep fryers?'),
          yn('flatTop', 'Flat top grill?'),
          yn('charbroiler', 'Charbroiler?'),
          yn('openFlame', 'Open flame cooking?'),
          yn('hoodSuppression', 'Automatic hood suppression system?'),
          text('hoodCleaning', 'Hood cleaning frequency', { width: 'full' }),
          yn('fireExtinguishers', 'Fire extinguishers inspected annually?'),
          yn('walkInCooler', 'Walk in cooler?'),
          yn('walkInFreezer', 'Walk in freezer?'),
        ],
      },
      {
        id: 'building',
        title: 'Building and property',
        intro: 'The building, and what is inside it.',
        fields: [
          heading('Building information'),
          { name: 'ownOrLease', label: 'Do you own or lease the building?', type: 'radio', required: true, options: ['Own', 'Lease'], compact: true, width: 'full' },
          money('replacementCost', 'If owned: building replacement cost', { required: true, showIf: { field: 'ownOrLease', equals: 'Own' } }),
          num('yearBuilt', 'Year built'),
          text('constructionType', 'Construction type'),
          num('roofAge', 'Roof age, in years'),
          num('sqFtOccupied', 'Square feet occupied'),
          yn('electricalUpdated', 'Electrical updated?'),
          yn('hvacUpdated', 'HVAC updated?'),
          money('tenantImprovements', 'Tenant improvements and betterments', { required: true, showIf: { field: 'ownOrLease', equals: 'Lease' } }),
          heading('Business personal property'),
          money('kitchenEquipment', 'Kitchen equipment'),
          money('furniture', 'Furniture and fixtures'),
          money('posEquipment', 'POS equipment'),
          money('refrigeration', 'Refrigeration equipment'),
          money('foodInventory', 'Food inventory'),
          money('liquorInventory', 'Liquor inventory'),
          money('outdoorFurniture', 'Outdoor furniture'),
          money('exteriorSigns', 'Exterior signs'),
        ],
      },
      {
        id: 'finish',
        title: 'Claims, current insurance and sign off',
        intro: 'Last step. Then a licensed agent takes it from here.',
        fields: [
          heading('Claims history'),
          yn('hadClaims', 'Have you had any insurance claims during the past five years?', { required: true }),
          area('claimsDetail', 'If yes, tell us about each claim', { required: true, showIf: whenYes('hadClaims'), hint: 'The date, what happened, how much was paid, and whether it is closed.' }),
          heading('Current insurance'),
          text('currentCarrier', 'Current insurance company', { maxLength: 100 }),
          { name: 'policyExpires', label: 'Policy expiration date', type: 'date', pattern: 'date', width: 'half' },
          money('currentPremium', 'Current annual premium'),
          { name: 'desiredEffective', label: 'Desired effective date', type: 'date', pattern: 'date', required: true, width: 'half' },
          heading('Certification'),
          { name: 'certify', label: 'I certify that the information provided is true and complete to the best of my knowledge.', type: 'attest', required: true, width: 'full' },
          text('fullName', 'Name of the person completing the form', { required: true, autocomplete: 'name', maxLength: 100 }),
          text('jobTitle', 'Title', { required: true, maxLength: 80 }),
        ],
      },
    ],
  },
};
