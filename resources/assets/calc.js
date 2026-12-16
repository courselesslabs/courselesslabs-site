/* Courseless Labs resources: calculator math.
   Pure functions, no DOM. Works in the browser (window.CLCalc) and in Node (require) for tests.
   All money values are US dollars. Percent inputs are plain numbers (7.5 means 7.5%). */
(function (root) {
  "use strict";
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function pct(v) { return num(v) / 100; }

  /* Monthly principal and interest on a fixed-rate, fully amortizing loan. */
  function monthlyPayment(principal, annualRatePct, years) {
    var P = num(principal), n = Math.round(num(years) * 12), r = pct(annualRatePct) / 12;
    if (P <= 0 || n <= 0) return 0;
    if (r === 0) return P / n;
    return P * r / (1 - Math.pow(1 + r, -n));
  }

  /* 70% rule: max price = ARV x 70% - repairs. pctOfArv lets a user pick another rule (65, 75...). */
  function maxOffer(arv, repairs, pctOfArv) {
    var p = pctOfArv == null ? 70 : num(pctOfArv);
    return num(arv) * p / 100 - num(repairs);
  }

  /* Operating costs for a rental, per month (no loan payment). */
  function operatingMonthly(i) {
    var rent = num(i.rent);
    return {
      taxes: num(i.taxesYear) / 12,
      insurance: num(i.insuranceYear) / 12,
      vacancy: rent * pct(i.vacancyPct),
      management: rent * pct(i.managementPct),
      repairs: rent * pct(i.repairsPct),
      other: num(i.otherMonthly)
    };
  }
  function sumObj(o) { var s = 0; for (var k in o) s += o[k]; return s; }

  /* Rental + flip deal analyzer. */
  function deal(i) {
    var price = num(i.price), rehab = num(i.rehab), arv = num(i.arv), rent = num(i.rent);
    var closing = price * pct(i.closingPct);
    var down = price * pct(i.downPct);
    var loan = Math.max(0, price - down);
    var pi = monthlyPayment(loan, i.ratePct, i.termYears);
    var op = operatingMonthly(i);
    var opex = sumObj(op);
    var noiMonthly = rent - opex;
    var noiYear = noiMonthly * 12;
    var cashFlowMonthly = noiMonthly - pi;
    var cashIn = down + closing + rehab;
    var totalCost = price + rehab;
    var mao = maxOffer(arv, rehab, 70);
    // Flip view: hold for N months, then sell.
    var months = num(i.holdMonths);
    var holdingMonthly = pi + op.taxes + op.insurance + op.other;
    var holding = holdingMonthly * months;
    var selling = arv * pct(i.sellingPct);
    var flipProfit = arv - price - closing - rehab - holding - selling;
    var flipCash = cashIn + holding;
    return {
      loan: loan, down: down, closing: closing, cashIn: cashIn, totalCost: totalCost,
      payment: pi, operating: op, opexMonthly: opex,
      noiMonthly: noiMonthly, noiYear: noiYear,
      cashFlowMonthly: cashFlowMonthly, cashFlowYear: cashFlowMonthly * 12,
      capRate: totalCost > 0 ? noiYear / totalCost * 100 : null,
      cashOnCash: cashIn > 0 ? cashFlowMonthly * 12 / cashIn * 100 : null,
      mao: mao, priceVsMao: price - mao,
      onePct: price > 0 ? rent / (price + rehab) * 100 : null,
      flip: { holding: holding, selling: selling, profit: flipProfit, cash: flipCash,
              roi: flipCash > 0 ? flipProfit / flipCash * 100 : null }
    };
  }

  /* BRRRR: buy (optionally with a short-term interest-only loan), rehab, rent, refinance at LTV of ARV. */
  function brrrr(i) {
    var price = num(i.price), rehab = num(i.rehab), arv = num(i.arv), rent = num(i.rent);
    var closing = price * pct(i.closingPct);
    var shortLoan = price * pct(i.shortLoanPct);
    var months = num(i.rehabMonths);
    var shortInterest = shortLoan * pct(i.shortRatePct) / 12 * months;
    var holding = num(i.holdingMonthly) * months;
    var cashIn = price - shortLoan + closing + rehab + holding + shortInterest;
    var newLoan = arv * pct(i.ltvPct);
    var refiCosts = newLoan * pct(i.refiCostPct);
    var cashOut = newLoan - shortLoan - refiCosts;          // cash handed back at the refinance
    var cashLeft = cashIn - cashOut;                        // still tied up in the deal (negative = more than all of it back)
    var pi = monthlyPayment(newLoan, i.refiRatePct, i.refiTermYears);
    var op = operatingMonthly(i);
    var opex = sumObj(op);
    var cf = rent - opex - pi;
    return {
      closing: closing, shortLoan: shortLoan, shortInterest: shortInterest, holding: holding,
      cashIn: cashIn, newLoan: newLoan, refiCosts: refiCosts, cashOut: cashOut, cashLeft: cashLeft,
      equity: arv - newLoan, payment: pi, opexMonthly: opex, operating: op,
      cashFlowMonthly: cf, cashFlowYear: cf * 12,
      cashOnCash: cashLeft > 0 ? cf * 12 / cashLeft * 100 : null,
      allCashBack: cashLeft <= 0
    };
  }

  /* Wholesaling: the end buyer's maximum price, your highest offer to the seller, and the assignment fee. */
  function wholesale(i) {
    var arv = num(i.arv), repairs = num(i.repairs);
    var buyerMax = maxOffer(arv, repairs, i.buyerPct == null ? 70 : i.buyerPct);
    var myMax = buyerMax - num(i.fee);
    var contract = num(i.contract);
    var assignmentFee = buyerMax - contract;
    return {
      buyerMax: buyerMax, myMax: myMax, assignmentFee: assignmentFee,
      contractOk: contract > 0 && contract <= myMax,
      spreadPctOfArv: arv > 0 ? assignmentFee / arv * 100 : null,
      earnest: num(i.earnest)
    };
  }

  /* Section 8: HUD's basic payment-standard range is 90% to 110% of FMR. */
  function fmrRange(fmr) { var f = num(fmr); return { low: Math.round(f * 0.9), high: Math.round(f * 1.1) }; }
  function section8Margin(rent, costsMonthly) { return num(rent) - num(costsMonthly); }

  /* Dropshipping profit per order. Fees are user inputs (percent of sale price + optional fixed fee).
     Refunds: expected lost revenue = refund rate x sale price (example assumption; product may not be recoverable). */
  function dropship(i) {
    var cost = num(i.cost), ship = num(i.ship), price = num(i.price);
    var platform = price * pct(i.platformPct), processing = price * pct(i.procPct) + num(i.procFixed);
    var ads = num(i.ads), refunds = price * pct(i.refundPct);
    var beforeAds = price - cost - ship - platform - processing - refunds;
    var profit = beforeAds - ads;
    var target = num(i.target);
    return {
      price: price, cost: cost, ship: ship, platform: platform, processing: processing, ads: ads, refunds: refunds,
      profit: profit, margin: price > 0 ? profit / price * 100 : null,
      breakEvenAds: beforeAds,
      ordersNeeded: profit > 0 && target > 0 ? Math.ceil(target / profit) : null
    };
  }

  var api = { monthlyPayment: monthlyPayment, maxOffer: maxOffer, deal: deal, brrrr: brrrr, wholesale: wholesale, fmrRange: fmrRange, section8Margin: section8Margin, dropship: dropship };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.CLCalc = api;
})(typeof window !== "undefined" ? window : this);
