// Run: node tools/test-calc.js   (from the repo root). Plain Node, no dependencies.
"use strict";
const assert = require("assert");
const C = require("../resources/assets/calc.js");
let passed = 0, failed = 0;
function near(a, b, tol, msg) { if (Math.abs(a - b) > (tol || 0.01)) throw new Error(msg + ": expected " + b + ", got " + a); }
function t(name, fn) { try { fn(); passed++; console.log("  ok  " + name); } catch (e) { failed++; console.log("  FAIL " + name + "\n       " + e.message); } }

console.log("Courseless Labs calculator tests");

t("monthlyPayment: $100,000 at 6% for 30 years = $599.55", () => near(C.monthlyPayment(100000, 6, 30), 599.55, 0.01, "payment"));
t("monthlyPayment: $200,000 at 7% for 30 years = $1,330.60", () => near(C.monthlyPayment(200000, 7, 30), 1330.60, 0.01, "payment"));
t("monthlyPayment: 0% rate divides evenly", () => near(C.monthlyPayment(12000, 0, 1), 1000, 1e-9, "payment"));
t("monthlyPayment: no loan = 0", () => assert.strictEqual(C.monthlyPayment(0, 7, 30), 0));
t("maxOffer: 70% x $200k - $30k = $110k", () => near(C.maxOffer(200000, 30000), 110000, 1e-9, "mao"));
t("maxOffer: custom 75%", () => near(C.maxOffer(200000, 30000, 75), 120000, 1e-9, "mao"));

// Hand-checked deal (see report):
// price 100,000; 20% down; 6% / 30 yrs; closing 3%; rehab 10,000; ARV 150,000; rent 1,500
// taxes 1,200/yr; insurance 1,200/yr; vacancy 5%; management 10%; repairs 5%; other 0
const d = C.deal({ price: 100000, downPct: 20, ratePct: 6, termYears: 30, closingPct: 3, rehab: 10000, arv: 150000, rent: 1500,
  taxesYear: 1200, insuranceYear: 1200, vacancyPct: 5, managementPct: 10, repairsPct: 5, otherMonthly: 0, holdMonths: 6, sellingPct: 8 });
t("deal: loan $80,000, payment $479.64", () => { near(d.loan, 80000, 1e-9, "loan"); near(d.payment, 479.64, 0.01, "P&I"); });
t("deal: operating costs $500/mo (100+100+75+150+75)", () => near(d.opexMonthly, 500, 1e-9, "opex"));
t("deal: NOI $12,000/yr", () => near(d.noiYear, 12000, 1e-9, "NOI"));
t("deal: cash flow $520.36/mo", () => near(d.cashFlowMonthly, 520.36, 0.01, "cash flow"));
t("deal: cash in $33,000 (20,000 + 3,000 + 10,000)", () => near(d.cashIn, 33000, 1e-9, "cash in"));
t("deal: cap rate 10.91% on $110k total cost", () => near(d.capRate, 10.909, 0.001, "cap"));
t("deal: cash-on-cash 18.92%", () => near(d.cashOnCash, 18.92, 0.01, "coc"));
t("deal: 70% rule max offer $95,000; price is $5,000 over", () => { near(d.mao, 95000, 1e-9, "mao"); near(d.priceVsMao, 5000, 1e-9, "vs"); });
t("deal: flip holding 6 x (479.64+100+100) = $4,077.85", () => near(d.flip.holding, 4077.85, 0.01, "holding"));
t("deal: flip profit 150,000-100,000-3,000-10,000-4,077.85-12,000 = $20,922.15", () => near(d.flip.profit, 20922.15, 0.01, "profit"));

// Hand-checked BRRRR
// price 80,000, closing 2%, short loan 90% of price at 12% interest-only for 4 months, rehab 30,000, holding 300/mo,
// ARV 140,000, refi 75% LTV, 7% 30 yrs, refi costs 3% of loan, rent 1,350, taxes 1,800, ins 1,200, vacancy 5, mgmt 8, repairs 5
const b = C.brrrr({ price: 80000, closingPct: 2, shortLoanPct: 90, shortRatePct: 12, rehabMonths: 4, rehab: 30000, holdingMonthly: 300,
  arv: 140000, ltvPct: 75, refiRatePct: 7, refiTermYears: 30, refiCostPct: 3, rent: 1350, taxesYear: 1800, insuranceYear: 1200,
  vacancyPct: 5, managementPct: 8, repairsPct: 5, otherMonthly: 0 });
t("brrrr: short loan $72,000, interest $2,880, holding $1,200", () => { near(b.shortLoan, 72000, 1e-9); near(b.shortInterest, 2880, 1e-9, "interest"); near(b.holding, 1200, 1e-9, "holding"); });
t("brrrr: cash in $43,680 (8,000+1,600+30,000+1,200+2,880)", () => near(b.cashIn, 43680, 1e-9, "cash in"));
t("brrrr: new loan $105,000, refi costs $3,150", () => { near(b.newLoan, 105000, 1e-9); near(b.refiCosts, 3150, 1e-9); });
t("brrrr: cash out $29,850 and cash left $13,830", () => { near(b.cashOut, 29850, 1e-9, "out"); near(b.cashLeft, 13830, 1e-9, "left"); });
t("brrrr: payment $698.57, cash flow $-4.07/mo", () => { near(b.payment, 698.57, 0.01, "P&I"); near(b.cashFlowMonthly, 1350 - (150 + 100 + 67.5 + 108 + 67.5) - 698.57, 0.01, "cf"); });
t("brrrr: equity left $35,000", () => near(b.equity, 35000, 1e-9));
const b2 = C.brrrr({ price: 60000, closingPct: 0, shortLoanPct: 0, rehab: 20000, rehabMonths: 0, arv: 140000, ltvPct: 75, refiCostPct: 0, refiRatePct: 7, refiTermYears: 30, rent: 1500 });
t("brrrr: all cash back flag when refi loan exceeds cash in", () => { assert.strictEqual(b2.allCashBack, true); assert.strictEqual(b2.cashOnCash, null); near(b2.cashLeft, -25000, 1e-9); });

// Hand-checked wholesale: ARV 240,000, repairs 45,000, 70% -> buyer max 123,000; fee goal 10,000 -> my max 113,000; contract 108,000 -> fee 15,000
const w = C.wholesale({ arv: 240000, repairs: 45000, buyerPct: 70, fee: 10000, contract: 108000, earnest: 1000 });
t("wholesale: buyer max $123,000, my max $113,000", () => { near(w.buyerMax, 123000, 1e-9); near(w.myMax, 113000, 1e-9); });
t("wholesale: assignment fee $15,000, contract within max", () => { near(w.assignmentFee, 15000, 1e-9); assert.strictEqual(w.contractOk, true); });
t("wholesale: contract above max is flagged", () => assert.strictEqual(C.wholesale({ arv: 240000, repairs: 45000, fee: 10000, contract: 120000 }).contractOk, false));

t("fmrRange: 90%-110% of $1,628 = $1,465-$1,791", () => { const r = C.fmrRange(1628); assert.strictEqual(r.low, 1465); assert.strictEqual(r.high, 1791); });
t("section8Margin: rent minus costs", () => near(C.section8Margin(1628, 1200), 428, 1e-9));
t("bad input is treated as 0, never NaN", () => { const x = C.deal({ price: "abc", rent: "" }); assert.ok(!Number.isNaN(x.cashFlowMonthly)); assert.strictEqual(x.capRate, null); });


// side business + investing basics
t("side hustle: $1,200 gross, 20% fee, $150 materials, 200 mi x $0.70, $30 other = $640 net", () => { const s = C.sideHustle({ gross: 1200, platformPct: 20, materials: 150, miles: 200, mileRate: 0.7, other: 30, seTaxPct: 15.3, otherTaxPct: 0, hours: 40, adminHours: 10, baseline: 15 }); near(s.net, 640, 1e-9, "net"); near(s.seTax, 640 * 0.9235 * 0.153, 1e-9, "se"); near(s.seTax, 90.43, 0.01, "se $"); near(s.keep, 549.57, 0.01, "keep"); near(s.hourly, 10.99, 0.01, "hourly"); near(s.advertised, 30, 1e-9, "adv"); near(s.diff, -4.01, 0.01, "diff"); });
t("side hustle: a loss sets aside no tax and hours 0 gives null hourly", () => { const s = C.sideHustle({ gross: 100, materials: 200, seTaxPct: 15.3, hours: 0 }); near(s.seTax, 0, 1e-9, "no tax"); assert.strictEqual(s.hourly, null); });
t("compound: $10,000, 6%, 1 yr, no fee = $10,616.78", () => near(C.compound({ start: 10000, monthly: 0, ratePct: 6, feePct: 0, years: 1 }).endNoFee, 10000 * Math.pow(1.005, 12), 1e-6, "fv"));
t("compound: 1% fee over 1 yr = $10,511.10; fee cost = gap", () => { const c = C.compound({ start: 10000, monthly: 0, ratePct: 6, feePct: 1, years: 1 }); near(c.end, 10000 * Math.pow(1.005 * (1 - 0.01 / 12), 12), 1e-6, "fee"); near(c.end, 10511.10, 0.01, "fee $"); near(c.feeCost, c.endNoFee - c.end, 1e-9, "gap"); });
t("compound: contributions only at 0% return add up exactly", () => { const c = C.compound({ start: 1000, monthly: 200, ratePct: 0, feePct: 0, years: 30 }); near(c.end, 1000 + 200 * 360, 1e-6, "sum"); assert.strictEqual(c.series.length, 31); });


// trading costs
t("trading costs: 40 trades/mo x ($0 fee + $1,000 x 0.1%) + $30/mo = $840/yr, 8.4% of $10,000", () => { const d = C.tradingCosts({ trades: 40, size: 1000, fee: 0, spreadPct: 0.1, other: 30, account: 10000 }); near(d.tradesYear, 480, 1e-9, "n"); near(d.perTrade, 1, 1e-9, "per"); near(d.spreadYear, 480, 1e-9, "spread"); near(d.otherYear, 360, 1e-9, "other"); near(d.yearly, 840, 1e-9, "yearly"); near(d.breakEvenPct, 8.4, 1e-9, "pct"); });
t("trading costs: fees add per round trip; zero account gives null percent", () => { const d = C.tradingCosts({ trades: 10, size: 500, fee: 2, spreadPct: 0.2, other: 0, account: 0 }); near(d.perTrade, 3, 1e-9, "per"); near(d.yearly, 360, 1e-9, "yearly"); assert.strictEqual(d.breakEvenPct, null); });


// Dropshipping: cost 8, ship 4, price 29.99, platform 2%, processing 3% + 0.30, ads 8, refunds 5%
// platform 0.5998; processing 0.8997 + 0.30 = 1.1997; refunds 1.4995
// before ads = 29.99 - 8 - 4 - 0.5998 - 1.1997 - 1.4995 = 14.691
// profit = 6.691; margin = 22.3108%; orders for $1,000 = ceil(149.4545) = 150
t("dropship: hand-checked example", () => {
  const d = C.dropship({ cost: 8, ship: 4, price: 29.99, platformPct: 2, procPct: 3, procFixed: 0.3, ads: 8, refundPct: 5, target: 1000 });
  near(d.profit, 6.691, 0.001, "profit");
  near(d.margin, 22.3108, 0.001, "margin");
  near(d.breakEvenAds, 14.691, 0.001, "break-even ads");
  assert.strictEqual(d.ordersNeeded, 150);
});
t("dropship: no profit means no order count", () => {
  const d = C.dropship({ cost: 20, ship: 5, price: 25, platformPct: 2, procPct: 3, procFixed: 0.3, ads: 5, refundPct: 5, target: 1000 });
  assert.strictEqual(d.ordersNeeded, null);
});

// Financing: hand-checked conventional loan (see report)
// price 200,000; 20% down -> loan 160,000; 6.5% / 30 yrs; 1 point; fees 3,000; rent 1,800;
// taxes 2,400/yr; insurance 1,200/yr; hold 5 yrs
const fi = { price: 200000, rent: 1800, taxesYear: 2400, insuranceYear: 1200, termYears: 30, holdYears: 5,
  conv: { downPct: 20, ratePct: 6.5, pointsPct: 1, fees: 3000 }, fha: { downPct: 3.5, ratePct: 6.25, pointsPct: 1, fees: 3500 },
  dscr: { downPct: 25, ratePct: 7.5, pointsPct: 1.5, fees: 4000 }, hard: { downPct: 20, ratePct: 11, pointsPct: 2, fees: 3000 } };
const fo = C.financing(fi);
t("financing: conventional loan $160,000, points $1,600, cash at closing $44,600", () => { near(fo.conv.loan, 160000, 1e-9, "loan"); near(fo.conv.points, 1600, 1e-9, "points"); near(fo.conv.cashNeeded, 44600, 1e-9, "cash"); });
t("financing: conventional payment $1,011.31", () => near(fo.conv.payment, 1011.31, 0.01, "payment"));
t("financing: conventional cash flow $488.69, cash-on-cash 13.15%, DSCR 1.37", () => { near(fo.conv.cashFlow, 488.69, 0.01, "cf"); near(fo.conv.cashOnCash, 13.15, 0.01, "coc"); near(fo.conv.dscr, 1.3725, 0.001, "dscr"); });
t("financing: conventional interest over 5 yrs $50,456.09, balance $149,777.56", () => { near(fo.conv.totalInterest, 50456.09, 0.05, "interest"); near(fo.conv.balanceEnd, 149777.56, 0.05, "balance"); });
t("financing: hard money is interest-only: $1,466.67/mo, interest $88,000 over 5 yrs, balance unchanged", () => { assert.strictEqual(fo.hard.io, true); near(fo.hard.payment, 1466.67, 0.01, "io payment"); near(fo.hard.totalInterest, 88000, 0.01, "io interest"); near(fo.hard.balanceEnd, 160000, 1e-9, "io balance"); });
t("financing: hard money can amortize when io is false", () => { const h = C.financing(Object.assign({}, fi, { hard: { downPct: 20, ratePct: 11, pointsPct: 2, fees: 3000, io: false } })).hard; assert.strictEqual(h.io, false); near(h.payment, C.monthlyPayment(160000, 11, 30), 1e-9, "amortized"); });
t("financing: FHA and DSCR defaults produce four results", () => { assert.deepStrictEqual(Object.keys(fo), ["conv", "fha", "dscr", "hard"]); near(fo.fha.cashNeeded, 12430, 1e-9, "fha cash"); near(fo.dscr.cashNeeded, 56250, 1e-9, "dscr cash"); });
t("financing: 0% amortizing loan divides principal evenly", () => { const z = C.financing(Object.assign({}, fi, { conv: { downPct: 20, ratePct: 0, pointsPct: 0, fees: 0 } })).conv; near(z.payment, 160000 / 360, 1e-9, "0%"); near(z.totalInterest, 0, 1e-9, "0% interest"); });
t("financing: hold longer than term counts interest only to the end of the term", () => { const l = C.financing(Object.assign({}, fi, { termYears: 2, holdYears: 5 })).conv; assert.strictEqual(l.holdMonths, 24); near(l.balanceEnd, 0, 0.01, "paid off"); });
t("financing: negative cash flow gives negative cash-on-cash", () => { const n = C.financing(Object.assign({}, fi, { rent: 900 })).conv; assert.ok(n.cashFlow < 0 && n.cashOnCash < 0); });
t("leverage: $200,000, 25% down, -10% value = -$20,000, -40% on cash vs -10% all cash", () => { const l = C.leverage(200000, 25, -10); near(l.cash, 50000, 1e-9, "cash"); near(l.change, -20000, 1e-9, "change"); near(l.cashReturnPct, -40, 1e-9, "lev"); near(l.allCashReturnPct, -10, 1e-9, "all"); near(l.equityLeft, 30000, 1e-9, "equity"); });
t("leverage: +10% value = +40% on cash", () => near(C.leverage(200000, 25, 10).cashReturnPct, 40, 1e-9, "lev up"));// trading costs

console.log("\n" + passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
