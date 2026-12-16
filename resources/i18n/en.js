/* Courseless Labs resources: English strings.
   Every UI label and all page content lives here (and in es.js). To add a language, copy this file to
   i18n/<code>.js, translate the values (keep the keys), and add the code to LANGS in assets/app.js.
   Content markup:  {{arv}} shows a tap-to-define glossary term using its default label;
                    {{arv|after-repair value}} uses custom text. Simple HTML (<strong>, <em>, <a>) is allowed.
   Paid-bundle note: every guide section has tier:"free". A later detailed version can add sections with
   tier:"detailed" (rendered only when that tier is unlocked) without touching the free ones. */
(function (root) {
var L = {
  code: "en", name: "English", locale: "en-US",
  ui: {
    skip: "Skip to content",
    navResources: "Resources", navCurb: "Curb Appeal", navInstagram: "Instagram", navLabel: "Main",
    langLabel: "Language",
    crumbResources: "Resources",
    footerTag: "Be your own guru.",
    footerLinks: "Links", footerDisclaimer: "Disclaimer", footerTerms: "Terms", footerPrivacy: "Privacy",
    free: "Free", eyebrowHub: "Resources", comingSoon: "Coming soon", soonTag: "Soon", open: "Open",
    tagCalculator: "Calculator", tagGuide: "Guide", tagData: "HUD data",
    howToTitle: "How to use this",
    examplesTitle: "Real-world examples",
    examplesNote: "These people are fictional composites. Their numbers are realistic examples, not quotes or predictions.",
    loadExample: "Load {name}’s numbers",
    loaded: "Loaded {name}’s numbers into the calculator.",
    tryMine: "Try with my numbers",
    exampleChip: "Example: {name}",
    tryMineDone: "Cleared the example. Enter your own numbers.",
    calcTitle: "Calculator",
    resultsTitle: "Results",
    areaTitle: "What this can look like in your state",
    areaIntro: "Pick a state to see public data for it. This is educational context, not advice or a recommendation.",
    stateLabel: "State", statePick: "Choose a state",
    stMedValue: "Median home value", stMedRent: "Median gross rent", stTaxRate: "Typical property tax rate",
    stTaxRateNote: "Median real estate taxes paid divided by median home value. Your actual tax depends on your county, city and the assessed value.",
    stSource: "Source: U.S. Census Bureau, American Community Survey 2025 1-year estimates (tables B25077, B25064, B25103).",
    useTaxRate: "Estimate my property taxes with this rate",
    needPrice: "Enter a purchase price to see results.",
    needArv: "Enter the ARV to see results.",
    usedTaxRate: "Property taxes set to {amount} a year ({rate} of the purchase price).",
    guideTitle: "The guide",
    faqTitle: "Common questions",
    glossaryTitle: "Glossary",
    glossaryIntro: "Tap or press Enter on an underlined term anywhere on this page to see its meaning.",
    close: "Close",
    disclaimerTitle: "Please read",
    disclaimer: "Educational content only. Not financial, legal, tax, or investment advice. Numbers are estimates; laws and data vary by state and change over time. Consult a licensed professional before making decisions.",
    disclaimerSmall: "Educational estimate only. Not financial, legal, tax, or investment advice.",
    perMonth: "/mo", perYear: "/yr",
    na: "n/a",
    templateNote: "Template pending legal review. This page is a plain-language draft and has not yet been reviewed by a lawyer.",
    backToResources: "All resources"
  },
  fields: {
    price: "Purchase price", closingPct: "Closing costs (% of price)", rehab: "Rehab budget", arv: "After-repair value (ARV)",
    rent: "Monthly rent", taxesYear: "Property taxes per year", insuranceYear: "Insurance per year",
    vacancyPct: "Vacancy (% of rent)", managementPct: "Property management (% of rent)", repairsPct: "Repairs and upkeep (% of rent)",
    otherMonthly: "Other monthly costs (HOA, utilities, mortgage insurance)",
    downPct: "Down payment (% of price)", ratePct: "Interest rate (%)", termYears: "Loan term (years)",
    holdMonths: "Months until sold (flip)", sellingPct: "Selling costs (% of ARV)",
    shortLoanPct: "Short-term loan (% of price, 0 if paying cash)", shortRatePct: "Short-term loan rate (%, interest only)",
    rehabMonths: "Months to rehab and rent", holdingMonthly: "Holding costs per month during rehab",
    ltvPct: "Refinance loan-to-value (% of ARV)", refiRatePct: "Refinance rate (%)", refiTermYears: "Refinance term (years)", refiCostPct: "Refinance costs (% of new loan)",
    repairs: "Repair estimate", buyerPct: "Investor buyer’s rule (% of ARV)", fee: "Your target fee", contract: "Your contract price with the seller", earnest: "Earnest money you put down",
    s8State: "State", s8Place: "County or town", s8Zip: "Or enter a ZIP code", s8Beds: "Bedrooms", s8Costs: "Your monthly costs for the unit (optional)",
    zipLookup: "Look up ZIP"
  },
  groups: {
    property: "The property", rentCosts: "Rent and monthly costs", financing: "Financing", flip: "If you flip it instead",
    buy: "Buy", rehabG: "Rehab", refi: "Refinance", rentG: "Rent", deal: "The deal", contractG: "Your contract", area: "Your area", unit: "The unit"
  },
  results: {
    rental: "As a rental", cashFlow: "Cash flow", capRate: "Cap rate", coc: "Cash-on-cash return", noi: "Net operating income",
    payment: "Loan payment (principal and interest)", opex: "Operating costs", cashIn: "Cash you put in", mao: "70% rule max offer",
    flipT: "As a flip", flipProfit: "Estimated profit", flipRoi: "Return on cash", flipCosts: "Holding and selling costs",
    verdict: "What the numbers say",
    cashInB: "Total cash in before refinance", newLoan: "New loan at refinance", cashOut: "Cash back at refinance", cashLeft: "Cash left in the deal",
    equity: "Equity left in the property", postCf: "Cash flow after refinance", postCoc: "Cash-on-cash on cash left in",
    allBack: "All of it back",
    buyerMax: "Investor buyer’s max price", myMax: "Your highest offer to the seller", assignFee: "Assignment fee at your contract price",
    spread: "Fee as % of ARV", earnestRisk: "Earnest money at risk if you can’t close or assign",
    fmr: "HUD Fair Market Rent", range: "Typical payment standard range (90% to 110%)", safmr: "Small Area FMR for this ZIP",
    metroFmr: "Metro-wide FMR", margin: "FMR minus your costs", area: "FMR area",
    s8Pick: "Pick a state and county, or enter a ZIP code, to see the Fair Market Rent.",
    s8Loading: "Loading HUD data…",
    s8ZipNotFound: "That ZIP isn’t in HUD’s Small Area FMR file, which only covers ZIP codes in metro areas. Pick your state and county instead.",
    s8ZipBad: "Enter a 5-digit ZIP code.",
    s8LoadError: "Couldn’t load the data file. Check your connection and try again.",
    s8MultiArea: "This ZIP crosses more than one FMR area. Showing: {area}.",
    s8Source: "Source: U.S. Department of Housing and Urban Development (HUD), Fair Market Rents for fiscal year {fy}, which generally starts October 1, {start}. Some areas may still use earlier FMRs; your housing authority sets the actual payment standard.",
    beds: ["Studio (0 BR)", "1 bedroom", "2 bedrooms", "3 bedrooms", "4 bedrooms"]
  },
  verdicts: {
    dealCfPos: "As a rental, these numbers leave about <strong>{cf} a month</strong> after the loan payment and the costs you entered.",
    dealCfNeg: "As a rental, these numbers come up about <strong>{cf} a month short</strong>. The rent doesn’t cover the loan payment and costs you entered.",
    dealCfEven: "As a rental, these numbers roughly break even, within about {cf} a month.",
    dealCoc: "Each dollar you put in would return about <strong>{coc}</strong> a year in cash flow, before any loan paydown or change in value.",
    dealMaoUnder: "The price is <strong>{gap} under</strong> the 70% rule max offer, so there’s room for a flip on paper.",
    dealMaoOver: "The price is <strong>{gap} over</strong> the 70% rule max offer. Flippers who use that rule would usually pass at this price.",
    dealFlip: "If you sold after {months} months, the estimated flip profit is <strong>{profit}</strong> after holding and selling costs.",
    dealFlipLoss: "If you sold after {months} months, the flip would lose about <strong>{profit}</strong> after holding and selling costs.",
    brrrrBack: "The refinance would hand back <strong>all of your cash</strong>, plus about {extra}. That’s the BRRRR goal, but it also means a bigger loan to carry.",
    brrrrLeft: "After the refinance, about <strong>{left}</strong> of your cash stays in the deal ({pct} of what you put in).",
    brrrrCfPos: "With the new loan, the rental leaves about <strong>{cf} a month</strong> after costs.",
    brrrrCfNeg: "With the new loan, the rental comes up about <strong>{cf} a month short</strong>. A lower LTV, more rent or a lower price would change that.",
    wsOk: "Your contract price is within your highest offer. Assigned at the investor’s max price, your fee would be about <strong>{fee}</strong>.",
    wsOver: "Your contract price is <strong>{gap} above</strong> your highest offer. An investor using this rule would leave you a fee of about {fee}, below your target.",
    wsNeg: "Your contract price is above what an investor using this rule would pay, so there’s no fee left. The numbers don’t work at this price.",
    s8Margin: "If the approved rent matched the FMR, it would be about <strong>{m} a month</strong> {dir} your costs. The housing authority sets the actual rent based on its payment standard and what similar units rent for.",
    above: "above", below: "below"
  },
  glossary: {
    arv: { t: "ARV", d: "After-repair value. What a property should be worth once the repairs are done, usually based on recent sales of similar fixed-up homes nearby." },
    ltv: { t: "LTV", d: "Loan-to-value. The loan amount divided by the property’s value. A 75% LTV loan on a $200,000 home is $150,000." },
    caprate: { t: "cap rate", d: "Capitalization rate. A property’s yearly net operating income divided by its cost or value. It ignores the loan, so you can compare properties evenly." },
    coc: { t: "cash-on-cash return", d: "Your yearly cash flow divided by the cash you actually put in. It shows what your own money earns." },
    noi: { t: "net operating income", d: "Rent minus operating costs like taxes, insurance, vacancy, management and repairs, before the loan payment." },
    cashflow: { t: "cash flow", d: "What’s left from the rent each month after every cost and the loan payment. It can be negative." },
    equity: { t: "equity", d: "The part of a property you own outright: its value minus what you still owe on it." },
    cashout: { t: "cash-out refinance", d: "Replacing your loan with a bigger one based on the property’s current value and taking the difference as cash." },
    refinance: { t: "refinance", d: "Paying off your current loan with a new one, often with a different rate, term or amount." },
    seasoning: { t: "seasoning", d: "How long a lender wants you to have owned a property before it will lend on the new, higher value. Rules vary by lender." },
    hardmoney: { t: "hard money loan", d: "A short-term, higher-interest loan from a private lender, based mostly on the property. Often used to buy and fix a house." },
    rehab: { t: "rehab", d: "Repairs and renovation that bring a property up to rentable or sellable condition." },
    rule70: { t: "70% rule", d: "A rule of thumb for flips: pay no more than 70% of the ARV minus repair costs. The other 30% covers costs and profit." },
    mao: { t: "MAO", d: "Maximum allowable offer. The highest price that still leaves room for repairs, costs and profit." },
    closing: { t: "closing costs", d: "Fees paid when a sale or loan closes, such as title, lender, recording and attorney fees." },
    vacancy: { t: "vacancy", d: "Time a rental sits empty. Calculators set aside a percentage of rent for it." },
    househack: { t: "house hacking", d: "Living in one part of a property, like one side of a duplex, and renting out the rest to offset your housing cost." },
    wholesaling: { t: "wholesaling", d: "Getting a property under contract and then selling your right to buy it to another buyer, usually for a fee, without buying the property yourself." },
    assignment: { t: "assignment", d: "Transferring your rights in a purchase contract to another buyer. Only possible if the contract allows it." },
    assignfee: { t: "assignment fee", d: "What the new buyer pays you for taking over your purchase contract." },
    earnest: { t: "earnest money", d: "A deposit a buyer puts down to show they’re serious. The contract decides when it’s refunded or lost." },
    doubleclose: { t: "double close", d: "Two back-to-back sales: you buy from the seller and sell to your buyer, often the same day, instead of assigning the contract." },
    endbuyer: { t: "end buyer", d: "The investor who actually buys and closes on the property in a wholesale deal." },
    voucher: { t: "voucher", d: "A Housing Choice Voucher (Section 8). It pays part of a tenant’s rent in a private rental." },
    pha: { t: "housing authority", d: "The local public housing agency (PHA) that runs the voucher program, sets payment standards and inspects units." },
    hap: { t: "HAP contract", d: "Housing Assistance Payments contract. The agreement between the landlord and the housing authority for the part of the rent it pays." },
    fmr: { t: "Fair Market Rent", d: "HUD’s yearly estimate of typical rent plus utilities for modest units in an area, by number of bedrooms." },
    safmr: { t: "Small Area FMR", d: "Fair Market Rents set by ZIP code inside metro areas, so pricier and cheaper neighborhoods get different numbers." },
    paystd: { t: "payment standard", d: "The amount a housing authority uses to work out its share of the rent. It’s usually set between 90% and 110% of the FMR." },
    rentreason: { t: "rent reasonableness", d: "The housing authority’s check that your rent is in line with similar unassisted units nearby." },
    inspection: { t: "inspection", d: "The housing authority’s check that the unit meets health and safety standards before and during the lease." },
    tenantshare: { t: "tenant share", d: "The part of the rent the tenant pays, usually around 30% of their adjusted income, with the housing authority paying the rest." },
    mls: { t: "MLS", d: "Multiple listing service. A database agents use to share homes for sale in an area." },
    probate: { t: "probate", d: "The court process for settling a person’s estate after they die, including who inherits property." },
    llc: { t: "LLC", d: "Limited liability company. A business entity formed under state law that can own property separately from its owners." },
    dueonsale: { t: "due-on-sale clause", d: "A mortgage term that lets the lender demand full repayment if the property is sold or transferred." },
    taxlien: { t: "tax lien", d: "A legal claim on a property for unpaid property taxes. In some states the claim is sold to investors as a certificate." },
    taxdeed: { t: "tax deed", d: "A deed issued after a property is sold for unpaid taxes. It may not give clean or insurable title." },
    redemption: { t: "redemption period", d: "The time the owner, and sometimes others, can pay what is owed to keep or recover the property after a tax sale." },
  },
  hub: {
    title: "Real Estate Calculators: Run the Numbers Yourself",
    desc: "Rental, flip, BRRRR, wholesaling and Section 8 calculators with plain-English results, plus live mortgage rates. No signup, no sales call.",
    h1: "Run the numbers yourself.",
    intro: "Calculators and guides, by topic.",
    all: "All", filterLabel: "Filter by topic",
    niches: { realestate: "Real Estate", financing: "Financing", dropshipping: "Dropshipping", sidebusiness: "Side Business", basics: "Investing Basics" },
    groupRE: "Real Estate",
    cards: {
      deal: { t: "Deal Calculator", d: "Check a rental or a flip: cash flow, cap rate, cash-on-cash and the 70% rule." },
      brrrr: { t: "BRRRR Strategy", d: "Buy, rehab, rent, refinance, repeat. See how much cash a refinance could give back." },
      wholesaling: { t: "Wholesaling Guide", d: "How wholesaling works, plus a max offer and assignment fee calculator." },
      section8: { t: "Section 8 Guide", d: "How vouchers work for landlords, plus HUD Fair Market Rent by county or ZIP." },
      sourcing: { t: "Deal Sourcing", d: "Where investors find properties." },
      llc: { t: "LLC Guide", d: "What an LLC does and doesn’t do for a rental." },
      taxdeeds: { t: "Tax Deeds & Liens", d: "How tax sales work, and the risks." },
      mortgage: { t: "Mortgage Basics" },
      credit: { t: "Credit Scores" },
      ratesbasic: { t: "Reading Interest Rates" },
      dsbasics: { t: "Dropshipping Basics" },
      dsproducts: { t: "Finding Products" },
      dsmargins: { t: "Margins and Fees" },
      sideideas: { t: "Side Business Ideas" },
      sidecosts: { t: "Startup Costs" },
      budget: { t: "Budgeting" },
      compound: { t: "Compound Growth" },
      risk: { t: "Risk and Diversification" }
    },
    request: {
      h: "What’s your guru selling?",
      sub: "Tell us the course or “secret” they’re pushing. We’ll build the tool so you can run the numbers yourself.",
      claim: "What are they selling or claiming?",
      topic: "Topic", topicAny: "Choose a topic (optional)",
      topics: { realestate: "Real Estate", financing: "Financing", dropshipping: "Dropshipping", other: "Other" },
      email: "Email", emailOpt: "(optional, if you want to know when it’s live)",
      send: "Send", sending: "Sending…",
      ok: "Thanks! We got your suggestion.",
      errClaim: "Tell us what they’re selling first.",
      errEmail: "That email doesn’t look right. Fix it, or leave it blank.",
      errSend: "Something went wrong. Please try again later.",
      off: "Suggestions aren’t open yet. Please check back soon.",
      noscript: "Sending needs JavaScript turned on."
    }
  },
  pages: {
    deal: {
      title: "Deal Calculator: Rental and Flip Numbers in 60 Seconds",
      desc: "Enter a price and rent to see cash flow, cap rate and cash-on-cash, plus a flip check and a plain-English verdict. No signup, no sales call.",
      crumb: "Deal Calculator",
      h1: "Deal Calculator",
      lead: "Check if a house works as a rental or a flip.",
      keyPoints: ["Enter price, rehab, value and rent to see the numbers.", "See cash flow, cap rate and cash-on-cash for a rental.", "Check a flip with the 70% rule.", "Load an example, then try your own numbers."],
      intro: "Run the numbers on a house before you make an offer. Enter the price, rent and costs, and see whether it works as a rental or a flip. It’s for anyone looking at their first or fifth property who wants to understand the math, not just trust someone else’s spreadsheet.",
      howto: [
        "Start with one of the examples below, or press “Try with my numbers.”",
        "Enter the price, {{rehab}} budget, {{arv}} and the rent you expect.",
        "Fill in taxes, insurance and the other costs. Pick your state below to see a typical property tax rate there.",
        "Set the financing: down payment, rate and term. Use 100% down for an all-cash purchase.",
        "Read the results and the plain-English summary, then change one number at a time to see what matters most."
      ],
      examples: [
        { id: "maya", name: "Maya", title: "Maya, an ER nurse in Ohio with $15k saved",
          story: "Maya works nights at a hospital near Dayton and has about $15,000 saved. She’s looking at a small two-bedroom house listed at $78,000 that needs some paint and a new water heater. A local bank will lend with 15% down. She wants to know if the rent would cover everything, including a cushion for {{vacancy}} and repairs.",
          v: { price: 78000, closingPct: 2.5, rehab: 1500, arv: 92000, rent: 1150, taxesYear: 1000, insuranceYear: 1000, vacancyPct: 8, managementPct: 8, repairsPct: 8, otherMonthly: 0, downPct: 15, ratePct: 7.5, termYears: 30, holdMonths: 4, sellingPct: 8 }, state: "OH" },
        { id: "luisana", name: "Luis and Ana", title: "Luis and Ana, house hacking a duplex in Texas",
          story: "Luis drives for a delivery company and Ana is a dental assistant in San Antonio. They want to {{househack|house hack}}: buy a $300,000 duplex with a low-down-payment loan, live in one side and rent the other for $1,400. A negative cash flow here isn’t a loss in the usual sense. It’s roughly what living there would cost them, so they compare it with the $1,650 they pay in rent today.",
          v: { price: 300000, closingPct: 3, rehab: 0, arv: 300000, rent: 1400, taxesYear: 5400, insuranceYear: 2400, vacancyPct: 5, managementPct: 0, repairsPct: 5, otherMonthly: 190, downPct: 3.5, ratePct: 6.75, termYears: 30, holdMonths: 6, sellingPct: 8 }, state: "TX" },
        { id: "derek", name: "Derek", title: "Derek, a contractor in Indiana weighing a flip",
          story: "Derek does remodeling work outside Indianapolis. He found a dated three-bedroom for $120,000 and thinks $35,000 of work would make it worth about $205,000. He’s deciding whether to flip it or keep it as a rental, so he checks both and the {{rule70}}.",
          v: { price: 120000, closingPct: 3, rehab: 35000, arv: 205000, rent: 1650, taxesYear: 1500, insuranceYear: 1400, vacancyPct: 5, managementPct: 8, repairsPct: 5, otherMonthly: 0, downPct: 20, ratePct: 9.5, termYears: 30, holdMonths: 5, sellingPct: 8 }, state: "IN" }
      ],
      guide: [
        { tier: "free", h: "Cash flow comes first", b: "{{cashflow|Cash flow}} is the rent left after every cost and the loan payment. Leaving room for {{vacancy}}, repairs and management, even if you plan to do them yourself, keeps the estimate honest." },
        { tier: "free", h: "Cap rate vs. cash-on-cash", b: "The {{caprate}} compares {{noi}} with what the property costs, as if you paid cash. The {{coc}} looks at your actual cash and your loan. A deal can have a fine cap rate and a weak cash-on-cash return if the loan is expensive." },
        { tier: "free", h: "The 70% rule for flips", b: "The {{rule70}} is a quick filter: {{arv|ARV}} × 70% minus repairs. It leaves about 30% for {{closing}}, holding costs, selling costs and profit. It’s a starting point, not a law of nature." },
        { tier: "free", h: "Where estimates go wrong", b: "The most common misses are rehab budgets, rent that’s too optimistic, and property taxes that jump after a sale. Check recent rentals and sales nearby, and get quotes before you rely on a number." }
      ],
      faq: [
        { q: "What is a good cash-on-cash return?", a: "There’s no single right number. It depends on your goals, the area and the risk. The calculator shows the number so you can compare deals with each other." },
        { q: "How is cap rate calculated here?", a: "Net operating income for a year divided by the purchase price plus rehab. The loan payment is left out on purpose." },
        { q: "Does this include appreciation or tax benefits?", a: "No. It only looks at cash coming in and going out, so it’s easier to compare deals without guessing about the future." }
      ],
      terms: ["arv", "rehab", "cashflow", "noi", "caprate", "coc", "rule70", "mao", "closing", "vacancy", "househack", "equity"]
    },
    brrrr: {
      title: "BRRRR Calculator: See Your Cash Back After the Refi",
      desc: "Run buy, rehab, rent, refinance, repeat: cash left in the deal, refinance cash-out and cash flow after the refi, with a plain-English verdict.",
      crumb: "BRRRR Strategy",
      h1: "BRRRR strategy",
      lead: "See how much cash a refinance could give back.",
      keyPoints: ["BRRRR: buy, rehab, rent, refinance, repeat.", "See how much cash a refinance could give back.", "See cash flow after the refinance.", "Test a lower value to see how sensitive the plan is."],
      intro: "BRRRR stands for buy, rehab, rent, refinance, repeat. You buy a house that needs work, fix it up, rent it out, then {{refinance}} based on the higher value to pull some of your cash back out for the next one. This page is for anyone who has heard the term and wants to see how the numbers actually move.",
      howto: [
        "Load an example, or press “Try with my numbers.”",
        "Enter the purchase, the {{rehab}} budget and how long the work will take. If you’re using a {{hardmoney}}, enter what share of the price it covers.",
        "Enter the {{arv}} and the refinance terms, including the {{ltv}} a lender might offer.",
        "Add the rent and monthly costs, then read how much cash is left in the deal and the cash flow after the refinance.",
        "Try a lower ARV or LTV to see how sensitive the plan is."
      ],
      examples: [
        { id: "keisha", name: "Keisha", title: "Keisha, a mail carrier in Tennessee",
          story: "Keisha has been delivering mail in Memphis for twelve years and saved about $50,000. She found a worn-out three-bedroom for $85,000. A short-term lender will cover 90% of the price at 11% interest while she spends about $30,000 on a new roof, flooring and a kitchen. She expects it to be worth around $150,000 afterward and to rent for $1,450.",
          v: { price: 85000, closingPct: 2, shortLoanPct: 90, shortRatePct: 11, rehabMonths: 4, rehab: 30000, holdingMonthly: 250, arv: 150000, ltvPct: 75, refiRatePct: 7.25, refiTermYears: 30, refiCostPct: 3, rent: 1450, taxesYear: 1700, insuranceYear: 1500, vacancyPct: 6, managementPct: 9, repairsPct: 6, otherMonthly: 0 }, state: "TN" },
        { id: "tompriya", name: "Tom and Priya", title: "Tom and Priya, paying cash in Pennsylvania",
          story: "Tom is a high school teacher and Priya is a pharmacist outside Pittsburgh. They’re buying a $110,000 house with cash and putting $45,000 into it over five months. A lender has said it could refinance at 70% of the new value. They want to know how much cash they’d get back and what the rental would earn after that.",
          v: { price: 110000, closingPct: 2, shortLoanPct: 0, shortRatePct: 0, rehabMonths: 5, rehab: 45000, holdingMonthly: 400, arv: 190000, ltvPct: 70, refiRatePct: 7, refiTermYears: 30, refiCostPct: 3, rent: 1600, taxesYear: 3400, insuranceYear: 1300, vacancyPct: 5, managementPct: 9, repairsPct: 6, otherMonthly: 0 }, state: "PA" }
      ],
      guide: [
        { tier: "free", h: "Buy and rehab", b: "BRRRR starts with a property bought below what it will be worth after repairs. Many investors use cash or a short-term {{hardmoney}}, because some regular lenders won’t lend on a house that needs major work." },
        { tier: "free", h: "Rent", b: "Getting a tenant in place matters because many lenders look at the lease and the rent when they decide how much to lend on a rental." },
        { tier: "free", h: "Refinance", b: "A {{cashout}} replaces the first loan with a new one based on the appraised {{arv|after-repair value}}. Lenders usually cap the loan at a set {{ltv}}, often around 70% to 75% for investment property, and many require a {{seasoning}} period first. Appraisals can come in lower than you hoped." },
        { tier: "free", h: "Repeat, carefully", b: "Cash that comes back can go into the next deal, but every refinance also means a bigger loan and a bigger monthly payment. The {{equity}} you leave in the property is a cushion if values or rents dip." }
      ],
      faq: [
        { q: "What does “cash left in the deal” mean?", a: "Everything you spent to buy, fix and hold the property, minus the cash the refinance gives back. If it’s zero or less, the refinance returned all of your cash." },
        { q: "What loan-to-value should I use?", a: "Use what a lender has actually quoted you. If you don’t have a quote, try a few values and see how much the result changes." },
        { q: "Is BRRRR risky?", a: "It can be. The plan depends on the appraisal, the rehab staying on budget, and rates when you refinance. Run the numbers with cautious assumptions." }
      ],
      terms: ["arv", "ltv", "rehab", "hardmoney", "refinance", "cashout", "seasoning", "equity", "cashflow", "coc", "closing", "vacancy"]
    },
    wholesaling: {
      title: "Wholesaling Calculator: Your Max Offer and Fee",
      desc: "See how wholesaling works and find your highest offer and assignment fee in plain English. No signup, no sales call. Know your numbers before you bid.",
      crumb: "Wholesaling Guide",
      h1: "Wholesaling guide",
      lead: "See your highest offer and the fee a deal leaves.",
      keyPoints: ["A wholesaler contracts a property, then assigns the contract for a fee.", "Find your highest offer and the fee a deal leaves.", "Be upfront with sellers about assigning.", "Rules vary by state."],
      intro: "{{wholesaling|Wholesaling}} means putting a property under contract with a seller, then passing that contract to an investor for a fee instead of buying the house yourself. It’s often pitched as a no-money way to start. This guide explains how it actually works, where it goes wrong, and how to check whether a deal leaves room for everyone.",
      notice: "Some states regulate wholesaling or require a real estate license for some or all of it, and the rules change. Check your state’s current rules, for example with your state’s real estate commission, before you market a property you don’t own.",
      howto: [
        "Load an example, or press “Try with my numbers.”",
        "Enter the {{arv}} and an honest repair estimate.",
        "Set the rule your investor buyers use. Many use the {{rule70}}, some go higher in competitive markets.",
        "Enter your target fee and the price you agreed with the seller.",
        "Check whether your contract price fits under your {{mao}}, and what {{earnest}} you’d have at risk."
      ],
      examples: [
        { id: "jordan", name: "Jordan", title: "Jordan, a part-time rideshare driver in Georgia",
          story: "Jordan drives rideshare in Atlanta and is learning wholesaling on the side. A retired owner wants to sell a house that needs about $45,000 of work. Similar fixed-up homes sell for about $240,000. Jordan has the house under contract for $108,000 with $1,000 of {{earnest}}, and investors he knows buy at 70% of ARV minus repairs.",
          v: { arv: 240000, repairs: 45000, buyerPct: 70, fee: 10000, contract: 108000, earnest: 1000 }, state: "GA" },
        { id: "rosa", name: "Rosa", title: "Rosa, checking a deal in Arizona",
          story: "Rosa works in a call center in Phoenix. She agreed to $215,000 with a seller whose house needs $60,000 of work and could be worth $380,000. Buyers in her area pay up to 75% of ARV minus repairs. She wants a $12,000 fee and finds out whether the math leaves room for it.",
          v: { arv: 380000, repairs: 60000, buyerPct: 75, fee: 12000, contract: 215000, earnest: 2000 }, state: "AZ" }
      ],
      guide: [
        { tier: "free", h: "How a wholesale deal works", b: "You sign a purchase contract with a seller. Then you either {{assignment|assign}} the contract to an {{endbuyer}} for an {{assignfee}}, or do a {{doubleclose}}. The end buyer brings the money and closes on the house." },
        { tier: "free", h: "Where the fee comes from", b: "Your fee is the gap between what you agreed to pay the seller and what an investor will pay. Investors work backward from {{arv|ARV}} and repairs, so the {{mao}} sets your ceiling." },
        { tier: "free", h: "Be upfront with sellers", b: "Tell sellers plainly that you may assign the contract or sell it to another buyer. Make sure the contract allows assignment, and only put down {{earnest}} you can afford to lose." },
        { tier: "free", h: "Rules vary by state", b: "Some states regulate wholesaling or require a license, especially for marketing a property you don’t own yet. Check your state’s current rules before you start." }
      ],
      faq: [
        { q: "Is wholesaling legal?", a: "It depends on the state and on how it’s done. Some states regulate it or require a license. Check your state’s current rules and talk with a local real estate attorney." },
        { q: "What is MAO in wholesaling?", a: "Maximum allowable offer: the highest price you can agree with a seller and still leave room for the investor’s costs and profit, plus your fee." },
        { q: "What happens to my earnest money?", a: "That depends on the contract. If you can’t close or assign and the contract doesn’t protect you, you may lose it." }
      ],
      terms: ["wholesaling", "assignment", "assignfee", "endbuyer", "doubleclose", "earnest", "mao", "arv", "rule70"]
    },
    section8: {
      title: "Section 8 Rent Calculator: HUD Rent by County or ZIP",
      desc: "Look up HUD Fair Market Rent by county or ZIP and bedroom count, with a plain-English Section 8 guide for landlords. No signup, no sales call.",
      crumb: "Section 8 Guide",
      h1: "Section 8 guide",
      lead: "Look up HUD Fair Market Rent by county or ZIP.",
      keyPoints: ["Look up HUD Fair Market Rent by county or ZIP.", "The tenant pays part of the rent; the housing authority pays the rest.", "Units must pass inspection and rent approval.", "You still screen tenants yourself."],
      intro: "The Housing Choice Voucher program, often called Section 8, helps families pay rent in private homes. A local {{pha}} pays part of the rent straight to the landlord. This guide is for owners and future landlords who want to understand how it works and what rent levels look like in their area.",
      howto: [
        "Load an example, or press “Try with my numbers.”",
        "Pick your state, then your county or town. Or enter a ZIP code.",
        "Choose the number of bedrooms.",
        "Read the {{fmr}} and the typical {{paystd}} range. In metro areas a ZIP code also shows the {{safmr}}.",
        "Optionally enter your monthly costs to compare. The housing authority decides the actual rent."
      ],
      examples: [
        { id: "denise", name: "Denise", title: "Denise, a retired teacher in Ohio",
          story: "Denise inherited her late aunt’s three-bedroom house in Cuyahoga County. Between taxes, insurance and upkeep it costs her about $1,150 a month to own. A neighbor rents to voucher holders, and Denise wants to see what rent level HUD uses for a three-bedroom there.",
          v: { st: "OH", place: "Cuyahoga County", beds: 3, costs: 1150 } },
        { id: "andre", name: "Andre", title: "Andre, a warehouse supervisor in Texas",
          story: "Andre owns a two-bedroom condo in Harris County that he’s moving out of. His mortgage, HOA and insurance come to about $1,300 a month. He’s deciding whether to rent it out and wants to understand the Section 8 numbers first.",
          v: { st: "TX", place: "Harris County", beds: 2, costs: 1300 } }
      ],
      guide: [
        { tier: "free", h: "How the money works", b: "The tenant usually pays around 30% of their adjusted income toward rent. The {{pha}} pays the rest, up to its {{paystd}}, directly to you under a {{hap}}. Those are the {{tenantshare}} and the housing authority’s share." },
        { tier: "free", h: "Fair Market Rent", b: "Each year HUD publishes {{fmr}} by area and bedroom count. Housing authorities usually set payment standards between 90% and 110% of it. Some metro areas use {{safmr}} by ZIP code." },
        { tier: "free", h: "Inspection and rent approval", b: "Before the lease starts, the unit has to pass an {{inspection}}, and the rent has to pass {{rentreason}}: it must be in line with similar units nearby. Repairs flagged at inspection have to be fixed." },
        { tier: "free", h: "You still screen tenants", b: "You choose your tenant and screen them the same way you screen anyone else. Some states and cities don’t allow landlords to turn people away because they use a {{voucher}}, so check your local rules." }
      ],
      faq: [
        { q: "Will I get the full Fair Market Rent?", a: "Not necessarily. The housing authority approves a rent based on its payment standard and what similar units rent for. FMR is a reference point." },
        { q: "Who pays what?", a: "The tenant pays their share, often around 30% of adjusted income, and the housing authority pays the rest to you each month under the HAP contract." },
        { q: "Where does this data come from?", a: "HUD’s published Fair Market Rents. The fiscal year is shown under the result, along with a link to HUD’s dataset." }
      ],
      terms: ["voucher", "pha", "hap", "fmr", "safmr", "paystd", "rentreason", "inspection", "tenantshare"]
    },
    disclaimer: {
      title: "Disclaimer: Educational Only, Not Financial Advice",
      desc: "Courseless Labs calculators, guides and simulators are educational only and are not financial, legal, tax or investment advice.",
      h1: "Disclaimer",
      sections: [
        { h: "Education, not advice", b: "Everything on this site, including our simulators, calculators, guides and examples, is for education only. It is not financial, legal, tax or investment advice, and it isn’t a recommendation to buy, sell or hold any property or investment." },
        { h: "Estimates, not guarantees", b: "Calculator results are estimates based on the numbers you enter and simple assumptions. Real results depend on many things the calculators don’t know. We make no promises about results or returns." },
        { h: "Data can be out of date", b: "We show public data, such as HUD Fair Market Rents and U.S. Census Bureau estimates, with the source and year. Data and laws vary by state and change over time, and we may not update every number right away." },
        { h: "Examples are fictional", b: "The people in our examples are fictional composites. Any resemblance to real people is a coincidence." },
        { h: "Talk to a professional", b: "Before you make a decision, consult a licensed professional, such as a real estate attorney, a tax professional or a licensed financial advisor in your state." }
      ]
    },
    terms: {
      title: "Terms of Use | Courseless Labs",
      desc: "The plain-language terms for using the Courseless Labs website, calculators and guides.",
      h1: "Terms of use",
      sections: [
        { h: "Using this site", b: "You can use our resources for your own learning. Please don’t copy the site or resell its content." },
        { h: "No advice", b: "The site is educational only and is not financial, legal, tax or investment advice. See our <a href=\"/disclaimer/\">disclaimer</a>." },
        { h: "No warranty", b: "The site and its calculators are provided “as is.” We try to keep them accurate, but we don’t guarantee that they are complete, current or error-free." },
        { h: "Limit of liability", b: "To the extent the law allows, Courseless Labs isn’t responsible for losses or decisions made based on this site." },
        { h: "Links to other sites", b: "We link to other sites, like HUD and Instagram. We don’t control them, and their own terms apply." },
        { h: "Changes", b: "We may update these terms. The date below shows the latest version." }
      ]
    },
    privacy: {
      title: "Privacy Policy: Your Numbers Stay in Your Browser",
      desc: "How Courseless Labs handles privacy: calculators run in your browser, and nothing you type into them is stored or sent to us. No signup needed.",
      h1: "Privacy",
      sections: [
        { h: "Calculators run in your browser", b: "Everything you type into our calculators stays in your browser. We don’t store it and don’t send it anywhere." },
        { h: "What we save on your device", b: "We save one thing in your browser’s local storage: your language choice, so the site remembers it. You can clear it at any time in your browser settings." },
        { h: "Data files", b: "When you look up Fair Market Rents, your browser downloads a public data file from our site for that state or ZIP code range. Like any page request, the hosting provider may log it." },
        { h: "Hosting", b: "This site is hosted on GitHub Pages. GitHub may collect technical information, such as IP addresses, to run and secure the service. See GitHub’s privacy statement for details." },
        { h: "No trackers or embeds", b: "We don’t use analytics, ads, cookies, tracking pixels or third-party embeds. Our fonts are served from our own site. Links to Instagram and other sites only take you there when you click them." },
        { h: "Suggestion form", b: "If you send a suggestion through the “What’s your guru selling?” form, the message and optional email are sent through a third-party form service (FormSubmit) to our inbox and used only to read suggestions and, if you gave an email, tell you when the tool is live." },
        { h: "Pack notifications", b: "If you choose to leave an email on the Packs page, it is sent with the pack name through the same third-party form service (FormSubmit) to our inbox and used only to tell you when that pack is available. The email is optional." },
        { h: "Questions", b: "Message us on <a href=\"https://www.instagram.com/courselesslabs/\" rel=\"noopener\">Instagram</a>. A contact email will be added after legal review." }
      ]
    },
    legalUpdated: "Last updated: December 16, 2026"
  },

  /* ---- resources-v2 ---- */
  ui2: {
    keyPoints: "Key points", readMore: "Read more", hubCalc: "Calculator", hubGuide: "Guide",
    navPacks: "Packs",
    trackerTitle: "Lead tracker",
    trackerIntro: "Keep a simple list of leads. It is saved only in this browser.",
    trAddress: "Address or lead", trSource: "Source", trStatus: "Status", trNotes: "Notes", trAdd: "Add lead", trRemove: "Remove", trEmpty: "No leads yet.",
    trStatuses: ["New", "Contacted", "Talking", "Offer made", "Dead"],
    trSources: ["Driving for dollars", "Agent / MLS", "Wholesaler", "Direct mail", "Probate", "Expired listing", "Other"],
    packCardLink: "See the packs",
    stepsTitle: "Steps"
  },
  guides: {
    sourcing: {
      title: "Deal Sourcing Guide: How to Find Real Estate Deals",
      desc: "Six ways investors find properties, from driving for dollars to probate, with honest pros and cons, plus a simple lead tracker that stays in your browser.",
      crumb: "Deal Sourcing", h1: "Deal Sourcing",
      lead: "Where investors find properties, and what each way really costs.",
      keyPoints: ["Pick one or two sources and work them every week.", "Each source trades money, time and competition.", "Log every lead and follow up politely.", "Run the numbers before you make an offer."],
      intro: "A “deal” usually means a property you can buy at a price that leaves room for repairs, costs and profit or cash flow. Good deals are rarely listed at that price, so investors look in several places. Each source trades money, time and competition differently.",
      sections: [
        { h: "Driving for dollars", b: "You drive or walk neighborhoods and note houses that look vacant or neglected: overgrown yards, boarded windows, piled-up mail. Then you look up the owner and reach out. <strong>Pros:</strong> cheap, and you see the property yourself. <strong>Cons:</strong> slow, many owners aren’t interested, and you must follow local rules on contacting people and on trespassing." },
        { h: "MLS and agents", b: "The {{mls}} is where agents list homes for sale. An investor-friendly agent can set up alerts and point out price drops. <strong>Pros:</strong> clear information, photos and disclosures, and normal financing and inspections. <strong>Cons:</strong> the most competition, so deep discounts are rare. Look at days on market and price cuts." },
        { h: "Wholesalers", b: "A wholesaler puts a property under contract and sells that contract to an investor for a fee. <strong>Pros:</strong> deals can come to you, sometimes below retail. <strong>Cons:</strong> the fee is built into the price, photos can hide problems, and you often get little time to inspect. Always run your own numbers and check the contract terms. See the <a href=\"/resources/wholesaling/\">Wholesaling guide</a>." },
        { h: "Direct mail", b: "You mail letters or postcards to owners on a list, such as absentee owners, owners with long ownership or properties with code issues. <strong>Pros:</strong> you pick the audience and can repeat it. <strong>Cons:</strong> costs add up per letter, response rates are usually low, and marketing calls and texts are regulated, so check the rules before you contact anyone by phone." },
        { h: "Probate", b: "When someone dies, their property may go through {{probate}}, the court process for settling an estate. Heirs sometimes want to sell quickly. <strong>Pros:</strong> less competition than the open market. <strong>Cons:</strong> slow court timelines, several heirs who must agree, and it involves grieving families, so be respectful and never pressure anyone. Rules differ by state." },
        { h: "Expired listings", b: "An expired listing is a home that was listed with an agent but didn’t sell before the listing ended. <strong>Pros:</strong> the owner has already shown they want to sell. <strong>Cons:</strong> the owner may have an unrealistic price in mind or be tired of sales pitches, and access to this data often comes through an agent or paid service." }
      ],
      steps: [
        "Pick one or two sources that fit your time and budget, and work them every week.",
        "Log every lead in the tracker below with its source and status.",
        "Follow up politely. Most deals come from follow-up, not the first contact.",
        "Run the numbers with the <a href=\"/resources/deal-calculator/\">Deal Calculator</a> before you make an offer.",
        "Track which source actually produces deals, and drop the ones that don’t."
      ],
      faq: [
        { q: "Which source is best for beginners?", a: "There isn’t one best source. Many beginners start with an agent and the MLS because the information is clear, and add one low-cost source like driving for dollars." },
        { q: "Is it legal to contact owners directly?", a: "Usually yes, but rules on calls, texts, mail and door-knocking vary by place. Check local rules, respect do-not-call requests, and never mislead anyone about who you are." },
        { q: "Does the tracker send my leads anywhere?", a: "No. The tracker saves only in your own browser. Clearing browser data removes it." }
      ]
    },
    llc: {
      title: "LLC Basics for Real Estate: When It Helps, When It Doesn't",
      desc: "Plain-English LLC basics for landlords: when an LLC helps, when it doesn't, the due-on-sale clause, why insurance comes first, and what to ask a CPA.",
      crumb: "LLC Basics", h1: "LLC Basics",
      lead: "What an LLC does and doesn’t do for a rental.",
      keyPoints: ["An LLC can help separate a rental from your personal finances.", "It is not a substitute for insurance.", "Moving a mortgaged property into an LLC can raise the due-on-sale clause.", "Talk to a CPA or attorney first."],
      notice: "General information, not legal or tax advice. LLC, tax and lending rules vary by state and by lender. Talk to a CPA or attorney before you form or transfer anything.",
      intro: "An {{llc}} is a business entity formed under state law. Some landlords hold rentals in an LLC to separate the property from their personal finances. It can help in some situations and do little in others, and it is not a replacement for good insurance.",
      sections: [
        { h: "When an LLC can help", b: "An LLC can keep the property’s contracts, bank account and records separate from your own, which can make bookkeeping cleaner. If it is set up and run properly, it may help limit your personal liability for some claims tied to the property. It can also make it easier to bring in partners." },
        { h: "When an LLC doesn’t help much", b: "An LLC doesn’t protect you from your own negligence, and it doesn’t stop a lender from requiring a personal guarantee, which many do for small loans. Protection can be lost if you mix personal and business money or skip required filings. It also adds costs: state filing fees, annual reports, and sometimes extra taxes or fees depending on the state." },
        { h: "Insurance comes first", b: "Liability insurance, such as a landlord policy and possibly an umbrella policy, is usually the first line of protection for a rental. An LLC is a second layer at most. Talk to an insurance agent about coverage that fits how the property is owned." },
        { h: "The mortgage due-on-sale caveat", b: "Most mortgages have a {{dueonsale}} clause that lets the lender demand full repayment if the property is transferred. A federal law lets lenders enforce it, with some exceptions, such as certain transfers to a living trust where the borrower remains a beneficiary. Moving a mortgaged property into an LLC is not clearly covered by those exceptions. Some lenders don’t act, but some can. Ask your lender in writing and talk to an attorney before transferring." },
        { h: "Financing and taxes", b: "Loans to an LLC can have different rates, down payments or requirements than loans to a person, and some lenders won’t lend to a new LLC at all. Taxes depend on how the LLC is set up and how many owners it has. A CPA can explain what applies to you." },
        { h: "Talk to a CPA or attorney", b: "Before forming an LLC or moving a property into one, ask: What does it cost to form and keep up in my state? How will it be taxed? Will my lender or insurer have a problem with the transfer? What insurance should I carry either way?" }
      ],
      faq: [
        { q: "Do I need an LLC to own a rental?", a: "No. Many landlords own rentals in their own name and rely on insurance. Whether an LLC makes sense depends on your situation, state and lender." },
        { q: "Can I move my mortgaged rental into an LLC?", a: "You can try, but the due-on-sale clause may allow the lender to call the loan. Ask the lender and an attorney first." },
        { q: "Does an LLC replace insurance?", a: "No. Insurance is usually the first protection. An LLC is not a substitute for it." }
      ]
    },
    taxdeeds: {
      title: "Tax Deeds and Tax Liens: How Auctions Work and the Risks",
      desc: "How tax deed and lien auctions work, risks like title problems, redemption periods and occupied homes, and due-diligence steps. Rules vary by state.",
      crumb: "Tax Deeds & Liens", h1: "Tax Deeds & Liens",
      lead: "How tax sales work, what can go wrong, and what to check first.",
      keyPoints: ["Tax lien sales sell the debt; tax deed sales sell the property.", "Redemption periods can delay ownership or possession.", "Title problems and occupants are common risks.", "Rules vary by state and county; do your due diligence."],
      notice: "General information, not legal advice. Tax sale rules, redemption periods and deadlines vary widely by state and county. Check the county’s rules and talk to a local attorney or title company before bidding.",
      intro: "When a property owner doesn’t pay property taxes, the local government can eventually sell the tax debt or the property to recover it. These sales are public auctions, often online. They can look cheap, but the risks are real.",
      sections: [
        { h: "Tax lien vs. tax deed", b: "In a {{taxlien}} sale, you buy a certificate for the unpaid taxes. You don’t own the property. If the owner pays the taxes plus interest and costs within the allowed time, you get your money back with interest set by law. If not, you may later be able to start a process to get the deed, depending on the state. In a {{taxdeed}} sale, the property itself is sold, usually after required notices and waiting periods." },
        { h: "How auctions work", b: "Counties publish a list of properties or liens before the sale, with a date, deposit rules and payment deadlines. Bidding may raise the price, or in lien sales it may lower the interest rate. Winners usually must pay quickly, often by cashier’s check or wire, and some sales are final with no inspection period." },
        { h: "Risk: redemption periods", b: "Owners, and sometimes others with an interest, may have a {{redemption}} period to pay what’s owed and keep or recover the property. In some places redemption is only possible before the sale; in others there is a period after it. Until it ends, you may not be able to take possession, insure or improve the property safely." },
        { h: "Risk: title issues", b: "A tax deed doesn’t always give clean, insurable title. Some liens, like certain government liens, can survive, and mistakes in notice can lead to the sale being challenged. Many buyers need a quiet title action, a court process, before a title company will insure the property or a buyer will purchase it. That takes time and money." },
        { h: "Risk: condition and occupancy", b: "You often can’t go inside before bidding, so the property may need major repairs. It may also be occupied by the owner or tenants. Removing occupants usually requires a legal process, which takes time and must follow local law." },
        { h: "Due-diligence steps", b: "Get the county’s list and read its sale rules. Check the redemption rules for that state. Search the title or hire a title company to see other liens. Look up the property on the county assessor and GIS maps, and view it from the street without trespassing. Estimate repairs and other costs, then set a maximum bid and stick to it. Budget extra for legal work, cleanup and time." }
      ],
      faq: [
        { q: "Are tax sale properties always cheap?", a: "No. Bidding can push prices up, and repairs, legal costs, liens and time can erase the discount." },
        { q: "Do I own the property right after winning?", a: "Not always. Redemption rights, paperwork and title issues can delay ownership or possession. Rules vary by state." },
        { q: "Should I get professional help?", a: "For title and legal questions, yes. A local real estate attorney or title company can review a property before or after a sale." }
      ]
    }
  },
  packs: {
    title: "Optional Packs: Deal Spreadsheets and Checklists from $2.47",
    desc: "Three optional tiers of ready-made spreadsheets and checklists: Starter $2.47, Toolkit $5.97, Everything $9.97. One-time purchase, no subscription.",
    h1: "Packs",
    lead: "Optional, ready-made files that save you setup time.",
    intro: "Every calculator and guide on this site works fully, with no signup. Packs are for people who would rather start from a finished spreadsheet or checklist.",
    compare: "Gurus often bundle stuff like this into $97+ “vaults” and call it a system, sometimes with mediocre spreadsheets. Ours starts at $2.47, and the spreadsheet actually does the math.",
    priceNote: "One-time purchase. No subscription.",
    inside: "What’s inside", notTitle: "What it’s not",
    notify: "Coming soon — get notified",
    emailLabel: "Email", emailOpt: "(optional)",
    emailHelp: "Only if you want one email when this pack is available. Leave it blank to just see the details.",
    send: "Notify me",
    ok: "Thanks. If you left an email, we’ll let you know when it’s available.",
    okNoEmail: "Noted. Nothing was sent, because no email was entered.",
    errEmail: "That email doesn’t look right.",
    errSend: "Couldn’t send right now. Please try again later.",
    items: [
      { id: "starter", name: "Starter", price: "$2.47", tag: "Tier 1",
        d: "The Deal Analyzer spreadsheet, ready to use.",
        inside: ["Deal Analyzer spreadsheet with rental, flip and BRRRR tabs", "Cash flow, cap rate, cash-on-cash and the 70% rule", "Plain-English notes on each input"],
        not: ["Not a course", "No coaching or calls", "Not financial advice"] },
      { id: "toolkit", name: "Toolkit", price: "$5.97", tag: "Tier 2",
        d: "Everything in Starter, plus sourcing and due-diligence files.",
        inside: ["Everything in Starter", "Deal Sourcing scripts and tracker: polite outreach drafts, follow-ups and a lead tracker spreadsheet", "Due-Diligence checklists for tax deed and wholesale deals"],
        not: ["Not a course", "No coaching or calls", "No lead lists", "Not legal advice"] },
      { id: "everything", name: "Everything", price: "$9.97", tag: "Tier 3",
        d: "Everything in the Toolkit, plus the Landlord Toolkit.",
        inside: ["Everything in the Toolkit", "Landlord Toolkit: tenant screening checklist, move-in and move-out inspection checklist, rent ledger"],
        not: ["Not a course", "No coaching or calls", "No legal forms for your state"] }
    ],
    whyH: "Why we charge anything",
    why: "The tools stay free. Packs are optional time-savers for people who want a finished file. No “mastermind,” and nothing on this site costs more than $10. If a pack isn’t useful to you, you don’t need it.",
    cards: {
      deal: { t: "Want this as a ready-made spreadsheet?", p: "Starter · $2.47", tier: "starter" },
      brrrr: { t: "Want the BRRRR numbers in a spreadsheet?", p: "Starter · $2.47", tier: "starter" },
      section8: { t: "Want the deal numbers in a ready-made spreadsheet?", p: "Starter · $2.47", tier: "starter" },
      sourcing: { t: "Want outreach drafts and a tracker spreadsheet?", p: "Toolkit · $5.97", tier: "toolkit" },
      wholesaling: { t: "Want a wholesale due-diligence checklist?", p: "Toolkit · $5.97", tier: "toolkit" },
      taxdeeds: { t: "Want a tax sale due-diligence checklist?", p: "Toolkit · $5.97", tier: "toolkit" },
      llc: { t: "Want landlord templates ready to use?", p: "Everything · $9.97", tier: "everything" }
    },
    cardNote: "Optional. Everything on this page stays free.",
    cardLink: "See packs"
  }

};
if (typeof module === "object" && module.exports) module.exports = L;
else { root.CL_I18N = root.CL_I18N || {}; root.CL_I18N.en = L; }
})(typeof window !== "undefined" ? window : this);
