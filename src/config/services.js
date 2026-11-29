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

import homeFaq from '../content/data/home-faq.json';

export const HUBS = [  {
    slug: 'personal-insurance',
    title: 'Personal Insurance',
    h1: 'Personal Insurance Built Around Your Life',
    metaTitle: "Personal Insurance | Lee's Summit & Kansas City | BIG",
    metaDescription:
      'Home, auto, renters, condo, umbrella and flood insurance for Kansas City metro families, compared across multiple carriers. Get a quote.',
    blurb:
      'Home, auto, renters, condo, umbrella and flood coverage — compared across multiple top-rated carriers rather than sold from a single shelf.',
    form: 'personal',
    /** Verbatim from the live /personal-insurance page. */
    intro: [
      "Insurance isn't just about protecting your home or car; it's about safeguarding the life you've worked hard to build.",
      "At Ballentine Insurance Group, we understand that what matters most to you is unique. As an independent insurance agency, we're not restricted to a single company. We compare coverage from multiple top-rated carriers to help you find the right protection at a competitive price, including customizable insurance plans tailored to your needs.",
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
        'Independent agency representing multiple top-rated insurance companies',
        'Personalized coverage recommendations that can be customized',
        'Competitive pricing with strong coverage options for home and auto insurance',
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
    metaTitle: 'Business Insurance in Kansas City & Missouri | BIG',
    metaDescription:
      "General liability, BOP, commercial property, workers' comp and more for Kansas City businesses. Independent agency. Request a review.",
    blurb:
      'Coverage built around how your business actually operates — not a one-size-fits-all package.',
    /** Verbatim from the live /business-insurance page. */
    intro: [
      "Running a business comes with enough challenges, and your business insurance shouldn't be one of them. At Ballentine Insurance Group, we assist business owners in protecting what they've built with comprehensive coverage tailored to their specific operations, rather than using a one-size-fits-all package.",
      "Whether you're a contractor, manufacturer, retailer, restaurant, professional office, nonprofit, or growing startup, we take the time to understand your unique business needs before recommending the right coverage.",
      'As an independent agency, Ballentine Insurance Group partners with a wide network of top-rated insurance companies to find the ideal combination of protection, pricing, and service. Instead of being limited to a single carrier, we compare options to help you make an informed decision regarding your business insurance.',
    ],
    /**
     * 🔴 THE AGENCY'S OWN WORDS — restored verbatim from the live page's
     * "Why Businesses Choose Ballentine Insurance Group" list (W4).
     */
    whyChoose: {
      heading: 'Why Businesses Choose Ballentine Insurance Group',
      items: [
        'Independent agency with access to multiple top-rated carriers',
        'Personalized coverage recommendations',
        'Competitive pricing without sacrificing protection',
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
    s: 'Your policy follows where the vehicle is garaged and where you live, not your commute, but the two states set different minimums, so we check your limits against both.',
      a: "Kansas requires personal injury protection while Missouri does not, and the minimum liability requirements differ. If you cross the state line daily, we check your limits against both so you are not under-insured on the Kansas side.",
    },
    {
      q: 'Why is hail such a big deal for home insurance around Kansas City?',
    s: 'The metro sits in one of the most hail-exposed parts of the country, which is why carriers apply separate wind and hail deductibles here, and why knowing your deductible structure matters.',
      a: "It shows up in two ways: carriers increasingly apply a separate percentage wind and hail deductible rather than your standard flat deductible, and after a claim or two a carrier may restrict roof cover or refuse to renew. Both hit Kansas City harder than almost anywhere.",
    },
    {
      q: 'Am I in a flood zone, and does it matter for insurance?',
    s: 'Flood is excluded from every standard homeowners policy and always needs its own cover, and flood zones set whether your lender requires it, not your actual risk.',
      a: "A large share of flood claims come from outside high-risk zones, usually from flash flooding after heavy rain, which is why the zone map alone is not a reliable guide to your exposure.",
    },
    {
      q: 'Should I insure my home for what I paid or what it would cost to rebuild?',
    s: 'Insure for what it would cost to rebuild, not what you paid, because market value includes the land and moves with housing prices rather than construction costs.',
      a: "Insuring to market value typically leaves you short at exactly the moment you need to rebuild, because the land does not burn down and construction costs move on their own schedule.",
    },
    {
      q: 'Can I bundle home and auto, and is it actually cheaper?',
    s: 'Usually yes, and it is the fastest single saving for most households, but not automatic; we quote the bundle against separate policies because occasionally separate carriers win.',
      a: "The only way to know is to compare, which is what an independent agency is for, and we quote it both ways before you commit.",
    },
  ],
  'business-insurance': [
    {
      q: 'What insurance does a Kansas City small business actually need?',
    s: 'Almost every business needs general liability, because landlords and clients require a certificate before you start; a Business Owners Policy usually bundles property with liability at a better price.',
      a: "Once you have employees, workers compensation becomes required, and commercial auto matters the moment anyone drives for the business, so the policy set grows with the business.",
    },
    {
      q: 'Do subcontractors need to be covered under my workers compensation?',
    s: 'Only if they are on your payroll, but uninsured subcontractors can be reclassified at audit; collect a certificate of insurance from every one before they start.',
      a: "A reclassification at audit produces an unexpected premium bill, so we help clients set up the certificate collection process before the first subcontractor starts.",
    },
    {
      q: 'My contracts require a certificate of insurance. How fast can you issue one?',
    s: 'Usually the same day for an existing policy, often within the hour, and certificates naming a landlord or general contractor are routine.',
      a: "Send us the contract wording and we handle the rest, including naming a landlord or general contractor as an additional insured.",
    },
    {
      q: 'Does my general liability policy cover a data breach?',
    s: 'No; cyber liability is a separate policy, and small businesses are common targets precisely because attackers assume they are unprepared.',
      a: "General liability has no answer for a breach, and notification and recovery costs arrive whether or not the breach was preventable.",
    },
    {
      q: 'We are a startup that just signed our first lease. What do we need first?',
    s: 'General liability, almost certainly; your lease and first client contract will require it, then a BOP adds property cover, with cyber and employment practices layered on as you grow.',
      a: "Starting early means the programme grows with the business instead of being retrofitted after a claim.",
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
    s: 'Start several months before you turn 65, because your initial enrolment window is time-limited and the choices made in it affect your options later.',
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
export const SERVICES = [
  // ─────────────────────────── PERSONAL (9) ───────────────────────────
  {
    slug: 'home',
    hub: 'personal-insurance',
    name: 'Home Insurance',
    h1: 'Home Insurance in the Kansas City Metro',
    metaTitle: "Home Insurance | Lee's Summit & Kansas City | BIG",
    metaDescription:
      'Homeowners insurance for Kansas City metro families. Dwelling, contents, liability and loss of use, compared across multiple carriers.',
    blurb: 'Protection for the house you live in, its contents, and your liability as an owner.',
    form: 'personal',
    source: 'site:personal-insurance',
    covers: [
      'Dwelling and other structures',
      'Personal property and contents',
      'Personal liability',
      'Loss of use and additional living expenses',
      'Medical payments to others',
    ],
    searchIntent: 'homeowners insurance Kansas City',
    faq: [
      {
        q: "How much home insurance do I need in Lee's Summit or Kansas City?",
        s: "Enough to rebuild your home at today's construction costs, not what you paid for it.",
        a: "We review the dwelling limit against local rebuild costs, then set contents and liability around it. That is why an annual review matters — rebuild costs move every year.",
      },
      {
        q: 'Does home insurance cover flooding?',
        s: "No.",
        a: "Flood is excluded from a standard homeowners policy and needs its own policy — usually through the NFIP. We write flood coverage separately, and we can quote it alongside your home policy.",
      },
      {
        q: 'Will filing a claim raise my premium?',
        s: "It can, depending on the claim type and your carrier.",
        a: "That is why we walk through the claim with you before you file — sometimes a repair is cheaper than the long-term rate impact.",
      },
    ],
  },
  {
    slug: 'auto',
    hub: 'personal-insurance',
    name: 'Auto Insurance',
    h1: 'Auto Insurance in the Kansas City Metro',
    metaTitle: "Auto Insurance | Lee's Summit & Kansas City | BIG",
    metaDescription:
      'Car insurance for Missouri and Kansas drivers. Liability, collision, comprehensive and UM/UIM compared across multiple carriers.',
    blurb: 'Liability, collision and comprehensive cover for the vehicles you drive every day.',
    form: 'personal',
    source: 'site:personal-insurance',
    covers: [
      'Bodily injury and property damage liability',
      'Collision',
      'Comprehensive',
      'Uninsured and underinsured motorist',
      'Medical payments and personal injury protection',
      'Roadside assistance and rental reimbursement',
    ],
    searchIntent: 'auto insurance quotes Kansas City',
    faq: [
      {
        q: 'What are the minimum car insurance requirements in Missouri?',
        s: "Missouri requires liability coverage, and Kansas requires both liability and personal injury protection.",
        a: "Because the two states differ — and Kansas City sits on the border — we check your policy against the rules of the state you actually drive in.",
      },
      {
        q: 'Can I bundle my home and auto insurance?',
        s: "Yes, and it is usually the single fastest way to reduce what you pay.",
        a: "Most carriers discount the auto policy when the home policy sits with them, and we compare that bundle against keeping them separate.",
      },
      {
        q: 'Will a ticket or accident raise my rate?',
        s: "It usually does, but not always by the amount people expect, and it falls off over time.",
        a: "If you have had a rate increase, bring it to us — we will re-shop the policy rather than let it renew quietly.",
      },
    ],
  },
  {
    slug: 'renters',
    hub: 'personal-insurance',
    name: 'Renters Insurance',
    h1: 'Renters Insurance',
    metaTitle: 'Renters Insurance | Kansas City & Missouri | BIG',
    metaDescription:
      'Renters insurance covering your belongings, liability and loss of use. Your landlord insures the building, not your things.',
    blurb: 'Your landlord insures the building. Renters insurance insures everything you own.',
    form: 'personal',
    source: 'site:personal-insurance',
    covers: [
      'Personal property, whether at home or in transit',
      'Personal liability',
      'Loss of use — somewhere to stay if the unit becomes unlivable',
      'Medical payments to others',
      'Off-premises theft, including from a vehicle',
    ],
    searchIntent: 'renters insurance Kansas City',
    faq: [
      {
        q: "Doesn't my landlord's policy cover my things?",
        s: "No.",
        a: "Your landlord insures the building, not your belongings and not your personal liability. If a fire or a burst pipe destroys your furniture, or a guest is injured in your unit, the landlord\u2019s policy does not answer for it.",
      },
      {
        q: 'Is renters insurance expensive?',
        s: "It is one of the cheapest policies you can buy, because the building itself is not your risk to insure.",
        a: "Most renters are surprised by the number.",
      },
      {
        q: 'Is my stuff covered if I take my laptop to a coffee shop?',
        s: "Usually yes — most renters policies cover personal property away from the residence.",
        a: "We confirm the off-premises limit when we write it, because it varies by carrier.",
      },
    ],
  },
  {
    slug: 'condo',
    hub: 'personal-insurance',
    name: 'Condo Insurance',
    h1: 'Condo Insurance',
    metaTitle: 'Condo Insurance | Kansas City & Missouri | BIG',
    metaDescription:
      'Condo and townhome insurance built around your HOA master policy. Walls-in coverage, loss assessment and liability.',
    blurb: 'Walls-in coverage built around whatever your HOA master policy already handles.',
    form: 'personal',
    source: 'site:personal-insurance',
    covers: [
      'Building property — fixtures, cabinets and improvements inside your unit',
      'Personal property',
      'Loss assessment, when the HOA bills owners for a shared loss',
      'Personal liability',
      'Loss of use',
    ],
    searchIntent: 'condo insurance Kansas City',
    faq: [
      {
        q: 'How is condo insurance different from homeowners insurance?',
        s: "The HOA master policy already insures the building shell and common areas.",
        a: "Your policy picks up from there — the interior finishes, your belongings, and your share of certain shared losses. Getting the split right is the whole job.",
      },
      {
        q: 'What is loss assessment coverage?',
        s: "If the HOA suffers a large uninsured loss, it can bill every owner for a share.",
        a: "Loss assessment coverage pays that bill. We check the master policy to see how much you actually need.",
      },
      {
        q: 'Do I need to send you my HOA documents?',
        s: "It helps a great deal.",
        a: "The master policy tells us where the HOA\u2019s responsibility ends and yours begins, so we can avoid both gaps and duplicated coverage.",
      },
    ],
  },
  {
    slug: 'landlord',
    hub: 'personal-insurance',
    name: 'Landlord & Rental Property Insurance',
    h1: 'Landlord & Rental Property Insurance',
    metaTitle: 'Landlord & Rental Property Insurance | Kansas City | BIG',
    metaDescription:
      'Insurance for rental properties and landlords. Dwelling, loss of rents, liability and premises cover across the Kansas City metro.',
    blurb: 'For property you rent out — including the rent you lose when it becomes unlivable.',
    form: 'personal',
    source: 'site:personal-insurance',
    covers: [
      'The dwelling itself',
      'Loss of rents while the unit is uninhabitable',
      'Landlord liability',
      'Fair rental value',
      'Premises liability for common areas',
    ],
    searchIntent: 'landlord insurance Kansas City',
    faq: [
      {
        q: 'Why not just use a homeowners policy on a rental?',
        s: "Because a homeowners policy is written on the assumption that you live there.",
        a: "Once it is rented out, the occupancy is misrepresented and a claim can be declined. A landlord policy is the correct instrument.",
      },
      {
        q: 'Does it cover my tenant\u2019s belongings?',
        s: "No — that is what renters insurance is for, and we ask every landlord client to require it in the lease.",
        a: "It protects your tenant and it protects you from being blamed for their loss.",
      },
      {
        q: 'What if the property sits vacant between tenants?',
        s: "Tell us.",
        a: "A vacancy changes the risk materially, and most policies restrict coverage after a set number of days empty. We can arrange cover for the gap.",
      },
    ],
  },
  {
    slug: 'motorcycle-rv-boat',
    hub: 'personal-insurance',
    name: 'Motorcycle, RV & Boat Insurance',
    h1: 'Motorcycle, RV & Boat Insurance',
    metaTitle: 'Motorcycle, RV & Boat Insurance | Kansas City Metro | BIG',
    metaDescription:
      'Motorcycle, RV, motorhome and boat insurance for Kansas City metro owners. Agreed value, roadside and lay-up options available.',
    blurb:
      'One page for the toys — motorcycle, RV, motorhome and watercraft. Separate policies often share one set of discounts.',
    form: 'personal',
    source: 'site:personal-insurance',
    covers: [
      'Motorcycle and scooter — liability, collision, comprehensive and custom parts',
      'RV and motorhome — including full-timer and contents cover',
      'Boat and watercraft — hull, liability and trailer',
      'Lay-up periods for seasonal use',
      'Roadside assistance and towing',
    ],
    searchIntent: 'motorcycle insurance Kansas City',
    faq: [
      {
        q: 'Why are these three on one page?',
        s: "Because they are the same conversation.",
        a: "Owners usually have more than one, the policies share discounts, and three near-identical pages saying the same thing would compete with each other in search. One thorough page serves you better.",
      },
      {
        q: 'Is my motorcycle covered in winter if I do not ride it?',
        s: "Comprehensive cover still applies while it is stored — theft, fire and storm damage.",
        a: "Many carriers offer a lay-up option that reduces the premium during months you do not ride. Ask us before you store it.",
      },
      {
        q: 'Does my RV need its own policy or can it go on my auto policy?',
        s: "Sometimes it can be added, but a motorhome is a different risk from a car and often does better on a dedicated policy.",
        a: "We compare both.",
      },
    ],
  },
  {
    slug: 'umbrella',
    hub: 'personal-insurance',
    name: 'Umbrella Liability Insurance',
    h1: 'Umbrella Liability Insurance',
    metaTitle: 'Personal Umbrella Liability Insurance | Kansas City | BIG',
    metaDescription:
      'Personal umbrella liability coverage above your home and auto limits, protecting your assets when a serious claim exceeds them.',
    blurb:
      'Extra liability above your home and auto limits, for the claim that outruns both.',
    form: 'personal',
    source: 'site:personal-insurance',
    covers: [
      'Liability above your home and auto limits',
      'Bodily injury and property damage claims',
      'Personal injury — libel, slander and defamation',
      'Claims arising away from home, including on vacation',
      'Legal defence costs',
    ],
    searchIntent: 'umbrella insurance Kansas City',
    faq: [
      {
        q: 'Do I really need an umbrella policy?',
        s: "If you have savings, equity in a home, or a future income to protect, the honest answer is usually yes.",
        a: "A serious at-fault accident can exceed auto liability limits quickly, and the difference comes out of your assets rather than the insurer\u2019s.",
      },
      {
        q: 'How much does an umbrella policy usually cost?',
        s: "Far less than people expect, because it only responds after your underlying policies are exhausted.",
        a: "It is one of the best value-per-dollar policies available.",
      },
      {
        q: 'Are there requirements to qualify?',
        s: "Yes — carriers require minimum liability limits on your home and auto policies first.",
        a: "We check your underlying coverage and raise it if it falls short.",
      },
    ],
  },
  {
    slug: 'flood',
    hub: 'personal-insurance',
    name: 'Flood Insurance',
    h1: 'Flood Insurance in Missouri and Kansas',
    metaTitle: 'Flood Insurance in Missouri & Kansas | NFIP | BIG',
    metaDescription:
      'Flood insurance for Kansas City metro homes and businesses through NFIP and private carriers. Standard policies exclude flood.',
    blurb:
      'Separate from your home policy, and necessary across much of the Kansas City metro.',
    form: 'personal',
    source: 'site:personal-insurance + carrier assets (NFIP)',
    covers: [
      'Building coverage — structure and foundation',
      'Contents coverage — belongings inside',
      'Basement and below-grade areas, to policy limits',
      'Both NFIP and private flood markets compared',
    ],
    searchIntent: 'flood insurance Kansas City',
    faq: [
      {
        q: 'Is flood damage covered by my homeowners policy?',
        s: "Almost never.",
        a: "Flood is a named exclusion on standard homeowners and renters policies. It needs a separate policy, and there is normally a waiting period before cover begins — so the time to buy it is before you need it.",
      },
      {
        q: 'I am not in a flood zone. Do I need it?',
        s: "Flood zones set lending requirements, not risk.",
        a: "A significant share of flood claims come from outside high-risk zones, often from flash flooding that any heavy storm can produce.",
      },
      {
        q: 'Should I use NFIP or a private flood carrier?',
        s: "It depends on the property, the elevation and the limits you need.",
        a: "We quote both where possible and tell you which one actually fits rather than defaulting to one.",
      },
    ],
  },
  {
    slug: 'valuable-articles',
    hub: 'personal-insurance',
    name: 'Valuable Articles Coverage',
    h1: 'Valuable Articles Coverage',
    metaTitle: 'Valuable Articles & Jewelry Insurance | Kansas City | BIG',
    metaDescription:
      'Scheduled coverage for jewelry, watches, art, collectibles and instruments. Agreed value, broader perils, no deductible.',
    blurb:
      'Jewellery, art, collectibles and instruments — scheduled, so they are not squeezed by your contents limit.',
    form: 'personal',
    source: 'site:personal-insurance',
    covers: [
      'Jewellery and watches',
      'Fine art and antiques',
      'Collectibles and memorabilia',
      'Musical instruments',
      'Cameras and specialist equipment',
      'Scheduled items at agreed value, typically with no deductible',
    ],
    searchIntent: 'jewelry insurance Kansas City',
    faq: [
      {
        q: 'Why not rely on my home contents coverage?',
        s: "Because standard policies cap categories such as jewellery, silverware and cash at low sub-limits, and they exclude common causes like mysterious disappearance.",
        a: "A scheduled article is insured individually, at an agreed value, against broader perils.",
      },
      {
        q: 'What do you need from me?',
        s: "Usually a receipt, an appraisal, or both, depending on the item and the value.",
        a: "For jewellery, a recent appraisal is normally required.",
      },
      {
        q: 'Is it covered when I travel or wear it?',
        s: "Yes — scheduled coverage follows the item worldwide, which is one of its main advantages over the contents sub-limit.",
        a: 'Scheduled coverage follows the item worldwide, which is one of its main advantages over the contents sub-limit. This applies whether you are travelling or simply wearing the piece, so a loss away from home is still covered.',
      },
    ],
  },

  // ─────────────────────────── BUSINESS (11) ───────────────────────────
  {
    slug: 'general-liability',
    hub: 'business-insurance',
    name: 'General Liability Insurance',
    h1: 'General Liability Insurance',
    metaTitle: 'General Liability Insurance | Kansas City | BIG',
    metaDescription:
      'General liability insurance for Kansas City businesses. Third-party injury, property damage, products and completed operations.',
    blurb:
      'The foundation policy: third-party injury, property damage, and the certificate most contracts require.',
    form: 'business',
    source: 'site:business-insurance',
    covers: [
      'Third-party bodily injury',
      'Third-party property damage',
      'Products and completed operations',
      'Personal and advertising injury',
      'Legal defence costs',
    ],
    searchIntent: 'general liability insurance Kansas City',
    faq: [
      {
        q: 'Is general liability required by law?',
        s: "Not generally — but it is required by almost everyone you work with.",
        a: "Landlords, general contractors and most commercial clients will not let you start without a certificate of insurance naming them.",
      },
      {
        q: 'Is general liability the same as a BOP?',
        s: "No.",
        a: "A Business Owners Policy bundles general liability with commercial property, usually at a better combined price. If you have a premises and contents to insure, a BOP is often the smarter structure.",
      },
      {
        q: 'Does it cover my work once the job is finished?',
        s: "Yes, that is what completed operations coverage is for.",
        a: "It responds to injury or damage caused by your completed work — which is exactly the exposure contractors carry for years after a job.",
      },
    ],
  },
  {
    slug: 'bop',
    hub: 'business-insurance',
    name: 'Business Owners Policy (BOP)',
    h1: 'Business Owners Policy (BOP)',
    metaTitle: 'Business Owners Policy (BOP) | Kansas City | BIG',
    metaDescription:
      'A Business Owners Policy bundles general liability with commercial property for small and mid-sized Kansas City businesses.',
    blurb:
      'General liability and commercial property in one package, priced for small and mid-sized businesses.',
    form: 'business',
    source: 'site:business-insurance',
    covers: [
      'General liability',
      'Commercial property — building and contents',
      'Business income and extra expense',
      'Equipment breakdown',
      'Signs, glass and outdoor property',
    ],
    searchIntent: 'business owners policy Kansas City',
    faq: [
      {
        q: 'Who is a BOP right for?',
        s: "Most small and mid-sized businesses with a premises, contents and modest liability exposure — offices, retailers, restaurants, salons and many contractors.",
        a: "Larger or unusual risks often need a custom package instead.",
      },
      {
        q: 'Can I add coverage to a BOP later?',
        s: "Yes.",
        a: "Cyber, employment practices liability, commercial auto and umbrella are commonly layered on top as the business grows.",
      },
      {
        q: 'Is a BOP always cheaper than separate policies?',
        s: "Usually, but not automatically.",
        a: "We quote it both ways rather than assuming — that is the advantage of working with an independent agency.",
      },
    ],
  },
  {
    slug: 'commercial-property',
    hub: 'business-insurance',
    name: 'Commercial Property Insurance',
    h1: 'Commercial Property Insurance',
    metaTitle: 'Commercial Property Insurance | Kansas City | BIG',
    metaDescription:
      'Commercial property insurance for buildings, contents, inventory and business income across the Kansas City metro.',
    blurb: 'The building, the contents, the inventory — and the income you lose if they go.',
    form: 'business',
    source: 'site:business-insurance',
    covers: [
      'Buildings you own or lease',
      'Contents, furniture, fixtures and equipment',
      'Inventory and stock',
      'Business income and extra expense',
      'Improvements and betterments',
    ],
    searchIntent: 'commercial property insurance Kansas City',
    faq: [
      {
        q: 'I lease my space. Do I still need property coverage?',
        s: "Yes.",
        a: "Your landlord insures the building, not your contents, equipment or leasehold improvements — and most leases make you contractually responsible for them.",
      },
      {
        q: 'What is business income coverage?',
        s: "It replaces the profit you would have earned, and pays continuing expenses, while your premises are unusable after a covered loss.",
        a: "Without it, a fire can end a business that survived the damage itself.",
      },
      {
        q: 'Should I insure at market value or replacement cost?',
        s: "Replacement cost, in almost every case.",
        a: "Market value factors in land and depreciation, so it leaves you short at exactly the moment you need to rebuild.",
      },
    ],
  },
  {
    slug: 'commercial-auto',
    hub: 'business-insurance',
    name: 'Commercial Auto Insurance',
    h1: 'Commercial Auto Insurance',
    metaTitle: 'Commercial Auto Insurance | Kansas City | BIG',
    metaDescription:
      'Commercial auto insurance for owned, leased, hired and employee-owned vehicles used in business across the Kansas City metro.',
    blurb:
      'Any vehicle used for work — owned, leased, hired, or your employees\u2019 own cars.',
    form: 'business',
    source: 'site:business-insurance',
    covers: [
      'Owned and leased vehicles',
      'Hired and non-owned auto',
      'Employee-owned vehicles used for work',
      'Liability, collision and comprehensive',
      'Cargo and towing',
    ],
    searchIntent: 'commercial auto insurance Kansas City',
    faq: [
      {
        q: 'Does a personal auto policy cover business use?',
        s: "Usually not, or not adequately.",
        a: "Personal policies commonly exclude business use, and if an employee is driving their own car on your behalf, the exposure lands on the business. Hired and non-owned coverage is how you close that gap.",
      },
      {
        q: 'What is hired and non-owned auto coverage?',
        s: "It covers the business when employees drive rental cars or their own vehicles for work.",
        a: "It is one of the most commonly missing coverages we find, and one of the cheapest to add.",
      },
      {
        q: 'Do I need commercial plates to get commercial auto insurance?',
        s: "Not necessarily — the coverage follows the use, not the plate.",
        a: "We look at how the vehicles are actually used and title them appropriately.",
      },
    ],
  },
  {
    slug: 'workers-compensation',
    hub: 'business-insurance',
    name: "Workers' Compensation",
    h1: "Workers' Compensation Insurance",
    metaTitle: "Workers' Compensation Insurance | MO & KS | BIG",
    metaDescription:
      "Workers' compensation insurance for Kansas City metro employers. Medical costs, lost wages and employer liability cover.",
    blurb:
      'Required once you have employees, and the only policy that covers a workplace injury without a lawsuit.',
    form: 'business',
    source: 'site:business-insurance',
    covers: [
      'Medical treatment for work-related injury or illness',
      'Replacement of lost wages',
      'Employer liability',
      'Return-to-work and rehabilitation support',
      'Coverage in line with Missouri and Kansas requirements',
    ],
    searchIntent: 'workers compensation insurance Missouri',
    faq: [
      {
        q: 'Is workers\u2019 compensation required in Missouri and Kansas?',
        s: "Yes, once you have employees — though the thresholds and rules differ slightly between the two states.",
        a: "Because the metro spans both, we check your obligations against where your employees actually work.",
      },
      {
        q: 'Are subcontractors covered?',
        s: "Generally only if they are on your payroll.",
        a: "Uninsured subcontractors can be treated as your employees at audit time, and that produces an unexpected bill. We help you collect certificates up front instead.",
      },
      {
        q: 'What happens if I misreport payroll?',
        s: "The carrier audits at year end and adjusts the premium, sometimes significantly.",
        a: "Reporting accurately through the year avoids the surprise.",
      },
    ],
  },
  {
    slug: 'professional-liability-eo',
    hub: 'business-insurance',
    name: 'Professional Liability & E&O',
    h1: 'Professional Liability & Errors and Omissions',
    metaTitle: 'Professional Liability & E&O | Kansas City | BIG',
    metaDescription:
      'Professional liability and errors and omissions insurance for Kansas City professionals. Defence costs and claims from advice.',
    blurb:
      'For claims that you gave bad advice or missed something — not that anyone got hurt.',
    form: 'business',
    source: 'site:business-insurance',
    covers: [
      'Negligent acts, errors and omissions',
      'Failure to deliver a service as promised',
      'Defence costs, which are often the larger number',
      'Claims arising from advice and professional judgement',
      'Prior-acts cover, where available',
    ],
    searchIntent: 'errors and omissions insurance Kansas City',
    faq: [
      {
        q: 'How is E&O different from general liability?',
        s: "General liability responds to injury and physical damage.",
        a: "E&O responds to financial loss caused by your advice or a service you failed to perform. A consultant or designer can be sued without anyone being hurt, and general liability will not answer it.",
      },
      {
        q: 'Does it cover defence costs?',
        s: "Yes, and this matters more than people realise — defending a professional claim frequently costs more than settling it.",
        a: "We check whether the policy pays defence inside or outside the limit, because the difference is substantial.",
      },
      {
        q: 'Are prior acts covered?',
        s: "Sometimes, depending on the carrier and your history.",
        a: "It is one of the first things we establish, because a claim rarely arrives in the same year as the work that caused it.",
      },
    ],
  },
  {
    slug: 'cyber-epli-do',
    hub: 'business-insurance',
    name: 'Cyber Liability, EPLI & D&O',
    h1: 'Cyber Liability, Employment Practices & Directors and Officers',
    metaTitle: 'Cyber Liability, EPLI & D&O Insurance | Kansas City | BIG',
    metaDescription:
      'Cyber liability, employment practices liability and directors and officers cover for Kansas City businesses. Three key exposures.',
    blurb:
      'Three exposures with no general-liability answer: a data breach, an employment claim, and a claim against your decisions.',
    form: 'business',
    source: 'site:business-insurance',
    covers: [
      'Cyber — data breach, ransomware, notification costs, business interruption, social engineering',
      'EPLI — discrimination, harassment, wrongful termination and retaliation claims',
      'D&O — claims against directors and officers for decisions made in that role',
      'Regulatory investigation costs',
    ],
    searchIntent: 'cyber liability insurance Kansas City',
    faq: [
      {
        q: 'Why are these three on one page?',
        s: "They are the same conversation — management and operational exposures that a general liability policy excludes.",
        a: "Each has its own page-length of detail, but buyers almost always weigh them together. Splitting them into three thin pages would serve nobody.",
      },
      {
        q: 'We are small. Does cyber really apply to us?',
        s: "Yes.",
        a: "Automated attacks do not target size, they target opportunity — and small businesses are common victims precisely because they are assumed to be unprepared. Notification and recovery costs arrive whether or not you could have prevented the breach.",
      },
      {
        q: 'Does EPLI cover a claim from a former employee?',
        s: "That is exactly what it is for.",
        a: "Employment claims most often come from former employees, so the cover is written to respond after the relationship has ended.",
      },
    ],
  },
  {
    slug: 'commercial-umbrella',
    hub: 'business-insurance',
    name: 'Commercial Umbrella Insurance',
    h1: 'Commercial Umbrella Insurance',
    metaTitle: 'Commercial Umbrella Insurance | Kansas City | BIG',
    metaDescription:
      'Commercial umbrella liability above your general liability, auto and employer liability limits. Protect the business itself.',
    blurb: 'Liability limits above your underlying policies, for the claim that outruns them all.',
    form: 'business',
    source: 'site:business-insurance',
    covers: [
      'Liability above general liability, auto and employer liability limits',
      'Bodily injury and property damage',
      'Personal and advertising injury',
      'Additional limits for contractual exposure',
    ],
    searchIntent: 'commercial umbrella insurance Kansas City',
    faq: [
      {
        q: 'When does a commercial umbrella make sense?',
        s: "When a single serious claim could exceed your underlying limits and reach the business itself — which is most businesses with employees, vehicles, or a premises clients visit.",
        a: "The umbrella sits above, not instead of, your other liability policies.",
      },
      {
        q: 'What limits do I need underneath?',
        s: "Carriers set minimum underlying limits, and the umbrella only responds once those are used.",
        a: "We review what you already carry before quoting, so the structure actually works at claim time.",
      },
      {
        q: 'Is it expensive?',
        s: "It is usually one of the least expensive policies you can buy per dollar of protection, because it only responds after the underlying cover is exhausted.",
        a: 'It is usually one of the least expensive policies you can buy per dollar of protection, because it only responds after the underlying cover is exhausted. The premium stays low precisely because the umbrella is a second layer, not the first.',
      },
    ],
  },
  {
    slug: 'inland-marine',
    hub: 'business-insurance',
    name: 'Inland Marine & Equipment Coverage',
    h1: 'Inland Marine & Equipment Coverage',
    metaTitle: 'Inland Marine & Equipment Insurance | Kansas City | BIG',
    metaDescription:
      'Inland marine coverage for tools, equipment and goods in transit — property that moves, which a property policy will not follow.',
    blurb:
      'Tools, equipment and goods in transit — property that moves, which a property policy will not follow.',
    form: 'business',
    source: 'site:business-insurance',
    covers: [
      'Contractors\u2019 tools and equipment',
      'Property in transit, owned or on consignment',
      'Equipment you lease or rent out',
      'Installation and builder\u2019s risk floaters',
      'Mobile equipment and scheduled items',
    ],
    searchIntent: 'inland marine insurance Kansas City',
    faq: [
      {
        q: 'Why does my property policy not cover my tools?',
        s: "Because commercial property policies insure property at a fixed location.",
        a: "The moment your tools are in a truck, on a job site or in transit, they are outside that. Inland marine exists to follow the property instead.",
      },
      {
        q: 'Does it cover equipment I rent to others?',
        s: "It can, with the right endorsement or scheduled listing.",
        a: "We confirm what leaves your premises and how, because rented equipment is a distinct exposure.",
      },
      {
        q: 'Is a separate limit needed for high-value items?',
        s: "Often yes.",
        a: "Items above a threshold are scheduled individually, which also removes the deductible on those items in most cases.",
      },
    ],
  },
  {
    slug: 'builders-risk',
    hub: 'business-insurance',
    name: 'Builders Risk Insurance',
    h1: 'Builders Risk Insurance',
    metaTitle: 'Builders Risk Insurance | Kansas City | BIG',
    metaDescription:
      'Builders risk insurance for construction and renovation projects, covering the structure while it is being built.',
    blurb: 'The structure while it is being built, for the period nothing else will insure it.',
    form: 'business',
    source: 'site:business-insurance',
    covers: [
      'The structure during construction',
      'Materials on site and in transit',
      'Materials stored off site',
      'Soft costs, where included',
      'Renovations to an existing building',
    ],
    searchIntent: 'builders risk insurance Kansas City',
    faq: [
      {
        q: 'Who buys builders risk — the owner or the contractor?',
        s: "It depends on the contract, and getting it wrong leaves a gap.",
        a: "The construction agreement should state it explicitly; we review it with you so the responsibility is clear before work starts.",
      },
      {
        q: 'Does it cover a renovation, or only new builds?',
        s: "Both.",
        a: "Renovations and additions typically need it too, because the existing property policy usually restricts cover while the building is under construction.",
      },
      {
        q: 'When does the cover end?',
        s: "At completion, occupancy, or the policy expiry — whichever comes first.",
        a: "We diarise the completion date so the permanent property policy starts before this one stops.",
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
        s: "Yes — general liability, tools and equipment, commercial auto and workers\u2019 compensation are the four policies contractors most often need together, and we can structure them as one programme.",
        a: 'General liability, tools and equipment, commercial auto and workers\u2019 compensation are the four policies contractors most often need together, and we can structure them as one programme. We also match the cover to the trade, because a roofer and an electrician do not carry the same exposure.',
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
      'Guidance on enrolment windows',
    ],
    searchIntent: 'medicare insurance Kansas City',
    faq: [
      {
        q: 'When should I start looking at Medicare?',
        s: "Several months before you turn 65, because your initial enrolment window is time-limited and the choices you make then affect your options later.",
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
    slug: 'medicare-consultation',
    hub: 'life-insurance',
    name: 'Free Medicare Consultation',
    h1: 'Free Medicare Consultation',
    metaTitle: 'Free Medicare Consultation | Midwest Medicare | BIG',
    metaDescription:
      'Book a free, no obligation Medicare consultation by phone, Zoom or in person through our partner Midwest Medicare. Plain answers, no pressure.',
    blurb:
      'A free conversation with a licensed Medicare advisor, before you enroll rather than after.',
    areaLine:
      'Free Medicare appointments by phone, Zoom or email through our partner Midwest Medicare. Their in person help centers are in the St. Louis area.',
    form: 'personal',
    source: 'jotform Medicare consultation forms (Bret) + midwestmedicare.com, checked 2026-11-29',
    covers: [
      'Free, no obligation appointments by phone, Zoom, email or in person',
      'Help understanding when and how to enroll in Medicare',
      'Comparing Medicare Advantage, Medicare Supplement (Medigap) and Part D drug plans',
      'Plan guidance based on your doctors, your prescriptions and your needs',
      'Annual plan reviews when enrollment opens',
    ],
    searchIntent: 'free Medicare consultation',
    faq: [
      {
        q: 'What is a Medicare consultation?',
        s: 'A conversation with a licensed Medicare advisor about your coverage options.',
        a: 'Our partner Midwest Medicare says its guidance is based on your doctors, your prescriptions and your individual needs, and that appointments carry no obligation.',
      },
      {
        q: 'Does a Medicare consultation cost anything?',
        s: 'Midwest Medicare says its service is free to people with Medicare.',
        a: 'They state that beneficiaries are never charged a fee. It is fair to ask any advisor how they are paid before you decide.',
      },
      {
        q: 'Can I meet by phone, video or in person?',
        s: 'Yes. Midwest Medicare offers in person, Zoom, phone and email appointments.',
        a: 'Their in person Medicare Help Centers are in St. Peters and in South County, St. Louis, Missouri, so they are not local to Kansas City. If you would like to meet face to face near Lee\'s Summit, our Medicare page lists a local partner.',
      },
      {
        q: 'When should I sign up for Medicare?',
        s: 'Your Initial Enrollment Period is a seven month window around your 65th birthday.',
        a: 'Missing it can lead to late fees and gaps in coverage. If you or your spouse still works and has health coverage through that job, you may not need to sign up right away. It depends on the size of the employer, so ask before you decide.',
      },
      {
        q: 'What is a Scope of Appointment?',
        s: 'A record of what you agree to discuss before a scheduled Medicare sales appointment.',
        a: 'Federal Medicare marketing rules require the advisor to agree on and record it with you at least 48 hours ahead, with exceptions such as walk ins and the last days of an enrollment period. The advisor\'s agency keeps that record. We never collect it on this website.',
      },
      {
        q: 'Who signs me up for Original Medicare?',
        s: 'Social Security handles enrollment in Medicare Parts A and B.',
        a: 'You can sign up at ssa.gov/medicare, by calling 1-800-772-1213, or at a Social Security office. A Medicare advisor can help with that step and with choosing a Medicare Advantage, Part D or Medigap plan.',
      },
      {
        q: 'Is Medicare Advantage the same as a Medigap policy?',
        s: 'No, and you cannot have both at once.',
        a: 'A Medicare Advantage plan bundles Parts A and B, usually with drug coverage. A Medigap policy only works with Original Medicare.',
      },
      {
        q: 'Where can I get help that is not tied to a plan?',
        s: 'Your State Health Insurance Assistance Program (SHIP) gives free one on one Medicare counseling.',
        a: 'You can also use Medicare.gov or call 1-800-MEDICARE (1-800-633-4227). We recommend comparing what any advisor tells you with those sources.',
      },
      {
        q: 'Do your partners offer every Medicare plan?',
        s: 'No advisor can be assumed to offer every plan in every area.',
        a: 'We do not sell or enroll anyone in Medicare plans on this website. For information on all of your options, contact Medicare.gov, 1-800-MEDICARE or your local SHIP.',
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
    slug: 'surety-bonds',
    hub: 'specialty',
    name: 'Surety Bonds',
    h1: 'Surety Bonds',
    metaTitle: 'Surety Bonds in Missouri & Kansas | Kansas City | BIG',
    metaDescription:
      'Surety bonds for Kansas City contractors and businesses. Licence, permit, performance, payment and court bonds.',
    blurb:
      'Licence, permit, performance and court bonds — required before you can bid or open, not after.',
    form: 'business',
    source: 'site:bio + carrier assets (CANA Surety, AON Edge)',
    covers: [
      'Licence and permit bonds',
      'Performance and payment bonds',
      'Bid bonds',
      'Court and probate bonds',
      'Notary and fidelity bonds',
    ],
    searchIntent: 'surety bonds Kansas City',
    faq: [
      {
        q: 'How is a surety bond different from insurance?',
        s: "An insurance policy transfers risk; a surety bond is a guarantee that you will perform.",
        a: "You remain liable to repay the surety if a claim is paid, which is why underwriting focuses on your financial strength rather than the risk itself.",
      },
      {
        q: 'How long does it take to get a bond?',
        s: "Simple licence and permit bonds can be issued the same day.",
        a: "Performance bonds for larger contracts need financial statements and take longer, especially the first time.",
      },
      {
        q: 'Will I need to pledge collateral?',
        s: "Often not for smaller bonds, once the surety knows you.",
        a: "Larger performance bonds may require indemnity or collateral depending on your financial position.",
      },
    ],
  },
  {
    slug: 'travel',
    hub: 'specialty',
    name: 'Travel Insurance',
    h1: 'Travel Insurance',
    metaTitle: 'Travel Insurance | Kansas City Metro | BIG',
    metaDescription:
      'Travel insurance for Kansas City metro travelers. Compare plans for trip cancellation, emergency medical and evacuation cover, and buy online.',
    blurb:
      'Trip cancellation, medical and evacuation cover — for when something goes wrong far from home.',
    form: 'personal',
    source: 'site:homepage extras',
    covers: [
      'Trip cancellation and interruption',
      'Emergency medical and dental',
      'Emergency evacuation and repatriation',
      'Baggage and personal effects',
      'Travel delay',
    ],
    searchIntent: 'travel insurance Kansas City',
    faq: [
      {
        q: 'Is travel insurance worth it?',
        s: "For any trip with meaningful prepaid cost, or any destination where your health plan will not follow you, yes.",
        a: "The medical and evacuation element is the part people most often need and least often expect.",
      },
      {
        q: 'Does my health insurance cover me abroad?',
        s: "Rarely in the way people assume.",
        a: "Medicare does not cover care outside the United States, and many private plans limit or exclude it. That gap is what travel medical cover fills.",
      },
      {
        q: 'When should I buy it?',
        s: "When you make your first trip payment.",
        a: "Some benefits, particularly cancellation for a pre-existing condition, depend on buying within a set window of that first deposit.",
      },
    ],
  },
  {
    slug: 'pet',
    hub: 'specialty',
    name: 'Pet Insurance',
    h1: 'Pet Insurance',
    metaTitle: 'Pet Insurance | Kansas City Metro | BIG',
    metaDescription:
      'Pet insurance for Kansas City metro owners. Accidents, illness, hereditary conditions and optional wellness cover.',
    blurb:
      'So that a vet bill is never the reason a treatable condition goes untreated.',
    form: 'personal',
    source: 'site:homepage extras',
    covers: [
      'Accidents and injuries',
      'Illnesses and hereditary conditions',
      'Diagnostics, surgery and hospitalisation',
      'Optional wellness and routine care',
      'Prescription medication',
    ],
    searchIntent: 'pet insurance Kansas City',
    faq: [
      {
        q: 'Is pet insurance worth the monthly cost?',
        s: "It depends on your tolerance for an unexpected bill.",
        a: "A single emergency surgery commonly runs into four figures, and the value of the cover is that the decision at that moment becomes a medical one rather than a financial one.",
      },
      {
        q: 'Does it cover pre-existing conditions?',
        s: "Generally no, which is why enrolling while your pet is young and healthy matters.",
        a: "Conditions that appear after enrolment are typically covered; ones that existed before are not.",
      },
      {
        q: 'Does it cover routine care?',
        s: "Basic policies cover accidents and illness.",
        a: "Wellness and routine care is usually an optional add-on, and whether it is worth it depends on how much routine care your pet needs.",
      },
    ],
  },
  {
    slug: 'device-protection',
    hub: 'specialty',
    name: 'Device Protection',
    h1: 'Device Protection',
    metaTitle: 'Device Protection Insurance | Kansas City | BIG',
    metaDescription:
      'Device protection for phones, tablets and laptops. Accidental damage, breakdown and theft cover without a carrier plan.',
    blurb:
      'Phones, tablets and laptops — accidental damage and breakdown, without a carrier plan.',
    form: 'personal',
    source: 'site:homepage extras',
    covers: [
      'Accidental damage and drops',
      'Mechanical breakdown outside warranty',
      'Theft',
      'Liquid damage',
      'Repair or replacement',
    ],
    searchIntent: 'device protection insurance',
    faq: [
      {
        q: 'How is this different from my phone carrier\u2019s plan?',
        s: "It is a separate policy, so it is not tied to staying with one network and it can cover several devices under one arrangement.",
        a: "Carrier plans also vary a lot in what they actually pay out.",
      },
      {
        q: 'Does it cover a lost phone?',
        s: "Loss and theft are usually covered, sometimes as an optional extension.",
        a: "We confirm which before you buy, because the definitions differ between carriers.",
      },
      {
        q: 'Is there a deductible?',
        s: "Usually yes, per claim.",
        a: "We tell you the figure up front so you can weigh it against the cost of the device.",
      },
    ],
  },
  {
    slug: 'sola-wind-hail',
    hub: 'specialty',
    name: 'Sola Wind & Hail Coverage',
    h1: 'Sola Wind & Hail Coverage',
    metaTitle: 'Wind & Hail Insurance Coverage | Kansas City | BIG',
    metaDescription:
      'Specialist wind and hail coverage through Sola for Kansas City metro properties that standard carriers restrict or surcharge.',
    blurb:
      'Specialist wind and hail cover for roofs and properties standard carriers restrict or surcharge.',
    form: 'personal',
    source: 'site:homepage extras',
    covers: [
      'Wind and hail damage to roofs',
      'Properties standard carriers decline or surcharge',
      'Cosmetic damage provisions explained clearly',
      'Higher and lower deductible options',
    ],
    searchIntent: 'wind and hail insurance coverage',
    faq: [
      {
        q: 'Why would I need specialist wind and hail cover?',
        s: "Because the Kansas City metro sits in a hail-exposed region, and after a claim or two a standard carrier may raise the deductible, restrict roof cover, or decline to renew.",
        a: "A specialist market is built for exactly that situation.",
      },
      {
        q: 'What is a cosmetic damage exclusion?',
        s: "It means the policy will not pay to replace a roof that still performs its function, even though it looks marked.",
        a: "This is one of the most important terms in a wind and hail policy, and we read it out to you rather than leaving it in the small print.",
      },
      {
        q: 'Can I keep my existing policy and add this?',
        s: "Sometimes.",
        a: "The right structure depends on what your current carrier has already restricted. We review the existing policy first and tell you honestly whether a change is worth making.",
      },
    ],
  },
  {
    slug: 'premium-lock',
    hub: 'specialty',
    name: 'Premium Lock',
    h1: 'Premium Lock',
    metaTitle: 'Premium Lock for Home & Auto | Kansas City | BIG',
    metaDescription:
      'Premium Lock rate protection for Kansas City metro policyholders, now for home and auto, so a renewal increase does not arrive unannounced.',
    blurb:
      'Rate protection for home and auto, so a renewal increase does not arrive unannounced.',
    form: 'personal',
    source: 'site:homepage extras',
    covers: [
      'Protection against unexpected renewal increases',
      'Premium Lock for auto, new for 2026',
      'Terms and eligibility confirmed in writing before you commit',
      'Reviewed annually alongside your other policies',
    ],
    searchIntent: 'premium lock insurance rate protection',
    newsLink: '/blog/premium-lock-for-auto',
    newsLabel: 'Read the announcement: Premium Lock for Auto is here',
    faq: [
      {
        q: 'What does Premium Lock actually do?',
        s: "It is a rate-protection product designed to keep your premium predictable at renewal.",
        a: "The exact terms and eligibility depend on the carrier, and we confirm them in writing before you commit rather than describing them loosely.",
      },
      {
        q: 'Does Premium Lock cover auto?',
        s: "Yes.",
        a: "Premium Lock for Auto launched in October 2026: available in all 50 states with any admitted lines carrier, on 6- or 12-month policies, creating 3 years of pricing predictability. The average American already pays more to insure their car than their home, so auto is where the guarantee matters most. Quotes come through the Premium Lock portal.",
      },
      {
        q: 'Does it mean my premium can never change?',
        s: "No product can promise that indefinitely — taxes, fees and changes you make to the policy can still affect it.",
        a: "What it addresses is the carrier-initiated increase at renewal. We are precise about this because the difference matters.",
      },
      {
        q: 'Is it available on every policy?',
        s: "No.",
        a: "Availability depends on the carrier and the line of business. We check eligibility against your actual policies before recommending it.",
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
      "Bret Ballentine is your local Farmers agent in Downtown Lee's Summit and the Kansas City Northland. We quote Farmers directly, and we compare it with 50+ other carriers so you know it is the right fit.",
    form: 'personal',
    source: 'site:life-insurance + Farmers agent listing',
    covers: [
      'Farmers home, auto, renters, condo, life and business insurance',
      "Two local offices: 16 SE 3rd St in Lee's Summit and 200 NE 91 St in the Kansas City Northland",
      'Compared against 50+ other carriers before you decide',
      'Local service from a Farmers-appointed agent, not a call centre',
    ],
    searchIntent: 'Farmers Insurance agent Kansas City',
    faq: [
      {
        q: "Is there a Farmers insurance agent in Lee's Summit?",
        s: "Yes. Bret Ballentine is an appointed Farmers agent at 16 SE 3rd St in Downtown Lee's Summit, with a second office at 200 NE 91 St in the Kansas City Northland.",
        a: "You can call (816) 868-1787, walk in during business hours, or start a quote online. Farmers also publishes an official page for each office, linked at the top of this page.",
      },
      {
        q: 'Which Farmers products can you quote?',
        s: "Auto, home, renters, condo, life and business insurance, the products listed on Bret's Farmers agent page.",
        a: "Availability depends on your details and where you live, and we confirm it before recommending anything. If another carrier fits better, we say so.",
      },
      {
        q: 'Are you a Farmers agency or an independent agency?',
        s: "Both, and it works in your favour.",
        a: "We are a Farmers-appointed agency, and we also hold appointments with a wider panel of carriers. That means we can quote Farmers directly and still tell you honestly when another carrier fits better.",
      },
      {
        q: 'Should I buy Farmers because you are a Farmers agency?',
        s: "Only if it is the right answer for you.",
        a: "Our job is to compare, not to steer. Where Farmers is competitive we will say so plainly, and where it is not we will show you what is.",
      },
      {
        q: 'Can I keep my existing Farmers policy and just move it to you?',
        s: "In most cases yes, and you keep the continuity of cover.",
        a: "Bring your declarations page and we will review it before anything changes.",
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
    'Surety bonds, travel, pet, device protection, wind and hail, premium lock and Farmers products — specialty coverage from a Kansas City metro independent agency.',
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
