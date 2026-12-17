/* Courseless Labs resources: page renderer.
   Turns the strings in i18n/<lang>.js into HTML. The same code runs at build time in Node
   (tools/build-resources.js prerenders English for SEO and no-JS readers) and in the browser
   (assets/app.js re-renders when someone switches language). Pure string building, no DOM. */
(function (root) {
"use strict";
var Calc = (typeof module === "object" && module.exports) ? require("./calc.js") : root.CLCalc;

var PAGES = {
  hub: { path: "/resources/", kind: "hub" },
  deal: { path: "/resources/deal-calculator/", kind: "tool", tags: ["tagCalculator", "tagGuide"] },
  brrrr: { path: "/resources/brrrr/", kind: "tool", tags: ["tagCalculator", "tagGuide"] },
  wholesaling: { path: "/resources/wholesaling/", kind: "tool", tags: ["tagGuide", "tagCalculator"] },
  section8: { path: "/resources/section-8/", kind: "tool", tags: ["tagGuide", "tagData"] },
  disclaimer: { path: "/disclaimer/", kind: "legal" },
  terms: { path: "/terms/", kind: "legal" },
  privacy: { path: "/privacy/", kind: "legal" },
  sourcing: { path: "/resources/deal-sourcing/", kind: "guide", tags: ["tagGuide"] },
  llc: { path: "/resources/llc/", kind: "guide", tags: ["tagGuide"] },
  taxdeeds: { path: "/resources/tax-deeds/", kind: "guide", tags: ["tagGuide"] },
  dscalc: { path: "/resources/dropshipping/", kind: "guide", tags: ["tagCalculator"] },
  dsbasics: { path: "/resources/dropshipping/basics/", kind: "guide", tags: ["tagGuide"] },
  dsproducts: { path: "/resources/dropshipping/finding-products/", kind: "guide", tags: ["tagGuide"] },
  dsmargins: { path: "/resources/dropshipping/margins-and-fees/", kind: "guide", tags: ["tagGuide"] },
  dsflags: { path: "/resources/dropshipping/guru-red-flags/", kind: "guide", tags: ["tagGuide"] },
  fincalc: { path: "/resources/financing/", kind: "guide", tags: ["tagCalculator"] },
  finbasics: { path: "/resources/financing/basics/", kind: "guide", tags: ["tagGuide"] },
  fintypes: { path: "/resources/financing/loan-types/", kind: "guide", tags: ["tagGuide"] },
  finopm: { path: "/resources/financing/opm-myth/", kind: "guide", tags: ["tagGuide"] },
  finflags: { path: "/resources/financing/guru-red-flags/", kind: "guide", tags: ["tagGuide"] },
  sbcalc: { path: "/resources/side-business/", kind: "guide", tags: ["tagCalculator"] },
  sbbasics: { path: "/resources/side-business/basics/", kind: "guide", tags: ["tagGuide"] },
  sbtaxes: { path: "/resources/side-business/taxes-and-records/", kind: "guide", tags: ["tagGuide"] },
  sbvalidate: { path: "/resources/side-business/validate-before-you-spend/", kind: "guide", tags: ["tagGuide"] },
  sbflags: { path: "/resources/side-business/guru-red-flags/", kind: "guide", tags: ["tagGuide"] },
  ivcalc: { path: "/resources/investing-basics/", kind: "guide", tags: ["tagCalculator"] },
  ivbasics: { path: "/resources/investing-basics/basics/", kind: "guide", tags: ["tagGuide"] },
  ivtrade: { path: "/resources/investing-basics/trading-vs-investing/", kind: "guide", tags: ["tagGuide"] },
  ivfees: { path: "/resources/investing-basics/fees-and-costs/", kind: "guide", tags: ["tagGuide"] },
  ivflags: { path: "/resources/investing-basics/guru-red-flags/", kind: "guide", tags: ["tagGuide"] },
  trwhat: { path: "/resources/investing-basics/trading/", kind: "guide", tags: ["tagGuide"] },
  trcalc: { path: "/resources/investing-basics/trading/costs/", kind: "guide", tags: ["tagCalculator"] },
  trstudies: { path: "/resources/investing-basics/trading/studies/", kind: "guide", tags: ["tagGuide"] },
  trmargin: { path: "/resources/investing-basics/trading/margin-rules/", kind: "guide", tags: ["tagGuide"] },
  packs: { path: "/packs/", kind: "packs" }
};

/* Calculator fields: [key, unit, step]. unit: "$" money, "%" percent, "y" years, "m" months. */
var FORMS = {
  deal: [
    ["property", [["price", "$", 1000], ["closingPct", "%", 0.5], ["rehab", "$", 500], ["arv", "$", 1000]]],
    ["rentCosts", [["rent", "$", 25], ["taxesYear", "$", 50], ["insuranceYear", "$", 50], ["vacancyPct", "%", 1], ["managementPct", "%", 1], ["repairsPct", "%", 1], ["otherMonthly", "$", 10]]],
    ["financing", [["downPct", "%", 0.5], ["ratePct", "%", 0.125], ["termYears", "y", 1]]],
    ["flip", [["holdMonths", "m", 1], ["sellingPct", "%", 0.5]]]
  ],
  brrrr: [
    ["buy", [["price", "$", 1000], ["closingPct", "%", 0.5], ["shortLoanPct", "%", 5], ["shortRatePct", "%", 0.25]]],
    ["rehabG", [["rehab", "$", 500], ["rehabMonths", "m", 1], ["holdingMonthly", "$", 25], ["arv", "$", 1000]]],
    ["refi", [["ltvPct", "%", 1], ["refiRatePct", "%", 0.125], ["refiTermYears", "y", 1], ["refiCostPct", "%", 0.5]]],
    ["rentG", [["rent", "$", 25], ["taxesYear", "$", 50], ["insuranceYear", "$", 50], ["vacancyPct", "%", 1], ["managementPct", "%", 1], ["repairsPct", "%", 1], ["otherMonthly", "$", 10]]]
  ],
  wholesaling: [
    ["deal", [["arv", "$", 1000], ["repairs", "$", 500], ["buyerPct", "%", 1]]],
    ["contractG", [["fee", "$", 500], ["contract", "$", 1000], ["earnest", "$", 100]]]
  ]
};
/* What "Try with my numbers" resets to: money fields blank, common starting assumptions you can change. */
var BLANK = {
  deal: { price: "", closingPct: 3, rehab: "", arv: "", rent: "", taxesYear: "", insuranceYear: "", vacancyPct: 5, managementPct: 8, repairsPct: 5, otherMonthly: "", downPct: 20, ratePct: 7, termYears: 30, holdMonths: 6, sellingPct: 8 },
  brrrr: { price: "", closingPct: 3, shortLoanPct: 0, shortRatePct: 0, rehab: "", rehabMonths: 4, holdingMonthly: "", arv: "", ltvPct: 75, refiRatePct: 7, refiTermYears: 30, refiCostPct: 3, rent: "", taxesYear: "", insuranceYear: "", vacancyPct: 5, managementPct: 8, repairsPct: 5, otherMonthly: "" },
  wholesaling: { arv: "", repairs: "", buyerPct: 70, fee: "", contract: "", earnest: "" },
  section8: { st: "", place: "", zip: "", beds: 2, costs: "" }
};

function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function fill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
function strip(s) { return String(s).replace(/\{\{(\w+)(?:\|([^}]*))?\}\}/g, function (m, k, t) { return t || k; }).replace(/<[^>]+>/g, ""); }

function fmt(L) {
  var loc = L.locale || "en-US";
  var money = new Intl.NumberFormat(loc, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var pct = new Intl.NumberFormat(loc, { style: "percent", maximumFractionDigits: 1, minimumFractionDigits: 1 });
  var pct2 = new Intl.NumberFormat(loc, { style: "percent", maximumFractionDigits: 2, minimumFractionDigits: 2 });
  return {
    money: function (n) { return n == null || !isFinite(n) ? L.ui.na : money.format(Math.round(n)).replace(/^-/, "\u2212"); },
    abs: function (n) { return money.format(Math.abs(Math.round(n))); },
    pct: function (n) { return n == null || !isFinite(n) ? L.ui.na : pct.format(n / 100).replace(/^-/, "\u2212"); },
    pct2: function (n) { return n == null || !isFinite(n) ? L.ui.na : pct2.format(n / 100); }
  };
}

/* Glossary terms inside text. ctx.n numbers the popovers, ctx.used collects which terms appear. */
function terms(str, L, ctx, EN) {
  return String(str).replace(/\{\{(\w+)(?:\|([^}]*))?\}\}/g, function (m, key, text) {
    var g = L.glossary[key] || (EN && EN.glossary[key]);
    if (!g) return text || key;
    ctx.used[key] = 1;
    var id = "tp" + (++ctx.n);
    return '<span class="term-wrap"><button type="button" class="term" data-term="' + key + '" aria-expanded="false" aria-controls="' + id + '">' + (text || g.t) + '</button>' +
      '<span class="term-pop" id="' + id + '" role="note" hidden><strong>' + esc(g.t) + '</strong> ' + esc(g.d) + '</span></span>';
  });
}

function icon(name) {
  var p = {
    calc: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
    cycle: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5"/>',
    doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    key: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><circle cx="12" cy="14" r="2"/><path d="M12 16v3"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
    gavel: '<path d="M14 4l6 6M11 7l6 6M12.5 5.5l-5 5M4 20l7-7"/><path d="M3 21h8"/>'
  }[name] || "";
  return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
}

function header(L, key) {
  var cur = PAGES[key] && PAGES[key].path.indexOf("/resources/") === 0;
  return '<a class="skip-link" href="#main">' + esc(L.ui.skip) + "</a>" +
    '<header class="site-header"><div class="wrap header-inner">' +
    '<a class="brand" href="/" aria-label="Courseless Labs home"><img src="/assets/mark-96.png" width="36" height="36" alt="" class="brand-mark"><span class="brand-name">Courseless Labs</span></a>' +
    '<nav class="nav" aria-label="' + esc(L.ui.navLabel) + '"><a href="/resources/"' + (cur ? ' aria-current="page"' : "") + ">" + esc(L.ui.navResources) + '</a><a href="/packs/"' + (key === "packs" ? ' aria-current="page"' : "") + ">" + esc(L.ui2.navPacks) + '</a><a href="/curb-appeal/">' + esc(L.ui.navCurb) + '</a><a class="nav-ig" href="https://www.instagram.com/courselesslabs/" target="_blank" rel="noopener">' + esc(L.ui.navInstagram) + "</a></nav>" +
    "</div></header>";
}
function footer(L) {
  var u = L.ui;
  return '<footer class="site-footer"><div class="wrap footer-inner"><div><p class="footer-brand">COURSELESS LABS</p><p class="footer-tag">' + esc(u.footerTag) + "</p></div>" +
    '<ul class="socials">' +
    '<li><a href="/resources/">' + esc(u.navResources) + '</a></li><li><a href="/packs/">' + esc(L.ui2.navPacks) + '</a></li><li><a href="/guides/">' + (L.code === "es" ? "Guías" : "Guides") + '</a></li><li><a href="/links/">' + esc(u.footerLinks) + '</a></li><li><a href="https://www.instagram.com/courselesslabs/" target="_blank" rel="noopener me">Instagram</a></li>' +
    '<li><a href="/disclaimer/">' + esc(u.footerDisclaimer) + '</a></li><li><a href="/terms/">' + esc(u.footerTerms) + '</a></li><li><a href="/privacy/">' + esc(u.footerPrivacy) + "</a></li></ul>" +
    '<p class="copy">© 2026 Courseless Labs</p></div></footer>';
}
function langSwitch(L, langs) {
  return '<div class="lang" role="group" aria-label="' + esc(L.ui.langLabel) + '">' + langs.map(function (l) {
    return '<button type="button" data-lang="' + l.code + '" lang="' + l.code + '" aria-pressed="' + (l.code === L.code) + '" title="' + esc(l.name) + '"><span aria-hidden="true">' + l.code.toUpperCase() + '</span><span class="sr-only">' + esc(l.name) + "</span></button>";
  }).join("") + "</div>";
}
var FIN_KEYS = ["fincalc", "finbasics", "fintypes", "finopm", "finflags"];
function pagebar(L, key, langs, crumb) {
  if (crumb && FIN_KEYS.indexOf(key) >= 0) {
    var sep = '<span aria-hidden="true">/</span>';
    var re = '<a href="/resources/#g-realestate">' + esc(L.hub.niches.realestate) + "</a>";
    var fin = key === "fincalc" ? '<span aria-current="page">' + esc(L.hub.niches.financing) + "</span>" : '<a href="/resources/financing/">' + esc(L.hub.niches.financing) + "</a>" + sep + '<span aria-current="page">' + esc(crumb) + "</span>";
    return '<div class="pagebar"><nav class="crumbs" aria-label="Breadcrumb"><a href="/resources/">' + esc(L.ui.crumbResources) + "</a>" + sep + re + sep + fin + "</nav>" + langSwitch(L, langs) + "</div>";
  }
  if (crumb && TR_KEYS.indexOf(key) >= 0) {
    var sp = '<span aria-hidden="true">/</span>';
    var tr = key === "trwhat" ? '<span aria-current="page">Trading</span>' : '<a href="/resources/investing-basics/trading/">Trading</a>' + sp + '<span aria-current="page">' + esc(crumb) + "</span>";
    return '<div class="pagebar"><nav class="crumbs" aria-label="Breadcrumb"><a href="/resources/">' + esc(L.ui.crumbResources) + "</a>" + sp + '<a href="/resources/investing-basics/">' + esc(L.hub.niches.basics) + "</a>" + sp + tr + "</nav>" + langSwitch(L, langs) + "</div>";
  }
  var c = crumb ? '<nav class="crumbs" aria-label="Breadcrumb"><a href="/resources/">' + esc(L.ui.crumbResources) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(crumb) + "</span></nav>" : "<span></span>";
  return '<div class="pagebar">' + c + langSwitch(L, langs) + "</div>";
}
function disclaimerBox(L) {
  return '<aside class="disc-box" aria-label="' + esc(L.ui.disclaimerTitle) + '"><p><strong>' + esc(L.ui.disclaimerTitle) + ".</strong> " + esc(L.ui.disclaimer) + "</p></aside>";
}

/* ---------- forms ---------- */
function input(L, key, unit, step, val) {
  var id = "f-" + key;
  var pre = unit === "$" ? '<span class="affix" aria-hidden="true">$</span>' : "";
  var suf = unit === "%" ? '<span class="affix" aria-hidden="true">%</span>' : "";
  return '<div class="field"><label for="' + id + '">' + esc(L.fields[key]) + '</label><div class="inp' + (pre ? " has-pre" : "") + (suf ? " has-suf" : "") + '">' + pre +
    '<input id="' + id + '" name="' + key + '" type="number" inputmode="decimal" min="0" step="' + step + '" value="' + esc(val == null ? "" : val) + '">' + suf + "</div></div>";
}
function form(key, L, v) {
  return '<form class="calc-form" novalidate onsubmit="return false">' + FORMS[key].map(function (g) {
    return '<fieldset><legend>' + esc(L.groups[g[0]]) + '</legend><div class="fields">' + g[1].map(function (f) { return input(L, f[0], f[1], f[2], v[f[0]]); }).join("") + "</div></fieldset>";
  }).join("") + "</form>";
}
function row(label, value, cls) { return '<div class="r-row' + (cls ? " " + cls : "") + '"><dt>' + label + "</dt><dd>" + value + "</dd></div>"; }
function big(label, value, cls) { return '<div class="r-big ' + (cls || "") + '"><span class="r-label">' + label + '</span><span class="r-value">' + value + "</span></div>"; }
function sign(n) { return n > 0.5 ? "pos" : (n < -0.5 ? "neg" : ""); }

function results(key, L, v, extra) {
  var F = fmt(L), R = L.results, V = L.verdicts, U = L.ui, out = "", say = [];
  var need = { deal: "price", brrrr: "price", wholesaling: "arv" }[key];
  if (need && !(Number(v[need]) > 0)) return '<p class="r-msg">' + esc(need === "arv" ? U.needArv : U.needPrice) + "</p>";
  if (key === "deal") {
    var d = Calc.deal(v);
    out += '<div class="r-group"><h3>' + esc(R.rental) + "</h3>" + big(esc(R.cashFlow), F.money(d.cashFlowMonthly) + '<small>' + U.perMonth + "</small>", sign(d.cashFlowMonthly)) +
      "<dl>" + row(esc(R.capRate), F.pct(d.capRate)) + row(esc(R.coc), F.pct(d.cashOnCash)) + row(esc(R.noi), F.money(d.noiYear) + U.perYear) +
      row(esc(R.payment), F.money(d.payment) + U.perMonth) + row(esc(R.opex), F.money(d.opexMonthly) + U.perMonth) + row(esc(R.cashIn), F.money(d.cashIn)) + "</dl></div>";
    out += '<figure class="viz chart" data-cfchart></figure>';
    out += '<div class="r-group"><h3>' + esc(R.flipT) + "</h3><dl>" + row(esc(R.mao), F.money(d.mao)) + row(esc(R.flipProfit), '<span class="' + sign(d.flip.profit) + '">' + F.money(d.flip.profit) + "</span>") +
      row(esc(R.flipRoi), F.pct(d.flip.roi)) + row(esc(R.flipCosts), F.money(d.flip.holding + d.flip.selling)) + "</dl></div>";
    var cf = d.cashFlowMonthly;
    say.push(Math.abs(cf) < 50 ? fill(V.dealCfEven, { cf: F.abs(cf) }) : fill(cf > 0 ? V.dealCfPos : V.dealCfNeg, { cf: F.abs(cf) }));
    if (cf >= 50 && d.cashOnCash != null) say.push(fill(V.dealCoc, { coc: F.pct(d.cashOnCash) }));
    if (Number(v.arv) > 0) say.push(fill(d.priceVsMao <= 0 ? V.dealMaoUnder : V.dealMaoOver, { gap: F.abs(d.priceVsMao) }));
    if (Number(v.arv) > 0 && Number(v.holdMonths) > 0) say.push(fill(d.flip.profit >= 0 ? V.dealFlip : V.dealFlipLoss, { months: v.holdMonths, profit: F.abs(d.flip.profit) }));
  } else if (key === "brrrr") {
    var b = Calc.brrrr(v);
    out += '<div class="r-group">' + big(esc(R.cashLeft), b.allCashBack ? esc(R.allBack) : F.money(b.cashLeft), b.allCashBack ? "pos" : "") +
      "<dl>" + row(esc(R.cashInB), F.money(b.cashIn)) + row(esc(R.newLoan), F.money(b.newLoan)) + row(esc(R.cashOut), F.money(b.cashOut)) + row(esc(R.equity), F.money(b.equity)) + "</dl></div>";
    out += '<div class="r-group">' + big(esc(R.postCf), F.money(b.cashFlowMonthly) + "<small>" + U.perMonth + "</small>", sign(b.cashFlowMonthly)) +
      "<dl>" + row(esc(R.payment), F.money(b.payment) + U.perMonth) + row(esc(R.opex), F.money(b.opexMonthly) + U.perMonth) + row(esc(R.postCoc), b.allCashBack ? "\u221E" : F.pct(b.cashOnCash)) + "</dl></div>";
    if (Number(v.arv) > 0) say.push(b.allCashBack ? fill(V.brrrrBack, { extra: F.abs(b.cashLeft) }) : fill(V.brrrrLeft, { left: F.abs(b.cashLeft), pct: F.pct(b.cashIn > 0 ? b.cashLeft / b.cashIn * 100 : null) }));
    say.push(fill(b.cashFlowMonthly >= 0 ? V.brrrrCfPos : V.brrrrCfNeg, { cf: F.abs(b.cashFlowMonthly) }));
  } else if (key === "wholesaling") {
    var w = Calc.wholesale(v);
    out += '<div class="r-group">' + big(esc(R.myMax), F.money(w.myMax), "") + "<dl>" + row(esc(R.buyerMax), F.money(w.buyerMax)) +
      row(esc(R.assignFee), '<span class="' + sign(w.assignmentFee) + '">' + F.money(w.assignmentFee) + "</span>") + row(esc(R.spread), F.pct(w.spreadPctOfArv)) + row(esc(R.earnestRisk), F.money(w.earnest)) + "</dl></div>";
    if (Number(v.arv) > 0 && Number(v.contract) > 0) {
      if (w.assignmentFee <= 0) say.push(V.wsNeg);
      else if (w.contractOk) say.push(fill(V.wsOk, { fee: F.abs(w.assignmentFee) }));
      else say.push(fill(V.wsOver, { gap: F.abs(Number(v.contract) - w.myMax), fee: F.abs(w.assignmentFee) }));
    }
  } else if (key === "section8") {
    return s8results(L, v, extra || {});
  }
  if (say.length) out += '<div class="verdict"><h3>' + esc(R.verdict) + "</h3><p>" + say.join(" ") + "</p></div>";
  return out;
}

function s8results(L, v, x) {
  var F = fmt(L), R = L.results, V = L.verdicts, U = L.ui, b = Number(v.beds) || 0;
  if (x.status === "loading") return '<p class="r-msg">' + esc(R.s8Loading) + "</p>";
  if (x.status === "error") return '<p class="r-msg">' + esc(R.s8LoadError) + "</p>";
  if (x.status === "zipbad") return '<p class="r-msg">' + esc(R.s8ZipBad) + "</p>";
  if (x.status === "zipnotfound") return '<p class="r-msg">' + esc(R.s8ZipNotFound) + "</p>";
  if (!x.area) return '<p class="r-msg">' + esc(R.s8Pick) + "</p>";
  var a = x.area, fmrV = a.fmr ? a.fmr[b] : null, out = "";
  var main = x.zip && x.safmr ? x.safmr[b] : fmrV;
  var rg = Calc.fmrRange(main);
  out += '<div class="r-group"><p class="r-area"><span>' + esc(R.area) + "</span> " + esc(a.name) + (x.zip ? " · ZIP " + esc(x.zip) : "") + "</p>" +
    big(esc(x.zip && x.safmr ? R.safmr : R.fmr) + " · " + esc(R.beds[b]), F.money(main) + "<small>" + U.perMonth + "</small>", "") +
    "<dl>" + row(esc(R.range), F.money(rg.low) + " – " + F.money(rg.high)) + (x.zip && x.safmr && fmrV ? row(esc(R.metroFmr), F.money(fmrV) + U.perMonth) : "");
  var costs = Number(v.costs) || 0;
  if (costs > 0) { var m = Calc.section8Margin(main, costs); out += row(esc(R.margin), '<span class="' + sign(m) + '">' + F.money(m) + "</span>"); }
  out += "</dl>" + (x.multi ? '<p class="r-note">' + esc(fill(R.s8MultiArea, { area: a.name })) + "</p>" : "") + "</div>";
  if (costs > 0) { var mm = main - costs; out += '<div class="verdict"><h3>' + esc(R.verdict) + "</h3><p>" + fill(V.s8Margin, { m: F.abs(mm), dir: mm >= 0 ? V.above : V.below }) + "</p></div>"; }
  var series = x.zip && x.safmr ? x.safmr : a.fmr;
  if (series && series.length) out += '<figure class="viz chart" data-fmrchart data-vals="' + esc(series.slice(0, 5).join(",")) + '" data-area="' + esc(a.name) + '" data-zip="' + (x.zip && x.safmr ? "1" : "") + '" data-bed="' + b + '"></figure>';
  out += '<p class="r-source">' + esc(fill(R.s8Source, { fy: x.fy || 2027, start: (x.fy || 2027) - 1 })) + ' <a href="https://www.huduser.gov/portal/datasets/fmr.html" target="_blank" rel="noopener">huduser.gov</a></p>';
  return out;
}

function s8form(L, v, ctx) {
  var st = ctx.states && ctx.states.meta ? ctx.states.meta.fmrStates : {};
  var opts = '<option value="">' + esc(L.ui.statePick) + "</option>" + Object.keys(st).map(function (k) { return '<option value="' + k + '"' + (k === v.st ? " selected" : "") + ">" + esc(st[k]) + "</option>"; }).join("");
  var beds = L.results.beds.map(function (t, i) { return '<option value="' + i + '"' + (Number(v.beds) === i ? " selected" : "") + ">" + esc(t) + "</option>"; }).join("");
  return '<form class="calc-form" novalidate onsubmit="return false"><fieldset><legend>' + esc(L.groups.area) + '</legend><div class="fields">' +
    '<div class="field"><label for="f-st">' + esc(L.fields.s8State) + '</label><select id="f-st" name="st">' + opts + "</select></div>" +
    '<div class="field"><label for="f-place">' + esc(L.fields.s8Place) + '</label><select id="f-place" name="place"' + (v.st ? "" : " disabled") + '><option value="">—</option></select></div>' +
    '<div class="field field-wide"><label for="f-zip">' + esc(L.fields.s8Zip) + '</label><div class="zip-row"><input id="f-zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" pattern="[0-9]{5}" value="' + esc(v.zip || "") + '"><button type="button" class="btn btn-outline btn-sm" id="zip-go">' + esc(L.fields.zipLookup) + "</button></div></div>" +
    "</div></fieldset><fieldset><legend>" + esc(L.groups.unit) + '</legend><div class="fields">' +
    '<div class="field"><label for="f-beds">' + esc(L.fields.s8Beds) + '</label><select id="f-beds" name="beds">' + beds + "</select></div>" +
    input(L, "s8Costs", "$", 25, v.costs).replace('id="f-s8Costs" name="s8Costs"', 'id="f-costs" name="costs"').replace('for="f-s8Costs"', 'for="f-costs"') +
    "</div></fieldset></form>";
}

function stateBox(key, L, ctx, st) {
  var S = ctx.states ? ctx.states.states : {}, u = L.ui, F = fmt(L);
  var opts = '<option value="">' + esc(u.statePick) + "</option>" + Object.keys(S).sort(function (a, b) { return S[a].name < S[b].name ? -1 : 1; }).map(function (k) { return '<option value="' + k + '"' + (k === st ? " selected" : "") + ">" + esc(S[k].name) + "</option>"; }).join("");
  var s = S[st], body = "";
  if (s) {
    body = '<dl class="st-grid">' + '<div><dt>' + esc(u.stMedValue) + "</dt><dd>" + F.money(s.medValue) + "</dd></div>" + '<div><dt>' + esc(u.stMedRent) + "</dt><dd>" + F.money(s.medRent) + u.perMonth + "</dd></div>" +
      '<div><dt>' + esc(u.stTaxRate) + "</dt><dd>" + F.pct2(s.taxRate) + "</dd></div></dl>" +
      '<p class="st-note">' + esc(u.stTaxRateNote) + "</p>" +
      ((key === "deal" || key === "brrrr") ? '<button type="button" class="btn btn-outline btn-sm" id="use-tax">' + esc(u.useTaxRate) + "</button>" : "") +
      '<p class="st-source">' + esc(u.stSource) + ' <a href="https://www.census.gov/programs-surveys/acs" target="_blank" rel="noopener">census.gov</a></p>';
  }
  return '<div class="st-wrap" id="area"><p class="muted">' + esc(u.areaIntro) + '</p><div class="glass st-box"><div class="field"><label for="ctx-st">' + esc(u.stateLabel) + '</label><select id="ctx-st">' + opts + '</select></div><div id="st-body">' + body + "</div></div></div>";
}

function glossaryList(L, ctx, EN, keys) {
  var all = {}; (keys || []).forEach(function (k) { all[k] = 1; }); for (var k in ctx.used) all[k] = 1;
  var list = Object.keys(all).map(function (k) { return [k, L.glossary[k] || EN.glossary[k]]; }).filter(function (x) { return x[1]; })
    .sort(function (a, b) { return a[1].t.toLowerCase() < b[1].t.toLowerCase() ? -1 : 1; });
  return '<div class="glossary-list"><p class="muted">' + esc(L.ui.glossaryIntro) + '</p><dl class="gloss">' +
    list.map(function (x) { return '<div id="g-' + x[0] + '"><dt>' + esc(x[1].t) + "</dt><dd>" + esc(x[1].d) + "</dd></div>"; }).join("") + "</dl></div>";
}


/* Hero illustrations (decorative banner under the page title). */
var HEROES = {
  hub: { img: "hub", en: "Illustration: a magnifying glass and a calculator over a blueprint-style house and a cardboard shipping box.", es: "Ilustración: una lupa y una calculadora sobre una casa dibujada como plano y una caja de cartón." },
  re: { img: "realestate", en: "Illustration: a house drawn as an orange blueprint, with a floor-plan sheet and a calculator.", es: "Ilustración: una casa dibujada como plano naranja, con una hoja de plano y una calculadora." },
  ds: { img: "dropshipping", en: "Illustration: an open shipping box beside stacked coins and receipt strips.", es: "Ilustración: una caja de envío abierta junto a pilas de monedas y tiras de recibos." },
  fin: { img: "financing", en: "Illustration: a house and a stack of coins balanced on a seesaw.", es: "Ilustración: una casa y una pila de monedas en equilibrio sobre un balancín." },
  packs: { img: "packs", en: "Illustration: open boxes arranged from small to large, like nested tiers.", es: "Ilustración: cajas abiertas ordenadas de menor a mayor, como niveles anidados." },
  flags: { img: "redflags", en: "Illustration: a megaphone with a small warning flag.", es: "Ilustración: un megáfono con una pequeña bandera de advertencia." }
};
var HERO_FOR = { hub: "hub", deal: "re", brrrr: "re", wholesaling: "re", section8: "re", sourcing: "re", llc: "re", taxdeeds: "re", dscalc: "ds", fincalc: "fin", packs: "packs", dsflags: "flags", finflags: "flags" };
function heroArt(key, L) {
  var id = HERO_FOR[key]; if (!id) return "";
  var H = HEROES[id], alt = (L && L.code === "es") ? H.es : H.en;
  return '<figure class="hero-art"><img src="/assets/img/heroes/' + H.img + '.webp" srcset="/assets/img/heroes/' + H.img + '-800.webp 800w, /assets/img/heroes/' + H.img + '.webp 1280w" sizes="(min-width: 900px) 860px, calc(100vw - 32px)" width="1280" height="720" alt="' + esc(alt) + '" decoding="async" fetchpriority="high"></figure>';
}

/* ---------- pages ---------- */
function learn(id, title, body) {
  return '<details class="learn" id="' + id + '"><summary><span>' + title + '</span></summary><div class="learn-body">' + body + "</div></details>";
}
function toolPage(key, L, EN, ctx, langs, state) {
  var P = L.pages[key], PE = EN.pages[key], u = L.ui, c = { n: 0, used: {} };
  var h = "";
  h += pagebar(L, key, langs, P.crumb);
  h += '<header class="res-hero"><p class="eyebrow">' + PAGES[key].tags.map(function (t) { return esc(u[t]); }).join(" · ") + "</p><h1>" + esc(P.h1) + '</h1><p class="lead">' + terms(P.lead || P.intro, L, c, EN) + "</p></header>";
  h += heroArt(key, L);
  h += keyPoints(P, L);
  if (P.notice) h += callout(terms(P.notice, L, c, EN));
  h += '<section class="sec calc-sec" id="calc" aria-labelledby="calc-h"><h2 id="calc-h" class="sr-only">' + esc(u.calcTitle) + '</h2>' +
    '<div class="tool-actions"><div class="ex-chips" role="group" aria-label="' + esc(u.examplesTitle) + '">' + P.examples.map(function (e, i) {
      return '<button type="button" class="chip" data-example="' + i + '" aria-pressed="' + (state.example === i) + '">' + esc(fill(u.exampleChip, { name: e.name })) + "</button>";
    }).join("") + '</div><button type="button" class="btn btn-outline btn-sm" id="try-mine">' + esc(u.tryMine) + '</button></div>' +
    '<p class="sr-only" id="calc-status" role="status" aria-live="polite"></p>' +
    '<div class="calc">' +
    (key === "section8" ? s8form(L, state.v, ctx) : form(key, L, state.v)) +
    '<div class="glass results" id="results" aria-labelledby="res-h"><h3 class="r-title" id="res-h">' + esc(u.resultsTitle) + '</h3><div id="results-body">' + results(key, L, state.v, state.s8) + "</div>" + upLine(key, L) + upDisc(L) + "</div></div></section>";
  h += disclaimerBox(L);
  h += '<div class="learn-list">';
  h += learn("how", esc(u.howToTitle), stepCards(P.howto, L, c, EN));
  h += learn("examples", esc(u.examplesTitle), '<div class="ex-grid">' + P.examples.map(function (e, i) {
    return '<article class="glass ex"><h3>' + esc(e.title) + "</h3><p>" + terms(e.story, L, c, EN) + '</p><button type="button" class="btn btn-outline btn-sm" data-example="' + i + '" aria-pressed="' + (state.example === i) + '">' + esc(fill(u.loadExample, { name: e.name })) + "</button></article>";
  }).join("") + '</div><p class="muted small">' + esc(u.examplesNote) + "</p>");
  h += learn("guide", esc(u.guideTitle), (P.lead ? '<p class="guide-intro">' + terms(P.intro, L, c, EN) + "</p>" : "") + '<div class="guide">' + P.guide.filter(function (s) { return s.tier === "free" || (ctx.tiers && ctx.tiers[s.tier]); }).map(function (s) {
    return '<div class="g-sec"><h3>' + esc(s.h) + "</h3><p>" + terms(s.b, L, c, EN) + "</p></div>";
  }).join("") + '</div><h3 class="faq-h" id="faq-h">' + esc(u.faqTitle) + '</h3><div class="faq">' + P.faq.map(function (f) { return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; }).join("") + "</div>");
  h += learn("state", esc(u.areaTitle), stateBox(key, L, ctx, state.ctxState));
  h += learn("glossary", esc(u.glossaryTitle), glossaryList(L, c, EN, P.terms || PE.terms));
  h += "</div>";
  h += viz(key, L) + dropViz(key, L) + finViz(key, L) + tpViz(key, L) + trViz(key, L);
  h += interactive(key, L) + (key !== "dscalc" ? dropTool(key, L) : "") + finInteractive(key, L) + (["sbcalc", "ivcalc", "ivfees"].indexOf(key) < 0 ? tpTool(key, L) : "");
  if (key === "deal") h += stateChart(L);
  h += sourcesBox(key, L);
  h += packCard(key, L);
  return h;
}

function hubCard(L, key, img) {
  var cd = L.hub.cards[key], u = L.ui;
  return '<li><a class="glass hub-card" href="' + PAGES[key].path + '">' +
    (img ? '<img class="hub-img" src="/images/res-icon-' + key + '.webp" width="192" height="192" alt="" loading="lazy" decoding="async">' : '<span class="hub-img hub-ico" aria-hidden="true">' + icon({ sourcing: "search", llc: "shield", taxdeeds: "gavel", dscalc: "calc", dsbasics: "doc", dsproducts: "search", dsmargins: "calc", dsflags: "shield", fincalc: "calc", finbasics: "doc", fintypes: "doc", finopm: "search", finflags: "shield", sbcalc: "calc", sbbasics: "doc", sbtaxes: "doc", sbvalidate: "search", sbflags: "shield", ivcalc: "calc", ivbasics: "doc", ivtrade: "doc", ivfees: "calc", ivflags: "shield", trwhat: "doc", trcalc: "calc", trstudies: "search", trmargin: "shield" }[key] || "doc") + "</span>") +
    '<div class="hub-txt"><h3>' + esc(cd.t) + '&nbsp;<span class="hub-go" aria-hidden="true">→</span></h3>' + (cd.d ? '<p class="hub-d">' + esc(cd.d) + '</p>' : "") +
    '<span class="hub-tag">' + esc(PAGES[key].kind === "tool" ? (L.ui2.hubCalc || "") : (key === "dscalc" || key === "fincalc" || key === "sbcalc" || key === "ivcalc") ? (L.ui2.hubCalc || "") : (L.ui2.hubGuide || "")) + "</span></div></a></li>";
}
function soonCard(L, key) {
  var cd = L.hub.cards[key];
  return '<li><div class="glass hub-card is-soon"><div><h4>' + esc(cd.t) + '</h4><span class="soon-tag" aria-hidden="true">' + esc(L.ui.soonTag) + '</span><span class="sr-only"> · ' + esc(L.ui.comingSoon) + "</span></div></div></li>";
}
var NICHES = [
  { id: "realestate", live: ["deal", "brrrr", "wholesaling", "section8", "sourcing", "llc", "taxdeeds"], fin: ["fincalc", "finbasics", "fintypes", "finopm", "finflags"], soon: [], chart: true },
  { id: "dropshipping", live: ["dscalc", "dsbasics", "dsproducts", "dsmargins", "dsflags"], soon: [] },
  { id: "sidebusiness", live: ["sbcalc", "sbbasics", "sbtaxes", "sbvalidate", "sbflags"], soon: [] },
  { id: "basics", live: ["ivcalc", "ivbasics", "ivtrade", "ivfees", "ivflags"], tr: ["trwhat", "trcalc", "trstudies", "trmargin"], soon: [] }
];
var REQUEST_TOPICS = ["realestate", "financing", "dropshipping", "other"];
function requestForm(L) {
  var Q = L.hub.request;
  if (!Q) return "";
  return '<section class="glass guru-req" id="guru-request" aria-labelledby="guru-req-h">' +
    '<h2 id="guru-req-h">' + esc(Q.h) + '</h2><p class="guru-sub">' + esc(Q.sub) + "</p>" +
    '<form class="guru-form" data-request method="POST" action="https://formsubmit.co/hello@courselesslabs.com" novalidate>' +
    '<input type="hidden" name="_subject" value="Courseless resource request"><input type="hidden" name="_captcha" value="false"><input type="hidden" name="_template" value="table">' +
    '<div class="field"><label for="gr-claim">' + esc(Q.claim) + '</label><textarea id="gr-claim" name="suggestion" rows="4" maxlength="2000" required aria-describedby="gr-claim-err"></textarea>' +
      '<p class="guru-err" id="gr-claim-err" hidden>' + esc(Q.errClaim) + "</p></div>" +
    '<div class="guru-row">' +
    '<div class="field"><label for="gr-topic">' + esc(Q.topic) + '</label><select id="gr-topic" name="topic"><option value="">' + esc(Q.topicAny) + "</option>" +
      REQUEST_TOPICS.map(function (t) { return '<option value="' + esc(Q.topics[t]) + '">' + esc(Q.topics[t]) + "</option>"; }).join("") + "</select></div>" +
    '<div class="field"><label for="gr-email">' + esc(Q.email) + ' <span class="guru-opt">' + esc(Q.emailOpt) + '</span></label><input id="gr-email" name="email" type="email" inputmode="email" autocomplete="email" maxlength="200" aria-describedby="gr-email-err">' +
      '<p class="guru-err" id="gr-email-err" hidden>' + esc(Q.errEmail) + "</p></div>" +
    "</div>" +
    '<div class="guru-hp" aria-hidden="true"><label for="gr-hp">Leave this empty</label><input id="gr-hp" name="_honey" type="text" tabindex="-1" autocomplete="off"></div>' +
    '<div class="guru-actions"><button type="submit" class="btn btn-accent">' + esc(Q.send) + '</button>' +
      '<p class="guru-msg" id="gr-msg" role="status" aria-live="polite"></p></div>' +
    '<noscript><p class="guru-err">' + esc(Q.noscript) + "</p></noscript>" +
    "</form></section>";
}

function hubPage(L, EN, ctx, langs) {
  var H = L.hub, u = L.ui;
  var h = pagebar(L, "hub", langs, null);
  h += '<header class="res-hero"><p class="eyebrow">' + esc(u.eyebrowHub) + "</p><h1>" + esc(H.h1) + '</h1><p class="lead">' + esc(H.intro) + "</p></header>";
  h += heroArt("hub", L);
  h += '<div class="chips" role="group" aria-label="' + esc(H.filterLabel) + '"><button type="button" class="chip" data-niche="all" aria-pressed="true">' + esc(H.all) + "</button>" +
    NICHES.map(function (n) { return '<button type="button" class="chip" data-niche="' + n.id + '" aria-pressed="false">' + esc(H.niches[n.id]) + "</button>"; }).join("") + "</div>";
  NICHES.forEach(function (n) {
    h += '<section class="sec niche" data-niche-sec="' + n.id + '" aria-labelledby="g-' + n.id + '"><h2 id="g-' + n.id + '">' + esc(H.niches[n.id]) + "</h2>";
    if (n.chart) h += '<div class="glass rates" data-rates data-chart-lang="' + esc(L.code) + '"></div>';
    if (n.live.length) h += '<ul class="hub-grid is-live">' + n.live.map(function (k) { return hubCard(L, k, ["deal", "brrrr", "wholesaling", "section8"].indexOf(k) >= 0); }).join("") + "</ul>";
    if (n.fin) h += '<h3 class="soon-h sub-h" id="g-financing">' + esc(H.niches.financing) + '</h3><ul class="hub-grid is-live">' + n.fin.map(function (k) { return hubCard(L, k, false); }).join("") + "</ul>";
    if (n.tr) h += '<h3 class="soon-h sub-h" id="g-trading">Trading</h3><ul class="hub-grid is-live">' + n.tr.map(function (k) { return hubCard(L, k, false); }).join("") + "</ul>";
    if (n.soon.length) h += '<h3 class="soon-h">' + esc(u.comingSoon) + "</h3>" + '<ul class="hub-grid is-soon">' + n.soon.map(function (k) { return soonCard(L, k); }).join("") + "</ul>";
    h += "</section>";
  });
  h += requestForm(L);
  h += disclaimerBox(L);
  return h;
}

function legalPage(key, L, EN, langs) {
  var P = L.pages[key], u = L.ui;
  var h = pagebar(L, key, langs, null);
  h += '<header class="res-hero"><h1>' + esc(P.h1) + "</h1></header>";
  h += '<aside class="notice" role="note"><p><strong>' + esc(u.templateNote) + "</strong></p></aside>";
  h += '<div class="legal">' + P.sections.map(function (s) { return "<h2>" + esc(s.h) + "</h2><p>" + s.b + "</p>"; }).join("") + '<p class="muted small">' + esc(L.pages.legalUpdated) + "</p></div>";
  h += disclaimerBox(L);
  return h;
}

/* ---------- resources-v3: readability components ---------- */
var RICON = {
  check: '<svg class="ri" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  caution: '<svg class="ri" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/></svg>',
  info: '<svg class="ri" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  list: '<svg class="ri" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01"/></svg>'
};
function keyPoints(P, L) {
  if (!P.keyPoints || !P.keyPoints.length) return "";
  return '<aside class="glass keypoints" aria-labelledby="kp-h"><p class="kp-h" id="kp-h">' + RICON.list + esc(L.ui2.keyPoints) + '</p><ul>' +
    P.keyPoints.map(function (k) { return "<li><span>" + esc(k) + "</span></li>"; }).join("") + "</ul></aside>";
}
function callout(html) {
  return '<aside class="callout" role="note"><span class="callout-ico">' + RICON.info + "</span><p>" + html + "</p></aside>";
}
function stepCards(items, L, c, EN) {
  return '<ol class="step-cards">' + items.map(function (s) { return "<li>" + terms(s, L, c, EN) + "</li>"; }).join("") + "</ol>";
}
/* Split a section body into intro + pros + cons when it has Pros/Cons (EN) or Pros/Contras (ES). */
function prosecons(b, L, c, EN) {
  var m = b.match(/^([\s\S]*?)<strong>(?:Pros):<\/strong>\s*([\s\S]*?)\s*<strong>(?:Cons|Contras):<\/strong>\s*([\s\S]*)$/);
  if (!m) return '<p>' + terms(b, L, c, EN) + "</p>";
  var es = L.code === "es";
  return (m[1].trim() ? '<p>' + terms(m[1].trim(), L, c, EN) + "</p>" : "") +
    '<div class="pc"><div class="pc-card pc-pro"><p class="pc-h">' + RICON.check + (es ? "Pros" : "Pros") + "</p><p>" + terms(m[2].trim(), L, c, EN) + "</p></div>" +
    '<div class="pc-card pc-con"><p class="pc-h">' + RICON.caution + (es ? "Contras" : "Cons") + "</p><p>" + terms(m[3].trim(), L, c, EN) + "</p></div></div>";
}


/* ---------- mobile/interactive pass: visuals, interactives, sources ---------- */
var IX = {
 en: {
  tdT: "Worth bidding? Quick check", tdIntro: "Answer for one property. General information, not advice.",
  tdQ: ["Did a title search or title company check for other liens?", "Is the property vacant, or is occupancy clear?", "Do you know the redemption rules and deadlines?", "Have you estimated repairs from what you can see?"],
  tdYes: "Yes", tdNo: "No / not sure", tdGo: "Check", tdReset: "Reset",
  tdOk: "No red flags in your answers. Still confirm title, redemption and costs with a title company or attorney before bidding.",
  tdWarn: "Pause on: {list}. Research these, or price them in, before bidding.",
  llcT: "Do I need an LLC? Quick helper", llcIntro: "General information, not legal or tax advice.",
  llcQ: ["Do you own, or plan to own, a rental property?", "Do you want the rental’s finances kept separate from your own?", "Do you have landlord liability insurance?", "Does the property have a mortgage?", "Are you comfortable with state fees and annual filings?"],
  llcEnd: "Talk to a CPA or attorney before forming an LLC or moving a property into one.",
  llcA: "Many rental owners consider an LLC to keep the rental separate from their own finances. It isn’t a substitute for insurance.",
  llcB: "If you don’t own a rental, an LLC may not be relevant yet.",
  llcIns: "Insurance usually comes first, so ask an insurance agent about coverage.",
  llcMort: "A mortgage can have a due-on-sale clause, so ask your lender in writing.",
  llcCost: "Fees and filings are part of keeping an LLC, so weigh the cost.",
  pickT: "Channel picker", pickIntro: "Pick what fits you. We suggest 2 channels to start.",
  budget: "Budget", time: "Time", skill: "Experience", low: "Low", high: "Higher", some: "Some", beg: "New", exp: "Experienced", pickGo: "Show my channels",
  ch: ["Driving for dollars", "MLS and agents", "Wholesalers", "Direct mail", "Probate", "Expired listings"],
  chkT: "Due-diligence checklist", chkDone: "{n} of {t} done",
  chk: {
   brrrr: ["Checked the purchase price against recent sales", "Got a written rehab estimate", "Checked rents for similar rentals nearby", "Asked a lender about refinance LTV and seasoning", "Tested a lower ARV or rent", "Budgeted reserves for vacancy and repairs"],
   wholesaling: ["Confirmed the contract allows assignment", "Told the seller you may assign", "Ran the numbers from ARV and repairs", "Checked your state’s wholesaling rules", "Lined up possible end buyers", "Only put down earnest money you can afford to lose"],
   section8: ["Looked up the FMR or payment standard for the area", "Checked local inspection requirements", "Compared rent with similar units nearby", "Checked local source-of-income rules", "Planned tenant screening", "Estimated repairs needed to pass inspection"]
  },
  srcT: "Sources"
 },
 es: {
  tdT: "¿Vale la pena ofertar? Revisión rápida", tdIntro: "Responde para una propiedad. Información general, no asesoría.",
  tdQ: ["¿Una búsqueda o compañía de títulos revisó otros gravámenes?", "¿La propiedad está vacía o sabes quién la ocupa?", "¿Conoces las reglas y plazos de rescate?", "¿Calculaste reparaciones con lo que puedes ver?"],
  tdYes: "Sí", tdNo: "No / no sé", tdGo: "Revisar", tdReset: "Reiniciar",
  tdOk: "No hay alertas en tus respuestas. Aun así, confirma título, rescate y costos con una compañía de títulos o un abogado antes de ofertar.",
  tdWarn: "Detente en: {list}. Investiga estos puntos, o inclúyelos en el precio, antes de ofertar.",
  llcT: "¿Necesito una LLC? Ayuda rápida", llcIntro: "Información general, no asesoría legal ni fiscal.",
  llcQ: ["¿Tienes, o piensas tener, una propiedad en renta?", "¿Quieres mantener las finanzas de la renta separadas de las tuyas?", "¿Tienes seguro de responsabilidad para arrendadores?", "¿La propiedad tiene hipoteca?", "¿Te parecen bien las tarifas estatales y los informes anuales?"],
  llcEnd: "Habla con un CPA o un abogado antes de formar una LLC o pasar una propiedad a una.",
  llcA: "Muchos dueños de rentas que buscan separación consideran una LLC. No sustituye al seguro.",
  llcB: "Si no tienes una renta, quizá una LLC todavía no sea relevante.",
  llcIns: "El seguro suele ir primero, así que pregunta a un agente de seguros por la cobertura.",
  llcMort: "Una hipoteca puede tener una cláusula de vencimiento anticipado; pregunta a tu prestamista por escrito.",
  llcCost: "Las tarifas e informes son parte de mantener una LLC; considera el costo.",
  pickT: "Selector de canales", pickIntro: "Elige lo que te queda. Te sugerimos 2 canales para empezar.",
  budget: "Presupuesto", time: "Tiempo", skill: "Experiencia", low: "Bajo", high: "Mayor", some: "Algo", beg: "Nuevo", exp: "Con experiencia", pickGo: "Ver mis canales",
  ch: ["Recorrer barrios en auto", "MLS y agentes", "Mayoristas (wholesalers)", "Correo directo", "Sucesiones (probate)", "Listados vencidos"],
  chkT: "Lista de debida diligencia", chkDone: "{n} de {t} listos",
  chk: {
   brrrr: ["Comparé el precio de compra con ventas recientes", "Tengo un presupuesto de remodelación por escrito", "Revisé rentas de propiedades parecidas", "Pregunté a un prestamista por el LTV y el seasoning", "Probé un ARV o una renta menor", "Reservé dinero para vacancia y reparaciones"],
   wholesaling: ["Confirmé que el contrato permite la cesión", "Le dije al vendedor que podría cederlo", "Hice las cuentas desde el ARV y las reparaciones", "Revisé las reglas de wholesaling de mi estado", "Busqué posibles compradores finales", "Solo puse un depósito que puedo perder"],
   section8: ["Busqué la FMR o el estándar de pago de la zona", "Revisé los requisitos locales de inspección", "Comparé la renta con viviendas parecidas", "Revisé las reglas locales sobre fuente de ingresos", "Planeé cómo evaluar inquilinos", "Calculé las reparaciones para pasar la inspección"]
  },
  srcT: "Fuentes"
 }
};
function ixLang(L) { return IX[L.code === "es" ? "es" : "en"]; }
function yn(name, q, x, i) {
  return '<fieldset class="ix-q"><legend>' + esc(q) + '</legend><div class="ix-opts">' +
    '<label><input type="radio" name="' + name + i + '" value="y"><span>' + esc(x.tdYes) + "</span></label>" +
    '<label><input type="radio" name="' + name + i + '" value="n"><span>' + esc(x.tdNo) + "</span></label></div></fieldset>";
}
function interactive(key, L) {
  var x = ixLang(L), h = "";
  if (key === "taxdeeds") {
    h = '<p class="ix-t">' + esc(x.tdT) + '</p><p class="muted small">' + esc(x.tdIntro) + '</p><form data-ix-form="taxdeeds" novalidate>' +
      x.tdQ.map(function (q, i) { return yn("td", q, x, i); }).join("") +
      '<div class="ix-act"><button type="submit" class="btn btn-accent btn-sm">' + esc(x.tdGo) + '</button><button type="button" class="btn btn-outline btn-sm" data-ix-reset>' + esc(x.tdReset) + "</button></div>" +
      '<p class="ix-out" data-ix-out role="status" aria-live="polite"></p></form>';
  } else if (key === "llc") {
    h = '<p class="ix-t">' + esc(x.llcT) + '</p><p class="muted small">' + esc(x.llcIntro) + '</p><form data-ix-form="llc" novalidate>' +
      x.llcQ.map(function (q, i) { return yn("llc", q, x, i); }).join("") +
      '<div class="ix-act"><button type="submit" class="btn btn-accent btn-sm">' + esc(x.tdGo) + '</button><button type="button" class="btn btn-outline btn-sm" data-ix-reset>' + esc(x.tdReset) + "</button></div>" +
      '<div class="ix-out" data-ix-out role="status" aria-live="polite"></div></form>';
  } else if (key === "sourcing") {
    var grp = function (name, label, opts) {
      return '<fieldset class="ix-q"><legend>' + esc(label) + '</legend><div class="ix-opts">' + opts.map(function (o, i) {
        return '<label><input type="radio" name="' + name + '" value="' + o[0] + '"' + (i === 0 ? " checked" : "") + "><span>" + esc(o[1]) + "</span></label>"; }).join("") + "</div></fieldset>";
    };
    h = '<p class="ix-t">' + esc(x.pickT) + '</p><p class="muted small">' + esc(x.pickIntro) + '</p><form data-ix-form="sourcing" novalidate>' +
      grp("budget", x.budget, [["low", x.low], ["high", x.high]]) + grp("time", x.time, [["low", x.low], ["high", x.some]]) + grp("skill", x.skill, [["beg", x.beg], ["exp", x.exp]]) +
      '<div class="ix-act"><button type="submit" class="btn btn-accent btn-sm">' + esc(x.pickGo) + "</button></div>" +
      '<ul class="ix-picks" data-ix-out role="status" aria-live="polite"></ul></form>';
  } else if (x.chk[key]) {
    h = '<p class="ix-t">' + esc(x.chkT) + '</p><div class="ix-bar" aria-hidden="true"><span data-ix-bar></span></div><p class="muted small" data-ix-count role="status"></p>' +
      '<ul class="ix-check" data-ix-check="' + key + '">' + x.chk[key].map(function (c, i) {
        return '<li><label><input type="checkbox" data-ix-i="' + i + '"><span>' + esc(c) + "</span></label></li>"; }).join("") + "</ul>";
  }
  return h ? '<section class="glass ix" data-ix="' + key + '" id="interactive">' + h + "</section>" : "";
}
var TD_STEPS = {"en": ["Get the county list and read its sale rules.", "Check the state’s redemption rules.", "Search the title for other liens.", "Check assessor and GIS maps; view it from the street.", "Estimate repairs and costs.", "Set a maximum bid and stick to it."], "es": ["Consigue la lista del condado y lee sus reglas.", "Revisa las reglas de rescate del estado.", "Busca otros gravámenes en el título.", "Revisa los mapas del tasador y del SIG; mírala desde la calle.", "Calcula reparaciones y costos.", "Fija una oferta máxima y respétala."]};
var SRC = {
  sourcing: [["FTC: scam calls and texts", "FTC: llamadas y mensajes fraudulentos", "https://consumer.ftc.gov/articles/how-block-unwanted-calls"], ["USA.gov: buying a home", "USA.gov: comprar una casa", "https://www.usa.gov/buyer-home"]],
  llc: [["IRS: LLC filing information", "IRS: información sobre LLC", "https://www.irs.gov/businesses/small-businesses-self-employed/limited-liability-company-llc"], ["SBA: choose a business structure", "SBA: elegir una estructura de negocio", "https://www.sba.gov/business-guide/launch-your-business/choose-business-structure"], ["CFPB: due-on-sale (Regulation Z)", "CFPB: vencimiento anticipado (Regulación Z)", "https://www.consumerfinance.gov/rules-policy/regulations/1026/34/"]],
  taxdeeds: []
};

/* inline SVG explainers */
function viz(key, L) {
  var es = L.code === "es", t, body = "";
  var box = function (x, y, w, label, sub) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="52" rx="12" fill="#161616" stroke="#FF5A1F" stroke-width="1.5"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + (sub ? 23 : 31)) + '" text-anchor="middle" fill="#F5F3EE" font-size="14" font-weight="700">' + esc(label) + "</text>" +
      (sub ? '<text x="' + (x + w / 2) + '" y="' + (y + 40) + '" text-anchor="middle" fill="#BDBAB3" font-size="11">' + esc(sub) + "</text>" : "");
  };
  var arrow = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#FF5A1F"/></marker></defs>';
  if (key === "taxdeeds") {
    t = es ? "De impuestos sin pagar a escritura" : "From unpaid taxes to deed";
    var labs = es ? [["Impuestos sin pagar", ""], ["Subasta", "gravamen o escritura"], ["Rescate", "varía por estado"], ["Escritura", "revisa el título"]] : [["Unpaid taxes", ""], ["Auction", "lien or deed"], ["Redemption", "varies by state"], ["Deed", "check title"]];
    body = arrow + labs.map(function (l, i) { return box(8 + i * 172, 14, 140, l[0], l[1]); }).join("") +
      [0, 1, 2].map(function (i) { var x = 148 + i * 172; return '<line x1="' + x + '" y1="40" x2="' + (x + 28) + '" y2="40" stroke="#FF5A1F" stroke-width="2" marker-end="url(#ah)"/>'; }).join("");
    var tl = fig(t, '<svg viewBox="0 0 684 80" role="img" aria-label="' + esc(t) + '">' + body + "</svg>");
    var lh = es ? ["", "Venta de gravamen", "Venta de escritura"] : ["", "Lien sale", "Deed sale"];
    var lr = es ? [["Qué compras", "La deuda de impuestos", "La propiedad"], ["Si el dueño paga", "Recuperas tu dinero más interés", "No aplica igual; revisa el rescate"], ["Riesgo principal", "Esperar el pago o el proceso", "Título, ocupación y estado"]] : [["What you buy", "The tax debt", "The property"], ["If the owner pays", "You get your money back plus interest", "Not the same; check redemption"], ["Main risk", "Waiting for payment or the process", "Title, occupancy and condition"]];
    return tl + fig(es ? "Gravamen vs. escritura" : "Lien vs. deed", '<div class="cmp"><table><thead><tr>' + lh.map(function (x) { return '<th scope="col">' + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" + lr.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>"; }).join("") + "</tbody></table></div>");
  }
  if (key === "llc") {
    t = es ? "¿Ayuda una LLC?" : "Does an LLC help?";
    var rows = es ? [["Separa finanzas y registros", "No cubre tu propia negligencia"], ["Puede limitar responsabilidad", "Garantía personal del prestamista"], ["Facilita tener socios", "Suma tarifas e informes"]] : [["Separates finances and records", "No cover for your own negligence"], ["May limit liability", "Lender personal guarantee"], ["Can make partners easier", "Adds fees and filings"]];
    var hd = es ? ["Puede ayudar", "No ayuda mucho"] : ["Can help", "Doesn’t help much"];
    return fig(t, '<div class="cmp"><table><thead><tr><th scope="col" class="cmp-y">✓ ' + esc(hd[0]) + '</th><th scope="col" class="cmp-n">△ ' + esc(hd[1]) + "</th></tr></thead><tbody>" +
      rows.map(function (r) { return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</tbody></table></div>");
  }
  if (key === "brrrr") {
    t = es ? "El ciclo BRRRR" : "The BRRRR loop";
    var b = es ? ["Comprar", "Remodelar", "Rentar", "Refinanciar", "Repetir"] : ["Buy", "Rehab", "Rent", "Refinance", "Repeat"];
    var cx = 170, cy = 120, R = 82;
    body = arrow + '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="rgba(255,90,31,.35)" stroke-width="2" stroke-dasharray="6 6"/>' +
      b.map(function (l, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
        return '<circle cx="' + x + '" cy="' + y + '" r="30" fill="#161616" stroke="#FF5A1F" stroke-width="1.5"/><text x="' + x + '" y="' + (y - 2) + '" text-anchor="middle" fill="#FF5A1F" font-size="11" font-weight="800">' + (i + 1) + '</text><text x="' + x + '" y="' + (y + 12) + '" text-anchor="middle" fill="#F5F3EE" font-size="11" font-weight="700">' + esc(l) + "</text>"; }).join("");
    return fig(t, '<svg viewBox="0 0 340 240" role="img" aria-label="' + esc(t) + '" style="max-width:340px">' + body + "</svg>");
  }
  if (key === "wholesaling") {
    t = es ? "Cómo fluye un trato de wholesaling" : "How a wholesale deal flows";
    var w = es ? [["Vendedor", "firma contrato"], ["Tú", "cedes el contrato"], ["Comprador final", "paga y cierra"]] : [["Seller", "signs contract"], ["You", "assign contract"], ["End buyer", "pays and closes"]];
    body = arrow + w.map(function (l, i) { return box(8 + i * 230, 14, 180, l[0], l[1]); }).join("") +
      [0, 1].map(function (i) { var x = 188 + i * 230; return '<line x1="' + x + '" y1="40" x2="' + (x + 44) + '" y2="40" stroke="#FF5A1F" stroke-width="2" marker-end="url(#ah)"/>'; }).join("");
    return fig(t, '<svg viewBox="0 0 684 80" role="img" aria-label="' + esc(t) + '">' + body + "</svg>");
  }
  if (key === "section8") {
    t = es ? "¿Quién paga la renta?" : "Who pays the rent?";
    var s1 = es ? "Inquilino: ~30% de su ingreso ajustado" : "Tenant: ~30% of adjusted income";
    var s2 = es ? "Autoridad de vivienda: el resto, hasta su estándar" : "Housing authority: the rest, up to its standard";
    body = '<rect x="8" y="14" width="200" height="40" rx="10" fill="#FF5A1F"/><rect x="208" y="14" width="468" height="40" rx="10" fill="#2a2a2a" stroke="#FF5A1F"/>' +
      '<text x="18" y="76" fill="#FF5A1F" font-size="13" font-weight="700">' + esc(s1) + '</text><text x="676" y="76" text-anchor="end" fill="#F5F3EE" font-size="13" font-weight="700">' + esc(s2) + "</text>";
    return fig(t, '<svg viewBox="0 0 684 90" role="img" aria-label="' + esc(t + ". " + s1 + ". " + s2) + '">' + body + "</svg>");
  }
  return "";
}
function fig(t, inner) { return '<figure class="viz" data-viz><figcaption>' + esc(t) + "</figcaption>" + inner + "</figure>"; }

/* sources accordion + data chart */
var SRCL = {
  ivmarginacct: ["SEC Investor.gov: Margin account","SEC Investor.gov: Cuenta de margen","https://www.investor.gov/introduction-investing/investing-basics/glossary/margin-account"],
  ivoptions: ["SEC Investor.gov: Options","SEC Investor.gov: Opciones","https://www.investor.gov/introduction-investing/investing-basics/glossary/options"],
  ivshort: ["SEC Investor.gov: Short selling","SEC Investor.gov: Venta en corto","https://www.investor.gov/introduction-investing/investing-basics/glossary/short-selling"],
  brazil: ["Chague, De-Losso and Giovannetti (2019): Day Trading for a Living? (SSRN)","Chague, De-Losso y Giovannetti (2019): Day Trading for a Living? (SSRN)","https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3423101"],
  taiwan: ["Barber, Lee, Liu and Odean (2014): The Cross-Section of Speculator Skill, Journal of Financial Markets","Barber, Lee, Liu y Odean (2014): The Cross-Section of Speculator Skill, Journal of Financial Markets","https://doi.org/10.1016/j.finmar.2013.05.006"],
  finra2610: ["FINRA Regulatory Notice 26-10: new intraday margin requirements","Aviso regulatorio 26-10 de FINRA: nuevos requisitos de margen intradía","https://www.finra.org/rules-guidance/notices/26-10"],
  ivpdt: ["SEC Investor.gov: Pattern day trader (rule change notice)","SEC Investor.gov: Pattern day trader (aviso de cambio de regla)","https://www.investor.gov/introduction-investing/investing-basics/glossary/pattern-day-trader"],
  finraintraday: ["FINRA: Understanding the new intraday margin requirements","FINRA: Entender los nuevos requisitos de margen intradía","https://www.finra.org/investors/insights/intraday-margin-requirements"],
  irsse: ["IRS: Self-employment tax (Social Security and Medicare taxes)","IRS: Impuesto sobre el trabajo por cuenta propia","https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes"],
  irsest: ["IRS: Estimated taxes","IRS: Impuestos estimados","https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes"],
  irsrec: ["IRS: Recordkeeping","IRS: Mantenimiento de registros","https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping"],
  irsgig: ["IRS: Gig economy tax center","IRS: Centro tributario de la economía de plataformas","https://www.irs.gov/businesses/gig-economy-tax-center"],
  irsmile: ["IRS: Standard mileage rates","IRS: Tarifas estándar de millaje","https://www.irs.gov/tax-professionals/standard-mileage-rates"],
  irs1099k: ["IRS: Understanding your Form 1099-K","IRS: Entender tu Formulario 1099-K","https://www.irs.gov/businesses/understanding-your-form-1099-k"],
  irshobby: ["IRS: Hobby or business for tax purposes","IRS: Pasatiempo o negocio para fines fiscales","https://www.irs.gov/newsroom/heres-how-to-tell-the-difference-between-a-hobby-and-a-business-for-tax-purposes"],
  sbamkt: ["SBA: Market research and competitive analysis","SBA: Investigación de mercado y competencia","https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis"],
  sbacost: ["SBA: Calculate your startup costs","SBA: Calcula tus costos iniciales","https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs"],
  ftcmlm: ["FTC: Multi-level marketing businesses and pyramid schemes","FTC: Negocios de mercadeo multinivel y esquemas piramidales","https://consumer.ftc.gov/articles/multi-level-marketing-businesses-and-pyramid-schemes"],
  ftcbor: ["FTC: Business Opportunity Rule","FTC: Regla sobre oportunidades de negocio","https://www.ftc.gov/legal-library/browse/rules/business-opportunity-rule"],
  ivcomp: ["SEC Investor.gov: Compound interest calculator","SEC Investor.gov: Calculadora de interés compuesto","https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator"],
  ivcompglos: ["SEC Investor.gov: Compound interest","SEC Investor.gov: Interés compuesto","https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest"],
  iver: ["SEC Investor.gov: Expense ratio","SEC Investor.gov: Índice de gastos","https://www.investor.gov/introduction-investing/investing-basics/glossary/expense-ratio"],
  ivstocks: ["SEC Investor.gov: Stocks","SEC Investor.gov: Acciones","https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks"],
  ivbonds: ["SEC Investor.gov: Bonds","SEC Investor.gov: Bonos","https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds"],
  ivdiv: ["SEC Investor.gov: Diversification","SEC Investor.gov: Diversificación","https://www.investor.gov/introduction-investing/investing-basics/glossary/diversification"],
  ivalloc: ["SEC Investor.gov: Asset allocation","SEC Investor.gov: Asignación de activos","https://www.investor.gov/introduction-investing/getting-started/asset-allocation"],
  finrastocks: ["FINRA: Stocks","FINRA: Acciones","https://www.finra.org/investors/investing/investment-products/stocks"],
  finrabonds: ["FINRA: Bonds","FINRA: Bonos","https://www.finra.org/investors/investing/investment-products/bonds"],
  finrafunds: ["FINRA: Mutual funds","FINRA: Fondos mutuos","https://www.finra.org/investors/investing/investment-products/mutual-funds"],
  finrarisk: ["FINRA: Risk","FINRA: Riesgo","https://www.finra.org/investors/investing/investing-basics/risk"],
  finradiv: ["FINRA: Asset allocation and diversification","FINRA: Asignación de activos y diversificación","https://www.finra.org/investors/investing/investing-basics/asset-allocation-diversification"],
  secday: ["SEC: Day trading: your dollars at risk","SEC: Day trading: tu dinero en riesgo","https://www.sec.gov/about/reports-publications/investorpubsdaytipshtm"],
  finraday: ["FINRA: Frequent intraday trading: understanding the basics","FINRA: Trading intradía frecuente: lo básico","https://www.finra.org/investors/insights/frequent-intraday-trading"],
  irs409: ["IRS: Topic 409, Capital gains and losses","IRS: Tema 409, Ganancias y pérdidas de capital","https://www.irs.gov/taxtopics/tc409"],
  ivdaytr: ["SEC Investor.gov: Day trading","SEC Investor.gov: Day trading","https://www.investor.gov/introduction-investing/investing-basics/glossary/day-trading"],
  ivavoid: ["SEC Investor.gov: How to avoid fraud","SEC Investor.gov: Cómo evitar el fraude","https://www.investor.gov/protect-your-investments/fraud/how-avoid-fraud"],
  ivpump: ["SEC Investor.gov: Pump and dump schemes","SEC Investor.gov: Esquemas de inflar y vender","https://www.investor.gov/introduction-investing/investing-basics/glossary/pump-and-dump-schemes"],
  ivsocial: ["SEC Investor.gov: Social media and investment fraud (investor alert)","SEC Investor.gov: Redes sociales y fraude de inversión (alerta)","https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/social-media-and-investment-fraud-investor-alert"],
  finrains: ["FINRA: Investor insights and alerts","FINRA: Información y alertas para inversionistas","https://www.finra.org/investors/insights"],
  cftclr: ["CFTC: Learn and protect","CFTC: Aprende y protégete","https://www.cftc.gov/learnandprotect/learningresources"],
  hud: ["HUD User: Fair Market Rents", "HUD User: Rentas Justas de Mercado", "https://www.huduser.gov/portal/datasets/fmr.html"],
  acs: ["U.S. Census Bureau: American Community Survey", "Oficina del Censo de EE. UU.: Encuesta sobre la Comunidad Estadounidense", "https://www.census.gov/programs-surveys/acs"],
  irsllc: ["IRS: Limited liability company (LLC)", "IRS: Compañía de responsabilidad limitada (LLC)", "https://www.irs.gov/businesses/small-businesses-self-employed/limited-liability-company-llc"],
  irsbs: ["IRS: Business structures", "IRS: Estructuras de negocio", "https://www.irs.gov/businesses/small-businesses-self-employed/business-structures"],
  sba: ["SBA: Choose a business structure", "SBA: Elegir una estructura de negocio", "https://www.sba.gov/business-guide/launch-your-business/choose-business-structure"],
  tx: ["Texas Comptroller: Property tax (example state tax-sale rules)", "Contraloría de Texas: Impuesto predial (ejemplo de reglas estatales de ventas fiscales)", "https://comptroller.texas.gov/taxes/property-tax/"],
  mi: ["Michigan tax-sale info (example state)", "Información de ventas fiscales de Michigan (ejemplo estatal)", "https://tax-sale.info/"],
  shopify: ["Shopify pricing", "Precios de Shopify", "https://www.shopify.com/pricing"],
  stripe: ["Stripe pricing", "Precios de Stripe", "https://stripe.com/pricing"],
  hudloans: ["HUD: FHA loans (down payment as low as 3.5%)", "HUD: Préstamos FHA (pago inicial desde 3.5%)", "https://www.hud.gov/buying/loans"],
  fhahb: ["HUD: FHA Single Family Housing Policy Handbook 4000.1 (owner occupancy, investment properties)", "HUD: Manual de política de vivienda unifamiliar de la FHA 4000.1 (ocupación, propiedades de inversión)", "https://www.hud.gov/hud-partners/single-family-handbook-4000-1"],
  cfpbcd: ["CFPB: Closing Disclosure", "CFPB: Declaración de cierre (Closing Disclosure)", "https://www.consumerfinance.gov/owning-a-home/closing-disclosure/"],
  cfppoints: ["CFPB: Lender credits and points", "CFPB: Créditos del prestamista y puntos", "https://www.consumerfinance.gov/ask-cfpb/how-should-i-use-lender-credits-and-points-also-called-discount-points-en-136/"],
  cfppmi: ["CFPB: What is private mortgage insurance?", "CFPB: ¿Qué es el seguro hipotecario privado?", "https://www.consumerfinance.gov/ask-cfpb/what-is-private-mortgage-insurance-en-122/"],
  cfpbmtg: ["CFPB: Mortgages", "CFPB: Hipotecas", "https://www.consumerfinance.gov/consumer-tools/mortgages/"],
  cfpbfraud: ["CFPB: Fraud and scams", "CFPB: Fraude y estafas", "https://www.consumerfinance.gov/consumer-tools/fraud/"],
  ftccredit: ["FTC: Fixing your credit FAQs", "FTC: Preguntas frecuentes sobre reparar tu crédito", "https://consumer.ftc.gov/articles/fixing-your-credit-faqs"],
  fnmaocc: ["Fannie Mae Selling Guide: occupancy types", "Guía de venta de Fannie Mae: tipos de ocupación", "https://selling-guide.fanniemae.com/sel/b2-1.1-01/occupancy-types"],
  fhlmc: ["Freddie Mac Single-Family Seller/Servicer Guide", "Guía para vendedores y administradores unifamiliares de Freddie Mac", "https://guide.freddiemac.com/app/guide/"],
  square: ["Square payments fees", "Comisiones de pagos de Square", "https://squareup.com/us/en/payments/our-fees"]
};
var SRCMAP_TP = {"trwhat":["ivdaytr","ivmarginacct","ivoptions","ivshort","finraday"],"trcalc":["finraday","secday","irs409"],"trstudies":["secday","brazil","taiwan","finraday"],"trmargin":["finra2610","ivpdt","finraintraday","finraday","ivmarginacct"],"sbcalc":["irsse","irsmile","irsgig"],"sbbasics":["sbacost","irshobby"],"sbtaxes":["irsgig","irs1099k","irsest","irsse","irsrec","irsmile","irshobby"],"sbvalidate":["sbamkt","sbacost"],"sbflags":["ftcmlm","ftcbor"],"ivcalc":["ivcomp","ivcompglos","iver"],"ivbasics":["ivstocks","ivbonds","finrastocks","finrabonds","finrafunds","finrarisk","ivdiv","finradiv","ivalloc"],"ivtrade":["secday","finraday","irs409","ivdaytr"],"ivfees":["iver","finrafunds","ivcomp"],"ivflags":["ivavoid","ivpump","ivsocial","finrains","cftclr"]};
var SRCMAP = { deal: ["acs", "hud"], brrrr: ["acs", "hud"], wholesaling: ["acs"], section8: ["hud"], sourcing: ["acs"], llc: ["irsllc", "irsbs", "sba"], taxdeeds: ["tx", "mi"], dsmargins: ["shopify", "stripe", "square"], dscalc: ["shopify", "stripe", "square"], dsbasics: ["shopify", "stripe", "square"], dsproducts: ["shopify", "stripe", "square"], dsflags: ["shopify", "stripe", "square"], fincalc: ["cfpbcd", "cfppoints", "hudloans", "cfppmi"], finbasics: ["cfpbmtg", "cfpbcd", "cfppoints", "fnmaocc"], fintypes: ["hudloans", "fhahb", "fnmaocc", "fhlmc", "cfppmi"], finopm: ["cfpbmtg", "fnmaocc", "fhlmc"], finflags: ["ftccredit", "cfpbfraud", "fhahb"] };
function sourcesBox(key, L) {
  var list = SRCMAP[key] || SRCMAP_TP[key]; if (!list || !list.length) return "";
  var es = L.code === "es";
  return '<details class="acc src-acc" id="sources"><summary><span>' + (es ? "Fuentes" : "Sources") + '</span></summary><div class="acc-body"><ul class="src-list">' +
    list.map(function (k) { var s = SRCL[k]; return '<li><a href="' + s[2] + '" target="_blank" rel="noopener">' + esc(s[es ? 1 : 0]) + "</a></li>"; }).join("") + "</ul></div></details>";
}
function stateChart(L) {
  var es = L.code === "es";
  var t = es ? "Renta mediana vs. valor mediano de vivienda, por estado" : "Median rent vs. median home value, by state";
  return '<figure class="viz chart" data-statechart><figcaption>' + esc(t) + '</figcaption><div data-chart-box></div>' +
    '<p class="muted small src-line">' + esc(es ? "Fuente: Oficina del Censo de EE. UU., ACS 2025, estimaciones de 1 año (tablas B25064, B25077). Cada punto es un estado." : "Source: U.S. Census Bureau, ACS 2025 1-year estimates (tables B25064, B25077). Each dot is one state.") + ' <a href="https://www.census.gov/programs-surveys/acs" target="_blank" rel="noopener">census.gov</a></p></figure>';
}

/* ---------- dropshipping ---------- */
var DSX = {
 en: { inT: "Your numbers per order", ex: "example", cost: "Product cost", ship: "Shipping", price: "Sale price", platformPct: "Platform fee (% of sale)", procPct: "Payment processing (% of sale)", procFixed: "Payment processing (fixed per order)", ads: "Ad cost per sale", refundPct: "Refund rate (% of sales)", target: "Target monthly profit",
  profit: "Real profit per order", margin: "Margin", be: "Break-even ad cost per sale", orders: "Orders needed per month", none: "Not reachable: profit per order is zero or less.", chart: "Where each sale goes · Based on your inputs",
  fees: "Platform and payment fees", left: "Profit",
  scT: "Product scorecard", scIntro: "Tick what is true for this product. Saved in your browser.", sc: ["Margin stays healthy after all costs", "Shipping time is acceptable", "Competition is manageable", "Low return or breakage risk", "Supplier seems reliable (sample, reviews, response time)"],
  scGood: "Looks worth a small test. Order a sample first.", scMid: "Mixed. Fix the unticked points before spending on ads.", scLow: "Several concerns. Consider skipping this product.", score: "{n} of 5",
  pfT: "Is this a pitch?", pfIntro: "Answer about an offer you’re considering.", pf: ["Does it show income screenshots or lifestyle images?", "Does it promise a monthly income within a set time?", "Does it sell a “winning products” list?", "Is there an upsell to coaching or mentorship?", "Does it use countdown timers or “limited spots”?"],
  yes: "Yes", no: "No", check: "Check", reset: "Reset", pfMany: "{n} red flags. Treat it as a sales pitch and take your time.", pfSome: "{n} red flag(s). Look closely before paying.", pfNone: "No red flags ticked. Still check terms and refund policy.",
  cmpH: ["Cost", "What to check", "Official pricing"], cmpRows: [["Store platform plan", "Monthly fee and any transaction fee", "Store platform pricing"], ["Apps", "Monthly app fees", "—"], ["Payment processing", "Percentage plus fixed fee per payment", "Payment processor pricing"], ["Ads", "Cost per sale, not per click", "—"], ["Refunds and chargebacks", "Refund rate and dispute fees", "—"]],
  cmpNote: "Check current pricing on each provider’s site. Fees vary by plan, country and payment method.", links: "Pricing pages checked Dec 16, 2026:",
  flow: "Where the money flows", flowN: ["Customer pays", "Your store", "Supplier ships"], flowC: ["Platform and payment fees", "Ads bring the customer", "Product and shipping cost"] },
 es: { inT: "Tus números por pedido", ex: "ejemplo", cost: "Costo del producto", ship: "Envío", price: "Precio de venta", platformPct: "Comisión de plataforma (% de la venta)", procPct: "Procesamiento de pago (% de la venta)", procFixed: "Procesamiento de pago (fijo por pedido)", ads: "Costo de anuncios por venta", refundPct: "Tasa de reembolso (% de ventas)", target: "Meta de ganancia mensual",
  profit: "Ganancia real por pedido", margin: "Margen", be: "Costo de anuncios de equilibrio por venta", orders: "Pedidos necesarios al mes", none: "No alcanzable: la ganancia por pedido es cero o menos.", chart: "A dónde va cada venta · Según tus datos",
  fees: "Comisiones de plataforma y pago", left: "Ganancia",
  scT: "Tarjeta de evaluación de producto", scIntro: "Marca lo que sea cierto para este producto. Se guarda en tu navegador.", sc: ["El margen sigue siendo bueno tras todos los costos", "El tiempo de envío es aceptable", "La competencia es manejable", "Bajo riesgo de devolución o daño", "El proveedor parece confiable (muestra, reseñas, tiempo de respuesta)"],
  scGood: "Parece valer una prueba pequeña. Pide una muestra primero.", scMid: "Mixto. Arregla los puntos sin marcar antes de gastar en anuncios.", scLow: "Varias preocupaciones. Considera descartar este producto.", score: "{n} de 5",
  pfT: "¿Es esto una venta?", pfIntro: "Responde sobre una oferta que estás considerando.", pf: ["¿Muestra capturas de ingresos o imágenes de estilo de vida?", "¿Promete un ingreso mensual en un plazo fijo?", "¿Vende una lista de “productos ganadores”?", "¿Hay una venta adicional de coaching o mentoría?", "¿Usa conteos regresivos o “lugares limitados”?"],
  yes: "Sí", no: "No", check: "Revisar", reset: "Reiniciar", pfMany: "{n} señales de alerta. Trátalo como una venta y tómate tu tiempo.", pfSome: "{n} señal(es) de alerta. Revisa bien antes de pagar.", pfNone: "No marcaste señales. Aun así revisa condiciones y reembolsos.",
  cmpH: ["Costo", "Qué revisar", "Precios oficiales"], cmpRows: [["Plan de la plataforma de tienda", "Cuota mensual y cualquier comisión por transacción", "Precios de la plataforma"], ["Apps", "Cuotas mensuales de apps", "—"], ["Procesamiento de pagos", "Porcentaje más monto fijo por pago", "Precios del procesador de pagos"], ["Anuncios", "Costo por venta, no por clic", "—"], ["Reembolsos y contracargos", "Tasa de reembolso y comisiones por disputa", "—"]],
  cmpNote: "Revisa los precios actuales en el sitio de cada proveedor. Las comisiones varían por plan, país y método de pago.", links: "Páginas de precios revisadas el 16 dic 2026:",
  flow: "Cómo fluye el dinero", flowN: ["El cliente paga", "Tu tienda", "El proveedor envía"], flowC: ["Comisiones de plataforma y pago", "Los anuncios traen al cliente", "Costo de producto y envío"] }
};
var DS_DEFAULTS = { cost: 8, ship: 4, price: 29.99, platformPct: 2, procPct: 3, procFixed: 0.3, ads: 8, refundPct: 5, target: 1000 };
var DS_LINKS = [["Shopify", "https://www.shopify.com/pricing"], ["Stripe", "https://stripe.com/pricing"], ["Square", "https://squareup.com/us/en/payments/our-fees"]];
function dsField(k, x, unit) {
  return '<div class="field"><label for="ds-' + k + '">' + esc(x[k]) + (["platformPct", "procPct", "procFixed", "refundPct"].indexOf(k) >= 0 ? ' <span class="guru-opt">(' + esc(x.ex) + ")</span>" : "") + '</label><div class="inp' + (unit === "$" ? " has-pre" : " has-suf") + '">' +
    (unit === "$" ? '<span class="pre" aria-hidden="true">$</span>' : "") + '<input id="ds-' + k + '" name="' + k + '" type="number" inputmode="decimal" min="0" step="' + (unit === "%" ? "0.1" : "0.5") + '" value="' + DS_DEFAULTS[k] + '">' + (unit === "%" ? '<span class="suf" aria-hidden="true">%</span>' : "") + "</div></div>";
}
function dropTool(key, L) {
  var x = DSX[L.code === "es" ? "es" : "en"];
  if (key === "dscalc") {
    return '<section class="sec glass ds-calc" id="calc" data-ds-calc aria-labelledby="ds-calc-h"><h2 id="ds-calc-h" class="accent-h">' + esc(x.inT) + '</h2><form class="ds-form" onsubmit="return false" novalidate><div class="ds-fields">' +
      dsField("cost", x, "$") + dsField("ship", x, "$") + dsField("price", x, "$") + dsField("platformPct", x, "%") + dsField("procPct", x, "%") + dsField("procFixed", x, "$") + dsField("ads", x, "$") + dsField("refundPct", x, "%") + dsField("target", x, "$") +
      '</div></form><div class="ds-out" data-ds-out aria-live="polite"></div>' + upLine("dscalc", L) + '<figure class="viz chart" data-dschart></figure><noscript><p class="muted small">' + esc(x.notice || "") + "</p></noscript></section>";
  }
  if (key === "dsproducts") {
    return '<section class="glass ix" data-ds-score id="interactive"><p class="ix-t">' + esc(x.scT) + '</p><p class="muted small">' + esc(x.scIntro) + '</p><div class="ix-bar" aria-hidden="true"><span data-ds-bar></span></div><p class="muted small" data-ds-count></p><ul class="ix-check">' +
      x.sc.map(function (c, i) { return '<li><label><input type="checkbox" data-ds-i="' + i + '"><span>' + esc(c) + "</span></label></li>"; }).join("") + '</ul><p class="ix-out" data-ds-verdict role="status" aria-live="polite"></p></section>';
  }
  if (key === "dsflags") {
    return '<section class="glass ix" data-ds-pitch id="interactive"><p class="ix-t">' + esc(x.pfT) + '</p><p class="muted small">' + esc(x.pfIntro) + '</p><ul class="ix-check">' +
      x.pf.map(function (c, i) { return '<li><label><input type="checkbox" data-ds-p="' + i + '"><span>' + esc(c) + "</span></label></li>"; }).join("") + '</ul><div class="ix-act"><button type="button" class="btn btn-outline btn-sm" data-ds-reset>' + esc(x.reset) + '</button></div><p class="ix-out" data-ds-pout role="status" aria-live="polite"></p></section>';
  }
  return "";
}
function dropViz(key, L) {
  var x = DSX[L.code === "es" ? "es" : "en"];
  if (key === "dsbasics") {
    var box = function (i, label) { return '<rect x="' + (8 + i * 230) + '" y="14" width="180" height="52" rx="12" fill="#161616" stroke="#FF5A1F" stroke-width="1.5"/><text x="' + (98 + i * 230) + '" y="45" text-anchor="middle" fill="#F5F3EE" font-size="14" font-weight="700">' + esc(label) + "</text>"; };
    var body = '<defs><marker id="dah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#FF5A1F"/></marker></defs>' +
      x.flowN.map(function (l, i) { return box(i, l); }).join("") +
      [0, 1].map(function (i) { var xx = 188 + i * 230; return '<line x1="' + (xx + 44) + '" y1="40" x2="' + xx + '" y2="40" stroke="#FF5A1F" stroke-width="2" marker-end="url(#dah)"/>'; }).join("") +
      '<line x1="418" y1="40" x2="374" y2="40" stroke="#FFB15C" stroke-width="2" marker-end="url(#dah)"/>' +
      '<text x="328" y="92" text-anchor="middle" fill="#FFB15C" font-size="12">' + esc(x.flowC[0]) + '</text><text x="98" y="92" text-anchor="middle" fill="#BDBAB3" font-size="12">' + esc(x.flowC[1]) + '</text><text x="558" y="92" text-anchor="middle" fill="#BDBAB3" font-size="12">' + esc(x.flowC[2]) + "</text>";
    return fig(x.flow, '<svg viewBox="0 0 684 104" role="img" aria-label="' + esc(x.flow + ": " + x.flowN.join(", ") + ". " + x.flowC.join(". ")) + '">' + body + "</svg>");
  }
  if (key === "dsmargins") {
    return fig(L.code === "es" ? "Costos a revisar" : "Costs to check", '<div class="cmp"><table><thead><tr>' + x.cmpH.map(function (h) { return '<th scope="col">' + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      x.cmpRows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>"; }).join("") + '</tbody></table></div><p class="muted small">' + esc(x.cmpNote) + '</p><p class="muted small src-line">' + esc(x.links) + " " +
      DS_LINKS.map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + "</a>"; }).join(" · ") + "</p>");
  }
  if (key === "dsflags") {
    var P = L.guides.dsflags;
    return '<ul class="flag-cards" data-viz>' + P.sections.map(function (s) { return '<li class="glass flag-card"><p class="flag-h"><span aria-hidden="true">⚑</span> ' + esc(s.h) + "</p><p>" + esc(s.b) + "</p></li>"; }).join("") + "</ul>";
  }
  return "";
}
/* ---------- financing ---------- */
var FIN_DEFAULTS = { price: 200000, rent: 1800, taxesYear: 2400, insuranceYear: 1200, termYears: 30, holdYears: 5,
  conv: { downPct: 20, ratePct: 6.5, pointsPct: 1, fees: 3000 },
  fha: { downPct: 3.5, ratePct: 6.25, pointsPct: 1, fees: 3500 },
  dscr: { downPct: 25, ratePct: 7.5, pointsPct: 1.5, fees: 4000 },
  hard: { downPct: 20, ratePct: 11, pointsPct: 2, fees: 3000 } };
var FIN_TYPES = ["conv", "fha", "dscr", "hard"];
var LEV_DEFAULTS = { price: 200000, downPct: 25, changePct: -10 };
var FHA_HB = "https://www.hud.gov/hud-partners/single-family-handbook-4000-1";
var FX = {
 en: { dealT: "The deal", loansT: "Loan options", ex: "example", price: "Purchase price", rent: "Monthly rent", taxesYear: "Property taxes per year", insuranceYear: "Insurance per year", termYears: "Loan term (amortizing loans)", holdYears: "Hold period", yrs: "yrs",
  downPct: "Down payment", ratePct: "Interest rate", pointsPct: "Points", fees: "Fees and closing costs",
  names: { conv: "Conventional", fha: "FHA", dscr: "DSCR", hard: "Hard money" },
  ioNote: "Hard money is modeled as interest-only. Change that under the hard money inputs if yours amortizes.", io: "Interest-only",
  cashNeeded: "Cash needed at closing", payment: "Monthly payment", cashFlow: "Monthly cash flow", coc: "Cash-on-cash return", dscr: "DSCR", interest: "Total interest over hold",
  rateNote: "Default rates, points and fees are examples, not quotes or current market rates. Get current rates and terms from a lender.",
  chart: "Monthly cash flow by loan type · Based on your inputs", cfLabel: "Cash flow",
  resultsT: "Results side by side",
  levT: "Try leverage", levIntro: "Move the value change to see gains and losses with a loan versus paying all cash. Saved in your browser.", changePct: "Change in property value",
  levCash: "Your cash in (down payment)", levChange: "Change in value", levLev: "Return on your cash, with a loan", levAll: "Return, if you paid all cash", levEquity: "Your equity after the change",
  levChart: "Same change in value, measured against your cash", levNote: "Ignores loan payments, costs and selling fees. If the value falls below the loan balance, equity goes negative." },
 es: { dealT: "La operación", loansT: "Opciones de préstamo", ex: "ejemplo", price: "Precio de compra", rent: "Renta mensual", taxesYear: "Impuestos prediales al año", insuranceYear: "Seguro al año", termYears: "Plazo del préstamo (préstamos amortizables)", holdYears: "Periodo de tenencia", yrs: "años",
  downPct: "Pago inicial", ratePct: "Tasa de interés", pointsPct: "Puntos", fees: "Comisiones y costos de cierre",
  names: { conv: "Convencional", fha: "FHA", dscr: "DSCR", hard: "Dinero duro" },
  ioNote: "El dinero duro se modela como solo intereses. Cámbialo en los datos de dinero duro si el tuyo se amortiza.", io: "Solo intereses",
  cashNeeded: "Efectivo necesario al cierre", payment: "Pago mensual", cashFlow: "Flujo de caja mensual", coc: "Retorno sobre efectivo", dscr: "DSCR", interest: "Interés total durante la tenencia",
  rateNote: "Las tasas, puntos y comisiones predeterminados son ejemplos, no cotizaciones ni tasas actuales del mercado. Pide tasas y condiciones actuales a un prestamista.",
  chart: "Flujo de caja mensual por tipo de préstamo · Según tus datos", cfLabel: "Flujo de caja",
  resultsT: "Resultados lado a lado",
  levT: "Prueba el apalancamiento", levIntro: "Mueve el cambio de valor para ver ganancias y pérdidas con préstamo frente a pagar todo en efectivo. Se guarda en tu navegador.", changePct: "Cambio en el valor de la propiedad",
  levCash: "Tu efectivo invertido (pago inicial)", levChange: "Cambio de valor", levLev: "Retorno sobre tu efectivo, con préstamo", levAll: "Retorno, si pagaste todo en efectivo", levEquity: "Tu plusvalía después del cambio",
  levChart: "El mismo cambio de valor, medido contra tu efectivo", levNote: "No incluye pagos del préstamo, costos ni comisiones de venta. Si el valor cae por debajo del saldo del préstamo, la plusvalía se vuelve negativa." }
};
function finField(id, name, label, unit, val, ex, x) {
  return '<div class="field"><label for="' + id + '">' + esc(label) + (ex ? ' <span class="guru-opt">(' + esc(x.ex) + ")</span>" : "") + '</label><div class="inp' + (unit === "$" ? " has-pre" : " has-suf") + '">' +
    (unit === "$" ? '<span class="pre" aria-hidden="true">$</span>' : "") + '<input id="' + id + '" name="' + name + '" type="number" inputmode="decimal" min="0" step="' + (unit === "%" ? "0.125" : unit === "y" ? "1" : "100") + '" value="' + val + '">' +
    (unit === "$" ? "" : '<span class="suf" aria-hidden="true">' + (unit === "y" ? (x.yrs || "yrs") : "%") + "</span>") + "</div></div>";
}
function finTool(L) {
  var esL = L.code === "es", x = FX[esL ? "es" : "en"], D = FIN_DEFAULTS;
  var h = '<section class="sec glass ds-calc fin-calc" id="calc" data-fin-calc aria-labelledby="fin-calc-h"><h2 id="fin-calc-h" class="accent-h">' + esc(x.dealT) + "</h2>" +
    '<form class="ds-form" onsubmit="return false" novalidate><div class="ds-fields">' +
    [["price", "$"], ["rent", "$"], ["taxesYear", "$"], ["insuranceYear", "$"], ["termYears", "y"], ["holdYears", "y"]].map(function (f) {
      var fld = finField("fin-" + f[0], f[0], x[f[0]], f[1], D[f[0]], false, x);
      return esL ? fld.replace(">yrs<", ">años<") : fld;
    }).join("") + "</div>" +
    '<h3 class="fin-sub">' + esc(x.loansT) + '</h3><div class="fin-loans">' + FIN_TYPES.map(function (k) {
      return '<fieldset class="fin-loan"><legend>' + esc(x.names[k]) + "</legend>" +
        [["downPct", "%"], ["ratePct", "%"], ["pointsPct", "%"], ["fees", "$"]].map(function (f) {
          return finField("fin-" + k + "-" + f[0], k + "." + f[0], x[f[0]], f[1], D[k][f[0]], f[0] !== "downPct", x);
        }).join("") +
        (k === "hard" ? '<label class="fin-io"><input type="checkbox" name="hard.io" checked> ' + esc(x.io) + "</label>" : "") + "</fieldset>";
    }).join("") + '</div><p class="muted small fin-note">' + esc(x.rateNote) + "</p></form>" +
    '<div class="fin-out" data-fin-out aria-live="polite"></div>' + upLine("fincalc", L) + '<figure class="viz chart" data-finchart></figure><noscript><p class="muted small">' + esc(x.rateNote) + "</p></noscript></section>";
  return h;
}
function finViz(key, L) {
  var esL = L.code === "es";
  if (key === "finbasics") {
    var n = esL ? ["Tu efectivo", "Préstamo del prestamista", "Cierre", "Propiedad"] : ["Your cash", "Lender’s loan", "Closing", "Property"];
    var c = esL ? ["Pago inicial, puntos y comisiones", "Capital que devuelves con interés", "Precio + costos de cierre", "La garantía del préstamo"] : ["Down payment, points and fees", "Principal you repay with interest", "Price + closing costs", "Secures the loan"];
    var bx = function (i, j) { var X = 8 + j * 172; return '<rect x="' + X + '" y="' + (i * 70 + 8) + '" width="156" height="50" rx="12" fill="#161616" stroke="#FF5A1F" stroke-width="1.5"/><text x="' + (X + 78) + '" y="' + (i * 70 + 38) + '" text-anchor="middle" fill="#F5F3EE" font-size="14" font-weight="700">' + esc(n[i]) + "</text>"; };
    var body = '<defs><marker id="fah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#FF5A1F"/></marker></defs>' +
      bx(0, 0) + bx(1, 0) +
      '<line x1="164" y1="33" x2="176" y2="60" stroke="#FF5A1F" stroke-width="2" marker-end="url(#fah)"/><line x1="164" y1="103" x2="176" y2="76" stroke="#FF5A1F" stroke-width="2" marker-end="url(#fah)"/>' +
      '<rect x="180" y="43" width="156" height="50" rx="12" fill="#161616" stroke="#FF5A1F" stroke-width="1.5"/><text x="258" y="73" text-anchor="middle" fill="#F5F3EE" font-size="14" font-weight="700">' + esc(n[2]) + "</text>" +
      '<line x1="336" y1="68" x2="348" y2="68" stroke="#FF5A1F" stroke-width="2" marker-end="url(#fah)"/>' +
      '<rect x="352" y="43" width="156" height="50" rx="12" fill="#161616" stroke="#FF5A1F" stroke-width="1.5"/><text x="430" y="73" text-anchor="middle" fill="#F5F3EE" font-size="14" font-weight="700">' + esc(n[3]) + "</text>" +
      '<text x="86" y="150" text-anchor="middle" fill="#BDBAB3" font-size="11">' + esc(c[0]) + '</text><text x="258" y="150" text-anchor="middle" fill="#BDBAB3" font-size="11">' + esc(c[2]) + '</text><text x="430" y="150" text-anchor="middle" fill="#BDBAB3" font-size="11">' + esc(c[3]) + "</text>";
    // mobile-friendly vertical version
    var vb = function (i, label, sub) { var Y = 8 + i * 84; return '<rect x="40" y="' + Y + '" width="240" height="46" rx="12" fill="#161616" stroke="#FF5A1F" stroke-width="1.5"/><text x="160" y="' + (Y + 28) + '" text-anchor="middle" fill="#F5F3EE" font-size="16" font-weight="700">' + esc(label) + '</text><text x="160" y="' + (Y + 64) + '" text-anchor="middle" fill="#BDBAB3" font-size="12">' + esc(sub) + "</text>"; };
    var mbody = '<defs><marker id="fahm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#FF5A1F"/></marker></defs>' +
      [vb(0, n[0], c[0]), vb(1, n[1], c[1]), vb(2, n[2], c[2]), vb(3, n[3], c[3])].join("") +
      [0, 1, 2].map(function (i) { var y = 54 + i * 84; return '<line x1="160" y1="' + (y + 14) + '" x2="160" y2="' + (y + 34) + '" stroke="#FF5A1F" stroke-width="2" marker-end="url(#fahm)"/>'; }).join("");
    var cap = esL ? "De dónde sale el dinero" : "Where the money comes from";
    var alt = esc(cap + ": " + n.join(", "));
    return '<figure class="viz" data-viz><figcaption>' + esc(cap) + '</figcaption><svg class="fin-dia-d" viewBox="0 0 516 160" role="img" aria-label="' + alt + '">' + body + '</svg><svg class="fin-dia-m" viewBox="0 0 320 330" role="img" aria-label="' + alt + '">' + mbody + "</svg></figure>";
  }
  if (key === "fintypes") {
    var H = esL ? ["Tipo de préstamo", "Pago inicial típico", "A quién le sirve", "Las trampas"] : ["Loan type", "Typical down payment", "Who it fits", "The catches"];
    var hb = '<a href="' + FHA_HB + '" target="_blank" rel="noopener">' + (esL ? "Manual FHA 4000.1" : "FHA Handbook 4000.1") + "</a>";
    var rows = esL ? [
      ["Convencional", "Lo fija el prestamista; suele ser mayor para propiedades de inversión que para vivienda principal", "Compradores con buen crédito e ingresos documentados", "Requisitos de crédito e ingresos; seguro hipotecario privado con poco pago inicial"],
      ["FHA", 'Tan bajo como 3.5% (<a href="https://www.hud.gov/buying/loans" target="_blank" rel="noopener">HUD</a>)', "Quien vive en la propiedad: al menos un prestatario debe ocuparla en 60 días y por al menos un año (" + hb + ")", "Las propiedades de inversión no son elegibles (" + hb + "); primas de seguro hipotecario de la FHA; límites de préstamo"],
      ["DSCR", "Lo fija el prestamista", "Inversionistas que califican por la renta de la propiedad", "Suele costar más que un préstamo para vivienda principal; la renta debe cubrir el pago"],
      ["Dinero duro", "Lo fija el prestamista; basado en el valor de la propiedad", "Compras cortas, como remodelar y vender", "Tasas y puntos altos; plazos cortos; pago global al final"],
      ["Dinero privado", "Se negocia", "Quien tiene un prestamista particular de confianza", "Condiciones poco estandarizadas; revisa el contrato y las leyes estatales"],
      ["Financiamiento del vendedor", "Se negocia", "Cuando el vendedor acepta cobrar en pagos", "La hipoteca existente del vendedor puede tener cláusula de vencimiento anticipado; pagos globales"]
    ] : [
      ["Conventional", "Set by the lender; usually higher for investment properties than for a primary home", "Buyers with solid credit and documented income", "Credit and income requirements; private mortgage insurance with a small down payment"],
      ["FHA", 'As low as 3.5% (<a href="https://www.hud.gov/buying/loans" target="_blank" rel="noopener">HUD</a>)', "People who live in the property: at least one borrower must occupy it within 60 days and for at least one year (" + hb + ")", "Investment properties aren’t eligible (" + hb + "); FHA mortgage insurance premiums; loan limits"],
      ["DSCR", "Set by the lender", "Investors who qualify on the property’s rent", "Often costs more than a primary-home loan; rent must cover the payment"],
      ["Hard money", "Set by the lender; based on the property’s value", "Short projects, like fix and sell", "High rates and points; short terms; balloon payment at the end"],
      ["Private money", "Negotiated", "People with a trusted individual lender", "Terms aren’t standardized; check the contract and state law"],
      ["Seller financing", "Negotiated", "When the seller agrees to be paid over time", "The seller’s existing mortgage may have a due-on-sale clause; balloon payments"]
    ];
    var t = esL ? "Comparación de tipos de préstamo" : "Loan types compared";
    var cards = '<ul class="flag-cards fin-type-cards" data-viz>' + rows.map(function (r) {
      return '<li class="glass flag-card"><p class="flag-h">' + r[0] + '</p><dl class="fin-dl">' + [1, 2, 3].map(function (j) { return "<div><dt>" + esc(H[j]) + "</dt><dd>" + r[j] + "</dd></div>"; }).join("") + '</dl></li>';
    }).join("") + "</ul>";
    return fig(t, cards + '<div class="cmp fin-cmp"><table><thead><tr>' + H.map(function (h) { return '<th scope="col">' + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) { return '<tr><th scope="row">' + r[0] + "</th><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + "</td></tr>"; }).join("") + "</tbody></table></div>" +
      '<p class="muted small">' + esc(esL ? "Las condiciones varían por prestamista y cambian con el tiempo. Pide cotizaciones por escrito." : "Terms vary by lender and change over time. Ask for written quotes.") + "</p>");
  }
  if (key === "finflags") {
    var P = L.guides.finflags;
    return '<ul class="flag-cards" data-viz>' + P.sections.map(function (s) { return '<li class="glass flag-card"><p class="flag-h"><span aria-hidden="true">⚑</span> ' + esc(s.h) + "</p><p>" + esc(s.b) + "</p></li>"; }).join("") + "</ul>";
  }
  return "";
}
function finInteractive(key, L) {
  var x = FX[L.code === "es" ? "es" : "en"], D = LEV_DEFAULTS;
  if (key === "finopm") {
    return '<section class="glass ix fin-lev" data-fin-lev id="interactive"><p class="ix-t">' + esc(x.levT) + '</p><p class="muted small">' + esc(x.levIntro) + '</p><div class="ds-fields">' +
      '<div class="field"><label for="lev-price">' + esc(x.price) + '</label><div class="inp has-pre"><span class="pre" aria-hidden="true">$</span><input id="lev-price" name="price" type="number" inputmode="decimal" min="0" step="1000" value="' + D.price + '"></div></div>' +
      '<div class="field"><label for="lev-downPct">' + esc(x.downPct) + '</label><div class="inp has-suf"><input id="lev-downPct" name="downPct" type="number" inputmode="decimal" min="1" max="100" step="1" value="' + D.downPct + '"><span class="suf" aria-hidden="true">%</span></div></div>' +
      '<div class="field"><label for="lev-changePct">' + esc(x.changePct) + ': <output data-lev-val>' + D.changePct + '%</output></label><input id="lev-changePct" name="changePct" type="range" min="-30" max="30" step="1" value="' + D.changePct + '"></div>' +
      '</div><div data-lev-out aria-live="polite"></div><figure class="viz chart" data-levchart></figure><p class="muted small">' + esc(x.levNote) + "</p></section>";
  }
  if (key === "finflags") {
    var pf = L.code === "es" ? ["¿Dice que financiarás tus operaciones con “nuestros socios”?", "¿Ofrece apilar tarjetas de crédito o préstamos para “fondear” operaciones?", "¿Cobra por un programa de “fondeo” o acceso a prestamistas?", "¿Promete comprar sin dinero propio?", "¿Usa presión de tiempo o “lugares limitados”?"]
      : ["Does it say you’ll fund deals through “our partners”?", "Does it pitch stacking credit cards or loans to “fund” deals?", "Does it charge for a “funding” program or access to lenders?", "Does it promise to buy with none of your own money?", "Does it use time pressure or “limited spots”?"];
    var tt = L.code === "es" ? ["¿Es esto una oferta de financiamiento?", "Responde sobre una oferta que estás considerando.", "Reiniciar"] : ["Is this a financing pitch?", "Answer about an offer you’re considering.", "Reset"];
    return '<section class="glass ix" data-fin-pitch id="interactive"><p class="ix-t">' + esc(tt[0]) + '</p><p class="muted small">' + esc(tt[1]) + '</p><ul class="ix-check">' +
      pf.map(function (c, i) { return '<li><label><input type="checkbox" data-fin-p="' + i + '"><span>' + esc(c) + "</span></label></li>"; }).join("") + '</ul><div class="ix-act"><button type="button" class="btn btn-outline btn-sm" data-fin-reset>' + esc(tt[2]) + '</button></div><p class="ix-out" data-fin-pout role="status" aria-live="polite"></p></section>';
  }
  return "";
}
/* ---------- resources-v2: guide pages, packs, soft pack card ---------- */

/* ---------- side business + investing basics ---------- */
var TP_KEYS = ["sbcalc", "sbbasics", "sbtaxes", "sbvalidate", "sbflags", "ivcalc", "ivbasics", "ivtrade", "ivfees", "ivflags"];
var SB_DEFAULTS = { gross: 1200, platformPct: 20, materials: 150, miles: 200, mileRate: 0.7, other: 30, seTaxPct: 15.3, otherTaxPct: 0, hours: 40, adminHours: 10, baseline: 15 };
var IV_DEFAULTS = { start: 1000, monthly: 200, ratePct: 6, feePct: 1, years: 30 };
var TPX = {
 en: { sbT: "Your numbers", ivT: "Your what-if", ex: "example", h: "hrs", y: "yrs", mi: "mi",
  gross: "Gross pay (before fees)", platformPct: "Platform fee", materials: "Materials and supplies", miles: "Miles driven", mileRate: "Cost per mile", other: "Other costs", seTaxPct: "Self-employment tax rate (example estimate)", otherTaxPct: "Extra income tax set-aside", hours: "Paid hours", adminHours: "Unpaid admin hours", baseline: "Baseline hourly wage to compare",
  start: "Starting amount", monthly: "Monthly contribution", ratePct: "Assumed yearly return (assumption, not a prediction)", feePct: "Annual fee", years: "Years",
  seNote: "Example estimate: 15.3% applied to 92.35% of net earnings, as described on the IRS self-employment tax page. Your situation may differ.", ivNote: "The return is an assumption you choose. Real returns vary year to year and can be negative.",
  r: { hourly: "True hourly pay", adv: "Hourly pay the app implies", base: "Your baseline wage", diff: "Difference vs baseline", keep: "You keep", tot: "Total hours", na: "Add hours to see hourly pay.", chart: "Where the money goes · Based on your inputs", fees: "Platform fees", mat: "Materials", mil: "Mileage", oth: "Other costs", se: "SE tax set-aside", it: "Income tax set-aside", kp: "You keep",
   end: "Ending balance with fees", endNo: "Ending balance with no fees", cost: "What fees cost", contrib: "Total you put in", lineT: "Growth with and without fees · Based on your assumptions", noFee: "No fees", withFee: "With fees", yr: "Year" },
  valT: "Validation scorecard", valIntro: "Tick what you have actually done. Saved only in this browser.", val: ["I talked to at least ten likely customers.", "Someone paid a deposit or pre-ordered.", "I know my real costs and hours.", "My test budget is small enough to lose.", "I set a stop date and a goal."], valM: ["", "Strong signs. Start small and keep measuring.", "Some proof. Fill the gaps before spending more.", "Not validated yet. Test more before you spend."],
  pfT: "Is this a pitch?", pfIntro: "Answer about an offer you’re considering.", reset: "Reset",
  sbpf: ["Does it promise “passive” income?", "Does it show income screenshots but not costs?", "Is the real product a paid mentorship or coaching tier?", "Do you earn by recruiting people or buying inventory?", "Is there a countdown or “limited spots”?"],
  ivpf: ["Does it promise or imply guaranteed returns?", "Does a group tell members what to buy at the same time?", "Is proof just screenshots of gains?", "Do you pay a fee for a challenge or “funded account”?", "Is there pressure to join now or keep it secret?"],
  pfM: ["", "No flags ticked. Still check terms and refunds.", "{n} red flag(s). Look closely before paying.", "{n} red flags. Treat it as a sales pitch and take your time."] },
 es: { sbT: "Tus números", ivT: "Tu hipótesis", ex: "ejemplo", h: "h", y: "años", mi: "mi",
  gross: "Pago bruto (antes de comisiones)", platformPct: "Comisión de la plataforma", materials: "Materiales e insumos", miles: "Millas recorridas", mileRate: "Costo por milla", other: "Otros costos", seTaxPct: "Tasa de impuesto por cuenta propia (estimación de ejemplo)", otherTaxPct: "Impuesto sobre la renta apartado extra", hours: "Horas pagadas", adminHours: "Horas administrativas no pagadas", baseline: "Salario base por hora para comparar",
  start: "Monto inicial", monthly: "Aporte mensual", ratePct: "Rendimiento anual supuesto (supuesto, no predicción)", feePct: "Comisión anual", years: "Años",
  seNote: "Estimación de ejemplo: 15.3% sobre el 92.35% de las ganancias netas, según la página del IRS sobre el impuesto de trabajo por cuenta propia. Tu caso puede variar.", ivNote: "El rendimiento es un supuesto que eliges. Los rendimientos reales varían cada año y pueden ser negativos.",
  r: { hourly: "Pago real por hora", adv: "Pago por hora que sugiere la app", base: "Tu salario base", diff: "Diferencia vs salario base", keep: "Te queda", tot: "Horas totales", na: "Agrega horas para ver el pago por hora.", chart: "A dónde va el dinero · Según tus datos", fees: "Comisiones", mat: "Materiales", mil: "Millaje", oth: "Otros costos", se: "Impuesto por cuenta propia", it: "Impuesto sobre la renta", kp: "Te queda",
   end: "Saldo final con comisiones", endNo: "Saldo final sin comisiones", cost: "Lo que cuestan las comisiones", contrib: "Total aportado", lineT: "Crecimiento con y sin comisiones · Según tus supuestos", noFee: "Sin comisiones", withFee: "Con comisiones", yr: "Año" },
  valT: "Puntuación de validación", valIntro: "Marca lo que de verdad hiciste. Se guarda solo en este navegador.", val: ["Hablé con al menos diez posibles clientes.", "Alguien pagó un depósito o un pedido anticipado.", "Conozco mis costos y horas reales.", "Mi presupuesto de prueba es pequeño y puedo perderlo.", "Fijé una fecha límite y una meta."], valM: ["", "Buenas señales. Empieza en pequeño y sigue midiendo.", "Algo de prueba. Cubre lo que falta antes de gastar más.", "Aún no está validado. Prueba más antes de gastar."],
  pfT: "¿Es una venta?", pfIntro: "Responde sobre una oferta que estás considerando.", reset: "Reiniciar",
  sbpf: ["¿Promete ingreso “pasivo”?", "¿Muestra capturas de ingresos pero no costos?", "¿El producto real es una mentoría o coaching pagado?", "¿Ganas por reclutar personas o comprar inventario?", "¿Hay cuenta regresiva o “lugares limitados”?"],
  ivpf: ["¿Promete o insinúa rendimientos garantizados?", "¿Un grupo dice a todos qué comprar al mismo tiempo?", "¿La prueba son solo capturas de ganancias?", "¿Pagas por un desafío o una “cuenta fondeada”?", "¿Hay presión para unirte ya o guardar el secreto?"],
  pfM: ["", "No marcaste señales. Aun así revisa condiciones y reembolsos.", "{n} señal(es) de alerta. Revisa bien antes de pagar.", "{n} señales de alerta. Trátalo como una venta y tómate tu tiempo."] }
};
function tpx(L) { return TPX[L.code === "es" ? "es" : "en"]; }
function tpField(k, x, unit, val, extra) {
  var pre = unit === "$" ? '<span class="pre" aria-hidden="true">$</span>' : "";
  var suf = unit && unit !== "$" ? '<span class="affix" aria-hidden="true">' + esc(unit) + "</span>" : "";
  return '<div class="field"><label for="tp-' + k + '">' + esc(x[k]) + (extra ? ' <span class="guru-opt">(' + esc(x.ex) + ")</span>" : "") + '</label><div class="inp' + (pre ? " has-pre" : "") + (suf ? " has-suf" : "") + '">' + pre +
    '<input id="tp-' + k + '" name="' + k + '" type="number" inputmode="decimal" min="0" step="' + (unit === "%" ? "0.05" : (k === "mileRate" ? "0.01" : "1")) + '" value="' + val + '">' + suf + "</div></div>";
}
function tpCheck(store, mode, title, intro, items, msgs, reset) {
  return '<section class="glass ix" data-tp-check data-store="' + store + '" data-mode="' + mode + '" data-m="' + esc(JSON.stringify(msgs)) + '" id="interactive"><p class="ix-t">' + esc(title) + '</p><p class="muted small">' + esc(intro) + "</p>" +
    (mode === "score" ? '<div class="ix-bar" aria-hidden="true"><span data-tp-bar></span></div>' : "") + '<ul class="ix-check">' +
    items.map(function (c, i) { return '<li><label><input type="checkbox" data-tp-i="' + i + '"><span>' + esc(c) + "</span></label></li>"; }).join("") + "</ul>" +
    (reset ? '<div class="ix-act"><button type="button" class="btn btn-outline btn-sm" data-tp-reset>' + esc(reset) + "</button></div>" : "") + '<p class="ix-out" data-tp-out-msg role="status" aria-live="polite"></p></section>';
}
function tpTool(key, L) {
  var x = tpx(L);
  if (key === "sbcalc") {
    var D = SB_DEFAULTS;
    return '<section class="sec glass ds-calc" id="calc" data-tp-calc data-kind="sb" data-store="cl-sb-calc" data-t="' + esc(JSON.stringify(x.r)) + '" aria-labelledby="tp-calc-h"><h2 id="tp-calc-h" class="accent-h">' + esc(x.sbT) + '</h2><form class="ds-form" onsubmit="return false" novalidate><div class="ds-fields">' +
      tpField("gross", x, "$", D.gross) + tpField("platformPct", x, "%", D.platformPct, 1) + tpField("materials", x, "$", D.materials) + tpField("miles", x, x.mi, D.miles) + tpField("mileRate", x, "$", D.mileRate, 1) + tpField("other", x, "$", D.other) +
      tpField("seTaxPct", x, "%", D.seTaxPct) + tpField("otherTaxPct", x, "%", D.otherTaxPct, 1) + tpField("hours", x, x.h, D.hours) + tpField("adminHours", x, x.h, D.adminHours) + tpField("baseline", x, "$", D.baseline) +
      '</div><p class="muted small fin-note">' + esc(x.seNote) + ' <a href="' + SRCL.irsse[2] + '" target="_blank" rel="noopener">IRS</a></p></form><div class="ds-out" data-tp-out aria-live="polite"></div>' + upLine("sbcalc", L) + '<figure class="viz chart" data-tp-chart></figure></section>';
  }
  if (key === "ivcalc" || key === "ivfees") {
    var I = IV_DEFAULTS;
    return '<section class="sec glass ds-calc" id="calc" data-tp-calc data-kind="iv" data-store="cl-' + key + '" data-t="' + esc(JSON.stringify(x.r)) + '" aria-labelledby="tp-calc-h"><h2 id="tp-calc-h" class="accent-h">' + esc(x.ivT) + '</h2><form class="ds-form" onsubmit="return false" novalidate><div class="ds-fields">' +
      tpField("start", x, "$", I.start) + tpField("monthly", x, "$", I.monthly) + tpField("ratePct", x, "%", I.ratePct) + tpField("feePct", x, "%", I.feePct) + tpField("years", x, x.y, I.years) +
      (key === "ivfees" ? '<div class="field tp-range"><label for="tp-fee-range">' + esc(x.feePct) + ' <output data-tp-feeout>' + I.feePct + '%</output></label><input id="tp-fee-range" type="range" min="0" max="3" step="0.05" value="' + I.feePct + '" data-tp-fee></div>' : "") +
      '</div><p class="muted small fin-note">' + esc(x.ivNote) + '</p></form><div class="ds-out" data-tp-out aria-live="polite"></div><figure class="viz chart" data-tp-chart></figure></section>';
  }
  if (key === "sbvalidate") return tpCheck("cl-sb-val", "score", x.valT, x.valIntro, x.val, x.valM, "");
  if (key === "sbflags") return tpCheck("cl-sb-pitch", "pitch", x.pfT, x.pfIntro, x.sbpf, x.pfM, x.reset);
  if (key === "ivflags") return tpCheck("cl-iv-pitch", "pitch", x.pfT, x.pfIntro, x.ivpf, x.pfM, x.reset);
  return "";
}
var TPV = {
 en: { mT: "Side business ideas by time and startup cost (examples)", tl: "Less time", th: "More time", cl: "Low startup cost", ch: "Higher startup cost", q: [["Freelancing a skill you have", "Tutoring or lessons"], ["Local services (cleaning, yard work)", "Pet sitting"], ["Reselling with small inventory", "Printing on demand"], ["Food or product business", "Equipment rental"]], start: "Start here",
  qT: "Estimated taxes: generally four payment periods a year", qs: ["Period 1", "Period 2", "Period 3", "Period 4"], qn: "Check the IRS estimated taxes page for current due dates.",
  rT: "Risk vs potential return (general concept, not to scale)", rx: "More risk", ry: "More potential return", r: ["Cash savings", "Bonds", "Diversified funds", "Single stocks"], rn: "Higher potential return generally comes with more risk of loss." },
 es: { mT: "Ideas de negocio extra por tiempo y costo inicial (ejemplos)", tl: "Menos tiempo", th: "Más tiempo", cl: "Bajo costo inicial", ch: "Mayor costo inicial", q: [["Ofrecer una habilidad que tienes", "Clases particulares"], ["Servicios locales (limpieza, jardín)", "Cuidado de mascotas"], ["Reventa con poco inventario", "Impresión bajo demanda"], ["Negocio de comida o productos", "Renta de equipo"]], start: "Empieza aquí",
  qT: "Impuestos estimados: generalmente cuatro periodos de pago al año", qs: ["Periodo 1", "Periodo 2", "Periodo 3", "Periodo 4"], qn: "Revisa las fechas actuales en la página de impuestos estimados del IRS.",
  rT: "Riesgo vs rendimiento potencial (concepto general, sin escala)", rx: "Más riesgo", ry: "Más rendimiento potencial", r: ["Ahorro en efectivo", "Bonos", "Fondos diversificados", "Acciones individuales"], rn: "Más rendimiento potencial generalmente implica más riesgo de pérdida." }
};
function tpViz(key, L) {
  var v = TPV[L.code === "es" ? "es" : "en"];
  if (key === "sbflags" || key === "ivflags") {
    var P = L.guides[key];
    return '<ul class="flag-cards" data-viz>' + P.sections.map(function (s) { return '<li class="glass flag-card"><p class="flag-h"><span aria-hidden="true">⚑</span> ' + esc(s.h) + "</p><p>" + esc(s.b) + "</p></li>"; }).join("") + "</ul>";
  }
  if (key === "sbbasics") {
    var cells = [[0, 0, "#FF5A1F", 0.28], [1, 0, "#FFB15C", 0.16], [0, 1, "#FFB15C", 0.16], [1, 1, "#8a6a55", 0.18]];
    var s = '<svg viewBox="0 0 340 300" role="img" aria-label="' + esc(v.mT) + '">';
    cells.forEach(function (c, i) {
      var x = 40 + c[0] * 150, y = 10 + c[1] * 130;
      s += '<rect x="' + x + '" y="' + y + '" width="146" height="126" rx="10" fill="' + c[2] + '" fill-opacity="' + c[3] + '" stroke="' + c[2] + '" stroke-opacity=".6"/>';
      v.q[i].forEach(function (t, j) { s += '<foreignObject x="' + (x + 6) + '" y="' + (y + 8 + j * 52) + '" width="134" height="50"><p xmlns="http://www.w3.org/1999/xhtml" style="margin:0;font-size:12.5px;line-height:1.25;color:#F5F3EE">' + esc(t) + "</p></foreignObject>"; });
    });
    s += '<text x="44" y="128" fill="#FF5A1F" font-size="12" font-weight="700">★ ' + esc(v.start) + "</text>";
    s += '<text x="113" y="285" fill="#BDB6AC" font-size="12" text-anchor="middle">' + esc(v.cl) + '</text><text x="263" y="285" fill="#BDB6AC" font-size="12" text-anchor="middle">' + esc(v.ch) + "</text>";
    s += '<text transform="translate(26 73) rotate(-90)" fill="#BDB6AC" font-size="12" text-anchor="middle">' + esc(v.tl) + '</text><text transform="translate(26 203) rotate(-90)" fill="#BDB6AC" font-size="12" text-anchor="middle">' + esc(v.th) + "</text></svg>";
    return fig(v.mT, s);
  }
  if (key === "sbtaxes") {
    var q = '<svg viewBox="0 0 340 90" role="img" aria-label="' + esc(v.qT) + '"><line x1="30" y1="34" x2="310" y2="34" stroke="#BDB6AC" stroke-width="2"/>';
    v.qs.forEach(function (t, i) { var cx = 40 + i * 87; q += '<circle cx="' + cx + '" cy="34" r="12" fill="#FF5A1F"/><text x="' + cx + '" y="39" fill="#0B0B0B" font-size="12" font-weight="700" text-anchor="middle">' + (i + 1) + '</text><text x="' + cx + '" y="68" fill="#F5F3EE" font-size="12" text-anchor="middle">' + esc(t) + "</text>"; });
    return fig(v.qT, q + "</svg>") + '<p class="muted small">' + esc(v.qn) + "</p>";
  }
  if (key === "ivbasics") {
    var g = '<svg viewBox="0 0 340 250" role="img" aria-label="' + esc(v.rT + ": " + v.r.join(", ")) + '"><line x1="40" y1="210" x2="320" y2="210" stroke="#BDB6AC"/><line x1="40" y1="210" x2="40" y2="20" stroke="#BDB6AC"/>' +
      '<line x1="60" y1="195" x2="300" y2="40" stroke="#FF5A1F" stroke-dasharray="5 5" stroke-opacity=".6"/>';
    v.r.forEach(function (t, i) { var cx = 70 + i * 74, cy = 188 - i * 46; g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (9 + i * 2) + '" fill="#FF5A1F" fill-opacity="' + (0.35 + i * 0.2) + '"/><text x="' + cx + '" y="' + (cy - 18 - i * 2) + '" fill="#F5F3EE" font-size="12" text-anchor="middle">' + esc(t) + "</text>"; });
    g += '<text x="180" y="236" fill="#BDB6AC" font-size="12" text-anchor="middle">' + esc(v.rx) + ' →</text><text transform="translate(24 115) rotate(-90)" fill="#BDB6AC" font-size="12" text-anchor="middle">' + esc(v.ry) + " →</text></svg>";
    return fig(v.rT, g) + '<p class="muted small">' + esc(v.rn) + "</p>";
  }
  if (key === "ivfees") return tpTool(key, L);
  return "";
}

/* ---------- trading (inside Investing Basics) ---------- */
var TR_KEYS = ["trwhat", "trcalc", "trstudies", "trmargin"];
var TR_DEFAULTS = { trades: 40, size: 1000, fee: 0, spreadPct: 0.1, other: 30, account: 10000 };
var TRX = {
 en: { t: "Your trading costs", ex: "example", mo: "/mo", trades: "Round-trip trades per month", size: "Average amount per trade", fee: "Fee per trade (buy + sell)", spreadPct: "Spread per round trip", other: "Other costs per month (data, software)", account: "Account size",
  note: "Example values only. Check your own broker’s costs.", yearly: "Yearly trading costs", be: "Break-even gain per year", bePct: "Break-even as % of account", per: "Cost per round trip", n: "Trades per year", chart: "Where the yearly cost goes · Based on your inputs", fees: "Fees", spread: "Spread", oth: "Other costs" },
 es: { t: "Tus costos de trading", ex: "ejemplo", mo: "/mes", trades: "Operaciones de ida y vuelta por mes", size: "Monto promedio por operación", fee: "Comisión por operación (compra + venta)", spreadPct: "Diferencial por ida y vuelta", other: "Otros costos por mes (datos, software)", account: "Tamaño de la cuenta",
  note: "Solo valores de ejemplo. Revisa los costos de tu bróker.", yearly: "Costos anuales de trading", be: "Ganancia anual de equilibrio", bePct: "Equilibrio como % de la cuenta", per: "Costo por ida y vuelta", n: "Operaciones por año", chart: "A dónde va el costo anual · Según tus datos", fees: "Comisiones", spread: "Diferencial", oth: "Otros costos" }
};
function trField(k, x, unit) {
  var pre = unit === "$" ? '<span class="pre" aria-hidden="true">$</span>' : "";
  var suf = unit && unit !== "$" ? '<span class="affix" aria-hidden="true">' + esc(unit) + "</span>" : "";
  return '<div class="field"><label for="tr-' + k + '">' + esc(x[k]) + (k !== "account" && k !== "trades" && k !== "size" ? ' <span class="guru-opt">(' + esc(x.ex) + ")</span>" : "") + '</label><div class="inp' + (pre ? " has-pre" : "") + (suf ? " has-suf" : "") + '">' + pre +
    '<input id="tr-' + k + '" name="' + k + '" type="number" inputmode="decimal" min="0" step="' + (unit === "%" ? "0.01" : "1") + '" value="' + TR_DEFAULTS[k] + '">' + suf + "</div></div>";
}
function trTool(L) {
  var x = TRX[L.code === "es" ? "es" : "en"];
  return '<section class="sec glass ds-calc" id="calc" data-tr-calc data-t="' + esc(JSON.stringify(x)) + '" aria-labelledby="tr-calc-h"><h2 id="tr-calc-h" class="accent-h">' + esc(x.t) + '</h2><form class="ds-form" onsubmit="return false" novalidate><div class="ds-fields">' +
    trField("trades", x, x.mo) + trField("size", x, "$") + trField("fee", x, "$") + trField("spreadPct", x, "%") + trField("other", x, "$") + trField("account", x, "$") +
    '</div><p class="muted small fin-note">' + esc(x.note) + '</p></form><div class="ds-out" data-tr-out aria-live="polite"></div><figure class="viz chart" data-tr-chart></figure></section>';
}
var TRV = {
 en: { wT: "Four trading words, simply", w: [["Day trading", "Buy and sell the same thing on the same day."], ["Margin", "Borrowed money from the broker."], ["Options", "A contract with a right to buy or sell by a date."], ["Short selling", "Selling borrowed shares, hoping to rebuy cheaper."]],
  sT: "Reported findings, as each source states them", s: [["SEC", "Calls day trading highly risky for most individual investors."], ["Brazil study, 2019", "Found 97% of people who day traded for more than 300 days lost money."], ["Taiwan study, 2014", "Studied whether some day traders showed lasting skill."]], sn: "Each study covers one market and period. Not a prediction.",
  mT: "Pattern day trader rules: timeline", m: [["Before June 4, 2026", "Old rules: pattern day traders needed at least $25,000 in a margin account."], ["June 4, 2026", "New FINRA intraday margin requirements take effect."], ["Until Oct 20, 2027", "Transition: brokers may still use the old rules."]],
  more: "More on trading", links: [["trcalc", "Trading Costs Calculator"], ["trstudies", "What the Studies Found"], ["trmargin", "Margin and Day Trading Rules"], ["ivtrade", "Trading vs Investing"], ["ivflags", "Trading Guru Red Flags"]] },
 es: { wT: "Cuatro palabras del trading, en simple", w: [["Day trading", "Comprar y vender lo mismo el mismo día."], ["Margen", "Dinero prestado por el bróker."], ["Opciones", "Un contrato con derecho a comprar o vender antes de una fecha."], ["Venta en corto", "Vender acciones prestadas esperando recomprarlas más baratas."]],
  sT: "Hallazgos reportados, como los presenta cada fuente", s: [["SEC", "Califica el day trading como muy riesgoso para la mayoría de los inversionistas individuales."], ["Estudio en Brasil, 2019", "Encontró que el 97% de quienes hicieron day trading por más de 300 días perdieron dinero."], ["Estudio en Taiwán, 2014", "Estudió si algunos day traders mostraban habilidad duradera."]], sn: "Cada estudio cubre un mercado y periodo. No es una predicción.",
  mT: "Reglas del pattern day trader: línea de tiempo", m: [["Antes del 4 de junio de 2026", "Reglas anteriores: los pattern day traders necesitaban al menos $25,000 en una cuenta de margen."], ["4 de junio de 2026", "Entran en vigor los nuevos requisitos de margen intradía de FINRA."], ["Hasta el 20 de oct de 2027", "Transición: los brókers pueden seguir usando las reglas anteriores."]],
  more: "Más sobre trading", links: [["trcalc", "Calculadora de costos de trading"], ["trstudies", "Lo que encontraron los estudios"], ["trmargin", "Margen y reglas de day trading"], ["ivtrade", "Trading vs invertir"], ["ivflags", "Señales de alerta de gurús de trading"]] }
};
function trCards(title, items) {
  return '<section class="sec" data-viz aria-labelledby="trv-h"><h2 id="trv-h" class="accent-h">' + esc(title) + '</h2><ul class="step-cards">' + items.map(function (c, i) {
    return '<li class="glass step-card"><h3>' + esc(c[0]) + '</h3><p>' + esc(c[1]) + "</p></li>"; }).join("") + "</ul></section>";
}
function trLinkList(L, keys, title) {
  var v = TRV[L.code === "es" ? "es" : "en"];
  var items = v.links.filter(function (l) { return !keys || keys.indexOf(l[0]) >= 0; });
  return '<section class="sec tr-more"><h2 class="accent-h">' + esc(title) + '</h2><ul class="g-tool-list">' + items.map(function (l) { return '<li><a class="glass g-tool" href="' + PAGES[l[0]].path + '">' + esc(l[1]) + ' <span aria-hidden="true">→</span></a></li>'; }).join("") + "</ul></section>";
}
function trViz(key, L) {
  var v = TRV[L.code === "es" ? "es" : "en"], h = "";
  if (key === "trwhat") h = trCards(v.wT, v.w) + trLinkList(L, null, v.more);
  if (key === "trstudies") h = trCards(v.sT, v.s) + '<p class="muted small">' + esc(v.sn) + "</p>";
  if (key === "trmargin") h = trCards(v.mT, v.m);
  if (key === "trcalc" || TR_KEYS.indexOf(key) >= 0 && key !== "trwhat") h += trLinkList(L, ["ivflags"], L.code === "es" ? "Señales de alerta" : "Red flags");
  if (key === "ivcalc") h += '<section class="sec tr-sub"><h3 class="soon-h sub-h" id="g-trading">Trading</h3><ul class="g-tool-list">' + v.links.slice(0, 3).concat([v.links[4]]).map(function (l) { return '<li><a class="glass g-tool" href="' + PAGES[l[0]].path + '">' + esc(l[1]) + ' <span aria-hidden="true">→</span></a></li>'; }).join("") + "</ul></section>";
  return h;
}

/* ---------- upsells: results-moment lines, previews, free vs pack ---------- */
var UP_IMG = {
  deal: ["deal-analyzer-example", 1596, 2489, "Deal Analyzer spreadsheet, Example tab: inputs and results for a made-up property, 123 Maple St", "Hoja Deal Analyzer, pestaña Example: datos y resultados de una propiedad inventada, 123 Maple St"],
  lead: ["lead-tracker-example", 1600, 1000, "Lead Tracker spreadsheet, Example tab: six made-up leads with stages and follow-up dates, plus a summary by stage", "Hoja Lead Tracker, pestaña Example: seis prospectos inventados con etapas y fechas de seguimiento, más un resumen por etapa"],
  rent: ["rent-ledger-example", 1600, 1189, "Rent Ledger spreadsheet, Example tab: made-up rent payments and expenses for Unit A and Unit B, with a yearly summary", "Hoja Rent Ledger, pestaña Example: pagos de renta y gastos inventados de Unit A y Unit B, con resumen anual"],
  prod: ["product-scorecard-example", 1600, 1000, "Product Scorecard spreadsheet, Example tab: three made-up products with profit per order, margin and scores", "Hoja Product Scorecard, pestaña Example: tres productos inventados con ganancia por pedido, margen y puntuaciones"],
  side: ["side-hustle-hourly-example", 1600, 1215, "Side Hustle Real Hourly Rate spreadsheet, Example tab: a made-up weekend dog-walking month with costs, hours and real hourly rate", "Hoja Side Hustle Real Hourly Rate, pestaña Example: un mes inventado de paseo de perros con costos, horas y pago real por hora"]
};
var UP_TIER_IMGS = { starter: ["deal"], toolkit: ["deal", "lead"], everything: ["deal", "lead", "rent", "prod", "side"] };
function upPic(k, L, cls, sizes) {
  var m = UP_IMG[k], es = L && L.code === "es", b = "/assets/img/packs/" + m[0];
  return '<img class="' + cls + '" src="' + b + '-800.webp" srcset="' + b + '-800.webp 800w, ' + b + '.webp ' + m[1] + 'w" sizes="' + sizes + '" width="' + m[1] + '" height="' + m[2] + '" alt="' + esc(m[es ? 4 : 3]) + '" loading="lazy" decoding="async">';
}
var UP_LINE = {
  deal: ["starter", "Save this deal and compare several", "Guarda este trato y compara varios", "sheet"],
  brrrr: ["starter", "Save this BRRRR deal and compare several", "Guarda este trato BRRRR y compara varios", "sheet"],
  wholesaling: ["toolkit", "Get due-diligence checklists for deals like this", "Consigue listas de revisión para tratos como este", "sheet"],
  section8: ["everything", "Get rent ledgers and landlord templates", "Consigue libros de renta y plantillas para propietarios", "kitL"],
  fincalc: ["starter", "Put these loan numbers next to the deal math", "Pon estos números del préstamo junto al análisis del trato", "deal"],
  dscalc: ["everything", "Score and compare products before you spend", "Puntúa y compara productos antes de gastar", "kitD"],
  sbcalc: ["everything", "Keep this hourly-rate math in a spreadsheet", "Guarda este cálculo de pago por hora en una hoja", "kitS"]
};
var UP_TIER = { starter: ["Starter", "$2.47", "Inicial"], toolkit: ["Toolkit", "$5.97", "Kit"], everything: ["Everything", "$9.97", "Todo"] };
var UP_WHAT = {
  sheet: ["Ready-made spreadsheet", "Hoja de cálculo lista para usar"],
  deal: ["Ready-made spreadsheet", "Hoja de cálculo lista para usar"],
  kitL: ["Landlord Toolkit", "Landlord Toolkit"],
  kitD: ["Dropshipping Research Kit", "Dropshipping Research Kit"],
  kitS: ["Side Business Kit", "Side Business Kit"]
};
var UP_BTN = ["Get the spreadsheet", "Obtén la hoja"];
function upLine(key, L) {
  var u = UP_LINE[key]; if (!u) return "";
  var es = L.code === "es", t = UP_TIER[u[0]], w = UP_WHAT[u[3]];
  return '<div class="up-call"><div class="up-call-t"><p class="up-call-h">' + esc(u[es ? 2 : 1]) + '</p><p class="up-call-s">' + esc(w[es ? 1 : 0]) + '</p></div>' +
    '<a class="up-call-b" href="/packs/#' + u[0] + '">' + esc(UP_BTN[es ? 1 : 0]) + ' <span aria-hidden="true">→</span></a></div>';
}
function upDisc(L) { return '<p class="disc-small">' + esc(L.ui.disclaimerSmall) + "</p>"; }
var UP_FV = {
  en: { h: "Free calculator vs spreadsheet", free: "Free calculator", sheet: "Spreadsheet", tab: "Compare",
    f: ["One deal at a time", "Nothing is saved", "Needs the web"],
    s: ["Save and compare many deals", "5-year projection", "A filled-in example", "Works offline in Excel or Google Sheets", "Yours to keep"],
    pv: "Previews: Example tabs with made-up numbers", swipe: "Swipe to see more" },
  es: { h: "Calculadora gratis vs hoja de cálculo", free: "Calculadora gratis", sheet: "Hoja de cálculo", tab: "Comparar",
    f: ["Un trato a la vez", "No se guarda nada", "Necesita internet"],
    s: ["Guarda y compara muchos tratos", "Proyección a 5 años", "Un ejemplo ya lleno", "Funciona sin internet en Excel o Google Sheets", "Tuya para siempre"],
    pv: "Vistas previas: pestañas Example con números inventados", swipe: "Desliza para ver más" }
};
function upGallery(tier, L) {
  var v = UP_FV[L.code === "es" ? "es" : "en"];
  return '<div class="up-gal" aria-label="' + esc(v.pv) + '"><ul class="up-strip">' + UP_TIER_IMGS[tier].map(function (k) {
    return '<li><a href="/assets/img/packs/' + UP_IMG[k][0] + '.webp" target="_blank" rel="noopener">' + upPic(k, L, "up-shot", "(max-width: 767px) 70vw, 220px") + "</a></li>";
  }).join("") + '</ul><p class="muted small up-cap">' + esc(v.pv) + "</p></div>";
}
function upCompare(L) {
  var v = UP_FV[L.code === "es" ? "es" : "en"];
  function col(title, items, cls, img) {
    return '<li class="glass up-col ' + cls + '"><p class="up-col-h">' + esc(title) + "</p><ul>" + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" + (img ? upPic("deal", L, "up-col-img", "(max-width: 767px) 70vw, 260px") : "") + "</li>";
  }
  return '<section class="sec up-fv" aria-labelledby="up-fv-h"><h2 id="up-fv-h" class="accent-h">' + esc(v.h) + '</h2><ul class="up-cols">' + col(v.free, v.f, "is-free", false) + col(v.sheet, v.s, "is-sheet", true) + "</ul></section>";
}
function packCard(key, L) {
  var K = L.packs, c = K && K.cards[key];
  if (!c) return "";
  var th = c.img ? '<span class="pack-card-th">' + upPic(c.img, L, "", "(max-width: 767px) calc(100vw - 76px), 1000px") + "</span>" : "";
  return '<aside class="glass pack-card' + (th ? " has-thumb" : "") + '" aria-label="' + esc(K.cardLink) + '">' + th + '<div><p class="pack-card-t">' + esc(c.t) + '</p><p class="pack-card-p">' + esc(c.p) + '</p><p class="muted small">' + esc(K.cardNote) + '</p></div>' +
    '<a class="btn btn-outline btn-sm" href="/packs/#' + esc(c.tier || "") + '">' + esc(K.cardLink) + ' <span aria-hidden="true">→</span></a></aside>';
}
function tracker(L) {
  var u = L.ui2;
  return '<section class="sec glass tracker" id="tracker" aria-labelledby="tracker-h"><h2 id="tracker-h">' + esc(u.trackerTitle) + '</h2><p class="muted">' + esc(u.trackerIntro) + "</p>" +
    '<form class="tracker-form" data-tracker-form novalidate><div class="field"><label for="tr-addr">' + esc(u.trAddress) + '</label><input id="tr-addr" name="addr" maxlength="120" required></div>' +
    '<div class="field"><label for="tr-src">' + esc(u.trSource) + '</label><select id="tr-src" name="src">' + u.trSources.map(function (s, i) { return '<option value="' + i + '">' + esc(s) + "</option>"; }).join("") + "</select></div>" +
    '<div class="field"><label for="tr-notes">' + esc(u.trNotes) + '</label><input id="tr-notes" name="notes" maxlength="200"></div>' +
    '<button type="submit" class="btn btn-accent btn-sm">' + esc(u.trAdd) + "</button></form>" +
    '<div class="tracker-list" data-tracker-list></div></section>';
}
function faqBlock(P) {
  return '<div class="faq">' + P.faq.map(function (f) { return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; }).join("") + "</div>";
}
function guidePage(key, L, EN, langs) {
  var P = L.guides[key], u = L.ui, c = { n: 0, used: {} };
  var h = pagebar(L, key, langs, P.crumb);
  h += '<header class="res-hero"><p class="eyebrow">' + PAGES[key].tags.map(function (t) { return esc(u[t]); }).join(" · ") + "</p><h1>" + esc(P.h1) + '</h1><p class="lead">' + esc(P.lead) + "</p></header>";
  h += heroArt(key, L);
  h += keyPoints(P, L);
  if (P.notice) h += callout(esc(P.notice));
  h += '<div class="guide g-read"><p class="guide-intro">' + terms(P.intro, L, c, EN) + "</p>" + "</div>";
  if (key === "dscalc") h += dropTool(key, L);
  if (key === "fincalc") h += finTool(L);
  if (key === "sbcalc" || key === "ivcalc" || key === "trcalc") h += tpTool(key, L);
  if (key === "trcalc") h += trTool(L);
  if (key !== "dsflags" && key !== "finflags" && key !== "sbflags" && key !== "ivflags") h += '<div class="g-list">' + P.sections.map(function (s, i) {
    var inner = prosecons(s.b, L, c, EN);
    if (key.indexOf("ds") === 0 || key.indexOf("fin") === 0 || TP_KEYS.indexOf(key) >= 0 || TR_KEYS.indexOf(key) >= 0) return '<section class="g-sec g-open" data-tab="' + esc(s.tab || "overview") + '"><h2 class="accent-h">' + esc(s.h) + "</h2>" + inner + "</section>";
    if (key === "sourcing") return '<section class="g-sec g-open"><h2 class="accent-h">' + esc(s.h) + "</h2>" + inner + "</section>";
    if (key === "taxdeeds" && i === 5) return '<section class="g-sec g-open" id="sec-5"><h2 class="accent-h">' + esc(s.h) + "</h2>" + stepCards(L.code === "es" ? TD_STEPS.es : TD_STEPS.en, L, c, EN) + "</section>";
    return '<details class="acc g-acc" id="sec-' + i + '"><summary><span>' + esc(s.h) + '</span></summary><div class="acc-body">' + inner + "</div></details>";
  }).join("") + "</div>";
  if (key !== "dsflags") {} else { /* flags rendered as cards */ }
  if (P.steps) h += '<section class="sec" aria-labelledby="steps-h"><h2 id="steps-h" class="accent-h">' + esc(L.ui2.stepsTitle) + "</h2>" + stepCards(P.steps, L, c, EN) + "</section>";
  h += viz(key, L) + dropViz(key, L) + finViz(key, L) + tpViz(key, L) + trViz(key, L);
  h += interactive(key, L) + (key !== "dscalc" ? dropTool(key, L) : "") + finInteractive(key, L) + (["sbcalc", "ivcalc", "ivfees"].indexOf(key) < 0 ? tpTool(key, L) : "");
  if (key === "sourcing") h += tracker(L);
  h += learn("faq", esc(u.faqTitle), faqBlock(P));
  var used = Object.keys(c.used);
  if (used.length) h += learn("glossary", esc(u.glossaryTitle), glossaryList(L, c, EN, used));
  h += disclaimerBox(L);
  h += sourcesBox(key, L);
  h += packCard(key, L);
  return h;
}
var PACK_CHECKOUT = { starter: "https://whop.com/checkout/plan_GBSJ4PyREMRsv", toolkit: "https://whop.com/checkout/plan_jobNF4eMxGp9J", everything: "https://whop.com/checkout/plan_UMitYOG5diXQz" };
function packsPage(L, langs) {
  var K = L.packs;
  var h = pagebar(L, "packs", langs, null);
  h += '<header class="res-hero"><p class="eyebrow">' + esc(K.priceNote) + "</p><h1>" + esc(K.h1) + '</h1><p class="lead">' + esc(K.lead) + '</p><p class="muted">' + esc(K.intro) + "</p></header>";
  h += heroArt("packs", L);
  if (K.compare) h += '<div class="guru-band"><p>' + esc(K.compare).replace(/(\$97\+|\$2\.47)/g, '<span class="guru-hl">$1</span>') + "</p></div>";
  h += '<ul class="pack-grid">' + K.items.map(function (p) {
    var id = "pk-" + p.id;
    return '<li class="glass pack' + (p.id === "toolkit" ? " is-mid" : "") + '" id="' + esc(p.id) + '"><p class="pack-tag">' + esc(p.tag) + '</p><h2>' + esc(p.name) + '</h2><p class="pack-price">' + esc(p.price) + '</p><p class="muted pack-d">' + esc(p.d) + "</p>" +
      '<h3>' + esc(K.inside) + '</h3><ul class="pack-in">' + p.inside.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" + upGallery(p.id, L) +
      
      '<div class="pack-buy"><a class="btn btn-dark pack-buy-btn" href="' + esc(PACK_CHECKOUT[p.id] || '/packs/') + '">' + esc(K.buy || 'Buy') + ' — ' + esc(p.price) + '</a>' +
      '<p class="muted small">' + esc(K.buyNote || '') + '</p></div></li>';
  }).join("") + "</ul>";
  h += upCompare(L);
  h += '<div class="packs-more"><details class="acc" id="what-not"><summary><span>' + esc(K.notTitle) + '</span></summary><div class="acc-body packs-not"><ul class="packs-not-cols">' + K.items.map(function (p) {
    return '<li><p class="packs-not-h">' + esc(p.name) + '</p><ul class="pack-not">' + p.not.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></li>";
  }).join("") + '</ul></div></details>' +
    '<details class="acc" id="why"><summary><span>' + esc(K.whyH) + '</span></summary><div class="acc-body"><p>' + esc(K.why) + "</p></div></details></div>";
  h += disclaimerBox(L);
  return h;
}

/* Full #app content for a page. state: { v: calculator values, example: index, ctxState, s8 } */
function page(key, L, EN, ctx, langs, state) {
  var kind = PAGES[key].kind, main;
  if (kind === "hub") main = hubPage(L, EN, ctx, langs);
  else if (kind === "legal") main = legalPage(key, L, EN, langs);
  else if (kind === "guide") main = guidePage(key, L, EN, langs);
  else if (kind === "packs") main = packsPage(L, langs);
  else main = toolPage(key, L, EN, ctx, langs, state);
  return header(L, key) + '<main id="main" tabindex="-1"><div class="wrap res">' + main + "</div></main>" + footer(L);
}

/* Initial calculator state for a tool page, from its first example. */
function initialState(key, EN) {
  var P = EN.pages[key]; if (!P || !P.examples) return {};
  var e = P.examples[0];
  var v = {}; for (var k in e.v) v[k] = e.v[k];
  return { v: v, example: 0, ctxState: e.state || e.v.st || "" };
}
function meta(key, L) {
  if (key === "hub") return { title: L.hub.title, desc: L.hub.desc };
  if (PAGES[key].kind === "guide") return { title: L.guides[key].title, desc: L.guides[key].desc };
  if (key === "packs") return { title: L.packs.title, desc: L.packs.desc };
  return { title: L.pages[key].title, desc: L.pages[key].desc };
}

var api = { PAGES: PAGES, FORMS: FORMS, BLANK: BLANK, page: page, results: results, stateBox: stateBox, initialState: initialState, meta: meta, strip: strip, esc: esc, fill: fill, fmt: fmt };
if (typeof module === "object" && module.exports) module.exports = api;
else root.CLRender = api;
})(typeof window !== "undefined" ? window : this);
