/**
 * The 26 service pages, grouped under the 3 indexed hub URLs.
 * website-scope.md §4.
 *
 * Hubs (`/personal-insurance`, `/business-insurance`, `/life-insurance`) are the
 * three service URLs that are ALREADY INDEXED. They stay exactly as they are and
 * become full pages; every service nests beneath one of them.
 *
 * `/specialty/*` is deliberately its own group — those products do not belong to
 * the three Farmers-led lines in the same way, and inventing a 4th hub risked
 * competing with the three indexed URLs.
 *
 * `form` selects which quote form type (personal or business) the page opens at /get-a-quote.
 * `searchIntent` and `faq` drive the on-page copy and the FAQPage JSON-LD.
 * `source` records where the copy came from — nothing is invented (scope §13).
 */

import homeFaq from '../content/data/home-faq.json' with { type: 'json' };

export const HUBS = [  {
    slug: 'personal-insurance',
    title: 'Personal Insurance',
    h1: 'Personal Insurance Built Around Your Life',
    metaTitle: "Personal Insurance in Lee's Summit & Kansas City | BIG",
    metaDescription:
      'Home, auto, renters, condo, umbrella and flood insurance for Kansas City metro families, compared across multiple carriers. Get a quote.',
    blurb:
      'Home, auto, renters, condo, umbrella and flood coverage — compared across multiple top-rated carriers rather than sold from a single shelf.',
    form: 'personal',
    /**
     * Carrier directory content (docs/carrier-content-plan.md). The carriers listed per line come
     * from src/config/carrier-facts.js, so a name appears only for a line it has a sourced fact for.
     */
    carrierContent: {
      answer:
        "Most households start with home and auto. Umbrella, flood and cover for valuables, boats and motorcycles sit on top. The Kansas City metro crosses a state line, so rules and carriers can differ between Missouri and Kansas. We compare carriers on our panel for each line, subject to underwriting.",
      carrierHeading: 'Which carriers on our panel offer which personal lines',
      carrierIntro:
        'Each carrier below names the line on its own website. That shows what the carrier offers. It does not mean every carrier will quote every household, or that each one is sold in both states.',
      lines: ['auto', 'home', 'renters', 'condo', 'landlord', 'umbrella', 'flood', 'valuable-articles', 'motorcycle-rv-boat'],
      howWeWork: {
        heading: 'How we handle a personal insurance quote',
        steps: [
          'You tell us about your home, vehicles and what you want to protect.',
          'We request quotes from carriers on our panel that fit your situation.',
          'We send you the options we recommend and explain how they differ.',
          'We review your policies with you each year.',
        ],
      },
    },
    /** Verbatim from the live /personal-insurance page. */
    intro: [
      "Insurance isn't just about protecting your home or car; it's about safeguarding the life you've worked hard to build.",
      "At Ballentine Insurance Group, we understand that what matters most to you is unique. As a Farmers-appointed agency with access to many carriers, we're not restricted to a single company. We compare coverage from multiple top-rated carriers to help you find the right protection at a competitive price, including customizable insurance plans tailored to your needs.",
      "Whether you're purchasing your first home, insuring multiple vehicles, protecting valuable possessions, or planning for your family's future, we'll assist you in selecting the right coverage that aligns with your priorities and not someone else's sales goals.",
    ],
    /**
     * 🔴 THE AGENCY'S OWN WORDS — restored verbatim from the live page's
     * "Why Choose Ballentine Insurance Group?" list. This copy was accidentally
     * dropped in the first build pass (website-scope.md §16a, W4). It is better
     * than any paraphrase, because it is theirs.
     */
    whyChoose: {
      heading: 'Why Choose Ballentine Insurance Group?',
      items: [
        'Farmers-appointed agency with access to multiple top-rated insurance companies',
        'Personalized coverage recommendations that can be customized',
        'Quotes compared across carriers, so you can weigh price and coverage',
        'Annual policy reviews to keep your protection current',
        'Local, responsive service when you need it most',
        'Claims support from someone who knows you, not a call center',
      ],
    },
  },
  {
    slug: 'business-insurance',
    title: 'Business Insurance',
    h1: 'Business Insurance That Works as Hard as You Do',
    metaTitle: 'Business Insurance in Kansas City, MO & KS | BIG',
    metaDescription:
      "Liability, property, workers' comp and more for Kansas City metro businesses, compared across carriers by a Farmers agency. Subject to underwriting.",
    blurb:
      'Coverage built around how your business actually operates — not a one-size-fits-all package.',
    carrierContent: {
      answer:
        "Most businesses start with general liability. They add property, workers' compensation and vehicle cover as they grow. Missouri and Kansas have their own workers' compensation rules. Some carriers only write certain industries, so we compare carriers by the type of business you run. All cover is subject to underwriting.",
      industriesHeading: 'Industries and the carriers on our panel that name them',
      industriesIntro:
        'Some carriers write only certain kinds of business. Each carrier below names the industry on its own website. That shows what the carrier offers. It does not mean the carrier will quote your business, or that it is sold in both states.',
      carrierHeading: 'Which carriers on our panel offer which business lines',
      carrierIntro:
        'Each carrier below names the line on its own website. That shows what the carrier offers. It does not mean every carrier will quote every business, or that each one is sold in both states.',
      lines: ['general-liability', 'bop', 'commercial-property', 'commercial-auto', 'workers-compensation', 'professional-liability-eo', 'cyber-epli-do', 'commercial-umbrella', 'inland-marine', 'builders-risk'],
      industries: [
        { heading: 'Churches, nonprofits, schools and youth programs', factLine: 'industry-faith-nonprofit', items: ['guideone', 'aig'] },
        { heading: 'Contractors and trades', factLine: 'industry-contractors', items: ['emc', 'next', 'hiscox'] },
        { heading: 'Restaurants, shops and food businesses', factLine: 'industry-restaurants-retail', items: ['next', 'emc'] },
        { heading: 'Manufacturers', factLine: 'industry-manufacturing', items: ['emc', 'travelers'] },
        { heading: 'Real estate and property owners', factLine: 'industry-real-estate', items: ['farmers', 'travelers', 'next'] },
        { heading: 'Consultants and professional offices', factLine: 'industry-offices', items: ['hiscox', 'next', 'liberty-mutual'] },
        { heading: 'Farms and ranches', factLine: 'industry-farm', items: ['nationwide', 'aegis'] },
        { heading: 'Dealers and trucking', factLine: 'industry-dealers-trucking', items: ['aegis', 'emc'] },
      ],
      howWeWork: {
        heading: 'How we handle a business quote',
        steps: [
          'You tell us what the business does, how many people it employs and what it owns.',
          'We request quotes from carriers on our panel that fit your situation.',
          'We send you the options we recommend and explain how they differ.',
          'We review the policies with you each year.',
        ],
      },
    },
    /** Verbatim from the live /business-insurance page. */
    intro: [
      "Running a business comes with enough challenges, and your business insurance shouldn't be one of them. At Ballentine Insurance Group, we assist business owners in protecting what they've built with comprehensive coverage tailored to their specific operations, rather than using a one-size-fits-all package.",
      "Whether you're a contractor, manufacturer, retailer, restaurant, professional office, nonprofit, or growing startup, we take the time to understand your unique business needs before recommending the right coverage.",
      'As a Farmers-appointed agency, Ballentine Insurance Group partners with a wide network of top-rated insurance companies to find the ideal combination of protection, pricing, and service. Instead of being limited to a single carrier, we compare options to help you make an informed decision regarding your business insurance.',
    ],
    /**
     * 🔴 THE AGENCY'S OWN WORDS — restored verbatim from the live page's
     * "Why Businesses Choose Ballentine Insurance Group" list (W4).
     */
    whyChoose: {
      heading: 'Why Businesses Choose Ballentine Insurance Group',
      items: [
        'Farmers-appointed agency with access to multiple top-rated carriers',
        'Personalized coverage recommendations',
        'Quotes compared across carriers, so you can weigh price and protection',
        'Experienced guidance through claims and policy changes',
        'Local service with responsive support',
      ],
    },
  },
  {
    slug: 'life-insurance',
    title: 'Life & Health Insurance',
    h1: 'Life Insurance and Financial Protection',
    metaTitle: 'Life, Medicare & Estate Planning | Kansas City | BIG',
    metaDescription:
      'Life insurance, Medicare solutions and estate planning for Kansas City metro families. Call (816) 868-1787 for a review.',
    blurb:
      'Life, Medicare and estate planning — protecting the people who depend on you, not just the things you own.',
    form: 'personal',
    /** Verbatim from the live /life-insurance page. */
    intro: [
      "At Ballentine Insurance Group (BIG), we understand that life is full of uncertainties, but your loved ones' financial security shouldn't be one of them. That's why we're proud to offer a comprehensive array of life insurance options through our trusted partnership with Farmers Insurance.",
      "Whether you're a homeowner looking for mortgage protection, a business owner interested in key man life policies, or a parent seeking juvenile coverage, BIG has the perfect solution tailored to your unique needs. We also offer final expense plans to alleviate the burden on your loved ones during difficult times.",
      "With BIG's life insurance options, you can rest assured that your family's future is secure, regardless of what life may bring.",
    ],
    /**
     * The live life page has no "why choose" list, so this is derived from its
     * own copy rather than invented wholesale — every item maps to a claim the
     * live page actually makes (W4).
     */
    whyChoose: {
      heading: 'What our life and health clients rely on',
      items: [
        'Life insurance options through our partnership with Farmers Insurance',
        'Mortgage protection for homeowners',
        'Key man life policies for business owners',
        'Juvenile coverage for parents',
        'Final expense plans that ease the burden on your loved ones',
        'Medicare guidance and estate planning from the same local team',
      ],
    },
  },
];

/**
 * Hub-level FAQ and local context.
 *
 * WHY THIS IS PER-HUB AND NOT GENERIC
 * The recorded AI-visibility finding is that too little *specific, citable*
 * material exists about this agency. Generic insurance copy is worthless for that
 * — every agency has it. What no competitor and no partner site can replicate is
 * how cover actually works across the Missouri/Kansas state line, which is the
 * defining feature of this market: two states, two sets of rules, one metro.
 *
 * `faq` is rendered as visible content AND emitted as FAQPage JSON-LD. The two
 * must always be the same array — Google treats FAQ markup whose questions are not
 * visible on the page as spam.
 */
export const HUB_FAQ = {
  'personal-insurance': [
    {
      q: 'Do I need different cover if I live in Missouri but work in Kansas?',
      s: 'The two states set different minimums, so we check your limits against both. Tell us where the car is kept and where you drive, and we will confirm which rules apply.',
      a: 'Kansas requires personal injury protection and sets its own liability minimums. Our auto insurance page shows the Kansas limits and the law they come from.',
    },
    {
      q: 'Why does hail matter for home insurance around Kansas City?',
      s: "Many Kansas City area policies set a separate wind and hail deductible, often a percentage of your home's insured value. Some carriers also look closely at roof age and condition.",
      a: 'A low premium can hide a high wind and hail deductible, so we show you both numbers when we compare quotes. Our guide to wind and hail deductibles has a worked example.',
    },
    {
      q: 'Am I in a flood zone, and does it matter for insurance?',
      s: 'A standard home policy leaves out flood damage. A flood zone map decides whether a lender requires cover, not whether water can reach your home.',
      a: 'Flood insurers report that a meaningful share of claims come from outside high risk zones, usually after heavy rain. Our flood page explains the federal and private options.',
    },
    {
      q: 'Should I insure my home for what I paid or what it would cost to rebuild?',
      s: 'Insure for what it would cost to rebuild, not what you paid. Market value includes the land and moves with housing prices, not construction costs.',
      a: 'Insuring to market value can leave you short when you need to rebuild, because the land does not burn down and construction costs move on their own schedule.',
    },
    {
      q: 'Can I bundle home and auto, and is it cheaper?',
      s: 'Many carriers offer a discount when home and auto are placed together, but not every time, so we quote the bundle and separate policies.',
      a: 'The difference can go either way depending on the carriers and your details. We quote both before you commit.',
    },
  ],
  'business-insurance': [
    {
      q: 'What insurance does a Kansas City small business need?',
      s: 'Most businesses start with general liability, because landlords and clients often ask for proof of it. A business owners policy can bundle property cover with liability.',
      a: "Workers' compensation may be required by state law once you have employees, and the rules differ in Missouri and Kansas. Commercial auto matters once anyone drives for the business. The set of policies grows as the business does.",
    },
    {
      q: 'Do subcontractors need to be covered under my workers compensation?',
      s: 'Often not, if they are independent and carry their own cover. Uninsured subcontractors can be added to your payroll at audit, so collect a certificate of insurance from each one first.',
      a: 'A reclassification at audit can bring an unexpected premium bill. We help set up certificate collection before the first subcontractor starts.',
    },
    {
      q: 'My contract requires a certificate of insurance. How fast can you issue one?',
      s: 'Certificate requests are routine. How fast we can issue one depends on the policy and the carrier, so send us the contract wording and we will tell you what is possible.',
      a: 'We can name a landlord or general contractor as an additional insured where the policy allows it.',
    },
    {
      q: 'Does my general liability policy cover a data breach?',
      s: 'No. Cyber liability is a separate policy, and general liability does not respond to a data breach.',
      a: 'Notification and recovery costs arrive whether or not the breach was preventable, which is why small businesses ask about cyber cover separately.',
    },
    {
      q: 'We are a startup that just signed our first lease. What do we need first?',
      s: 'General liability, almost certainly, since a lease or first client contract often requires it. A business owners policy adds property cover, and cyber and employment practices can follow as you grow.',
      a: 'Starting early means the policies grow with the business instead of being added after a claim.',
    },
    {
      q: 'Do you work with my kind of business?',
      s: 'Some carriers write only certain industries. Tell us what you do and we will check which carriers on our panel offer cover for it.',
      a: 'The industries section on this page shows which carriers name which kinds of business on their own sites. Whether a carrier will quote you is decided by its underwriting.',
    },
  ],
  'life-insurance': [
    {
      q: 'How much life insurance do I actually need?',
    s: 'Enough to replace the income your household depends on, clear debts that would fall to someone else, and cover the years your children are dependent, worked from your real numbers.',
      a: "A multiple-of-salary rule of thumb ignores both your mortgage and your childcare costs, which is why we work from your real numbers instead.",
    },
    {
      q: 'When should I start looking at Medicare?',
    s: 'Start several months before you turn 65, because your initial enrollment window is time-limited and the choices made in it affect your options later.',
      a: "The window affects whether you can later be medically underwritten for a Supplement, so starting early costs nothing and avoids a rushed decision.",
    },
    {
      q: 'Is Medicare Advantage or a Medicare Supplement better?',
    s: 'Advantage plans usually cost less monthly but carry network restrictions; Supplements cost more monthly and cover far more predictably; which fits depends on your doctors and prescriptions.',
      a: "The deciding factors are your doctors, your prescriptions, and how much tolerance you have for unpredictable costs, so we walk through your actual situation before choosing.",
    },
    {
      q: 'Do I need a medical exam for life insurance?',
    s: 'Not always; some products need no exam, and where one is required we prepare you so your answers are right the first time.',
      a: "Where an exam is required, how you answer matters: getting it right the first time avoids a declined application on your record.",
    },
    {
      q: 'Why does the beneficiary wording on my policy matter so much?',
    s: 'A life policy pays whoever is named on the carrier form, not your will, so a stale or blank designation can send the money somewhere you never intended.',
      a: "A stale or blank designation is one of the most common and most expensive mistakes we find during a review.",
    },
  ],
};
/**
 * Every service page. `hub` must match a HUBS slug, or be 'specialty'.
 *
 * `key` is the stable identifier used by the JSON-LD `@id` and by internal links.
 */
/** Shared steps for the carrier directory pages. Only the first step changes per page. */
const STEPS = (first) => [
  first,
  'We request quotes from carriers on our panel that fit your situation.',
  'We send you the options we recommend and explain how they differ.',
  'We review the policy with you each year.',
];

export const SERVICES = [
  // ─────────────────────────── PERSONAL (9) ───────────────────────────
  {
    slug: 'home',
    hub: 'personal-insurance',
    name: 'Home Insurance',
    h1: 'Home Insurance in the Kansas City Metro',
    metaTitle: "Home Insurance in Lee's Summit & Kansas City | BIG",
    metaDescription:
      "Homeowners insurance for Kansas City metro homes, including wind and hail deductibles. Compare carriers with a local, Farmers-appointed agency.",
    blurb: 'Protection for the house you live in, its contents, and your liability as an owner.',
    form: 'personal',
    source: 'site:personal-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: 'What home insurance covers, in plain words',
    covers: [
      'Dwelling and other structures: the house itself, plus a garage, shed or fence',
      'Personal property: furniture, clothes and electronics, if they are stolen or damaged by a covered loss',
      'Personal liability: pays when someone is hurt on your property and makes a claim against you',
      'Loss of use: pays extra living costs if a covered loss makes your home unlivable',
      'Medical payments to others: small payments for injuries to guests, whoever is at fault',
    ],
    callout: {
      heading: 'Is your home insured for enough?',
      text: "What you paid for a house is not what it costs to rebuild it, and rebuild costs change every year. Tell us about your home and a licensed agent will estimate the cost to rebuild it and compare that with your cover. It takes about five minutes. The estimate is for insurance purposes and is not an appraisal.",
      label: 'Request a replacement cost review',
      href: '/forms/home-valuation',
    },
    searchIntent: 'homeowners insurance Kansas City',
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "Your house, other structures, belongings and your liability as an owner, after a covered loss."
        },
        {
          "label": "Does not protect",
          "text": "Flood, normal wear and tear, and often sewer backup or earthquake, unless you add cover."
        },
        {
          "label": "Often asked for by",
          "text": "Mortgage lenders, who usually require it while you owe on the home."
        },
        {
          "label": "Pairs with",
          "text": "Flood, umbrella, valuables cover and auto. Many carriers offer a discount when home and auto are placed together."
        },
        {
          "label": "To get a quote",
          "text": "Address, year built, roof age and material, size, and any claims."
        }
      ],
      "isForYou": {
        "heading": "Is your home insured the right way?",
        "intro": "Take a second look if any of these sound like you.",
        "items": [
          "You are buying a home and shopping for your first policy.",
          "Your premium went up at renewal and nothing about the house changed.",
          "Your roof is older, or you had hail damage in the past.",
          "You remodeled, or added a deck, garage or finished basement.",
          "You own jewelry, art or collections worth more than a standard policy pays.",
          "You rent part of the home or run a business from it."
        ]
      },
      "scenariosIntro": "These examples are made up. They show how a home policy may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The hail storm",
          "setup": "A hail storm damages your roof and siding. Your home is insured for $300,000 and the policy has a 2% wind and hail deductible.",
          "pays": "The policy may pay for repairs above your deductible. With a 2% deductible on a $300,000 home, you pay the first $6,000.",
          "notPays": "A policy with a flat deductible would work differently. That is why we compare the deductible as well as the premium."
        },
        {
          "title": "The kitchen fire",
          "setup": "A kitchen fire damages the kitchen, and smoke gets into the rest of the house. The family stays in a hotel while repairs are made.",
          "pays": "The policy may pay to repair the house, replace belongings and cover extra living costs, as the policy states.",
          "notPays": "It will not pay more than your limits. If the dwelling limit is below the real cost to rebuild, you pay the gap."
        },
        {
          "title": "The burst pipe and the storm",
          "setup": "A pipe bursts and floods the basement. A week later, heavy rain pushes water in through a basement window.",
          "pays": "Water from a sudden pipe break may be covered, as the policy states.",
          "notPays": "Water that rises or runs in from outside is flood. A standard home policy leaves it out, so you need a flood policy."
        }
      ],
      "coveredHeading": "What home insurance covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. This is the usual pattern.",
      "covered": [
        "The house and permanent fixtures",
        "Other structures, such as a garage, shed or fence",
        "Your belongings, if they are stolen or damaged by a covered loss",
        "Extra living costs if a covered loss makes the home unlivable",
        "Your liability if someone is hurt on your property",
        "Small medical payments for guests, whoever is at fault"
      ],
      "notCovered": [
        {
          "item": "Flood.",
          "why": "It needs its own policy."
        },
        {
          "item": "Earthquake.",
          "why": "It needs a separate policy or an endorsement."
        },
        {
          "item": "Normal wear and tear.",
          "why": "Insurance covers sudden loss, not upkeep."
        },
        {
          "item": "Sewer or drain backup.",
          "why": "Often excluded, and many policies offer it as an add on."
        },
        {
          "item": "Jewelry, art and collections above the limits.",
          "why": "They may need a scheduled endorsement."
        },
        {
          "item": "An appliance that breaks from age.",
          "why": "That is a home warranty matter, not insurance."
        }
      ],
      "compare": {
        "heading": "Two settings that change what you are paid",
        "intro": "Two choices on your policy decide how much a claim pays. Ask about both.",
        "rows": [
          {
            "left": "Replacement cost",
            "right": "Pays what it costs to buy the item or rebuild today, with no deduction for age."
          },
          {
            "left": "Actual cash value",
            "right": "Pays what the item is worth today, after a deduction for age and wear."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing home insurance",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "Where the home is, and local weather risk such as hail",
          "The home’s value and what it would cost to rebuild",
          "The age and condition of the roof",
          "Your coverage limits and deductibles",
          "Claims history for you and for the property"
        ],
        "limits": "Set the dwelling limit to the cost to rebuild, not the market value. Then check the wind and hail deductible, because it can be a percentage of that limit. We show you both numbers on every quote."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Do not shop on premium alone. Put the dwelling limit, the wind and hail deductible and the roof terms side by side first. A low premium with a high hail deductible can cost more on the day you need it."
      },
      "pairs": [
        {
          "label": "Flood insurance",
          "href": "/personal-insurance/flood",
          "why": "Flood is left out of a standard home policy."
        },
        {
          "label": "Umbrella insurance",
          "href": "/personal-insurance/umbrella",
          "why": "Adds liability limits above your home and auto."
        },
        {
          "label": "Valuables cover",
          "href": "/personal-insurance/valuable-articles",
          "why": "For jewelry, art and collections."
        },
        {
          "label": "Auto insurance",
          "href": "/personal-insurance/auto",
          "why": "Many carriers offer a discount when home and auto are placed together."
        },
        {
          "label": "Wind and hail deductibles",
          "href": "/blog/wind-hail-deductible-kansas-city",
          "why": "A worked example of how a percentage deductible adds up."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "The address and who lives there",
        "Year built and square footage",
        "Roof age and material",
        "Updates to plumbing, wiring and heating",
        "Claims in the last few years",
        "Any business use or short term rental of the home",
        "Your mortgage lender, if you have one"
      ]
    },
    carrierContent: {
      answer:
        "Home insurance pays to fix or rebuild your house after a covered loss, like a fire or storm. It also helps replace your belongings. In Kansas City, check your wind and hail deductible. It is often a percentage of your home's insured value, not a flat amount. We compare carriers that offer home cover, subject to underwriting.",
      stateRules: {
        heading: 'What catches Kansas City homeowners out',
        intro: 'Three things we explain on almost every home quote.',
        items: [
          {
            state: 'Wind and hail deductible',
            text: "Many policies in the Kansas City area set a separate deductible for wind and hail damage. It is often 1%, 2% or 5% of your home's insured value. On a $300,000 home, 2% means you pay the first $6,000.",
            source: { label: 'Our guide to wind and hail deductibles', url: '/blog/wind-hail-deductible-kansas-city' },
          },
          {
            state: 'Flood is a separate policy',
            text: 'A standard home policy leaves out flood damage. Flood cover comes from the federal flood program or a private flood insurer.',
            source: { label: 'Our flood insurance page', url: '/personal-insurance/flood' },
          },
          {
            state: 'Rebuild cost, not market value',
            text: 'Your dwelling limit should match what it costs to rebuild the house today, not what you paid or what it would sell for.',
            source: { label: 'Request a replacement cost review', url: '/forms/home-valuation' },
          },
        ],
      },
      carrierHeading: 'Carriers on our panel that publicly offer home insurance',
      carrierIntro:
        'Each carrier below names home insurance on its own website. That shows what the carrier offers. It does not mean every carrier will quote every home, or that each one is sold in both states.',
      carrierNote: 'Availability depends on your state, your home, its roof and underwriting.',
      carrierGroups: [
        { heading: 'Standard home insurance', items: ['farmers', 'allstate', 'chubb', 'liberty-mutual', 'national-general', 'nationwide', 'progressive', 'travelers', 'the-hartford'] },
        { heading: 'Online carriers', items: ['branch'] },
        { heading: 'Mobile and manufactured homes', items: ['foremost'] },
        { heading: 'Through independent agents and program administrators', items: ['homeowners-of-america', 'aegis'] },
      ],
      howWeWork: {
        heading: 'How we handle a home quote',
        steps: STEPS('You tell us about the home: its age, size, roof and any recent claims.'),
      },
    },
    faq: [
      {
        q: 'What is a home replacement cost review?',
        s: 'An estimate of what it would cost to rebuild your home today, used to check you are insured for enough.',
        a: 'You tell us about the house: its size, age, roof and features. A licensed agent estimates the rebuild cost and compares it with your dwelling limit. It is for insurance purposes and is not an appraisal.',
      },
      {
        q: "How much home insurance do I need in Lee's Summit or Kansas City?",
        s: "Enough to rebuild your home at today's construction costs, not what you paid for it.",
        a: 'We compare the dwelling limit with local rebuild costs, then set contents and liability around it. An annual review matters, because rebuild costs move every year.',
      },
      {
        q: 'Why is my wind and hail deductible a percentage?',
        s: "Many Kansas City area policies set a separate wind and hail deductible as a percentage of your home's insured value, often 1%, 2% or 5%. On a $300,000 home, 2% is $6,000.",
        a: 'A low premium can hide a high wind and hail deductible, so we show you both numbers when we compare quotes. Your deductible for other claims, such as a kitchen fire, can still be a flat amount.',
      },
      {
        q: 'Does home insurance cover flooding?',
        s: 'No. A standard home policy leaves out flood damage. You need a separate flood policy, from the federal flood program or a private flood insurer.',
        a: 'Flood cover usually has a waiting period before it starts, so the time to buy it is before the storm. We can quote flood next to your home policy. See our flood insurance page for how the options differ.',
      },
      {
        q: 'Will filing a claim raise my premium?',
        s: 'It can, depending on the claim and the carrier.',
        a: 'That is why we talk through a claim with you before you file. Sometimes a repair costs less than the long term effect on your premium.',
      },
      {
        q: 'Can an older roof stop me getting cover?',
        s: 'It can. Some carriers look closely at roof age and condition, so we ask about your roof early and start with carriers more likely to quote it.',
        a: 'Tell us the age and material of the roof when you ask for a quote. Whether a carrier will quote the home, and on what terms, is decided by its underwriting.',
      },
    ],
  },
  {
    slug: 'auto',
    hub: 'personal-insurance',
    name: 'Auto Insurance',
    h1: 'Auto Insurance in the Kansas City Metro',
    metaTitle: "Auto Insurance in Lee's Summit & Kansas City | BIG",
    metaDescription:
      "Compare auto insurance from carriers that offer it in Missouri and Kansas. Farmers-appointed agency in Lee's Summit. Call (816) 868-1787.",
    blurb: 'Liability, collision and comprehensive cover for the vehicles you drive every day.',
    form: 'personal',
    source: 'site:personal-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: 'What auto insurance covers, in plain words',
    covers: [
      'Liability: pays for injury and damage you cause to other people and their property',
      'Collision: pays to repair your car after a crash, whoever is at fault',
      'Comprehensive: pays for damage that is not a crash, such as theft, hail or a fallen tree',
      'Uninsured and underinsured motorist: pays for your injuries when the other driver has no insurance, or too little',
      'Personal injury protection (PIP): helps pay medical costs and related losses after a crash, for the people in your car and others your car hits. Kansas requires it',
      'Roadside assistance and rental reimbursement: optional extras on many policies, with limits that vary by carrier',
      'Deductible: the amount you pay first on a collision or comprehensive claim. The policy pays the rest, up to its limit',
    ],
    searchIntent: 'auto insurance quotes Kansas City',
    /**
     * Carrier directory content (docs/carrier-content-plan.md). Every carrier named here must
     * have an "auto" fact in src/config/carrier-facts.js or the build stops.
     */
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "You and other people after a crash, a theft or storm damage, as the policy states."
        },
        {
          "label": "Does not protect",
          "text": "Normal wear and maintenance, or a vehicle used for business unless the policy allows it."
        },
        {
          "label": "Required by",
          "text": "The state, and lenders if you finance or lease the car."
        },
        {
          "label": "Pairs with",
          "text": "Home insurance, umbrella and roadside or rental add ons."
        },
        {
          "label": "To get a quote",
          "text": "Drivers, vehicles, where the car is kept, and any recent claims or tickets."
        }
      ],
      "isForYou": {
        "heading": "Is your auto policy right for you?",
        "intro": "Take a second look if any of these sound like you.",
        "items": [
          "You just bought or leased a car.",
          "You moved, or you live in one state and work in the other.",
          "A teen is learning to drive.",
          "Your renewal went up and your record did not change.",
          "You own a classic or collector car.",
          "You have had a ticket, a lapse in cover or an accident."
        ]
      },
      "moments": {
        "heading": "Situations around the Kansas City metro",
        "items": [
          {
            "who": "Drivers who cross the state line",
            "risk": "Missouri and Kansas set different minimums, so check your limits against both."
          },
          {
            "who": "Hail season",
            "risk": "Comprehensive cover may pay for hail damage to a car, above the deductible."
          },
          {
            "who": "Teen and new drivers",
            "risk": "Adding a driver changes the policy and the price."
          },
          {
            "who": "Classic and collector cars",
            "risk": "Collector carriers write separate policies with their own rules."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how an auto policy may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The rear end collision",
          "setup": "Another driver hits you at a red light.",
          "pays": "The at fault driver’s liability cover may pay for your repairs. Your own collision cover, if you carry it, may pay first so you are not left waiting.",
          "notPays": "Collision has a deductible, and a liability only policy does not repair your own car."
        },
        {
          "title": "The uninsured driver",
          "setup": "A driver with no insurance hits your car and you are hurt.",
          "pays": "Uninsured motorist cover may pay your medical bills and related costs. In Kansas, personal injury protection also applies.",
          "notPays": "Without uninsured motorist cover, you may have to pay costs yourself or take the driver to court."
        },
        {
          "title": "The hail storm",
          "setup": "Hail dents the hood and roof of a car parked outside.",
          "pays": "Comprehensive cover may pay for the repairs above your deductible, if you carry it.",
          "notPays": "Liability and collision cover do not pay for hail."
        }
      ],
      "coveredHeading": "What auto insurance covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Liability: injury and damage you cause to other people",
        "Collision: damage to your car in a crash",
        "Comprehensive: theft, hail, a fallen tree and similar",
        "Uninsured and underinsured motorist cover",
        "Personal injury protection (Kansas requires it) or medical payments",
        "Roadside and rental cover, as add ons"
      ],
      "notCovered": [
        {
          "item": "Normal wear and maintenance.",
          "why": "Insurance covers sudden loss, not upkeep."
        },
        {
          "item": "Damage you cause on purpose.",
          "why": "Policies exclude it."
        },
        {
          "item": "Business use.",
          "why": "Unless the policy allows it."
        },
        {
          "item": "Tires and parts that wear out.",
          "why": "They are not sudden loss."
        },
        {
          "item": "Belongings left in the car.",
          "why": "They often fall under your home or renters policy."
        },
        {
          "item": "Losses outside the policy period.",
          "why": "Cover must be in force when the loss happens."
        }
      ],
      "compare": {
        "heading": "Which cover pays when",
        "intro": "Auto cover is several covers in one policy. This shows which one responds to each situation.",
        "rows": [
          {
            "left": "You hit someone",
            "right": "Your liability cover"
          },
          {
            "left": "Someone hits you and they are insured",
            "right": "Their liability cover, or your collision if you want repairs sooner"
          },
          {
            "left": "A driver with no insurance hits you",
            "right": "Uninsured motorist cover"
          },
          {
            "left": "Hail, theft or a fallen tree",
            "right": "Comprehensive cover"
          }
        ]
      },
      "choosing": {
        "heading": "Choosing auto insurance",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "The drivers, their ages and driving records",
          "The vehicle: its type, age and value",
          "Where it is kept",
          "How far you drive",
          "Your claims history",
          "The limits and deductibles you choose"
        ],
        "limits": "State minimums are the least the law allows. Ask for the same limits on every quote, so the quotes compare on price and not on how much protection they give."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Compare quotes at the same limits and deductibles. A lower price with lower limits is a different product, so we line them up first."
      },
      "pairs": [
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "Many carriers offer a discount when home and auto are placed together."
        },
        {
          "label": "Umbrella insurance",
          "href": "/personal-insurance/umbrella",
          "why": "Adds liability limits above your auto and home."
        },
        {
          "label": "Motorcycle, RV and boat",
          "href": "/personal-insurance/motorcycle-rv-boat",
          "why": "These need their own policies."
        },
        {
          "label": "Bundling home and auto",
          "href": "/blog/bundle-home-and-auto-insurance-missouri",
          "why": "When bundling helps and when it does not."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "Each driver’s name, birth date and license number",
        "Each vehicle: year, make, model and VIN",
        "Where the vehicles are kept",
        "How far you drive each year",
        "Your current policy and its limits",
        "Tickets or accidents in the last few years",
        "Your lender, if you finance or lease"
      ]
    },
    carrierContent: {
      answer:
        "Missouri and Kansas both require car insurance, and the minimums differ. Kansas also requires personal injury protection, which helps pay medical bills after a crash. We compare carriers that offer auto insurance, from standard to collector, so you can see more than one option. What you can get depends on your record and underwriting.",
      stateRules: {
        heading: 'Car insurance rules in Missouri and Kansas',
        intro:
          'The Kansas City metro crosses the state line, and the two states set different minimums. These are the least the law allows, not what we suggest.',
        items: [
          {
            state: 'Kansas',
            text: 'Kansas requires at least $25,000 for injury to one person, $50,000 for injury to two or more people, and $25,000 for property damage, in any one accident. Kansas car policies must also include personal injury protection. Kansas lawmakers are due to study these limits starting in 2026.',
            source: {
              label: 'Kansas statute K.S.A. 40-3107',
              url: 'https://www.kslegislature.gov/b2025_26/laws/040_000_0000_chapter/040_031_0000_article/040_031_0007_section/040_031_0007_k/',
            },
          },
          {
            state: 'Missouri',
            text: 'Missouri sets its own minimum limits for liability and for uninsured motorist cover. We do not print the figures here, because they can change. Ask us for the current Missouri limits when you quote, or check with the Missouri Department of Commerce and Insurance.',
          },
        ],
      },
      carrierHeading: 'Carriers on our panel that publicly offer auto insurance',
      carrierIntro:
        'Each carrier below names auto insurance on its own website. That shows what the carrier offers. It does not mean every carrier will quote every driver, or that each one is sold in both states.',
      carrierNote: 'Availability depends on your state, your record and underwriting.',
      carrierGroups: [
        {
          heading: 'Standard auto insurance',
          items: ['farmers', 'allstate', 'chubb', 'liberty-mutual', 'national-general', 'nationwide', 'progressive', 'travelers'],
        },
        { heading: 'Online carriers', items: ['branch', 'clearcover'] },
        { heading: 'A carrier that lists its states', items: ['gainsco'] },
        { heading: 'Drivers who have had trouble finding cover', items: ['bristol-west'] },
        { heading: 'Classic and collector cars', items: ['hagerty', 'jc-taylor', 'foremost'] },
      ],
      howWeWork: {
        heading: 'How we handle an auto quote',
        steps: [
          'You tell us about your drivers, vehicles and current cover.',
          'We request quotes from carriers on our panel that fit your situation.',
          'We send you the options we recommend and explain how they differ.',
          'We review the policy with you each year.',
        ],
      },
    },
    faq: [
      {
        q: 'What are the car insurance minimums in Kansas?',
        s: 'Kansas requires at least $25,000 for injury to one person, $50,000 for injury to two or more people and $25,000 for property damage, plus personal injury protection.',
        a: 'These limits are in Kansas law (K.S.A. 40-3107), which also says lawmakers will study whether to change them starting in 2026. They are minimums, so a serious crash can cost more than they pay. We talk through higher limits when we quote.',
      },
      {
        q: 'What are the car insurance minimums in Missouri?',
        s: 'Missouri sets its own minimum limits for liability and uninsured motorist cover. Ask us for the current Missouri figures when you quote.',
        a: 'Minimums change over time, so we do not print a number here that could go out of date. We confirm the current figures with you at quote time. The minimum is the least the law allows, and a serious crash can cost more than it pays.',
      },
      {
        q: 'I live in Missouri and work in Kansas. Which rules apply?',
        s: 'The two states set different minimums, so we check your limits against both. Tell us where the car is kept and where you drive, and we will confirm which rules apply to your policy.',
        a: 'Kansas requires personal injury protection and sets its own liability minimums. If you cross the state line often, we check your cover against both states so you are not short on either side.',
      },
      {
        q: 'Can a classic car go on my regular auto policy?',
        s: 'It depends on the carrier. Collector carriers such as Hagerty, J.C. Taylor and Foremost write policies for classic cars, and J.C. Taylor asks for hobby use, a locked garage and a separate everyday vehicle.',
        a: "J.C. Taylor's collector policies pay an agreed value, an amount set when you buy the policy, if the car is a total loss. It also sets a minimum vehicle age that varies by state. Farmers has a classic car page as well. Ask us which of these fits your car.",
      },
      {
        q: 'What if I have a DUI or no prior insurance?',
        s: 'Some carriers on our panel, such as Bristol West, describe cover for drivers with a DUI, no prior insurance or poor credit. Whether you qualify, and the price, depends on underwriting.',
        a: 'Bristol West is part of Farmers Insurance Group. Not every driver will qualify, and the cover and cost can differ from a standard policy. Tell us about your record when you ask for a quote, so we look at the right carriers first.',
      },
      {
        q: 'Who has the cheapest car insurance in Missouri?',
        s: 'No single carrier is cheapest for everyone. Price depends on your drivers, vehicles, record, address and the cover you choose, so the way to find out is to compare quotes.',
        a: 'We request quotes from carriers on our panel that fit your situation and send you the options we recommend. We do not promise a lowest price, because carriers rate each driver differently and a quote is subject to underwriting.',
      },
      {
        q: 'Can I bundle my home and auto insurance?',
        s: 'Many carriers offer a discount when home and auto are placed together, but not every time, so we quote them bundled and separately.',
        a: 'The difference can go either way depending on the carriers and your details. Our guide to bundling home and auto insurance in Missouri explains how it works.',
      },
    ],
  },
  {
    slug: "renters",
    hub: 'personal-insurance',
    name: "Renters Insurance",
    h1: "Renters Insurance",
    metaTitle: "Renters Insurance in Kansas City, MO & KS | BIG",
    metaDescription:
      "Renters insurance covers your belongings, liability and living costs. See what it covers, who offers it, and get a quote from a local Farmers agency.",
    blurb: "Your landlord insures the building. Renters insurance insures everything you own.",
    form: 'personal',
    source: 'site:personal-insurance + carrier facts (src/config/carrier-facts.js)',
    covers: [
      "Personal property, whether at home or in transit",
      "Personal liability",
      "Loss of use, which is somewhere to stay if the unit becomes unlivable",
      "Medical payments to others",
      "Off-premises theft, including from a vehicle",
    ],
    searchIntent: "renters insurance Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "Your belongings, your liability to other people, and extra living costs after a covered loss."
        },
        {
          "label": "Does not protect",
          "text": "The building itself, flood unless added, or items the policy limits or excludes."
        },
        {
          "label": "Often asked for by",
          "text": "Landlords and managed communities, who may ask for proof in the lease."
        },
        {
          "label": "Pairs with",
          "text": "Auto insurance, umbrella and valuables cover."
        },
        {
          "label": "To get a quote",
          "text": "Your address, the type of building, what you own and any recent claims."
        }
      ],
      "isForYou": {
        "heading": "Is renters insurance right for you?",
        "intro": "If you rent, it probably is. Look closer if any of these sound like you.",
        "items": [
          "You rent an apartment, a house or a room.",
          "A fire or a theft would mean replacing most of what you own.",
          "Your lease asks for renters insurance.",
          "You share the place with roommates.",
          "You work from home with a laptop and other gear.",
          "You own a bike, jewelry or electronics that travel with you."
        ]
      },
      "moments": {
        "heading": "Situations around the Kansas City metro",
        "items": [
          {
            "who": "Apartment tenants",
            "risk": "A fire or a burst pipe in the next unit damages your things."
          },
          {
            "who": "Students and first time renters",
            "risk": "A laptop, a bike and a few pieces of furniture are your main assets."
          },
          {
            "who": "Roommates",
            "risk": "Check who is named on the policy, because a policy covers the people it names."
          },
          {
            "who": "Renters of houses",
            "risk": "A yard, steps and guests bring liability to your door."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how renters insurance may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The pipe upstairs",
          "setup": "A pipe bursts in the unit above yours. Water ruins your couch, your TV and your clothes.",
          "pays": "Renters insurance may pay to repair or replace your belongings, less your deductible. It may also help with a hotel if you cannot stay in the unit.",
          "notPays": "It does not repair the building, which your landlord insures. Water that comes in from outside, such as a flood, is generally excluded."
        },
        {
          "title": "The guest who falls",
          "setup": "A guest trips on a loose rug in your living room, breaks an ankle and asks you to pay.",
          "pays": "The liability part may pay the guest’s medical costs and your legal defense, up to the policy limit.",
          "notPays": "It does not pay your own injuries, and it does not respond to harm done on purpose."
        },
        {
          "title": "The laptop in the car",
          "setup": "Your laptop is stolen from your car while you are at a coffee shop.",
          "pays": "Many renters policies may cover belongings away from home, as the policy states, above your deductible.",
          "notPays": "Some policies limit theft from a vehicle, and a special item can have a low limit unless it is listed."
        }
      ],
      "coveredHeading": "What renters insurance covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Your belongings, such as furniture, clothes and electronics",
        "Belongings away from home, as the policy states",
        "Liability if you are responsible for injury or damage to someone else",
        "Medical payments to others, as the policy states",
        "Extra living costs if a covered loss makes the unit unlivable",
        "Theft, fire and the other causes the policy names"
      ],
      "notCovered": [
        {
          "item": "The building itself.",
          "why": "That is your landlord’s policy."
        },
        {
          "item": "Flood.",
          "why": "It needs its own policy."
        },
        {
          "item": "A roommate’s belongings.",
          "why": "Often left out unless the roommate is named on the policy."
        },
        {
          "item": "Jewelry and collections above the limits.",
          "why": "They may need to be listed on the policy."
        },
        {
          "item": "Normal wear and tear.",
          "why": "Insurance covers sudden loss, not age."
        },
        {
          "item": "Business equipment and stock.",
          "why": "A business policy covers them."
        }
      ],
      "compare": {
        "heading": "Two ways a claim can be paid",
        "intro": "Ask which of these a quote uses. It changes what you are paid for an older item.",
        "rows": [
          {
            "left": "Replacement cost",
            "right": "Pays to buy a new item of like kind, without subtracting for age."
          },
          {
            "left": "Actual cash value",
            "right": "Pays what the used item was worth, after subtracting for age and wear."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing renters insurance",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "Where the unit is and what kind of building it is",
          "How much you want to insure",
          "The deductible you choose",
          "The liability limit you choose",
          "Claims history",
          "Safety features such as alarms, where the carrier asks"
        ],
        "limits": "Add up what you own, room by room, and ask whether the policy pays replacement cost. Most people own more than they guess. Choose a liability limit with your savings in mind, and ask about an umbrella if you want more."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Make a home inventory before you buy. Film each room, open the closets and drawers, and note brands and serial numbers on electronics. It helps you pick a limit, and it speeds a claim."
      },
      "pairs": [
        {
          "label": "Auto insurance",
          "href": "/personal-insurance/auto",
          "why": "Many carriers may offer a discount when renters and auto are placed together."
        },
        {
          "label": "Umbrella insurance",
          "href": "/personal-insurance/umbrella",
          "why": "Adds liability limits above renters and auto."
        },
        {
          "label": "Valuables cover",
          "href": "/personal-insurance/valuable-articles",
          "why": "For jewelry and other items worth more than a policy pays."
        },
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "The next step if you buy a place."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "Your address and the type of building",
        "Who lives there, and who should be named",
        "A rough list of what you own and its value",
        "Valuable items such as jewelry or electronics",
        "Your lease, if it names required cover",
        "Claims in the last few years"
      ]
    },
    carrierContent: {
      answer:
        "Renters insurance protects your belongings, your liability and your living costs when you rent a home. Your landlord insures the building, not your things or your legal responsibility to guests. It may pay after a fire, a theft or a guest's injury. We compare carriers that offer it, subject to underwriting.",
      carrierHeading: "Carriers on our panel that publicly offer renters insurance",
      carrierIntro:
        "Each carrier below names renters insurance on its own website. That shows what the carrier offers. It does not mean every carrier will quote every home, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your address, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a page for this line", items: ["farmers", "allstate", "foremost", "national-general", "nationwide", "travelers", "progressive", "liberty-mutual"] },
      ],
      howWeWork: {
        heading: "How we handle a quote for renters insurance",
        steps: STEPS("You tell us about the place you rent and what you own."),
      },
    },
    faq: [
      {
        q: "Doesn't my landlord's policy cover my things?",
        s: "No. A landlord’s policy usually covers the building, not your belongings or your liability to guests.",
        a: "If a fire or a burst pipe destroys your furniture, or a guest is hurt in your unit, the landlord’s policy generally does not answer for it. Check your lease for who insures what.",
      },
      {
        q: "How much renters insurance do I need?",
        s: "Enough to replace what you own, plus a liability limit that fits what you could lose.",
        a: "Add up your belongings room by room, and ask whether the policy pays replacement cost. We help you set both numbers.",
      },
      {
        q: "Does it cover my laptop away from home?",
        s: "Many renters policies cover belongings away from home, as the policy states. The limit and the conditions vary.",
        a: "Theft from a vehicle and high value items may have lower limits. We confirm the off premises terms when we quote.",
      },
      {
        q: "Does my roommate need their own policy?",
        s: "Usually. A policy covers the people named on it.",
        a: "A roommate who is not named may not be covered. Some carriers let you add a roommate, so ask us when you quote.",
      },
      {
        q: "Will my landlord require it?",
        s: "Many do. Some leases and managed communities ask for proof of renters cover.",
        a: "Check your lease for a minimum liability limit and for whether the landlord must be listed. Send us the wording and we match it.",
      },
      {
        q: "Does renters insurance cover flood?",
        s: "No. Flood needs its own policy.",
        a: "Renters can buy flood cover for their belongings even though the building is not theirs. See our flood page for the options.",
      },
    ],
  },
  {
    slug: "condo",
    hub: 'personal-insurance',
    name: "Condo Insurance",
    h1: "Condo Insurance",
    metaTitle: "Condo Insurance in Kansas City, MO & KS | BIG",
    metaDescription:
      "Condo insurance covers what your association's policy does not. See what it covers, which carriers offer it, and compare with a local Farmers agency.",
    blurb: "Walls-in coverage built around whatever your HOA master policy already handles.",
    form: 'personal',
    source: 'site:personal-insurance + carrier facts (src/config/carrier-facts.js)',
    covers: [
      "Building property, meaning fixtures, cabinets and improvements inside your unit",
      "Personal property",
      "Loss assessment, when the HOA bills owners for a shared loss",
      "Personal liability",
      "Loss of use",
    ],
    searchIntent: "condo insurance Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "The inside of your unit, your belongings, your liability and extra living costs after a covered loss."
        },
        {
          "label": "Does not protect",
          "text": "The building shell and common areas, which the association insures, or flood unless added."
        },
        {
          "label": "Often asked for by",
          "text": "Mortgage lenders and some associations."
        },
        {
          "label": "Pairs with",
          "text": "Auto insurance, umbrella, flood and valuables cover."
        },
        {
          "label": "To get a quote",
          "text": "Your address, the association’s name, what you own and the master policy details."
        }
      ],
      "isForYou": {
        "heading": "Is condo insurance right for you?",
        "intro": "If you own a unit, you probably need your own policy. Look closer if any of these sound like you.",
        "items": [
          "You own a condo, a townhome or a co-op unit.",
          "You are buying a unit and the lender asks for proof of cover.",
          "Your association’s rules say owners must carry a policy.",
          "You have upgraded the kitchen, floors or bathrooms.",
          "You are not sure what the association actually insures.",
          "You rent the unit out, which is a different policy."
        ]
      },
      "moments": {
        "heading": "Situations around the Kansas City metro",
        "items": [
          {
            "who": "Condo owners",
            "risk": "The association insures the shell. You insure the interior and what you own."
          },
          {
            "who": "Townhome owners",
            "risk": "Some associations insure the building and some do not. The documents say which."
          },
          {
            "who": "Owners who upgraded",
            "risk": "Better finishes may need a higher limit."
          },
          {
            "who": "Owners who rent the unit out",
            "risk": "They need landlord cover. See our landlord page."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how condo insurance may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The kitchen fire",
          "setup": "A fire starts in your kitchen. It damages the cabinets, the floors and the appliances, and the smoke gets into your clothes.",
          "pays": "Your policy may pay to repair the inside of your unit, as the policy and the association’s rules state, and to replace your belongings.",
          "notPays": "It does not pay for the building shell or the common areas. The association’s policy handles those."
        },
        {
          "title": "The shared loss bill",
          "setup": "A storm badly damages the building, and the association’s insurance falls short. The association bills each owner for a share.",
          "pays": "Loss assessment cover, where your policy includes it, may pay your share up to its limit.",
          "notPays": "Policies limit and condition it, so it may not respond to every kind of assessment. We read the wording."
        },
        {
          "title": "The neighbor’s leak",
          "setup": "Water from a leak in your unit damages the unit below.",
          "pays": "The liability part may pay the neighbor’s repairs and your legal defense, up to the policy limit.",
          "notPays": "It may not pay to fix a pipe that failed from wear. That is maintenance."
        }
      ],
      "coveredHeading": "What condo insurance covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "The inside of your unit, such as walls, floors, cabinets and fixtures, as the policy states",
        "Improvements you made to the unit",
        "Your belongings",
        "Loss assessment, where the policy includes it",
        "Liability if you are responsible for injury or damage to someone else",
        "Extra living costs if a covered loss makes the unit unlivable"
      ],
      "notCovered": [
        {
          "item": "The building shell and common areas.",
          "why": "The association’s master policy covers them."
        },
        {
          "item": "Flood.",
          "why": "It needs its own policy."
        },
        {
          "item": "Earthquake.",
          "why": "It needs a separate policy or an endorsement."
        },
        {
          "item": "Normal wear and tear.",
          "why": "Insurance covers sudden loss, not age."
        },
        {
          "item": "Jewelry and collections above the limits.",
          "why": "They may need to be listed on the policy."
        },
        {
          "item": "Renting the unit out.",
          "why": "That needs a landlord policy."
        }
      ],
      "compare": {
        "heading": "Condo, townhome or house?",
        "intro": "The difference is how much of the building the association insures. Your documents settle it.",
        "rows": [
          {
            "left": "A house policy",
            "right": "Insures the whole house and the land it sits on."
          },
          {
            "left": "A condo policy",
            "right": "Insures the interior and your belongings, and works alongside the association’s master policy."
          },
          {
            "left": "A townhome",
            "right": "Depends on the association. Some insure the building and some do not, so read the documents."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing condo insurance",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "What the association’s master policy covers",
          "The size of the unit and the quality of its finishes",
          "What you own",
          "The location and the building’s age",
          "Claims history",
          "The limits and deductible you choose"
        ],
        "limits": "Ask the association for its master policy summary and its bylaws. They show where the association’s cover ends and yours begins. Then set the interior limit to the cost to rebuild your finishes, and the belongings limit to what you own. Ask about the loss assessment limit too."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Ask your association for its master policy summary before you shop. Some associations insure from the bare walls out, and others insure less. The documents say which, and the answer changes the cover you need."
      },
      "pairs": [
        {
          "label": "Auto insurance",
          "href": "/personal-insurance/auto",
          "why": "Many carriers may offer a discount when condo and auto are placed together."
        },
        {
          "label": "Umbrella insurance",
          "href": "/personal-insurance/umbrella",
          "why": "Adds liability limits above condo and auto."
        },
        {
          "label": "Flood insurance",
          "href": "/personal-insurance/flood",
          "why": "Flood is left out of a condo policy."
        },
        {
          "label": "Landlord insurance",
          "href": "/personal-insurance/landlord",
          "why": "If you rent the unit out."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "Your address and unit number",
        "The association’s name and its master policy summary",
        "The year built and the size of the unit",
        "Upgrades you made, such as kitchens or floors",
        "A rough list of what you own",
        "Your lender, if you have one",
        "Claims in the last few years",
        "Whether you rent the unit out"
      ]
    },
    carrierContent: {
      answer:
        "Condo insurance covers what your association's master policy does not. That usually means the inside of your unit, your belongings, your liability and your share of some shared losses. Your association's documents set the line. We compare carriers that offer it, subject to underwriting.",
      carrierHeading: "Carriers on our panel that publicly offer condo insurance",
      carrierIntro:
        "Each carrier below names condo insurance on its own website. That shows what the carrier offers. It does not mean every carrier will quote every home, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your address, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a page for this line", items: ["farmers", "allstate", "foremost", "homeowners-of-america", "liberty-mutual", "national-general", "nationwide", "travelers", "progressive"] },
        { heading: "Names it in its menu", items: ["chubb"] },
      ],
      howWeWork: {
        heading: "How we handle a quote for condo insurance",
        steps: STEPS("You tell us about the unit and send your association’s master policy summary if you have it."),
      },
    },
    faq: [
      {
        q: "How is condo insurance different from homeowners insurance?",
        s: "The association’s master policy covers the building shell and common areas. Your policy covers the interior, your belongings and your liability.",
        a: "Your documents set where the line falls. Getting that split right avoids gaps and double cover.",
      },
      {
        q: "What is loss assessment cover?",
        s: "If the association has a loss that its insurance does not fully cover, it can bill owners for a share. Loss assessment cover may pay your share, up to its limit.",
        a: "Limits and conditions vary, so we check the master policy and suggest a limit.",
      },
      {
        q: "Do I need to send you my association documents?",
        s: "It helps. The master policy and the bylaws show where the association’s responsibility ends and yours begins.",
        a: "Without them we ask questions, and the quote may change once we see the documents.",
      },
      {
        q: "What is an HO-6 policy?",
        s: "HO-6 is the industry name for a condo owner’s policy. It goes beyond the association’s insurance.",
        a: "It generally covers the interior, your belongings, liability and extra living costs. Carriers name their versions differently.",
      },
      {
        q: "Does it cover my unit if I rent it out?",
        s: "Not as a landlord policy. Renting the unit out may need landlord cover.",
        a: "Tell us if you rent the unit, even for part of the year, so we place the right policy. See our landlord page.",
      },
      {
        q: "Does condo insurance cover flood?",
        s: "No. Flood needs its own policy.",
        a: "A condo owner can buy flood cover for the inside of the unit and for belongings. See our flood page.",
      },
    ],
  },
  {
    slug: "landlord",
    hub: 'personal-insurance',
    name: "Landlord & Rental Property Insurance",
    h1: "Landlord & Rental Property Insurance",
    metaTitle: "Landlord Insurance in Kansas City, MO & KS | BIG",
    metaDescription:
      "Landlord insurance for rental homes, duplexes and condos. See what it covers, who offers it, and compare carriers with a local Farmers agency.",
    blurb: "For property you rent out, including the rent you lose when it becomes unlivable.",
    form: 'personal',
    source: 'site:personal-insurance + carrier facts (src/config/carrier-facts.js)',
    covers: [
      "The dwelling itself",
      "Loss of rents while the unit is uninhabitable",
      "Landlord liability",
      "Fair rental value",
      "Premises liability for common areas",
    ],
    searchIntent: "landlord insurance Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "The rental building, your liability as the owner, and rent you lose after a covered loss."
        },
        {
          "label": "Does not protect",
          "text": "Your tenant’s belongings, normal wear and maintenance, or flood unless added."
        },
        {
          "label": "Often asked for by",
          "text": "Lenders on a rental property."
        },
        {
          "label": "Pairs with",
          "text": "Umbrella, flood, and a lease that requires renters insurance."
        },
        {
          "label": "To get a quote",
          "text": "The address, the type and age of the property, the number of units and the rental history."
        }
      ],
      "isForYou": {
        "heading": "Is landlord insurance right for you?",
        "intro": "If you own a property that someone else lives in, look closely. Check whether any of these sound like you.",
        "items": [
          "You rent out a house, a duplex or a condo.",
          "You moved and kept your old home as a rental.",
          "You rent a home or a room by the night or by the week.",
          "Your lender requires cover on the rental.",
          "The property may sit empty between tenants.",
          "You own a small building with up to four units."
        ]
      },
      "moments": {
        "heading": "Who it fits around the Kansas City metro",
        "items": [
          {
            "who": "Single family rental owners",
            "risk": "One house, one tenant and a mortgage to protect."
          },
          {
            "who": "Duplex and small building owners",
            "risk": "Several households under one roof and shared areas."
          },
          {
            "who": "Condo landlords",
            "risk": "The association covers the shell. You cover the interior and your exposure."
          },
          {
            "who": "Accidental landlords",
            "risk": "You moved, kept the house and became a landlord."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how landlord insurance may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The kitchen fire in the rental",
          "setup": "A cooking fire damages the kitchen of a rental house, and the tenants have to move out for weeks.",
          "pays": "Landlord cover may pay to repair the dwelling. With fair rental income cover, it may also pay part of the rent you lose while the unit is unlivable.",
          "notPays": "It does not replace the tenant’s belongings. That is renters insurance."
        },
        {
          "title": "The guest on the step",
          "setup": "A tenant’s guest falls on a broken step outside the rental and says the step was your responsibility.",
          "pays": "Landlord liability may pay the guest’s medical costs and your legal defense, up to the policy limit.",
          "notPays": "Policies may exclude losses that come from poor upkeep."
        },
        {
          "title": "The empty house",
          "setup": "A house sits empty for two months between tenants, and a pipe freezes.",
          "pays": "Some policies may pay for a covered loss at a vacant property.",
          "notPays": "Many policies restrict cover after a set number of days empty. Tell us about gaps, so we can arrange the right terms."
        }
      ],
      "coveredHeading": "What landlord insurance covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "The dwelling, and permanent fixtures",
        "Other structures, such as a detached garage or a shed",
        "Fair rental income: rent you lose while a covered loss makes the unit unlivable",
        "Liability if a tenant or a visitor is hurt and holds you responsible",
        "Medical payments to others, as the policy states",
        "Your own appliances and equipment at the property, where included"
      ],
      "notCovered": [
        {
          "item": "Your tenant’s belongings.",
          "why": "That is the tenant’s renters insurance."
        },
        {
          "item": "Breakdowns and basic maintenance.",
          "why": "Insurance covers sudden loss, not upkeep."
        },
        {
          "item": "Flood.",
          "why": "It needs its own policy."
        },
        {
          "item": "Long vacancy.",
          "why": "Cover often narrows after a set number of days empty."
        },
        {
          "item": "Damage from poor upkeep.",
          "why": "Policies commonly exclude it."
        },
        {
          "item": "Short term rental use.",
          "why": "Only where the policy allows it."
        }
      ],
      "compare": {
        "heading": "Landlord or homeowners policy?",
        "intro": "A policy is written for how the property is used. This shows how the choices differ.",
        "rows": [
          {
            "left": "A homeowners policy",
            "right": "Written for an owner who lives in the home. Renting it out can change the risk."
          },
          {
            "left": "A landlord policy",
            "right": "Written for a property you rent to others, with cover for lost rent."
          },
          {
            "left": "Named perils or broader cover",
            "right": "Some carriers list the causes of loss they cover. Others offer broader cover, subject to exclusions."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing landlord insurance",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "The property type, age and condition",
          "The roof and the building’s systems",
          "The number of units",
          "The location",
          "Rental history and how often it sits empty",
          "Claims history and the limits you choose"
        ],
        "limits": "Set the dwelling limit to the cost to rebuild. Choose a liability limit with your other assets in mind, and ask about an umbrella if you own several properties. Ask how long the property can sit empty before cover narrows."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Put renters insurance in your lease. It protects your tenant, and it keeps their loss from turning into a dispute with you."
      },
      "pairs": [
        {
          "label": "Umbrella insurance",
          "href": "/personal-insurance/umbrella",
          "why": "Adds liability limits above the landlord policy."
        },
        {
          "label": "Flood insurance",
          "href": "/personal-insurance/flood",
          "why": "Flood is left out of a landlord policy."
        },
        {
          "label": "Renters insurance",
          "href": "/personal-insurance/renters",
          "why": "Ask your tenants to carry it."
        },
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "For a home you live in yourself."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "The address and the type of property",
        "The number of units",
        "The year built, the roof age and any updates",
        "Rent amounts and how long tenants stay",
        "How often the property sits empty",
        "Your lender, if you have one",
        "Claims in the last few years",
        "Whether you rent by the night or by the week"
      ]
    },
    carrierContent: {
      answer:
        "Landlord insurance covers a property you rent to others. It may pay for damage to the building, your liability if a tenant or guest is hurt, and rent you lose while the unit cannot be lived in. A homeowners policy is written for owners who live there. We compare carriers that offer landlord cover, subject to underwriting.",
      carrierHeading: "Carriers on our panel that publicly offer landlord insurance",
      carrierIntro:
        "Each carrier below names landlord insurance on its own website. That shows what the carrier offers. It does not mean every carrier will quote every home, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your address, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a page for this line", items: ["farmers", "allstate", "foremost", "homeowners-of-america", "travelers", "liberty-mutual"] },
        { heading: "A landlord specialist", items: ["steadily"] },
      ],
      howWeWork: {
        heading: "How we handle a quote for landlord insurance",
        steps: STEPS("You tell us about the property, how it is rented and what you want to protect."),
      },
    },
    faq: [
      {
        q: "Why not use a homeowners policy on a rental?",
        s: "A homeowners policy is written for an owner who lives in the home. Renting it out can change the risk.",
        a: "A carrier may treat a rented home differently, and a claim could be questioned. A landlord policy is written for the use. Tell us how the property is occupied.",
      },
      {
        q: "Does it cover my tenant's belongings?",
        s: "No. A tenant’s belongings are covered by the tenant’s renters policy.",
        a: "We suggest landlords require renters insurance in the lease. It protects the tenant and keeps their loss from falling on you.",
      },
      {
        q: "What if the property sits vacant?",
        s: "Tell us. Many policies limit cover after a property has been empty for a set number of days.",
        a: "Vacancy changes the risk, so we ask about gaps between tenants and arrange terms that fit.",
      },
      {
        q: "Does it cover short term rentals?",
        s: "Not always. Some carriers write short term rentals and some do not.",
        a: "Tell us if you rent by the night or by the week, so we start with carriers that fit.",
      },
      {
        q: "What does fair rental income cover?",
        s: "It may pay the rent you lose while a rental is unlivable after a covered loss.",
        a: "Allstate lists it under its landlord cover. Terms and time limits vary by carrier.",
      },
      {
        q: "How big a property can get a landlord policy?",
        s: "Many landlord policies are for one to four units.",
        a: "Travelers says its landlord policy is generally designed for properties with one to four units. Larger buildings usually need commercial cover. See our commercial property page.",
      },
    ],
  },
  {
    slug: 'motorcycle-rv-boat',
    hub: 'personal-insurance',
    name: 'Motorcycle, RV & Boat Insurance',
    h1: 'Motorcycle, RV & Boat Insurance',
    metaTitle: 'Motorcycle, RV & Boat Insurance in Kansas City | BIG',
    metaDescription:
      'Compare motorcycle, RV and boat insurance from carriers on our panel. Options such as lay-up periods vary by carrier. Subject to underwriting.',
    blurb: 'One page for motorcycles, RVs, motorhomes and boats. If you own more than one, we can ask about discounts for placing them together.',
    form: 'personal',
    source: 'site:personal-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: 'What these policies can cover',
    covers: [
      'Motorcycle and scooter: liability, collision, comprehensive and custom parts, as the policy states',
      'RV and motorhome: the vehicle, your contents and, on some policies, full time living',
      'Boat and watercraft: the hull, liability and the trailer',
      'Lay-up periods for seasonal use, offered by some carriers',
      'Roadside assistance and towing, offered by some carriers',
    ],
    searchIntent: 'motorcycle insurance Kansas City',
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "The vehicle or boat, and you, for damage and liability, as the policy states."
        },
        {
          "label": "Does not protect",
          "text": "Normal wear, use the policy does not name, or racing and rental use unless allowed."
        },
        {
          "label": "Often asked for by",
          "text": "Lenders, if you finance it."
        },
        {
          "label": "Pairs with",
          "text": "Auto, home and umbrella."
        },
        {
          "label": "To get a quote",
          "text": "Make, model, year, value, and how and where you use and store it."
        }
      ],
      "isForYou": {
        "heading": "Do you need cover for a motorcycle, RV or boat?",
        "intro": "Each one needs its own policy. Check whether any of these apply.",
        "items": [
          "You own a motorcycle, scooter or trike.",
          "You own an RV or a motorhome.",
          "You own a boat or a personal watercraft.",
          "You store it over the winter.",
          "You tow a trailer.",
          "You live in the RV part of the year."
        ]
      },
      "moments": {
        "heading": "Where it comes up around Kansas City",
        "items": [
          {
            "who": "Riders",
            "risk": "Weekend rides and a bike stored through the winter."
          },
          {
            "who": "RV owners",
            "risk": "Trips, storage and parking at campgrounds."
          },
          {
            "who": "Boat owners",
            "risk": "Lake days, docks and trailers."
          },
          {
            "who": "Collectors",
            "risk": "A vintage bike or a restored boat that needs special terms."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how cover for a bike, an RV or a boat may respond. A real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The winter theft",
          "setup": "A motorcycle stored in a garage over winter is stolen.",
          "pays": "Comprehensive cover, if the policy includes it, may pay for theft even while the bike is stored.",
          "notPays": "Liability only cover does not pay for your own bike."
        },
        {
          "title": "The hail on the RV",
          "setup": "Hail dents the roof of an RV parked at a storage lot.",
          "pays": "The policy may pay for the repairs above the deductible, if it includes comprehensive cover.",
          "notPays": "Damage from wear or poor upkeep is not covered."
        },
        {
          "title": "The boat and the dock",
          "setup": "A boat bumps a dock while docking and damages both.",
          "pays": "Boat liability may pay for the dock, and hull cover may pay for your boat.",
          "notPays": "Damage from neglect or wear is excluded, and some policies limit where you can use the boat."
        }
      ],
      "coveredHeading": "What these policies cover and what they leave out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Liability for injury and damage you cause",
        "Collision damage",
        "Theft, fire and storm damage",
        "Uninsured motorist cover for motorcycles, where included",
        "Trailers and equipment you list",
        "A lay up period for seasonal use, offered by some carriers"
      ],
      "notCovered": [
        {
          "item": "Wear, tear and mechanical breakdown.",
          "why": "Insurance covers sudden loss, not upkeep."
        },
        {
          "item": "Racing or rental use.",
          "why": "Unless the policy allows it."
        },
        {
          "item": "Belongings beyond the policy’s limits.",
          "why": "Add cover for costly gear."
        },
        {
          "item": "Use outside the area the policy names.",
          "why": "This matters for boats."
        },
        {
          "item": "Damage from poor upkeep.",
          "why": "Policies exclude it."
        },
        {
          "item": "Business use.",
          "why": "That needs a business policy."
        }
      ],
      "compare": {
        "heading": "Its own policy or added to home and auto?",
        "intro": "These vehicles usually need their own policy. This shows how each one tends to work.",
        "rows": [
          {
            "left": "A motorcycle",
            "right": "Needs its own policy. A car policy does not cover it."
          },
          {
            "left": "An RV or motorhome",
            "right": "Sometimes added to auto, but often does better on its own policy."
          },
          {
            "left": "A boat",
            "right": "A home policy often limits boat cover, so ask about a separate boat policy."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing these policies",
        "driversHeading": "What carriers look at when they price them",
        "drivers": [
          "The type, age and value of the vehicle or boat",
          "How you use it",
          "Where it is stored",
          "The driver’s or skipper’s experience",
          "Claims history",
          "The deductible and any lay up option"
        ],
        "limits": "Ask about agreed value versus actual cash value on a vehicle you have restored or customized. Agreed value is set when the policy begins."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Tell us how you really use it. If you ride year round, tow, or rent the boat out, the policy should say so, or a claim may be questioned."
      },
      "pairs": [
        {
          "label": "Auto insurance",
          "href": "/personal-insurance/auto",
          "why": "For the vehicle that tows or carries it."
        },
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "Home cover for boats is often limited."
        },
        {
          "label": "Umbrella insurance",
          "href": "/personal-insurance/umbrella",
          "why": "Adds liability limits above these policies."
        },
        {
          "label": "Valuables cover",
          "href": "/personal-insurance/valuable-articles",
          "why": "For gear that is worth more than a policy pays."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "Make, model, year and value",
        "How and where you use it",
        "Where it is stored, and for how long",
        "The driver’s or skipper’s experience",
        "Any trailer, and what it carries",
        "Your lender, if you finance it",
        "Claims in the last few years"
      ]
    },
    carrierContent: {
      answer:
        "Motorcycles, RVs and boats usually need their own policies, because a standard auto or home policy does not cover them fully. Some carriers offer a discount when you place more than one with them. We compare carriers that offer these policies, subject to underwriting and your state.",
      carrierHeading: 'Carriers on our panel that publicly offer these policies',
      carrierIntro:
        'Each carrier below names these vehicles on its own website, and the note says which ones. That shows what the carrier offers. It does not mean every carrier will quote every vehicle, or that each one is sold in both states.',
      carrierNote: 'Availability depends on the vehicle, how you use it and underwriting.',
      carrierGroups: [
        { heading: 'Carriers by vehicle type', items: ['farmers', 'allstate', 'chubb', 'foremost', 'hagerty', 'liberty-mutual', 'national-general', 'nationwide', 'progressive', 'the-hartford', 'travelers'] },
      ],
      howWeWork: {
        heading: 'How we handle a quote for these vehicles',
        steps: STEPS('You tell us what you own, how you use it and where it is kept.'),
      },
    },
    faq: [
      {
        q: 'Why are these three on one page?',
        s: 'Because owners often have more than one, and it is the same conversation.',
        a: 'Three near identical pages would compete with each other in search, and one clear page serves you better. Some carriers offer a discount when you place more than one policy with them.',
      },
      {
        q: 'Is my motorcycle covered in winter if I do not ride it?',
        s: 'If your policy includes comprehensive cover, it can still apply while the bike is stored, for things like theft, fire and storm damage.',
        a: 'Some carriers offer a lay-up option that lowers the premium for months you do not ride. Ask us before you store it.',
      },
      {
        q: 'Does my RV need its own policy or can it go on my auto policy?',
        s: 'Sometimes it can be added, but a motorhome is a different risk from a car and often does better on its own policy.',
        a: 'We compare both and tell you what each would cover.',
      },
      {
        q: 'Does my homeowners policy cover my boat?',
        s: 'Usually only a little. Home policies often limit cover for boats, so check your limit and ask about a separate boat policy.',
        a: 'Boat cover can include the hull, liability and the trailer. Tell us the boat type and size and we will check which carriers offer it.',
      },
    ],
  },
  {
    slug: 'umbrella',
    hub: 'personal-insurance',
    name: 'Umbrella Liability Insurance',
    h1: 'Umbrella Liability Insurance',
    metaTitle: 'Umbrella Insurance in Missouri & Kansas | BIG',
    metaDescription:
      'Extra liability cover above your home and auto limits. See who needs it, what carriers expect underneath, and get a quote in Lee\u2019s Summit.',
    blurb: 'Extra liability above your home and auto limits, for the claim that outruns both.',
    form: 'personal',
    source: 'site:personal-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: 'What umbrella insurance covers, in plain words',
    covers: [
      'Liability above your home and auto limits: it pays after those limits are used up',
      'Bodily injury and property damage claims made against you',
      'Personal injury claims, such as libel or slander',
      'Claims that arise away from home, including on a trip',
      'Legal defense costs, as the policy states',
    ],
    searchIntent: 'umbrella insurance Kansas City',
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "You, for claims larger than your auto and home liability limits."
        },
        {
          "label": "Does not protect",
          "text": "Your own car, home or injuries, or liability from running a business."
        },
        {
          "label": "Required by",
          "text": "Nothing. No law makes you buy one, so it is your choice."
        },
        {
          "label": "Pairs with",
          "text": "Home, auto, renters, and boats or RVs."
        },
        {
          "label": "To get a quote",
          "text": "Your current auto and home policies and limits, your drivers, and what you want to protect."
        }
      ],
      "isForYou": {
        "heading": "Do you need an umbrella policy?",
        "intro": "If one bad claim could reach your savings or your home, look closer. Check whether any of these apply.",
        "items": [
          "You own a home and have savings or equity.",
          "You have teen or new drivers in the household.",
          "You have a pool, a trampoline or a dog.",
          "You rent out a property.",
          "You host gatherings at your home.",
          "You own a boat or an RV."
        ]
      },
      "scenariosIntro": "These examples are made up. They show how an umbrella may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The serious crash",
          "setup": "You cause a crash, and the injured people claim more than your auto liability limit.",
          "pays": "An umbrella may pay the amount above your auto limit, up to the umbrella limit.",
          "notPays": "It does not repair your own car or pay your own injuries."
        },
        {
          "title": "The guest at the pool",
          "setup": "A guest slips at your pool and needs long term care.",
          "pays": "An umbrella may pay above your home liability limit, up to its own limit.",
          "notPays": "Deliberate acts and business activity are generally excluded."
        },
        {
          "title": "The social media post",
          "setup": "A neighbor sues you over something you posted online.",
          "pays": "Some umbrellas may cover personal injury claims such as libel or slander, depending on the policy.",
          "notPays": "Policies exclude deliberate wrongdoing. Read the exclusions with us."
        }
      ],
      "coveredHeading": "What an umbrella covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Liability above your home and auto limits",
        "Bodily injury claims against you",
        "Property damage claims against you",
        "Personal injury claims such as libel or slander, as the policy states",
        "Claims that arise away from home, including on a trip",
        "Legal defense, as the policy states"
      ],
      "notCovered": [
        {
          "item": "Damage to your own car or home.",
          "why": "Those policies cover that."
        },
        {
          "item": "Your own injuries.",
          "why": "Your health and auto policies cover those."
        },
        {
          "item": "Business activity.",
          "why": "That needs a commercial umbrella."
        },
        {
          "item": "Deliberate harm or crimes.",
          "why": "Policies exclude them."
        },
        {
          "item": "Liability you took on by contract.",
          "why": "Often excluded."
        },
        {
          "item": "Claims the underlying policy excludes.",
          "why": "The umbrella generally follows its exclusions."
        }
      ],
      "compare": {
        "heading": "Umbrella or higher limits on each policy?",
        "intro": "There are two ways to get more liability protection. Each suits a different situation.",
        "rows": [
          {
            "left": "Raise the limit on one policy",
            "right": "Simple, but only that policy gets the higher limit."
          },
          {
            "left": "Add an umbrella",
            "right": "One extra limit sits above your home and auto."
          },
          {
            "left": "Carrier rules",
            "right": "Carriers set minimum limits on the policies underneath."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing an umbrella policy",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "Your drivers, their ages and records",
          "The number of vehicles and homes",
          "Your claims history",
          "The limit you choose",
          "The limits on the policies underneath"
        ],
        "limits": "Many people start with a million dollars of cover. The right amount depends on what you own and earn, so we talk through what you want to protect first."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Quote the umbrella when you quote home and auto. Carriers want certain limits underneath, and one conversation lets us line them up."
      },
      "pairs": [
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "The policy an umbrella often sits above."
        },
        {
          "label": "Auto insurance",
          "href": "/personal-insurance/auto",
          "why": "The other policy it often sits above."
        },
        {
          "label": "Motorcycle, RV and boat",
          "href": "/personal-insurance/motorcycle-rv-boat",
          "why": "Add these to your umbrella conversation."
        },
        {
          "label": "Commercial umbrella",
          "href": "/business-insurance/commercial-umbrella",
          "why": "If you own a business, this is the business side."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "Your current auto and home policies and their limits",
        "Your drivers, and any teen drivers",
        "Number of vehicles, homes and boats",
        "Anything that adds risk, such as a pool or a rental property",
        "What you want to protect",
        "Claims in the last few years",
        "Your current carrier and renewal dates"
      ]
    },
    carrierContent: {
      answer:
        "Umbrella insurance adds liability cover on top of your home and auto policies. It pays when a claim is larger than those limits. It is optional, and carriers usually want auto and home or renters policies underneath it first. We quote it alongside your other policies, subject to underwriting.",
      stateRules: {
        heading: 'What to know before you buy one',
        intro: 'No state sets a rule for umbrella cover, so the carrier sets the conditions.',
        items: [
          {
            state: 'Nothing requires it',
            text: 'No Missouri or Kansas law makes you buy an umbrella policy. It is a choice about how much you could lose if you were found responsible for a serious accident or injury.',
            source: { label: 'Our guide: do you need umbrella insurance in Missouri', url: '/blog/umbrella-insurance-missouri' },
          },
          {
            state: 'Policies underneath come first',
            text: 'Farmers says you need auto and home or renters cover to buy an umbrella. It can write the umbrella when only your auto is with Farmers, if another carrier supplies the underlying policy and certain conditions are met.',
            source: {
              label: 'Farmers: why you need auto and home to buy umbrella insurance',
              url: 'https://www.farmers.com/learn/insurance-questions/why-do-i-need-auto-home-insurance-to-buy-umbrella-insurance/',
            },
          },
        ],
      },
      carrierHeading: 'Carriers on our panel that publicly offer personal umbrella insurance',
      carrierIntro:
        'Each carrier below names umbrella insurance on its own website. That shows what the carrier offers. It does not mean every carrier will quote every household, or that each one is sold in both states.',
      carrierNote: 'Each carrier sets its own minimum limits on the home and auto policies underneath.',
      carrierGroups: [
        { heading: 'Standard carriers', items: ['farmers', 'allstate', 'liberty-mutual', 'national-general', 'nationwide', 'progressive', 'travelers'] },
        { heading: 'Online carriers', items: ['branch'] },
        { heading: 'A collector car insurer', items: ['hagerty'] },
      ],
      howWeWork: {
        heading: 'How we handle an umbrella quote',
        steps: STEPS('You tell us about your home, vehicles, drivers and what you want to protect.'),
      },
    },
    faq: [
      {
        q: 'Do I need umbrella insurance in Missouri?',
        s: 'No law requires it. It is worth a look if a large claim could reach your savings, your home equity or your future income.',
        a: 'Our guide for Missouri owners explains who tends to consider one, such as homeowners, families with teen drivers and landlords.',
      },
      {
        q: 'How much umbrella cover is common?',
        s: 'One million dollars is a common starting point. The right amount depends on what you own and earn.',
        a: 'We talk through what you would want to protect before we recommend a limit.',
      },
      {
        q: 'What do I need underneath an umbrella policy?',
        s: 'Carriers usually want auto and home or renters policies underneath first, often with minimum liability limits. The limits differ by carrier.',
        a: 'We check your current limits at quote time and tell you if they need to go up. Farmers can write an umbrella when another carrier supplies the underlying policy, if certain conditions are met.',
      },
      {
        q: 'Does umbrella insurance cover my own car or house?',
        s: 'No. It covers claims other people make against you, not damage to your own property.',
        a: 'Your own home and car are covered by those policies.',
      },
      {
        q: 'Does a personal umbrella cover my business?',
        s: 'Usually not. A personal umbrella generally does not cover liability that comes from running a business.',
        a: 'If you own a business, ask about a commercial umbrella as well. We can quote that too.',
      },
      {
        q: 'How much does umbrella insurance cost?',
        s: 'It depends on your drivers, vehicles, claims history and the limits underneath, so we quote it rather than guess.',
        a: 'We can price it alongside your home and auto, so you see what it adds to the total. A quote is subject to underwriting.',
      },
    ],
  },
  {
    slug: 'flood',
    hub: 'personal-insurance',
    name: 'Flood Insurance',
    h1: 'Flood Insurance in Missouri and Kansas',
    metaTitle: 'Flood Insurance in Missouri & Kansas | NFIP & Private | BIG',
    metaDescription:
      'Flood is not covered by home policies. Compare federal NFIP and private flood options for Kansas City metro homes and businesses with a local agent.',
    blurb: 'Separate from your home policy, and worth a look across much of the Kansas City metro.',
    form: 'personal',
    source: 'site:personal-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: 'What flood insurance covers, in plain words',
    covers: [
      'Building cover: the structure and its foundation',
      'Contents cover: belongings inside, which is often a separate limit',
      'Basement and below ground areas, only as far as the policy allows',
      'Federal and private flood options, which differ in limits and waiting periods',
    ],
    searchIntent: 'flood insurance Kansas City',
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "Your building and, if you choose, your belongings, from rising or surface water."
        },
        {
          "label": "Does not protect",
          "text": "Sewer backup unless added, vehicles, or earth movement."
        },
        {
          "label": "Often asked for by",
          "text": "Mortgage lenders, when a home is in a high risk zone."
        },
        {
          "label": "Pairs with",
          "text": "Home or renters insurance, and an umbrella."
        },
        {
          "label": "To get a quote",
          "text": "The address, the building type and, if you have one, an elevation certificate."
        }
      ],
      "isForYou": {
        "heading": "Do you need flood insurance?",
        "intro": "Water does not follow flood maps. Check whether any of these apply.",
        "items": [
          "Your lender requires it.",
          "You live near a creek, a river or low ground.",
          "Your basement has taken on water before.",
          "Heavy rain makes you nervous.",
          "You rent and own belongings you could not easily replace.",
          "You own a rental property or a business building."
        ]
      },
      "moments": {
        "heading": "Who buys it around Kansas City",
        "items": [
          {
            "who": "Homeowners",
            "risk": "Protects the house and what is in it."
          },
          {
            "who": "Renters",
            "risk": "Belongings can be insured even if the building cannot."
          },
          {
            "who": "Landlords",
            "risk": "A rental building can be insured."
          },
          {
            "who": "Businesses",
            "risk": "A building and its contents can be insured."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how flood cover may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The flash flood",
          "setup": "Heavy rain floods the street, and water comes in through the garage and the basement.",
          "pays": "A flood policy may pay for covered damage, subject to its limits and deductible.",
          "notPays": "A home policy does not pay for flood damage."
        },
        {
          "title": "The late purchase",
          "setup": "A homeowner buys flood cover the day before a big storm.",
          "pays": "A flood policy may not pay yet, because cover usually starts after a waiting period.",
          "notPays": "A purchase made just before a storm may fall inside that period."
        },
        {
          "title": "The finished basement",
          "setup": "Flood water ruins a finished basement.",
          "pays": "A policy may pay for some basement items and for the structure, as the policy states.",
          "notPays": "Policies limit what counts as covered basement items, so finishes and belongings may have limits."
        }
      ],
      "coveredHeading": "What flood insurance covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Building damage from flood",
        "Contents damage, if you buy contents cover",
        "Foundation and utility equipment, as the policy states",
        "Cleanup costs, as the policy states",
        "Optional extras on some private policies",
        "Basement items, up to the policy’s limits"
      ],
      "notCovered": [
        {
          "item": "Sewer or drain backup.",
          "why": "Often needs its own add on."
        },
        {
          "item": "Vehicles.",
          "why": "Your auto policy’s comprehensive cover may pay for them."
        },
        {
          "item": "Earth movement.",
          "why": "Earthquake and landslide need separate cover."
        },
        {
          "item": "Damage from moisture or mold that built up over time.",
          "why": "Insurance covers sudden loss, not neglect."
        },
        {
          "item": "Land and some outdoor items.",
          "why": "Policies limit them."
        },
        {
          "item": "Losses during a waiting period.",
          "why": "Cover has not started yet."
        }
      ],
      "compare": {
        "heading": "Federal or private flood cover?",
        "intro": "There are two sources of flood cover. They differ in limits, waiting periods and rules.",
        "rows": [
          {
            "left": "The federal program (NFIP)",
            "right": "Set by Congress and FEMA. A home can be insured for up to $250,000 on the building and $100,000 on contents, and cover usually starts after a 30 day wait."
          },
          {
            "left": "Private flood insurers",
            "right": "Set their own limits and waiting periods. Some offer higher limits and extras."
          },
          {
            "left": "Which fits you",
            "right": "It depends on the property, your lender and the limits you need. We quote both where we can."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing flood insurance",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "The property’s location and flood risk",
          "The building type and its elevation",
          "How much building and contents cover you buy",
          "The deductible you choose",
          "Whether there is a basement, and what is in it"
        ],
        "limits": "Choose the building limit from the cost to rebuild, and the contents limit from what you own. Ask whether contents are paid at replacement cost or actual cash value, and how long the waiting period is."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Buy before storm season, not during it. The waiting period means a policy bought after the forecast may not help with that storm."
      },
      "pairs": [
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "Flood is left out of it, so the two go together."
        },
        {
          "label": "Umbrella insurance",
          "href": "/personal-insurance/umbrella",
          "why": "Adds liability limits above home and auto."
        },
        {
          "label": "Valuables cover",
          "href": "/personal-insurance/valuable-articles",
          "why": "For items worth more than a policy’s limits."
        },
        {
          "label": "Commercial property",
          "href": "/business-insurance/commercial-property",
          "why": "The business side, for a building and its contents."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "The property address",
        "Whether it is a home, a rental or a business",
        "The building’s age, construction and foundation",
        "An elevation certificate, if you have one",
        "What is in the basement",
        "Your mortgage lender, if any",
        "Any past flood claims"
      ]
    },
    carrierContent: {
      answer:
        "A standard home policy does not cover flood damage. Flood cover comes from the federal National Flood Insurance Program or from private flood insurers, and the limits and waiting periods differ. We compare both. NFIP cover depends on Congress keeping the program authorized, so we confirm its status when we quote.",
      stateRules: {
        heading: 'Two things to know before you buy',
        intro: 'Flood cover has its own rules, apart from your home policy.',
        items: [
          {
            state: 'A waiting period usually applies',
            text: 'Flood cover usually starts after a waiting period, so the time to buy it is before the storm. Private flood insurers may set a different wait than the federal program.',
          },
          {
            state: 'The federal program needs Congress',
            text: 'The National Flood Insurance Program runs only while Congress keeps it authorized, and it has lapsed before. We confirm its current status when we quote, and tell you what it means for a new policy.',
            source: { label: 'FEMA: congressional reauthorization of the NFIP', url: 'https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization' },
          },
        ],
      },
      carrierHeading: 'Carriers on our panel that publicly offer flood insurance',
      carrierIntro:
        'Each name below shows flood cover on its own website. That shows what is offered. It does not mean every property qualifies, or that each one is sold in both states.',
      carrierNote: 'Whether a property qualifies, and for how much, depends on its flood risk and underwriting.',
      carrierGroups: [
        { heading: 'The federal program', items: ['nfip'] },
        { heading: 'Carriers that offer flood cover', items: ['farmers', 'allstate', 'liberty-mutual', 'national-general', 'nationwide', 'travelers', 'foremost', 'the-hartford'] },
        { heading: 'Private flood insurers', items: ['neptune', 'aon-edge'] },
        { heading: 'Flood through a partner or an agency', items: ['homeowners-of-america', 'reinsurepro'] },
      ],
      howWeWork: {
        heading: 'How we handle a flood quote',
        steps: STEPS('You give us the property address and tell us whether it is a home, a rental or a business.'),
      },
    },
    faq: [
      {
        q: 'Is flood damage covered by my homeowners policy?',
        s: 'Almost never. Flood is excluded from standard home and renters policies, so it needs its own policy.',
        a: 'There is normally a waiting period before flood cover begins, so the time to buy it is before you need it.',
      },
      {
        q: 'I am not in a flood zone. Do I need it?',
        s: 'Flood zones decide whether a lender requires cover. They do not decide whether water can reach your home.',
        a: 'Flood insurers report that a meaningful share of claims come from outside high risk zones, often from heavy storms and flash flooding. If you are unsure, ask us to quote it so you can compare the cost with the risk.',
      },
      {
        q: 'Should I use the federal program or a private flood carrier?',
        s: 'It depends on the property, its flood risk and the limits you need.',
        a: 'We quote both where we can and explain which one fits, instead of defaulting to one. Private carriers on our panel include Neptune Flood and AON Edge, and each has its own rules.',
      },
      {
        q: 'What if the federal flood program lapses?',
        s: 'The program depends on Congress keeping it authorized, and it has lapsed before. We confirm its status when we quote and tell you what it means for a new policy.',
        a: 'A private flood policy does not depend on that authorization. Which option suits you depends on the property and the limits you need.',
      },
      {
        q: 'Can renters and businesses buy flood insurance?',
        s: 'Yes. Renters can usually insure their belongings, and businesses can insure a building and its contents. Terms differ by carrier and property.',
        a: 'Landlords can ask about cover for a rental building. Tell us what you own or rent and we will check which carriers offer it.',
      },
    ],
  },
  {
    slug: 'valuable-articles',
    hub: 'personal-insurance',
    name: 'Valuable Articles Coverage',
    h1: 'Valuable Articles Coverage',
    metaTitle: 'Jewelry & Valuables Insurance in Kansas City | BIG',
    metaDescription:
      'Scheduled cover for jewelry, watches, art and collectibles, compared across carriers. Terms vary by carrier and cover is subject to underwriting.',
    blurb: 'Jewelry, art, collectibles and instruments, listed one by one so they are not squeezed by your contents limit.',
    form: 'personal',
    source: 'site:personal-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: 'What valuables cover can include',
    covers: [
      'Jewelry and watches',
      'Fine art and antiques',
      'Collectibles and memorabilia',
      'Musical instruments',
      'Cameras and specialist equipment',
      'Each listed item has its own limit. Many scheduled policies pay an agreed value, and some carry no deductible on listed items. Terms vary by carrier',
    ],
    searchIntent: 'jewelry insurance Kansas City',
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "Jewelry, art, collections and other prized items you list, at an agreed limit."
        },
        {
          "label": "Does not protect",
          "text": "Items you did not list, wear and tear, or deliberate damage."
        },
        {
          "label": "Needs",
          "text": "A receipt or an appraisal for the larger items."
        },
        {
          "label": "Pairs with",
          "text": "Home or renters insurance."
        },
        {
          "label": "To get a quote",
          "text": "A list of the items with values, and photos if you have them."
        }
      ],
      "isForYou": {
        "heading": "Do you need valuables cover?",
        "intro": "A home policy sets low limits for jewelry and similar items. Check whether any of these apply.",
        "items": [
          "You own a ring, a watch or an heirloom worth more than your home policy’s jewelry limit.",
          "You collect art, coins, instruments or memorabilia.",
          "You travel with your valuables.",
          "You were given something valuable and have no cover for it.",
          "You are getting engaged or married.",
          "You rent and have valuables in your home."
        ]
      },
      "scenariosIntro": "These examples are made up. They show how valuables cover may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The lost ring",
          "setup": "A ring slips off while you are swimming and is never found.",
          "pays": "Some valuables policies may pay for a lost item, as the policy states.",
          "notPays": "A home policy often does not pay for lost items, and may exclude mysterious disappearance."
        },
        {
          "title": "The stolen watch",
          "setup": "A watch is stolen from a car.",
          "pays": "A listed watch may be paid at the agreed value or the replacement cost, as the policy states.",
          "notPays": "A home policy’s theft limit for watches may be far lower than the watch is worth."
        },
        {
          "title": "The damaged painting",
          "setup": "A painting is damaged while it is being moved.",
          "pays": "Scheduled cover for art may pay for accidental damage.",
          "notPays": "Items not listed on the policy, and damage from slow causes such as sunlight or age, are usually excluded."
        }
      ],
      "coveredHeading": "What valuables cover includes and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Theft",
        "Accidental damage",
        "Loss, including mysterious disappearance, on some policies",
        "Items listed one by one, each with its own limit",
        "Cover away from home, on many policies",
        "Items you add later, when you tell the carrier"
      ],
      "notCovered": [
        {
          "item": "Items you did not list.",
          "why": "Only listed items have their own limit."
        },
        {
          "item": "Wear and tear, and slow damage.",
          "why": "Insurance covers sudden loss, not age."
        },
        {
          "item": "Deliberate damage.",
          "why": "Policies exclude it."
        },
        {
          "item": "Damage during repair or restoration.",
          "why": "Some policies exclude it."
        },
        {
          "item": "Items owned by a business.",
          "why": "They need business property cover."
        },
        {
          "item": "Losses the policy excludes.",
          "why": "Read the exclusions with us."
        }
      ],
      "compare": {
        "heading": "Home policy or valuables cover?",
        "intro": "A home policy protects valuables a little. Valuables cover protects the listed items on their own terms.",
        "rows": [
          {
            "left": "A home policy",
            "right": "Sets a low limit for each category, such as jewelry, and may leave out some causes of loss."
          },
          {
            "left": "Valuables cover",
            "right": "Lists each item with its own limit, often with broader causes of loss."
          },
          {
            "left": "What you need",
            "right": "A receipt or an appraisal for the larger items."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing valuables cover",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "The type and value of each item",
          "Where it is kept and how it is secured",
          "Whether it is worn or taken on trips",
          "Claims history",
          "The deductible you choose",
          "The date of the latest appraisal"
        ],
        "limits": "Keep appraisals current. Values for jewelry and art can move, and the limit should follow. Ask whether a loss is paid at the agreed value or at replacement cost."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Photograph each item and keep the appraisal where you can reach it away from home. It lets us list the item correctly the first time."
      },
      "pairs": [
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "Valuables cover sits alongside it."
        },
        {
          "label": "Renters insurance",
          "href": "/personal-insurance/renters",
          "why": "If you rent, the same idea applies."
        },
        {
          "label": "Umbrella insurance",
          "href": "/personal-insurance/umbrella",
          "why": "Adds liability limits, which valuables cover does not."
        },
        {
          "label": "Flood insurance",
          "href": "/personal-insurance/flood",
          "why": "Valuables in a basement may need their own look."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "A description of each item",
        "Its value, and the receipt or appraisal date",
        "Photos of each item",
        "Where it is kept",
        "Whether you wear it or travel with it",
        "Any past loss or claim",
        "Your home or renters policy details"
      ]
    },
    carrierContent: {
      answer:
        "Home policies usually cap payouts for jewelry, art and collectibles at low limits. Valuables cover lists each item and gives it its own limit, so a loss is not squeezed by your contents limit. Terms vary by carrier. We compare carriers that offer it, subject to underwriting.",
      stateRules: {
        heading: 'How a home policy treats valuables',
        intro: 'This is why people add valuables cover.',
        items: [
          {
            state: 'Special limits on a home policy',
            text: 'One carrier explains that a home policy sets separate limits for categories such as jewelry and watches, and that an endorsement can raise the theft limit. Check your own policy for the limits that apply to you.',
            source: { label: 'Homeowners of America: optional endorsements', url: 'https://hoaic.com/optional-endorsements/' },
          },
        ],
      },
      carrierHeading: 'Carriers on our panel that publicly offer valuables cover',
      carrierIntro:
        'Each carrier below names jewelry or valuables cover on its own website. That shows what the carrier offers. It does not mean every carrier will insure every item, or that each one is sold in both states.',
      carrierNote: 'Appraisals, receipts and item values affect what a carrier will quote.',
      carrierGroups: [
        { heading: 'Carriers with a valuables or jewelry page', items: ['allstate', 'chubb', 'national-general', 'progressive', 'travelers'] },
        { heading: 'Add ons and endorsements', items: ['branch', 'homeowners-of-america'] },
      ],
      howWeWork: {
        heading: 'How we handle a valuables quote',
        steps: STEPS('You list the items and send receipts or appraisals where you have them.'),
      },
    },
    faq: [
      {
        q: 'Why not rely on my home contents cover?',
        s: 'Standard policies often set low limits for categories such as jewelry, silverware and cash, and may exclude some causes of loss. It depends on the policy.',
        a: 'A listed item is insured on its own, at the value you and the carrier agree, against the perils the policy names.',
      },
      {
        q: 'What do you need from me?',
        s: 'Usually a receipt, an appraisal, or both, depending on the item and its value.',
        a: 'For jewelry, carriers often ask for a recent appraisal.',
      },
      {
        q: 'Is a listed item covered when I travel or wear it?',
        s: 'Many valuables policies cover items away from home, but the area covered varies by carrier. Check before you travel.',
        a: 'Ask us to confirm where a policy covers your item, such as on a trip, while worn, or in a safe deposit box.',
      },
      {
        q: 'Does a listed item have a deductible?',
        s: 'Some valuables policies have no deductible on listed items, and some do. It varies by carrier and by item.',
        a: 'We show the deductible next to each quote so you can compare them like for like.',
      },
    ],
  },

  // ─────────────────────────── BUSINESS (11) ───────────────────────────
  {
    slug: "general-liability",
    hub: 'business-insurance',
    name: "General Liability Insurance",
    h1: "General Liability Insurance",
    metaTitle: "General Liability Insurance in Kansas City | BIG",
    metaDescription:
      "Compare general liability insurance for Kansas City metro businesses. See what it covers and leaves out, and who offers it. Subject to underwriting.",
    blurb: "Covers claims that your business hurt someone or damaged their property.",
    form: 'business',
    source: 'site:business-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: "What general liability covers, in plain words",
    covers: [
      "Bodily injury: a customer or visitor is hurt because of your business",
      "Property damage: your work or your business damages someone else’s property",
      "Advertising injury: claims over your ads, such as copyright or defamation",
      "Legal defense costs for a covered claim, as the policy states",
      "Medical payments for minor injuries, as the policy states",
    ],
    searchIntent: "general liability insurance Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "Other people, from claims that your business hurt them or damaged their property."
        },
        {
          "label": "Does not protect",
          "text": "Your own property, your employees’ injuries, your vehicles, or claims about your professional advice."
        },
        {
          "label": "Often asked for by",
          "text": "Landlords, clients and general contractors, usually as a certificate of insurance."
        },
        {
          "label": "Pairs with",
          "text": "Commercial property, workers’ compensation, commercial auto and professional liability. A business owners policy bundles general liability with property cover."
        },
        {
          "label": "To get a quote",
          "text": "What the business does, annual sales, payroll, locations and any recent claims."
        }
      ],
      "isForYou": {
        "heading": "Is general liability right for your business?",
        "intro": "You probably need it if any of these sound like you.",
        "items": [
          "Customers, clients or delivery drivers come to your shop, office or yard.",
          "You work in other people’s homes, stores or job sites.",
          "Your lease, a client contract or a general contractor asks for proof of insurance.",
          "You make or sell products that people use.",
          "You advertise, post online or print marketing material.",
          "You host events, classes or open houses."
        ]
      },
      "moments": {
        "heading": "Where it shows up for businesses around Kansas City",
        "items": [
          {
            "who": "Shops and restaurants",
            "risk": "A customer trips on a display, or a guest says the food made them sick. General liability may respond to claims by third parties like these."
          },
          {
            "who": "Contractors and trades",
            "risk": "A dropped tool damages a client’s property, or finished work causes damage after you leave."
          },
          {
            "who": "Offices and consultants",
            "risk": "A client or a courier is hurt on your stairs. Mistakes in your advice are a different policy, professional liability."
          },
          {
            "who": "Landscapers and cleaners",
            "risk": "A rock thrown by a mower breaks a window, or a cleaner damages a client’s furniture."
          }
        ]
      },
      "scenariosIntro": "These are made up examples to show how the cover works. Real claims depend on the policy wording and the facts.",
      "scenarios": [
        {
          "title": "The wet floor",
          "setup": "A customer slips on a wet floor at your shop and breaks a wrist. They ask your business to pay their medical bills and lost wages.",
          "pays": "General liability may pay the injury claim, and your legal defense if they sue, up to your policy limit.",
          "notPays": "It would not repair your own damaged counter. That is a property claim."
        },
        {
          "title": "The painter’s floor",
          "setup": "A painter drips paint across a client’s hardwood floor while working in the client’s home.",
          "pays": "Damage to the client’s property may be a general liability claim.",
          "notPays": "The painter’s own ladders and brushes are not covered by it. They need property or equipment cover."
        },
        {
          "title": "The ad that used a photo",
          "setup": "A shop runs an ad with a photo, and the photographer says it was used without permission.",
          "pays": "Many general liability policies may respond to advertising injury claims, such as copyright disputes over your ads, depending on the wording.",
          "notPays": "Policies often exclude deliberate wrongdoing and some kinds of claims. We read the exclusions with you."
        }
      ],
      "coveredHeading": "What general liability covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. This is the usual pattern.",
      "covered": [
        "Injury to a customer, visitor or other third party",
        "Medical costs for people hurt on your premises, where the policy includes medical payments",
        "Damage you cause to other people’s property",
        "Advertising injury, such as copyright or defamation claims over your ads",
        "Legal defense costs for a covered claim",
        "Claims about your products or finished work, on many policies"
      ],
      "notCovered": [
        {
          "item": "Your own building, equipment and stock.",
          "why": "That is commercial property insurance."
        },
        {
          "item": "Injuries to your employees.",
          "why": "That is workers’ compensation."
        },
        {
          "item": "Vehicles used for business.",
          "why": "That is commercial auto."
        },
        {
          "item": "Mistakes in professional advice or services.",
          "why": "That is professional liability."
        },
        {
          "item": "A data breach.",
          "why": "That is cyber insurance."
        },
        {
          "item": "Deliberate harm or illegal acts.",
          "why": "Policies commonly exclude them."
        }
      ],
      "compare": {
        "heading": "Who protects what",
        "intro": "Think of general liability as insurance for what your business does to other people. Property insurance is for what happens to your own stuff.",
        "rows": [
          {
            "left": "A customer is hurt in your shop",
            "right": "General liability"
          },
          {
            "left": "Your own equipment is stolen or burned",
            "right": "Commercial property"
          },
          {
            "left": "An employee is hurt on the job",
            "right": "Workers’ compensation"
          },
          {
            "left": "A client says your advice cost them money",
            "right": "Professional liability"
          }
        ]
      },
      "choosing": {
        "heading": "Choosing general liability",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "What the business does and how risky that work is",
          "Annual sales or payroll",
          "Where you operate and how many locations you have",
          "Claims history",
          "The limits and deductible you choose",
          "Whether you use subcontractors"
        ],
        "limits": "A policy sets a limit for each claim and a total limit for the policy year. Your lease or contract may name a minimum. We read those requirements first, then show you quotes at that limit and at a higher one, so you can see what the extra protection costs."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Read the contract before you shop. Many owners come to us because a landlord or client asked for a certificate of insurance. The contract often names minimum limits and an additional insured. Getting those two details right at the start saves a second round of quotes."
      },
      "pairs": [
        {
          "label": "Business owners policy",
          "href": "/business-insurance/bop",
          "why": "General liability and property cover in one policy."
        },
        {
          "label": "Commercial property",
          "href": "/business-insurance/commercial-property",
          "why": "Protects your own building, equipment and stock."
        },
        {
          "label": "Workers’ compensation",
          "href": "/business-insurance/workers-compensation",
          "why": "Covers employees hurt or made ill by work."
        },
        {
          "label": "Professional liability",
          "href": "/business-insurance/professional-liability-eo",
          "why": "Covers claims that your advice or work cost a client money."
        },
        {
          "label": "Commercial umbrella",
          "href": "/business-insurance/commercial-umbrella",
          "why": "Adds liability limits above this policy."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "Business name and a short description of what you do",
        "How long you have operated",
        "Annual sales or receipts",
        "Payroll, and whether you use subcontractors",
        "Each location you operate from",
        "Claims or incidents in the last few years",
        "Any lease or contract that names required insurance"
      ]
    },
    carrierContent: {
      answer:
        "General liability pays when someone says your business hurt them or damaged their property, such as a customer who slips in your shop. It often pays legal defense costs too. It does not cover your own property, your employees’ injuries or your professional advice. We compare carriers that offer it, subject to underwriting.",
      carrierHeading: 'Carriers on our panel that publicly offer this line',
      carrierIntro:
        "Each carrier below names general liability cover on its own website. That shows what the carrier offers. It does not mean every carrier will quote every business, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your industry, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a page for this line", items: ["farmers", "emc", "the-hartford", "liberty-mutual", "nationwide", "next", "travelers", "hiscox"] },
        { heading: "Business only and program carriers", items: ["three", "btis", "blitz", "cna", "amtrust", "axa", "thimble"] },
        { heading: "Through a partner", items: ["propeller", "berkshire"] },
        { heading: "For churches and nonprofits", items: ["guideone"] },
      ],
      howWeWork: {
        heading: 'How we handle a quote for this line',
        steps: STEPS("You tell us what the business does, its payroll and sales, and any claims in the last few years."),
      },
    },
    faq: [
      {
        q: "What does general liability cover?",
        s: "It covers claims that your business injured someone or damaged their property, including legal defense costs. Examples are a customer who slips in your shop, or a worker who damages a client’s floor.",
        a: "The policy sets the limits. Cover is subject to underwriting.",
      },
      {
        q: "What does it not cover?",
        s: "It does not cover your own property, your employees’ injuries, your vehicles or claims about professional advice. Those need property, workers’ compensation, commercial auto and professional liability cover.",
        a: "Carriers list their exclusions in the policy, and we point out the main ones when we quote.",
      },
      {
        q: "Do I need it to sign a lease or a contract?",
        s: "Many landlords and clients ask for proof of general liability, often as a certificate of insurance. What yours requires is in the contract, so send us the wording.",
        a: "We can name a landlord or a client as an additional insured where the policy allows it.",
      },
      {
        q: "Is general liability the same as a business owners policy?",
        s: "No. A business owners policy bundles general liability with commercial property cover in one policy. General liability alone covers claims against you but not your own property.",
        a: "See our business owners policy page for how the two compare.",
      },
    ],
  },
  {
    slug: "bop",
    hub: 'business-insurance',
    name: "Business Owners Policy (BOP)",
    h1: "Business Owners Policy (BOP)",
    metaTitle: "Business Owners Policy (BOP) in Kansas City | BIG",
    metaDescription:
      "A business owners policy bundles liability and property cover. See who offers one, what it leaves out, and get a quote from a local Farmers agency.",
    blurb: "General liability and commercial property cover together, in one policy.",
    form: 'business',
    source: 'site:business-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: "What a business owners policy includes, in plain words",
    covers: [
      "General liability: claims that your business hurt someone or damaged their property",
      "Commercial property: your building, equipment, stock and furniture after a covered loss",
      "Business income: some carriers add cover for lost income while you are closed after a covered loss",
      "Optional add ons that vary by carrier, such as data loss or hired and non owned vehicle liability",
    ],
    searchIntent: "business owners policy Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "Your business from third party claims and from loss of your own property, in one policy."
        },
        {
          "label": "Does not protect",
          "text": "Vehicles, data breaches, professional mistakes and employee injuries."
        },
        {
          "label": "Often asked for by",
          "text": "Landlords and clients, who may ask for a certificate of insurance."
        },
        {
          "label": "Pairs with",
          "text": "Workers’ compensation, commercial auto, professional liability and cyber."
        },
        {
          "label": "To get a quote",
          "text": "What the business does, sales and payroll, what you own and where you operate."
        }
      ],
      "isForYou": {
        "heading": "Is a business owners policy right for you?",
        "intro": "A BOP often suits a smaller business that needs both liability and property cover. Look closer if any of these sound like you.",
        "items": [
          "You rent or own a shop, office or studio.",
          "You have equipment, stock or furniture you would need to replace after a fire or a theft.",
          "Customers or clients visit your location.",
          "Your lease asks for liability cover and for you to insure your own contents.",
          "You would like one renewal date and one bill for the basics.",
          "You are not sure whether you need separate policies."
        ]
      },
      "moments": {
        "heading": "Where a BOP fits around Kansas City",
        "items": [
          {
            "who": "Retail shops",
            "risk": "Customers walk in, and stock and fixtures need protecting."
          },
          {
            "who": "Offices and studios",
            "risk": "Clients visit, and computers and furniture need protecting."
          },
          {
            "who": "Restaurants and cafes",
            "risk": "Guests visit, and kitchen equipment is costly to replace. Eligibility depends on the carrier."
          },
          {
            "who": "Small service businesses",
            "risk": "A few employees, some equipment and a lease that asks for proof of cover."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how a BOP may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The kitchen fire",
          "setup": "A fire in a small cafe’s kitchen damages the equipment and closes the cafe for weeks.",
          "pays": "The property part of a BOP may pay to repair or replace the equipment. Business income cover, where the policy includes it, may help with lost income while you are closed.",
          "notPays": "Business income cover is not in every BOP. Ask whether it is included and how long it pays."
        },
        {
          "title": "The fall and the break in",
          "setup": "A customer trips on a loose floor tile and is hurt. The same week, a break in takes your computers.",
          "pays": "The liability part may respond to the customer’s injury claim. The property part may pay for the stolen computers, less your deductible.",
          "notPays": "Policies may limit or exclude some kinds of theft, such as theft by an employee, unless it is added."
        },
        {
          "title": "The delivery van",
          "setup": "A worker driving the company van hits a parked car.",
          "pays": "A BOP may not respond at all. Damage to the parked car is normally a commercial auto claim.",
          "notPays": "A BOP generally leaves out vehicles, so the van needs its own policy."
        }
      ],
      "coveredHeading": "What a BOP covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Injury to a customer or visitor, and damage to other people’s property (the liability part)",
        "Legal defense for a covered liability claim",
        "Your building if you own it, and permanent fixtures",
        "Equipment, furniture and stock inside",
        "Lost business income after a covered loss, where the policy includes it",
        "Options some carriers offer, such as data loss or hired and non owned vehicle liability"
      ],
      "notCovered": [
        {
          "item": "Vehicles the business owns.",
          "why": "That is commercial auto."
        },
        {
          "item": "Employee injuries.",
          "why": "That is workers’ compensation."
        },
        {
          "item": "Mistakes in professional advice.",
          "why": "That is professional liability."
        },
        {
          "item": "A data breach.",
          "why": "That is cyber insurance."
        },
        {
          "item": "Flood and earthquake.",
          "why": "They need separate policies or endorsements."
        },
        {
          "item": "Wear and tear.",
          "why": "Insurance covers sudden loss, not upkeep."
        }
      ],
      "compare": {
        "heading": "BOP or separate policies?",
        "intro": "Think of a BOP as a combo meal and separate policies as ordering each item on its own. The combo is simpler. Ordering separately gives you more choice.",
        "rows": [
          {
            "left": "One policy, one renewal",
            "right": "A BOP bundles liability and property, which keeps the basics in one place."
          },
          {
            "left": "More choice of limits",
            "right": "Separate policies let you set each limit on its own, which suits larger or unusual businesses."
          },
          {
            "left": "Who qualifies",
            "right": "Carriers set the rules. Many BOPs are for smaller businesses, and some industries are not eligible."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing a BOP",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "What the business does",
          "Annual sales and payroll",
          "The value of your equipment, stock and building",
          "Your location, and the building’s age and construction",
          "Claims history",
          "The deductible and limits you choose"
        ],
        "limits": "A BOP sets a liability limit and a property limit. Set the property limit to the cost to replace what you own, not what you paid. Your lease may name a liability minimum, so we start there."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Check what is left out before you check the price. Two BOP quotes can look alike and differ on business income, equipment breakdown or the deductible. We line those up first, so prices compare like for like."
      },
      "pairs": [
        {
          "label": "General liability",
          "href": "/business-insurance/general-liability",
          "why": "The liability half of a BOP, if you ever need it on its own."
        },
        {
          "label": "Commercial property",
          "href": "/business-insurance/commercial-property",
          "why": "The property half, if you need a different limit."
        },
        {
          "label": "Workers’ compensation",
          "href": "/business-insurance/workers-compensation",
          "why": "A BOP does not cover employee injuries."
        },
        {
          "label": "Commercial auto",
          "href": "/business-insurance/commercial-auto",
          "why": "A BOP does not cover vehicles."
        },
        {
          "label": "Cyber, EPLI and D&O",
          "href": "/business-insurance/cyber-epli-do",
          "why": "For data breaches and employee claims."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "Business name and what it does",
        "Years in business",
        "Annual sales and payroll",
        "The building: owned or rented, its age and size",
        "Value of equipment, stock and contents",
        "Claims in the last few years",
        "Any lease or contract that names required insurance"
      ]
    },
    carrierContent: {
      answer:
        "A business owners policy, or BOP, is one policy with two covers: liability and property. Many carriers sell it to small firms, but not all businesses qualify. It leaves out vehicles, data breaches and bad advice claims. We compare carriers that offer it. Cover is subject to underwriting.",
      carrierHeading: 'Carriers on our panel that publicly offer this line',
      carrierIntro:
        "Each carrier below names business owners policy cover on its own website. That shows what the carrier offers. It does not mean every carrier will quote every business, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your industry, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a page for this line", items: ["emc", "the-hartford", "liberty-mutual", "nationwide", "next", "travelers", "hiscox"] },
        { heading: "Business only and program carriers", items: ["thimble"] },
        { heading: "Carriers that list it in their products", items: ["cna", "amtrust"] },
      ],
      howWeWork: {
        heading: 'How we handle a quote for this line',
        steps: STEPS("You tell us what the business does, what it owns and its sales and payroll."),
      },
    },
    faq: [
      {
        q: "What is in a business owners policy?",
        s: "A BOP combines general liability and commercial property cover. Some carriers add business income cover and other options. Exactly what is included varies by carrier.",
        a: "We show what each quote includes, so you can compare them like for like.",
      },
      {
        q: "Who can get a BOP?",
        s: "It depends on the carrier. Many sell it to smaller businesses, and larger or higher risk businesses may need separate policies.",
        a: "Tell us what you do and how big you are, and we start with the carriers most likely to quote it.",
      },
      {
        q: "What does a BOP not cover?",
        s: "A BOP generally does not cover business vehicles, data breaches or professional mistakes. Those need commercial auto, cyber and professional liability policies.",
        a: "Workers’ compensation is also separate.",
      },
      {
        q: "Is a BOP cheaper than separate policies?",
        s: "Sometimes, but not always. It depends on the carriers and your business, so we quote a BOP and separate policies side by side.",
        a: "A quote is subject to underwriting.",
      },
    ],
  },
  {
    slug: "commercial-property",
    hub: 'business-insurance',
    name: "Commercial Property Insurance",
    h1: "Commercial Property Insurance",
    metaTitle: "Commercial Property Insurance in Kansas City | BIG",
    metaDescription:
      "Cover for the building, equipment and stock your business owns. See who offers it, what it leaves out, and compare carriers with a local Farmers agency.",
    blurb: "The building, the contents and the stock, and the income you lose if a covered loss closes you.",
    form: 'business',
    source: 'site:business-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: "What commercial property insurance covers, in plain words",
    covers: [
      "Buildings you own, including permanent fixtures",
      "Equipment, furniture and stock inside",
      "Business income: cover for lost income while you are closed after a covered loss, where the policy includes it",
      "Property of others in your care, where the policy includes it",
    ],
    searchIntent: "commercial property insurance Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "Your own building, equipment, furniture and stock after a covered loss such as fire, theft or storm."
        },
        {
          "label": "Does not protect",
          "text": "Injury claims by customers, flood and earthquake unless added, or wear and tear."
        },
        {
          "label": "Often asked for by",
          "text": "Lenders and landlords, when a building or its contents are involved."
        },
        {
          "label": "Pairs with",
          "text": "General liability, business income cover and, where needed, flood."
        },
        {
          "label": "To get a quote",
          "text": "The building, what is in it, and what it would cost to replace."
        }
      ],
      "isForYou": {
        "heading": "Do you need commercial property insurance?",
        "intro": "If a fire or a storm would stop you from working, look closely. Check whether any of these apply.",
        "items": [
          "You own the building your business uses.",
          "You rent, but you own equipment, stock or improvements.",
          "A fire, theft or storm would close you for weeks.",
          "Your lender requires property cover.",
          "You keep stock or valuable tools on site.",
          "You paid for upgrades to a space you rent."
        ]
      },
      "moments": {
        "heading": "Where it matters around Kansas City",
        "items": [
          {
            "who": "Shops and restaurants",
            "risk": "Fire, theft or a burst pipe damages stock and equipment."
          },
          {
            "who": "Offices",
            "risk": "A storm damages computers and furniture."
          },
          {
            "who": "Workshops and warehouses",
            "risk": "A fire or a break in destroys tools and inventory."
          },
          {
            "who": "Property owners",
            "risk": "A storm damages a building you own and lease to others."
          }
        ]
      },
      "scenariosIntro": "These are made up examples of how a property policy may respond. A real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The hail storm",
          "setup": "Hail damages the roof of a small warehouse you own. Rain gets in and soaks some of the stock.",
          "pays": "Commercial property may pay to repair the building and replace the damaged stock, as the policy states, above your deductible.",
          "notPays": "A separate wind and hail deductible may apply, as on many home policies. Check yours."
        },
        {
          "title": "The burst pipe",
          "setup": "A pipe bursts in the suite you rent. Water ruins your computers and the carpet you installed.",
          "pays": "Your policy may pay for your equipment and, where it includes them, the improvements you made.",
          "notPays": "The building is your landlord’s to insure. Water that rises from outside is flood and needs flood cover."
        },
        {
          "title": "The break in",
          "setup": "A thief breaks in overnight and takes tools and computers.",
          "pays": "The policy may pay to replace what was taken, less your deductible, if theft is covered and the policy’s conditions are met.",
          "notPays": "Some policies limit theft, or require an alarm or locked storage. Read those conditions."
        }
      ],
      "coveredHeading": "What commercial property covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "A building you own, and permanent fixtures",
        "Equipment, furniture and supplies",
        "Stock and inventory",
        "Improvements you made to a rented space, where included",
        "Lost business income while you are closed, where included",
        "Other people’s property in your care, where included"
      ],
      "notCovered": [
        {
          "item": "Flood.",
          "why": "It needs its own policy."
        },
        {
          "item": "Earthquake.",
          "why": "It needs a separate policy or an endorsement."
        },
        {
          "item": "Wear and tear.",
          "why": "Insurance covers sudden loss, not upkeep."
        },
        {
          "item": "Theft by employees.",
          "why": "Often limited or excluded unless you add cover."
        },
        {
          "item": "Vehicles.",
          "why": "Those need commercial auto."
        },
        {
          "item": "Injury claims by customers.",
          "why": "That is general liability."
        }
      ],
      "compare": {
        "heading": "Two settings that change what you are paid",
        "intro": "Two choices on the policy decide how much a property claim pays. Ask about both.",
        "rows": [
          {
            "left": "Replacement cost",
            "right": "Pays what it costs to replace the item or rebuild today, with no deduction for age."
          },
          {
            "left": "Actual cash value",
            "right": "Pays what the item is worth today, after a deduction for age and wear."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing commercial property",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "The building’s age, construction and roof",
          "What the building is used for",
          "Alarms, sprinklers and other protection",
          "Your location",
          "The value of what you insure",
          "Claims history and the deductible"
        ],
        "limits": "Insure to the cost to replace, not to what you paid. If you rent, insure your own equipment, stock and improvements. If you own, make sure the building limit matches the cost to rebuild."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Walk through your space with your phone before you ask for a quote. A short video of equipment and stock makes it easier to set the limit now and to show a loss later."
      },
      "pairs": [
        {
          "label": "Business owners policy",
          "href": "/business-insurance/bop",
          "why": "Property and liability cover in one policy."
        },
        {
          "label": "General liability",
          "href": "/business-insurance/general-liability",
          "why": "Covers claims by other people."
        },
        {
          "label": "Inland marine",
          "href": "/business-insurance/inland-marine",
          "why": "For equipment that moves."
        },
        {
          "label": "Flood insurance",
          "href": "/personal-insurance/flood",
          "why": "Flood is usually left out of property cover."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "Address, and whether you own or rent",
        "The building’s age, construction and size",
        "What the building is used for",
        "Value of equipment, stock and improvements",
        "Alarms or sprinklers, if any",
        "Claims in the last few years",
        "Lender details, if there is a lender"
      ]
    },
    carrierContent: {
      answer:
        "Commercial property insurance pays to repair or replace the building you own and the equipment, stock and furniture inside it after a covered loss, such as a fire or storm. Cover for lost income while you are closed may be a separate option. We compare carriers that offer it, subject to underwriting.",
      carrierHeading: 'Carriers on our panel that publicly offer this line',
      carrierIntro:
        "Each carrier below names commercial property cover on its own website. That shows what the carrier offers. It does not mean every carrier will quote every business, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your industry, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a page for this line", items: ["emc", "farmers", "liberty-mutual", "nationwide", "next", "travelers"] },
        { heading: "Business only and program carriers", items: ["aig", "amtrust", "blitz", "cna", "three", "thimble"] },
        { heading: "Through a partner", items: ["hiscox"] },
        { heading: "For churches and nonprofits", items: ["guideone"] },
      ],
      howWeWork: {
        heading: 'How we handle a quote for this line',
        steps: STEPS("You tell us about the building, what is in it, how it is used and what it would cost to replace."),
      },
    },
    faq: [
      {
        q: "Does commercial property cover lost income?",
        s: "Not always. Business income cover, which pays when you are closed after a covered loss, is often a separate option on a property policy or a business owners policy. Ask for it.",
        a: "We show whether each quote includes it.",
      },
      {
        q: "Does it cover flood?",
        s: "Flood is often excluded from commercial property policies, so ask us about flood cover for your building.",
        a: "Our flood insurance page explains the federal and private options.",
      },
      {
        q: "I rent my space. Do I still need it?",
        s: "Your landlord insures the building, not your equipment, stock or improvements. Commercial property cover protects what you own inside.",
        a: "Check your lease, because it may say who insures what.",
      },
      {
        q: "How is the amount of cover set?",
        s: "Usually by what it would cost to replace the building or contents. The right figure depends on the property and the policy terms.",
        a: "We help you check the number, because too low a limit can leave a gap after a loss.",
      },
    ],
  },
  {
    slug: "commercial-auto",
    hub: 'business-insurance',
    name: "Commercial Auto Insurance",
    h1: "Commercial Auto Insurance",
    metaTitle: "Commercial Auto Insurance in Kansas City | BIG",
    metaDescription:
      "Cover for vehicles your business owns or uses for work. See who offers it and what to check, and compare carriers with a local Farmers agency.",
    blurb: "Cover for the vehicles your business owns or uses, and the people who drive them.",
    form: 'business',
    source: 'site:business-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: "What commercial auto insurance covers, in plain words",
    covers: [
      "Liability: injury and damage you cause to other people while driving for the business",
      "Collision and comprehensive: damage to the business vehicle itself, as the policy states",
      "Uninsured motorist cover where the policy includes it",
      "Hired and non owned vehicle cover, offered as an option by some carriers",
    ],
    searchIntent: "commercial auto insurance Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "Your business from liability and vehicle damage when a business vehicle is in a crash."
        },
        {
          "label": "Does not protect",
          "text": "Personal driving, tools and goods carried unless added, or employee injuries."
        },
        {
          "label": "Often asked for by",
          "text": "Clients on vehicle work, and lenders on financed work vehicles."
        },
        {
          "label": "Pairs with",
          "text": "General liability, commercial umbrella, inland marine and workers’ compensation."
        },
        {
          "label": "To get a quote",
          "text": "Vehicles, drivers, how the vehicles are used and how far they travel."
        }
      ],
      "isForYou": {
        "heading": "Do you need commercial auto insurance?",
        "intro": "A personal policy may not respond when a vehicle is used for work. Check whether any of these apply.",
        "items": [
          "Your business owns or leases vehicles.",
          "Employees drive for work.",
          "You use a personal vehicle for deliveries, jobs or client visits.",
          "You tow a trailer or carry tools or goods.",
          "A contract asks for proof of auto cover.",
          "Employees use their own cars for errands."
        ]
      },
      "moments": {
        "heading": "Where it matters around Kansas City",
        "items": [
          {
            "who": "Contractors and trades",
            "risk": "A work truck hauls tools and a trailer between job sites."
          },
          {
            "who": "Delivery and food businesses",
            "risk": "Vehicles spend much of the day on the road."
          },
          {
            "who": "Sales and real estate",
            "risk": "Staff drive their own cars to meet clients."
          },
          {
            "who": "Service businesses",
            "risk": "Cleaners, installers and repair crews drive between customers."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how commercial auto may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The work truck",
          "setup": "An employee backs a company truck into a customer’s parked car.",
          "pays": "Commercial auto liability may pay for the customer’s car, and collision cover may pay to repair the truck, subject to the deductible.",
          "notPays": "Tools and equipment in the truck may need their own cover, such as inland marine."
        },
        {
          "title": "The employee’s own car",
          "setup": "An employee uses their own car to drop documents at a client’s office and has a crash.",
          "pays": "Hired and non owned auto cover, if you added it, may respond to the business’s liability.",
          "notPays": "Damage to the employee’s own car is usually theirs to claim on their own policy."
        },
        {
          "title": "The uninsured driver",
          "setup": "A driver with no insurance hits your van at a red light and your employee is hurt.",
          "pays": "Uninsured motorist cover, where the policy includes it, may pay for the injuries. Workers’ compensation may also respond.",
          "notPays": "Without uninsured motorist cover, you may have to look to other policies."
        }
      ],
      "coveredHeading": "What commercial auto covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Liability for injury and damage you cause while using a business vehicle",
        "Collision damage to your vehicle",
        "Comprehensive: theft, hail, vandalism and similar",
        "Uninsured and underinsured motorist cover, where included",
        "Medical payments, where included",
        "Hired and non owned auto cover, offered as an option by some carriers"
      ],
      "notCovered": [
        {
          "item": "Employee injuries.",
          "why": "That is workers’ compensation."
        },
        {
          "item": "Tools and equipment you carry.",
          "why": "That is inland marine."
        },
        {
          "item": "Goods you haul for others.",
          "why": "Cargo cover is often separate."
        },
        {
          "item": "Vehicles you did not list.",
          "why": "Unless the policy covers newly acquired vehicles."
        },
        {
          "item": "Wear and maintenance.",
          "why": "Insurance covers sudden loss, not upkeep."
        },
        {
          "item": "Deliberate damage.",
          "why": "Policies exclude it."
        }
      ],
      "compare": {
        "heading": "Personal auto or commercial auto?",
        "intro": "The same vehicle can fall on either side of the line, depending on how it is used. Ask before you assume.",
        "rows": [
          {
            "left": "Driving to work and back",
            "right": "A personal policy usually covers it."
          },
          {
            "left": "Driving as part of the job",
            "right": "A personal policy may limit or exclude it, so check."
          },
          {
            "left": "A vehicle titled to the business",
            "right": "Usually needs a commercial auto policy."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing commercial auto",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "The type and value of each vehicle",
          "How the vehicles are used and how far they travel",
          "Your drivers, their ages and driving records",
          "Where the vehicles are kept",
          "Claims history",
          "The limits and deductibles you choose"
        ],
        "limits": "Liability limits matter most, because a serious crash can cost more than a small limit pays. Your contracts may name a minimum, so we start there and show you a higher limit too."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Send us a list of every driver, not just the main ones. A driver left off the list can cause trouble when a claim is made."
      },
      "pairs": [
        {
          "label": "General liability",
          "href": "/business-insurance/general-liability",
          "why": "Covers claims that are not about vehicles."
        },
        {
          "label": "Commercial umbrella",
          "href": "/business-insurance/commercial-umbrella",
          "why": "Adds liability limits above the auto limit."
        },
        {
          "label": "Inland marine",
          "href": "/business-insurance/inland-marine",
          "why": "Covers tools and equipment you carry."
        },
        {
          "label": "Workers’ compensation",
          "href": "/business-insurance/workers-compensation",
          "why": "Covers employees hurt on the job."
        },
        {
          "label": "Personal auto",
          "href": "/personal-insurance/auto",
          "why": "For vehicles you use only for personal driving."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "Each vehicle: year, make, model and VIN",
        "Each driver: name and license number",
        "What the vehicles are used for, and how far they travel",
        "Who owns each vehicle, and any lender",
        "Where the vehicles are kept",
        "Claims in the last few years",
        "Any contract that names required auto cover"
      ]
    },
    carrierContent: {
      answer:
        "Commercial auto insurance covers vehicles your business owns or uses for work, and the people who drive them. A personal auto policy may not respond when a vehicle is used for business. We compare carriers that offer it, from single work trucks to small fleets, subject to underwriting and your drivers’ records.",
      carrierHeading: 'Carriers on our panel that publicly offer this line',
      carrierIntro:
        "Each carrier below names commercial auto cover on its own website. That shows what the carrier offers. It does not mean every carrier will quote every business, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your industry, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a page for this line", items: ["allstate", "emc", "farmers", "foremost", "the-hartford", "liberty-mutual", "national-general", "next", "travelers"] },
        { heading: "Business only and program carriers", items: ["btis", "cna", "three", "axa", "thimble"] },
        { heading: "Through a partner", items: ["hiscox"] },
        { heading: "For churches and nonprofits", items: ["guideone"] },
      ],
      howWeWork: {
        heading: 'How we handle a quote for this line',
        steps: STEPS("You tell us about the vehicles, who drives them and how far they go."),
      },
    },
    faq: [
      {
        q: "Does my personal auto policy cover work use?",
        s: "Not always. Personal auto policies often exclude or limit business use, so check before you use a vehicle for work.",
        a: "Tell us how the vehicle is used, and we check which policy fits.",
      },
      {
        q: "What if employees drive their own cars for work?",
        s: "Hired and non owned auto cover, which some carriers offer as an option, can help when employees use their own vehicles for work. Terms vary by carrier.",
        a: "Ask us to include it in the quote.",
      },
      {
        q: "What does commercial auto cover?",
        s: "It can include liability, collision and comprehensive cover for vehicles used for business. The policy states the exact cover.",
        a: "Cover is subject to underwriting.",
      },
      {
        q: "What do carriers look at?",
        s: "They look at the vehicles, how they are used and who drives them, including driving records.",
        a: "Send us the driver list and vehicle details, and we start with carriers that fit.",
      },
    ],
  },
  {
    slug: "workers-compensation",
    hub: 'business-insurance',
    name: "Workers' Compensation",
    h1: "Workers' Compensation Insurance",
    metaTitle: "Workers' Compensation Insurance | MO & KS | BIG",
    metaDescription:
      "Workers' compensation for Missouri and Kansas employers. See the state rules, who offers cover, and compare carriers with a local Farmers agency.",
    blurb: "Pays medical bills and part of lost wages when an employee is hurt or made ill by work.",
    form: 'business',
    source: 'site:business-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: "What workers' compensation covers, in plain words",
    covers: [
      "Medical treatment for a work injury or illness",
      "Part of an employee’s lost wages while they recover",
      "Disability benefits for a lasting injury, as state law sets",
      "Employer liability: some policies help if an employee sues over a work injury",
    ],
    searchIntent: "workers compensation insurance Missouri",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "Employees hurt or made ill by work, and the business from most lawsuits over those injuries."
        },
        {
          "label": "Does not protect",
          "text": "Customers or visitors who are hurt, your property, or injuries that did not come from work."
        },
        {
          "label": "Often asked for by",
          "text": "State law, general contractors and some clients."
        },
        {
          "label": "Pairs with",
          "text": "General liability, commercial auto and a business owners policy."
        },
        {
          "label": "To get a quote",
          "text": "Payroll by job type, employee count, what each person does and your claims history."
        }
      ],
      "isForYou": {
        "heading": "Do you need workers’ compensation?",
        "intro": "Many employers must carry it by law, and some carry it by choice. Check whether any of these apply.",
        "items": [
          "You have employees, even part time.",
          "A client or general contractor asks for proof of workers’ compensation.",
          "Your work involves lifting, tools, ladders or driving.",
          "You hire seasonal or temporary workers.",
          "You use subcontractors.",
          "You are not sure whether owners count as employees."
        ]
      },
      "moments": {
        "heading": "Where it matters around Kansas City",
        "items": [
          {
            "who": "Contractors and trades",
            "risk": "Falls, cuts and strains on job sites."
          },
          {
            "who": "Restaurants",
            "risk": "Burns, cuts and slips in a busy kitchen."
          },
          {
            "who": "Offices",
            "risk": "Slips, and strain from repeated tasks."
          },
          {
            "who": "Shops and warehouses",
            "risk": "Lifting injuries and falling stock."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how workers’ compensation may respond, and a real claim depends on state law and the facts.",
      "scenarios": [
        {
          "title": "The lifting injury",
          "setup": "An employee strains a back lifting a heavy box and cannot work for several weeks.",
          "pays": "Workers’ compensation may pay the medical treatment and part of the lost wages, as state law sets.",
          "notPays": "It does not pay the employee’s full wages. State law sets the share."
        },
        {
          "title": "Pain that builds up",
          "setup": "An employee who types all day develops wrist pain that a doctor links to the work.",
          "pays": "A condition caused by work over time may be a workers’ compensation claim, including treatment and, if needed, time off.",
          "notPays": "Whether it is covered depends on the facts and state law, so a claim is reviewed and not assumed."
        },
        {
          "title": "The customer in the shop",
          "setup": "A customer is hurt by a falling display.",
          "pays": "Workers’ compensation may not respond at all, because a customer is not an employee.",
          "notPays": "General liability is the policy that may respond to injuries to customers."
        }
      ],
      "coveredHeading": "What workers’ compensation covers and what it leaves out",
      "coveredIntro": "The policy wording and state law set the details. These are the usual pieces.",
      "covered": [
        "Medical treatment for a work injury or illness",
        "Part of an employee’s lost wages while they recover",
        "Disability benefits for a lasting injury, as state law sets",
        "Rehabilitation, where the law provides it",
        "Death benefits for a worker’s family, as state law sets",
        "Employer liability: some policies help if an employee sues over a work injury"
      ],
      "notCovered": [
        {
          "item": "Customers and visitors.",
          "why": "That is general liability."
        },
        {
          "item": "Your own property.",
          "why": "That is property insurance."
        },
        {
          "item": "An injury that has nothing to do with work.",
          "why": "That is health insurance."
        },
        {
          "item": "Owners and some partners.",
          "why": "Often left out unless you add them."
        },
        {
          "item": "Fines and penalties.",
          "why": "Policies do not pay them."
        },
        {
          "item": "Employee illness unrelated to work.",
          "why": "That is health insurance."
        }
      ],
      "compare": {
        "heading": "Which policy responds?",
        "intro": "Workers’ compensation is only one of several policies. This shows which one fits each situation.",
        "rows": [
          {
            "left": "An employee is hurt or made ill by work",
            "right": "Workers’ compensation"
          },
          {
            "left": "A customer is hurt at your place",
            "right": "General liability"
          },
          {
            "left": "An employee is hurt away from work",
            "right": "Health insurance"
          },
          {
            "left": "Your equipment is stolen",
            "right": "Commercial property"
          }
        ]
      },
      "choosing": {
        "heading": "Choosing workers’ compensation",
        "driversHeading": "What decides the price",
        "drivers": [
          "Your payroll",
          "The job classification for each type of work",
          "Your claims history",
          "Your safety practices",
          "The state where employees work"
        ],
        "limits": "Premium is based on payroll and a classification code for each kind of work. A person placed in the wrong class can lead to a bill at audit, so we check each code against what the person does."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Keep payroll records by job type. At audit, the carrier checks what you paid and for which work. Clean records protect you from surprises."
      },
      "pairs": [
        {
          "label": "General liability",
          "href": "/business-insurance/general-liability",
          "why": "Covers customers and visitors."
        },
        {
          "label": "Business owners policy",
          "href": "/business-insurance/bop",
          "why": "Liability and property in one policy."
        },
        {
          "label": "Commercial auto",
          "href": "/business-insurance/commercial-auto",
          "why": "For employees who drive for work."
        },
        {
          "label": "Cyber, EPLI and D&O",
          "href": "/business-insurance/cyber-epli-do",
          "why": "EPLI covers employee claims that are not injuries."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "The number of employees and what each does",
        "Payroll by job type",
        "Owners who want to be covered",
        "Whether you use subcontractors, and whether they carry their own cover",
        "Claims in the last few years",
        "The state or states where employees work",
        "Your current carrier and renewal date"
      ]
    },
    carrierContent: {
      answer:
        "Workers’ compensation pays medical bills and part of lost wages when an employee is hurt or made ill by work. Missouri and Kansas each have their own rules about who must carry it. We compare carriers that offer it. Your premium depends on payroll and job classifications, subject to underwriting.",
      stateRules: {
        heading: "Workers’ compensation rules in Missouri and Kansas",
        intro: "Each state sets its own rules. These are the rules as we understand them. Confirm your own case with the state before you decide.",
        items: [
          { state: "Missouri", text: "Most Missouri employers with five or more employees must carry workers’ compensation. Construction employers must carry it with even one employee. There are exceptions, so confirm with the Missouri Division of Workers’ Compensation.", source: { label: "Our guide: workers’ compensation in Missouri", url: "/blog/workers-compensation-missouri" } },
          { state: "Kansas", text: "NEXT says Kansas requires workers’ compensation once a business’s gross annual payroll goes over $20,000. This is a carrier’s statement, so confirm it with the Kansas Department of Labor.", source: { label: "NEXT: workers’ compensation insurance", url: "https://www.nextinsurance.com/workers-compensation-insurance/" } },
        ],
      },
      carrierHeading: 'Carriers on our panel that publicly offer this line',
      carrierIntro:
        "Each carrier below names workers compensation cover on its own website. That shows what the carrier offers. It does not mean every carrier will quote every business, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your industry, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a page for this line", items: ["chubb", "emc", "farmers", "the-hartford", "liberty-mutual", "next", "travelers"] },
        { heading: "Business only and program carriers", items: ["amtrust", "axa", "btis", "cna", "three", "thimble"] },
        { heading: "Through a partner", items: ["hiscox"] },
        { heading: "For churches and nonprofits", items: ["guideone"] },
      ],
      howWeWork: {
        heading: 'How we handle a quote for this line',
        steps: STEPS("You tell us about your employees, their jobs and your payroll."),
      },
    },
    faq: [
      {
        q: "Do I need workers’ compensation?",
        s: "It depends on your state, your headcount or payroll, and your industry. Check the rules for both Missouri and Kansas, and ask us if you are unsure.",
        a: "Even where it is not required, a customer or contractor may ask for proof of cover.",
      },
      {
        q: "What decides the price?",
        s: "Premiums are based on your payroll, the job classification for each type of work, your claims history and your safety practices.",
        a: "Fewer claims over time can lower what you pay.",
      },
      {
        q: "What does workers’ compensation not cover?",
        s: "It protects employees. It does not cover injuries to customers or visitors, which general liability handles, or damage to your own property.",
        a: "A business owner may need to add their own cover. Ask us.",
      },
    ],
  },
  {
    slug: "professional-liability-eo",
    hub: 'business-insurance',
    name: "Professional Liability & E&O",
    h1: "Professional Liability & Errors and Omissions",
    metaTitle: "Professional Liability & E&O Insurance | BIG",
    metaDescription:
      "Cover for claims that your advice or work cost a client money. See who offers it and for which professions, with a local Farmers agency.",
    blurb: "Cover for claims that your advice or work caused a client a financial loss.",
    form: 'business',
    source: 'site:business-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: "What professional liability covers, in plain words",
    covers: [
      "Claims that your advice or work caused a client a financial loss",
      "Claims over mistakes, missed deadlines or work that was not delivered as promised",
      "Legal defense costs for a covered claim, as the policy states",
      "Past work, on policies that include retroactive cover",
    ],
    searchIntent: "errors and omissions insurance Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "You and your business from claims that your advice or work cost a client money."
        },
        {
          "label": "Does not protect",
          "text": "Injury or property damage, employee injuries, or deliberate wrongdoing."
        },
        {
          "label": "Often asked for by",
          "text": "Clients, contracts and some licensing boards."
        },
        {
          "label": "Pairs with",
          "text": "General liability, cyber and a business owners policy."
        },
        {
          "label": "To get a quote",
          "text": "Your profession, your services, annual revenue and any claims."
        }
      ],
      "isForYou": {
        "heading": "Do you need professional liability?",
        "intro": "If your product is advice or a service, one unhappy client can cost you. Check whether any of these apply.",
        "items": [
          "You give advice or deliver a service for a fee.",
          "A client could say a mistake cost them money.",
          "A contract or license asks for errors and omissions cover.",
          "You handle client money, data or deadlines.",
          "You are a consultant, agent, designer, accountant, contractor or similar.",
          "A client has asked whether you carry it."
        ]
      },
      "moments": {
        "heading": "Where it matters around Kansas City",
        "items": [
          {
            "who": "Consultants and agencies",
            "risk": "A missed deadline or a plan that did not work out."
          },
          {
            "who": "Real estate and insurance agents",
            "risk": "A client says something was not disclosed or explained."
          },
          {
            "who": "Accountants and tax preparers",
            "risk": "A filing error leads to a penalty."
          },
          {
            "who": "Designers, architects and engineers",
            "risk": "A flaw in a plan causes delay or extra cost."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how professional liability may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The missed deadline",
          "setup": "A marketing consultant misses a deadline on a campaign, and the client says it cost them sales.",
          "pays": "Professional liability may pay legal defense and, if the claim succeeds, a settlement or judgment up to the policy limit.",
          "notPays": "It does not pay for work you did not perform. The policy lists the services it covers."
        },
        {
          "title": "The advice that did not work out",
          "setup": "A business consultant recommends a plan. It does not work out, and the client blames the advice.",
          "pays": "Even if the claim has no merit, the policy may pay to defend it.",
          "notPays": "It does not cover fraud, dishonest acts or claims about services outside your policy."
        },
        {
          "title": "The client on the steps",
          "setup": "A client slips on the steps of your office.",
          "pays": "Professional liability may not respond, because this is an injury claim.",
          "notPays": "General liability is the policy for injuries and property damage."
        }
      ],
      "coveredHeading": "What professional liability covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Claims that your work or advice was negligent",
        "Claims of errors, omissions or missed deadlines",
        "Legal defense, even if the claim has no merit, as the policy states",
        "Settlements and judgments up to the limit",
        "Past work, on policies with an earlier retroactive date",
        "Claims involving temporary staff or contractors, on some policies"
      ],
      "notCovered": [
        {
          "item": "Injury and property damage.",
          "why": "That is general liability."
        },
        {
          "item": "Claims by employees.",
          "why": "That is employment practices cover."
        },
        {
          "item": "Fraud, dishonest or criminal acts.",
          "why": "Policies exclude them."
        },
        {
          "item": "A data breach.",
          "why": "That is cyber insurance."
        },
        {
          "item": "Patent and trade secret claims.",
          "why": "Policies commonly exclude them."
        },
        {
          "item": "Services not listed on your policy.",
          "why": "Cover applies only to the listed services."
        }
      ],
      "compare": {
        "heading": "Which policy responds?",
        "intro": "Professional liability and general liability protect against different problems. Many businesses need both.",
        "rows": [
          {
            "left": "A client says your advice cost them money",
            "right": "Professional liability"
          },
          {
            "left": "Someone is hurt at your office",
            "right": "General liability"
          },
          {
            "left": "A hacker locks your files",
            "right": "Cyber"
          },
          {
            "left": "An employee is hurt on the job",
            "right": "Workers’ compensation"
          }
        ]
      },
      "choosing": {
        "heading": "Choosing professional liability",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "Your profession and the services you offer",
          "Annual revenue",
          "Your claims history",
          "The limit and deductible you choose",
          "Your contracts and what they require",
          "How long you have practiced"
        ],
        "limits": "Many contracts name a limit, so check yours first. Ask about the retroactive date, which decides how far back the policy covers your past work."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Read the list of services on the policy. Cover applies to the services written on it. If you add a service later, tell us so the policy keeps up."
      },
      "pairs": [
        {
          "label": "General liability",
          "href": "/business-insurance/general-liability",
          "why": "Covers injury and property damage."
        },
        {
          "label": "Cyber, EPLI and D&O",
          "href": "/business-insurance/cyber-epli-do",
          "why": "Covers data breaches and employee claims."
        },
        {
          "label": "Business owners policy",
          "href": "/business-insurance/bop",
          "why": "Liability and property in one policy."
        },
        {
          "label": "Workers’ compensation",
          "href": "/business-insurance/workers-compensation",
          "why": "Covers employees hurt on the job."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "Your profession and the services you offer",
        "Revenue for the last year",
        "The number of employees",
        "Years in business",
        "Any contract that requires errors and omissions cover, and its limit",
        "Any claim or complaint you know about",
        "Your current policy and its retroactive date"
      ]
    },
    carrierContent: {
      answer:
        "Professional liability, also called errors and omissions, covers claims that your advice or work caused a client a financial loss. General liability does not cover that. Which carriers offer it depends on your profession. We compare carriers that name it, subject to underwriting.",
      carrierHeading: 'Carriers on our panel that publicly offer this line',
      carrierIntro:
        "Each carrier below names errors and omissions cover on its own website. That shows what the carrier offers. It does not mean every carrier will quote every business, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your industry, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a page for this line", items: ["chubb", "emc", "the-hartford", "travelers", "hiscox"] },
        { heading: "Business only and program carriers", items: ["thimble"] },
        { heading: "Carriers that list it in their products", items: ["cna", "nationwide"] },
        { heading: "Through a partner", items: ["berkshire"] },
        { heading: "A narrow product", items: ["cana-surety"] },
      ],
      howWeWork: {
        heading: 'How we handle a quote for this line',
        steps: STEPS("You tell us your profession, your services and your annual revenue."),
      },
    },
    faq: [
      {
        q: "Is professional liability the same as errors and omissions?",
        s: "Yes. Professional liability and errors and omissions refer to the same type of cover.",
        a: "Some carriers use one name and some use the other.",
      },
      {
        q: "Do I need both general liability and professional liability?",
        s: "Many businesses that give advice or deliver services need both. General liability covers injury and property damage. Professional liability covers financial loss from your work or advice.",
        a: "We quote them together where the carrier allows it.",
      },
      {
        q: "Which professions can get it?",
        s: "It depends on the carrier. Hiscox lists accountants, architects, consultants, real estate agents and contractors among others. CNA Surety writes it only for notaries, loan signing agents and tax preparers.",
        a: "Tell us your profession and we check which carriers on our panel name it.",
      },
      {
        q: "Is it available in every state?",
        s: "Not always. Hiscox says its errors and omissions cover is available in 49 states, and cover is not available in all classes of business.",
        a: "We confirm availability for your state and profession when we quote.",
      },
    ],
  },
  {
    slug: "cyber-epli-do",
    hub: 'business-insurance',
    name: "Cyber Liability, EPLI & D&O",
    h1: "Cyber Liability, Employment Practices & Directors and Officers",
    metaTitle: "Cyber, EPLI & D&O Insurance in Kansas City | BIG",
    metaDescription:
      "Cyber, employment practices and directors and officers cover compared across carriers by a local Farmers agency. Subject to underwriting.",
    blurb: "Three separate policies for risks that general liability leaves out.",
    form: 'business',
    source: 'site:business-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: "What these policies cover, in plain words",
    covers: [
      "Cyber liability: costs after a data breach or cyberattack, as the policy states",
      "Employment practices liability (EPLI): claims by employees about hiring, firing, discrimination or conduct",
      "Directors and officers liability (D&O): claims against the leaders of a company or nonprofit",
      "Each is usually a separate policy, and some carriers sell them together",
    ],
    searchIntent: "cyber liability insurance Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "The business from the costs of a cyberattack, claims by employees and claims against company leaders."
        },
        {
          "label": "Does not protect",
          "text": "Physical damage, injury claims or criminal acts."
        },
        {
          "label": "Often asked for by",
          "text": "Clients and partners who trust you with their data."
        },
        {
          "label": "Pairs with",
          "text": "General liability, professional liability and a business owners policy."
        },
        {
          "label": "To get a quote",
          "text": "What data you hold, how many people you employ, your security steps and how the organization is run."
        }
      ],
      "isForYou": {
        "heading": "Do you need these policies?",
        "intro": "Three separate risks sit outside general liability. Check whether any of these apply.",
        "items": [
          "You take card payments or hold customer data.",
          "You run on computers, cloud tools or online booking.",
          "You hire, discipline or let people go.",
          "You are a nonprofit or a company with a board.",
          "A client or contract asks for cyber cover.",
          "One bad email could stop your work for days."
        ]
      },
      "moments": {
        "heading": "Where it matters around Kansas City",
        "items": [
          {
            "who": "Shops and restaurants",
            "risk": "Card payments and a checkout system that must stay up."
          },
          {
            "who": "Offices",
            "risk": "Client files and email that hold private information."
          },
          {
            "who": "Employers",
            "risk": "Decisions about hiring, firing and workplace conduct."
          },
          {
            "who": "Nonprofits and boards",
            "risk": "Leaders can be named in a claim about how funds were used."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how these policies may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The phishing email",
          "setup": "An employee clicks a link in a phishing email. The office files are locked and a payment is demanded.",
          "pays": "Cyber cover may pay for experts to investigate, to notify affected people and to restore data. Where included, it may also pay extortion costs and lost income.",
          "notPays": "It will not pay for criminal acts by your own staff. Some losses, such as funds sent to a fraudster, need an optional add on."
        },
        {
          "title": "The former employee",
          "setup": "A former employee says they were let go unfairly and files a claim.",
          "pays": "Employment practices liability may pay legal defense and a covered settlement.",
          "notPays": "Policies often exclude some claims, such as unpaid wage disputes. The wording says which."
        },
        {
          "title": "The board decision",
          "setup": "A donor says a nonprofit’s board misused funds and names the directors.",
          "pays": "Directors and officers cover may pay legal defense for the leaders.",
          "notPays": "It does not cover criminal acts or deliberate wrongdoing."
        }
      ],
      "coveredHeading": "What these policies cover and what they leave out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Breach response: investigating, notifying people and credit monitoring, as the policy states",
        "Ransomware and extortion costs",
        "Lost income from a cyber event, where included",
        "Restoring lost or damaged data",
        "Employee claims over hiring, firing, harassment or discrimination (employment practices)",
        "Legal defense for the leaders of a company or nonprofit (directors and officers)"
      ],
      "notCovered": [
        {
          "item": "Injury and property damage.",
          "why": "That is general liability."
        },
        {
          "item": "Criminal acts and deliberate wrongdoing.",
          "why": "Policies exclude them."
        },
        {
          "item": "Funds sent to a fraudster.",
          "why": "Only if the optional add on is included."
        },
        {
          "item": "Power or internet outages outside your control.",
          "why": "Policies commonly exclude them."
        },
        {
          "item": "Events you knew about before the policy began.",
          "why": "They are not covered."
        },
        {
          "item": "Employee injuries.",
          "why": "That is workers’ compensation."
        }
      ],
      "compare": {
        "heading": "Which policy for which problem?",
        "intro": "Cyber, employment practices and directors and officers cover are three different policies. This shows which fits which problem.",
        "rows": [
          {
            "left": "A hacker locks your files",
            "right": "Cyber"
          },
          {
            "left": "A former employee sues you",
            "right": "Employment practices (EPLI)"
          },
          {
            "left": "A board member is named in a claim",
            "right": "Directors and officers (D&O)"
          },
          {
            "left": "A customer is hurt at your shop",
            "right": "General liability"
          }
        ]
      },
      "choosing": {
        "heading": "Choosing these policies",
        "driversHeading": "What carriers look at when they price them",
        "drivers": [
          "The data you hold and how much of it",
          "Annual revenue",
          "Your industry",
          "Security steps such as backups and multi factor sign in",
          "The number of employees",
          "Claims history and the limits you choose"
        ],
        "limits": "Ask what the limit applies to. Some policies set separate, lower limits for items such as extortion or funds transfer fraud. Employment practices and directors and officers policies have their own limits."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Turn on multi factor sign in and keep backups that are not connected to your network. Carriers may ask about both, and they lower the chance that a claim happens at all."
      },
      "pairs": [
        {
          "label": "General liability",
          "href": "/business-insurance/general-liability",
          "why": "Covers injury and property damage."
        },
        {
          "label": "Professional liability",
          "href": "/business-insurance/professional-liability-eo",
          "why": "Covers claims about your advice or work."
        },
        {
          "label": "Business owners policy",
          "href": "/business-insurance/bop",
          "why": "Liability and property in one policy."
        },
        {
          "label": "Workers’ compensation",
          "href": "/business-insurance/workers-compensation",
          "why": "Covers employees hurt on the job."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "What kind of data you hold, such as card numbers or health or financial records",
        "The number of employees and records",
        "Security steps in place, such as backups and multi factor sign in",
        "Annual revenue",
        "Whether the organization has a board",
        "Any past incident",
        "Any contract that requires cyber cover"
      ]
    },
    carrierContent: {
      answer:
        "Some risks fall outside general liability. A data breach needs cyber cover. Claims by employees about hiring, firing or conduct need employment practices cover. Claims against company leaders need directors and officers cover. Each is its own policy. We compare carriers that offer them, subject to underwriting.",
      carrierHeading: 'Carriers on our panel that publicly offer this line',
      carrierIntro:
        "Each carrier below names cyber liability cover on its own website. That shows what the carrier offers. It does not mean every carrier will quote every business, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your industry, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a cyber page", items: ["emc", "liberty-mutual", "next", "travelers", "hiscox"] },
        { heading: "Business only and program carriers", items: ["thimble"] },
        { heading: "Carriers that list these lines in their products", items: ["aig", "amtrust", "chubb", "cna", "nationwide", "three"] },
        { heading: "A management liability program", items: ["aegis"] },
        { heading: "For churches and nonprofits", items: ["guideone"] },
      ],
      howWeWork: {
        heading: 'How we handle a quote for this line',
        steps: STEPS("You tell us what data you hold, how many people you employ and how the business is run."),
      },
    },
    faq: [
      {
        q: "What do cyber, EPLI and D&O each cover?",
        s: "Cyber covers costs after a data breach or cyberattack. Employment practices liability covers claims by employees about hiring, firing or conduct. Directors and officers covers claims against company or nonprofit leaders.",
        a: "Each has its own limits and exclusions.",
      },
      {
        q: "Does my general liability policy cover a data breach?",
        s: "No. General liability does not respond to a data breach, so cyber cover is a separate policy.",
        a: "Notification and recovery costs can arrive whether or not the breach was preventable.",
      },
      {
        q: "Do nonprofits need directors and officers cover?",
        s: "Nonprofit boards can face claims too. GuideOne and AIG both name cover for the leaders of nonprofit organizations.",
        a: "Whether you qualify depends on the carrier’s underwriting.",
      },
      {
        q: "Which carriers name each line?",
        s: "Cyber is named by most carriers on this page. D&O and employment practices cover are named by fewer, including AIG, Aegis and GuideOne.",
        a: "The cards below show what each carrier says and link to its page.",
      },
    ],
  },
  {
    slug: "commercial-umbrella",
    hub: 'business-insurance',
    name: "Commercial Umbrella Insurance",
    h1: "Commercial Umbrella Insurance",
    metaTitle: "Commercial Umbrella Insurance in Kansas City | BIG",
    metaDescription:
      "Extra liability cover above your business policies. See who offers it and what carriers expect underneath, with a local Farmers agency.",
    blurb: "Liability limits above your underlying policies, for the claim that outruns them.",
    form: 'business',
    source: 'site:business-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: "What a commercial umbrella covers, in plain words",
    covers: [
      "Liability above the limits of your general liability policy",
      "Liability above the limits of your commercial auto policy",
      "Liability above employers liability, where the carrier allows it",
      "It sits on top of other policies and does not replace them",
    ],
    searchIntent: "commercial umbrella insurance Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "Extra liability limits above your general liability, commercial auto and similar policies."
        },
        {
          "label": "Does not protect",
          "text": "Your own property, employee benefits or claims the underlying policy excludes."
        },
        {
          "label": "Often asked for by",
          "text": "Larger clients and contracts that name high limits."
        },
        {
          "label": "Pairs with",
          "text": "General liability, commercial auto and employers liability."
        },
        {
          "label": "To get a quote",
          "text": "Your current policies and limits, and what you want to protect."
        }
      ],
      "isForYou": {
        "heading": "Do you need a commercial umbrella?",
        "intro": "If one claim could be larger than your limits, an umbrella may help. Check whether any of these apply.",
        "items": [
          "A contract asks for higher limits than your policy has.",
          "A serious injury claim could be larger than your general liability limit.",
          "Your vehicles are on the road much of the day.",
          "You have assets, savings or a building to protect.",
          "You host events or large groups.",
          "You work on many job sites."
        ]
      },
      "scenariosIntro": "These examples are made up. They show how a commercial umbrella may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The large claim at the shop",
          "setup": "A customer is seriously injured and the claim is larger than your general liability limit.",
          "pays": "A commercial umbrella may pay the amount above the underlying limit, up to its own limit.",
          "notPays": "It does not replace the underlying policy, and it does not cover what that policy excludes."
        },
        {
          "title": "The delivery crash",
          "setup": "A company van is in a crash with several people injured. The costs pass the commercial auto limit.",
          "pays": "The umbrella may pay above the auto limit, up to its own limit.",
          "notPays": "It does not pay to repair your own van."
        },
        {
          "title": "The contract that asks for more",
          "setup": "A client contract requires a higher liability limit than you carry.",
          "pays": "An umbrella may let you meet the contract’s limit without raising every underlying limit.",
          "notPays": "The carrier may still require minimum underlying limits first."
        }
      ],
      "coveredHeading": "What a commercial umbrella covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Liability above your general liability limit",
        "Liability above your commercial auto limit",
        "Liability above employers liability, where the carrier allows it",
        "Legal defense, as the policy states",
        "Claims that arise from events the underlying policy covers",
        "Higher limits to meet a contract"
      ],
      "notCovered": [
        {
          "item": "Your own property.",
          "why": "That is property insurance."
        },
        {
          "item": "Anything below the underlying limit.",
          "why": "The underlying policy pays first."
        },
        {
          "item": "Professional mistakes.",
          "why": "In most cases that needs professional liability."
        },
        {
          "item": "Workers’ compensation benefits.",
          "why": "That is a separate policy."
        },
        {
          "item": "Deliberate harm.",
          "why": "Policies exclude it."
        },
        {
          "item": "Claims the underlying policy excludes.",
          "why": "The umbrella generally follows its exclusions."
        }
      ],
      "compare": {
        "heading": "Umbrella or higher limits on each policy?",
        "intro": "There are two ways to get higher limits. Each suits a different situation.",
        "rows": [
          {
            "left": "Raise the limit on one policy",
            "right": "Simple, but only that policy gets the higher limit."
          },
          {
            "left": "Add an umbrella",
            "right": "One extra limit sits above several policies."
          },
          {
            "left": "Carrier rules",
            "right": "Carriers set minimum underlying limits that you must carry first."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing a commercial umbrella",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "Your underlying policies and their limits",
          "Your industry and revenue",
          "The number of vehicles",
          "Claims history",
          "The limit you choose",
          "Where you operate"
        ],
        "limits": "Pick the limit from what your contracts ask for and what you need to protect. We quote a few limits so you can see what each step costs."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Ask for the umbrella quote at the same time as general liability and commercial auto. Carriers want the underlying limits to match their rules, and doing it together avoids a second round."
      },
      "pairs": [
        {
          "label": "General liability",
          "href": "/business-insurance/general-liability",
          "why": "The main policy an umbrella sits above."
        },
        {
          "label": "Commercial auto",
          "href": "/business-insurance/commercial-auto",
          "why": "The other policy it often sits above."
        },
        {
          "label": "Workers’ compensation",
          "href": "/business-insurance/workers-compensation",
          "why": "Includes employers liability, which an umbrella may sit above."
        },
        {
          "label": "Personal umbrella",
          "href": "/personal-insurance/umbrella",
          "why": "For your own home and auto, apart from the business."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "Your current policies, their limits and renewal dates",
        "A list of vehicles",
        "Annual revenue",
        "Contracts that require higher limits",
        "Claims in the last few years",
        "What the business does",
        "What you want to protect"
      ]
    },
    carrierContent: {
      answer:
        "A commercial umbrella adds liability cover above the limits of your business policies, such as general liability and commercial auto. It pays when a claim is larger than those limits. Carriers usually want those underlying policies first. We compare carriers that offer it, subject to underwriting.",
      carrierHeading: 'Carriers on our panel that publicly offer this line',
      carrierIntro:
        "Each carrier below names commercial umbrella cover on its own website. That shows what the carrier offers. It does not mean every carrier will quote every business, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your industry, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a page for this line", items: ["emc", "farmers", "liberty-mutual", "next", "travelers"] },
        { heading: "Carriers that list it in their products", items: ["axa", "cna"] },
        { heading: "Part of a farm and ranch brand", items: ["aegis"] },
        { heading: "Through a partner", items: ["hiscox"] },
        { heading: "For churches and nonprofits", items: ["guideone"] },
      ],
      howWeWork: {
        heading: 'How we handle a quote for this line',
        steps: STEPS("You tell us about your current policies and their limits, and what you want to protect."),
      },
    },
    faq: [
      {
        q: "What do I need underneath a commercial umbrella?",
        s: "Carriers usually require underlying liability policies, such as general liability and commercial auto, with minimum limits. The limits vary by carrier.",
        a: "We check your current limits at quote time and tell you if they need to go up.",
      },
      {
        q: "Is it the same as a personal umbrella?",
        s: "No. A personal umbrella generally does not cover liability that comes from running a business. A commercial umbrella sits above business policies.",
        a: "If you own a business, ask about both.",
      },
      {
        q: "When does it pay?",
        s: "It pays when a covered claim is larger than the limit of an underlying policy, up to the umbrella’s own limit.",
        a: "The policy states what it covers and what it leaves out.",
      },
    ],
  },
  {
    slug: "inland-marine",
    hub: 'business-insurance',
    name: "Inland Marine & Equipment Coverage",
    h1: "Inland Marine & Equipment Coverage",
    metaTitle: "Inland Marine & Equipment Insurance | KC | BIG",
    metaDescription:
      "Cover for movable business property such as tools and equipment in transit or on site. See who offers it, with a local Farmers agency.",
    blurb: "Cover for movable property such as tools and equipment, on site, on the road or in storage.",
    form: 'business',
    source: 'site:business-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: "What inland marine covers, in plain words",
    covers: [
      "Contractors’ tools and equipment",
      "Equipment and goods in transit",
      "Property stored away from your own premises",
      "Specialist equipment, such as cameras or electronics, as the policy lists it",
    ],
    searchIntent: "inland marine insurance Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "Movable business property, such as tools and equipment, on site, on the road or in storage."
        },
        {
          "label": "Does not protect",
          "text": "Buildings, vehicles, wear and tear, or items you did not list where listing is required."
        },
        {
          "label": "Often asked for by",
          "text": "Lenders on financed equipment, and some clients."
        },
        {
          "label": "Pairs with",
          "text": "Commercial property, commercial auto and builders risk."
        },
        {
          "label": "To get a quote",
          "text": "A list of the equipment with values, and where it is used and stored."
        }
      ],
      "isForYou": {
        "heading": "Do you need inland marine cover?",
        "intro": "If your tools and equipment leave your building, a standard property policy may not follow them. Check whether any of these apply.",
        "items": [
          "You carry tools or equipment between job sites.",
          "You own costly equipment that stays outdoors or on site.",
          "You store equipment away from your main location.",
          "A lender financed your equipment.",
          "Your property policy leaves out items that move.",
          "You use cameras, laptops or specialist devices on the road."
        ]
      },
      "moments": {
        "heading": "Where it matters around Kansas City",
        "items": [
          {
            "who": "Contractors",
            "risk": "Tools in a truck and on job sites."
          },
          {
            "who": "Photographers and videographers",
            "risk": "Cameras and lights that travel to every shoot."
          },
          {
            "who": "Landscapers",
            "risk": "Mowers, trailers and power tools."
          },
          {
            "who": "Technicians",
            "risk": "Testing and repair equipment carried to customers."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how inland marine may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The stolen tools",
          "setup": "A contractor’s tools are stolen from a truck overnight.",
          "pays": "Inland marine may pay to replace the tools, less the deductible, if the policy’s theft conditions are met.",
          "notPays": "Some policies require tools to be kept in a locked compartment. The conditions matter."
        },
        {
          "title": "The trailer on the highway",
          "setup": "A trailer carrying equipment is in a crash and the equipment is damaged.",
          "pays": "Equipment cover may pay for equipment damaged in transit.",
          "notPays": "Damage to the truck or the trailer is a vehicle claim for auto cover."
        },
        {
          "title": "The equipment in storage",
          "setup": "Equipment kept at a storage yard is damaged by a storm.",
          "pays": "A policy that covers property away from your premises may pay.",
          "notPays": "Standard property policies often limit cover away from your own location."
        }
      ],
      "coveredHeading": "What inland marine covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "Tools and equipment you own",
        "Equipment in transit",
        "Property stored away from your premises",
        "Rented or borrowed equipment, where the policy includes it",
        "Specialist devices listed on the policy",
        "Theft, fire and other causes the policy names"
      ],
      "notCovered": [
        {
          "item": "Buildings.",
          "why": "That is commercial property."
        },
        {
          "item": "Vehicles and trailers.",
          "why": "Those need auto cover."
        },
        {
          "item": "Normal wear and mechanical breakdown.",
          "why": "Insurance covers sudden loss, not upkeep."
        },
        {
          "item": "Items you did not list.",
          "why": "Where the policy requires listing."
        },
        {
          "item": "Flood and earthquake.",
          "why": "Unless you add them."
        },
        {
          "item": "Anything the policy excludes.",
          "why": "Read the exclusions with us."
        }
      ],
      "compare": {
        "heading": "Inland marine or commercial property?",
        "intro": "The difference is mostly whether the property stays put.",
        "rows": [
          {
            "left": "Property that stays at your location",
            "right": "Commercial property"
          },
          {
            "left": "Property that moves or is used away from your location",
            "right": "Inland marine"
          },
          {
            "left": "A building you own",
            "right": "Commercial property"
          }
        ]
      },
      "choosing": {
        "heading": "Choosing inland marine",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "The type and value of the equipment",
          "Where it is used and stored",
          "How it is secured, especially in vehicles",
          "Theft and claims history",
          "The deductible you choose"
        ],
        "limits": "List the equipment with values from receipts. It is easy to underinsure a few big items, and hard to fix after a loss. Ask whether the policy pays replacement cost or actual cash value."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Photograph serial numbers and keep receipts for the larger items. It speeds up a quote and a claim."
      },
      "pairs": [
        {
          "label": "Commercial property",
          "href": "/business-insurance/commercial-property",
          "why": "For the building and what stays inside it."
        },
        {
          "label": "Commercial auto",
          "href": "/business-insurance/commercial-auto",
          "why": "For the vehicle that carries the equipment."
        },
        {
          "label": "Builders risk",
          "href": "/business-insurance/builders-risk",
          "why": "For a building under construction."
        },
        {
          "label": "General liability",
          "href": "/business-insurance/general-liability",
          "why": "Covers claims by other people."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "A list of equipment with values and serial numbers",
        "Where it is used and where it is stored",
        "How it is secured in vehicles",
        "Any lender that financed it",
        "Past thefts or claims",
        "What the business does",
        "Your current policy, if any"
      ]
    },
    carrierContent: {
      answer:
        "Inland marine insurance covers movable business property, like tools, equipment on the road and goods in storage. A standard property policy may leave these out. Despite the name, it is not about boats. We compare carriers that offer it, subject to underwriting.",
      carrierHeading: 'Carriers on our panel that publicly offer this line',
      carrierIntro:
        "Each carrier below names inland marine cover on its own website. That shows what the carrier offers. It does not mean every carrier will quote every business, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your industry, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with an inland marine page", items: ["emc", "liberty-mutual", "cna"] },
        { heading: "Business only and program carriers", items: ["thimble"] },
        { heading: "Carriers that list it in their products", items: ["aig", "btis"] },
        { heading: "Through a partner", items: ["hiscox"] },
      ],
      howWeWork: {
        heading: 'How we handle a quote for this line',
        steps: STEPS("You tell us what the equipment is, what it is worth and where it is used or stored."),
      },
    },
    faq: [
      {
        q: "What does inland marine cover?",
        s: "It covers movable property, such as tools, equipment and goods in transit, that a standard property policy may leave out. The policy lists what is included.",
        a: "Cover is subject to underwriting.",
      },
      {
        q: "Is it only for contractors?",
        s: "No. Contractors’ tools are common, but it can also cover goods in transit, property stored away from your location and specialist equipment.",
        a: "Tell us what you move or store.",
      },
      {
        q: "Why is it called marine?",
        s: "The name comes from the history of insuring goods in transit. It now applies to many kinds of movable property on land.",
        a: "It is not boat insurance.",
      },
      {
        q: "Do I need to list every tool?",
        s: "It depends on the policy. Some cover tools as a group up to a limit, and others need each higher value item listed.",
        a: "We explain which type each quote is and help you list the items that matter most.",
      },
      {
        q: "Does inland marine cover rented equipment?",
        s: "Some policies do, as an option, and some do not. Ask before you rent costly equipment.",
        a: "Rented equipment you are responsible for may need a rented or leased equipment option on the policy.",
      },
      {
        q: "Does it cover theft from a locked truck?",
        s: "It may, if the policy covers theft and its conditions are met. Some policies require tools to be locked away.",
        a: "We read the theft conditions with you before you buy, so you know what the policy expects.",
      },
    ],
  },
  {
    slug: "builders-risk",
    hub: 'business-insurance',
    name: "Builders Risk Insurance",
    h1: "Builders Risk Insurance",
    metaTitle: "Builders Risk Insurance in Kansas City | BIG",
    metaDescription:
      "Cover for a building while it is being built or renovated. See who offers it and what to ask, with a local Farmers agency.",
    blurb: "Cover for a structure while it is being built or renovated.",
    form: 'business',
    source: 'site:business-insurance + carrier facts (src/config/carrier-facts.js)',
    coversHeading: "What builders risk covers, in plain words",
    covers: [
      "The structure under construction or renovation",
      "Materials and fixtures on site, as the policy states",
      "Damage from a covered loss such as fire, wind or theft, as the policy states",
      "It is meant for the project period, not for a finished building",
    ],
    searchIntent: "builders risk insurance Kansas City",
    guide: {
      "glance": [
        {
          "label": "Protects",
          "text": "A building while it is being built or renovated, plus materials on site."
        },
        {
          "label": "Does not protect",
          "text": "Your tools and equipment, faulty work, or the building after the project ends."
        },
        {
          "label": "Often asked for by",
          "text": "Lenders and project owners."
        },
        {
          "label": "Pairs with",
          "text": "General liability, inland marine and, after the project, commercial property."
        },
        {
          "label": "To get a quote",
          "text": "The project, its value, the schedule and who is building it."
        }
      ],
      "isForYou": {
        "heading": "Do you need builders risk insurance?",
        "intro": "If a structure is going up or being rebuilt, it may not be covered by regular property cover yet. Check whether any of these apply.",
        "items": [
          "You are building a new structure.",
          "You are doing a major renovation.",
          "A lender is financing the project.",
          "You are the owner or the general contractor.",
          "Materials are stored on site.",
          "The contract asks for builders risk."
        ]
      },
      "moments": {
        "heading": "Who buys it around Kansas City",
        "items": [
          {
            "who": "Owners building new",
            "risk": "A home or a commercial building going up on your land."
          },
          {
            "who": "General contractors",
            "risk": "The contract may make you responsible for the structure."
          },
          {
            "who": "Renovators",
            "risk": "A major rebuild of an older building."
          }
        ]
      },
      "scenariosIntro": "These examples are made up. They show how builders risk may respond, and a real claim depends on the wording and the facts.",
      "scenarios": [
        {
          "title": "The framing fire",
          "setup": "A fire damages a home that is half built.",
          "pays": "Builders risk may pay to repair or rebuild the damaged structure and replace materials, as the policy states.",
          "notPays": "The contractor’s tools are a separate matter and need their own cover."
        },
        {
          "title": "The stolen materials",
          "setup": "Lumber and copper pipe are stolen from the site.",
          "pays": "The policy may pay for stolen materials, subject to its conditions and deductible.",
          "notPays": "Policies may require site security and may limit theft claims."
        },
        {
          "title": "The storm before the roof",
          "setup": "A storm hits before the roof is on and soaks the interior.",
          "pays": "The policy may pay for covered storm damage.",
          "notPays": "Flood and earthquake are often excluded unless they are added."
        }
      ],
      "coveredHeading": "What builders risk covers and what it leaves out",
      "coveredIntro": "The policy wording sets the details. These are the usual pieces.",
      "covered": [
        "The structure under construction or renovation",
        "Materials and fixtures on site",
        "Materials in transit or stored elsewhere, where included",
        "Temporary structures, where included",
        "Damage from fire, wind and theft, as the policy lists",
        "Extra costs from a delay, where the policy includes them"
      ],
      "notCovered": [
        {
          "item": "The contractor’s tools and equipment.",
          "why": "Those need inland marine."
        },
        {
          "item": "The cost to redo faulty design or work.",
          "why": "Policies typically exclude it."
        },
        {
          "item": "Flood and earthquake.",
          "why": "Often excluded unless added."
        },
        {
          "item": "Liability claims.",
          "why": "That is general liability."
        },
        {
          "item": "Wear and tear.",
          "why": "Insurance covers sudden loss, not upkeep."
        },
        {
          "item": "The finished, occupied building.",
          "why": "That needs regular property cover."
        }
      ],
      "compare": {
        "heading": "Builders risk or property insurance?",
        "intro": "Builders risk covers the project period. Regular property cover takes over afterwards.",
        "rows": [
          {
            "left": "While the building is being built",
            "right": "Builders risk"
          },
          {
            "left": "After it is finished and in use",
            "right": "Commercial property"
          },
          {
            "left": "Your tools and equipment",
            "right": "Inland marine"
          }
        ]
      },
      "choosing": {
        "heading": "Choosing builders risk",
        "driversHeading": "What carriers look at when they price it",
        "drivers": [
          "The project’s value and type of construction",
          "The location and the schedule",
          "The experience of the builder",
          "Security on the site",
          "The deductible and limits you choose"
        ],
        "limits": "Set the limit to the full cost of the project, including materials and labor, and update it if the budget changes. Tell us if the schedule runs long, because cover runs for a set period."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Settle in the contract who buys it, so the owner and the contractor are not each counting on the other."
      },
      "pairs": [
        {
          "label": "General liability",
          "href": "/business-insurance/general-liability",
          "why": "Covers claims by other people during the project."
        },
        {
          "label": "Inland marine",
          "href": "/business-insurance/inland-marine",
          "why": "Covers the contractor’s tools."
        },
        {
          "label": "Commercial property",
          "href": "/business-insurance/commercial-property",
          "why": "Takes over when the building is finished."
        },
        {
          "label": "Commercial umbrella",
          "href": "/business-insurance/commercial-umbrella",
          "why": "Adds liability limits above the project policies."
        }
      ],
      "checklistIntro": "Having these ready makes the first quote faster. Rough numbers are fine.",
      "checklist": [
        "The project address and a description of the work",
        "The value of the project",
        "Start and finish dates",
        "The type of construction",
        "Who is building it and their experience",
        "The owner and any lender",
        "Security measures on the site"
      ]
    },
    carrierContent: {
      answer:
        "Builders risk insurance covers a building while it is being built or fixed up, plus the materials on site. It usually ends when the work is done and normal property cover takes over. We compare carriers that offer builders risk, subject to underwriting and the project.",
      carrierHeading: 'Carriers on our panel that publicly offer this line',
      carrierIntro:
        "Each carrier below names builders risk cover on its own website. That shows what the carrier offers. It does not mean every carrier will quote every business, or that each one is sold in both states.",
      carrierNote: 'Availability depends on your industry, your state and underwriting.',
      carrierGroups: [
        { heading: "Carriers with a builders risk page", items: ["aig", "blitz"] },
        { heading: "Carriers that list it in their products", items: ["berkshire", "btis", "cna"] },
      ],
      howWeWork: {
        heading: 'How we handle a quote for this line',
        steps: STEPS("You tell us about the project: what is being built, its value, the schedule and who is building it."),
      },
    },
    faq: [
      {
        q: "When does builders risk end?",
        s: "It usually ends when the project is finished, when the building is occupied or sold, or when the policy term runs out, as the policy states.",
        a: "We plan the handover to regular property cover with you.",
      },
      {
        q: "Who buys builders risk, the owner or the contractor?",
        s: "It depends on the contract. Either the owner or the general contractor may buy it.",
        a: "Send us the contract wording and we will tell you what it asks for.",
      },
      {
        q: "What does builders risk cover?",
        s: "The structure under construction or renovation, and materials and fixtures on site, as the policy states. Some carriers write it for both new construction and renovation.",
        a: "Cover is subject to underwriting.",
      },
      {
        q: "Does builders risk cover my tools and equipment?",
        s: "Usually not. Tools and equipment are normally covered by inland marine, and the project policy focuses on the structure and the materials.",
        a: "Tell us what the contractor brings to the site and we will check which policy picks up each item.",
      },
      {
        q: "What happens if the project runs late?",
        s: "Builders risk is written for a set period, so a late project may need an extension. Tell us early if the schedule changes.",
        a: "A carrier may ask about the new finish date and the work still to do. Asking before the policy ends avoids a gap in cover.",
      },
      {
        q: "Do I still need general liability during the project?",
        s: "Yes. Builders risk covers the structure, not claims by other people. General liability covers injury and damage claims.",
        a: "A contractor usually carries general liability, and an owner may carry a policy as well. The contract says who.",
      },
    ],
  },
  {
    slug: 'specialized-industries',
    hub: 'business-insurance',
    name: 'Specialized Industry Programs',
    h1: 'Specialized Industry Programs',
    metaTitle: 'Specialized Industry Insurance Programs | Kansas City | BIG',
    metaDescription:
      'Insurance programs built for specific Kansas City industries: contractors, restaurants, manufacturers, retail, nonprofits and startups.',
    blurb:
      'Programs written for how your industry actually works — contractors, restaurants, manufacturers and more.',
    form: 'business',
    source: 'site:business-insurance',
    covers: [
      'Contractors and trades',
      'Restaurants and food service',
      'Manufacturing and light industrial',
      'Retail and e-commerce',
      'Professional offices',
      'Nonprofits and growing startups',
    ],
    searchIntent: 'contractor insurance Kansas City',
    faq: [
      {
        q: 'Why does industry matter so much to the price?',
        s: "Because the exposure differs enormously.",
        a: "A restaurant carries kitchen fire and liquor exposure; a roofer carries height and completed-operations exposure. A program written for the class prices and covers the risks that actually apply.",
      },
      {
        q: 'Do you write contractors specifically?',
        s: "Yes — general liability, tools and equipment, commercial auto and workers\u2019 compensation are the four policies contractors most often need together, and we can structure them as one program.",
        a: 'General liability, tools and equipment, commercial auto and workers\u2019 compensation are the four policies contractors most often need together, and we can structure them as one program. We also match the cover to the trade, because a roofer and an electrician do not carry the same exposure.',
      },
      {
        q: 'We are a startup. Is it too early for insurance?',
        s: "Almost never.",
        a: "Most startups need general liability before their first client or lease, and starting early means the coverage grows with the business rather than being retrofitted after a problem.",
      },
    ],
  },
  {
    // Industry page for restaurants. `questionnaire` sends the quote buttons to /forms/restaurant
    // (the long questionnaire) instead of the short quote form. Facts here are standard cover
    // types and the subjects the questionnaire asks about. Bret and Pete should read it.
    slug: 'restaurant-insurance',
    hub: 'business-insurance',
    name: 'Restaurant Insurance',
    h1: 'Restaurant Insurance in Kansas City',
    metaTitle: 'Restaurant Insurance in Kansas City & Missouri | BIG',
    metaDescription:
      'Restaurant insurance for Kansas City metro owners: liquor liability, kitchen fire, equipment, workers\u2019 comp and more, compared across carriers.',
    blurb:
      'One program for the kitchen, the bar and the dining room, compared across carriers instead of sold from one shelf.',
    form: 'business',
    questionnaire: 'restaurant',
    source: 'site:business-insurance',
    covers: [
      'General liability for guests and customers',
      'Liquor liability for restaurants and bars that serve beer, wine or spirits',
      'Property cover for the building, kitchen equipment, furniture and inventory',
      'Business income if a fire or breakdown closes you for a time',
      'Equipment breakdown for coolers, freezers and kitchen equipment',
      'Workers\u2019 compensation for kitchen and floor staff',
      'Commercial auto for delivery and catering vehicles, and for staff who use their own cars',
      'Umbrella cover above general liability',
    ],
    searchIntent: 'restaurant insurance Kansas City',
    faq: [
      {
        q: 'What does restaurant insurance usually include?',
        s: 'A package of general liability, property, liquor liability where you serve alcohol, workers\u2019 compensation, and often equipment breakdown and business income cover.',
        a: 'Which pieces you need depends on whether you own or lease the building, whether you serve alcohol, and whether you deliver or cater. The questionnaire asks about each one, so the quote fits your restaurant.',
      },
      {
        q: 'Do I need liquor liability if I only serve beer and wine?',
        s: 'Usually yes. Liquor liability is the cover for claims that come from serving alcohol, and beer and wine count.',
        a: 'General liability policies often exclude it. We ask about happy hours, drink specials, ID checks and bartender training because carriers look at them closely.',
      },
      {
        q: 'Why do you ask about fryers, hoods and fire extinguishers?',
        s: 'Kitchen fire is the biggest property risk for a restaurant, and carriers price it on how the kitchen is protected.',
        a: 'An automatic hood suppression system, regular hood cleaning and yearly extinguisher inspections can all affect which carriers will quote you and at what price.',
      },
      {
        q: 'What do I need to get a restaurant quote?',
        s: 'Your annual sales split between food and alcohol, your payroll, seating and occupancy, and whether you own or lease the building.',
        a: 'You can also attach your current policy, five year loss runs, a payroll report and your profit and loss statement. Roughly is fine, and we confirm the details with you.',
      },
    ],
  },
  {
    // Industry page for contractors. `questionnaire` sends the quote buttons to /forms/contractor.
    slug: 'contractor-insurance',
    hub: 'business-insurance',
    name: 'Contractor Insurance',
    h1: 'Contractor Insurance in Kansas City',
    metaTitle: 'Contractor Insurance in Kansas City & Missouri | BIG',
    metaDescription:
      'Contractor insurance for Kansas City metro trades: general liability, tools and equipment, commercial auto and workers\u2019 comp, compared across carriers.',
    blurb:
      'Cover matched to your trade: general liability, tools and equipment, commercial auto and workers\u2019 compensation, built as one program.',
    form: 'business',
    questionnaire: 'contractor',
    source: 'site:business-insurance',
    covers: [
      'General liability for jobsite injury and property damage',
      'Tools and equipment cover, on the job and in transit',
      'Commercial auto for work trucks and trailers',
      'Workers\u2019 compensation for your crew',
      'Umbrella cover above your liability limits',
      'Certificates of insurance for the contracts you bid',
    ],
    searchIntent: 'contractor insurance Kansas City',
    faq: [
      {
        q: 'Which trades do you cover?',
        s: 'The questionnaire covers 17 kinds of contracting work, including roofing, HVAC, plumbing, electrical, landscaping, concrete and carpentry.',
        a: 'If your work is not listed, choose Other and tell us what you do. We match the cover to the trade, because a roofer and an electrician do not carry the same exposure.',
      },
      {
        q: 'Why do you ask how much of my work is residential, commercial or new construction?',
        s: 'Carriers price contractors on the mix of work, because each kind carries a different risk.',
        a: 'Remodeling, new construction and service work are rated differently, and so are residential and commercial jobs. Giving us the mix means the quote starts closer to the real number.',
      },
      {
        q: 'Are subcontractors covered by my policy?',
        s: 'It depends on whether they carry their own cover.',
        a: 'An uninsured subcontractor can fall back onto your policy at audit time. Tell us how you use subcontractors and we explain what the carrier will ask for.',
      },
      {
        q: 'What do I need to get a contractor quote?',
        s: 'Your annual receipts and payroll, your number of employees, your work mix, your job sizes and the states you work in.',
        a: 'A current policy and your loss runs help, and you can attach them to the questionnaire. Roughly is fine.',
      },
    ],
  },

  // ─────────────────────────── LIFE & HEALTH (3) ───────────────────────────
  {
    slug: 'life',
    hub: 'life-insurance',
    name: 'Life Insurance',
    h1: 'Life Insurance',
    metaTitle: 'Life Insurance in Kansas City & Missouri | BIG',
    metaDescription:
      'Term, whole and final expense life insurance through Farmers. Mortgage protection, key man and juvenile cover. Kansas City metro.',
    blurb: 'Term, whole and final expense cover, sized to what your family would actually need.',
    form: 'personal',
    source: 'site:life-insurance',
    covers: [
      'Term life',
      'Whole life and permanent cover',
      'Mortgage protection',
      'Key man life policies for business owners',
      'Juvenile coverage',
      'Final expense plans',
    ],
    searchIntent: 'life insurance Kansas City',
    faq: [
      {
        q: 'How much life insurance do I need?',
        s: "Enough to replace the income your household depends on, clear the debts that would otherwise fall to someone else, and cover the years your children are still dependent.",
        a: "We work from your actual numbers rather than a rule of thumb.",
      },
      {
        q: 'Term or whole life?',
        s: "Term covers a set period at the lowest cost per dollar of cover, which suits most young families.",
        a: "Whole life is permanent and builds cash value, which suits estate planning and lifelong obligations. The right answer depends on what the money is for.",
      },
      {
        q: 'Do I need a medical exam?',
        s: "Not always.",
        a: "Some products are available without one, particularly for final expense cover. Where an exam is required, we prepare you for it so the underwriting reflects your health accurately.",
      },
    ],
  },
  {
    slug: 'medicare',
    hub: 'life-insurance',
    name: 'Medicare Solutions',
    h1: 'Medicare Solutions',
    metaTitle: 'Medicare Solutions & Supplement Plans | Kansas City | BIG',
    metaDescription:
      'Medicare guidance for Kansas City metro residents. Advantage, Supplement and Part D prescription coverage explained plainly.',
    blurb:
      'Advantage, Supplement and Part D — explained in plain English, before you enrol rather than after.',
    form: 'personal',
    source: 'site:bio + scope (value-added service)',
    covers: [
      'Medicare Advantage plans',
      'Medicare Supplement (Medigap) plans',
      'Part D prescription drug coverage',
      'Annual review of coverage against changing needs',
      'Guidance on enrollment windows',
    ],
    searchIntent: 'medicare insurance Kansas City',
    faq: [
      {
        q: 'When should I start looking at Medicare?',
        s: "Several months before you turn 65, because your initial enrollment window is time-limited and the choices you make then affect your options later.",
        a: "Starting early costs nothing and avoids a rushed decision.",
      },
      {
        q: 'Advantage or Supplement?',
        s: "Advantage plans often have lower monthly premiums but network restrictions and out-of-pocket costs.",
        a: "Supplements cost more monthly and cover more predictably. Which one is better depends on your doctors, prescriptions and tolerance for variable costs.",
      },
      {
        q: 'Does it cost me anything to review my options with you?',
        s: "No.",
        a: "We review what is available in your area, explain the differences, and you decide. There is no pressure and no obligation.",
      },
    ],
  },
  {
    slug: 'estate-planning',
    hub: 'life-insurance',
    name: 'Estate Planning',
    h1: 'Estate Planning',
    metaTitle: 'Estate Planning & Legacy Protection | Kansas City | BIG',
    metaDescription:
      'Estate planning support for Kansas City metro families, making sure the protection you have reaches the people you intend.',
    blurb:
      'Making sure the protection you have in place actually reaches the people you meant it for.',
    form: 'personal',
    source: 'site:bio + scope (value-added service)',
    covers: [
      'Coordinating life insurance with your estate intentions',
      'Beneficiary review and alignment',
      'Legacy and final expense planning',
      'Business succession considerations',
      'Coordination with your attorney and tax adviser',
    ],
    searchIntent: 'estate planning insurance Kansas City',
    faq: [
      {
        q: 'Do you write wills and trusts?',
        s: "No — that is legal work and belongs with your attorney.",
        a: "Our role is the insurance side: making sure the policies and beneficiary designations line up with the plan your attorney has drafted.",
      },
      {
        q: 'Why does beneficiary wording matter so much?',
        s: "Because a policy pays to whoever is named on the form, regardless of what a will says.",
        a: "A stale or blank beneficiary designation is one of the most common and most expensive mistakes we find during a review.",
      },
      {
        q: 'When should an estate plan be reviewed?',
        s: "After any major life event — marriage, divorce, a birth, a death, or a significant change in assets — and periodically even when nothing obvious has changed.",
        a: 'After any major life event such as a marriage, divorce, birth, death, or a significant change in assets, and periodically even when nothing obvious has changed. A plan written years ago often names people and amounts that no longer match your life, which is exactly what a review catches.',
      },
    ],
  },

  // ─────────────────────────── SPECIALTY (7) ───────────────────────────
  {
    slug: "surety-bonds",
    hub: 'specialty',
    name: "Surety Bonds",
    h1: "Surety Bonds",
    metaTitle: "Surety Bonds in Missouri & Kansas | Kansas City | BIG",
    metaDescription:
      "Surety bonds for contractors, notaries and businesses. See bond types, how a bond differs from insurance, and request a quote through our partner Propeller.",
    blurb:
      "A promise to a third party that you will meet an obligation, often needed before you can bid, renew a license or open.",
    form: 'business',
    source: 'partner sites, read December 2026 (see the provider section on the page)',
    covers: [
      "License and permit bonds",
      "Bid bonds",
      "Performance and payment bonds",
      "Notary bonds",
      "Fidelity bonds",
    ],
    searchIntent: "surety bonds Kansas City",
    guide: {
      "answer": "A surety bond is a guarantee to a third party, such as a licensing board or a project owner, that you will meet an obligation. It is not insurance for you. If the surety pays a valid claim, you generally repay it. We refer bond requests to Propeller, an online bond platform.",
      "glance": [
        {
          "label": "Protects",
          "text": "The party that requires the bond, such as a licensing board or a project owner."
        },
        {
          "label": "Does not protect",
          "text": "You. If the surety pays a valid claim, you generally repay it."
        },
        {
          "label": "Often asked for by",
          "text": "Licensing offices, project owners and contracts."
        },
        {
          "label": "Provided by",
          "text": "Propeller, an online bond platform. A surety company issues the bond."
        },
        {
          "label": "To get a quote",
          "text": "The bond name or form, the amount, who requires it and your business details."
        }
      ],
      "isForYou": {
        "heading": "Do you need a surety bond?",
        "intro": "A bond is usually required by someone else. Check whether any of these sound like you.",
        "items": [
          "A license renewal asks for a bond on file.",
          "You are bidding on a job that asks for a bid bond.",
          "A contract requires performance and payment bonds.",
          "You are a notary and your state requires a bond.",
          "You are a contractor and are not sure which bond your city requires.",
          "An agency or a court has asked for a bond."
        ]
      },
      "scenariosIntro": "These examples are made up. They show how a bond may work, and a real bond depends on its form and the facts.",
      "scenarios": [
        {
          "title": "The license bond",
          "setup": "A contractor renews a license, and the licensing authority requires a bond on file.",
          "pays": "The bond may protect eligible people who suffer a covered financial loss when the contractor fails to meet the license rules, as the bond states.",
          "notPays": "It does not protect the contractor. If the surety pays a valid claim, the contractor generally repays the surety."
        },
        {
          "title": "The bid",
          "setup": "A contractor bids on a project that needs a bid bond.",
          "pays": "A bid bond may back the bidder’s commitment to sign the contract and furnish the required bonds if the bid is accepted.",
          "notPays": "It does not make the bidder win the job. The bid request says which forms of bid security it accepts."
        },
        {
          "title": "The unfinished project",
          "setup": "A contractor cannot finish a bonded project.",
          "pays": "A performance bond may give the project owner a financial guarantee of performance, subject to the bond’s terms.",
          "notPays": "It does not erase what the contractor owes. The contractor remains responsible to the surety."
        }
      ],
      "coveredHeading": "Common bond types and what a bond does not do",
      "coveredIntro": "The bond’s form and the requiring party set the details. These are the common types.",
      "covered": [
        "License and permit bonds",
        "Bid bonds",
        "Performance bonds",
        "Payment bonds",
        "Notary bonds",
        "Fidelity bonds, such as ERISA bonds"
      ],
      "notCovered": [
        {
          "item": "Protect you from loss.",
          "why": "A bond protects the party that requires it."
        },
        {
          "item": "Remove your responsibility.",
          "why": "You generally repay the surety if it pays a valid claim."
        },
        {
          "item": "Replace insurance.",
          "why": "General liability and other policies cover different problems."
        },
        {
          "item": "Work as a license.",
          "why": "A bond may be one of several items to file with the authority."
        },
        {
          "item": "Guarantee approval.",
          "why": "The surety reviews your application, and some bonds need extra underwriting."
        },
        {
          "item": "Issue instantly for every bond.",
          "why": "Propeller says eligible bonds can be issued instantly after approval and payment, and others need review."
        }
      ],
      "compare": {
        "heading": "Bond or insurance?",
        "intro": "A bond and an insurance policy can look alike. They work in different ways.",
        "rows": [
          {
            "left": "Insurance",
            "right": "Moves your risk to the insurer. You pay premiums, and the insurer pays covered losses."
          },
          {
            "left": "A surety bond",
            "right": "A promise to a third party. You generally repay the surety if it pays a claim."
          },
          {
            "left": "How underwriting differs",
            "right": "A surety looks closely at your finances and record, because it expects to be repaid."
          }
        ]
      },
      "choosing": {
        "heading": "Getting a surety bond",
        "driversHeading": "What a surety looks at",
        "drivers": [
          "The type and amount of the bond",
          "Your finances and credit",
          "Your experience and record",
          "The project or contract, for contract bonds",
          "Financial statements, for larger bonds"
        ],
        "limits": "The party that requires the bond sets the amount and the form. Get the exact bond name, amount and filing instructions from them first. Propeller says a bond’s price depends on the project, the amount, the bond terms and the surety’s review of your business. Larger contract bonds may need financial statements, so ask early."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Ask the requiring office for the exact bond name, form and amount before you apply. A wrong form can mean a rejected filing and a second bond."
      },
      "pairs": [
        {
          "label": "General liability",
          "href": "/business-insurance/general-liability",
          "why": "Covers claims by other people, which a bond does not."
        },
        {
          "label": "Workers’ compensation",
          "href": "/business-insurance/workers-compensation",
          "why": "Covers employees hurt on the job."
        },
        {
          "label": "Builders risk",
          "href": "/business-insurance/builders-risk",
          "why": "Covers a structure under construction."
        }
      ],
      "checklistIntro": "Having these ready makes the quote faster. Rough numbers are fine.",
      "checklist": [
        "The bond name or form, and who requires it",
        "The bond amount",
        "Your business name, type and owners",
        "Contract or project details, for contract bonds",
        "Financial statements, for larger bonds",
        "The filing deadline",
        "Any past claims on bonds"
      ],
      "provider": {
        "heading": "Who provides this and what we do",
        "teaser": "Propeller runs the platform. A surety issues the bond.",
        "rows": [
          {
            "label": "Who runs it",
            "text": "Propeller is an online surety bond platform. It also works with insurance agents."
          },
          {
            "label": "Who issues the bond",
            "text": "A surety company issues the bond. Propeller says its carriers are A-rated. CNA Surety writes surety and fidelity bonds and sells through appointed agencies, according to its site."
          },
          {
            "label": "What we do",
            "text": "We refer bond requests to Propeller under the Farmers appointment, and we can talk through which bond you need first. You finish the application on Propeller’s site."
          }
        ],
        "sources": [
          {
            "label": "Propeller: purchase a surety bond",
            "url": "https://www.propellerbonds.com/purchase-a-surety-bond"
          },
          {
            "label": "Propeller: contractor license bonds",
            "url": "https://www.propellerbonds.com/contractor-license-bonds"
          },
          {
            "label": "CNA Surety: products",
            "url": "https://www.cnasurety.com/products"
          }
        ]
      },
      "moments": {
        "heading": "Where bonds come up around Kansas City",
        "items": [
          {
            "who": "Contractors",
            "risk": "License bonds for the trade, and bid, performance and payment bonds for larger jobs."
          },
          {
            "who": "Notaries",
            "risk": "A bond is required by many states for a notary commission, according to Propeller."
          },
          {
            "who": "Small businesses",
            "risk": "Licenses and permits that ask for a bond."
          },
          {
            "who": "Subcontractors and suppliers",
            "risk": "Contracts that ask for payment or supply bonds."
          }
        ]
      },
      "coveredLabels": {
        "covered": "Common bond types",
        "notCovered": "What a bond does not do"
      }
    },
    faq: [
      {
        q: "How is a surety bond different from insurance?",
        s: "Insurance moves risk to the insurer. A bond is a guarantee to a third party that you will meet an obligation.",
        a: "If the surety pays a valid claim, you generally repay it. That is why a surety looks closely at your finances.",
      },
      {
        q: "How long does it take to get a bond?",
        s: "Propeller says eligible bonds can be issued instantly after approval and payment. Others need review.",
        a: "Filing with the requiring authority can take more time. Larger contract bonds usually need financial statements, so start early.",
      },
      {
        q: "Do I need to pledge collateral?",
        s: "Sometimes. It depends on the bond, its amount and your finances.",
        a: "The surety tells you what it needs when it reviews your application.",
      },
      {
        q: "Which bond do I need?",
        s: "The party that requires the bond tells you its name, form and amount.",
        a: "Send us the wording and we point you to the right bond type on Propeller’s platform.",
      },
      {
        q: "Does a bond protect me if someone sues me?",
        s: "No. A bond protects the party that requires it, not you.",
        a: "Claims against your business are an insurance matter. See our general liability page.",
      },
    ],
  },
  {
    slug: "travel",
    hub: 'specialty',
    name: "Travel Insurance",
    h1: "Travel Insurance",
    metaTitle: "Travel Insurance | Kansas City Metro | BIG",
    metaDescription:
      "Travel insurance for Kansas City travelers. See what plans may cover, how they differ from health insurance, and compare plans through TravelInsurance.com.",
    blurb:
      "Help with trip costs and emergencies far from home, compared across providers.",
    form: 'personal',
    source: 'partner sites, read December 2026 (see the provider section on the page)',
    covers: [
      "Trip cancellation and interruption",
      "Emergency medical and dental",
      "Emergency evacuation",
      "Baggage loss and delay",
      "Travel delay",
    ],
    searchIntent: "travel insurance Kansas City",
    guide: {
      "answer": "Travel insurance may repay prepaid trip costs if you cancel for a covered reason. It may also pay for emergency medical care, evacuation and lost baggage away from home. Plans differ a lot. We refer you to TravelInsurance.com, which compares plans from several providers. Medicare usually does not cover care outside the U.S.",
      "glance": [
        {
          "label": "Protects",
          "text": "Prepaid trip costs and, depending on the plan, emergency medical care, evacuation, baggage and delays."
        },
        {
          "label": "Does not protect",
          "text": "Reasons the plan does not list. Some plans sell a cancel for any reason option."
        },
        {
          "label": "Provided by",
          "text": "The providers whose plans you compare on TravelInsurance.com. Each sets its own terms."
        },
        {
          "label": "Pairs with",
          "text": "Your health plan and your credit card benefits, which respond differently."
        },
        {
          "label": "To get a quote",
          "text": "Trip dates and cost, destinations, travelers’ ages and the date of your first payment."
        }
      ],
      "isForYou": {
        "heading": "Is travel insurance right for you?",
        "intro": "It depends on what the trip costs and where it goes. Check whether any of these sound like you.",
        "items": [
          "You have paid a large amount you could not get back.",
          "You are going somewhere your health plan may not follow you.",
          "You are on Medicare, which usually does not cover care outside the U.S.",
          "You are taking a cruise or an international trip.",
          "The trip would be hard to rebook.",
          "You are traveling with a group or a family."
        ]
      },
      "scenariosIntro": "These examples are made up. They show how a travel plan may respond, and a real claim depends on the plan’s terms and the facts.",
      "scenarios": [
        {
          "title": "The sick traveler",
          "setup": "A traveler gets sick a week before a prepaid trip and cannot go.",
          "pays": "A plan with trip cancellation cover may repay non refundable prepaid costs, if the reason is covered, as the plan states.",
          "notPays": "Reasons the plan does not list are not covered, and some pre-existing conditions are excluded unless the plan waives them."
        },
        {
          "title": "The emergency abroad",
          "setup": "A traveler needs hospital care in another country.",
          "pays": "A plan with emergency medical cover may pay covered costs, up to its limits, and may help arrange evacuation.",
          "notPays": "A health plan or Medicare may not follow you abroad, and the travel plan pays only up to its limits."
        },
        {
          "title": "The late bag",
          "setup": "Checked luggage arrives two days late.",
          "pays": "Baggage delay cover, where the plan has it, may pay for essentials you buy while you wait.",
          "notPays": "Many plans set a waiting time and a daily limit, and exclude some items."
        }
      ],
      "coveredHeading": "What travel insurance covers and what it leaves out",
      "coveredIntro": "The plan’s terms set the details. These are the usual pieces.",
      "covered": [
        "Trip cancellation for listed reasons, as the plan states",
        "Trip interruption, as the plan states",
        "Emergency medical and dental care",
        "Emergency evacuation",
        "Baggage loss and delay",
        "Travel delay"
      ],
      "notCovered": [
        {
          "item": "Reasons the plan does not list.",
          "why": "Cover applies to the reasons written in the plan."
        },
        {
          "item": "Some pre-existing conditions.",
          "why": "Plans may exclude them unless a waiver applies."
        },
        {
          "item": "Planned or routine care.",
          "why": "Travel plans are for emergencies."
        },
        {
          "item": "Some risky activities.",
          "why": "Plans may exclude them, so check the list."
        },
        {
          "item": "Events you knew about before you bought.",
          "why": "They are generally not covered."
        },
        {
          "item": "Everything a credit card covers.",
          "why": "Read each source’s limits and conditions."
        }
      ],
      "compare": {
        "heading": "Where else you may have cover",
        "intro": "Several things might respond when a trip goes wrong. They cover different parts of the problem.",
        "rows": [
          {
            "left": "Your health plan",
            "right": "May limit or exclude care outside the U.S. Check before you go."
          },
          {
            "left": "Medicare",
            "right": "Usually does not cover health care outside the U.S., with some exceptions, according to Medicare.gov."
          },
          {
            "left": "Credit card benefits",
            "right": "Some cards include trip protection. Read the limits and conditions."
          },
          {
            "left": "A travel insurance plan",
            "right": "Built for trip costs and emergencies away from home."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing travel insurance",
        "driversHeading": "What affects the price",
        "drivers": [
          "The cost of the trip",
          "Travelers’ ages",
          "The destination and the trip length",
          "The cancellation and medical limits",
          "Options such as cancel for any reason"
        ],
        "limits": "Compare the cancellation limit, the medical limit, the evacuation limit and the exclusions side by side, not just the price. Make sure the trip cost you insure matches what you have paid or will pay."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Buy when you make your first trip payment. Some benefits depend on buying within a set number of days of that payment, so check the plan’s window."
      },
      "pairs": [
        {
          "label": "Medicare",
          "href": "/life-insurance/medicare",
          "why": "If you are on Medicare, ask what it covers abroad."
        },
        {
          "label": "Valuables cover",
          "href": "/personal-insurance/valuable-articles",
          "why": "For jewelry and other items you travel with."
        },
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "Covers belongings at home, not on the trip."
        }
      ],
      "checklistIntro": "Having these ready makes the quote faster. Rough numbers are fine.",
      "checklist": [
        "Trip dates and destinations",
        "The total prepaid cost",
        "Each traveler’s age",
        "The date of your first trip payment",
        "Activities you plan, such as diving or skiing",
        "Your existing health cover",
        "The credit card you used to pay"
      ],
      "provider": {
        "heading": "Who provides this and what we do",
        "teaser": "TravelInsurance.com compares plans. Providers set the terms.",
        "rows": [
          {
            "label": "Who runs it",
            "text": "TravelInsurance.com is a comparison site that shows travel insurance plans from several providers. Each provider sets its own plan terms."
          },
          {
            "label": "What we do",
            "text": "We refer you to TravelInsurance.com to compare and buy. Completing their application does not make Ballentine Insurance Group your agent of record."
          },
          {
            "label": "Medicare abroad",
            "text": "Medicare.gov says Medicare usually does not cover health care while you travel outside the U.S., with some exceptions, and suggests travel insurance for more cover."
          }
        ],
        "sources": [
          {
            "label": "TravelInsurance.com",
            "url": "https://www.travelinsurance.com/"
          },
          {
            "label": "Medicare.gov: travel outside the U.S.",
            "url": "https://www.medicare.gov/coverage/travel-outside-the-u.s.?lang=en"
          }
        ]
      }
    },
    faq: [
      {
        q: "Is travel insurance worth it?",
        s: "It can be, if the trip has a large prepaid cost or goes somewhere your health plan may not follow you.",
        a: "Compare what you could lose with what the plan costs, and read its exclusions. For a short, cheap trip, it may not be worth it.",
      },
      {
        q: "Does my health insurance cover me abroad?",
        s: "Often only partly. Check your plan before you go.",
        a: "Medicare.gov says Medicare usually does not cover health care outside the U.S., with some exceptions. Travel medical cover can fill that gap.",
      },
      {
        q: "When should I buy it?",
        s: "When you make your first trip payment.",
        a: "Some benefits depend on buying within a set number of days of that payment. The plan states its window.",
      },
      {
        q: "What is cancel for any reason cover?",
        s: "It is an optional upgrade on some plans that lets you cancel for reasons the plan does not otherwise list.",
        a: "It usually repays only part of the trip cost and has its own time limits. Read the terms.",
      },
      {
        q: "Do I buy through Bret or TravelInsurance.com?",
        s: "You compare and buy on TravelInsurance.com. Completing their application does not make us your agent of record.",
        a: "If you want to talk it through first, call us.",
      },
    ],
  },
  {
    slug: "pet",
    hub: 'specialty',
    name: "Pet Insurance",
    h1: "Pet Insurance",
    metaTitle: "Pet Insurance | Kansas City Metro | BIG",
    metaDescription:
      "Pet insurance for dogs and cats through our partner Pets Best. See what plans may cover, what they leave out, and how waiting periods work.",
    blurb:
      "Help with vet bills for covered accidents and illnesses, through our partner Pets Best.",
    form: 'personal',
    source: 'partner sites, read December 2026 (see the provider section on the page)',
    covers: [
      "Accidents and injuries",
      "Illnesses, on accident and illness plans",
      "Diagnostics, surgery and hospital stays",
      "Optional wellness and routine care",
      "Medications for covered treatments",
    ],
    searchIntent: "pet insurance Kansas City",
    guide: {
      "answer": "Pet insurance helps pay vet bills for covered accidents and illnesses, usually as a reimbursement after you pay. Pets Best, the provider we refer you to, offers plans for dogs and cats. Farmers says plans can reimburse up to 90% of eligible bills. Pre-existing conditions are not covered, and waiting periods apply.",
      "glance": [
        {
          "label": "Protects",
          "text": "Your budget when a dog or cat has a covered accident or illness, as a reimbursement after you pay."
        },
        {
          "label": "Does not protect",
          "text": "Pre-existing conditions, and routine care unless you add the wellness option."
        },
        {
          "label": "Provided by",
          "text": "Pets Best runs the plans. An insurer named on your policy underwrites them."
        },
        {
          "label": "Pairs with",
          "text": "Home or renters insurance, and an umbrella policy."
        },
        {
          "label": "To get a quote",
          "text": "Your pet’s species, age, breed and health history, and your address."
        }
      ],
      "isForYou": {
        "heading": "Is pet insurance right for you?",
        "intro": "If a surprise vet bill would be hard to pay, look closer. Check whether any of these sound like you.",
        "items": [
          "You have a dog or a cat.",
          "You are adopting a puppy or a kitten.",
          "Your pet is young and healthy right now.",
          "A surprise vet bill would strain your savings.",
          "Your pet’s breed may be prone to health problems.",
          "You want help with routine care too, as an option."
        ]
      },
      "scenariosIntro": "These examples are made up. They show how pet insurance may respond, and a real claim depends on the plan, the pet and the facts.",
      "scenarios": [
        {
          "title": "The swallowed sock",
          "setup": "A dog swallows a sock and needs emergency surgery.",
          "pays": "An accident and illness plan may reimburse part of the eligible bill after your deductible, up to the plan’s annual limit.",
          "notPays": "It will not pay during a waiting period, and it will not pay for a condition the pet had before the plan began."
        },
        {
          "title": "The ear infections",
          "setup": "A cat has repeated ear infections that started before you enrolled.",
          "pays": "Conditions that first appear after the plan starts and any waiting period ends may be covered, as the plan states.",
          "notPays": "A condition the pet already had is typically not covered. Farmers lists pre-existing chronic conditions as not covered."
        },
        {
          "title": "The yearly checkup",
          "setup": "You book the annual checkup and the vaccines.",
          "pays": "An optional wellness plan may help with routine care, up to its own limits.",
          "notPays": "Accident and illness plans do not cover routine care, and an accident-only plan covers only accidents."
        }
      ],
      "coveredHeading": "What pet insurance covers and what it leaves out",
      "coveredIntro": "The policy sets the details. These are the usual pieces, as Farmers describes its Pets Best plans.",
      "covered": [
        "Emergency treatment for accidents",
        "Illness care, on accident and illness plans",
        "Hospital stays and surgery for covered conditions",
        "Medications for covered treatments",
        "Blood work and tests to diagnose a covered illness",
        "Routine care, if you add the wellness option"
      ],
      "notCovered": [
        {
          "item": "Pre-existing conditions.",
          "why": "Plans generally exclude them, so enroll while your pet is healthy."
        },
        {
          "item": "Routine care.",
          "why": "It needs the optional wellness add on."
        },
        {
          "item": "Illness, on the accident-only plan.",
          "why": "That plan covers accidents only."
        },
        {
          "item": "Costs during a waiting period.",
          "why": "Cover for a condition starts after the wait ends."
        },
        {
          "item": "Costs above your limit.",
          "why": "Plans reimburse a share, up to an annual limit you choose."
        },
        {
          "item": "Anything the policy excludes.",
          "why": "Read the sample policy before you enroll."
        }
      ],
      "compare": {
        "heading": "Which kind of plan?",
        "intro": "Pets Best offers more than one type of plan, according to Farmers. They suit different budgets.",
        "rows": [
          {
            "left": "Accident and illness",
            "right": "Covers eligible accidents and illnesses. You choose the reimbursement level, the deductible and the annual limit."
          },
          {
            "left": "Accident only",
            "right": "A budget plan for accidents. It does not cover illness."
          },
          {
            "left": "Wellness routine care",
            "right": "An optional add on for checkups, vaccines and preventives, with its own limits."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing pet insurance",
        "driversHeading": "What affects the price",
        "drivers": [
          "Your pet’s age, species and breed",
          "Your address",
          "The reimbursement level you choose",
          "The deductible you choose",
          "The annual limit you choose",
          "Whether you add routine care"
        ],
        "limits": "A higher reimbursement level and a lower deductible generally raise the price. Choose the mix by asking what bill you could pay from savings. Read the sample policy for waiting periods and exclusions before you enroll."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Enroll while your pet is young and healthy. A condition that shows up before a plan starts is typically left out, so waiting can leave a gap."
      },
      "pairs": [
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "Personal liability may respond if a pet hurts someone, subject to the policy."
        },
        {
          "label": "Renters insurance",
          "href": "/personal-insurance/renters",
          "why": "The same idea, for people who rent."
        },
        {
          "label": "Umbrella insurance",
          "href": "/personal-insurance/umbrella",
          "why": "Adds liability limits above home and auto."
        }
      ],
      "checklistIntro": "Having these ready makes the quote faster. Rough numbers are fine.",
      "checklist": [
        "Your pet’s name, species and breed",
        "Your pet’s birth date",
        "Vet records and vaccination history",
        "Any known health conditions",
        "Your address",
        "Whether you want the wellness option",
        "The reimbursement and deductible you prefer"
      ],
      "provider": {
        "heading": "Who provides this and what we do",
        "teaser": "Pets Best runs the plans. An insurer underwrites them.",
        "rows": [
          {
            "label": "Who runs it",
            "text": "Pets Best Insurance Services, LLC offers and administers the plans. Farmers says it has offered pet insurance through Pets Best since 2014."
          },
          {
            "label": "Who underwrites",
            "text": "Farmers names American Pet Insurance Company and Independence American Insurance Company among the underwriters. Your declarations page shows yours. Each insurer is solely responsible for its own products."
          },
          {
            "label": "What we do",
            "text": "We refer you to the Pets Best enrollment page through the link on this page. Completing their application does not make Ballentine Insurance Group your agent of record. Call us first if you want us involved."
          }
        ],
        "sources": [
          {
            "label": "Farmers: pet insurance through Pets Best",
            "url": "https://www.farmers.com/pet-insurance/"
          }
        ]
      }
    },
    faq: [
      {
        q: "Is pet insurance worth the monthly cost?",
        s: "It depends on how a surprise vet bill would affect you. A plan pays part of eligible bills, so you still pay a share.",
        a: "Look at the deductible, the reimbursement level and the annual limit, and compare them with what you could pay from savings.",
      },
      {
        q: "Does it cover pre-existing conditions?",
        s: "Generally no. Farmers’ page lists pre-existing chronic conditions as not covered.",
        a: "Conditions that first appear after the plan starts and any waiting period ends may be covered. Read the policy for its exact definition.",
      },
      {
        q: "Does it cover routine care?",
        s: "Not in the core plans. Routine care is an optional add on.",
        a: "Farmers says the wellness option has two tiers for checkups, vaccines and flea and tick preventives, each with its own limits.",
      },
      {
        q: "Is there a waiting period?",
        s: "Yes. Farmers says waiting periods may apply, as short as one to three days for accidents and 14 to 30 days for illness.",
        a: "The exact days depend on the plan. Cover for a condition does not start until its waiting period ends.",
      },
      {
        q: "Who is the insurer?",
        s: "Pets Best runs the plans. An insurer named on your policy underwrites them.",
        a: "Farmers’ page names American Pet Insurance Company and Independence American Insurance Company, among others. Your declarations page shows yours.",
      },
      {
        q: "Do I enroll with Bret or with Pets Best?",
        s: "You finish the application on the Pets Best site. Completing it does not make us your agent of record.",
        a: "If you want us involved, call us first and we will talk it through.",
      },
    ],
  },
  {
    slug: "device-protection",
    hub: 'specialty',
    name: "Device Protection",
    h1: "Device Protection",
    metaTitle: "Device Protection Insurance | Kansas City | BIG",
    metaDescription:
      "Device protection for phones, tablets and eligible home devices through Farmers Device Protection, run by Likewize. See what it covers and what it leaves out.",
    blurb:
      "Phones, tablets and eligible home devices: accidental damage and breakdown cover, run by Likewize.",
    form: 'personal',
    source: 'partner sites, read December 2026 (see the provider section on the page)',
    covers: [
      "Accidental damage from handling",
      "Mechanical and electrical failure",
      "Screen breakage",
      "Loss and theft, on some plans",
      "Repair or replacement",
    ],
    searchIntent: "device protection insurance",
    guide: {
      "answer": "Device protection helps pay to repair or replace a phone, tablet or other eligible device when it breaks. Some plans also cover loss or theft. Farmers Device Protection is run by Likewize, and its plans differ in what they cover. Household appliances are not included. The provider sets the terms.",
      "glance": [
        {
          "label": "Protects",
          "text": "Eligible phones and home devices from accidental damage and breakdown. Some plans add loss and theft."
        },
        {
          "label": "Does not protect",
          "text": "Household appliances such as refrigerators, or obsolete devices, according to Farmers."
        },
        {
          "label": "Provided by",
          "text": "Likewize runs the program. Farmers says the loss and theft policy is underwritten by Universal Underwriters Insurance Company."
        },
        {
          "label": "Pairs with",
          "text": "Home or renters insurance, which respond to other kinds of loss."
        },
        {
          "label": "To get a quote",
          "text": "The devices you want covered, and their make, model and age."
        }
      ],
      "isForYou": {
        "heading": "Is device protection right for you?",
        "intro": "If a broken screen would hurt your budget, look closer. Check whether any of these sound like you.",
        "items": [
          "You carry a phone that costs a lot to replace.",
          "Your family has tablets and laptops that get dropped.",
          "A device warranty ended or is about to end.",
          "You want one plan for several phones in the household.",
          "You use your phone for work and cannot be without it.",
          "You travel with phones, tablets or a laptop."
        ]
      },
      "scenariosIntro": "These examples are made up. They show how device protection may respond, and a real claim depends on the plan’s terms and the facts.",
      "scenarios": [
        {
          "title": "The cracked screen",
          "setup": "A phone slips out of a pocket and the screen cracks.",
          "pays": "A plan that covers accidental damage may repair the phone, subject to the plan’s terms and any fee.",
          "notPays": "A plan will not pay if the device is not eligible or the damage is not a covered type. Check the plan’s list."
        },
        {
          "title": "The warranty that ended",
          "setup": "A laptop stops working a few months after its manufacturer warranty ends. It was never dropped. It just stopped.",
          "pays": "A plan that includes mechanical and electrical failure may help with a repair or a replacement.",
          "notPays": "Plans may exclude devices that are too old, and damage from wear. Check eligibility first."
        },
        {
          "title": "The tablet left behind",
          "setup": "A tablet is left in a seat pocket on a flight and is never found.",
          "pays": "Loss and theft cover, where the plan includes it for that device, may help.",
          "notPays": "Not every plan covers loss and theft for every device. Farmers describes differences between its plans."
        }
      ],
      "coveredHeading": "What device protection covers and what it leaves out",
      "coveredIntro": "The plan’s terms set the details. These are the usual pieces, according to Farmers.",
      "covered": [
        "Accidental damage from handling, on eligible devices",
        "Mechanical and electrical failure, as the plan states",
        "Screen breakage, as the plan states",
        "Loss and theft, on some plans and some devices",
        "Repair or replacement, as the plan states",
        "Several phones in a household, up to the plan’s limit"
      ],
      "notCovered": [
        {
          "item": "Household appliances.",
          "why": "Farmers lists refrigerators, microwaves, washers and dryers as not covered."
        },
        {
          "item": "Obsolete devices.",
          "why": "Farmers gives older computer operating systems as an example."
        },
        {
          "item": "Loss or theft on every device.",
          "why": "It depends on the plan and the device."
        },
        {
          "item": "Devices not on the eligible list.",
          "why": "Check the list before you buy."
        },
        {
          "item": "Deliberate damage.",
          "why": "Plans commonly exclude it."
        },
        {
          "item": "A loss your home policy already covers.",
          "why": "Home policies often leave out drops, breakdown and lost devices, so the two work differently."
        }
      ],
      "compare": {
        "heading": "Device protection, home policy or phone plan?",
        "intro": "Three places might respond when a device is damaged. They cover different things.",
        "rows": [
          {
            "left": "A home or renters policy",
            "right": "May cover a device damaged in an event the policy covers, such as a fire."
          },
          {
            "left": "Device protection",
            "right": "Built for drops, breakdown and, on some plans, loss and theft."
          },
          {
            "left": "A mobile carrier plan",
            "right": "Tied to that carrier. Compare what each plan pays and what you pay per claim."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing device protection",
        "driversHeading": "What affects the price and the value",
        "drivers": [
          "The number and type of devices",
          "Whether you want loss and theft cover",
          "The plan’s price and any fee per claim",
          "The age and condition of each device",
          "Any waiting period, where the plan has one"
        ],
        "limits": "Read the plan’s list of eligible devices and its limits before you buy. Ask what you pay per claim and how replacement works. Then compare the yearly cost with the price of the devices you want to protect."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Check the eligible device list first. Appliances and older computers are not covered, so a plan only helps if your devices are on its list."
      },
      "pairs": [
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "Covers the home and belongings in events the policy lists."
        },
        {
          "label": "Renters insurance",
          "href": "/personal-insurance/renters",
          "why": "Covers belongings for people who rent."
        },
        {
          "label": "Valuables cover",
          "href": "/personal-insurance/valuable-articles",
          "why": "For jewelry and collections worth more than a policy pays."
        }
      ],
      "checklistIntro": "Having these ready makes the quote faster. Rough numbers are fine.",
      "checklist": [
        "The devices you want covered",
        "Make, model and age of each device",
        "Whether they are phones or home devices",
        "Whether you want loss and theft cover",
        "Who uses the devices",
        "Any warranty or plan you already have"
      ],
      "provider": {
        "heading": "Who provides this and what we do",
        "teaser": "Likewize runs it. Farmers describes the setup.",
        "rows": [
          {
            "label": "Who runs it",
            "text": "Likewize Device Protection, LLC administers the program, and Likewize Agency, LLC is the licensed agent, according to Farmers."
          },
          {
            "label": "Who underwrites",
            "text": "Farmers says the loss and theft policy is underwritten by Universal Underwriters Insurance Company, which is not affiliated with Farmers Insurance Group. It describes repair and replacement as service contracts."
          },
          {
            "label": "What we do",
            "text": "We point you to the program through the link on this page, and we can talk it through by phone. You finish the application on Likewize’s site."
          }
        ],
        "sources": [
          {
            "label": "Farmers: Device Protection",
            "url": "https://www.farmers.com/electronic-device-insurance/"
          }
        ]
      }
    },
    faq: [
      {
        q: "How is this different from my phone carrier's plan?",
        s: "A carrier plan is tied to that carrier. A standalone plan is its own product, so compare what each pays and what you pay per claim.",
        a: "Plans vary in what they pay out. Ask for the written terms of each before you decide.",
      },
      {
        q: "Does it cover a lost phone?",
        s: "Some plans do. Farmers lists loss and theft cover for phones, and it differs by plan and device.",
        a: "We point you to the plan’s own terms, because the definitions of loss and theft matter.",
      },
      {
        q: "Does it cover my refrigerator or washer?",
        s: "No. Farmers says household appliances are not covered by Device Protection.",
        a: "Your home policy may cover appliances damaged in an event it covers. See our home insurance page.",
      },
      {
        q: "Is there a fee when I make a claim?",
        s: "Often. Plans commonly charge a fee or deductible per claim, and the amount depends on the plan.",
        a: "Ask Likewize for the figure for your devices before you buy, and compare it with the repair cost.",
      },
      {
        q: "Are the prices on this page current?",
        s: "The prices shown on this page are as listed by Likewize and may change.",
        a: "Confirm the current price and the plan terms on Likewize’s site before you buy.",
      },
    ],
  },
  {
    slug: "sola-wind-hail",
    hub: 'specialty',
    name: "Sola Wind & Hail Coverage",
    h1: "Sola Wind & Hail Coverage",
    metaTitle: "Wind & Hail Insurance Coverage | Kansas City | BIG",
    metaDescription:
      "Sola is a standalone wind and hail policy that pays cash after a qualifying storm. See how it works for deductibles and older roofs, and get a quote.",
    blurb:
      "A standalone policy that Sola says pays cash after a qualifying storm, to help with wind and hail deductibles.",
    form: 'personal',
    source: 'partner sites, read December 2026 (see the provider section on the page)',
    covers: [
      "Cash payout after a qualifying wind, hail or tornado event",
      "Help with a wind and hail deductible",
      "Help with roof depreciation on an older roof",
      "A limit you choose",
      "Claims without a homeowners claim",
    ],
    searchIntent: "wind and hail insurance coverage",
    guide: {
      "answer": "Sola is a standalone wind and hail policy. Sola says it pays you cash when a qualifying storm damages your home, up to the limit you choose, even if you do not file with your home insurer. It can help with a high deductible or an older roof. Availability varies by state.",
      "glance": [
        {
          "label": "Protects",
          "text": "Your wallet after a qualifying wind, hail or tornado event, with a cash payout up to the limit you choose, according to Sola."
        },
        {
          "label": "Does not protect",
          "text": "It is not a homeowners policy. It pays a cash amount, and your home policy still insures the home."
        },
        {
          "label": "Provided by",
          "text": "Sola Insurance sets the terms and the price."
        },
        {
          "label": "Pairs with",
          "text": "Home insurance that has a wind and hail deductible."
        },
        {
          "label": "To get a quote",
          "text": "Your address, the limit you want, your current deductible and the roof details."
        }
      ],
      "isForYou": {
        "heading": "Is Sola right for you?",
        "intro": "It is aimed at the gaps a home policy can leave after a storm. Check whether any of these sound like you.",
        "items": [
          "Your wind and hail deductible is a percentage of your home’s value.",
          "Your roof is older, and your policy pays what the roof is worth today.",
          "You want the option to file with Sola without filing a homeowners claim, according to Sola.",
          "A large deductible would be hard to pay after a storm.",
          "You live through hail season every year.",
          "Your insurer or lender has changed its roof terms."
        ]
      },
      "scenariosIntro": "These examples are made up. They show how Sola may work, and a real claim depends on the policy, the storm and the facts.",
      "scenarios": [
        {
          "title": "The percentage deductible",
          "setup": "Hail damages your roof. Your home policy has a percentage wind and hail deductible, so you owe a large share of the repair first.",
          "pays": "Sola says it may pay a cash amount, up to the limit you chose, that you can put toward that deductible if the storm qualifies.",
          "notPays": "It pays only up to your chosen limit and only for a qualifying event. You choose the limit before the storm."
        },
        {
          "title": "The older roof",
          "setup": "Your roof is more than ten years old, and your home policy pays only what the roof is worth today, not the cost of a new one.",
          "pays": "Sola says a policy may be sized to help with that depreciation gap, as well as the deductible.",
          "notPays": "It does not change what your home policy pays, and it does not pay more than the limit you bought."
        },
        {
          "title": "The small storm",
          "setup": "A small storm causes damage, and you would rather not file with your home insurer.",
          "pays": "Sola says you may file a claim with it without filing a homeowners claim, if the storm qualifies.",
          "notPays": "The storm has to meet Sola’s test, which uses National Weather Service data. Not every storm qualifies."
        }
      ],
      "coveredHeading": "What Sola pays toward and what it does not do",
      "coveredIntro": "The policy’s terms set the details. These are the points Sola describes on its own site.",
      "covered": [
        "A cash payout after a qualifying wind, hail or tornado event",
        "Money you can use toward a wind and hail deductible",
        "Money you can use toward the roof depreciation gap",
        "A limit you choose, from $2,000 to $25,000 per structure, according to Sola",
        "A claim without a homeowners claim, according to Sola",
        "A payout by direct deposit, according to Sola"
      ],
      "notCovered": [
        {
          "item": "Replace your homeowners policy.",
          "why": "Sola is a separate policy that pays cash."
        },
        {
          "item": "Pay for every storm.",
          "why": "A storm has to meet Sola’s test for a qualifying event."
        },
        {
          "item": "Pay more than your limit.",
          "why": "You choose the limit before a storm."
        },
        {
          "item": "Start after a storm.",
          "why": "Sola says the policy has to be in place before the storm hits."
        },
        {
          "item": "Cover other causes of loss.",
          "why": "Fire, theft and similar losses need other policies."
        },
        {
          "item": "Apply in every state.",
          "why": "Sola says availability varies by state and cover is subject to underwriting."
        }
      ],
      "compare": {
        "heading": "Sola or a deductible buyback?",
        "intro": "Two products aim at the same problem, a large wind and hail deductible. Sola describes the difference this way.",
        "rows": [
          {
            "left": "A buyback",
            "right": "An endorsement on your home policy that lowers the wind and hail deductible. Sola says it is tied to your home policy and its renewal."
          },
          {
            "left": "Sola",
            "right": "A separate policy with its own terms and dates, according to Sola."
          },
          {
            "left": "Which fits",
            "right": "A buyback may be enough for a small deductible. Sola says it is aimed at larger deductibles and older roofs."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing a Sola limit",
        "driversHeading": "What affects the cost",
        "drivers": [
          "The limit you choose",
          "Where the home is",
          "The roof and the structure",
          "Your current wind and hail deductible",
          "Sola’s underwriting rules"
        ],
        "limits": "Sola says many members choose a limit that matches their home policy’s wind and hail deductible. Work out your deductible in dollars first, because a percentage deductible is a share of the insured value. Then decide whether to add the roof depreciation gap."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Do the arithmetic on your deductible before you shop. A 2% deductible on a home insured for $300,000 is $6,000. Know your number, then decide whether a limit of that size is worth it."
      },
      "pairs": [
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "The policy Sola sits alongside."
        },
        {
          "label": "Wind and hail deductibles",
          "href": "/blog/wind-hail-deductible-kansas-city",
          "why": "A worked example of how a percentage deductible adds up."
        },
        {
          "label": "Premium Lock",
          "href": "/specialty/premium-lock",
          "why": "Another partner product, aimed at renewal increases."
        }
      ],
      "checklistIntro": "Having these ready makes the quote faster. Rough numbers are fine.",
      "checklist": [
        "Your property address",
        "Your roof’s age and material, if you know them",
        "Your home policy’s wind and hail deductible",
        "Your home policy’s renewal date",
        "The limit you want",
        "Any past wind or hail claims",
        "Your mortgage lender, if you have one"
      ],
      "provider": {
        "heading": "Who provides this and what we do",
        "teaser": "Sola Insurance sets the terms. We describe what it says.",
        "rows": [
          {
            "label": "Who runs it",
            "text": "Sola Insurance, a company of Sola Technologies Inc., offers the policy."
          },
          {
            "label": "What Sola says",
            "text": "Sola describes a standalone policy that pays cash after a qualifying event. It says coverage is subject to underwriting approval and that availability varies by state."
          },
          {
            "label": "What we do",
            "text": "We refer you to Sola’s quote page through the link on this page, and we can talk it through by phone. You finish the application on Sola’s site."
          }
        ],
        "sources": [
          {
            "label": "Sola Insurance",
            "url": "https://solainsurance.com/"
          },
          {
            "label": "Sola: standalone coverage",
            "url": "https://solainsurance.com/coverage/standalone-vs-buyback"
          },
          {
            "label": "Sola: percentage deductibles",
            "url": "https://solainsurance.com/coverage/percentage-deductibles"
          },
          {
            "label": "Sola: roof depreciation",
            "url": "https://solainsurance.com/coverage/acv-vs-rcv"
          }
        ]
      },
      "coveredLabels": {
        "covered": "What it pays toward",
        "notCovered": "What it does not do"
      }
    },
    faq: [
      {
        q: "Why consider separate wind and hail cover?",
        s: "Many home policies use a percentage wind and hail deductible, which can be a large dollar amount after a storm.",
        a: "Sola says its policy pays cash toward that deductible, and toward roof depreciation, when a qualifying storm hits.",
      },
      {
        q: "Do I need to file a homeowners claim?",
        s: "Sola says no. You can file a claim with Sola without filing with your home insurer.",
        a: "You can still file with your home insurer for the repairs. Sola says its payout and your home claim work side by side.",
      },
      {
        q: "Can I buy it when a storm is forecast?",
        s: "No. Sola says the policy has to be in place before the storm hits.",
        a: "Buy before storm season, and check the policy’s start date in its terms.",
      },
      {
        q: "How fast is a claim paid?",
        s: "Sola says about a week, in four steps.",
        a: "It says it uses National Weather Service data and pays by direct deposit. Sola’s terms control, not this page.",
      },
      {
        q: "What is a cosmetic damage exclusion?",
        s: "It is a term in many roof policies. The insurer will not pay for damage that only affects looks, such as dents, when the roof still works.",
        a: "Check your home policy for it. It is one reason a roof claim can pay less than you expect.",
      },
      {
        q: "Is Sola available in Missouri and Kansas?",
        s: "Sola says availability varies by state.",
        a: "Check on Sola’s quote page. If it is not offered where you live, call us and we will look at other options.",
      },
    ],
  },
  {
    slug: "premium-lock",
    hub: 'specialty',
    name: "Premium Lock",
    h1: "Premium Lock",
    metaTitle: "Premium Lock for Home & Auto | Kansas City | BIG",
    metaDescription:
      "Premium Lock is a rate protection product from Eventual Climate for home and auto. See what it addresses, what it does not, and how to get a quote.",
    blurb:
      "Rate protection for home and auto, so a renewal increase does not arrive unannounced.",
    form: 'personal',
    source: 'partner sites, read December 2026 (see the provider section on the page)',
    covers: [
      "Protection against carrier increases at renewal",
      "Premium Lock for auto, new for 2026",
      "Terms and eligibility confirmed in writing before you commit",
      "Reviewed alongside your other policies",
    ],
    searchIntent: "premium lock insurance rate protection",
    newsLink: "/blog/premium-lock-for-auto",
    newsLabel: "Read the announcement: Premium Lock for Auto is here",
    guide: {
      "answer": "Premium Lock is a rate protection product from Eventual Climate for home and auto insurance. Eventual says it creates three years of pricing predictability, and Premium Lock for Auto launched in October 2026. It addresses carrier increases at renewal. It does not lock a rate forever, and eligibility depends on your policy.",
      "glance": [
        {
          "label": "Protects",
          "text": "Your budget from carrier increases at renewal, according to Eventual Climate."
        },
        {
          "label": "Does not protect",
          "text": "Taxes, fees, or changes you make to your policy. It does not lock a rate forever."
        },
        {
          "label": "Provided by",
          "text": "Eventual Climate runs it. Ballentine Insurance Group remains your agency."
        },
        {
          "label": "Pairs with",
          "text": "Home insurance and auto insurance."
        },
        {
          "label": "To get a quote",
          "text": "Your home or auto declarations page, and your policy details."
        }
      ],
      "isForYou": {
        "heading": "Is Premium Lock right for you?",
        "intro": "It suits people who dislike renewal surprises. Check whether any of these sound like you.",
        "items": [
          "Your price jumped at a past renewal and you did not expect it.",
          "You budget closely and want predictable insurance costs.",
          "You pay for both home and auto insurance.",
          "You re-shop every renewal and would rather not.",
          "Your policy is with an admitted carrier.",
          "You want to know exactly what is protected and what is not."
        ]
      },
      "scenariosIntro": "These examples are made up. They show how Premium Lock may work, and the real terms are confirmed in writing before you commit.",
      "scenarios": [
        {
          "title": "The renewal letter",
          "setup": "Your home policy renews, and the carrier raises the premium with little warning.",
          "pays": "Premium Lock is meant to address carrier increases at renewal, so the price you budgeted may hold, depending on the terms.",
          "notPays": "It does not stop taxes, fees or changes you made to the policy from moving the price."
        },
        {
          "title": "The new driver",
          "setup": "You add a teen driver to your auto policy partway through the term.",
          "pays": "The carrier’s own rate increase at the next renewal may still be addressed by Premium Lock, depending on the terms.",
          "notPays": "The cost of adding the driver is a change you made. It is not what Premium Lock addresses."
        },
        {
          "title": "The policy that does not qualify",
          "setup": "You ask whether your current policy is eligible.",
          "pays": "Premium Lock may be an option once we check eligibility against your actual declarations page.",
          "notPays": "Availability depends on the carrier and the line of business. Not every policy qualifies."
        }
      ],
      "coveredHeading": "What Premium Lock addresses and what it does not do",
      "coveredIntro": "The written terms set the details. These are the points Eventual Climate’s announcement describes.",
      "covered": [
        "Carrier increases at renewal, as the terms state",
        "Home insurance, with three years of pricing protection, according to Eventual Climate",
        "Auto insurance, launched October 2026, on 6 or 12 month policies, according to Eventual Climate",
        "Policies with admitted lines carriers, according to Eventual Climate",
        "Quotes through the Premium Lock portal",
        "Terms confirmed in writing before you commit"
      ],
      "notCovered": [
        {
          "item": "Lock a rate forever.",
          "why": "No product can. Premium Lock addresses a window of time."
        },
        {
          "item": "Stop tax or fee changes.",
          "why": "They can still move the premium."
        },
        {
          "item": "Cover changes you make.",
          "why": "Adding a driver or raising a limit changes the policy."
        },
        {
          "item": "Replace your home or auto policy.",
          "why": "It works alongside the policy you already have."
        },
        {
          "item": "Apply to every policy.",
          "why": "Availability depends on the carrier and the line of business."
        },
        {
          "item": "Find you a cheap price.",
          "why": "It addresses predictable pricing, not the cheapest option."
        }
      ],
      "compare": {
        "heading": "Premium Lock or re-shopping every renewal?",
        "intro": "There are two ways to deal with renewal prices. They suit different people.",
        "rows": [
          {
            "left": "Re-shopping every renewal",
            "right": "You may find a better price, but you repeat the work each term and the price can change again."
          },
          {
            "left": "Premium Lock",
            "right": "Aims at predictable pricing over several years, according to Eventual Climate."
          },
          {
            "left": "Which suits you",
            "right": "If surprise increases bother you more than hunting for a better price, Premium Lock may fit. We compare options first."
          }
        ]
      },
      "choosing": {
        "heading": "Choosing Premium Lock",
        "driversHeading": "What decides whether it fits",
        "drivers": [
          "Your current carrier and policy",
          "Whether it is home or auto",
          "Your policy term, 6 or 12 months for auto",
          "Eligibility rules",
          "Your declarations page"
        ],
        "limits": "Ask for the terms in writing before you commit: what is addressed, for how long and what ends the protection. We confirm them with you and check eligibility against your actual policy."
      },
      "advice": {
        "kicker": "Our advice",
        "text": "Ask what happens if you change carriers or cancel, and get the answer in writing. A multi year promise has conditions, and you should know them before you decide."
      },
      "pairs": [
        {
          "label": "Home insurance",
          "href": "/personal-insurance/home",
          "why": "The policy Premium Lock sits alongside."
        },
        {
          "label": "Auto insurance",
          "href": "/personal-insurance/auto",
          "why": "Premium Lock for Auto launched in October 2026."
        },
        {
          "label": "Sola wind and hail",
          "href": "/specialty/sola-wind-hail",
          "why": "Another partner product, aimed at storm deductibles."
        }
      ],
      "checklistIntro": "Having these ready makes the quote faster. Rough numbers are fine.",
      "checklist": [
        "Your current home or auto declarations page",
        "Your carrier and renewal date",
        "Your policy term",
        "Any recent change in your premium",
        "Your drivers or home details",
        "What you most want to protect"
      ],
      "provider": {
        "heading": "Who provides this and what we do",
        "teaser": "Eventual Climate runs it. We confirm terms in writing.",
        "rows": [
          {
            "label": "Who runs it",
            "text": "Eventual Climate administers Premium Lock. Ballentine Insurance Group remains your agency."
          },
          {
            "label": "What Eventual says",
            "text": "Eventual launched Premium Lock for Auto on October 21, 2026. It says the product is available in all 50 states with any admitted lines carrier, on 6 or 12 month policies, and creates three years of pricing predictability."
          },
          {
            "label": "What we do",
            "text": "We check eligibility against your actual policy, confirm the terms in writing and send you to the Premium Lock portal for the quote."
          }
        ],
        "sources": [
          {
            "label": "Our post: Premium Lock for Auto is here",
            "url": "/blog/premium-lock-for-auto"
          },
          {
            "label": "Eventual Climate",
            "url": "https://eventualclimate.com/"
          }
        ]
      },
      "scenarioLabels": {
        "pays": "What it may do",
        "notPays": "What it will not do"
      },
      "coveredLabels": {
        "covered": "What it addresses",
        "notCovered": "What it does not do"
      }
    },
    faq: [
      {
        q: "What does Premium Lock actually do?",
        s: "It is a rate protection product meant to keep your premium predictable at renewal, according to Eventual Climate.",
        a: "The exact terms and eligibility depend on the carrier. We confirm them in writing before you commit.",
      },
      {
        q: "Does Premium Lock cover auto?",
        s: "Yes. Premium Lock for Auto launched in October 2026, according to Eventual Climate.",
        a: "Eventual says it is available in all 50 states with any admitted lines carrier, on 6 or 12 month policies. We check eligibility against your actual policy first.",
      },
      {
        q: "Does it mean my premium can never change?",
        s: "No. Taxes, fees and changes you make to the policy can still affect it.",
        a: "What Premium Lock addresses is the carrier increase at renewal. We are exact about this because the difference matters.",
      },
      {
        q: "Is it available on every policy?",
        s: "No. Availability depends on the carrier and the line of business.",
        a: "We check eligibility against your actual policies before recommending it.",
      },
      {
        q: "Is it available in Missouri and Kansas?",
        s: "Eventual says Premium Lock for Auto is available in all 50 states with any admitted lines carrier.",
        a: "We still check your actual policy before recommending it, because eligibility is about the policy.",
      },
    ],
  },
  {
    slug: 'farmers-insurance',
    hub: 'specialty',
    name: 'Farmers Insurance',
    h1: "Farmers Insurance Agent in Lee's Summit and Kansas City",
    metaTitle: "Farmers Insurance Agent in Lee's Summit & Kansas City",
    metaDescription:
      "Local Farmers Insurance agent in Lee's Summit and the Kansas City Northland. We quote Farmers directly and compare it with 50+ other carriers. (816) 868-1787.",
    blurb:
      "Bret Ballentine is your local Farmers agent in Downtown Lee's Summit and the Kansas City Northland. We quote Farmers directly, and we compare it with 50+ other carriers so you can see how Farmers compares.",
    form: 'personal',
    source: 'Farmers Insurance own pages, read December 2026, and the Farmers agent listing',
    covers: [
      'Farmers home, auto, renters, condo, life and business insurance',
      "Two local offices: 303 SW Market St in Lee's Summit and 200 NE 91st St in the Kansas City Northland",
      'Compared against 50+ other carriers before you decide',
      'Local service from a Farmers-appointed agent, not a call center',
    ],
    searchIntent: 'Farmers Insurance agent Kansas City',
    farmersGuide: {
      "answer": "Bret Ballentine is a Farmers agent in Downtown Lee’s Summit and the Kansas City Northland. We quote Farmers auto, home, renters, condo, life and business insurance directly. We also have access to 50+ carriers, so we can compare Farmers with other options before you decide.",
      "glance": [
        {
          "label": "What we quote",
          "text": "Farmers auto, home, renters, condo, life and business insurance, plus other carriers on our panel."
        },
        {
          "label": "Offices",
          "text": "Downtown Lee’s Summit and the Kansas City Northland."
        },
        {
          "label": "Your agent",
          "text": "Bret Ballentine, appointed with Farmers for over 5 years, according to his Farmers page."
        },
        {
          "label": "How to start",
          "text": "Call (816) 868-1787 or start a quote online."
        },
        {
          "label": "Not sure it fits",
          "text": "We compare Farmers with other carriers before you decide."
        }
      ],
      "offers": {
        "heading": "What Farmers offers in Missouri and Kansas",
        "teaser": "Seven lines, each with our page and Farmers’ own page",
        "intro": "These are the lines we quote with Farmers. Farmers names some products differently by state, so each card links to Farmers’ own page for you to read.",
        "cards": [
          {
            "slug": "auto",
            "title": "Auto",
            "text": "Farmers’ Missouri page names Farmers Flex Personal Auto, and its Kansas page names Farmers Smart Plan Auto. Farmers lists optional rental, vehicle replacement and roadside cover.",
            "links": [
              {
                "label": "Our auto insurance page",
                "url": "/personal-insurance/auto"
              },
              {
                "label": "Farmers: Missouri car insurance",
                "url": "https://www.farmers.com/missouri/car-insurance/"
              },
              {
                "label": "Farmers: Kansas car insurance",
                "url": "https://www.farmers.com/kansas/car-insurance/"
              }
            ]
          },
          {
            "slug": "home",
            "title": "Home",
            "text": "Farmers’ Missouri page names Farmers Flex Personal Home. It lists the usual home coverages: the house, other structures, belongings, extra living costs and liability.",
            "links": [
              {
                "label": "Our home insurance page",
                "url": "/personal-insurance/home"
              },
              {
                "label": "Farmers: Missouri home insurance",
                "url": "https://www.farmers.com/missouri/home-insurance/"
              }
            ]
          },
          {
            "slug": "renters",
            "title": "Renters",
            "text": "Farmers has renters insurance pages for Missouri and for Kansas.",
            "links": [
              {
                "label": "Our renters insurance page",
                "url": "/personal-insurance/renters"
              },
              {
                "label": "Farmers: Missouri renters",
                "url": "https://www.farmers.com/missouri/renters-insurance/"
              },
              {
                "label": "Farmers: Kansas renters",
                "url": "https://www.farmers.com/kansas/renters-insurance/"
              }
            ]
          },
          {
            "slug": "condo",
            "title": "Condo",
            "text": "Farmers explains condo cover as a policy that goes beyond the association’s insurance.",
            "links": [
              {
                "label": "Our condo insurance page",
                "url": "/personal-insurance/condo"
              },
              {
                "label": "Farmers: condo insurance",
                "url": "https://www.farmers.com/home/condo-insurance/"
              }
            ]
          },
          {
            "slug": "life",
            "title": "Life",
            "text": "Farmers lists term and permanent life insurance, and says you can apply online or with an agent.",
            "links": [
              {
                "label": "Our life insurance page",
                "url": "/life-insurance"
              },
              {
                "label": "Farmers: life insurance",
                "url": "https://www.farmers.com/life-insurance/"
              }
            ]
          },
          {
            "slug": "business",
            "title": "Business",
            "text": "Farmers lists general liability, property, workers’ compensation and umbrella cover for businesses.",
            "links": [
              {
                "label": "Our business insurance page",
                "url": "/business-insurance"
              },
              {
                "label": "Farmers: business insurance",
                "url": "https://www.farmers.com/business/"
              }
            ]
          },
          {
            "slug": "more",
            "title": "Landlord, umbrella and flood",
            "text": "Farmers has pages for landlord and rental property insurance and for flood. We also compare these with other carriers.",
            "links": [
              {
                "label": "Our landlord insurance page",
                "url": "/personal-insurance/landlord"
              },
              {
                "label": "Our umbrella insurance page",
                "url": "/personal-insurance/umbrella"
              },
              {
                "label": "Farmers: landlord insurance",
                "url": "https://www.farmers.com/landlord-rental-properties/"
              },
              {
                "label": "Farmers: flood insurance",
                "url": "https://www.farmers.com/home/flood/"
              }
            ]
          }
        ]
      },
      "how": {
        "steps": [
          "You tell us what you need and where you live.",
          "We quote Farmers where it offers the cover, and request quotes from other carriers on our panel that fit your situation.",
          "We send you the options we recommend and explain how they differ.",
          "We review your policies with you each year."
        ]
      },
      "fit": {
        "heading": "When Farmers is a good fit, and when we check others",
        "intro": "These are rules of thumb we use. Your own quote is what counts.",
        "goodHeading": "Farmers is often worth a close look when",
        "good": [
          "You want home, auto and other policies with one brand and one agent.",
          "You want a local agent you can walk in to see, at one of two offices.",
          "You want options such as rental, vehicle replacement or roadside cover on your auto policy.",
          "Your details fit Farmers’ underwriting."
        ],
        "checkHeading": "We look beyond Farmers when",
        "check": [
          "The Farmers quote is higher than you want, or its deductibles and terms do not fit.",
          "Your situation is unusual, such as an older roof, a claims history or a classic car, and another carrier may fit it better.",
          "You want more than one price and set of terms side by side.",
          "Farmers does not offer the cover you need where you live."
        ]
      },
      "savings": {
        "heading": "How Farmers describes saving money",
        "intro": "Farmers’ own pages describe discounts, and say they vary by state and by the policy you choose. Because the amounts change, we do not print percentages here. Farmers’ pages state the current offers and their conditions.",
        "items": [
          "Combining policies. Farmers says it offers multi-policy discounts, and what you can combine depends on what you own and where you live.",
          "Group and affinity discounts. Farmers says its GroupSelect program offers discounts through participating employers and associations, and it lists discounts for some professions, degrees and military service.",
          "Everyday habits. Farmers’ pages describe discounts for paying in full, going paperless, being claim free and, on auto, enrolling in its Signal program.",
          "Farmers says it offers more than 20 discount options on auto, and that you can combine them."
        ],
        "sources": [
          {
            "label": "Farmers: auto insurance discounts",
            "url": "https://www.farmers.com/discounts/car-insurance/"
          },
          {
            "label": "Farmers: home insurance discounts",
            "url": "https://www.farmers.com/discounts/homeowners-insurance/"
          },
          {
            "label": "Farmers: insurance bundling",
            "url": "https://www.farmers.com/insurance-bundling/"
          }
        ]
      }
    },
    faq: [
      {
        q: "Is there a Farmers insurance agent in Lee's Summit?",
        s: "Yes. Bret Ballentine is an appointed Farmers agent at 303 SW Market St in Downtown Lee’s Summit, with a second office at 200 NE 91st St in the Kansas City Northland.",
        a: "You can call (816) 868-1787, walk in during business hours, or start a quote online. Farmers also publishes an official page for each office, linked on this page.",
      },
      {
        q: "Which Farmers products can you quote?",
        s: "Auto, home, renters, condo, life and business insurance, the products listed on Bret’s Farmers agent page.",
        a: "Availability depends on your details and where you live, and we confirm it before recommending anything. If another carrier fits better, we say so.",
      },
      {
        q: "Are you a Farmers agent, and can you quote other carriers?",
        s: "Yes to both. We are appointed with Farmers, and we also place cover with other carriers, directly or through partners.",
        a: "That means we can quote Farmers directly and still tell you honestly when another carrier fits better.",
      },
      {
        q: "Should I buy Farmers because you are a Farmers agent?",
        s: "Only if it is the right answer for you.",
        a: "Our job is to compare, not to steer. Where Farmers is a good fit we say so plainly, and where it is not we show you the alternatives.",
      },
      {
        q: "Can I move my existing Farmers policy to you?",
        s: "Often, yes. Bring your declarations page and we review it before anything changes.",
        a: "We check what changes before you decide, so there is no gap in your cover.",
      },
      {
        q: "Do Farmers products differ in Missouri and Kansas?",
        s: "Yes, in some names and rules. Farmers’ Missouri car page names Farmers Flex Personal Auto, and its Kansas page names Farmers Smart Plan Auto.",
        a: "Farmers says Kansas also requires personal injury protection with its minimum auto limits. We confirm what applies to you.",
      },
      {
        q: "How do I report a claim on a Farmers policy?",
        s: "Farmers’ website lists a Report a claim page and a View claim status page, with separate pages for auto, glass, home, business and roadside claims.",
        a: "If you are not sure where to start, call us on (816) 868-1787 and we will point you to the right place.",
      },
      {
        q: "What discounts does Farmers offer?",
        s: "Farmers says it offers more than 20 discount options on auto, and that discounts vary by state and policy.",
        a: "Examples on its pages include combining policies, group and affinity discounts, paying in full, going paperless and being claim free. We do not print amounts, because Farmers’ own pages state the current offers.",
      },
    ],
  },
];

/** Services belonging to a hub slug. */
export function servicesByHub(hubSlug) {
  return SERVICES.filter((s) => s.hub === hubSlug);
}

/**
 * Canonical path for a service page.
 * `specialty` is not a hub page of its own, so those sit at the root.
 */
export function servicePath(service) {
  return service.hub === 'specialty'
    ? `/specialty/${service.slug}`
    : `/${service.hub}/${service.slug}`;
}

/** The specialty group page copy. */
export const SPECIALTY_GROUP = {
  slug: 'specialty',
  title: 'Specialty & Additional Coverage',
  h1: 'Specialty & Additional Coverage',
  metaTitle: 'Specialty Insurance — Bonds, Travel, Pet & More | Kansas City | BIG',
  metaDescription:
    'Surety bonds, travel, pet, device protection, wind and hail, premium lock and Farmers products — specialty coverage from a Farmers agency in the Kansas City metro.',
  blurb:
    'Bonds, travel, pet and the products that do not sit neatly under personal or business.',
  intro: [
    'Not every policy fits neatly under personal or business insurance. These are the products our clients ask for alongside their main cover — some required before they can work, some protecting things a standard policy will not.',
  ],
};

/**
 * Home offer card copy, verbatim from the live insure-big.com home page
 * (OCR evidence, 2026-10-15). The home cards use these instead of the hub
 * blurbs, because this is the copy the live site leads with. Spec 0003.
 */
export const HOME_OFFER_COPY = {
  'personal-insurance':
    'At BIG, insurance is personal. We tailor coverage for home, auto, life, and more, partnering with carriers to deliver options, pricing, and peace of mind.',
  'business-insurance':
    'BIG delivers customized business insurance for your unique risks, partnering with top carriers to offer competitive rates, comprehensive coverage, and expert guidance.',
  'life-insurance':
    'BIG offers flexible life insurance through Farmers, plus Medicare guidance and estate planning from the same local team.',
};

/**
 * The live home FAQ questions (OCR evidence). The live accordion answers were
 * not captured, so these answers are drafted from the agency's documented
 * facts and flagged for review before they are final. Spec 0003.
 */
/** EDITABLE IN THE CMS: src/content/data/home-faq.json. */
export const HOME_FAQ = homeFaq.items;
