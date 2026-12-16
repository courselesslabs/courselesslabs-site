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
    '<li><a href="/resources/">' + esc(u.navResources) + '</a></li><li><a href="/packs/">' + esc(L.ui2.navPacks) + '</a></li><li><a href="/links/">' + esc(u.footerLinks) + '</a></li><li><a href="https://www.instagram.com/courselesslabs/" target="_blank" rel="noopener me">Instagram</a></li>' +
    '<li><a href="/disclaimer/">' + esc(u.footerDisclaimer) + '</a></li><li><a href="/terms/">' + esc(u.footerTerms) + '</a></li><li><a href="/privacy/">' + esc(u.footerPrivacy) + "</a></li></ul>" +
    '<p class="copy">© 2026 Courseless Labs</p></div></footer>';
}
function langSwitch(L, langs) {
  return '<div class="lang" role="group" aria-label="' + esc(L.ui.langLabel) + '">' + langs.map(function (l) {
    return '<button type="button" data-lang="' + l.code + '" lang="' + l.code + '" aria-pressed="' + (l.code === L.code) + '" title="' + esc(l.name) + '"><span aria-hidden="true">' + l.code.toUpperCase() + '</span><span class="sr-only">' + esc(l.name) + "</span></button>";
  }).join("") + "</div>";
}
function pagebar(L, key, langs, crumb) {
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
  return out + '<p class="disc-small">' + esc(U.disclaimerSmall) + "</p>";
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
  out += '<p class="r-source">' + esc(fill(R.s8Source, { fy: x.fy || 2027, start: (x.fy || 2027) - 1 })) + ' <a href="https://www.huduser.gov/portal/datasets/fmr.html" target="_blank" rel="noopener">huduser.gov</a></p>';
  return out + '<p class="disc-small">' + esc(U.disclaimerSmall) + "</p>";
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
  return '<div id="glossary"><p class="muted">' + esc(L.ui.glossaryIntro) + '</p><dl class="gloss">' +
    list.map(function (x) { return '<div id="g-' + x[0] + '"><dt>' + esc(x[1].t) + "</dt><dd>" + esc(x[1].d) + "</dd></div>"; }).join("") + "</dl></div>";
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
  h += keyPoints(P, L);
  if (P.notice) h += callout(terms(P.notice, L, c, EN));
  h += '<section class="sec calc-sec" id="calc" aria-labelledby="calc-h"><h2 id="calc-h" class="sr-only">' + esc(u.calcTitle) + '</h2>' +
    '<div class="tool-actions"><div class="ex-chips" role="group" aria-label="' + esc(u.examplesTitle) + '">' + P.examples.map(function (e, i) {
      return '<button type="button" class="chip" data-example="' + i + '" aria-pressed="' + (state.example === i) + '">' + esc(fill(u.exampleChip, { name: e.name })) + "</button>";
    }).join("") + '</div><button type="button" class="btn btn-outline btn-sm" id="try-mine">' + esc(u.tryMine) + '</button></div>' +
    '<p class="sr-only" id="calc-status" role="status" aria-live="polite"></p>' +
    '<div class="calc">' +
    (key === "section8" ? s8form(L, state.v, ctx) : form(key, L, state.v)) +
    '<div class="glass results" id="results" aria-labelledby="res-h"><h3 class="r-title" id="res-h">' + esc(u.resultsTitle) + '</h3><div id="results-body">' + results(key, L, state.v, state.s8) + "</div></div></div></section>";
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
  h += packCard(key, L);
  return h;
}

function hubCard(L, key, img) {
  var cd = L.hub.cards[key], u = L.ui;
  return '<li><a class="glass hub-card" href="' + PAGES[key].path + '">' +
    (img ? '<img class="hub-img" src="/images/res-icon-' + key + '.webp" width="192" height="192" alt="" loading="lazy" decoding="async">' : '<span class="hub-img hub-ico" aria-hidden="true">' + icon({ sourcing: "search", llc: "shield", taxdeeds: "gavel" }[key] || "doc") + "</span>") +
    '<div class="hub-txt"><h3>' + esc(cd.t) + '&nbsp;<span class="hub-go" aria-hidden="true">→</span></h3>' + (cd.d ? '<p class="hub-d">' + esc(cd.d) + '</p>' : "") +
    '<span class="hub-tag">' + esc(PAGES[key].kind === "tool" ? (L.ui2.hubCalc || "") : (L.ui2.hubGuide || "")) + "</span></div></a></li>";
}
function soonCard(L, key) {
  var cd = L.hub.cards[key];
  return '<li><div class="glass hub-card is-soon"><div><h4>' + esc(cd.t) + '</h4><span class="soon-tag" aria-hidden="true">' + esc(L.ui.soonTag) + '</span><span class="sr-only"> · ' + esc(L.ui.comingSoon) + "</span></div></div></li>";
}
var NICHES = [
  { id: "realestate", live: ["deal", "brrrr", "wholesaling", "section8", "sourcing", "llc", "taxdeeds"], soon: [] },
  { id: "financing", live: [], soon: ["mortgage", "credit", "ratesbasic"], chart: true },
  { id: "dropshipping", live: [], soon: ["dsbasics", "dsproducts", "dsmargins"] },
  { id: "sidebusiness", live: [], soon: ["sideideas", "sidecosts"] },
  { id: "basics", live: [], soon: ["budget", "compound", "risk"] }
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
  h += '<div class="chips" role="group" aria-label="' + esc(H.filterLabel) + '"><button type="button" class="chip" data-niche="all" aria-pressed="true">' + esc(H.all) + "</button>" +
    NICHES.map(function (n) { return '<button type="button" class="chip" data-niche="' + n.id + '" aria-pressed="false">' + esc(H.niches[n.id]) + "</button>"; }).join("") + "</div>";
  NICHES.forEach(function (n) {
    h += '<section class="sec niche" data-niche-sec="' + n.id + '" aria-labelledby="g-' + n.id + '"><h2 id="g-' + n.id + '">' + esc(H.niches[n.id]) + "</h2>";
    if (n.chart) h += '<div class="glass rates" data-rates data-chart-lang="' + esc(L.code) + '"></div>';
    if (n.live.length) h += '<ul class="hub-grid is-live">' + n.live.map(function (k) { return hubCard(L, k, ["deal", "brrrr", "wholesaling", "section8"].indexOf(k) >= 0); }).join("") + "</ul>";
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
    P.keyPoints.map(function (k) { return "<li>" + RICON.check + "<span>" + esc(k) + "</span></li>"; }).join("") + "</ul></aside>";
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

/* ---------- resources-v2: guide pages, packs, soft pack card ---------- */
function packCard(key, L) {
  var K = L.packs, c = K && K.cards[key];
  if (!c) return "";
  return '<aside class="glass pack-card" aria-label="' + esc(K.cardLink) + '"><div><p class="pack-card-t">' + esc(c.t) + '</p><p class="pack-card-p">' + esc(c.p) + '</p><p class="muted small">' + esc(K.cardNote) + '</p></div>' +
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
  h += keyPoints(P, L);
  if (P.notice) h += callout(esc(P.notice));
  h += '<div class="guide g-read"><p class="guide-intro">' + terms(P.intro, L, c, EN) + "</p>" + "</div>";
  h += '<div class="g-list">' + P.sections.map(function (s, i) {
    var inner = prosecons(s.b, L, c, EN);
    if (key === "sourcing") return '<section class="g-sec g-open"><h2 class="accent-h">' + esc(s.h) + "</h2>" + inner + "</section>";
    return '<details class="acc g-acc" id="sec-' + i + '"><summary><span>' + esc(s.h) + '</span></summary><div class="acc-body">' + inner + "</div></details>";
  }).join("") + "</div>";
  if (P.steps) h += '<section class="sec" aria-labelledby="steps-h"><h2 id="steps-h" class="accent-h">' + esc(L.ui2.stepsTitle) + "</h2>" + stepCards(P.steps, L, c, EN) + "</section>";
  if (key === "sourcing") h += tracker(L);
  h += learn("faq", esc(u.faqTitle), faqBlock(P));
  var used = Object.keys(c.used);
  if (used.length) h += learn("glossary", esc(u.glossaryTitle), glossaryList(L, c, EN, used));
  h += disclaimerBox(L);
  h += packCard(key, L);
  return h;
}
function packsPage(L, langs) {
  var K = L.packs;
  var h = pagebar(L, "packs", langs, null);
  h += '<header class="res-hero"><p class="eyebrow">' + esc(K.priceNote) + "</p><h1>" + esc(K.h1) + '</h1><p class="lead">' + esc(K.lead) + '</p><p class="muted">' + esc(K.intro) + "</p></header>";
  if (K.compare) h += '<div class="guru-band"><p>' + esc(K.compare).replace(/(\$97\+|\$2\.47)/g, '<span class="guru-hl">$1</span>') + "</p></div>";
  h += '<ul class="pack-grid">' + K.items.map(function (p) {
    var id = "pk-" + p.id;
    return '<li class="glass pack' + (p.id === "toolkit" ? " is-mid" : "") + '" id="' + esc(p.id) + '"><p class="pack-tag">' + esc(p.tag) + '</p><h2>' + esc(p.name) + '</h2><p class="pack-price">' + esc(p.price) + '</p><p class="muted pack-d">' + esc(p.d) + "</p>" +
      '<h3>' + esc(K.inside) + '</h3><ul class="pack-in">' + p.inside.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
      
      '<form class="pack-notify" data-notify data-pack="' + esc(p.name) + '" novalidate>' +
      '<p class="pack-soon">' + esc(K.notify) + "</p>" +
      '<label for="' + id + '">' + esc(K.emailLabel) + ' <span class="guru-opt">' + esc(K.emailOpt) + "</span></label>" +
      '<div class="pack-row"><input id="' + id + '" name="email" type="email" inputmode="email" autocomplete="email" maxlength="200" aria-describedby="' + id + '-help ' + id + '-err"><button type="submit" class="btn btn-outline btn-sm">' + esc(K.send) + "</button></div>" +
      '<p class="muted small" id="' + id + '-help">' + esc(K.emailHelp) + '</p><p class="guru-err" id="' + id + '-err" hidden>' + esc(K.errEmail) + '</p>' +
      '<input type="text" name="_honey" class="guru-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<p class="guru-msg" role="status" aria-live="polite"></p></form></li>';
  }).join("") + "</ul>";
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
