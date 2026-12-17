/* Courseless Labs resources: English strings.
   Every UI label and all page content lives here (and in es.js). To add a language, copy this file to
   i18n/<code>.js, translate the values (keep the keys), and add the code to LANGS in assets/app.js.
   Content markup:  {{arv}} shows a tap-to-define glossary term using its default label;
                    {{arv|after-repair value}} uses custom text. Simple HTML (<strong>, <em>, <a>) is allowed.
   Paid-bundle note: every guide section has tier:"free". A later detailed version can add sections with
   tier:"detailed" (rendered only when that tier is unlocked) without touching the free ones. */
(function (root) {
var L = {
 "code": "en",
 "name": "English",
 "locale": "en-US",
 "ui": {
  "skip": "Skip to content",
  "navResources": "Resources",
  "navCurb": "Curb Appeal",
  "navInstagram": "Instagram",
  "navLabel": "Main",
  "langLabel": "Language",
  "crumbResources": "Resources",
  "footerTag": "Be your own guru.",
  "footerLinks": "Links",
  "footerDisclaimer": "Disclaimer",
  "footerTerms": "Terms",
  "footerPrivacy": "Privacy",
  "free": "Free",
  "eyebrowHub": "Resources",
  "comingSoon": "Coming soon",
  "soonTag": "Soon",
  "open": "Open",
  "tagCalculator": "Calculator",
  "tagGuide": "Guide",
  "tagData": "HUD data",
  "howToTitle": "How to use this",
  "examplesTitle": "Real-world examples",
  "examplesNote": "These people are fictional composites. Their numbers are realistic examples, not quotes or predictions.",
  "loadExample": "Load {name}’s numbers",
  "loaded": "Loaded {name}’s numbers into the calculator.",
  "tryMine": "Try with my numbers",
  "exampleChip": "Example: {name}",
  "tryMineDone": "Cleared the example. Enter your own numbers.",
  "calcTitle": "Calculator",
  "resultsTitle": "Results",
  "areaTitle": "What this can look like in your state",
  "areaIntro": "Pick a state to see public data for it. This is educational context, not advice or a recommendation.",
  "stateLabel": "State",
  "statePick": "Choose a state",
  "stMedValue": "Median home value",
  "stMedRent": "Median gross rent",
  "stTaxRate": "Typical property tax rate",
  "stTaxRateNote": "Median real estate taxes paid divided by median home value. Your actual tax depends on your county, city and the assessed value.",
  "stSource": "Source: U.S. Census Bureau, American Community Survey 2025 1-year estimates (tables B25077, B25064, B25103).",
  "useTaxRate": "Estimate my property taxes with this rate",
  "needPrice": "Enter a purchase price to see results.",
  "needArv": "Enter the ARV to see results.",
  "usedTaxRate": "Property taxes set to {amount} a year ({rate} of the purchase price).",
  "guideTitle": "The guide",
  "faqTitle": "Common questions",
  "glossaryTitle": "Glossary",
  "glossaryIntro": "Tap or press Enter on an underlined term anywhere on this page to see its meaning.",
  "close": "Close",
  "disclaimerTitle": "Please read",
  "disclaimer": "Educational content only. Not financial, legal, tax, or investment advice. Numbers are estimates; laws and data vary by state and change over time. Consult a licensed professional before making decisions.",
  "disclaimerSmall": "Educational estimate only. Not financial, legal, tax, or investment advice.",
  "perMonth": "/mo",
  "perYear": "/yr",
  "na": "n/a",
  "templateNote": "Template pending legal review. This page is a plain-language draft and has not yet been reviewed by a lawyer.",
  "backToResources": "All resources"
 },
 "fields": {
  "price": "Purchase price",
  "closingPct": "Closing costs (% of price)",
  "rehab": "Rehab budget",
  "arv": "After-repair value (ARV)",
  "rent": "Monthly rent",
  "taxesYear": "Property taxes per year",
  "insuranceYear": "Insurance per year",
  "vacancyPct": "Vacancy (% of rent)",
  "managementPct": "Property management (% of rent)",
  "repairsPct": "Repairs and upkeep (% of rent)",
  "otherMonthly": "Other monthly costs (HOA, utilities, mortgage insurance)",
  "downPct": "Down payment (% of price)",
  "ratePct": "Interest rate (%)",
  "termYears": "Loan term (years)",
  "holdMonths": "Months until sold (flip)",
  "sellingPct": "Selling costs (% of ARV)",
  "shortLoanPct": "Short-term loan (% of price, 0 if paying cash)",
  "shortRatePct": "Short-term loan rate (%, interest only)",
  "rehabMonths": "Months to rehab and rent",
  "holdingMonthly": "Holding costs per month during rehab",
  "ltvPct": "Refinance loan-to-value (% of ARV)",
  "refiRatePct": "Refinance rate (%)",
  "refiTermYears": "Refinance term (years)",
  "refiCostPct": "Refinance costs (% of new loan)",
  "repairs": "Repair estimate",
  "buyerPct": "Investor buyer’s rule (% of ARV)",
  "fee": "Your target fee",
  "contract": "Your contract price with the seller",
  "earnest": "Earnest money you put down",
  "s8State": "State",
  "s8Place": "County or town",
  "s8Zip": "Or enter a ZIP code",
  "s8Beds": "Bedrooms",
  "s8Costs": "Your monthly costs for the unit (optional)",
  "zipLookup": "Look up ZIP"
 },
 "groups": {
  "property": "The property",
  "rentCosts": "Rent and monthly costs",
  "financing": "Financing",
  "flip": "If you flip it instead",
  "buy": "Buy",
  "rehabG": "Rehab",
  "refi": "Refinance",
  "rentG": "Rent",
  "deal": "The deal",
  "contractG": "Your contract",
  "area": "Your area",
  "unit": "The unit"
 },
 "results": {
  "rental": "As a rental",
  "cashFlow": "Cash flow",
  "capRate": "Cap rate",
  "coc": "Cash-on-cash return",
  "noi": "Net operating income",
  "payment": "Loan payment (principal and interest)",
  "opex": "Operating costs",
  "cashIn": "Cash you put in",
  "mao": "70% rule max offer",
  "flipT": "As a flip",
  "flipProfit": "Estimated profit",
  "flipRoi": "Return on cash",
  "flipCosts": "Holding and selling costs",
  "verdict": "What the numbers say",
  "cashInB": "Total cash in before refinance",
  "newLoan": "New loan at refinance",
  "cashOut": "Cash back at refinance",
  "cashLeft": "Cash left in the deal",
  "equity": "Equity left in the property",
  "postCf": "Cash flow after refinance",
  "postCoc": "Cash-on-cash on cash left in",
  "allBack": "All of it back",
  "buyerMax": "Investor buyer’s max price",
  "myMax": "Your highest offer to the seller",
  "assignFee": "Assignment fee at your contract price",
  "spread": "Fee as % of ARV",
  "earnestRisk": "Earnest money at risk if you can’t close or assign",
  "fmr": "HUD Fair Market Rent",
  "range": "Typical payment standard range (90% to 110%)",
  "safmr": "Small Area FMR for this ZIP",
  "metroFmr": "Metro-wide FMR",
  "margin": "FMR minus your costs",
  "area": "FMR area",
  "s8Pick": "Pick a state and county, or enter a ZIP code, to see the Fair Market Rent.",
  "s8Loading": "Loading HUD data…",
  "s8ZipNotFound": "That ZIP isn’t in HUD’s Small Area FMR file, which only covers ZIP codes in metro areas. Pick your state and county instead.",
  "s8ZipBad": "Enter a 5-digit ZIP code.",
  "s8LoadError": "Couldn’t load the data file. Check your connection and try again.",
  "s8MultiArea": "This ZIP crosses more than one FMR area. Showing: {area}.",
  "s8Source": "Source: U.S. Department of Housing and Urban Development (HUD), Fair Market Rents for fiscal year {fy}, which generally starts October 1, {start}. Some areas may still use earlier FMRs; your housing authority sets the actual payment standard.",
  "beds": [
   "Studio (0 BR)",
   "1 bedroom",
   "2 bedrooms",
   "3 bedrooms",
   "4 bedrooms"
  ]
 },
 "verdicts": {
  "dealCfPos": "As a rental, these numbers leave about <strong>{cf} a month</strong> after the loan payment and the costs you entered.",
  "dealCfNeg": "As a rental, these numbers come up about <strong>{cf} a month short</strong>. The rent doesn’t cover the loan payment and costs you entered.",
  "dealCfEven": "As a rental, these numbers roughly break even, within about {cf} a month.",
  "dealCoc": "Each dollar you put in would return about <strong>{coc}</strong> a year in cash flow, before any loan paydown or change in value.",
  "dealMaoUnder": "The price is <strong>{gap} under</strong> the 70% rule max offer, so there’s room for a flip on paper.",
  "dealMaoOver": "The price is <strong>{gap} over</strong> the 70% rule max offer. Flippers who use that rule would usually pass at this price.",
  "dealFlip": "If you sold after {months} months, the estimated flip profit is <strong>{profit}</strong> after holding and selling costs.",
  "dealFlipLoss": "If you sold after {months} months, the flip would lose about <strong>{profit}</strong> after holding and selling costs.",
  "brrrrBack": "The refinance would hand back <strong>all of your cash</strong>, plus about {extra}. That’s the BRRRR goal, but it also means a bigger loan to carry.",
  "brrrrLeft": "After the refinance, about <strong>{left}</strong> of your cash stays in the deal ({pct} of what you put in).",
  "brrrrCfPos": "With the new loan, the rental leaves about <strong>{cf} a month</strong> after costs.",
  "brrrrCfNeg": "With the new loan, the rental comes up about <strong>{cf} a month short</strong>. A lower LTV, more rent or a lower price would change that.",
  "wsOk": "Your contract price is within your highest offer. Assigned at the investor’s max price, your fee would be about <strong>{fee}</strong>.",
  "wsOver": "Your contract price is <strong>{gap} above</strong> your highest offer. An investor using this rule would leave you a fee of about {fee}, below your target.",
  "wsNeg": "Your contract price is above what an investor using this rule would pay, so there’s no fee left. The numbers don’t work at this price.",
  "s8Margin": "If the approved rent matched the FMR, it would be about <strong>{m} a month</strong> {dir} your costs. The housing authority sets the actual rent based on its payment standard and what similar units rent for.",
  "above": "above",
  "below": "below"
 },
 "glossary": {
  "arv": {
   "t": "ARV",
   "d": "After-repair value. What a property should be worth once the repairs are done, usually based on recent sales of similar fixed-up homes nearby."
  },
  "ltv": {
   "t": "LTV",
   "d": "Loan-to-value. The loan amount divided by the property’s value. A 75% LTV loan on a $200,000 home is $150,000."
  },
  "caprate": {
   "t": "cap rate",
   "d": "Capitalization rate. A property’s yearly net operating income divided by its cost or value. It ignores the loan, so you can compare properties evenly."
  },
  "coc": {
   "t": "cash-on-cash return",
   "d": "Your yearly cash flow divided by the cash you actually put in. It shows what your own money earns."
  },
  "noi": {
   "t": "net operating income",
   "d": "Rent minus operating costs like taxes, insurance, vacancy, management and repairs, before the loan payment."
  },
  "cashflow": {
   "t": "cash flow",
   "d": "What’s left from the rent each month after every cost and the loan payment. It can be negative."
  },
  "equity": {
   "t": "equity",
   "d": "The part of a property you own outright: its value minus what you still owe on it."
  },
  "cashout": {
   "t": "cash-out refinance",
   "d": "Replacing your loan with a bigger one based on the property’s current value and taking the difference as cash."
  },
  "refinance": {
   "t": "refinance",
   "d": "Paying off your current loan with a new one, often with a different rate, term or amount."
  },
  "seasoning": {
   "t": "seasoning",
   "d": "How long a lender wants you to have owned a property before it will lend on the new, higher value. Rules vary by lender."
  },
  "hardmoney": {
   "t": "hard money loan",
   "d": "A short-term, higher-interest loan from a private lender, based mostly on the property. Often used to buy and fix a house."
  },
  "rehab": {
   "t": "rehab",
   "d": "Repairs and renovation that bring a property up to rentable or sellable condition."
  },
  "rule70": {
   "t": "70% rule",
   "d": "A rule of thumb for flips: pay no more than 70% of the ARV minus repair costs. The other 30% covers costs and profit."
  },
  "mao": {
   "t": "MAO",
   "d": "Maximum allowable offer. The highest price that still leaves room for repairs, costs and profit."
  },
  "closing": {
   "t": "closing costs",
   "d": "Fees paid when a sale or loan closes, such as title, lender, recording and attorney fees."
  },
  "vacancy": {
   "t": "vacancy",
   "d": "Time a rental sits empty. Calculators set aside a percentage of rent for it."
  },
  "househack": {
   "t": "house hacking",
   "d": "Living in one part of a property, like one side of a duplex, and renting out the rest to offset your housing cost."
  },
  "wholesaling": {
   "t": "wholesaling",
   "d": "Getting a property under contract and then selling your right to buy it to another buyer, usually for a fee, without buying the property yourself."
  },
  "assignment": {
   "t": "assignment",
   "d": "Transferring your rights in a purchase contract to another buyer. Only possible if the contract allows it."
  },
  "assignfee": {
   "t": "assignment fee",
   "d": "What the new buyer pays you for taking over your purchase contract."
  },
  "earnest": {
   "t": "earnest money",
   "d": "A deposit a buyer puts down to show they’re serious. The contract decides when it’s refunded or lost."
  },
  "doubleclose": {
   "t": "double close",
   "d": "Two back-to-back sales: you buy from the seller and sell to your buyer, often the same day, instead of assigning the contract."
  },
  "endbuyer": {
   "t": "end buyer",
   "d": "The investor who actually buys and closes on the property in a wholesale deal."
  },
  "voucher": {
   "t": "voucher",
   "d": "A Housing Choice Voucher (Section 8). It pays part of a tenant’s rent in a private rental."
  },
  "pha": {
   "t": "housing authority",
   "d": "The local public housing agency (PHA) that runs the voucher program, sets payment standards and inspects units."
  },
  "hap": {
   "t": "HAP contract",
   "d": "Housing Assistance Payments contract. The agreement between the landlord and the housing authority for the part of the rent it pays."
  },
  "fmr": {
   "t": "Fair Market Rent",
   "d": "HUD’s yearly estimate of typical rent plus utilities for modest units in an area, by number of bedrooms."
  },
  "safmr": {
   "t": "Small Area FMR",
   "d": "Fair Market Rents set by ZIP code inside metro areas, so pricier and cheaper neighborhoods get different numbers."
  },
  "paystd": {
   "t": "payment standard",
   "d": "The amount a housing authority uses to work out its share of the rent. It’s usually set between 90% and 110% of the FMR."
  },
  "rentreason": {
   "t": "rent reasonableness",
   "d": "The housing authority’s check that your rent is in line with similar unassisted units nearby."
  },
  "inspection": {
   "t": "inspection",
   "d": "The housing authority’s check that the unit meets health and safety standards before and during the lease."
  },
  "tenantshare": {
   "t": "tenant share",
   "d": "The part of the rent the tenant pays, usually around 30% of their adjusted income, with the housing authority paying the rest."
  },
  "mls": {
   "t": "MLS",
   "d": "Multiple listing service. A database agents use to share homes for sale in an area."
  },
  "probate": {
   "t": "probate",
   "d": "The court process for settling a person’s estate after they die, including who inherits property."
  },
  "llc": {
   "t": "LLC",
   "d": "Limited liability company. A business entity formed under state law that can own property separately from its owners."
  },
  "dueonsale": {
   "t": "due-on-sale clause",
   "d": "A mortgage term that lets the lender demand full repayment if the property is sold or transferred."
  },
  "taxlien": {
   "t": "tax lien",
   "d": "A legal claim on a property for unpaid property taxes. In some states the claim is sold to investors as a certificate."
  },
  "taxdeed": {
   "t": "tax deed",
   "d": "A deed issued after a property is sold for unpaid taxes. It may not give clean or insurable title."
  },
  "redemption": {
   "t": "redemption period",
   "d": "The time the owner, and sometimes others, can pay what is owed to keep or recover the property after a tax sale."
  }
 },
 "hub": {
  "title": "Real Estate Calculators: Run the Numbers Yourself",
  "desc": "Rental, flip, BRRRR, wholesaling and Section 8 calculators with plain-English results, plus live mortgage rates. No signup, no sales call.",
  "h1": "Run the numbers yourself.",
  "intro": "Calculators and guides, by topic.",
  "all": "All",
  "filterLabel": "Filter by topic",
  "niches": {
   "realestate": "Real Estate",
   "financing": "Financing",
   "dropshipping": "Dropshipping",
   "sidebusiness": "Side Business",
   "basics": "Investing Basics"
  },
  "groupRE": "Real Estate",
  "cards": {
   "deal": {
    "t": "Deal Calculator",
    "d": "Check a rental or a flip: cash flow, cap rate, cash-on-cash and the 70% rule."
   },
   "brrrr": {
    "t": "BRRRR Strategy",
    "d": "Buy, rehab, rent, refinance, repeat. See how much cash a refinance could give back."
   },
   "wholesaling": {
    "t": "Wholesaling Guide",
    "d": "How wholesaling works, plus a max offer and assignment fee calculator."
   },
   "section8": {
    "t": "Section 8 Guide",
    "d": "How vouchers work for landlords, plus HUD Fair Market Rent by county or ZIP."
   },
   "sourcing": {
    "t": "Deal Sourcing",
    "d": "Where investors find properties."
   },
   "llc": {
    "t": "LLC Guide",
    "d": "What an LLC does and doesn’t do for a rental."
   },
   "taxdeeds": {
    "t": "Tax Deeds & Liens",
    "d": "How tax sales work, and the risks."
   },
   "mortgage": {
    "t": "Mortgage Basics"
   },
   "credit": {
    "t": "Credit Scores"
   },
   "ratesbasic": {
    "t": "Reading Interest Rates"
   },
   "dsbasics": {
    "t": "Dropshipping Basics",
    "d": "How it works, and who takes a cut."
   },
   "dsproducts": {
    "t": "Finding Products",
    "d": "Score a product with a simple scorecard."
   },
   "dsmargins": {
    "t": "Margins and Fees",
    "d": "The costs between a sale and your profit."
   },
   "sideideas": {
    "t": "Side Business Ideas"
   },
   "sidecosts": {
    "t": "Startup Costs"
   },
   "budget": {
    "t": "Budgeting"
   },
   "compound": {
    "t": "Compound Growth"
   },
   "risk": {
    "t": "Risk and Diversification"
   },
   "dscalc": {
    "t": "Dropshipping Profit Calculator",
    "d": "Real profit per order after costs, fees, ads and refunds."
   },
   "dsflags": {
    "t": "Guru Red Flags",
    "d": "Spot a course pitch before you pay."
   },
   "fincalc": {
    "t": "Loan Comparison Calculator",
    "d": "Compare conventional, FHA, DSCR and hard money for one deal."
   },
   "finbasics": {
    "t": "Financing Basics",
    "d": "How investment property loans work, and where the money comes from."
   },
   "fintypes": {
    "t": "Loan Types",
    "d": "Conventional, FHA, DSCR, hard money, private and seller financing compared."
   },
   "finopm": {
    "t": "The “Other People’s Money” Myth",
    "d": "What “no money down” leaves out, and how leverage cuts both ways."
   },
   "finflags": {
    "t": "Financing Red Flags",
    "d": "Funding partners, credit stacking and paid funding programs."
   },
  },
  "request": {
   "h": "What’s your guru selling?",
   "sub": "Tell us the course or “secret” they’re pushing. We’ll build the tool so you can run the numbers yourself.",
   "claim": "What are they selling or claiming?",
   "topic": "Topic",
   "topicAny": "Choose a topic (optional)",
   "topics": {
    "realestate": "Real Estate",
    "financing": "Financing",
    "dropshipping": "Dropshipping",
    "other": "Other"
   },
   "email": "Email",
   "emailOpt": "(optional, if you want to know when it’s live)",
   "send": "Send",
   "sending": "Sending…",
   "ok": "Thanks! We got your suggestion.",
   "errClaim": "Tell us what they’re selling first.",
   "errEmail": "That email doesn’t look right. Fix it, or leave it blank.",
   "errSend": "Something went wrong. Please try again later.",
   "off": "Suggestions aren’t open yet. Please check back soon.",
   "noscript": "Sending needs JavaScript turned on."
  }
 },
 "pages": {
  "deal": {
   "title": "Deal Calculator: Rental and Flip Numbers in 60 Seconds",
   "desc": "Enter a price and rent to see cash flow, cap rate and cash-on-cash, plus a flip check and a plain-English verdict. No signup, no sales call.",
   "crumb": "Deal Calculator",
   "h1": "Deal Calculator",
   "lead": "Check if a house works as a rental or a flip.",
   "keyPoints": [
    "Enter price, rehab, value and rent to see the numbers.",
    "See cash flow, cap rate and cash-on-cash for a rental.",
    "Check a flip with the 70% rule.",
    "Load an example, then try your own numbers."
   ],
   "intro": "Enter price, rent and costs to see if a house works as a rental or a flip.",
   "howto": [
    "Load an example or press “Try with my numbers.”",
    "Enter price, {{rehab}}, {{arv}} and expected rent.",
    "Add taxes, insurance and other costs. Pick your state for a typical tax rate.",
    "Set down payment, rate and term. Use 100% down for all cash.",
    "Read the results, then change one number at a time."
   ],
   "examples": [
    {
     "id": "maya",
     "name": "Maya",
     "title": "Maya, an ER nurse in Ohio with $15k saved",
     "story": "Maya has about $15,000 saved and is eyeing a $78,000 two-bedroom that needs paint and a water heater. A bank offers 15% down. Will rent cover everything, including {{vacancy}} and repairs?",
     "v": {
      "price": 78000,
      "closingPct": 2.5,
      "rehab": 1500,
      "arv": 92000,
      "rent": 1150,
      "taxesYear": 1000,
      "insuranceYear": 1000,
      "vacancyPct": 8,
      "managementPct": 8,
      "repairsPct": 8,
      "otherMonthly": 0,
      "downPct": 15,
      "ratePct": 7.5,
      "termYears": 30,
      "holdMonths": 4,
      "sellingPct": 8
     },
     "state": "OH"
    },
    {
     "id": "luisana",
     "name": "Luis and Ana",
     "title": "Luis and Ana, house hacking a duplex in Texas",
     "story": "Luis and Ana want to {{househack|house hack}}: buy a $300,000 duplex, live in one side and rent the other for $1,400. They compare any shortfall with the $1,650 rent they pay now.",
     "v": {
      "price": 300000,
      "closingPct": 3,
      "rehab": 0,
      "arv": 300000,
      "rent": 1400,
      "taxesYear": 5400,
      "insuranceYear": 2400,
      "vacancyPct": 5,
      "managementPct": 0,
      "repairsPct": 5,
      "otherMonthly": 190,
      "downPct": 3.5,
      "ratePct": 6.75,
      "termYears": 30,
      "holdMonths": 6,
      "sellingPct": 8
     },
     "state": "TX"
    },
    {
     "id": "derek",
     "name": "Derek",
     "title": "Derek, a contractor in Indiana weighing a flip",
     "story": "Derek found a dated three-bedroom for $120,000. About $35,000 of work could make it worth $205,000. Flip or rent? He checks both and the {{rule70}}.",
     "v": {
      "price": 120000,
      "closingPct": 3,
      "rehab": 35000,
      "arv": 205000,
      "rent": 1650,
      "taxesYear": 1500,
      "insuranceYear": 1400,
      "vacancyPct": 5,
      "managementPct": 8,
      "repairsPct": 5,
      "otherMonthly": 0,
      "downPct": 20,
      "ratePct": 9.5,
      "termYears": 30,
      "holdMonths": 5,
      "sellingPct": 8
     },
     "state": "IN"
    }
   ],
   "guide": [
    {
     "tier": "free",
     "h": "Cash flow comes first",
     "b": "{{cashflow|Cash flow}} is rent left after every cost and the loan payment. Leave room for {{vacancy}}, repairs and management."
    },
    {
     "tier": "free",
     "h": "Cap rate vs. cash-on-cash",
     "b": "The {{caprate}} compares {{noi}} with cost, as if you paid cash. {{coc}} looks at your cash and loan. A good cap rate can hide a weak cash-on-cash return."
    },
    {
     "tier": "free",
     "h": "The 70% rule for flips",
     "b": "The {{rule70}}: {{arv|ARV}} × 70% minus repairs. It leaves about 30% for {{closing}}, holding, selling costs and profit."
    },
    {
     "tier": "free",
     "h": "Where estimates go wrong",
     "b": "Common misses: rehab budgets, optimistic rent, and taxes that jump after a sale. Check local comps and get quotes."
    }
   ],
   "faq": [
    {
     "q": "What is a good cash-on-cash return?",
     "a": "There’s no single right number. Use it to compare deals."
    },
    {
     "q": "How is cap rate calculated here?",
     "a": "Yearly net operating income divided by price plus rehab, excluding the loan."
    },
    {
     "q": "Does this include appreciation or tax benefits?",
     "a": "No. It only tracks cash in and out."
    }
   ],
   "terms": [
    "arv",
    "rehab",
    "cashflow",
    "noi",
    "caprate",
    "coc",
    "rule70",
    "mao",
    "closing",
    "vacancy",
    "househack",
    "equity"
   ]
  },
  "brrrr": {
   "title": "BRRRR Calculator: See Your Cash Back After the Refi",
   "desc": "Run buy, rehab, rent, refinance, repeat: cash left in the deal, refinance cash-out and cash flow after the refi, with a plain-English verdict.",
   "crumb": "BRRRR Strategy",
   "h1": "BRRRR strategy",
   "lead": "See how much cash a refinance could give back.",
   "keyPoints": [
    "BRRRR: buy, rehab, rent, refinance, repeat.",
    "See how much cash a refinance could give back.",
    "See cash flow after the refinance.",
    "Test a lower value to see how sensitive the plan is."
   ],
   "intro": "BRRRR: buy, rehab, rent, refinance, repeat. Fix up a house, rent it, then {{refinance}} on the higher value to pull cash out.",
   "howto": [
    "Load an example or press “Try with my numbers.”",
    "Enter purchase price, {{rehab}} budget and timeline.",
    "Enter the {{arv}} and refinance terms, including {{ltv}}.",
    "Add rent and monthly costs. Read cash left in and cash flow.",
    "Try a lower ARV or LTV to test the plan."
   ],
   "examples": [
    {
     "id": "keisha",
     "name": "Keisha",
     "title": "Keisha, a mail carrier in Tennessee",
     "story": "Keisha saved about $50,000 and found a worn three-bedroom for $85,000. A short-term lender covers 90% while she spends $30,000 on repairs. She expects about $150,000 afterward and $1,450 rent.",
     "v": {
      "price": 85000,
      "closingPct": 2,
      "shortLoanPct": 90,
      "shortRatePct": 11,
      "rehabMonths": 4,
      "rehab": 30000,
      "holdingMonthly": 250,
      "arv": 150000,
      "ltvPct": 75,
      "refiRatePct": 7.25,
      "refiTermYears": 30,
      "refiCostPct": 3,
      "rent": 1450,
      "taxesYear": 1700,
      "insuranceYear": 1500,
      "vacancyPct": 6,
      "managementPct": 9,
      "repairsPct": 6,
      "otherMonthly": 0
     },
     "state": "TN"
    },
    {
     "id": "tompriya",
     "name": "Tom and Priya",
     "title": "Tom and Priya, paying cash in Pennsylvania",
     "story": "Tom and Priya buy a $110,000 house with cash and put in $45,000. A lender may refinance at 70% of the new value. How much cash comes back?",
     "v": {
      "price": 110000,
      "closingPct": 2,
      "shortLoanPct": 0,
      "shortRatePct": 0,
      "rehabMonths": 5,
      "rehab": 45000,
      "holdingMonthly": 400,
      "arv": 190000,
      "ltvPct": 70,
      "refiRatePct": 7,
      "refiTermYears": 30,
      "refiCostPct": 3,
      "rent": 1600,
      "taxesYear": 3400,
      "insuranceYear": 1300,
      "vacancyPct": 5,
      "managementPct": 9,
      "repairsPct": 6,
      "otherMonthly": 0
     },
     "state": "PA"
    }
   ],
   "guide": [
    {
     "tier": "free",
     "h": "Buy and rehab",
     "b": "Start with a property bought below its after-repair value. Many use cash or short-term {{hardmoney}}."
    },
    {
     "tier": "free",
     "h": "Rent",
     "b": "A tenant in place matters: many lenders look at the lease and rent."
    },
    {
     "tier": "free",
     "h": "Refinance",
     "b": "A {{cashout}} refinance is based on the appraised {{arv}}. Lenders often cap {{ltv}} around 70% to 75% and may require {{seasoning}}. Appraisals can come in low."
    },
    {
     "tier": "free",
     "h": "Repeat, carefully",
     "b": "Returned cash can fund the next deal, but the new loan and payment are bigger. Left-in {{equity}} is your cushion."
    }
   ],
   "faq": [
    {
     "q": "What does “cash left in the deal” mean?",
     "a": "Everything spent to buy, fix and hold it, minus cash returned by the refinance."
    },
    {
     "q": "What loan-to-value should I use?",
     "a": "Use a lender’s quote. If you don’t have one, try a few values."
    },
    {
     "q": "Is BRRRR risky?",
     "a": "It can be. It depends on the appraisal, rehab budget and rates."
    }
   ],
   "terms": [
    "arv",
    "ltv",
    "rehab",
    "hardmoney",
    "refinance",
    "cashout",
    "seasoning",
    "equity",
    "cashflow",
    "coc",
    "closing",
    "vacancy"
   ]
  },
  "wholesaling": {
   "title": "Wholesaling Calculator: Your Max Offer and Fee",
   "desc": "See how wholesaling works and find your highest offer and assignment fee in plain English. No signup, no sales call. Know your numbers before you bid.",
   "crumb": "Wholesaling Guide",
   "h1": "Wholesaling guide",
   "lead": "See your highest offer and the fee a deal leaves.",
   "keyPoints": [
    "A wholesaler contracts a property, then assigns the contract for a fee.",
    "Find your highest offer and the fee a deal leaves.",
    "Be upfront with sellers about assigning.",
    "Rules vary by state."
   ],
   "intro": "{{wholesaling|Wholesaling}}: put a property under contract, then pass the contract to an investor for a fee.",
   "notice": "Some states regulate wholesaling or require a license, and rules change. Check your state’s current rules before marketing a property you don’t own.",
   "howto": [
    "Load an example or press “Try with my numbers.”",
    "Enter the {{arv}} and an honest repair estimate.",
    "Set the buyer’s rule. Many use the {{rule70}}.",
    "Enter your target fee and contract price.",
    "Check if your price fits under your {{mao}} and what {{earnest}} is at risk."
   ],
   "examples": [
    {
     "id": "jordan",
     "name": "Jordan",
     "title": "Jordan, a part-time rideshare driver in Georgia",
     "story": "Jordan has a fixer under contract for $108,000. Fixed-up homes sell near $240,000.",
     "v": {
      "arv": 240000,
      "repairs": 45000,
      "buyerPct": 70,
      "fee": 10000,
      "contract": 108000,
      "earnest": 1000
     },
     "state": "GA"
    },
    {
     "id": "rosa",
     "name": "Rosa",
     "title": "Rosa, checking a deal in Arizona",
     "story": "Rosa agreed to $215,000 on a house worth about $380,000 fixed up. Does her $12,000 fee fit?",
     "v": {
      "arv": 380000,
      "repairs": 60000,
      "buyerPct": 75,
      "fee": 12000,
      "contract": 215000,
      "earnest": 2000
     },
     "state": "AZ"
    }
   ],
   "guide": [
    {
     "tier": "free",
     "h": "How a wholesale deal works",
     "b": "You sign a contract with a seller, then {{assignment|assign}} it to an {{endbuyer}} for an {{assignfee}}, or do a {{doubleclose}}."
    },
    {
     "tier": "free",
     "h": "Where the fee comes from",
     "b": "Your fee is the gap between your contract price and what an investor pays. The {{mao}} sets your ceiling."
    },
    {
     "tier": "free",
     "h": "Be upfront with sellers",
     "b": "Tell sellers you may assign the contract. Make sure it allows assignment. Only put down {{earnest}} you can afford to lose."
    },
    {
     "tier": "free",
     "h": "Rules vary by state",
     "b": "Some states regulate wholesaling or require a license. Check your state’s rules first."
    }
   ],
   "faq": [
    {
     "q": "Is wholesaling legal?",
     "a": "It depends on the state. Some regulate it or require a license. Check current rules."
    },
    {
     "q": "What is MAO in wholesaling?",
     "a": "Maximum allowable offer: the most you can pay the seller and still leave room for the buyer and your fee."
    },
    {
     "q": "What happens to my earnest money?",
     "a": "It depends on the contract. You may lose it if you can’t close or assign."
    }
   ],
   "terms": [
    "wholesaling",
    "assignment",
    "assignfee",
    "endbuyer",
    "doubleclose",
    "earnest",
    "mao",
    "arv",
    "rule70"
   ]
  },
  "section8": {
   "title": "Section 8 Rent Calculator: HUD Rent by County or ZIP",
   "desc": "Look up HUD Fair Market Rent by county or ZIP and bedroom count, with a plain-English Section 8 guide for landlords. No signup, no sales call.",
   "crumb": "Section 8 Guide",
   "h1": "Section 8 guide",
   "lead": "Look up HUD Fair Market Rent by county or ZIP.",
   "keyPoints": [
    "Look up HUD Fair Market Rent by county or ZIP.",
    "The tenant pays part of the rent; the housing authority pays the rest.",
    "Units must pass inspection and rent approval.",
    "You still screen tenants yourself."
   ],
   "intro": "Section 8 helps families pay rent in private housing. A local {{pha}} pays part of the rent directly to the landlord.",
   "howto": [
    "Load an example or press “Try with my numbers.”",
    "Pick your state, then county or town, or enter a ZIP.",
    "Choose bedrooms.",
    "Read the {{fmr}} and {{paystd}} range.",
    "Optionally add monthly costs to compare."
   ],
   "examples": [
    {
     "id": "denise",
     "name": "Denise",
     "title": "Denise, a retired teacher in Ohio",
     "story": "Denise inherited a three-bedroom in Cuyahoga County. Owning it costs about $1,150 a month. What rent level does HUD use there?",
     "v": {
      "st": "OH",
      "place": "Cuyahoga County",
      "beds": 3,
      "costs": 1150
     }
    },
    {
     "id": "andre",
     "name": "Andre",
     "title": "Andre, a warehouse supervisor in Texas",
     "story": "Andre is moving out of his two-bedroom condo in Harris County, which costs about $1,300 a month. Should he rent it out?",
     "v": {
      "st": "TX",
      "place": "Harris County",
      "beds": 2,
      "costs": 1300
     }
    }
   ],
   "guide": [
    {
     "tier": "free",
     "h": "How the money works",
     "b": "The tenant usually pays about 30% of adjusted income. The {{pha}} pays the rest, up to its {{paystd}}, directly to you."
    },
    {
     "tier": "free",
     "h": "Fair Market Rent",
     "b": "HUD publishes {{fmr}} yearly by area and bedrooms. Payment standards are usually 90% to 110% of it."
    },
    {
     "tier": "free",
     "h": "Inspection and rent approval",
     "b": "The unit must pass an {{inspection}}, and rent must pass {{rentreason}}. Flagged repairs must be fixed."
    },
    {
     "tier": "free",
     "h": "You still screen tenants",
     "b": "You choose and screen tenants as usual. Some places ban refusing {{voucher}} holders, so check local rules."
    }
   ],
   "faq": [
    {
     "q": "Will I get the full Fair Market Rent?",
     "a": "Not necessarily. The housing authority approves rent using its payment standard and similar units."
    },
    {
     "q": "Who pays what?",
     "a": "The tenant pays a share, often about 30% of adjusted income. The housing authority pays you the rest."
    },
    {
     "q": "Where does this data come from?",
     "a": "HUD’s published Fair Market Rents, linked under the result."
    }
   ],
   "terms": [
    "voucher",
    "pha",
    "hap",
    "fmr",
    "safmr",
    "paystd",
    "rentreason",
    "inspection",
    "tenantshare"
   ]
  },
  "disclaimer": {
   "title": "Disclaimer: Educational Only, Not Financial Advice",
   "desc": "Courseless Labs calculators, guides and simulators are educational only and are not financial, legal, tax or investment advice.",
   "h1": "Disclaimer",
   "sections": [
    {
     "h": "Education, not advice",
     "b": "Everything on this site, including our simulators, calculators, guides and examples, is for education only. It is not financial, legal, tax or investment advice, and it isn’t a recommendation to buy, sell or hold any property or investment."
    },
    {
     "h": "Estimates, not guarantees",
     "b": "Calculator results are estimates based on the numbers you enter and simple assumptions. Real results depend on many things the calculators don’t know. We make no promises about results or returns."
    },
    {
     "h": "Data can be out of date",
     "b": "We show public data, such as HUD Fair Market Rents and U.S. Census Bureau estimates, with the source and year. Data and laws vary by state and change over time, and we may not update every number right away."
    },
    {
     "h": "Examples are fictional",
     "b": "The people in our examples are fictional composites. Any resemblance to real people is a coincidence."
    },
    {
     "h": "Talk to a professional",
     "b": "Before you make a decision, consult a licensed professional, such as a real estate attorney, a tax professional or a licensed financial advisor in your state."
    }
   ]
  },
  "terms": {
   "title": "Terms of Use | Courseless Labs",
   "desc": "The plain-language terms for using the Courseless Labs website, calculators and guides.",
   "h1": "Terms of use",
   "sections": [
    {
     "h": "Using this site",
     "b": "You can use our resources for your own learning. Please don’t copy the site or resell its content."
    },
    {
     "h": "No advice",
     "b": "The site is educational only and is not financial, legal, tax or investment advice. See our <a href=\"/disclaimer/\">disclaimer</a>."
    },
    {
     "h": "No warranty",
     "b": "The site and its calculators are provided “as is.” We try to keep them accurate, but we don’t guarantee that they are complete, current or error-free."
    },
    {
     "h": "Limit of liability",
     "b": "To the extent the law allows, Courseless Labs isn’t responsible for losses or decisions made based on this site."
    },
    {
     "h": "Links to other sites",
     "b": "We link to other sites, like HUD and Instagram. We don’t control them, and their own terms apply."
    },
    {
     "h": "Changes",
     "b": "We may update these terms. The date below shows the latest version."
    }
   ]
  },
  "privacy": {
   "title": "Privacy Policy: Your Numbers Stay in Your Browser",
   "desc": "How Courseless Labs handles privacy: calculators run in your browser, and nothing you type into them is stored or sent to us. No signup needed.",
   "h1": "Privacy",
   "sections": [
    {
     "h": "Calculators run in your browser",
     "b": "Everything you type into our calculators stays in your browser. We don’t store it and don’t send it anywhere."
    },
    {
     "h": "What we save on your device",
     "b": "We save one thing in your browser’s local storage: your language choice, so the site remembers it. You can clear it at any time in your browser settings."
    },
    {
     "h": "Data files",
     "b": "When you look up Fair Market Rents, your browser downloads a public data file from our site for that state or ZIP code range. Like any page request, the hosting provider may log it."
    },
    {
     "h": "Hosting",
     "b": "This site is hosted on GitHub Pages. GitHub may collect technical information, such as IP addresses, to run and secure the service. See GitHub’s privacy statement for details."
    },
    {
     "h": "No trackers or embeds",
     "b": "We don’t use analytics, ads, cookies, tracking pixels or third-party embeds. Our fonts are served from our own site. Links to Instagram and other sites only take you there when you click them."
    },
    {
     "h": "Suggestion form",
     "b": "If you send a suggestion through the “What’s your guru selling?” form, the message and optional email are sent through a third-party form service (FormSubmit) to our inbox and used only to read suggestions and, if you gave an email, tell you when the tool is live."
    },
    {
     "h": "Pack purchases",
     "b": "Pack purchases go through Whop checkout. There is no notify form on the Packs page. Whop handles your payment details under its own privacy policy."
    },
    {
     "h": "Questions",
     "b": "Message us on <a href=\"https://www.instagram.com/courselesslabs/\" rel=\"noopener\">Instagram</a>. A contact email will be added after legal review."
    }
   ]
  },
  "legalUpdated": "Last updated: December 16, 2026"
 },
 "ui2": {
  "keyPoints": "Key points",
  "readMore": "Read more",
  "hubCalc": "Calculator",
  "hubGuide": "Guide",
  "navPacks": "Packs",
  "trackerTitle": "Lead tracker",
  "trackerIntro": "Keep a simple list of leads. It’s saved only in this browser.",
  "trAddress": "Address or lead",
  "trSource": "Source",
  "trStatus": "Status",
  "trNotes": "Notes",
  "trAdd": "Add lead",
  "trRemove": "Remove",
  "trEmpty": "No leads yet.",
  "trStatuses": [
   "New",
   "Contacted",
   "Talking",
   "Offer made",
   "Dead"
  ],
  "trSources": [
   "Driving for dollars",
   "Agent / MLS",
   "Wholesaler",
   "Direct mail",
   "Probate",
   "Expired listing",
   "Other"
  ],
  "packCardLink": "See the packs",
  "stepsTitle": "Steps"
 },
 "guides": {
  "sourcing": {
   "title": "Deal Sourcing Guide: How to Find Real Estate Deals",
   "desc": "Six ways investors find properties, from driving for dollars to probate, with honest pros and cons, plus a simple lead tracker that stays in your browser.",
   "crumb": "Deal Sourcing",
   "h1": "Deal Sourcing",
   "lead": "Where investors find properties, and what each way really costs.",
   "keyPoints": [
    "Pick one or two sources and work them every week.",
    "Each source trades money, time and competition.",
    "Log every lead and follow up politely.",
    "Run the numbers before you make an offer."
   ],
   "intro": "A “deal” is priced low enough to leave room for repairs, costs and profit.",
   "sections": [
    {
     "h": "Driving for dollars",
     "b": "Drive or walk neighborhoods and note houses that look vacant or neglected. <strong>Pros:</strong> cheap, and you see it yourself. <strong>Cons:</strong> slow, and you must follow local rules on contact and trespassing."
    },
    {
     "h": "MLS and agents",
     "b": "The {{mls}} is where agents list homes. <strong>Pros:</strong> clear info, photos, normal financing and inspections. <strong>Cons:</strong> the most competition, so deep discounts are rare."
    },
    {
     "h": "Wholesalers",
     "b": "A wholesaler sells you a contract for a fee. <strong>Pros:</strong> deals can come to you. <strong>Cons:</strong> the fee is in the price, and inspection time is often short. See the <a href=\"/resources/wholesaling/\">Wholesaling guide</a>."
    },
    {
     "h": "Direct mail",
     "b": "Mail letters to owners on a list, like absentee owners. <strong>Pros:</strong> you pick the audience. <strong>Cons:</strong> costs add up and response rates are usually low. Calls and texts are regulated."
    },
    {
     "h": "Probate",
     "b": "After a death, heirs sometimes sell through {{probate}}. <strong>Pros:</strong> less competition. <strong>Cons:</strong> slow courts and several heirs. Be respectful; never pressure anyone."
    },
    {
     "h": "Expired listings",
     "b": "A listing that ended without a sale. <strong>Pros:</strong> the owner already wanted to sell. <strong>Cons:</strong> price expectations may be unrealistic, and access often needs an agent or paid service."
    }
   ],
   "steps": [
    "Pick one or two sources that fit your time and budget. Work them weekly.",
    "Log every lead in the tracker below.",
    "Follow up politely. Most deals come from follow-up.",
    "Run the numbers with the <a href=\"/resources/deal-calculator/\">Deal Calculator</a> before you offer.",
    "Keep the sources that produce deals. Drop the rest."
   ],
   "faq": [
    {
     "q": "Which source is best for beginners?",
     "a": "No single best source. Many start with the MLS and add a low-cost source like driving for dollars."
    },
    {
     "q": "Is it legal to contact owners directly?",
     "a": "Usually yes, but rules on calls, texts, mail and door-knocking vary. Check local rules and respect do-not-call requests."
    },
    {
     "q": "Does the tracker send my leads anywhere?",
     "a": "No. It saves only in your browser."
    }
   ]
  },
  "llc": {
   "title": "LLC Basics for Real Estate: When It Helps, When It Doesn't",
   "desc": "Plain-English LLC basics for landlords: when an LLC helps, when it doesn't, the due-on-sale clause, why insurance comes first, and what to ask a CPA.",
   "crumb": "LLC Basics",
   "h1": "LLC Basics",
   "lead": "What an LLC does and doesn’t do for a rental.",
   "keyPoints": [
    "An LLC can help separate a rental from your personal finances.",
    "It isn’t a substitute for insurance.",
    "Moving a mortgaged property into an LLC can raise the due-on-sale clause.",
    "Talk to a CPA or attorney first."
   ],
   "notice": "General information, not legal or tax advice. Rules vary by state and lender. Talk to a CPA or attorney first.",
   "intro": "An {{llc}} is a state business entity some landlords use to separate a rental from personal finances. It never replaces insurance.",
   "sections": [
    {
     "h": "When an LLC can help",
     "b": "Keeps the property’s contracts, bank account and records separate. If set up and run properly, it may limit personal liability for some property claims. It can make partners easier."
    },
    {
     "h": "When an LLC doesn’t help much",
     "b": "No protection from your own negligence. Lenders may still require a personal guarantee. Mixing money or skipping filings can lose the protection. It adds fees and annual reports."
    },
    {
     "h": "Insurance comes first",
     "b": "Liability insurance, like a landlord policy and maybe an umbrella, is usually the first protection. An LLC is a second layer at most."
    },
    {
     "h": "The mortgage due-on-sale caveat",
     "b": "Most mortgages have a {{dueonsale}} clause: the lender can demand full repayment after a transfer. Moving a mortgaged property into an LLC isn’t clearly exempt. Ask your lender in writing first."
    },
    {
     "h": "Financing and taxes",
     "b": "LLC loans can have different rates or down payments, and some lenders won’t lend to a new LLC. Taxes depend on setup and number of owners."
    },
    {
     "h": "Talk to a CPA or attorney",
     "b": "Ask: What does it cost in my state? How is it taxed? Will my lender or insurer object? What insurance should I carry either way?"
    }
   ],
   "faq": [
    {
     "q": "Do I need an LLC to own a rental?",
     "a": "No. Many own rentals in their own name and rely on insurance."
    },
    {
     "q": "Can I move my mortgaged rental into an LLC?",
     "a": "Maybe. The due-on-sale clause may let the lender call the loan. Ask the lender and an attorney first."
    },
    {
     "q": "Does an LLC replace insurance?",
     "a": "No. Insurance comes first."
    }
   ]
  },
  "taxdeeds": {
   "title": "Tax Deeds and Tax Liens: How Auctions Work and the Risks",
   "desc": "How tax deed and lien auctions work, risks like title problems, redemption periods and occupied homes, and due-diligence steps. Rules vary by state.",
   "crumb": "Tax Deeds & Liens",
   "h1": "Tax Deeds & Liens",
   "lead": "How tax sales work, what can go wrong, and what to check first.",
   "keyPoints": [
    "Lien sales sell the debt; deed sales sell the property.",
    "Redemption periods can delay ownership or possession.",
    "Title problems and occupants are common risks.",
    "Rules vary by state and county."
   ],
   "notice": "General information, not legal advice. Rules vary by state and county. Check county rules and talk to an attorney or title company before bidding.",
   "intro": "When an owner doesn’t pay property taxes, the government may auction the tax debt or the property. The risks are real.",
   "sections": [
    {
     "h": "Tax lien vs. tax deed",
     "b": "In a {{taxlien}} sale you buy the unpaid tax debt, not the property. If the owner pays, you get your money back plus interest set by law. In a {{taxdeed}} sale, the property itself is sold."
    },
    {
     "h": "How auctions work",
     "b": "Counties post a list, a date, deposit rules and payment deadlines. Bidding can raise the price, or in lien sales lower the interest rate. Winners usually pay fast, and sales are often final."
    },
    {
     "h": "Risk: redemption periods",
     "b": "Owners may have a {{redemption}} period to pay and keep the property, before or after the sale. Until it ends, possession can be uncertain."
    },
    {
     "h": "Risk: title issues",
     "b": "A tax deed doesn’t always give clean, insurable title. Some liens survive, and notice mistakes can lead to challenges. A quiet title court action may be needed."
    },
    {
     "h": "Risk: condition and occupancy",
     "b": "You often can’t go inside before bidding, so repairs may be major. Occupants usually need a legal process to remove, which takes time."
    },
    {
     "h": "Due-diligence steps",
     "b": "Follow the steps below."
    }
   ],
   "faq": [
    {
     "q": "Are tax sale properties always cheap?",
     "a": "No. Bidding, repairs, legal costs and liens can erase the discount."
    },
    {
     "q": "Do I own the property right after winning?",
     "a": "Not always. Redemption, paperwork and title issues can delay it."
    },
    {
     "q": "Should I get professional help?",
     "a": "For title and legal questions, yes. Ask a local attorney or title company."
    }
   ]
  },
  "dscalc": {
   "title": "Dropshipping Profit Calculator: Real Profit per Order",
   "desc": "See real profit per dropshipping order after product cost, shipping, fees, ads and refunds. Margin, break-even ad cost and orders for a monthly target.",
   "crumb": "Dropshipping Profit Calculator",
   "h1": "Dropshipping Profit Calculator",
   "lead": "See what one order really leaves you.",
   "keyPoints": [
    "Profit per order after product, shipping, fees, ads and refunds.",
    "Margin % shows how much of each sale you keep.",
    "Break-even ad cost is the most you can spend per sale.",
    "Orders needed shows the volume behind a monthly target."
   ],
   "notice": "Educational estimate only. Fees, ad costs and refund rates vary. Enter your own numbers.",
   "intro": "Enter your costs. Results update as you type.",
   "sections": [],
   "steps": [
    "Enter product cost and shipping from your supplier.",
    "Enter your sale price.",
    "Enter platform and processing fees as percentages of the sale. Defaults are examples.",
    "Enter ad cost per sale and your refund rate.",
    "Read profit, margin and break-even ad cost."
   ],
   "faq": [
    {
     "q": "Are the default fees real?",
     "a": "No. They are example values. Check your platform’s and processor’s current pricing and enter it."
    },
    {
     "q": "How is break-even ad cost calculated?",
     "a": "Sale price minus product cost, shipping, fees and expected refunds. Spend more than that on ads per sale and you lose money."
    },
    {
     "q": "Does this include monthly app or plan costs?",
     "a": "No. It’s per order. Subtract fixed monthly costs from your monthly profit."
    }
   ]
  },
  "dsbasics": {
   "title": "Dropshipping Basics: How It Works and Where Money Goes",
   "desc": "How dropshipping works step by step, where the money flows between customer, store, supplier, platform and ads, and the risks to know first.",
   "crumb": "Dropshipping Basics",
   "h1": "Dropshipping Basics",
   "lead": "How it works, and who takes a cut.",
   "keyPoints": [
    "You sell online; a supplier ships to your customer.",
    "You never hold stock, but you own customer service.",
    "Platform, payment and ad costs come out of every sale.",
    "Margins are often thin. Run the numbers first."
   ],
   "notice": "General information, not business, legal or tax advice. No income is promised.",
   "intro": "Dropshipping means selling products you don’t stock. When a customer orders, you buy from a supplier who ships directly to them.",
   "sections": [
    {
     "h": "The basic flow",
     "b": "List a product. A customer pays you. You pay the supplier. The supplier ships to the customer.",
     "tab": "overview"
    },
    {
     "h": "Who takes a cut",
     "b": "Your platform or apps, payment processing, ads and refunds all reduce what you keep.",
     "tab": "overview"
    },
    {
     "h": "Courses about dropshipping",
     "b": "Some people earn more selling courses about dropshipping than selling products. Judge any course by what it teaches, not by income claims.",
     "tab": "risks"
    },
    {
     "h": "Common risks",
     "b": "Thin margins, slow shipping, supplier mistakes, refunds and chargebacks, and ad costs that rise.",
     "tab": "risks"
    }
   ],
   "steps": [
    "Pick a niche and research products.",
    "Find and vet a supplier.",
    "Set up a store and list products.",
    "Price with all costs included.",
    "Test with a small ad budget.",
    "Handle orders, shipping questions and refunds."
   ],
   "faq": [
    {
     "q": "Do I need inventory?",
     "a": "Usually no. The supplier holds and ships the product."
    },
    {
     "q": "Is dropshipping passive?",
     "a": "No. You handle listings, marketing, customer questions and problems."
    },
    {
     "q": "Can I lose money?",
     "a": "Yes. Ads, refunds and fees can cost more than you earn on sales."
    }
   ]
  },
  "dsproducts": {
   "title": "Finding Dropshipping Products: A Simple Scorecard",
   "desc": "Score a dropshipping product on margin, shipping time, competition, return or breakage risk and supplier reliability. No hype, just checks.",
   "crumb": "Finding Products",
   "h1": "Finding Products",
   "lead": "Score a product before you sell it.",
   "keyPoints": [
    "Check margin after all costs.",
    "Shipping time affects refunds and reviews.",
    "Crowded products are harder to stand out in.",
    "Test suppliers before relying on them."
   ],
   "notice": "General information, not business advice. A score is a checklist, not a prediction.",
   "intro": "There are no guaranteed “winning products”. Use the scorecard in the Tool tab to check the basics.",
   "sections": [
    {
     "h": "Start with margin",
     "b": "Use the Profit Calculator with realistic costs. If little is left, skip it.",
     "tab": "overview"
    },
    {
     "h": "Check delivery",
     "b": "Long shipping times can lead to complaints and refunds.",
     "tab": "overview"
    },
    {
     "h": "Watch the risks",
     "b": "Fragile items break. Sizing issues cause returns. Unreliable suppliers cause delays.",
     "tab": "risks"
    }
   ],
   "steps": [
    "List product ideas.",
    "Estimate costs and margin.",
    "Check shipping times.",
    "Order a sample.",
    "Score it in the scorecard.",
    "Test small before spending more."
   ],
   "faq": [
    {
     "q": "Should I order a sample?",
     "a": "Yes, if you can. It shows quality, packaging and real shipping time."
    },
    {
     "q": "Does a high score guarantee sales?",
     "a": "No. It only means fewer obvious problems."
    }
   ]
  },
  "dsmargins": {
   "title": "Dropshipping Margins and Fees: What to Check",
   "desc": "The costs that eat into dropshipping margins: product, shipping, platform plans, apps, payment processing, ads and refunds, with links to official pricing pages.",
   "crumb": "Margins and Fees",
   "h1": "Margins and Fees",
   "lead": "Every cut between the sale and your profit.",
   "keyPoints": [
    "Margin = what you keep ÷ sale price.",
    "Fees are often a percentage plus a fixed amount.",
    "Monthly plans and apps are fixed costs.",
    "Check current pricing before you plan."
   ],
   "notice": "Pricing changes. Check each provider’s current pricing page. Examples in the calculator aren’t quotes.",
   "intro": "Small fees add up on low-priced products. List every cost before you set a price.",
   "sections": [
    {
     "h": "Cost types",
     "b": "Per order: product, shipping, payment fees, platform transaction fees, ads, refunds. Monthly: plans and apps.",
     "tab": "overview"
    },
    {
     "h": "Where margins shrink",
     "b": "Discounts, refunds, chargebacks, currency conversion and rising ad costs.",
     "tab": "risks"
    }
   ],
   "steps": [
    "Write down your sale price.",
    "Add product and shipping cost.",
    "Add payment and platform fees from current pricing.",
    "Add ad cost per sale and expected refunds.",
    "Subtract from the sale price to get profit."
   ],
   "faq": [
    {
     "q": "Why don’t you list exact fees?",
     "a": "Fees vary by plan, country and payment method, and they change. Check current pricing."
    },
    {
     "q": "What is a good margin?",
     "a": "There’s no single number. It must cover fixed costs and your time."
    }
   ]
  },
  "dsflags": {
   "title": "Dropshipping Guru Red Flags: Spot the Pitch",
   "desc": "Common red flags in dropshipping guru pitches: income screenshots, quick-money claims, paid product lists, coaching upsells and fake urgency.",
   "crumb": "Guru Red Flags",
   "h1": "Guru Red Flags",
   "lead": "Spot a pitch before you pay for it.",
   "keyPoints": [
    "Income screenshots prove nothing.",
    "“X per month in 30 days” is a sales line.",
    "Paid product lists are often recycled.",
    "Urgency is a pressure tactic."
   ],
   "notice": "General information, not advice. Check any offer carefully before paying.",
   "intro": "Some sellers make their money teaching dropshipping, not doing it. These signs suggest a pitch.",
   "sections": [
    {
     "h": "Income screenshots",
     "b": "Easy to fake or cherry-pick. Revenue isn’t profit.",
     "tab": "risks"
    },
    {
     "h": "“X per month in 30 days”",
     "b": "Promises a timeline and income no one can guarantee.",
     "tab": "risks"
    },
    {
     "h": "Paid product lists",
     "b": "If a product reliably made money, why sell the list?",
     "tab": "risks"
    },
    {
     "h": "Coaching upsells",
     "b": "A cheap course leads to expensive coaching or mentorship.",
     "tab": "risks"
    },
    {
     "h": "Fake urgency",
     "b": "Countdown timers and “only 3 spots left” push quick decisions.",
     "tab": "risks"
    }
   ],
   "steps": [
    "Ask what exactly you get.",
    "Look for refund terms.",
    "Ignore income screenshots.",
    "Check if there is an upsell.",
    "Take your time. Real offers wait."
   ],
   "faq": [
    {
     "q": "Are all courses bad?",
     "a": "No. Judge them by clear content, fair terms and no income promises."
    },
    {
     "q": "What if I already paid?",
     "a": "Check the refund policy and your payment provider’s dispute options."
    }
   ]
  },
  "fincalc": {
   "title": "Loan Comparison Calculator: Conventional, FHA, DSCR, Hard Money",
   "desc": "Compare conventional, FHA, DSCR and hard-money loans for one rental deal: cash needed at closing, monthly payment, cash flow, cash-on-cash return, DSCR and total interest.",
   "crumb": "Loan Comparison Calculator",
   "h1": "Loan Comparison Calculator",
   "lead": "See what each loan really costs you.",
   "keyPoints": [
    "Compare four loan types for the same deal.",
    "Cash needed at closing = down payment + points + fees.",
    "Cash flow = rent − payment − taxes − insurance.",
    "Default rates are examples. Get current rates from a lender."
   ],
   "notice": "Educational estimate only. Rates, points and fees are examples. Your lender’s terms will differ.",
   "intro": "Enter the deal once, then set each loan’s down payment, rate, points and fees.",
   "sections": [
    {
     "h": "How the numbers are worked out",
     "b": "The loan is the price minus the down payment. Points are a percent of the loan. Cash needed at closing is the down payment plus points plus fees. Conventional, FHA and DSCR loans are amortized over the term. Hard money is interest-only by default, so its payment is interest only and the principal is due at the end.",
     "tab": "overview"
    },
    {
     "h": "What is left out",
     "b": "Cash flow here doesn’t subtract vacancy, repairs, management or FHA mortgage insurance premiums. Treat it as a best case. Hard-money loans are short-term, so check the balloon date against your hold period.",
     "tab": "risks"
    },
    {
     "h": "FHA is for homes you live in",
     "b": "FHA loans require at least one borrower to occupy the property, and investment properties are generally not eligible. It’s included so you can compare the math, for example a house hack where you live in one unit.",
     "tab": "risks"
    }
   ],
   "steps": [
    "Enter the price, rent, taxes and insurance.",
    "Set the loan term and your hold period.",
    "For each loan, enter the down payment, rate, points and fees from a lender.",
    "Compare cash needed, payment, cash flow, cash-on-cash, DSCR and interest.",
    "Check what is left out before deciding."
   ],
   "faq": [
    {
     "q": "Are the default rates current?",
     "a": "No. They are example values so the calculator shows something. Get current rates and terms from a lender."
    },
    {
     "q": "How is DSCR calculated?",
     "a": "Monthly rent divided by the monthly payment plus taxes and insurance. Above 1 means the rent covers those costs."
    },
    {
     "q": "Does cash-on-cash include repairs or vacancy?",
     "a": "No. It uses annual cash flow after the payment, taxes and insurance, divided by cash needed at closing."
    },
    {
     "q": "Can I use an FHA loan for a rental?",
     "a": "Generally no. FHA loans are for owner-occupied homes. You could live in one unit of a 2–4 unit property and rent the others."
    }
   ]
  },
  "finbasics": {
   "title": "Financing Basics: How Investment Property Loans Work",
   "desc": "How investment property financing works: down payment, loan, points, closing costs, payments and equity, with a simple diagram of where the money comes from.",
   "crumb": "Financing Basics",
   "h1": "Financing Basics",
   "lead": "Where the money comes from, and what it costs.",
   "keyPoints": [
    "You bring a down payment; the lender brings the rest.",
    "Points and closing costs are paid at closing.",
    "The payment covers interest and usually principal.",
    "Investment loans often cost more than loans for a home you live in."
   ],
   "notice": "General information, not financial, legal or tax advice.",
   "intro": "Most investment purchases mix your own cash with a loan secured by the property.",
   "sections": [
    {
     "h": "Down payment and loan",
     "b": "The down payment is your share of the price. The loan covers the rest. A bigger down payment means a smaller loan and payment, but more of your cash is tied up.",
     "tab": "overview"
    },
    {
     "h": "Points and closing costs",
     "b": "Points are upfront fees, each point usually 1% of the loan. Closing costs include lender, title and other fees. The Closing Disclosure lists them.",
     "tab": "overview"
    },
    {
     "h": "Payments and equity",
     "b": "Each payment usually pays interest plus some principal. The part that repays principal builds equity, along with any change in value.",
     "tab": "overview"
    },
    {
     "h": "Occupancy matters",
     "b": "Lenders price and underwrite loans differently for a primary residence, a second home and an investment property.",
     "tab": "overview"
    },
    {
     "h": "Risks",
     "b": "Payments continue when the property is vacant or needs repairs. If you can’t pay, the lender can foreclose. Rates and terms change over time.",
     "tab": "risks"
    }
   ],
   "steps": [
    "Estimate the price and your down payment.",
    "Ask lenders for written Loan Estimates.",
    "Compare rate, points, fees and term, not just the rate.",
    "Add taxes, insurance and reserves.",
    "Run the numbers in the loan comparison calculator."
   ],
   "faq": [
    {
     "q": "What is a point?",
     "a": "A fee equal to a percent of the loan, usually 1% per point, paid at closing."
    },
    {
     "q": "Why do investment loans cost more?",
     "a": "Lenders see more risk when the borrower doesn’t live in the property, so rates, down payments or fees are often higher."
    },
    {
     "q": "What is equity?",
     "a": "The property’s value minus what you owe on it."
    }
   ]
  },
  "fintypes": {
   "title": "Loan Types for Investment Property Compared",
   "desc": "Compare conventional, FHA, DSCR, hard money, private money and seller financing: typical down payment, who each fits, and the catches.",
   "crumb": "Loan Types",
   "h1": "Loan Types",
   "lead": "Six ways to finance, and the catches of each.",
   "keyPoints": [
    "FHA loans are for owner-occupied homes.",
    "DSCR loans qualify on the property’s rent.",
    "Hard money is short-term and expensive.",
    "Private and seller financing are negotiated deal by deal."
   ],
   "notice": "General information, not financial or legal advice. Terms vary by lender.",
   "intro": "Each loan type trades cost, speed and requirements differently.",
   "sections": [
    {
     "h": "Conventional and FHA",
     "b": "Conventional loans follow lender and investor guidelines. FHA loans are insured by the government and allow down payments as low as 3.5%, but require owner occupancy.",
     "tab": "overview"
    },
    {
     "h": "DSCR loans",
     "b": "A DSCR loan is judged mainly on whether the property’s rent covers its debt payments, rather than on your personal income. Rules and costs vary by lender.",
     "tab": "overview"
    },
    {
     "h": "Hard, private and seller money",
     "b": "Hard money lenders focus on the property and lend short-term. Private lenders are individuals. In seller financing, the seller lends you the price.",
     "tab": "overview"
    },
    {
     "h": "Catches to check",
     "b": "Balloon payments, prepayment penalties, personal guarantees, due-on-sale clauses and adjustable rates can all change the real cost.",
     "tab": "risks"
    }
   ],
   "faq": [
    {
     "q": "What does DSCR mean?",
     "a": "Debt service coverage ratio: the property’s income divided by its debt payments."
    },
    {
     "q": "Is FHA 3.5% down available for rentals?",
     "a": "FHA loans require the borrower to live in the property. Investment properties are generally not eligible."
    },
    {
     "q": "What is a balloon payment?",
     "a": "A large payment of the remaining balance due at the end of a short loan term."
    }
   ]
  },
  "finopm": {
   "title": "The “Other People’s Money” Myth: No Money Down Explained",
   "desc": "The guru line about using other people’s money or buying with no money down, versus reality: leverage cuts both ways, carrying costs and personal guarantees.",
   "crumb": "The “Other People’s Money” Myth",
   "h1": "The “Other People’s Money” Myth",
   "lead": "Borrowed money is still owed.",
   "keyPoints": [
    "“No money down” rarely means no costs.",
    "Leverage magnifies gains and losses.",
    "Carrying costs continue even when rent stops.",
    "Personal guarantees put your own assets on the line."
   ],
   "notice": "General information, not financial or legal advice.",
   "intro": "“Use other people’s money” sounds like the lender takes the risk. The debt is still yours.",
   "sections": [
    {
     "h": "The pitch vs. reality",
     "b": "<strong>Pros:</strong> A loan can let you buy with less of your own cash. <strong>Cons:</strong> You repay the loan with interest, pay points and fees, and carry the costs if the deal underperforms.",
     "tab": "overview"
    },
    {
     "h": "Leverage cuts both ways",
     "b": "A 10% rise in value can be a 40% gain on a 25% down payment. A 10% drop is a 40% loss on that cash. The dollar change is the same; it just looks bigger against a smaller amount of cash.",
     "tab": "overview"
    },
    {
     "h": "Carrying costs",
     "b": "Loan payments, taxes, insurance and upkeep continue during vacancy, repairs or a slow sale.",
     "tab": "risks"
    },
    {
     "h": "Personal guarantees",
     "b": "Loans to an LLC often require the owner to personally guarantee repayment. If the property doesn’t cover the debt, the lender may pursue the guarantor.",
     "tab": "risks"
    },
    {
     "h": "“No money down”",
     "b": "Even with no down payment, there are usually closing costs, reserves, repairs or higher rates. Ask what you pay in total.",
     "tab": "risks"
    }
   ],
   "faq": [
    {
     "q": "Is using other people’s money bad?",
     "a": "Not by itself. It’s a tool with costs and risks. Run the numbers, including a downside case."
    },
    {
     "q": "Does an LLC protect me from a personal guarantee?",
     "a": "Generally no. A personal guarantee is your own promise to repay."
    },
    {
     "q": "Can I lose more than my down payment?",
     "a": "Yes. Carrying costs, repairs, selling costs and a personal guarantee can add losses beyond the down payment."
    }
   ]
  },
  "finflags": {
   "title": "Financing Guru Red Flags: Funding Pitches to Question",
   "desc": "Financing-specific red flags in guru pitches: “fund your deals with our partners”, credit-stacking offers, paid funding programs and no-money-down promises.",
   "crumb": "Financing Red Flags",
   "h1": "Financing Red Flags",
   "lead": "Question the funding pitch before you pay.",
   "keyPoints": [
    "“Our funding partners” may be a referral funnel.",
    "Credit stacking adds debt you must repay.",
    "Paid “funding” programs sell access, not approval.",
    "No lender can promise approval."
   ],
   "notice": "General information, not advice. Check any offer carefully before paying.",
   "intro": "Some pitches sell funding instead of teaching how loans work. These signs suggest a sales pitch.",
   "sections": [
    {
     "h": "“Fund your deals with our partners”",
     "b": "May lead to lenders who pay the seller a referral fee, or to more paid programs.",
     "tab": "risks"
    },
    {
     "h": "Credit-stacking pitches",
     "b": "Opening many credit cards or loans to fund deals adds debt, fees and credit risk, whatever the property does.",
     "tab": "risks"
    },
    {
     "h": "Paid “funding” programs",
     "b": "An upfront fee for access to lenders or “approval” is a warning sign. You can approach lenders directly.",
     "tab": "risks"
    },
    {
     "h": "“No money down” promises",
     "b": "Promises that you won’t need your own money skip closing costs, reserves and risk.",
     "tab": "risks"
    },
    {
     "h": "Guaranteed approval",
     "b": "No legitimate lender guarantees approval before reviewing you and the property.",
     "tab": "risks"
    },
    {
     "h": "Pressure to act fast",
     "b": "Countdown timers and “limited spots” push you to pay before checking terms.",
     "tab": "risks"
    }
   ],
   "faq": [
    {
     "q": "Is credit stacking illegal?",
     "a": "Not necessarily, but it creates debt you owe personally. Read every card and loan agreement."
    },
    {
     "q": "Should I pay for access to lenders?",
     "a": "Be careful. Compare any paid program with contacting lenders directly."
    },
    {
     "q": "How do I check a lender?",
     "a": "Ask for a written Loan Estimate or term sheet, and check licensing with your state regulator."
    }
   ]
  }
 },
 "packs": {
  "title": "Optional Packs: Deal Spreadsheets and Checklists from $2.47",
  "desc": "Three optional tiers of ready-made spreadsheets and checklists: Starter $2.47, Toolkit $5.97, Everything $9.97. One-time purchase, no subscription.",
  "h1": "Packs",
  "lead": "Optional, ready-made files that save you setup time.",
  "intro": "Every calculator and guide on this site works fully, with no signup. Packs are for people who would rather start from a finished spreadsheet or checklist.",
  "compare": "Gurus often bundle stuff like this into $97+ “vaults” and call it a system, sometimes with mediocre spreadsheets. Ours starts at $2.47, and the spreadsheet actually does the math.",
  "priceNote": "One-time purchase. No subscription.",
  "inside": "What’s inside",
  "notTitle": "What it’s not",
  "notify": "Coming soon — get notified",
  "emailLabel": "Email",
  "emailOpt": "(optional)",
  "emailHelp": "Only if you want one email when this pack is available. Leave it blank to just see the details.",
  "send": "Notify me",
  "buy": "Buy",
  "buyNote": "One-time purchase. Secure checkout by Whop.",
  "ok": "Thanks. If you left an email, we’ll let you know when it’s available.",
  "okNoEmail": "Noted. Nothing was sent, because no email was entered.",
  "errEmail": "That email doesn’t look right.",
  "errSend": "Couldn’t send right now. Please try again later.",
  "items": [
   {
    "id": "starter",
    "name": "Starter",
    "price": "$2.47",
    "tag": "Tier 1",
    "d": "The Deal Analyzer spreadsheet, ready to use.",
    "inside": [
     "Deal Analyzer spreadsheet with rental, flip and BRRRR tabs",
     "Cash flow, cap rate, cash-on-cash and the 70% rule",
     "Plain-English notes on each input"
    ],
    "not": [
     "Not a course",
     "No coaching or calls",
     "Not financial advice"
    ]
   },
   {
    "id": "toolkit",
    "name": "Toolkit",
    "price": "$5.97",
    "tag": "Tier 2",
    "d": "Everything in Starter, plus sourcing and due-diligence files.",
    "inside": [
     "Everything in Starter",
     "Deal Sourcing scripts and tracker: polite outreach drafts, follow-ups and a lead tracker spreadsheet",
     "Due-Diligence checklists for tax deed and wholesale deals"
    ],
    "not": [
     "Not a course",
     "No coaching or calls",
     "No lead lists",
     "Not legal advice"
    ]
   },
   {
    "id": "everything",
    "name": "Everything",
    "price": "$9.97",
    "tag": "Tier 3",
    "d": "Everything in the Toolkit, plus the Landlord Toolkit and the Dropshipping Research Kit.",
    "inside": [
     "Everything in the Toolkit",
     "Landlord Toolkit: tenant screening checklist, move-in and move-out inspection checklist, rent ledger",
     "Dropshipping Research Kit: product research spreadsheet and supplier checklist"
    ],
    "not": [
     "Not a course",
     "No coaching or calls",
     "No legal forms for your state"
    ]
   }
  ],
  "whyH": "Why we charge anything",
  "why": "The tools stay free. Packs are optional time-savers for people who want a finished file. No “mastermind,” and nothing on this site costs more than $10. If a pack isn’t useful to you, you don’t need it.",
  "cards": {
   "deal": {
    "t": "Want this as a ready-made spreadsheet?",
    "p": "Starter · $2.47",
    "tier": "starter"
   },
   "brrrr": {
    "t": "Want the BRRRR numbers in a spreadsheet?",
    "p": "Starter · $2.47",
    "tier": "starter"
   },
   "section8": {
    "t": "Want the deal numbers in a ready-made spreadsheet?",
    "p": "Starter · $2.47",
    "tier": "starter"
   },
   "sourcing": {
    "t": "Want outreach drafts and a tracker spreadsheet?",
    "p": "Toolkit · $5.97",
    "tier": "toolkit"
   },
   "wholesaling": {
    "t": "Want a wholesale due-diligence checklist?",
    "p": "Toolkit · $5.97",
    "tier": "toolkit"
   },
   "taxdeeds": {
    "t": "Want a tax sale due-diligence checklist?",
    "p": "Toolkit · $5.97",
    "tier": "toolkit"
   },
   "llc": {
    "t": "Want landlord templates ready to use?",
    "p": "Everything · $9.97",
    "tier": "everything"
   },
   "dscalc": {
    "t": "Want a dropshipping research kit?",
    "p": "Everything · $9.97",
    "tier": "everything"
   },
   "dsbasics": {
    "t": "Want a dropshipping research kit?",
    "p": "Everything · $9.97",
    "tier": "everything"
   },
   "dsproducts": {
    "t": "Want a dropshipping research kit?",
    "p": "Everything · $9.97",
    "tier": "everything"
   },
   "dsmargins": {
    "t": "Want a dropshipping research kit?",
    "p": "Everything · $9.97",
    "tier": "everything"
   },
   "dsflags": {
    "t": "Want a dropshipping research kit?",
    "p": "Everything · $9.97",
    "tier": "everything"
   },
   "fincalc": {
    "t": "Want the deal numbers in a ready-made spreadsheet?",
    "p": "Starter · $2.47",
    "tier": "starter"
   },
   "finbasics": {
    "t": "Want the deal numbers in a ready-made spreadsheet?",
    "p": "Starter · $2.47",
    "tier": "starter"
   },
   "fintypes": {
    "t": "Want the deal numbers in a ready-made spreadsheet?",
    "p": "Starter · $2.47",
    "tier": "starter"
   },
   "finopm": {
    "t": "Want the deal numbers in a ready-made spreadsheet?",
    "p": "Starter · $2.47",
    "tier": "starter"
   },
   "finflags": {
    "t": "Want the deal numbers in a ready-made spreadsheet?",
    "p": "Starter · $2.47",
    "tier": "starter"
   }
  },
  "cardNote": "Optional. Everything on this page stays free.",
  "cardLink": "See packs"
 }
};

Object.assign(L.hub.cards, {
 "sbcalc": {
  "t": "Side Hustle Real Pay Calculator",
  "d": "True hourly pay after fees, costs, tax set-aside and unpaid admin time."
 },
 "sbbasics": {
  "t": "Picking a Side Business",
  "d": "Match ideas to your time, skills and startup cost."
 },
 "sbtaxes": {
  "t": "Taxes and Records",
  "d": "1099s, estimated taxes, deductions and what to keep."
 },
 "sbvalidate": {
  "t": "Validate Before You Spend",
  "d": "A cheap checklist and scorecard before you buy anything."
 },
 "sbflags": {
  "t": "Side Hustle Guru Red Flags",
  "d": "Passive income pitches, paid mentorships and recruiting schemes."
 },
 "ivcalc": {
  "t": "Compound Growth & Fees Calculator",
  "d": "See how contributions, an assumed return and fees change a balance."
 },
 "ivbasics": {
  "t": "Investing Basics",
  "d": "Stocks, bonds and funds, risk vs return, diversification."
 },
 "ivtrade": {
  "t": "Trading vs Investing",
  "d": "What regulators say about day trading, costs and taxes."
 },
 "ivfees": {
  "t": "Fees and Costs",
  "d": "Expense ratios, trading costs, advisory fees and fee drag."
 },
 "ivflags": {
  "t": "Trading Guru Red Flags",
  "d": "Signal groups, guaranteed returns, pump groups and fake gains."
 }
});
Object.assign(L.guides, {
 "sbcalc": {
  "title": "Side Hustle Real Pay Calculator: True Hourly Pay",
  "desc": "Work out what a side hustle really pays per hour after platform fees, materials, mileage, self-employment tax set-aside and unpaid admin hours.",
  "crumb": "Side Hustle Real Pay",
  "h1": "Side Hustle Real Pay Calculator",
  "lead": "What you keep per hour, not what the app shows.",
  "keyPoints": [
   "Counts fees, materials, mileage and other costs.",
   "Sets aside an example self-employment tax estimate.",
   "Includes unpaid admin hours.",
   "Compares your true hourly pay with a baseline wage you choose."
  ],
  "notice": "Educational estimate only. The tax rate is an example estimate. Not financial, legal, tax, or investment advice.",
  "intro": "Enter one month (or one week) of numbers. Results update as you type and are saved only in this browser.",
  "sections": [
   {
    "h": "Why the app's number isn’t your pay",
    "b": "Gross earnings ignore platform cuts, gas, supplies and the hours you spend messaging, invoicing and driving between jobs. Those hours are real work."
   },
   {
    "h": "About the self-employment tax figure",
    "b": "Self-employed people generally owe self-employment tax (Social Security and Medicare) on net earnings. The IRS lists the rate as 15.3%, figured on 92.35% of net earnings. This calculator uses that as an example estimate. Income tax is separate; add your own set-aside if you want."
   },
   {
    "h": "Limits",
    "b": "No vacation, health insurance, equipment wear or retirement savings are included unless you add them as other costs.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Enter what you were paid before any fees.",
   "Add platform fees, materials, mileage and other costs.",
   "Keep or change the example tax set-aside.",
   "Enter paid hours and unpaid admin hours.",
   "Compare your true hourly pay with your baseline wage."
  ],
  "faq": [
   {
    "q": "Is the 15.3% rate exact for me?",
    "a": "It’s an example estimate based on the IRS self-employment tax page. Your actual tax depends on your situation. Check the IRS page or a tax professional."
   },
   {
    "q": "What counts as admin hours?",
    "a": "Unpaid time the work needs: messaging customers, invoicing, shopping for supplies, driving between jobs and bookkeeping."
   }
  ]
 },
 "sbbasics": {
  "title": "Picking a Side Business: Time, Skill and Startup Cost",
  "desc": "A simple way to compare side business ideas by the time they take, the skills they need and what they cost to start.",
  "crumb": "Picking a Side Business",
  "h1": "Picking a Side Business",
  "lead": "Start from your time, skills and budget, not a trend.",
  "keyPoints": [
   "Hours per week you can actually give.",
   "Skills you already have.",
   "Cash you can afford to lose.",
   "How fast you can test it."
  ],
  "notice": "General information. Not financial, legal, tax, or investment advice.",
  "intro": "Most side businesses fall somewhere on two scales: how much time they take and how much money they need up front. Start where both are low.",
  "sections": [
   {
    "h": "Time",
    "b": "Be honest about hours after work, family and rest. A plan that needs 25 hours a week won’t fit into 6."
   },
   {
    "h": "Skill",
    "b": "Selling a skill you already have (writing, design, repairs, tutoring) is usually faster to test than learning a new one first."
   },
   {
    "h": "Startup cost",
    "b": "Inventory, equipment, ads and software add up. <strong>Pros:</strong> Low-cost ideas let you test cheaply. <strong>Cons:</strong> Low-cost ideas often have more competition."
   },
   {
    "h": "Common traps",
    "b": "Buying a course or kit before you have one paying customer. Signing long software contracts. Holding inventory nobody asked for.",
    "tab": "risks"
   }
  ],
  "steps": [
   "List skills people already ask you for.",
   "Write down hours per week you can give.",
   "Set a startup budget you could lose.",
   "Pick ideas in the low-time, low-cost corner.",
   "Test one before buying anything."
  ],
  "faq": [
   {
    "q": "Which side business pays best?",
    "a": "There’s no single answer. Pay depends on your skills, market and costs. Use the Real Pay calculator with your own numbers."
   },
   {
    "q": "Do I need to register a business?",
    "a": "It depends on where you live and what you do. Check your state and local rules and the SBA's guides."
   }
  ]
 },
 "sbtaxes": {
  "title": "Side Business Taxes and Records, Explained Plainly",
  "desc": "What side business owners commonly track: 1099 forms, estimated taxes, deductions and records, with links to the IRS.",
  "crumb": "Taxes and Records",
  "h1": "Taxes and Records",
  "lead": "What to track, explained plainly. Not advice.",
  "keyPoints": [
   "Side income is generally taxable, with or without a 1099.",
   "Estimated tax payments may apply.",
   "Keep receipts and mileage logs.",
   "Business vs hobby matters."
  ],
  "notice": "General information from IRS pages, explained plainly. Not financial, legal, tax, or investment advice. Check the IRS or a tax professional for your situation.",
  "intro": "Taxes are where side income quietly shrinks. Knowing what to track keeps surprises small.",
  "sections": [
   {
    "h": "1099 forms",
    "b": "Platforms and clients may send forms like 1099-NEC or 1099-K. The IRS says you must report income even if you don’t get a form."
   },
   {
    "h": "Estimated taxes",
    "b": "If no tax is withheld from your side income, the IRS says you may need to make estimated tax payments during the year. Payments are generally made quarterly; check the IRS page for current due dates."
   },
   {
    "h": "Deductions",
    "b": "Ordinary and necessary business expenses may be deductible. Mileage can use actual costs or the IRS standard mileage rate, which changes; check the current rate."
   },
   {
    "h": "Records",
    "b": "The IRS recommends keeping records that support income and expenses: receipts, invoices, bank statements and mileage logs."
   },
   {
    "h": "Hobby or business?",
    "b": "The IRS looks at factors like whether you run it like a business and depend on the income. The answer changes how income and expenses are treated.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Open a separate account for side income.",
   "Save every receipt the same day.",
   "Log miles as you drive.",
   "Set aside part of each payment for taxes.",
   "Check the IRS estimated tax page each quarter."
  ],
  "faq": [
   {
    "q": "I earned a little. Do I still report it?",
    "a": "The IRS says income from side work is generally reportable even if you don’t receive a form. Check the IRS gig economy page."
   },
   {
    "q": "How much should I set aside?",
    "a": "It depends on your situation. The Real Pay calculator uses an example estimate; a tax professional can give you a real number."
   }
  ]
 },
 "sbvalidate": {
  "title": "Validate a Side Business Before You Spend",
  "desc": "A cheap validation checklist and interactive scorecard to test a side business idea before buying courses, inventory or ads.",
  "crumb": "Validate Before You Spend",
  "h1": "Validate Before You Spend",
  "lead": "Get a real yes from a real customer first.",
  "keyPoints": [
   "Talk to likely customers.",
   "Get a paid pre-order or deposit.",
   "Test with a tiny budget.",
   "Set a stop date."
  ],
  "notice": "General information. Not financial, legal, tax, or investment advice.",
  "intro": "Validation means proof that people will pay, not that friends say it’s a good idea.",
  "sections": [
   {
    "h": "Cheap tests",
    "b": "A one-page description, a message to ten likely customers or a small local listing. Spend hours, not hundreds."
   },
   {
    "h": "What counts as proof",
    "b": "Money or a firm commitment: a deposit, a paid pilot, a booked job. Likes and compliments don’t count."
   },
   {
    "h": "Do the math first",
    "b": "Run the Real Pay calculator with honest costs and hours before you commit."
   },
   {
    "h": "Warning signs",
    "b": "Only friends say yes. Nobody will pay before it’s finished. You need to buy a course to get started.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Write the offer in two sentences.",
   "Ask ten likely buyers.",
   "Ask for a deposit or paid pilot.",
   "Run the numbers.",
   "Decide by your stop date."
  ],
  "faq": [
   {
    "q": "How many people should I ask?",
    "a": "Enough to see a pattern. Ten real conversations beat a hundred likes."
   },
   {
    "q": "Should I build a website first?",
    "a": "Usually not. A simple page or message is enough to test interest."
   }
  ]
 },
 "sbflags": {
  "title": "Side Hustle Guru Red Flags: Passive Income Pitches",
  "desc": "Red flags in side hustle pitches: passive income promises, six figures from your phone, paid mentorships and MLM-style recruiting.",
  "crumb": "Guru Red Flags",
  "h1": "Side Hustle Guru Red Flags",
  "lead": "Spot the pitch before it costs you.",
  "keyPoints": [
   "“Passive” usually means someone else is selling to you.",
   "Income screenshots prove nothing.",
   "Recruiting pay is a warning sign.",
   "Pressure to buy now is a tell."
  ],
  "notice": "General information, not advice. Check any offer carefully before paying.",
  "intro": "Some people earn more selling side hustle dreams than doing side hustles. These signs suggest a pitch.",
  "sections": [
   {
    "h": "“Passive income”",
    "b": "Real businesses need work: customers, support, taxes. Pitches that promise money while you sleep skip the hard parts.",
    "tab": "risks"
   },
   {
    "h": "“Six figures from your phone”",
    "b": "Big income claims with no typical results or costs shown. Revenue isn’t profit, and one person's result isn’t yours.",
    "tab": "risks"
   },
   {
    "h": "Paid mentorship upsells",
    "b": "A cheap course leads to a costly “inner circle” or coaching call. Ask what you get, in writing, and the refund terms.",
    "tab": "risks"
   },
   {
    "h": "MLM-style recruiting",
    "b": "If pay depends more on recruiting people or buying inventory than on selling to real customers, the FTC says to be careful.",
    "tab": "risks"
   },
   {
    "h": "Urgency and secrecy",
    "b": "“Only 3 spots left”, “don't tell anyone”. Real opportunities survive a night's sleep and a second opinion.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Ask what exactly you get.",
   "Ask for typical results, not best cases.",
   "Read the refund terms.",
   "Search the offer name with “complaint”.",
   "Wait 48 hours before paying."
  ],
  "faq": [
   {
    "q": "Are all side hustle courses bad?",
    "a": "No. Judge them on clear content, fair refunds and no income promises."
   },
   {
    "q": "Is MLM illegal?",
    "a": "Not always, but pyramid schemes are. The FTC explains how to tell the difference."
   }
  ]
 },
 "ivcalc": {
  "title": "Compound Growth & Fees Calculator: See What Fees Cost",
  "desc": "See how a starting amount, monthly contributions, an assumed return and annual fees change an ending balance over time. Education only.",
  "crumb": "Compound Growth & Fees",
  "h1": "Compound Growth & Fees Calculator",
  "lead": "Small fees, long timelines, big difference.",
  "keyPoints": [
   "Growth with and without fees, side by side.",
   "The return is an assumption you choose, not a prediction.",
   "Shows total fees cost over time.",
   "Saved only in this browser."
  ],
  "notice": "Education only. Not financial, legal, tax, or investment advice. The assumed return isn’t a prediction; real returns vary and can be negative.",
  "intro": "Change the numbers and watch the two lines. The gap between them is what fees cost.",
  "sections": [
   {
    "h": "Compound growth",
    "b": "Growth earns growth on itself over time. The SEC's Investor.gov explains compound interest and offers its own calculator."
   },
   {
    "h": "Why fees matter",
    "b": "A yearly fee comes out of the whole balance every year, so the cost compounds too. Investor.gov explains how an expense ratio works."
   },
   {
    "h": "Limits",
    "b": "Real returns aren’t steady. Taxes, inflation and timing aren’t modeled. This is a what-if tool, not a forecast.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Enter a starting amount.",
   "Add a monthly contribution.",
   "Choose an assumed yearly return.",
   "Enter an annual fee percentage.",
   "Compare the two lines and the fee cost."
  ],
  "faq": [
   {
    "q": "What return should I use?",
    "a": "We don’t recommend one. Try several, including low and zero, to see the range. It’s an assumption, not a prediction."
   },
   {
    "q": "How are fees modeled?",
    "a": "The annual fee percentage is taken from the balance monthly (one twelfth each month), after growth and contributions."
   }
  ]
 },
 "ivbasics": {
  "title": "Investing Basics: Stocks, Bonds, Funds and Diversification",
  "desc": "Plain explanations of stocks, bonds and funds, the risk and return trade-off, and diversification, with SEC and FINRA sources. Education only.",
  "crumb": "Investing Basics",
  "h1": "Investing Basics",
  "lead": "The building blocks, minus the hype.",
  "keyPoints": [
   "Stocks are ownership; bonds are loans.",
   "Funds pool many investments.",
   "Higher potential return comes with higher risk.",
   "Diversification spreads risk; it does not remove it."
  ],
  "notice": "Education only. Not financial, legal, tax, or investment advice.",
  "intro": "Before anyone sells you a system, know the basic pieces.",
  "sections": [
   {
    "h": "Stocks",
    "b": "A share of a company. Value can rise or fall, sometimes sharply. Investor.gov and FINRA explain how stocks work."
   },
   {
    "h": "Bonds",
    "b": "A loan to a government or company that pays interest. Bonds carry their own risks, such as interest rate and credit risk."
   },
   {
    "h": "Funds",
    "b": "Mutual funds and exchange-traded funds pool money to hold many investments. They charge fees, shown as an expense ratio."
   },
   {
    "h": "Risk vs return",
    "b": "Investments with higher potential returns generally carry more risk of loss. No investment is free of risk."
   },
   {
    "h": "Diversification",
    "b": "Spreading money across different investments can reduce the impact of any one loss. It doesn’t guarantee a profit or protect against all losses.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "Which should I buy?",
    "a": "We don’t make recommendations. This page explains concepts only. Consider a licensed professional for advice."
   },
   {
    "q": "Is diversification a guarantee?",
    "a": "No. Investor.gov notes it can help manage risk but does not ensure a profit or guarantee against loss."
   }
  ]
 },
 "ivtrade": {
  "title": "Trading vs Investing: What Regulators Say About Day Trading",
  "desc": "Why day trading is risky, why costs and taxes matter, using only statements from the SEC, FINRA and the IRS. Education only.",
  "crumb": "Trading vs Investing",
  "h1": "Trading vs Investing",
  "lead": "What the regulators actually say.",
  "keyPoints": [
   "The SEC calls day trading highly risky.",
   "Costs add up with every trade.",
   "Short-term gains are taxed differently.",
   "Margin can magnify losses."
  ],
  "notice": "Education only. Every claim here links to an official source. Not financial, legal, tax, or investment advice.",
  "intro": "Investing usually means holding for years. Trading means frequent buying and selling. They carry very different costs and risks.",
  "sections": [
   {
    "h": "The SEC on day trading",
    "b": "The SEC writes that most individual investors do not have the wealth, the time or the temperament to make money and to sustain the devastating losses that day trading can bring."
   },
   {
    "h": "Costs",
    "b": "The SEC notes day traders have high expenses, including commissions, training and computers, and should know how much they need to make just to break even."
   },
   {
    "h": "Margin",
    "b": "FINRA warns that frequent intraday trading comes with risks, particularly on margin, including losing some or all of your investment."
   },
   {
    "h": "Taxes",
    "b": "The IRS says assets held one year or less produce short-term gains or losses, generally taxed differently from long-term gains. Frequent trading means mostly short-term results.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "Does everyone lose at day trading?",
    "a": "We only repeat what regulators say: the SEC calls it highly risky and says most individual investors are not positioned to sustain its losses."
   },
   {
    "q": "Is trading illegal?",
    "a": "No. The SEC says day trading is neither illegal nor unethical, but it can be highly risky."
   }
  ]
 },
 "ivfees": {
  "title": "Investment Fees and Costs: Expense Ratios and Fee Drag",
  "desc": "How expense ratios, trading costs and advisory fees reduce a balance over time, with an interactive fee drag chart. Education only.",
  "crumb": "Fees and Costs",
  "h1": "Fees and Costs",
  "lead": "The one number you can control.",
  "keyPoints": [
   "Expense ratios are charged every year.",
   "Trading costs add up with frequency.",
   "Advisory fees are often a % of assets.",
   "Fees compound like growth does, in reverse."
  ],
  "notice": "Education only. Not financial, legal, tax, or investment advice.",
  "intro": "Returns are uncertain. Fees are certain. Drag the fee and watch the gap grow.",
  "sections": [
   {
    "h": "Expense ratios",
    "b": "A fund's yearly operating cost as a percentage of your investment. Investor.gov explains how it reduces returns."
   },
   {
    "h": "Trading costs",
    "b": "Commissions, spreads and other costs each time you buy or sell. More trades mean more costs."
   },
   {
    "h": "Advisory fees",
    "b": "Advisers often charge a percentage of assets each year, a flat fee or hourly. Ask for every fee in writing."
   },
   {
    "h": "Hidden in plain sight",
    "b": "A fee that sounds small is charged on the whole balance, every year, for as long as you hold.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "What is a good fee?",
    "a": "We don’t recommend products. Compare total costs in writing and use the chart to see their effect."
   },
   {
    "q": "Where do I find a fund's fees?",
    "a": "In its prospectus and fee table. Investor.gov explains what to look for."
   }
  ]
 },
 "ivflags": {
  "title": "Trading Guru Red Flags: Signals, Pumps and Fake Gains",
  "desc": "Red flags in trading-course and signal-group pitches: guaranteed returns, pump groups, prop-firm challenge upsells and fake gain screenshots.",
  "crumb": "Guru Red Flags",
  "h1": "Trading Guru Red Flags",
  "lead": "If it sounds guaranteed, it isn't.",
  "keyPoints": [
   "Guaranteed returns are a classic fraud sign.",
   "Group buy calls can be pump and dumps.",
   "Gain screenshots are easy to fake.",
   "Paid challenges make money on fees."
  ],
  "notice": "General information, not advice. Check any offer carefully and use official sources.",
  "intro": "Regulators warn about many of these pitches by name. Here is what to watch for.",
  "sections": [
   {
    "h": "“Guaranteed returns”",
    "b": "All investments carry risk. A promise of guaranteed high returns is a classic warning sign. Investor.gov explains how to avoid fraud.",
    "tab": "risks"
   },
   {
    "h": "Signal groups and chat pumps",
    "b": "Groups that tell members what to buy at the same moment can be pump-and-dump schemes. Investor.gov explains how they work.",
    "tab": "risks"
   },
   {
    "h": "Fake screenshots of gains",
    "b": "Screens of big wins are easy to edit, cherry-pick or show from demo accounts. The SEC warns about investment fraud on social media.",
    "tab": "risks"
   },
   {
    "h": "Prop-firm challenge upsells",
    "b": "You pay a fee to try for a “funded account”, and resets cost more. Read the rules and refund terms; ask how many paying users ever get paid.",
    "tab": "risks"
   },
   {
    "h": "Pressure and secrecy",
    "b": "“Last chance”, “VIP only”, “don't tell anyone”. Pressure is a sales tool, not a strategy.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "Are all trading courses scams?",
    "a": "No. But no course can guarantee returns, and income or return promises are a warning sign."
   },
   {
    "q": "Where can I check a person or firm?",
    "a": "Investor.gov and FINRA offer tools to check registration. The CFTC has resources for futures and other markets."
   }
  ]
 }
});

Object.assign(L.hub.cards, {
 "trwhat": {
  "t": "What Trading Is",
  "d": "Day trading, margin, options and short selling, in plain words."
 },
 "trcalc": {
  "t": "Trading Costs Calculator",
  "d": "Yearly costs of frequent trading and the gain needed to break even."
 },
 "trstudies": {
  "t": "What the Studies Found",
  "d": "What regulators and published research report about day traders."
 },
 "trmargin": {
  "t": "Margin and Day Trading Rules",
  "d": "Borrowed money, and how the pattern day trader rule changed in 2026."
 }
});
Object.assign(L.guides, {
 "trwhat": {
  "title": "What Trading Is: Day Trading, Margin, Options, Short Selling",
  "desc": "Plain-word explanations of day trading, margin, options and short selling, with SEC and FINRA sources. Education only.",
  "crumb": "What Trading Is",
  "h1": "What Trading Is",
  "lead": "The words traders use, explained simply.",
  "keyPoints": [
   "Trading means buying and selling often, sometimes within one day.",
   "Margin means borrowing money from the broker.",
   "Options are contracts, not shares.",
   "Short selling bets on a price falling."
  ],
  "notice": "Education only. Not financial, legal, tax, or investment advice.",
  "intro": "Before anyone sells you a trading system, know what the basic words mean.",
  "sections": [
   {
    "h": "Trading vs investing",
    "b": "Investing usually means holding for years. Trading means buying and selling often to profit from short price moves. See <a href=\"/resources/investing-basics/trading-vs-investing/\">Trading vs Investing</a>."
   },
   {
    "h": "Day trading",
    "b": "Buying and selling the same investment on the same day. Investor.gov has a plain definition."
   },
   {
    "h": "Margin",
    "b": "Borrowing money from the broker to buy more than your cash allows. It can make gains bigger, and losses bigger too, even beyond what you put in."
   },
   {
    "h": "Options",
    "b": "A contract that gives the right, but not the obligation, to buy or sell something at a set price by a set date. Options can expire worthless."
   },
   {
    "h": "Short selling",
    "b": "Borrowing shares, selling them, and hoping to buy them back cheaper. If the price rises, losses can keep growing.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "Should I start trading?",
    "a": "We don’t make recommendations. This page only explains terms. Consider a licensed professional for advice."
   },
   {
    "q": "Where are the red flags?",
    "a": "See Trading Guru Red Flags for signal groups, guaranteed returns and fake screenshots."
   }
  ]
 },
 "trcalc": {
  "title": "Trading Costs Calculator: Yearly Costs and Break-Even Gain",
  "desc": "Estimate the yearly cost of frequent trading from trades per month, fees, spread and other costs, and the gain needed just to break even. Education only.",
  "crumb": "Trading Costs",
  "h1": "Trading Costs Calculator",
  "lead": "Every trade has a cost. See what a year of them adds up to.",
  "keyPoints": [
   "Counts fees, the spread and other costs.",
   "Shows yearly costs in dollars.",
   "Shows the yearly gain needed just to break even.",
   "Saved only in this browser."
  ],
  "notice": "Education only. Not financial, legal, tax, or investment advice. All inputs are example values you can change.",
  "intro": "The spread is the gap between the price to buy and the price to sell. It is a cost on every round trip (a buy plus a sell).",
  "sections": [
   {
    "h": "What counts as a cost",
    "b": "Commissions or fees per trade, the spread, and other costs such as data or software subscriptions. Taxes can add more; see the IRS page on capital gains."
   },
   {
    "h": "Break-even gain",
    "b": "The amount your trades must gain in a year just to cover costs, before any profit. Here it is also shown as a percent of the account size."
   },
   {
    "h": "Limits",
    "b": "Real costs vary by broker, investment and order size. Slippage (getting a worse price than expected) is not included unless you add it to the spread.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Enter trades per month.",
   "Enter the average amount per trade.",
   "Add the fee per trade and the spread.",
   "Add other yearly or monthly costs.",
   "Compare yearly costs with your account size."
  ],
  "faq": [
   {
    "q": "Are the default costs real?",
    "a": "No. They are example values. Check your own broker’s fee schedule."
   },
   {
    "q": "Does breaking even mean profit?",
    "a": "No. Breaking even means covering costs only."
   }
  ]
 },
 "trstudies": {
  "title": "What the Studies Found About Day Trading",
  "desc": "What the SEC, FINRA and published research report about day trader results, quoted with sources. Education only.",
  "crumb": "What the Studies Found",
  "h1": "What the Studies Found",
  "lead": "What regulators and researchers report, with links.",
  "keyPoints": [
   "The SEC calls day trading highly risky.",
   "One Brazil study found most persistent day traders lost money.",
   "A Taiwan study looked at day trader skill.",
   "Results from one market or period may not apply elsewhere."
  ],
  "notice": "Education only. Findings below are reported as each source states them. Not financial, legal, tax, or investment advice.",
  "intro": "Course sellers often show winners. Research looks at everyone.",
  "sections": [
   {
    "h": "The SEC",
    "b": "The SEC writes that most individual investors do not have the wealth, the time or the temperament to make money and to sustain the devastating losses that day trading can bring."
   },
   {
    "h": "Brazil study (2019)",
    "b": "In “Day Trading for a Living?”, researchers followed people who began day trading equity futures in Brazil between 2013 and 2015. The study found that 97% of those who kept going for more than 300 days lost money. That is this study’s finding for that market and period."
   },
   {
    "h": "Taiwan study (2014)",
    "b": "“The Cross-Section of Speculator Skill: Evidence from Day Trading” studied day traders in Taiwan and whether some showed lasting skill. Read it for its methods and results."
   },
   {
    "h": "Limits of studies",
    "b": "Each study covers one market and period. Past results do not predict anyone’s future results.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "Do these studies say everyone loses?",
    "a": "No. They report results for the groups studied. We quote them as their authors report them."
   },
   {
    "q": "Why not quote course results?",
    "a": "Seller-reported results are hard to check. We use regulators and published research."
   }
  ]
 },
 "trmargin": {
  "title": "Margin and the Pattern Day Trader Rule: What Changed in 2026",
  "desc": "How margin (borrowing from the broker) works and how FINRA replaced the pattern day trader rules with new intraday margin requirements in 2026. Education only.",
  "crumb": "Margin and Day Trading Rules",
  "h1": "Margin and Day Trading Rules",
  "lead": "Borrowed money, and a rule that changed.",
  "keyPoints": [
   "Margin is borrowed money and can magnify losses.",
   "FINRA adopted new intraday margin requirements.",
   "They took effect June 4, 2026.",
   "Brokers may transition until October 20, 2027, so ask yours."
  ],
  "notice": "Education only. Rules change; check FINRA and your broker. Not financial, legal, tax, or investment advice.",
  "intro": "Margin lets you trade with borrowed money. The rules around frequent trading changed in 2026.",
  "sections": [
   {
    "h": "How margin works",
    "b": "You borrow from the broker, using your account as backing. If losses grow, the broker can ask for more money or sell your positions."
   },
   {
    "h": "The old rule",
    "b": "Under the old FINRA rules, a customer who made four or more day trades in five business days could be marked a “pattern day trader” and needed at least $25,000 in the margin account."
   },
   {
    "h": "What changed",
    "b": "FINRA says it adopted new intraday margin requirements that replace the old day trading margin requirements, including those for pattern day traders. They took effect June 4, 2026, with a transition period until October 20, 2027. Your broker may still use the old rules during the transition."
   },
   {
    "h": "Intraday margin",
    "b": "FINRA explains that intraday margin is based on positions during the trading day, not just at the end. If the account falls short, the firm expects the gap to be fixed promptly.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "Does the $25,000 rule still apply to me?",
    "a": "It depends on your broker during the transition period, which FINRA says runs until October 20, 2027. Ask your broker which rules it uses."
   },
   {
    "q": "Is margin safe?",
    "a": "FINRA warns frequent intraday trading carries risks, particularly on margin, including losing some or all of your investment."
   }
  ]
 }
});


/* upsells: pack card mapping + thumbnails, side business kit in Everything */
(function(){var C={"section8": {"t": "Want rent ledgers and landlord templates ready to use?", "p": "Everything · $9.97", "tier": "everything", "img": "rent"}, "deal": {"img": "deal"}, "brrrr": {"img": "deal"}, "fincalc": {"img": "deal"}, "finbasics": {"img": "deal"}, "fintypes": {"img": "deal"}, "finopm": {"img": "deal"}, "finflags": {"img": "deal"}, "sourcing": {"img": "lead"}, "wholesaling": {"img": "lead"}, "taxdeeds": {"img": "lead"}, "llc": {"img": "rent"}, "dscalc": {"img": "prod"}, "dsbasics": {"img": "prod"}, "dsproducts": {"img": "prod"}, "dsmargins": {"img": "prod"}, "dsflags": {"img": "prod"}, "sbcalc": {"t": "Want a side business spreadsheet for your hourly rate and records?", "p": "Everything · $9.97", "tier": "everything", "img": "side"}, "sbbasics": {"t": "Want a side business spreadsheet for your hourly rate and records?", "p": "Everything · $9.97", "tier": "everything", "img": "side"}, "sbtaxes": {"t": "Want an income and expense log for your side business?", "p": "Everything · $9.97", "tier": "everything", "img": "side"}, "sbvalidate": {"t": "Want a side business spreadsheet for your hourly rate and records?", "p": "Everything · $9.97", "tier": "everything", "img": "side"}, "sbflags": {"t": "Want a side business spreadsheet for your hourly rate and records?", "p": "Everything · $9.97", "tier": "everything", "img": "side"}};Object.keys(C).forEach(function(k){L.packs.cards[k]=Object.assign({},L.packs.cards[k]||{},C[k]);});
var E=L.packs.items.filter(function(i){return i.id==='everything';})[0]; if(E){E.d="Everything in the Toolkit, plus the Landlord Toolkit, the Dropshipping Research Kit and the Side Business Kit."; if(E.inside.indexOf("Side Business Kit: real hourly rate calculator, income and expense log, and a start-here guide")<0) E.inside.push("Side Business Kit: real hourly rate calculator, income and expense log, and a start-here guide");}})();

if (typeof module === "object" && module.exports) module.exports = L;
else { root.CL_I18N = root.CL_I18N || {}; root.CL_I18N.en = L; }
})(typeof window !== "undefined" ? window : this);
