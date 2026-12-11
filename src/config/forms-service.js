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
 *   route        which team the lead is for (n8n assigns by it): commercial | referral | personal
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

  // ── Home replacement cost review ────────────────────────────────────────────
  // From the Jotform "Homeowners Insurance- valuation form" (28 questions). Changes, all approved:
  //   - Contact details are added: the Jotform had no name for the person, no phone and no email.
  //   - The country list is gone: United States only.
  //   - The mailing address shows only when it differs (as the Jotform did). Pool size and "pool area
  //     screened" show only when there is a pool; the value of detached structures only when there are any.
  //   - Basement "finished %", stories, baths and garage are short choices instead of free numbers.
  //     Construction type is a choice; the wall material list is kept as written.
  //   - A year built may be this year or the next two, so a home still being built can be reviewed.
  //   - Added, all optional: what the review is for, whether the person is a current client, the
  //     current insurer, and an upload of the current policy declarations page.
  //   - It is for any home and any policy status: a prospect, a client at renewal, or a new build.
  'home-valuation': {
    id: 'home-valuation',
    label: 'Home replacement cost review',
    blurb: 'Check your home is insured for enough.',
    page: '/forms/home-valuation',
    route: 'personal',
    title: 'Home replacement cost review',
    intro:
      'Tell us about your home and a licensed agent will estimate what it would cost to rebuild it, then compare that with the cover you have or are thinking about. It takes about five minutes. The estimate is for insurance purposes and is not an appraisal.',
    consentNote:
      'By sending this form you agree to be contacted by Ballentine Insurance Group by phone or email about your home. The estimate is for insurance purposes only and is not an appraisal. Your information will never be sold or shared.',
    upload: { label: 'Your current home policy (declarations page)', hint: 'Optional. It lets us compare your cover with the estimate.' },
    submitLabel: 'Send my home details',
    success: {
      title: 'Thank you. We have your home details.',
      list: [
        'A licensed agent reviews what you sent, usually the same business day.',
        'We work out an estimated cost to rebuild your home and compare it with your cover.',
        'We contact you with the estimate and any suggestions. Nothing is bound and nothing is charged.',
      ],
    },
    steps: [
      {
        id: 'home',
        title: 'The home',
        intro: 'Where it is.',
        fields: [
          ...address.map((f) => (f.name === 'street' ? { ...f, label: 'Property address', hint: 'The home you want us to review.' } : f)),
          yn('mailingSame', 'Is this also your mailing address?', { required: true }),
          text('mailStreet', 'Mailing street address', { required: true, maxLength: 120, width: 'full', showIf: { field: 'mailingSame', equals: 'No' } }),
          text('mailCity', 'Mailing city', { required: true, maxLength: 80, showIf: { field: 'mailingSame', equals: 'No' } }),
          { name: 'mailState', label: 'State', type: 'text', required: true, maxLength: 2, width: 'quarter', placeholder: 'MO', pattern: 'state', showIf: { field: 'mailingSame', equals: 'No' } },
          { name: 'mailZip', label: 'ZIP code', type: 'text', required: true, inputmode: 'numeric', maxLength: 10, width: 'quarter', placeholder: '64063', pattern: 'zip', showIf: { field: 'mailingSame', equals: 'No' } },
        ],
      },
      {
        id: 'house',
        title: 'About the house',
        intro: 'Roughly is fine. We will confirm anything we need.',
        fields: [
          { name: 'yearBuilt', label: 'Year built', type: 'text', required: true, inputmode: 'numeric', maxLength: 4, placeholder: '1998', pattern: 'yearbuilt', width: 'half', hint: 'If it is being built now, the year it will be finished.' },
          num('sqft', 'Finished living area, in square feet', { required: true, max: 30000, placeholder: '2450', hint: 'Do not count an unfinished basement or the garage. Do count a finished basement.' }),
          pick('stories', 'Number of stories', ['1', '1.5', '2', '2.5', '3', 'More than 3'], { required: true }),
          num('bedrooms', 'Bedrooms', { required: true, max: 20, placeholder: '3' }),
          pick('baths', 'Bathrooms', ['1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5 or more'], { required: true, hint: 'A half bath has a toilet and a sink only.' }),
          pick('basement', 'Basement', ['No basement', 'Unfinished', 'About 25% finished', 'About 50% finished', 'About 75% finished', 'Fully finished'], { required: true }),
          pick('construction', 'Construction type', ['Wood frame', 'Masonry (brick or block)', 'Steel or metal frame', 'Log', 'Other'], { required: true, hint: 'How the walls are built.' }),
          many('exteriorMaterial', 'Exterior wall material', ['Vinyl', 'Metal', 'Stucco', 'Cedar', 'Wood', 'Hardboard or masonite', 'Brick', 'Log', 'Stone', 'Other'], { required: true, hint: 'Select all that apply.' }),
          text('exteriorOther', 'If other, what is it?', { maxLength: 100, width: 'full' }),
        ],
      },
      {
        id: 'features',
        title: 'Features and updates',
        intro: 'The things that change what it costs to rebuild.',
        fields: [
          pick('roofType', 'Roof type', ['Shingle', 'Tile', 'Cement', 'Metal', 'Other'], { required: true }),
          num('roofAge', 'Age of the roof, in years', { required: true, max: 150, placeholder: '8', hint: '0 if it is new.' }),
          text('roofTypeOther', 'Please describe the roof', { required: true, maxLength: 120, width: 'full', showIf: { field: 'roofType', equals: 'Other' } }),
          pick('garage', 'Garage', ['No garage', '1 car', '2 cars', '3 cars', '4 or more cars'], { required: true }),
          num('patioSqft', 'Patio, in square feet', { max: 20000, placeholder: '400', hint: 'Optional.' }),
          yn('pool', 'Is there a pool?', { required: true }),
          num('poolSqft', 'Pool size, in square feet', { max: 20000, placeholder: '325', showIf: whenYes('pool') }),
          yn('poolScreened', 'Is the pool area screened?', { showIf: whenYes('pool') }),
          yn('fenced', 'Is the yard fenced?', { required: true }),
          yn('detached', 'Are there detached structures?', { required: true, hint: 'A detached garage, tool shed, gazebo, pool house or fence.' }),
          money('detachedValue', 'Estimated value of the detached structures', { showIf: whenYes('detached'), hint: 'A rough estimate is fine.' }),
          many('floors', 'Floor types', ['Carpet', 'Tile (ceramic)', 'Hardwood', 'Laminate', 'Stone', 'Sheet vinyl', 'Other'], { required: true, hint: 'Select all that apply.' }),
          text('floorMix', 'Share of each floor type', { placeholder: '70% tile, 30% carpet', width: 'full' }),
          area('updates', 'Updates to electrical, plumbing or air conditioning', { hint: 'List each one with the approximate month and year.' }),
          many('extras', 'Safety and smart features', ['Home security system', 'Water or leak sensor', 'Sump pump', 'Wi-Fi smart thermostat', 'Automatic sprinkler system', 'Central fire alarm', 'Other'], { hint: 'Select all that apply.' }),
        ],
      },
      {
        id: 'history',
        title: 'History and cover',
        intro: 'What has happened, and what you have now.',
        fields: [
          yn('claims5yr', 'Any claims in the past 5 years?', { required: true }),
          area('claimsDetail', 'What kind of claim, and how much was paid?', { showIf: whenYes('claims5yr') }),
          pick('purpose', 'What is this review for?', ['Getting a new quote', 'Checking my current cover', 'My policy renewal', 'Buying or building a home', 'Refinancing', 'Not sure yet'], { width: 'full' }),
          yn('currentClient', 'Are you a current client of ours?'),
          text('currentCarrier', 'Current home insurance company', { maxLength: 100, width: 'full', hint: 'Leave blank if you do not have one.' }),
        ],
      },
      {
        id: 'contact',
        title: 'How to reach you',
        intro: 'So we know who to come back to.',
        fields: [
          { name: 'fullName', label: 'Your name', type: 'text', required: true, autocomplete: 'name', maxLength: 100, width: 'full' },
          ...contactFields({ email: { placeholder: 'you@example.com' } }),
          { name: 'preferredContact', label: 'Preferred contact method', type: 'radio', required: true, options: WC_CONTACT, width: 'full' },
          area('comments', 'Anything else we should know about the home?'),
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

  // ── Commercial insurance discovery form ─────────────────────────────────────
  // From the agency's paper "BIG Commercial Insurance Discovery Form" (4 pages, about 70 questions), kept in
  // the original order. Changes, all approved or implied by "the same as the other forms":
  //   - Contact details come last, as on every other form (the paper had them first), and the lead needs a
  //     name, a phone and an email so someone can call back.
  //   - The address uses the standard street, city, state and ZIP boxes; the mailing address is one optional box.
  //   - Follow ups show only when they apply: how many 1099 contractors, the claims detail, the location and
  //     building questions (not for "no physical location"), the building value (only when the building is owned),
  //     30 feet only after "above 15 feet", and the other coverage box.
  //   - "If yes, how many?" business vehicles is dropped: the Commercial auto section asks the number of vehicles,
  //     and shows only when the business owns vehicles.
  //   - The producer notes section is for the customer to fill in here: "Biggest concern" and "Additional notes".
  //   - The paper's "Please provide declarations pages and loss runs" is an upload.
  //   - Most property and operations answers are optional: roughly is fine, and the agent confirms the rest.
  'commercial-intake': {
    id: 'commercial-intake',
    label: 'Commercial insurance discovery',
    blurb: 'A full commercial insurance review for your business.',
    page: '/forms/commercial-intake',
    route: 'commercial',
    title: 'Commercial insurance discovery form',
    intro:
      'Tell us about your business and a licensed agent will review your commercial insurance needs and compare options across our carriers. It takes about ten minutes. Roughly is fine, and you can skip anything you do not know.',
    consentNote:
      'By sending this form you agree to be contacted by Ballentine Insurance Group by phone or email about your business insurance. Your information will never be sold or shared.',
    upload: { label: 'Your current declarations pages and loss runs', hint: 'Optional. They help us quote faster and more accurately.' },
    submitLabel: 'Send my business details',
    success: {
      title: 'Thank you. We have your business details.',
      list: [
        'A licensed agent reviews what you sent, usually the same business day.',
        'We compare options across our carriers and come back with a recommendation, not just a price.',
        'Nothing is bound and nothing is charged until you say yes.',
      ],
    },
    steps: [
      {
        id: 'business',
        title: 'Your business',
        intro: 'The basics.',
        fields: [
          text('businessName', 'Business name', { required: true, autocomplete: 'organization', maxLength: 120, width: 'full' }),
          text('dba', 'DBA or trade name', { hint: 'If different.', maxLength: 120, width: 'full' }),
          ...address.map((f) => (f.name === 'street' ? { ...f, label: 'Business address' } : f)),
          text('mailingAddress', 'Mailing address, if different', { maxLength: 200, width: 'full', hint: 'Street, city, state and ZIP.' }),
          pick('entityType', 'Entity type', ['Sole Proprietor', 'Partnership', 'LLC', 'Corporation', 'Non-Profit', 'Other'], { required: true }),
          { name: 'fein', label: 'FEIN', type: 'text', inputmode: 'numeric', maxLength: 10, placeholder: '12-3456789', pattern: 'fein', hint: 'Optional. Used only for quoting, never shared or published.', sensitive: true, width: 'half' },
          { name: 'businessStartYear', label: 'Year the business started', type: 'text', required: true, inputmode: 'numeric', maxLength: 4, placeholder: '2018', pattern: 'year', width: 'half' },
          num('ownerYears', 'Years the owner has been in the industry', { required: true, max: 80, placeholder: '12' }),
          area('operations', 'Describe your business operations', { required: true, hint: 'What the business does day to day.' }),
        ],
      },
      {
        id: 'staffing',
        title: 'Staffing',
        intro: 'Revenue and staff. Roughly is fine.',
        fields: [
          money('annualRevenue', 'Projected annual revenue', { required: true, width: 'full' }),
          num('fullTime', 'Full-time employees', { required: true, hint: '0 if none.' }),
          num('partTime', 'Part-time employees', { required: true, hint: '0 if none.' }),
          num('seasonal', 'Seasonal employees', { hint: 'Optional.' }),
          money('payroll', 'Total estimated payroll', { required: true, width: 'full' }),
          yn('has1099', 'Do you have any 1099 contractors?', { required: true }),
          num('count1099', 'Approximately how many?', { showIf: whenYes('has1099') }),
          yn('collectCois', 'Do you collect certificates of insurance?'),
        ],
      },
      {
        id: 'insurance',
        title: 'Insurance',
        intro: 'What you have now, and what has happened.',
        fields: [
          text('currentCarriers', 'Current carrier or carriers', { maxLength: 160, width: 'full', hint: 'Leave blank if this is new business.' }),
          { name: 'policyExpires', label: 'Current policy expiration', type: 'date', pattern: 'date', width: 'half' },
          yn('claims5yr', 'Any claims or losses in the past 5 years?', { required: true }),
          area('claimsDetail', 'Please describe', { required: true, showIf: whenYes('claims5yr') }),
        ],
      },
      {
        id: 'property',
        title: 'Property',
        intro: 'About where you work. Skip anything you do not know.',
        fields: [
          pick('premises', 'Do you own or lease your space?', ['Own building', 'Lease space', 'Home-based business', 'No physical location'], { required: true, width: 'full' }),
          text('locationAddress', 'Location address, if different from the business address', { maxLength: 200, width: 'full', showIf: { field: 'premises', in: ['Own building', 'Lease space', 'Home-based business'] } }),
          { name: 'yearBuilt', label: 'Year built', type: 'text', inputmode: 'numeric', maxLength: 4, placeholder: '1998', pattern: 'yearbuilt', width: 'half', showIf: { field: 'premises', in: ['Own building', 'Lease space'] } },
          num('sqft', 'Square footage', { max: 5000000, placeholder: '4500', showIf: { field: 'premises', in: ['Own building', 'Lease space'] } }),
          pick('construction', 'Construction type', ['Frame', 'Joisted masonry', 'Non-combustible', 'Masonry non-combustible', 'Modified fire resistive', 'Fire resistive'], { width: 'full', showIf: { field: 'premises', in: ['Own building', 'Lease space'] } }),
          num('stories', 'Number of stories', { max: 200, showIf: { field: 'premises', in: ['Own building', 'Lease space'] } }),
          num('roofAge', 'Age of the roof, in years', { max: 150, hint: '0 if it is new.', showIf: { field: 'premises', in: ['Own building', 'Lease space'] } }),
          many('updates', 'Any updates to', ['Roof', 'Electrical', 'Plumbing', 'HVAC'], { showIf: { field: 'premises', in: ['Own building', 'Lease space'] } }),
          money('buildingValue', 'Building value', { hint: 'If you own it.', showIf: { field: 'premises', equals: 'Own building' } }),
          money('contentsValue', 'Business personal property and contents', { showIf: { field: 'premises', in: ['Own building', 'Lease space', 'Home-based business'] } }),
          money('inventoryValue', 'Inventory value', { showIf: { field: 'premises', in: ['Own building', 'Lease space', 'Home-based business'] } }),
          yn('sprinkler', 'Sprinkler system?', { showIf: { field: 'premises', in: ['Own building', 'Lease space'] } }),
          yn('burglarAlarm', 'Burglar alarm?', { showIf: { field: 'premises', in: ['Own building', 'Lease space', 'Home-based business'] } }),
          yn('centralStation', 'Central station monitoring?', { showIf: { field: 'premises', in: ['Own building', 'Lease space', 'Home-based business'] } }),
        ],
      },
      {
        id: 'operations',
        title: 'Operations',
        intro: 'How the work is done.',
        fields: [
          yn('workAway', 'Do you perform work away from your premises?', { required: true }),
          yn('subcontractors', 'Do you use subcontractors?', { required: true }),
          yn('subCois', 'Do you require certificates of insurance from subcontractors?', { showIf: whenYes('subcontractors') }),
          yn('personalVehicles', 'Do employees use personal vehicles for business purposes?', { required: true }),
          yn('ownedVehicles', 'Does the business own any vehicles?', { required: true }),
          many('activities', 'Does the business do any of these?', ['Manufacture products', 'Install products', 'Sell products', 'Import products', 'Provide professional services', 'Work on customer property'], { hint: 'Select all that apply.' }),
          yn('work15ft', 'Any work above 15 feet?', { required: true }),
          yn('work30ft', 'Do they work 30 feet or higher?', { showIf: whenYes('work15ft') }),
          many('exposures', 'Any exposure to', ['Roofing', 'Electrical', 'Plumbing', 'Welding', 'Excavation', 'Heavy equipment', 'Chemicals'], { hint: 'Select all that apply.' }),
        ],
      },
      {
        id: 'auto',
        title: 'Auto and comp',
        intro: 'Commercial auto and workers\u2019 compensation. Only what applies to you.',
        fields: [
          heading('Commercial auto', { showIf: whenYes('ownedVehicles') }),
          num('vehicles', 'Number of vehicles', { max: 5000, showIf: whenYes('ownedVehicles') }),
          num('drivers', 'Number of drivers', { max: 5000, showIf: whenYes('ownedVehicles') }),
          yn('over10k', 'Any vehicles over 10,000 pounds gross vehicle weight?', { showIf: whenYes('ownedVehicles') }),
          yn('trailers', 'Any trailers?', { showIf: whenYes('ownedVehicles') }),
          heading('Workers\u2019 compensation'),
          area('employeeDuties', 'Describe employee duties', { hint: 'What the people who work for you do.' }),
          yn('excludeOwners', 'Are there any owners to exclude?'),
          yn('safetyProgram', 'Do you have a formal safety program?'),
          yn('healthInsurance', 'Do you offer health insurance?'),
        ],
      },
      {
        id: 'finish',
        title: 'Wrap up',
        intro: 'So we know what matters most, and who to come back to.',
        fields: [
          many('coverages', 'Other coverages you are interested in', [
            'Umbrella', 'Cyber liability', 'Professional liability', 'Employment practices liability', 'Crime or employee dishonesty',
            'Inland marine, tools and equipment', 'Bonds', 'Directors and officers', 'Other',
          ], { hint: 'Select all that apply.' }),
          text('coverageOther', 'Which other coverage?', { maxLength: 120, width: 'full', showIf: { field: 'coverages', equals: 'Other' } }),
          many('concern', 'What is your biggest concern?', ['Price', 'Coverage', 'A contract requirement', 'A certificate is needed', 'New business', 'Renewal shopping'], { hint: 'Select all that apply.' }),
          area('comments', 'Additional notes'),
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

  // ── Contractor insurance questionnaire ──────────────────────────────────────
  // From the Jotform "Commercial Contractor Insurance Questionnaire". Changes, all approved:
  //   - The trade was asked twice (one choice, one tick list, the same 17 trades). It is asked
  //     once, as a tick list, because a contractor often does more than one trade.
  //   - Only landscaping and HVAC had follow up questions, so only those are here. Plumbing and
  //     electrical had empty sections in the Jotform; add questions to this file when Bret and
  //     Pete decide what to ask for them.
  //   - The page promised "upload supporting documents" but had no upload. It has one now.
  //   - "Your name" is added (the Jotform had no contact person), and "States worked in" is a
  //     text box where the Jotform had a 50 state list.
  contractor: {
    id: 'contractor',
    label: 'Contractor',
    blurb: 'A contractor insurance quote.',
    page: '/forms/contractor',
    route: 'commercial',
    title: 'Contractor insurance questionnaire',
    intro:
      'Tell us about your contracting operations, your employees and the jobs you take, and upload supporting documents if you have them. A licensed agent will compare options across our carriers.',
    consentNote:
      'By sending this form you agree to be contacted by Ballentine Insurance Group by phone or email about your quote.',
    upload: { label: 'Supporting documents', hint: 'Optional. For example your current policy, loss runs, or a list of equipment.' },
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
        intro: 'Who you are and how to reach you.',
        fields: [
          text('businessName', 'Legal business name', { required: true, autocomplete: 'organization', maxLength: 120, width: 'full' }),
          text('dba', 'DBA', { maxLength: 120, width: 'full' }),
          { name: 'fein', label: 'FEIN', type: 'text', inputmode: 'numeric', maxLength: 10, placeholder: '12-3456789', pattern: 'fein', hint: 'Optional. We can collect it on the call.', sensitive: true, width: 'half' },
          pick('entityType', 'Entity type', ['Sole Proprietorship', 'Partnership', 'Limited Liability Company (LLC)', 'Corporation', 'S Corporation', 'Nonprofit', 'Other'], { required: true }),
          ...address.map((f) => (f.name === 'street' ? { ...f, label: 'Business address' } : f)),
          { name: 'fullName', label: 'Your name', type: 'text', required: true, autocomplete: 'name', maxLength: 100, width: 'full' },
          ...contactFields({ email: { placeholder: 'you@yourbusiness.com' } }),
          text('website', 'Website', { maxLength: 160, width: 'full' }),
          { name: 'businessStartYear', label: 'Year business started', type: 'text', inputmode: 'numeric', maxLength: 4, placeholder: '2018', pattern: 'year', width: 'half' },
          num('yearsExperience', 'Years of industry experience'),
          area('operations', 'Describe your business operations', { required: true }),
        ],
      },
      {
        id: 'trade',
        title: 'Your trade',
        intro: 'Pick every trade you do. A few trades have extra questions.',
        fields: [
          many('trades', 'What type of contractor are you?', [
            'General Contractor', 'HVAC', 'Plumbing', 'Electrical', 'Roofing', 'Landscaping or Lawn Care', 'Tree Service',
            'Concrete or Masonry', 'Excavation or Grading', 'Carpentry', 'Drywall or Painting', 'Flooring', 'Fencing or Decks',
            'Playground Equipment Installation', 'Handyman', 'Janitorial or Pressure Washing', 'Other',
          ], { required: true, requiredMessage: 'Pick at least one trade.', hint: 'Pick all that apply.' }),

          heading('Landscaping and lawn care details', { showIf: { field: 'trades', equals: 'Landscaping or Lawn Care' } }),
          ...[
            ['lcLawn', 'Percentage of lawn maintenance work'],
            ['lcInstall', 'Percentage of landscape installation work'],
            ['lcHardscape', 'Percentage of hardscaping work'],
            ['lcIrrigation', 'Percentage of irrigation installation or repair work'],
            ['lcPesticide', 'Percentage of pesticide or herbicide application work'],
            ['lcSnow', 'Percentage of snow removal work'],
            ['lcTree', 'Percentage of tree trimming work'],
          ].map(([name, label]) => num(name, label, { max: 100, hint: '0 to 100', showIf: { field: 'trades', equals: 'Landscaping or Lawn Care' } })),
          yn('lcAbove15', 'Any work above 15 feet?', { showIf: { field: 'trades', equals: 'Landscaping or Lawn Care' } }),
          money('lcMaxJob', 'Maximum landscaping job size', { showIf: { field: 'trades', equals: 'Landscaping or Lawn Care' } }),
          yn('lcSubs', 'Are subcontractors used?', { showIf: { field: 'trades', equals: 'Landscaping or Lawn Care' } }),
          yn('lcPesticideLicensed', 'Are pesticide applicators properly licensed?', { showIf: { field: 'trades', equals: 'Landscaping or Lawn Care' } }),
          yn('lcTrailers', 'Is equipment transported on trailers?', { showIf: { field: 'trades', equals: 'Landscaping or Lawn Care' } }),

          heading('HVAC contractor details', { showIf: { field: 'trades', equals: 'HVAC' } }),
          ...[
            ['hvacResidential', 'Percentage of HVAC work that is residential'],
            ['hvacCommercial', 'Percentage of HVAC work that is commercial'],
            ['hvacInstall', 'Percentage of installation work'],
            ['hvacService', 'Percentage of service and repair work'],
            ['hvacNew', 'Percentage of new construction work'],
          ].map(([name, label]) => num(name, label, { max: 100, hint: '0 to 100', showIf: { field: 'trades', equals: 'HVAC' } })),
          yn('hvacRefrigeration', 'Is refrigeration work performed?', { showIf: { field: 'trades', equals: 'HVAC' } }),
          yn('hvacBoiler', 'Is boiler work performed?', { showIf: { field: 'trades', equals: 'HVAC' } }),
          yn('hvacGas', 'Is gas line work performed?', { showIf: { field: 'trades', equals: 'HVAC' } }),
          yn('hvacDuct', 'Is duct cleaning performed?', { showIf: { field: 'trades', equals: 'HVAC' } }),
          money('hvacLargest', 'Largest HVAC job completed', { showIf: { field: 'trades', equals: 'HVAC' } }),
          money('hvacMaxPlanned', 'Maximum planned HVAC job', { showIf: { field: 'trades', equals: 'HVAC' } }),
          yn('hvacSubs', 'Are subcontractors used?', { showIf: { field: 'trades', equals: 'HVAC' } }),
          yn('hvacLicensed', 'Do technicians hold the required licenses?', { showIf: { field: 'trades', equals: 'HVAC' } }),
        ],
      },
      {
        id: 'size',
        title: 'Size and type of work',
        intro: 'Roughly is fine. The work mix is a percentage of all your work.',
        fields: [
          heading('Core contractor operations'),
          money('annualReceipts', 'Annual gross receipts', { required: true }),
          money('annualPayroll', 'Annual payroll', { required: true }),
          num('totalEmployees', 'Total number of employees', { required: true }),
          num('pctResidential', 'Percentage of work that is residential', { required: true, max: 100, hint: '0 to 100' }),
          num('pctCommercial', 'Percentage of work that is commercial', { required: true, max: 100, hint: '0 to 100' }),
          num('pctNew', 'Percentage of work that is new construction', { required: true, max: 100, hint: '0 to 100' }),
          num('pctRemodel', 'Percentage of work that is remodeling', { required: true, max: 100, hint: '0 to 100' }),
          num('pctService', 'Percentage of work that is service or repair', { required: true, max: 100, hint: '0 to 100' }),
        ],
      },
      {
        id: 'jobs',
        title: 'Jobs and where you work',
        intro: 'The size of your jobs and the states you work in.',
        fields: [
          money('largestJob', 'Largest job completed in the past 3 years', { required: true }),
          money('avgJob', 'Average job size', { required: true }),
          money('maxPlannedJob', 'Maximum planned job size in the next 12 months', { required: true }),
          num('maxHeight', 'Maximum height worked, in feet', { required: true }),
          num('maxDepth', 'Maximum depth below grade, in feet', { required: true }),
          text('statesWorked', 'States worked in', { required: true, placeholder: 'MO, KS', hint: 'List the states, like MO, KS.' }),
          yn('outOfState', 'Is work performed outside the home state?', { required: true }),
        ],
      },
    ],
  },
};
