/**
 * Carrier facts: the only place page copy may take a carrier fact from.
 *
 * WHERE THE FACTS COME FROM
 * Each fact is read from the carrier's OWN public website (the `source` address) and
 * rewritten in our own words. Never copy the carrier's sentences. The research behind
 * these rows is in research/carrier-facts/ and research/crawl/.
 *
 * WHAT A FACT MEANS
 * A row says "this carrier's own site names this product." It does NOT say the agency
 * places the product, that it is sold in Missouri or Kansas, or that any client
 * qualifies. Pages therefore say "carriers on our panel that publicly offer X" and
 * never "appointed with" or "we can get you." Every carrier on the site is appointed
 * or a partner (the client's statement, 2026-12-08), but which line is placed with
 * which carrier is confirmed by Bret per page before launch.
 *
 * NEVER STORE here: rates, discounts, commissions, "save up to" figures, agent only
 * underwriting rules, or anything from internal carrier manuals.
 *
 * Keep each `note` under 25 words, plain, with no marketing boasts. `state` is only
 * what the carrier's page says about states; write 'not stated' otherwise. A carrier
 * named on a page must exist here for that line, with a source. The build checks it
 * (scripts/verify-carrier-content.mjs).
 */

/** When the facts below were last read. Shown on every page that uses them. */
export const FACTS_CHECKED = { iso: '2026-12-10', label: 'December 2026' };

/**
 * Draft disclaimer. The client or their compliance contact supplies the final wording.
 * Until then this ships as a draft and the build prints a notice (it does not fail).
 */
export const COVERAGE_DISCLAIMER = {
  status: 'draft',
  text: 'This page gives general information about insurance. It is not a policy or an offer of coverage. Carriers and products named may not be available in every state or to every applicant, and coverage is subject to underwriting. Carrier facts come from each carrier\u2019s public website and were last checked on the date shown. Your policy controls what is covered.',
};

/**
 * How the agency describes its position on carrier directory pages. It follows the
 * client's rule: say we place with carriers directly or through partners, never that
 * we are appointed with one named carrier, and never state a carrier count here.
 */
export const AGENCY_POSITION =
  'Our office is a Farmers agency, and we also place cover with other carriers on our panel, directly or through partners. That lets us quote Farmers and tell you when another carrier fits better.';

export const CARRIER_FACTS = {
  farmers: {
    lines: {
      auto: {
        note: 'Offers auto insurance, with its own Missouri and Kansas pages that list each state’s minimum requirements.',
        state: 'Says products, features and discounts may not be available in every state.',
        source: 'https://www.farmers.com/auto/',
      },
      home: {
        note: 'Has homeowners insurance, with its own Missouri and Kansas home insurance pages.',
        state: 'Says not all products and discounts are available in every state.',
        source: 'https://www.farmers.com/home/homeowners/',
      },
      umbrella: {
        note: 'Offers personal umbrella cover. Says you need auto and home or renters cover to buy it. It can write the umbrella when only your auto is with Farmers, if another carrier supplies the underlying policy.',
        state: 'not stated',
        source: 'https://www.farmers.com/umbrella/',
      },
      flood: {
        note: 'Offers flood cover backed by the federal program.',
        state: 'Says it is available in all 50 states.',
        source: 'https://www.farmers.com/home/flood/',
      },
      'motorcycle-rv-boat': {
        note: 'Has motorcycle, and boat and watercraft pages.',
        state: 'Says not all products and discounts are available in every state.',
        source: 'https://www.farmers.com/motorcycle/',
      },
      'industry-real-estate': {
        note: 'Has a commercial real estate page for owners of buildings such as strip malls, office buildings and warehouses.',
        state: 'not stated',
        source: 'https://www.farmers.com/business/industry/commercial-real-estate/',
      },
      'general-liability': {
        note: 'Has a general liability insurance page.',
        state: 'not stated',
        source: 'https://www.farmers.com/business/general-liability-insurance/',
      },
      'commercial-property': {
        note: 'Has a commercial property page.',
        state: 'not stated',
        source: 'https://www.farmers.com/business/property/',
      },
      'commercial-auto': {
        note: 'Has a commercial auto insurance page.',
        state: 'not stated',
        source: 'https://www.farmers.com/business/auto-insurance/',
      },
      'workers-compensation': {
        note: 'Has a workers’ compensation page.',
        state: 'not stated',
        source: 'https://www.farmers.com/business/workers-compensation/',
      },
      'commercial-umbrella': {
        note: 'Has a business umbrella page. Says it can help when a claim goes beyond an underlying commercial policy, such as commercial auto.',
        state: 'not stated',
        source: 'https://www.farmers.com/business/umbrella/',
      },
      renters: {
        note: 'Has renters insurance pages for Missouri and for Kansas, as well as a general renters page.',
        state: 'Has a Missouri page and a Kansas page.',
        source: 'https://www.farmers.com/missouri/renters-insurance/',
      },
      condo: {
        note: 'Has a condo insurance page. Explains an HO-6 policy as cover that goes beyond the association’s policy.',
        state: 'not stated',
        source: 'https://www.farmers.com/home/condo-insurance/',
      },
      landlord: {
        note: 'Has a landlord and rental property insurance page.',
        state: 'not stated',
        source: 'https://www.farmers.com/landlord-rental-properties/',
      },
    },
  },
  aegis: {
    lines: {
      home: {
        note: 'A program administrator. One of its brands lists homeowners, dwelling fire and residential difference in conditions cover.',
        state: 'not stated',
        source: 'https://www.aegisgeneral.com/',
      },
      'industry-farm': {
        note: 'A program administrator. Its agribusiness brand lists irrigation cover, and package, auto and umbrella cover for farm and ranch owners.',
        state: 'not stated',
        source: 'https://www.aegisgeneral.com/',
      },
      'industry-dealers-trucking': {
        note: 'A program administrator. It has brands for commercial trucking, and for dealer and garage cover.',
        state: 'not stated',
        source: 'https://www.aegisgeneral.com/',
      },
      'cyber-epli-do': {
        note: 'A program administrator. Its executive risks brand offers management liability for executives, directors and officers.',
        state: 'not stated',
        source: 'https://www.aegisgeneral.com/',
      },
      'commercial-umbrella': {
        note: 'A program administrator. Its agribusiness brand lists package, auto and umbrella cover for farm and ranch owners.',
        state: 'not stated',
        source: 'https://www.aegisgeneral.com/',
      },
    },
  },
  aig: {
    lines: {
      'industry-faith-nonprofit': {
        note: 'Has management liability cover for the leaders of private and nonprofit organizations.',
        state: 'not stated',
        source: 'https://www.aig.com/home/risk-solutions/business/management-and-professional-liability/private-and-non-profit-management-liability',
      },
      'commercial-property': {
        note: 'Lists commercial property in its business menu, with retail property and builders risk under it.',
        state: 'not stated',
        source: 'https://www.aig.com/business/insurance/casualty',
      },
      'cyber-epli-do': {
        note: 'Has a directors and officers liability page, and lists cyber and employment practices cover in its menu.',
        state: 'not stated',
        source: 'https://www.aig.com/home/risk-solutions/business/management-and-professional-liability/directors-and-officers-liability',
      },
      'inland-marine': {
        note: 'Lists inland marine in its business menu under specialty risks.',
        state: 'not stated',
        source: 'https://www.aig.com/business/insurance/casualty',
      },
      'builders-risk': {
        note: 'Has a builders risk page under commercial property.',
        state: 'not stated',
        source: 'https://www.aig.com/home/risk-solutions/business/commercial-property/builders-risk',
      },
    },
  },
  allstate: {
    lines: {
      auto: {
        note: 'Has a dedicated auto insurance page.',
        state: 'not stated',
        source: 'https://www.allstate.com/auto-insurance',
      },
      home: {
        note: 'Has a dedicated homeowners insurance page.',
        state: 'not stated',
        source: 'https://www.allstate.com/home-insurance',
      },
      umbrella: {
        note: 'Has a personal umbrella policy page.',
        state: 'not stated',
        source: 'https://www.allstate.com/personal-umbrella-policy',
      },
      flood: {
        note: 'Has a flood insurance page.',
        state: 'not stated',
        source: 'https://www.allstate.com/home-insurance/flood-insurance',
      },
      'valuable-articles': {
        note: 'Has a jewelry insurance page for rings, watches and more.',
        state: 'not stated',
        source: 'https://www.allstate.com/jewelry-insurance',
      },
      'motorcycle-rv-boat': {
        note: 'Has RV and boat pages.',
        state: 'not stated',
        source: 'https://www.allstate.com/rv-insurance',
      },
      'commercial-auto': {
        note: 'Has a commercial auto coverage page.',
        state: 'not stated',
        source: 'https://www.allstate.com/business-insurance/commercial-auto-coverage',
      },
      renters: {
        note: 'Has a renters insurance page.',
        state: 'not stated',
        source: 'https://www.allstate.com/renters-insurance',
      },
      condo: {
        note: 'Has a condo insurance page.',
        state: 'not stated',
        source: 'https://www.allstate.com/condo-insurance',
      },
      landlord: {
        note: 'Has a landlord insurance page. Lists fair rental income cover for lost rent after a covered loss.',
        state: 'not stated',
        source: 'https://www.allstate.com/landlord-insurance',
      },
    },
  },
  amtrust: {
    lines: {
      'general-liability': {
        note: 'Names general liability in its commercial menu, described as cover for injury and damage to other people.',
        state: 'not stated',
        source: 'https://www.amtrustfinancial.com/request-a-quote',
      },
      bop: {
        note: 'Names a business owners policy and describes it as liability, property and business interruption together.',
        state: 'not stated',
        source: 'https://www.amtrustfinancial.com/request-a-quote',
      },
      'commercial-property': {
        note: 'Names commercial property, described as cover for the building, its contents and lost business income.',
        state: 'not stated',
        source: 'https://www.amtrustfinancial.com/request-a-quote',
      },
      'workers-compensation': {
        note: 'Names workers’ compensation, described as benefits for employees hurt at work.',
        state: 'not stated',
        source: 'https://www.amtrustfinancial.com/request-a-quote',
      },
      'cyber-epli-do': {
        note: 'Names cyber insurance and employment practices liability in its menu.',
        state: 'not stated',
        source: 'https://www.amtrustfinancial.com/',
      },
    },
  },
  'aon-edge': {
    lines: {
      flood: {
        note: 'Private flood programs for homes and businesses, sold through agents.',
        state: 'Its EZ Flood product is not available in Alaska, Washington, D.C., Hawaii or Kentucky.',
        source: 'https://www.aonedge.com/Products/EZ-Flood',
      },
    },
  },
  axa: {
    lines: {
      'general-liability': {
        note: 'Lists general liability for companies based in North America.',
        state: 'not stated',
        source: 'https://axaxl.com/insurance/product-families/casualty',
      },
      'commercial-auto': {
        note: 'Names commercial auto in its mid market cover.',
        state: 'not stated',
        source: 'https://axaxl.com/mid-market/americas',
      },
      'workers-compensation': {
        note: 'Lists U.S. workers’ compensation in its casualty products.',
        state: 'not stated',
        source: 'https://axaxl.com/insurance/product-families/casualty',
      },
      'commercial-umbrella': {
        note: 'Lists umbrella and excess liability in its casualty products.',
        state: 'not stated',
        source: 'https://axaxl.com/insurance/product-families/casualty',
      },
    },
  },
  berkshire: {
    lines: {
      'general-liability': {
        note: 'Lists general liability for small business. The link goes to Berxi, a partner site.',
        state: 'not stated',
        source: 'https://www.bhspecialty.com/us-products/professional-small-commercial/',
      },
      'professional-liability-eo': {
        note: 'Lists errors and omissions insurance for small business. The link goes to Berxi, a partner site.',
        state: 'not stated',
        source: 'https://www.bhspecialty.com/us-products/professional-small-commercial/',
      },
      'builders-risk': {
        note: 'Lists builder’s risk in its products.',
        state: 'not stated',
        source: 'https://www.bhspecialty.com/us-products/',
      },
    },
  },
  blitz: {
    lines: {
      'general-liability': {
        note: 'Says it offers general liability, package and builder’s risk policies.',
        state: 'not stated',
        source: 'https://www.blitzinsurance.com/',
      },
      'commercial-property': {
        note: 'Names property cover in its programs, such as vacant commercial buildings and restaurants.',
        state: 'not stated',
        source: 'https://www.blitzinsurance.com/products',
      },
      'builders-risk': {
        note: 'Has a builder’s risk product page for new construction and renovation.',
        state: 'not stated',
        source: 'https://www.blitzinsurance.com/products',
      },
    },
  },
  branch: {
    lines: {
      auto: {
        note: 'Sells online. Its Missouri page offers quotes to Missouri residents.',
        state: 'Does not issue policies in California and sells only where licensed.',
        source: 'https://www.ourbranch.com/s/blog/missouri-auto-insurance',
      },
      home: {
        note: 'Sells home insurance online, with auto, renters and umbrella.',
        state: 'Does not issue policies in California and sells only where licensed.',
        source: 'https://www.ourbranch.com/',
      },
      umbrella: {
        note: 'Lists umbrella cover as an add on to its home and auto policies.',
        state: 'Does not issue policies in California and sells only where licensed.',
        source: 'https://www.ourbranch.com/',
      },
      'valuable-articles': {
        note: 'Lists valuables cover for items such as jewelry and watches as an add on to its policies.',
        state: 'Does not issue policies in California and sells only where licensed.',
        source: 'https://www.ourbranch.com/',
      },
    },
  },
  'bristol-west': {
    lines: {
      auto: {
        note: 'A Farmers Insurance Group company. Describes cover for drivers with poor credit, no prior insurance or a DUI.',
        state: 'Says not all policies, discounts and coverages are available in all states.',
        source: 'https://www.bristolwest.com/auto-insurance101',
      },
    },
  },
  btis: {
    lines: {
      'general-liability': {
        note: 'Lists general liability among its products.',
        state: 'not stated',
        source: 'https://marketplace.btisinc.com/products/general-liability/',
      },
      'commercial-auto': {
        note: 'Lists commercial auto among its products.',
        state: 'not stated',
        source: 'https://marketplace.btisinc.com/products/commercial-auto/',
      },
      'workers-compensation': {
        note: 'Lists workers’ comp among its products.',
        state: 'not stated',
        source: 'https://marketplace.btisinc.com/products/workers-comp/',
      },
      'inland-marine': {
        note: 'Lists inland marine among its products.',
        state: 'not stated',
        source: 'https://marketplace.btisinc.com/products/inland-marine/',
      },
      'builders-risk': {
        note: 'Lists builders risk among its products.',
        state: 'not stated',
        source: 'https://marketplace.btisinc.com/products/builders-risk/',
      },
    },
  },
  'cana-surety': {
    lines: {
      'professional-liability-eo': {
        note: 'Offers errors and omissions cover only for notaries, loan signing agents and tax preparers.',
        state: 'not stated',
        source: 'https://www.cnasurety.com/products/errors-and-omissions',
      },
    },
  },
  chubb: {
    lines: {
      auto: {
        note: 'Lists car insurance in its personal products menu, with a separate Classic Cars link.',
        state: 'not stated',
        source: 'https://www.chubb.com/us-en/individuals-families/products/auto-insurance/car-insurance.html',
      },
      home: {
        note: 'Lists homeowners insurance in its personal products menu, next to condos, renters and home equipment cover.',
        state: 'not stated',
        source: 'https://www.chubb.com/us-en/individuals-families/products/home/homeowners-insurance.html',
      },
      'valuable-articles': {
        note: 'Lists jewelry under its valuables products.',
        state: 'not stated',
        source: 'https://www.chubb.com/us-en/individuals-families/products/valuables/jewelry.html',
      },
      'motorcycle-rv-boat': {
        note: 'Lists boats and yachts in its personal products menu.',
        state: 'not stated',
        source: 'https://www.chubb.com/us-en/individuals-families/products/boats-yachts.html',
      },
      'workers-compensation': {
        note: 'Has a workers’ compensation page.',
        state: 'not stated',
        source: 'https://www.chubb.com/us-en/business-insurance/workers-compensation.html',
      },
      'professional-liability-eo': {
        note: 'Has a professional liability page.',
        state: 'not stated',
        source: 'https://www.chubb.com/us-en/business-insurance/professional-liability.html',
      },
      'cyber-epli-do': {
        note: 'Names cyber and management liability in its business products menu.',
        state: 'not stated',
        source: 'https://www.chubb.com/us-en/business-insurance/products.html',
      },
      condo: {
        note: 'Names condos and co-ops in its home insurance menu.',
        state: 'not stated',
        source: 'https://www.chubb.com/us-en/individuals-families/products/home.html',
      },
    },
  },
  clearcover: {
    lines: {
      auto: {
        note: 'Sells car insurance online. The pages we could read name auto only.',
        state: 'not stated',
        source: 'https://clearcover.com/',
      },
    },
  },
  cna: {
    lines: {
      'general-liability': {
        note: 'Lists general liability in its product index.',
        state: 'not stated',
        source: 'https://www.cna.com/products/all',
      },
      bop: {
        note: 'Lists CNA Connect, a small business owners policy.',
        state: 'not stated',
        source: 'https://www.cna.com/products/all',
      },
      'commercial-property': {
        note: 'Lists property and a commercial package in its product index.',
        state: 'not stated',
        source: 'https://www.cna.com/products/all',
      },
      'commercial-auto': {
        note: 'Lists commercial auto in its product index.',
        state: 'not stated',
        source: 'https://www.cna.com/products/all',
      },
      'workers-compensation': {
        note: 'Lists workers’ compensation in its product index.',
        state: 'not stated',
        source: 'https://www.cna.com/products/all',
      },
      'professional-liability-eo': {
        note: 'Lists management and professional liability in its product index.',
        state: 'not stated',
        source: 'https://www.cna.com/products/all',
      },
      'cyber-epli-do': {
        note: 'Lists cyber and management liability in its product index.',
        state: 'not stated',
        source: 'https://www.cna.com/products/all',
      },
      'commercial-umbrella': {
        note: 'Lists umbrella and excess casualty in its product index.',
        state: 'not stated',
        source: 'https://www.cna.com/products/all',
      },
      'inland-marine': {
        note: 'Has a marine page with an inland marine section for floaters and contractors’ equipment.',
        state: 'not stated',
        source: 'https://www.cna.com/products/marine',
      },
      'builders-risk': {
        note: 'Names builders risk in its marine products.',
        state: 'not stated',
        source: 'https://www.cna.com/products/marine',
      },
    },
  },
  emc: {
    lines: {
      'industry-contractors': {
        note: 'Has a contractors page for contracting businesses. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/contractors',
      },
      'industry-restaurants-retail': {
        note: 'Has a retail insurance page. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/retail-insurance',
      },
      'industry-manufacturing': {
        note: 'Has a manufacturer insurance page for industrial companies. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/manufacturing-insurance',
      },
      'industry-dealers-trucking': {
        note: 'Has a program for boat dealers, including trailer dealers, marine supply stores and outboard motor dealers. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/boat-dealers',
      },
      'general-liability': {
        note: 'Has a general liability page. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/general-liability-insurance',
      },
      bop: {
        note: 'Has a business owners policy page. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/business-owners-policy',
      },
      'commercial-property': {
        note: 'Has a commercial property insurance page. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/commercial-property-insurance',
      },
      'commercial-auto': {
        note: 'Has a commercial auto page. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/commercial-auto-insurance',
      },
      'workers-compensation': {
        note: 'Has a workers’ compensation page. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/workerscomp',
      },
      'professional-liability-eo': {
        note: 'Has an errors and omissions page. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/errors-omissions-insurance',
      },
      'cyber-epli-do': {
        note: 'Has a cyber insurance page. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/business-insurance/cyber-insurance',
      },
      'commercial-umbrella': {
        note: 'Has a commercial umbrella page. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/commercial-umbrella-insurance',
      },
      'inland-marine': {
        note: 'Has an inland marine page. Sold through independent agents.',
        state: 'not stated',
        source: 'https://emcinsurance.com/inland-marine-insurance',
      },
    },
  },
  foremost: {
    lines: {
      auto: {
        note: 'Has a collectible auto page for classic cars, set apart from policies written for everyday cars.',
        state: 'not stated',
        source: 'https://www.foremost.com/insurance/collectible-auto',
      },
      home: {
        note: 'Has home insurance pages, including one for mobile homes.',
        state: 'not stated',
        source: 'https://www.foremost.com/insurance/home',
      },
      flood: {
        note: 'Has a flood page that refers to the National Flood Insurance Program.',
        state: 'not stated',
        source: 'https://www.foremost.com/insurance/flood',
      },
      'motorcycle-rv-boat': {
        note: 'Has boat, motor home and motorcycle pages.',
        state: 'not stated',
        source: 'https://www.foremost.com/insurance/boat',
      },
      'commercial-auto': {
        note: 'Has a commercial auto page.',
        state: 'not stated',
        source: 'https://www.foremost.com/insurance/commercial-auto',
      },
      renters: {
        note: 'Has a renters insurance page.',
        state: 'not stated',
        source: 'https://www.foremost.com/insurance/renters-insurance',
      },
      condo: {
        note: 'Has an owner occupied condo page. Says it covers what the association’s master policy does not, such as belongings and liability.',
        state: 'not stated',
        source: 'https://www.foremost.com/insurance/owner-occupied-condominium',
      },
      landlord: {
        note: 'Has a landlord and rental home page for one to four family dwellings, with a short term rental option.',
        state: 'not stated',
        source: 'https://www.foremost.com/insurance/landlord-and-rental-home',
      },
    },
  },
  gainsco: {
    lines: {
      auto: {
        note: 'Lists 18 states where it writes policies, including Missouri. Kansas is not on that list.',
        state: 'Missouri is listed. Kansas is not.',
        source: 'https://www.gainsco.com/about-gainsco/',
      },
    },
  },
  guideone: {
    lines: {
      'industry-faith-nonprofit': {
        note: 'Insures religious organizations, nonprofits and human services agencies, with property, liability, workers’ compensation and more. It serves these groups, not business in general.',
        state: 'Says availability varies by state and risk.',
        source: 'https://www.guideone.com/solutions/religious-organizations',
      },
      'general-liability': {
        note: 'Offers general liability to religious organizations and nonprofits.',
        state: 'Says availability varies by state and risk.',
        source: 'https://www.guideone.com/solutions/religious-organizations',
      },
      'commercial-property': {
        note: 'Offers commercial property to religious organizations and nonprofits.',
        state: 'Says availability varies by state and risk.',
        source: 'https://www.guideone.com/solutions/religious-organizations',
      },
      'commercial-auto': {
        note: 'Offers business auto to religious organizations and nonprofits.',
        state: 'Says availability varies by state and risk.',
        source: 'https://www.guideone.com/solutions/religious-organizations',
      },
      'workers-compensation': {
        note: 'Offers workers’ compensation to religious organizations and nonprofits.',
        state: 'Says availability varies by state and risk.',
        source: 'https://www.guideone.com/solutions/religious-organizations',
      },
      'cyber-epli-do': {
        note: 'Offers cyber, employment practices and directors and officers cover to religious organizations and nonprofits.',
        state: 'Says availability varies by state and risk.',
        source: 'https://www.guideone.com/solutions/religious-organizations',
      },
      'commercial-umbrella': {
        note: 'Offers umbrella liability to religious organizations and nonprofits.',
        state: 'Says availability varies by state and risk.',
        source: 'https://www.guideone.com/solutions/religious-organizations',
      },
    },
  },
  hagerty: {
    lines: {
      auto: {
        note: 'Writes collector vehicle cover, including a page for newer modern classics from the 1980s on.',
        state: 'not stated',
        source: 'https://www.hagerty.com/insurance/1980-and-newer-vehicles',
      },
      umbrella: {
        note: 'A collector car insurer that also lists a personal umbrella policy.',
        state: 'not stated',
        source: 'https://www.hagerty.com/insurance/other-products/personal-umbrella-policy',
      },
      'motorcycle-rv-boat': {
        note: 'A collector vehicle insurer with boat and classic motorcycle pages.',
        state: 'not stated',
        source: 'https://www.hagerty.com/insurance/boat-insurance',
      },
    },
  },
  hiscox: {
    lines: {
      'industry-contractors': {
        note: 'Lists contractors and subcontractors among the professions it covers for errors and omissions.',
        state: 'Says its errors and omissions cover is available in 49 states. Cover is not available in all states or classes of business.',
        source: 'https://www.hiscox.com/small-business-insurance/errors-and-omissions-insurance/e-and-o-coverage',
      },
      'industry-offices': {
        note: 'Small business cover for professionals such as consultants: general liability, errors and omissions, business owner’s policy and cyber. Workers’ compensation is through The Hartford, and commercial auto through GEICO.',
        state: 'Says its errors and omissions cover is available in 49 states. Cover is not available in all states or classes of business.',
        source: 'https://www.hiscox.com/small-business-insurance/general-liability-insurance',
      },
      'general-liability': {
        note: 'Sells general liability online for small businesses.',
        state: 'Says cover is not available in all states or classes of business.',
        source: 'https://www.hiscox.com/small-business-insurance/general-liability-insurance',
      },
      'professional-liability-eo': {
        note: 'Sells professional liability, also called errors and omissions, for professions such as accountants, architects, consultants, real estate agents and contractors.',
        state: 'Says its errors and omissions cover is available in 49 states. Cover is not available in all states or classes of business.',
        source: 'https://www.hiscox.com/small-business-insurance/errors-and-omissions-insurance/e-and-o-coverage',
      },
      bop: {
        note: 'Sells a business owners policy online for small businesses.',
        state: 'Says cover is not available in all states or classes of business.',
        source: 'https://www.hiscox.com/small-business-insurance/business-owners-policy',
      },
      'cyber-epli-do': {
        note: 'Sells cyber security insurance online for small businesses.',
        state: 'Says cover is not available in all states or classes of business.',
        source: 'https://www.hiscox.com/small-business-insurance/cyber-security-insurance',
      },
      'workers-compensation': {
        note: 'Offers workers’ compensation through a partner. Says it teamed with The Hartford, which underwrites the policy.',
        state: 'Says cover is not available in all states or classes of business.',
        source: 'https://www.hiscox.com/small-business-insurance/workers-compensation-insurance',
      },
      'commercial-auto': {
        note: 'Refers commercial auto quotes to GEICO, which underwrites the policy. The quote is completed on a site Hiscox does not own.',
        state: 'Says cover is not available in all states or classes of business.',
        source: 'https://www.hiscox.com/small-business-insurance/commercial-auto-insurance',
      },
      'commercial-umbrella': {
        note: 'Offers umbrella cover through a partner. Says it teamed with Tivly.',
        state: 'Says cover may not be available in all states.',
        source: 'https://www.hiscox.com/small-business-insurance/other-insurance',
      },
      'commercial-property': {
        note: 'Offers commercial property through a partner. Says it teamed with Tivly.',
        state: 'Says cover may not be available in all states.',
        source: 'https://www.hiscox.com/small-business-insurance/other-insurance',
      },
      'inland-marine': {
        note: 'Offers inland marine through a partner. Says it teamed with Tivly.',
        state: 'Says cover may not be available in all states.',
        source: 'https://www.hiscox.com/small-business-insurance/other-insurance',
      },
    },
  },
  'homeowners-of-america': {
    lines: {
      home: {
        note: 'Writes homeowners cover through independent agents, with optional add ons such as equipment breakdown and service line cover.',
        state: 'Says coverage options and discounts vary by state.',
        source: 'https://hoaic.com/insurance-homeowners/',
      },
      flood: {
        note: 'Offers flood cover through Wright Flood, under the federal flood program.',
        state: 'not stated',
        source: 'https://hoaic.com/flood-insurance/',
      },
      'valuable-articles': {
        note: 'Sells an endorsement that raises the theft limit for jewelry and watches. This is a higher limit on a home policy, not scheduled cover.',
        state: 'Says endorsements vary by state and some need underwriting approval.',
        source: 'https://hoaic.com/optional-endorsements/',
      },
      condo: {
        note: 'Has a condo insurance page. Says the association’s master policy does not usually cover the inside of the unit.',
        state: 'not stated',
        source: 'https://hoaic.com/condo-insurance/',
      },
      landlord: {
        note: 'Has a landlord and dwelling fire page for rental properties.',
        state: 'not stated',
        source: 'https://hoaic.com/landlord-dwelling-fire/',
      },
    },
  },
  'jc-taylor': {
    lines: {
      auto: {
        note: 'Agreed value collector car cover. Asks for hobby use, a locked garage and a separate everyday vehicle.',
        state: 'Minimum vehicle age varies by state: 19 in most states, 15 in Texas, 25 in Massachusetts.',
        source: 'https://jctaylor.com/collector-car-insurance/',
      },
    },
  },
  'liberty-mutual': {
    lines: {
      auto: {
        note: 'Has an auto insurance section with pages for discounts and for individual states.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/vehicle/auto-insurance/discounts',
      },
      home: {
        note: 'Has a homeowners page and a home coverage calculator.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/property/homeowners-insurance',
      },
      umbrella: {
        note: 'Has an umbrella insurance page.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/umbrella-insurance',
      },
      flood: {
        note: 'Has a flood insurance page.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/property/flood-insurance',
      },
      'motorcycle-rv-boat': {
        note: 'Has RV and boat pages.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/vehicle/rv-insurance',
      },
      'industry-offices': {
        note: 'Has a small business page for professional services.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/small-business/professional-services',
      },
      'general-liability': {
        note: 'Has a general liability page in its commercial solutions.',
        state: 'not stated',
        source: 'https://business.libertymutual.com/commercial-solutions/general-liability',
      },
      bop: {
        note: 'Has a business owners insurance page.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/small-business/business-owners-insurance',
      },
      'commercial-property': {
        note: 'Has a commercial property page.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/small-business/commercial-property',
      },
      'commercial-auto': {
        note: 'Has a commercial auto and fleet page.',
        state: 'not stated',
        source: 'https://business.libertymutual.com/commercial-solutions/commercial-auto-and-fleet',
      },
      'workers-compensation': {
        note: 'Has a workers’ compensation insurance page.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/small-business/workers-compensation-insurance',
      },
      'cyber-epli-do': {
        note: 'Has a cyber insurance page.',
        state: 'not stated',
        source: 'https://business.libertymutual.com/commercial-insurance-solutions/cyber-insurance',
      },
      'commercial-umbrella': {
        note: 'Has an umbrella and excess liability page.',
        state: 'not stated',
        source: 'https://business.libertymutual.com/commercial-solutions/umbrella-and-excess-liability',
      },
      'inland-marine': {
        note: 'Has an inland marine page.',
        state: 'not stated',
        source: 'https://business.libertymutual.com/commercial-solutions/inland-marine',
      },
      renters: {
        note: 'Has a renters insurance page with a quote option.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/property/renters-insurance',
      },
      condo: {
        note: 'Has a condo insurance page with personal property and liability cover and an online quote.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/property/condo-insurance',
      },
      landlord: {
        note: 'Has a landlord insurance page with a quote option.',
        state: 'not stated',
        source: 'https://www.libertymutual.com/property/landlord-insurance',
      },
    },
  },
  'national-general': {
    lines: {
      auto: {
        note: 'Says it offers different kinds of auto insurance for different types of drivers.',
        state: 'not stated',
        source: 'https://nationalgeneral.com/insurance/auto-insurance/',
      },
      home: {
        note: 'Has a homeowners page and a home package called Custom360.',
        state: 'not stated',
        source: 'https://nationalgeneral.com/insurance/homeowners-insurance/',
      },
      umbrella: {
        note: 'Has a personal umbrella page.',
        state: 'not stated',
        source: 'https://nationalgeneral.com/insurance/umbrella-coverage/',
      },
      flood: {
        note: 'Has a flood insurance page.',
        state: 'not stated',
        source: 'https://nationalgeneral.com/insurance/flood-insurance/',
      },
      'valuable-articles': {
        note: 'Has a private collections page.',
        state: 'not stated',
        source: 'https://nationalgeneral.com/insurance/private-collections/',
      },
      'motorcycle-rv-boat': {
        note: 'Has motorcycle and RV pages.',
        state: 'not stated',
        source: 'https://nationalgeneral.com/insurance/motorcycle-insurance/',
      },
      'commercial-auto': {
        note: 'Has a commercial auto page. Says coverages may vary by state.',
        state: 'not stated',
        source: 'https://nationalgeneral.com/insurance/commercial-auto/',
      },
      renters: {
        note: 'Has a renters insurance page. Says its independent agents can help find dwelling, belongings and liability protection.',
        state: 'not stated',
        source: 'https://nationalgeneral.com/insurance/renters-insurance/',
      },
      condo: {
        note: 'Has a condo insurance page.',
        state: 'not stated',
        source: 'https://nationalgeneral.com/insurance/condo-insurance/',
      },
    },
  },
  nationwide: {
    lines: {
      auto: {
        note: 'Lists auto insurance in its personal menu, with a separate classic car page.',
        state: 'not stated',
        source: 'https://www.nationwide.com/personal/insurance/auto/',
      },
      home: {
        note: 'Has a homeowners page, with separate pages for coverage and discounts.',
        state: 'not stated',
        source: 'https://www.nationwide.com/personal/insurance/homeowners/',
      },
      umbrella: {
        note: 'Lists umbrella insurance with its auto coverages.',
        state: 'not stated',
        source: 'https://www.nationwide.com/personal/insurance/auto/coverages/types/umbrella-insurance',
      },
      flood: {
        note: 'Has a flood insurance page.',
        state: 'not stated',
        source: 'https://www.nationwide.com/personal/insurance/flood/',
      },
      'motorcycle-rv-boat': {
        note: 'Has motorcycle, RV and boat pages.',
        state: 'not stated',
        source: 'https://www.nationwide.com/personal/insurance/motorcycle/',
      },
      'industry-farm': {
        note: 'Has an agribusiness page for commercial insurance.',
        state: 'not stated',
        source: 'https://www.nationwide.com/business/agribusiness/commercial-insurance/',
      },
      'general-liability': {
        note: 'Has a small business liability page.',
        state: 'not stated',
        source: 'https://www.nationwide.com/business/insurance/small-business-liability/',
      },
      bop: {
        note: 'Has a business owners policy page.',
        state: 'not stated',
        source: 'https://www.nationwide.com/business/insurance/business-owners-policy-bop/',
      },
      'commercial-property': {
        note: 'Has a commercial property page.',
        state: 'not stated',
        source: 'https://www.nationwide.com/business/insurance/property/',
      },
      'professional-liability-eo': {
        note: 'Lists professional liability under its management liability and specialty unit.',
        state: 'not stated',
        source: 'https://www.nationwide.com/business/insurance/management-liability-specialty/',
      },
      'cyber-epli-do': {
        note: 'Lists cyber and employment practices liability under its management liability and specialty unit.',
        state: 'not stated',
        source: 'https://www.nationwide.com/business/insurance/management-liability-specialty/',
      },
      renters: {
        note: 'Has a renters insurance page. Says some managed communities require a certain amount of renters cover in the lease.',
        state: 'not stated',
        source: 'https://www.nationwide.com/personal/insurance/renters/',
      },
      condo: {
        note: 'Has a condo insurance page.',
        state: 'not stated',
        source: 'https://www.nationwide.com/personal/insurance/condo/',
      },
    },
  },
  neptune: {
    lines: {
      flood: {
        note: 'Private flood cover for homes, businesses and condo associations, with options beyond the federal program.',
        state: 'Says its condo association and excess flood products are available in all 50 states and Washington, D.C.',
        source: 'https://neptuneflood.com/',
      },
    },
  },
  next: {
    lines: {
      'industry-contractors': {
        note: 'Has pages for contractors and general contractors, with online quotes for small businesses. The site now says NEXT is ERGO NEXT Insurance.',
        state: 'not stated',
        source: 'https://www.nextinsurance.com/industry/contractors-insurance/',
      },
      'industry-restaurants-retail': {
        note: 'Has pages for restaurants, food and bar businesses, and for retail shops.',
        state: 'not stated',
        source: 'https://www.nextinsurance.com/industry/restaurant-food-and-bar-insurance/',
      },
      'industry-real-estate': {
        note: 'Has a real estate page that names errors and omissions for real estate professionals and general liability.',
        state: 'not stated',
        source: 'https://www.nextinsurance.com/industry/real-estate-insurance/',
      },
      'industry-offices': {
        note: 'Has a consulting page for small business owners, with online quotes.',
        state: 'not stated',
        source: 'https://www.nextinsurance.com/industry/consulting-insurance/',
      },
      'general-liability': {
        note: 'Has a general liability page, with online quotes for small businesses. The site now says NEXT is ERGO NEXT Insurance.',
        state: 'not stated',
        source: 'https://www.nextinsurance.com/general-liability-insurance/',
      },
      bop: {
        note: 'Has a business owners policy page, with online quotes for small businesses.',
        state: 'not stated',
        source: 'https://www.nextinsurance.com/business-owners-policy/',
      },
      'commercial-property': {
        note: 'Has a business personal property page, with online quotes for small businesses.',
        state: 'not stated',
        source: 'https://www.nextinsurance.com/business-personal-property-insurance/',
      },
      'commercial-auto': {
        note: 'Has a commercial auto page, with online quotes for small businesses.',
        state: 'not stated',
        source: 'https://www.nextinsurance.com/commercial-auto-insurance/',
      },
      'workers-compensation': {
        note: 'Has a workers’ compensation page, with online quotes for small businesses.',
        state: 'not stated',
        source: 'https://www.nextinsurance.com/workers-compensation-insurance/',
      },
      'cyber-epli-do': {
        note: 'Has a cyber liability page, with online quotes for small businesses.',
        state: 'not stated',
        source: 'https://www.nextinsurance.com/cyber-liability-insurance/',
      },
      'commercial-umbrella': {
        note: 'Has a commercial umbrella page, with online quotes for small businesses.',
        state: 'not stated',
        source: 'https://www.nextinsurance.com/commercial-umbrella-insurance/',
      },
    },
  },
  nfip: {
    lines: {
      flood: {
        note: 'The federal flood program run by FEMA. Homes and businesses in communities that take part can buy cover. Cover usually starts after a waiting period.',
        state: 'Available where the local community takes part in the program.',
        source: 'https://www.fema.gov/flood-insurance',
      },
    },
  },
  progressive: {
    lines: {
      auto: {
        note: 'Lists car insurance among its personal products.',
        state: 'not stated',
        source: 'https://www.progressive.com/auto/',
      },
      home: {
        note: 'Has a homeowners insurance page.',
        state: 'not stated',
        source: 'https://www.progressive.com/homeowners/',
      },
      umbrella: {
        note: 'Has an umbrella insurance page.',
        state: 'not stated',
        source: 'https://www.progressive.com/umbrella-insurance/',
      },
      'valuable-articles': {
        note: 'Has a jewelry insurance page.',
        state: 'not stated',
        source: 'https://www.progressive.com/jewelry-insurance/',
      },
      'motorcycle-rv-boat': {
        note: 'Has motorcycle and boat pages.',
        state: 'not stated',
        source: 'https://www.progressive.com/motorcycle/',
      },
      renters: {
        note: 'Has a renters insurance page with a quote option.',
        state: 'not stated',
        source: 'https://www.progressive.com/renters-insurance/',
      },
      condo: {
        note: 'Has a condo insurance page with a quote option.',
        state: 'not stated',
        source: 'https://www.progressive.com/condo-insurance/',
      },
    },
  },
  propeller: {
    lines: {
      'general-liability': {
        note: 'Offers general liability through a partnership with Thimble. The quote is completed on Thimble’s own site.',
        state: 'not stated',
        source: 'https://www.propellerbonds.com/general-liability-insurance/',
      },
    },
  },
  reinsurepro: {
    lines: {
      flood: {
        note: 'A Kansas City agency whose site has a flood insurance page for real estate investors.',
        state: 'not stated',
        source: 'https://reinsurepro.com/flood-insurance/',
      },
    },
  },
  steadily: {
    lines: {
      landlord: {
        note: 'A landlord insurance specialist. Its whole site is rental property cover.',
        state: 'not stated',
        source: 'https://www.steadily.com/landlord-coverages',
      },
    },
  },
  'the-hartford': {
    lines: {
      home: {
        note: 'Sells homeowners cover under its AARP program.',
        state: 'not stated',
        source: 'https://www.thehartford.com/aarp/homeowners-insurance',
      },
      flood: {
        note: 'Has a flood insurance page in its AARP program.',
        state: 'not stated',
        source: 'https://www.thehartford.com/aarp/flood-insurance',
      },
      'motorcycle-rv-boat': {
        note: 'Has RV and boat pages in its AARP program.',
        state: 'not stated',
        source: 'https://www.thehartford.com/aarp/rv-insurance',
      },
      'general-liability': {
        note: 'Has a general liability insurance page.',
        state: 'not stated',
        source: 'https://www.thehartford.com/general-liability-insurance',
      },
      bop: {
        note: 'Has a business owners policy page.',
        state: 'not stated',
        source: 'https://www.thehartford.com/business-owners-policy',
      },
      'commercial-auto': {
        note: 'Has a commercial auto insurance page.',
        state: 'not stated',
        source: 'https://www.thehartford.com/commercial-auto-insurance',
      },
      'workers-compensation': {
        note: 'Has a workers’ compensation page.',
        state: 'not stated',
        source: 'https://www.thehartford.com/workers-compensation',
      },
      'professional-liability-eo': {
        note: 'Has a professional liability insurance page.',
        state: 'not stated',
        source: 'https://www.thehartford.com/professional-liability-insurance',
      },
    },
  },
  thimble: {
    lines: {
      'general-liability': {
        note: 'Lists general liability insurance for small businesses.',
        state: 'not stated',
        source: 'https://www.thimble.com/',
      },
      'professional-liability-eo': {
        note: 'Lists professional liability, also called errors and omissions.',
        state: 'not stated',
        source: 'https://www.thimble.com/',
      },
      bop: {
        note: 'Lists a business owners policy that combines general liability and commercial property.',
        state: 'not stated',
        source: 'https://www.thimble.com/',
      },
      'commercial-property': {
        note: 'Lists commercial property insurance for small businesses that own an office or retail store.',
        state: 'not stated',
        source: 'https://www.thimble.com/',
      },
      'workers-compensation': {
        note: 'Lists workers’ compensation insurance.',
        state: 'not stated',
        source: 'https://www.thimble.com/',
      },
      'cyber-epli-do': {
        note: 'Lists cyber insurance.',
        state: 'not stated',
        source: 'https://www.thimble.com/',
      },
      'inland-marine': {
        note: 'Lists business equipment protection, also called inland marine.',
        state: 'not stated',
        source: 'https://www.thimble.com/',
      },
      'commercial-auto': {
        note: 'Lists commercial auto insurance.',
        state: 'not stated',
        source: 'https://www.thimble.com/',
      },
    },
  },
  three: {
    lines: {
      'general-liability': {
        note: 'Sells one policy that combines liability with property, cyber, auto and workers’ compensation. Business only.',
        state: 'not stated',
        source: 'https://threeinsurance.com/brand',
      },
      'commercial-property': {
        note: 'Property cover for buildings, equipment and inventory is part of its one policy.',
        state: 'not stated',
        source: 'https://threeinsurance.com/brand',
      },
      'commercial-auto': {
        note: 'Cars, trucks and other business vehicles are part of its one policy.',
        state: 'not stated',
        source: 'https://threeinsurance.com/brand',
      },
      'workers-compensation': {
        note: 'Employee cover is part of its one policy.',
        state: 'not stated',
        source: 'https://threeinsurance.com/brand',
      },
      'cyber-epli-do': {
        note: 'Cyber cover is part of its one policy.',
        state: 'not stated',
        source: 'https://threeinsurance.com/brand',
      },
    },
  },
  travelers: {
    lines: {
      auto: {
        note: 'Lists car insurance next to home, renters and umbrella in its personal products menu.',
        state: 'not stated',
        source: 'https://www.travelers.com/car-insurance',
      },
      home: {
        note: 'Has a home insurance page with online quotes.',
        state: 'not stated',
        source: 'https://www.travelers.com/home-insurance',
      },
      umbrella: {
        note: 'Has an umbrella insurance page.',
        state: 'not stated',
        source: 'https://www.travelers.com/umbrella-insurance',
      },
      flood: {
        note: 'Has a flood insurance page with online quotes.',
        state: 'not stated',
        source: 'https://www.travelers.com/flood-insurance',
      },
      'valuable-articles': {
        note: 'Has a page for jewelry, fine art and valuables.',
        state: 'not stated',
        source: 'https://www.travelers.com/jewelry-insurance',
      },
      'motorcycle-rv-boat': {
        note: 'Has motorcycle and boat and yacht pages.',
        state: 'not stated',
        source: 'https://www.travelers.com/motorcycle-insurance',
      },
      'industry-manufacturing': {
        note: 'Has a page for manufacturers.',
        state: 'not stated',
        source: 'https://www.travelers.com/business-insurance/manufacturers',
      },
      'industry-real-estate': {
        note: 'Has a commercial real estate page.',
        state: 'not stated',
        source: 'https://www.travelers.com/business-insurance/real-estate',
      },
      'general-liability': {
        note: 'Has a general liability page.',
        state: 'not stated',
        source: 'https://www.travelers.com/business-insurance/general-liability',
      },
      bop: {
        note: 'Has a business owners policy page.',
        state: 'not stated',
        source: 'https://www.travelers.com/business-insurance/business-owners-policy',
      },
      'commercial-property': {
        note: 'Has a commercial property page.',
        state: 'not stated',
        source: 'https://www.travelers.com/business-insurance/property',
      },
      'commercial-auto': {
        note: 'Has a commercial auto page.',
        state: 'not stated',
        source: 'https://www.travelers.com/business-insurance/commercial-auto',
      },
      'workers-compensation': {
        note: 'Has a workers’ compensation page, and state pages that include Kansas.',
        state: 'not stated',
        source: 'https://www.travelers.com/business-insurance/workers-compensation',
      },
      'professional-liability-eo': {
        note: 'Has a professional liability insurance page.',
        state: 'not stated',
        source: 'https://www.travelers.com/business-insurance/professional-liability-insurance',
      },
      'cyber-epli-do': {
        note: 'Has a cyber insurance page.',
        state: 'not stated',
        source: 'https://www.travelers.com/business-insurance/cyber-insurance',
      },
      'commercial-umbrella': {
        note: 'Has a commercial umbrella page.',
        state: 'not stated',
        source: 'https://www.travelers.com/business-insurance/commercial-umbrella',
      },
      renters: {
        note: 'Has a renters insurance page.',
        state: 'not stated',
        source: 'https://www.travelers.com/renters-insurance',
      },
      condo: {
        note: 'Has a condo insurance page.',
        state: 'not stated',
        source: 'https://www.travelers.com/condo-insurance',
      },
      landlord: {
        note: 'Has a landlord insurance page for rental properties of one to four units.',
        state: 'not stated',
        source: 'https://www.travelers.com/landlord-insurance',
      },
    },
  },
};

/** A fact for one carrier and one line, or null. */
export function factFor(slug, line) {
  return CARRIER_FACTS[slug]?.lines?.[line] ?? null;
}
