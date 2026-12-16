/* Courseless Labs resources: browser runtime.
   Language switching, glossary popovers, examples, calculators, state context and HUD data lookups.
   Nothing typed into a calculator is stored or sent anywhere. Only the language choice is saved (localStorage "cl-lang"). */
(function () {
"use strict";
var VER = (function () { var c = document.currentScript; var m = c && c.src.match(/\?v=[\w-]+/); return m ? m[0] : ""; })();
var LANGS = [{ code: "en", name: "English" }, { code: "es", name: "Español" }]; // add a language: add it here and create i18n/<code>.js
var KEY = document.body.getAttribute("data-page");
var R = window.CLRender, C = window.CLCalc, I = window.CL_I18N = window.CL_I18N || {};
var EN = I.en, L = EN;
var app = document.getElementById("app");
var states = null, fmrCache = {}, zipCache = {};
var state = R.initialState(KEY, EN);
if (KEY === "section8") state.s8 = { status: "loading" };

function storedLang() { try { return localStorage.getItem("cl-lang"); } catch (e) { return null; } }
function saveLang(c) { try { localStorage.setItem("cl-lang", c); } catch (e) {} }
function loadLang(code, cb) {
  if (I[code]) return cb();
  var s = document.createElement("script");
  s.src = "/resources/i18n/" + code + ".js" + VER;
  s.onload = cb; s.onerror = function () { cb(); };
  document.head.appendChild(s);
}
function getJSON(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }

/* ---------- hub niche filter ---------- */
var niche = "all";
function applyNiche() {
  Array.prototype.forEach.call(app.querySelectorAll("[data-niche]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-niche") === niche)); });
  Array.prototype.forEach.call(app.querySelectorAll("[data-niche-sec]"), function (sec) { sec.hidden = !(niche === "all" || sec.getAttribute("data-niche-sec") === niche); });
}

/* ---------- render ---------- */
function ctx() { return { states: states }; }
var openLearn = {};
function renderAll(focusSel) {
  Array.prototype.forEach.call(app.querySelectorAll("details.learn, details.acc"), function (d) { openLearn[d.id] = d.open; });
  app.innerHTML = R.page(KEY, L, EN, ctx(), LANGS, state);
  Array.prototype.forEach.call(app.querySelectorAll("details.learn, details.acc"), function (d) { if (openLearn[d.id]) d.open = true; });
  applyNiche();
  if (window.CLChart) window.CLChart.mount();
  document.documentElement.lang = L.code;
  document.documentElement.classList.remove("i18n-pending");
  var m = R.meta(KEY, L); document.title = m.title;
  var d = document.querySelector('meta[name="description"]'); if (d) d.setAttribute("content", m.desc);
  bind();
  if (KEY === "section8") s8Places();
  if (focusSel) { var f = app.querySelector(focusSel); if (f) f.focus(); }
}
function renderResults() {
  var b = document.getElementById("results-body");
  if (b) b.innerHTML = R.results(KEY, L, state.v, state.s8);
}
function renderState() {
  var host = document.getElementById("area"); if (!host) return;
  var tmp = document.createElement("div"); tmp.innerHTML = R.stateBox(KEY, L, ctx(), state.ctxState);
  host.replaceWith(tmp.firstChild);
  bindState();
}

/* ---------- glossary popovers (click, tap, Enter/Space; Escape or outside click closes) ---------- */
function closeTerms(except) {
  Array.prototype.forEach.call(app.querySelectorAll('.term[aria-expanded="true"]'), function (b) {
    if (b === except) return;
    b.setAttribute("aria-expanded", "false");
    var p = document.getElementById(b.getAttribute("aria-controls")); if (p) p.hidden = true;
  });
}
function placePop(p) {
  p.style.left = "0px";
  var r = p.getBoundingClientRect(), vw = document.documentElement.clientWidth, pad = 12;
  if (r.right > vw - pad) p.style.left = (vw - pad - r.right) + "px";
  r = p.getBoundingClientRect();
  if (r.left < pad) p.style.left = (parseFloat(p.style.left) + pad - r.left) + "px";
}
document.addEventListener("click", function (e) {
  var t = e.target.closest && e.target.closest(".term");
  if (t) {
    var open = t.getAttribute("aria-expanded") === "true";
    closeTerms(t);
    t.setAttribute("aria-expanded", String(!open));
    var p = document.getElementById(t.getAttribute("aria-controls"));
    if (p) { p.hidden = open; if (!open) placePop(p); }
    return;
  }
  if (!(e.target.closest && e.target.closest(".term-pop"))) closeTerms();
});
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var t = document.activeElement && document.activeElement.closest && document.activeElement.closest(".term-wrap");
  closeTerms();
  if (t) t.querySelector(".term").focus();
});

/* ---------- binding ---------- */
function status(msg) { var s = document.getElementById("calc-status"); if (s) { s.textContent = ""; setTimeout(function () { s.textContent = msg; }, 30); } }
function bind() {
  Array.prototype.forEach.call(app.querySelectorAll("[data-niche]"), function (b) {
    b.addEventListener("click", function () { niche = b.getAttribute("data-niche"); applyNiche(); });
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-lang]"), function (b) {
    b.addEventListener("click", function () {
      var code = b.getAttribute("data-lang"); if (code === L.code) return;
      saveLang(code);
      loadLang(code, function () { L = I[code] || EN; renderAll('[data-lang="' + code + '"]'); });
    });
  });
  if (!R.PAGES[KEY] || R.PAGES[KEY].kind !== "tool") return;
  Array.prototype.forEach.call(app.querySelectorAll("[data-example]"), function (b) {
    b.addEventListener("click", function () { loadExample(Number(b.getAttribute("data-example"))); });
  });
  var tm = document.getElementById("try-mine");
  if (tm) tm.addEventListener("click", tryMine);
  if (KEY === "section8") bindS8();
  else Array.prototype.forEach.call(app.querySelectorAll(".calc-form input"), function (inp) {
    inp.addEventListener("input", function () { state.v[inp.name] = inp.value; state.example = -1; markExamples(); renderResults(); });
  });
  bindState();
}
function markExamples() { Array.prototype.forEach.call(app.querySelectorAll("[data-example]"), function (b) { b.setAttribute("aria-pressed", String(Number(b.getAttribute("data-example")) === state.example)); }); }
function setFormValues() {
  Array.prototype.forEach.call(app.querySelectorAll(".calc-form [name]"), function (el) { var v = state.v[el.name]; if (el.tagName !== "SELECT") el.value = v == null ? "" : v; });
}
function loadExample(i) {
  var e = EN.pages[KEY].examples[i]; if (!e) return;
  state.v = {}; for (var k in e.v) state.v[k] = e.v[k];
  state.example = i;
  var st = e.state || e.v.st;
  if (st) { state.ctxState = st; renderState(); }
  markExamples();
  if (KEY === "section8") { syncS8Form(); s8Update(); }
  else { setFormValues(); renderResults(); }
  status(R.fill(L.ui.loaded, { name: L.pages[KEY].examples[i].name }));
  var calc = document.getElementById("calc"); if (calc) calc.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}
function tryMine() {
  var b = R.BLANK[KEY]; state.v = {}; for (var k in b) state.v[k] = b[k];
  state.example = -1; markExamples();
  if (KEY === "section8") { state.s8 = {}; syncS8Form(); renderResults(); }
  else { setFormValues(); renderResults(); }
  status(L.ui.tryMineDone);
  var first = app.querySelector(".calc-form input, .calc-form select");
  var calc = document.getElementById("calc"); if (calc) calc.scrollIntoView({ block: "start" });
  if (first) first.focus({ preventScroll: true });
}

/* ---------- state context (ACS) ---------- */
function bindState() {
  var sel = document.getElementById("ctx-st");
  if (sel) sel.addEventListener("change", function () { state.ctxState = sel.value; renderState(); var s2 = document.getElementById("ctx-st"); if (s2) s2.focus(); });
  var use = document.getElementById("use-tax");
  if (use) use.addEventListener("click", function () {
    var s = states && states.states[state.ctxState]; if (!s) return;
    var price = Number(state.v.price) || 0;
    if (!price) { status(L.ui.needPrice); var pi = document.getElementById("f-price"); if (pi) pi.focus(); return; }
    var amt = Math.round(price * s.taxRate / 100);
    state.v.taxesYear = amt; state.example = -1; markExamples();
    var inp = document.getElementById("f-taxesYear"); if (inp) inp.value = amt;
    renderResults();
    var F = R.fmt(L);
    status(R.fill(L.ui.usedTaxRate, { amount: F.money(amt), rate: F.pct2(s.taxRate) }));
  });
}

/* ---------- Section 8: HUD FMR lookups ---------- */
function s8Data(st) {
  if (fmrCache[st]) return Promise.resolve(fmrCache[st]);
  return getJSON("/resources/data/fmr/" + st + ".json").then(function (d) { fmrCache[st] = d; return d; });
}
function zipData(zip) {
  var p = zip.slice(0, 2);
  if (zipCache[p] !== undefined) return Promise.resolve(zipCache[p]);
  return fetch("/resources/data/zip/" + p + ".json").then(function (r) { if (r.status === 404) return null; if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) { zipCache[p] = d; return d; });
}
function s8Places() {
  var sel = document.getElementById("f-place"); if (!sel) return;
  var st = state.v.st;
  if (!st) { sel.disabled = true; sel.innerHTML = '<option value="">—</option>'; return; }
  s8Data(st).then(function (d) {
    var cur = state.v.place;
    sel.innerHTML = '<option value="">—</option>' + d.places.map(function (p) { return '<option value="' + R.esc(p[0]) + '"' + (p[0] === cur ? " selected" : "") + ">" + R.esc(p[0]) + "</option>"; }).join("");
    sel.disabled = false;
  }).catch(function () {});
}
function syncS8Form() {
  var f = function (id) { return document.getElementById(id); };
  if (f("f-st")) f("f-st").value = state.v.st || "";
  if (f("f-zip")) f("f-zip").value = state.v.zip || "";
  if (f("f-beds")) f("f-beds").value = String(state.v.beds == null ? 2 : state.v.beds);
  if (f("f-costs")) f("f-costs").value = state.v.costs == null ? "" : state.v.costs;
  s8Places();
}
function s8Update() {
  var v = state.v;
  if (v.zip) {
    if (!/^\d{5}$/.test(v.zip)) { state.s8 = { status: "zipbad" }; return renderResults(); }
    state.s8 = { status: "loading" }; renderResults();
    return zipData(v.zip).then(function (d) {
      var hits = d && d.z[v.zip];
      if (!hits) { state.s8 = { status: "zipnotfound" }; return renderResults(); }
      var h = hits[0], a = d.areas[h[0]];
      state.s8 = { zip: v.zip, fy: d.fy, safmr: h.slice(1), multi: hits.length > 1, area: { name: a[0], fmr: a.length > 1 ? a.slice(1) : null } };
      renderResults();
    }).catch(function () { state.s8 = { status: "error" }; renderResults(); });
  }
  if (!v.st || !v.place) { state.s8 = {}; return renderResults(); }
  state.s8 = { status: "loading" }; renderResults();
  return s8Data(v.st).then(function (d) {
    var p = d.places.filter(function (x) { return x[0] === v.place; })[0];
    if (!p) { state.s8 = {}; return renderResults(); }
    var a = d.areas[p[1]];
    state.s8 = { fy: d.fy, area: { name: a[0] + (a[0].indexOf(v.place.split(",")[0]) === -1 ? " (" + v.place + ")" : ""), fmr: a.slice(2) } };
    renderResults();
  }).catch(function () { state.s8 = { status: "error" }; renderResults(); });
}
function bindS8() {
  var st = document.getElementById("f-st"), pl = document.getElementById("f-place"), zip = document.getElementById("f-zip"), go = document.getElementById("zip-go"), beds = document.getElementById("f-beds"), costs = document.getElementById("f-costs");
  var touched = function () { state.example = -1; markExamples(); };
  st.addEventListener("change", function () { touched(); state.v.st = st.value; state.v.place = ""; state.v.zip = ""; zip.value = ""; s8Places(); if (st.value) { state.ctxState = st.value; renderState(); } s8Update(); });
  pl.addEventListener("change", function () { touched(); state.v.place = pl.value; state.v.zip = ""; zip.value = ""; s8Update(); });
  var doZip = function () { touched(); state.v.zip = zip.value.trim(); s8Update(); };
  go.addEventListener("click", doZip);
  zip.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); doZip(); } });
  beds.addEventListener("change", function () { touched(); state.v.beds = Number(beds.value); renderResults(); });
  costs.addEventListener("input", function () { touched(); state.v.costs = costs.value; renderResults(); });
}

/* ---------- start ---------- */
var want = storedLang();
if (!want || !LANGS.some(function (l) { return l.code === want; })) want = "en";
getJSON("/resources/data/states.json").then(function (d) { states = d; }).catch(function () {}).then(function () {
  loadLang(want, function () {
    L = I[want] || EN;
    renderAll();
    if (KEY === "section8") s8Update();
  });
});
})();
