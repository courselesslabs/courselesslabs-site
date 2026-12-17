/* Courseless Labs: mobile-only tabs + swipe rows (below 768px). Without JS, all content shows. */
(function () {
"use strict";
var app = document.getElementById("app");
if (!app) return;
var KEY = document.body.getAttribute("data-page");
var mq = window.matchMedia("(max-width: 767px)");
var TABPAGES = ["sourcing", "llc", "taxdeeds", "dscalc", "dsbasics", "dsproducts", "dsmargins", "dsflags", "fincalc", "finbasics", "fintypes", "finopm", "finflags", "sbcalc", "sbbasics", "sbtaxes", "sbvalidate", "sbflags", "ivcalc", "ivbasics", "ivtrade", "ivfees", "ivflags", "trwhat", "trcalc", "trstudies", "trmargin", "deal", "brrrr", "wholesaling", "section8"];
var ORDER = ["overview", "tool", "steps", "risks", "faq"];
var LBL = { en: { overview: "Overview", tool: "Tool", steps: "Steps", risks: "Risks", faq: "FAQ", tabs: "Page sections" },
            es: { overview: "Resumen", tool: "Herramienta", steps: "Pasos", risks: "Riesgos", faq: "Preguntas", tabs: "Secciones" } };
var RISK = { llc: [1, 2, 3, 5], taxdeeds: [2, 3, 4] };
var active = null, built = false;

function isTool() { return ["deal", "brrrr", "wholesaling", "section8"].indexOf(KEY) >= 0; }
function lang() { return document.documentElement.lang === "es" ? "es" : "en"; }

/* Assign each movable block to a tab. Returns array of [node, tab] or null. */
function plan(root) {
  var out = [], kids = Array.prototype.slice.call(root.children), ok = false;
  function add(n, t) { out.push([n, t]); }
  if (!isTool()) {
    kids.forEach(function (n) {
      if (n.matches(".flag-cards")) add(n, "risks");
      else if (n.matches(".callout, .guide, [data-ix], [data-viz]")) add(n, "overview");
      else if (n.matches(".g-list")) {
        Array.prototype.forEach.call(n.children, function (s, i) {
          var t = "overview";
          if (RISK[KEY] && RISK[KEY].indexOf(i) >= 0) t = "risks";
          if (KEY === "taxdeeds" && i === 5) t = "steps";
          if (s.getAttribute("data-tab")) t = s.getAttribute("data-tab");
          add(s, t);
        });
        n.setAttribute("data-mholder", "");
      } else if (n.matches("#tracker, [data-ds-calc], [data-ds-score], [data-ds-pitch], [data-fin-calc], [data-fin-lev], [data-fin-pitch], [data-tp-calc], [data-tp-check], [data-tr-calc]")) add(n, "tool");
      else if (n.matches(".flag-cards")) add(n, "risks");
      else if (n.matches("section[aria-labelledby='steps-h']")) add(n, "steps");
      else if (n.matches("#faq, #glossary")) add(n, "faq");
    });
  } else {
    kids.forEach(function (n) {
      if (n.matches(".callout")) add(n, "overview");
      else if (n.matches("#calc")) add(n, "tool");
      else if (n.matches(".learn-list")) {
        Array.prototype.forEach.call(n.children, function (d) {
          if (d.id === "how") add(d, "steps");
          else if (d.id === "guide") {
            var fh = d.querySelector(".faq-h"), fq = d.querySelector(".faq");
            add(d, "overview");
            if (fh) add(fh, "faq");
            if (fq) add(fq, "faq");
          } else if (d.id === "glossary") add(d, "faq");
          else add(d, "overview");
        });
        n.setAttribute("data-mholder", "");
      } else if (n.matches("[data-viz]")) add(n, "overview");
      else if (n.matches("[data-ix]")) add(n, "steps");
    });
  }
  out.forEach(function (x) { if (x[1] !== "overview") ok = true; });
  return ok ? out : null;
}

function build() {
  var root = app.querySelector(".wrap.res");
  if (!root || TABPAGES.indexOf(KEY) < 0 || !root.querySelector(".keypoints")) return;
  var items = plan(root);
  if (!items) return;
  // remember original positions
  Array.prototype.forEach.call(root.querySelectorAll("*"), function (n, i) { n.__ord = i; });
  var tabs = ORDER.filter(function (t) { return items.some(function (x) { return x[1] === t; }); });
  var lb = LBL[lang()];
  var bar = document.createElement("div");
  bar.className = "mtabbar"; bar.setAttribute("role", "tablist"); bar.setAttribute("aria-label", lb.tabs);
  var panels = {};
  tabs.forEach(function (t) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "mtab"; b.id = "tab-" + t; b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", "mpanel-" + t); b.setAttribute("data-tab", t); b.textContent = lb[t];
    bar.appendChild(b);
    var p = document.createElement("div");
    p.className = "mpanel"; p.id = "mpanel-" + t; p.setAttribute("data-panel", t); p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", "tab-" + t); p.tabIndex = 0;
    panels[t] = p;
  });
  var kp = root.querySelector(".keypoints");
  var anchor = kp.nextElementSibling && kp.nextElementSibling.matches(".callout") && isTool() ? kp.nextElementSibling : kp;
  // keep callout in overview for guides; for tools callout goes to overview too, bar goes after keypoints
  anchor = kp;
  anchor.after(bar);
  var last = bar;
  tabs.forEach(function (t) { last.after(panels[t]); last = panels[t]; });
  items.forEach(function (x) { panels[x[1]].appendChild(x[0]); });
  root.classList.add("mtabs-on");
  built = true;
  bar.addEventListener("click", function (e) {
    var b = e.target.closest("[role=tab]"); if (!b) return;
    select(b.getAttribute("data-tab"), true);
  });
  bar.addEventListener("keydown", function (e) {
    var bs = Array.prototype.slice.call(bar.querySelectorAll("[role=tab]")), i = bs.indexOf(document.activeElement);
    if (i < 0) return;
    var j = e.key === "ArrowRight" ? (i + 1) % bs.length : e.key === "ArrowLeft" ? (i - 1 + bs.length) % bs.length : e.key === "Home" ? 0 : e.key === "End" ? bs.length - 1 : -1;
    if (j < 0) return;
    e.preventDefault(); bs[j].focus(); select(bs[j].getAttribute("data-tab"), true);
  });
  var want = tabForHash(location.hash, root);
  select(want || (active && panels[active] ? active : tabs[0]), false);
}
function tabForHash(h, root) {
  root = root || app.querySelector(".wrap.res.mtabs-on"); if (!root) return null;
  h = (h || "").replace(/^#/, ""); if (!h) return null;
  if (ORDER.indexOf(h) >= 0 && root.querySelector('.mpanel[data-panel="' + h + '"]')) return h;
  var el = document.getElementById(h); if (!el) return null;
  var p = el.closest(".mpanel"); return p ? p.getAttribute("data-panel") : null;
}
function select(t, push) {
  var root = app.querySelector(".wrap.res.mtabs-on"); if (!root) return;
  var panel = root.querySelector('.mpanel[data-panel="' + t + '"]'); if (!panel || !panel.classList.contains("mpanel")) return;
  active = t;
  Array.prototype.forEach.call(root.querySelectorAll(".mtabbar [role=tab]"), function (b) {
    var on = b.getAttribute("data-tab") === t;
    b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1;
  });
  Array.prototype.forEach.call(root.querySelectorAll(".mpanel"), function (p) { p.hidden = p.getAttribute("data-panel") !== t; });
  if (push && history.replaceState) history.replaceState(null, "", "#" + t);
  dots();
}
function teardown() {
  var root = app.querySelector(".wrap.res.mtabs-on"); if (!root) { built = false; return; }
  var moved = [];
  Array.prototype.forEach.call(root.querySelectorAll(".mpanel *"), function (n) { if (n.__ord != null && n.parentNode.closest && direct(n)) moved.push(n); });
  // restore: nodes that were direct children or inside holders
  var holders = {};
  Array.prototype.forEach.call(root.querySelectorAll("[data-mholder]"), function (h) { holders[h.className] = h; });
  root.querySelectorAll(".mpanel").forEach(function (p) {
    Array.prototype.slice.call(p.children).forEach(function (n) {
      if (n.matches(".faq-h, .faq") && isTool()) { var g = root.querySelector("#guide .learn-body") || document.querySelector("#guide .learn-body"); if (g) g.appendChild(n); return; }
      if (n.matches(".g-sec, .g-acc")) { var gl = root.querySelector(".g-list"); if (gl) gl.appendChild(n); return; }
      if (n.matches("details.learn") && isTool()) { var ll = root.querySelector(".learn-list"); if (ll) ll.appendChild(n); return; }
      root.appendChild(n);
    });
  });
  // order top-level children by remembered order
  var top = Array.prototype.slice.call(root.children).filter(function (n) { return !n.matches(".mtabbar, .mpanel"); });
  top.sort(function (a, b) { return (a.__ord || 0) - (b.__ord || 0); });
  top.forEach(function (n) { root.appendChild(n); });
  [".g-list", ".learn-list", "#guide .learn-body"].forEach(function (s) {
    var h = root.querySelector(s); if (!h) return;
    var c = Array.prototype.slice.call(h.children); c.sort(function (a, b) { return (a.__ord || 0) - (b.__ord || 0); }); c.forEach(function (n) { h.appendChild(n); });
  });
  root.querySelectorAll(".mtabbar, .mpanel").forEach(function (n) { n.remove(); });
  root.querySelectorAll("[data-mholder]").forEach(function (n) { n.removeAttribute("data-mholder"); });
  root.classList.remove("mtabs-on");
  built = false;
}
function direct() { return true; }

/* ---- swipe dots ---- */
function dots() {
  if (!mq.matches) { app.querySelectorAll(".swipe-dots").forEach(function (d) { d.remove(); }); return; }
  app.querySelectorAll(".step-cards, .pc, .pack-grid, .flag-cards").forEach(function (row) {
    var d = row.nextElementSibling && row.nextElementSibling.classList.contains("swipe-dots") ? row.nextElementSibling : null;
    var n = row.children.length;
    if (!d) {
      d = document.createElement("div"); d.className = "swipe-dots"; d.setAttribute("aria-hidden", "true");
      for (var i = 0; i < n; i++) d.appendChild(document.createElement("span"));
      row.after(d);
      row.addEventListener("scroll", function () { paint(row, d); }, { passive: true });
    }
    paint(row, d);
  });
}
function paint(row, d) {
  var mid = row.scrollLeft + row.clientWidth / 2, best = 0, bd = 1e9;
  Array.prototype.forEach.call(row.children, function (c, i) {
    var cc = c.offsetLeft - row.offsetLeft + c.offsetWidth / 2, dd = Math.abs(cc - mid);
    if (dd < bd) { bd = dd; best = i; }
  });
  Array.prototype.forEach.call(d.children, function (s, i) { s.className = i === best ? "on" : ""; });
}
function centerPacks() {
  var row = app.querySelector(".pack-grid"), mid = app.querySelector(".pack.is-mid");
  if (!mq.matches || !row || !mid || row.__centered) return;
  row.__centered = true;
  row.scrollLeft = mid.offsetLeft - row.offsetLeft - (row.clientWidth - mid.offsetWidth) / 2;
}

function refresh() {
  if (mq.matches) { if (!app.querySelector(".mtabs-on")) build(); }
  else teardown();
  dots(); centerPacks();
}
var pending = false;
new MutationObserver(function () {
  if (pending) return; pending = true;
  setTimeout(function () { pending = false; if (!app.querySelector(".mtabs-on") || !mq.matches) refresh(); else { dots(); } }, 0);
}).observe(app, { childList: true });
window.addEventListener("hashchange", function () {
  if (!mq.matches) return;
  var t = tabForHash(location.hash); if (!t) return;
  select(t, false);
  var el = document.getElementById(location.hash.slice(1));
  if (el && el.tagName === "DETAILS") el.open = true;
  var bar = app.querySelector(".mtabbar"); if (bar && ORDER.indexOf(location.hash.slice(1)) < 0) bar.scrollIntoView({ block: "start" });
});
if (mq.addEventListener) mq.addEventListener("change", refresh); else mq.addListener(refresh);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", refresh); else refresh();
window.addEventListener("load", function () { refresh(); var t = mq.matches && tabForHash(location.hash); if (t && location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el && el.tagName === "DETAILS") el.open = true; } });
})();

/* ---------- interactives (saved in localStorage, no email) ---------- */
(function () {
"use strict";
var app = document.getElementById("app"); if (!app) return;
function lang() { return document.documentElement.lang === "es" ? "es" : "en"; }
var T = {
 en: { ok: "No red flags in your answers. Still confirm title, redemption and costs with a title company or attorney before bidding.", warn: "Pause on: {list}. Research these, or price them in, before bidding.",
  flags: ["title and other liens", "occupancy", "redemption rules", "repairs and condition"], done: "{n} of {t} done",
  a: "Many rental owners consider an LLC to keep the rental separate from their own finances. It isn’t a substitute for insurance.", b: "If you don’t own a rental, an LLC may not be relevant yet.",
  ins: "Insurance usually comes first, so ask an insurance agent about coverage.", mort: "A mortgage can have a due-on-sale clause, so ask your lender in writing.", cost: "Fees and filings are part of keeping an LLC, so weigh the cost.", end: "Talk to a CPA or attorney before forming an LLC or moving a property into one.",
  ch: ["Driving for dollars", "MLS and agents", "Wholesalers", "Direct mail", "Probate", "Expired listings"] },
 es: { ok: "No hay alertas en tus respuestas. Aun así, confirma título, rescate y costos con una compañía de títulos o un abogado antes de ofertar.", warn: "Detente en: {list}. Investiga estos puntos, o inclúyelos en el precio, antes de ofertar.",
  flags: ["título y otros gravámenes", "ocupación", "reglas de rescate", "reparaciones y estado"], done: "{n} de {t} listos",
  a: "Muchos dueños de rentas que buscan separación consideran una LLC. No sustituye al seguro.", b: "Si no tienes una renta, quizá una LLC todavía no sea relevante.",
  ins: "El seguro suele ir primero, así que pregunta a un agente de seguros por la cobertura.", mort: "Una hipoteca puede tener una cláusula de vencimiento anticipado; pregunta a tu prestamista por escrito.", cost: "Las tarifas e informes son parte de mantener una LLC; considera el costo.", end: "Habla con un CPA o un abogado antes de formar una LLC o pasar una propiedad a una.",
  ch: ["Recorrer barrios en auto", "MLS y agentes", "Mayoristas (wholesalers)", "Correo directo", "Sucesiones (probate)", "Listados vencidos"] }
};
function get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function answers(form, prefix, n) {
  var a = [];
  for (var i = 0; i < n; i++) { var c = form.querySelector('input[name="' + prefix + i + '"]:checked'); a.push(c ? c.value : null); }
  return a;
}
function restoreRadios(form, prefix, a) {
  if (!a) return;
  a.forEach(function (v, i) { if (!v) return; var el = form.querySelector('input[name="' + prefix + i + '"][value="' + v + '"]'); if (el) el.checked = true; });
}
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function showYN(form, kind, a) {
  var t = T[lang()], out = form.querySelector("[data-ix-out]"); if (!out) return;
  if (!a || a.some(function (v) { return !v; })) { out.textContent = ""; out.className = "ix-out"; return; }
  if (kind === "taxdeeds") {
    var bad = a.map(function (v, i) { return v === "n" ? t.flags[i] : null; }).filter(Boolean);
    out.textContent = bad.length ? t.warn.replace("{list}", bad.join(", ")) : t.ok;
    out.className = "ix-out " + (bad.length ? "is-warn" : "is-ok");
  } else {
    var lines = [a[0] === "y" ? t.a : t.b];
    if (a[2] === "n") lines.push(t.ins);
    if (a[3] === "y") lines.push(t.mort);
    if (a[4] === "n") lines.push(t.cost);
    out.innerHTML = "<ul>" + lines.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul><p class=\"ix-end\">" + esc(t.end) + "</p>";
    out.className = "ix-out is-ok";
  }
}
function picks(form, v) {
  var out = form.querySelector("[data-ix-out]"); if (!out || !v) return;
  var t = T[lang()];
  var score = [0, 0, 0, 0, 0, 0];
  if (v.budget === "low") { score[0] += 2; score[4] += 1; } else { score[3] += 2; score[2] += 1; score[1] += 1; }
  if (v.time === "high") { score[0] += 2; score[4] += 1; } else { score[1] += 2; score[2] += 1; score[5] += 1; }
  if (v.skill === "beg") { score[1] += 2; score[0] += 1; } else { score[4] += 1; score[5] += 1; score[2] += 1; score[3] += 1; }
  var idx = [0, 1, 2, 3, 4, 5].sort(function (a, b) { return score[b] - score[a] || a - b; }).slice(0, 2);
  out.innerHTML = idx.map(function (i) { return "<li>" + esc(t.ch[i]) + "</li>"; }).join("");
}
function checklist(ul) {
  var key = ul.getAttribute("data-ix-check"), saved = get("cl-ix-chk-" + key) || [];
  var boxes = ul.querySelectorAll("input[type=checkbox]");
  Array.prototype.forEach.call(boxes, function (b, i) { b.checked = !!saved[i]; });
  paint(ul);
}
function paint(ul) {
  var box = ul.closest("[data-ix]"), boxes = ul.querySelectorAll("input[type=checkbox]"), n = 0;
  Array.prototype.forEach.call(boxes, function (b) { if (b.checked) n++; });
  var bar = box.querySelector("[data-ix-bar]"), cnt = box.querySelector("[data-ix-count]");
  if (bar) bar.style.width = (boxes.length ? Math.round(n / boxes.length * 100) : 0) + "%";
  if (cnt) cnt.textContent = T[lang()].done.replace("{n}", n).replace("{t}", boxes.length);
}
function init() {
  app.querySelectorAll('form[data-ix-form]').forEach(function (f) {
    var k = f.getAttribute("data-ix-form"), v = get("cl-ix-" + k);
    if (k === "sourcing") {
      if (v) ["budget", "time", "skill"].forEach(function (n) { var el = f.querySelector('input[name="' + n + '"][value="' + v[n] + '"]'); if (el) el.checked = true; });
      picks(f, v);
    } else { restoreRadios(f, k === "llc" ? "llc" : "td", v); showYN(f, k, v); }
  });
  app.querySelectorAll("[data-ix-check]").forEach(checklist);
}
app.addEventListener("submit", function (e) {
  var f = e.target.closest && e.target.closest("form[data-ix-form]"); if (!f) return;
  e.preventDefault();
  var k = f.getAttribute("data-ix-form");
  if (k === "sourcing") {
    var v = {}; ["budget", "time", "skill"].forEach(function (n) { var c = f.querySelector('input[name="' + n + '"]:checked'); v[n] = c ? c.value : "low"; });
    set("cl-ix-sourcing", v); picks(f, v);
  } else { var a = answers(f, k === "llc" ? "llc" : "td", k === "llc" ? 5 : 4); set("cl-ix-" + k, a); showYN(f, k, a); }
});
app.addEventListener("change", function (e) {
  var b = e.target;
  if (b.matches && b.matches("[data-ix-check] input[type=checkbox]")) {
    var ul = b.closest("[data-ix-check]"), arr = [];
    ul.querySelectorAll("input[type=checkbox]").forEach(function (x) { arr.push(x.checked); });
    set("cl-ix-chk-" + ul.getAttribute("data-ix-check"), arr); paint(ul);
  }
});
app.addEventListener("click", function (e) {
  var r = e.target.closest && e.target.closest("[data-ix-reset]"); if (!r) return;
  var f = r.closest("form"), k = f.getAttribute("data-ix-form");
  f.querySelectorAll("input[type=radio]").forEach(function (x) { x.checked = false; });
  set("cl-ix-" + k, null); showYN(f, k, null);
});
var pend = false;
new MutationObserver(function () { if (pend) return; pend = true; setTimeout(function () { pend = false; init(); }, 0); }).observe(app, { childList: true });
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

/* ---------- ACS scatter: median rent vs median home value by state ---------- */
(function () {
"use strict";
var app = document.getElementById("app"); if (!app) return;
var cache = null;
function draw() {
  var fig = app.querySelector("[data-statechart]"); if (!fig || fig.__done) return;
  fig.__done = true;
  var go = function (d) {
    var st = d.states || {}, pts = Object.keys(st).map(function (k) { return st[k]; }).filter(function (s) { return s.medRent > 0 && s.medValue > 0; });
    if (!pts.length) return;
    var es = document.documentElement.lang === "es";
    var W = 640, H = 360, L = 64, B = 44, Tp = 12, Rr = 14;
    var maxV = Math.ceil(Math.max.apply(null, pts.map(function (p) { return p.medValue; })) / 200000) * 200000;
    var maxR = Math.ceil(Math.max.apply(null, pts.map(function (p) { return p.medRent; })) / 500) * 500;
    var X = function (v) { return L + v / maxV * (W - L - Rr); }, Y = function (r) { return H - B - r / maxR * (H - B - Tp); };
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + (es ? "Gráfica de dispersión: renta mediana frente a valor mediano de vivienda por estado" : "Scatter chart: median rent versus median home value by state") + '">';
    for (var r = 0; r <= maxR; r += 500) s += '<line x1="' + L + '" x2="' + (W - Rr) + '" y1="' + Y(r) + '" y2="' + Y(r) + '" stroke="rgba(255,255,255,.08)"/><text x="' + (L - 8) + '" y="' + (Y(r) + 4) + '" text-anchor="end" fill="#BDBAB3" font-size="12">$' + r.toLocaleString("en-US") + "</text>";
    for (var v = 0; v <= maxV; v += 200000) s += '<text x="' + X(v) + '" y="' + (H - B + 18) + '" text-anchor="middle" fill="#BDBAB3" font-size="12">$' + (v / 1000) + "k</text>";
    s += '<text x="' + ((L + W - Rr) / 2) + '" y="' + (H - 6) + '" text-anchor="middle" fill="#F5F3EE" font-size="12">' + (es ? "Valor mediano de vivienda" : "Median home value") + "</text>";
    s += '<text transform="translate(14 ' + ((Tp + H - B) / 2) + ') rotate(-90)" text-anchor="middle" fill="#F5F3EE" font-size="12">' + (es ? "Renta mediana mensual" : "Median monthly rent") + "</text>";
    pts.forEach(function (p) { s += '<circle cx="' + X(p.medValue).toFixed(1) + '" cy="' + Y(p.medRent).toFixed(1) + '" r="5" fill="#FF5A1F" fill-opacity=".8" stroke="#0B0B0B"><title>' + String(p.name).replace(/[<>&]/g, "") + ": $" + p.medRent.toLocaleString("en-US") + " / $" + p.medValue.toLocaleString("en-US") + "</title></circle>"; });
    s += "</svg>";
    fig.querySelector("[data-chart-box]").innerHTML = s;
  };
  if (cache) go(cache);
  else fetch("/resources/data/states.json").then(function (r) { return r.json(); }).then(function (d) { cache = d; go(d); }).catch(function () {});
}
new MutationObserver(function () { setTimeout(draw, 0); }).observe(app, { childList: true });
document.addEventListener("DOMContentLoaded", draw); window.addEventListener("load", draw); draw();
})();

/* ---------- charts: HUD FMR by bedroom (Section 8), cash-flow breakdown (Deal calc) ---------- */
(function () {
"use strict";
var app = document.getElementById("app"); if (!app) return;
function es() { return document.documentElement.lang === "es"; }
function money(n) { return (n < 0 ? "−$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US"); }
function fmr() {
  app.querySelectorAll("[data-fmrchart]").forEach(function (f) {
    if (f.__done) return; f.__done = true;
    var vals = f.getAttribute("data-vals").split(",").map(Number), bed = Number(f.getAttribute("data-bed")) || 0;
    var labs = es() ? ["Estudio", "1 rec.", "2 rec.", "3 rec.", "4 rec."] : ["Studio", "1 BR", "2 BR", "3 BR", "4 BR"];
    var W = 600, H = 260, B = 40, T = 26, max = Math.max.apply(null, vals) || 1, bw = 80, gap = (W - 40 - bw * 5) / 4;
    var zip = f.getAttribute("data-zip") === "1";
    var title = (es() ? (zip ? "Renta Justa de Mercado por código postal, por recámaras" : "Renta Justa de Mercado por recámaras") : (zip ? "Small Area Fair Market Rent by bedrooms" : "Fair Market Rent by bedrooms")) + ": " + f.getAttribute("data-area");
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + title.replace(/"/g, "") + '. ' + vals.map(function (v, i) { return labs[i] + " " + money(v); }).join(", ") + '">';
    vals.forEach(function (v, i) {
      var h = v / max * (H - B - T), x = 20 + i * (bw + gap), y = H - B - h;
      s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="8" fill="' + (i === bed ? "#FF5A1F" : "#5a3a2c") + '"/>';
      s += '<text x="' + (x + bw / 2) + '" y="' + (y - 7) + '" text-anchor="middle" fill="#F5F3EE" font-size="15" font-weight="700">' + money(v) + "</text>";
      s += '<text x="' + (x + bw / 2) + '" y="' + (H - B + 24) + '" text-anchor="middle" fill="#BDBAB3" font-size="14">' + labs[i] + "</text>";
    });
    f.innerHTML = '<figcaption>' + title.replace(/</g, "") + "</figcaption>" + s + '</svg><p class="muted small src-line">' + (es() ? "Fuente: HUD, Rentas Justas de Mercado. La barra naranja es el número de recámaras elegido." : "Source: HUD Fair Market Rents. The orange bar is the selected bedroom count.") + ' <a href="https://www.huduser.gov/portal/datasets/fmr.html" target="_blank" rel="noopener">huduser.gov</a></p>';
  });
}
function cf() {
  var f = app.querySelector("[data-cfchart]"), C = window.CLCalc;
  if (!f || !C) return;
  var v = {};
  app.querySelectorAll(".calc-form [name]").forEach(function (el) { v[el.name] = el.value; });
  var d = C.deal(v), rent = Number(v.rent) || 0;
  var rows = [[es() ? "Renta" : "Rent", rent, "#FF5A1F"], [es() ? "Gastos operativos" : "Operating costs", d.opexMonthly, "#FFB15C"], [es() ? "Pago del préstamo" : "Loan payment", d.payment, "#FFD2B0"], [es() ? "Flujo de efectivo" : "Cash flow", d.cashFlowMonthly, d.cashFlowMonthly < 0 ? "#8a8a8a" : "#4CC38A"]];
  var max = Math.max.apply(null, rows.map(function (r) { return Math.abs(r[1]); })) || 1;
  var W = 600, rh = 46, L = 170, s = '<svg viewBox="0 0 ' + W + " " + (rh * rows.length + 8) + '" role="img" aria-label="' + (es() ? "Desglose mensual: " : "Monthly breakdown: ") + rows.map(function (r) { return r[0] + " " + money(r[1]); }).join(", ") + '">';
  rows.forEach(function (r, i) {
    var y = 8 + i * rh, w = Math.abs(r[1]) / max * (W - L - 110);
    s += '<text x="' + (L - 10) + '" y="' + (y + 24) + '" text-anchor="end" fill="#F5F3EE" font-size="15">' + r[0] + "</text>";
    s += '<rect x="' + L + '" y="' + (y + 6) + '" width="' + Math.max(2, w) + '" height="26" rx="6" fill="' + r[2] + '"/>';
    s += '<text x="' + (L + Math.max(2, w) + 8) + '" y="' + (y + 25) + '" fill="#F5F3EE" font-size="15" font-weight="700">' + money(r[1]) + "</text>";
  });
  f.innerHTML = '<figcaption>' + (es() ? "A dónde va tu renta (mensual) · Según tus datos" : "Where your rent goes (monthly) · Based on your inputs") + "</figcaption>" + s + "</svg>";
}
function run() { fmr(); cf(); }
var pend = false;
new MutationObserver(function () { if (pend) return; pend = true; setTimeout(function () { pend = false; run(); }, 0); }).observe(app, { childList: true, subtree: true });
app.addEventListener("input", function () { setTimeout(cf, 0); });
app.addEventListener("click", function () { setTimeout(cf, 0); });
document.addEventListener("DOMContentLoaded", run); window.addEventListener("load", run); run();
})();

/* ---------- dropshipping: calculator, scorecard, pitch checker ---------- */
(function () {
"use strict";
var app = document.getElementById("app"); if (!app) return;
function es() { return document.documentElement.lang === "es"; }
function money(n) { return (n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
var DS_DEFAULTS = { cost: 8, ship: 4, price: 29.99, platformPct: 2, procPct: 3, procFixed: 0.3, ads: 8, refundPct: 5, target: 1000 };
function calc() {
  var box = app.querySelector("[data-ds-calc]"), C = window.CLCalc; if (!box || !C) return;
  var v = {}; box.querySelectorAll("input[name]").forEach(function (el) { v[el.name] = el.value; });
  var d = C.dropship(v), e = es();
  var t = e ? { p: "Ganancia real por pedido", m: "Margen", b: "Costo de anuncios de equilibrio por venta", o: "Pedidos necesarios al mes", n: "No alcanzable: la ganancia por pedido es cero o menos.", c: "A dónde va cada venta · Según tus datos", pc: "Costo del producto", sh: "Envío", fe: "Comisiones de plataforma y pago", ad: "Anuncios", rf: "Reembolsos esperados", lf: "Ganancia" }
            : { p: "Real profit per order", m: "Margin", b: "Break-even ad cost per sale", o: "Orders needed per month", n: "Not reachable: profit per order is zero or less.", c: "Where each sale goes · Based on your inputs", pc: "Product cost", sh: "Shipping", fe: "Platform and payment fees", ad: "Ads", rf: "Expected refunds", lf: "Profit" };
  box.querySelector("[data-ds-out]").innerHTML = '<dl class="ds-results">' +
    '<div class="r-big ' + (d.profit > 0 ? "pos" : "") + '"><span class="r-label">' + t.p + '</span><span class="r-value">' + money(d.profit) + "</span></div>" +
    '<div class="r-row"><dt>' + t.m + "</dt><dd>" + (d.margin == null ? "—" : d.margin.toFixed(1) + "%") + "</dd></div>" +
    '<div class="r-row"><dt>' + t.b + "</dt><dd>" + money(d.breakEvenAds) + "</dd></div>" +
    '<div class="r-row"><dt>' + t.o + "</dt><dd>" + (d.ordersNeeded == null ? '<span class="muted small">' + t.n + "</span>" : d.ordersNeeded.toLocaleString("en-US")) + "</dd></div></dl>";
  var rows = [[t.pc, d.cost, "#FFB15C"], [t.sh, d.ship, "#FFD2B0"], [t.fe, d.platform + d.processing, "#C98A5A"], [t.ad, d.ads, "#FF5A1F"], [t.rf, d.refunds, "#8a6a55"], [t.lf, d.profit, d.profit < 0 ? "#8a8a8a" : "#4CC38A"]];
  var max = Math.max.apply(null, rows.map(function (r) { return Math.abs(r[1]); }).concat([d.price])) || 1;
  var mob = window.innerWidth < 768;
  var W = mob ? 320 : 600, rh = mob ? 58 : 42, L = mob ? 0 : 190, s = '<svg viewBox="0 0 ' + W + " " + (rh * rows.length + 6) + '" role="img" aria-label="' + t.c + ": " + rows.map(function (r) { return r[0] + " " + money(r[1]); }).join(", ") + '">';
  rows.forEach(function (r, i) {
    var y = 4 + i * rh;
    if (mob) {
      var wm = Math.abs(r[1]) / max * (W - 84);
      s += '<text x="0" y="' + (y + 20) + '" fill="#F5F3EE" font-size="17">' + r[0] + '</text><rect x="0" y="' + (y + 28) + '" width="' + Math.max(2, wm) + '" height="22" rx="6" fill="' + r[2] + '"/><text x="' + (Math.max(2, wm) + 8) + '" y="' + (y + 45) + '" fill="#F5F3EE" font-size="17" font-weight="700">' + money(r[1]) + "</text>";
      return;
    }
    var w = Math.abs(r[1]) / max * (W - L - 100);
    s += '<text x="' + (L - 10) + '" y="' + (y + 23) + '" text-anchor="end" fill="#F5F3EE" font-size="14">' + r[0] + '</text><rect x="' + L + '" y="' + (y + 6) + '" width="' + Math.max(2, w) + '" height="24" rx="6" fill="' + r[2] + '"/><text x="' + (L + Math.max(2, w) + 8) + '" y="' + (y + 24) + '" fill="#F5F3EE" font-size="14" font-weight="700">' + money(r[1]) + "</text>";
  });
box.querySelector("[data-dschart]").innerHTML = "<figcaption>" + t.c + "</figcaption>" + s + "</svg>";
}
function score() {
  var box = app.querySelector("[data-ds-score]"); if (!box) return;
  var saved = get("cl-ds-score") || [], n = 0, e = es();
  box.querySelectorAll("input[data-ds-i]").forEach(function (b, i) { b.checked = !!saved[i]; if (b.checked) n++; });
  box.querySelector("[data-ds-bar]").style.width = n / 5 * 100 + "%";
  box.querySelector("[data-ds-count]").textContent = (e ? "{n} de 5" : "{n} of 5").replace("{n}", n);
  var v = box.querySelector("[data-ds-verdict]");
  var any = saved.some(Boolean) || n > 0;
  v.textContent = !any ? "" : n >= 4 ? (e ? "Parece valer una prueba pequeña. Pide una muestra primero." : "Looks worth a small test. Order a sample first.") : n >= 2 ? (e ? "Mixto. Arregla los puntos sin marcar antes de gastar en anuncios." : "Mixed. Fix the unticked points before spending on ads.") : (e ? "Varias preocupaciones. Considera descartar este producto." : "Several concerns. Consider skipping this product.");
  v.className = "ix-out" + (any ? (n >= 4 ? " is-ok" : " is-warn") : "");
}
function pitch() {
  var box = app.querySelector("[data-ds-pitch]"); if (!box) return;
  var saved = get("cl-ds-pitch") || [], n = 0, e = es();
  box.querySelectorAll("input[data-ds-p]").forEach(function (b, i) { b.checked = !!saved[i]; if (b.checked) n++; });
  var o = box.querySelector("[data-ds-pout]");
  o.textContent = !saved.some(Boolean) ? "" : n >= 3 ? (e ? "{n} señales de alerta. Trátalo como una venta y tómate tu tiempo." : "{n} red flags. Treat it as a sales pitch and take your time.") .replace("{n}", n) : n >= 1 ? (e ? "{n} señal(es) de alerta. Revisa bien antes de pagar." : "{n} red flag(s). Look closely before paying.").replace("{n}", n) : (e ? "No marcaste señales. Aun así revisa condiciones y reembolsos." : "No red flags ticked. Still check terms and refund policy.");
  o.className = "ix-out" + (saved.some(Boolean) ? (n >= 1 ? " is-warn" : " is-ok") : "");
}
function init() { calc(); score(); pitch(); }
app.addEventListener("input", function (e) { if (e.target.closest && e.target.closest("[data-ds-calc]")) { var v = {}; app.querySelectorAll("[data-ds-calc] input[name]").forEach(function (el) { v[el.name] = el.value; }); set("cl-ds-calc", v); calc(); } });
app.addEventListener("change", function (e) {
  var b = e.target;
  if (b.matches && b.matches("[data-ds-score] input")) { var a = []; app.querySelectorAll("[data-ds-score] input").forEach(function (x) { a.push(x.checked); }); set("cl-ds-score", a); score(); }
  if (b.matches && b.matches("[data-ds-pitch] input")) { var p = []; app.querySelectorAll("[data-ds-pitch] input").forEach(function (x) { p.push(x.checked); }); set("cl-ds-pitch", p); pitch(); }
});
app.addEventListener("click", function (e) {
  var r = e.target.closest && e.target.closest("[data-ds-reset]"); if (!r) return;
  set("cl-ds-pitch", null); pitch();
});
// restore saved calculator inputs once per render
function restore() {
  var box = app.querySelector("[data-ds-calc]"); if (!box || box.__r) return; box.__r = true;
  var v = get("cl-ds-calc"); if (v) box.querySelectorAll("input[name]").forEach(function (el) { if (v[el.name] != null) el.value = v[el.name]; });
  calc();
}
var pend = false;
new MutationObserver(function () { if (pend) return; pend = true; setTimeout(function () { pend = false; restore(); score(); pitch(); if (app.querySelector("[data-ds-calc]") && !app.querySelector("[data-dschart] svg")) calc(); }, 0); }).observe(app, { childList: true, subtree: true });
var dsmq = window.matchMedia("(max-width: 767px)"); if (dsmq.addEventListener) dsmq.addEventListener("change", function () { if (app.querySelector("[data-ds-calc]")) calc(); });
document.addEventListener("DOMContentLoaded", function () { restore(); init(); }); window.addEventListener("load", function () { restore(); init(); }); restore(); init();
})();

/* ---------- financing: loan comparison calculator, leverage chart, pitch checker ---------- */
(function () {
"use strict";
var app = document.getElementById("app"); if (!app) return;
function es() { return document.documentElement.lang === "es"; }
function money(n) { return (n < 0 ? "−$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US"); }
function money2(n) { return (n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function pc(n) { return n == null ? "—" : (n < 0 ? "−" : "") + Math.abs(n).toFixed(1) + "%"; }
function get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
function set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
var TYPES = ["conv", "fha", "dscr", "hard"];
var COL = { conv: "#FF5A1F", fha: "#FFB15C", dscr: "#FFD2B0", hard: "#C98A5A" };
function T() {
  return es() ? { names: { conv: "Convencional", fha: "FHA", dscr: "DSCR", hard: "Dinero duro" }, cash: "Efectivo necesario al cierre", pay: "Pago mensual", cf: "Flujo de caja mensual", coc: "Retorno sobre efectivo", dscr: "DSCR", int: "Interés total durante la tenencia", res: "Resultados lado a lado", chart: "Flujo de caja mensual por tipo de préstamo · Según tus datos", io: "solo intereses",
      lc: "Tu efectivo invertido (pago inicial)", ch: "Cambio de valor", lr: "Retorno sobre tu efectivo, con préstamo", ar: "Retorno, si pagaste todo en efectivo", eq: "Tu plusvalía después del cambio", lchart: "El mismo cambio de valor, medido contra tu efectivo",
      many: "{n} señales de alerta. Trátalo como una venta y tómate tu tiempo.", some: "{n} señal(es) de alerta. Revisa bien antes de pagar.", none: "No marcaste señales. Aun así revisa condiciones y costos." }
    : { names: { conv: "Conventional", fha: "FHA", dscr: "DSCR", hard: "Hard money" }, cash: "Cash needed at closing", pay: "Monthly payment", cf: "Monthly cash flow", coc: "Cash-on-cash return", dscr: "DSCR", int: "Total interest over hold", res: "Results side by side", chart: "Monthly cash flow by loan type · Based on your inputs", io: "interest-only",
      lc: "Your cash in (down payment)", ch: "Change in value", lr: "Return on your cash, with a loan", ar: "Return, if you paid all cash", eq: "Your equity after the change", lchart: "Same change in value, measured against your cash",
      many: "{n} red flags. Treat it as a sales pitch and take your time.", some: "{n} red flag(s). Look closely before paying.", none: "No red flags ticked. Still check terms and costs." };
}
function readCalc(box) {
  var v = {};
  box.querySelectorAll("input[name]").forEach(function (el) {
    var n = el.name;
    if (n.indexOf(".") > 0) { var p = n.split("."); v[p[0]] = v[p[0]] || {}; v[p[0]][p[1]] = el.type === "checkbox" ? el.checked : el.value; }
    else v[n] = el.value;
  });
  return v;
}
function calc() {
  var box = app.querySelector("[data-fin-calc]"), C = window.CLCalc; if (!box || !C) return;
  var v = readCalc(box), o = C.financing(v), t = T();
  var out = '<h3 class="fin-sub">' + t.res + '</h3><ul class="flag-cards fin-cards">' + TYPES.map(function (k) {
    var d = o[k];
    return '<li class="glass flag-card fin-card"><p class="flag-h"><span class="fin-dot" style="background:' + COL[k] + '" aria-hidden="true"></span>' + t.names[k] + (d.io ? ' <span class="guru-opt">(' + t.io + ")</span>" : "") + '</p><dl class="fin-dl">' +
      '<div><dt>' + t.cash + "</dt><dd>" + money(d.cashNeeded) + "</dd></div>" +
      '<div><dt>' + t.pay + "</dt><dd>" + money2(d.payment) + "</dd></div>" +
      '<div class="fin-cf"><dt>' + t.cf + "</dt><dd>" + money2(d.cashFlow) + "</dd></div>" +
      '<div><dt>' + t.coc + "</dt><dd>" + pc(d.cashOnCash) + "</dd></div>" +
      '<div><dt>' + t.dscr + "</dt><dd>" + (d.dscr == null ? "—" : d.dscr.toFixed(2)) + "</dd></div>" +
      '<div><dt>' + t.int + "</dt><dd>" + money(d.totalInterest) + "</dd></div></dl></li>";
  }).join("") + "</ul>";
  box.querySelector("[data-fin-out]").innerHTML = out;
  // bar chart: monthly cash flow per loan type, diverging around zero
  var vals = TYPES.map(function (k) { return o[k].cashFlow; });
  var mob = window.innerWidth < 768, W = mob ? 320 : 640, H = mob ? 250 : 270, top = 26, bot = 44;
  var maxV = Math.max.apply(null, vals.concat([0])), minV = Math.min.apply(null, vals.concat([0]));
  var span = (maxV - minV) || 1; maxV += span * 0.18; if (minV < 0) minV -= span * 0.18;
  var plot = H - top - bot, y0 = top + (maxV / (maxV - minV)) * plot;
  var slot = W / TYPES.length, bw = Math.min(mob ? 54 : 90, slot * 0.55);
  var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + t.chart + ": " + TYPES.map(function (k, i) { return t.names[k] + " " + money2(vals[i]); }).join(", ") + '">';
  s += '<line x1="0" y1="' + y0.toFixed(1) + '" x2="' + W + '" y2="' + y0.toFixed(1) + '" stroke="#6b6b6b" stroke-width="1"/>';
  TYPES.forEach(function (k, i) {
    var val = vals[i], cx = slot * i + slot / 2, hgt = Math.abs(val) / (maxV - minV) * plot;
    var y = val >= 0 ? y0 - hgt : y0;
    s += '<rect x="' + (cx - bw / 2).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw + '" height="' + Math.max(2, hgt).toFixed(1) + '" rx="6" fill="' + (val < 0 ? "#8a8a8a" : COL[k]) + '"/>';
    var ly = val >= 0 ? y - 7 : y + hgt + (mob ? 18 : 16);
    s += '<text x="' + cx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" fill="#F5F3EE" font-size="' + (mob ? 15 : 14) + '" font-weight="700">' + money(val) + "</text>";
    s += '<text x="' + cx.toFixed(1) + '" y="' + (H - 16) + '" text-anchor="middle" fill="#F5F3EE" font-size="' + (mob ? 14 : 14) + '">' + t.names[k] + "</text>";
  });
  box.querySelector("[data-finchart]").innerHTML = "<figcaption>" + t.chart + "</figcaption>" + s + "</svg>";
}
function lev() {
  var box = app.querySelector("[data-fin-lev]"), C = window.CLCalc; if (!box || !C) return;
  var v = {}; box.querySelectorAll("input[name]").forEach(function (el) { v[el.name] = el.value; });
  var dp = Math.min(100, Math.max(1, Number(v.downPct) || 1));
  var d = C.leverage(v.price, dp, v.changePct), t = T();
  var o = box.querySelector("[data-lev-val]"); if (o) o.textContent = (Number(v.changePct) || 0) + "%";
  box.querySelector("[data-lev-out]").innerHTML = '<dl class="ds-results">' +
    '<div class="r-row"><dt>' + t.lc + "</dt><dd>" + money(d.cash) + "</dd></div>" +
    '<div class="r-row"><dt>' + t.ch + "</dt><dd>" + money(d.change) + "</dd></div>" +
    '<div class="r-row"><dt>' + t.lr + "</dt><dd><strong>" + pc(d.cashReturnPct) + "</strong></dd></div>" +
    '<div class="r-row"><dt>' + t.ar + "</dt><dd>" + pc(d.allCashReturnPct) + "</dd></div>" +
    '<div class="r-row"><dt>' + t.eq + "</dt><dd>" + money(d.equityLeft) + "</dd></div></dl>";
  var rows = [[t.lr, d.cashReturnPct || 0, "#FF5A1F"], [t.ar, d.allCashReturnPct, "#FFB15C"]];
  var max = Math.max.apply(null, rows.map(function (r) { return Math.abs(r[1]); }).concat([10]));
  var W = 320, rh = 64, s = '<svg viewBox="0 0 ' + W + " " + (rh * 2 + 8) + '" role="img" aria-label="' + t.lchart + ": " + rows.map(function (r) { return r[0] + " " + pc(r[1]); }).join(", ") + '">';
  var mid = W / 2, half = W / 2 - 70;
  rows.forEach(function (r, i) {
    var y = 6 + i * rh, w = Math.abs(r[1]) / max * half, neg = r[1] < 0;
    s += '<text x="0" y="' + (y + 18) + '" fill="#F5F3EE" font-size="15">' + r[0] + "</text>";
    s += '<line x1="' + mid + '" y1="' + (y + 26) + '" x2="' + mid + '" y2="' + (y + 56) + '" stroke="#6b6b6b"/>';
    s += '<rect x="' + (neg ? mid - w : mid).toFixed(1) + '" y="' + (y + 30) + '" width="' + Math.max(2, w).toFixed(1) + '" height="22" rx="5" fill="' + (neg ? "#8a8a8a" : r[2]) + '"/>';
    var tx = neg ? mid - w - 6 : mid + w + 6;
    s += '<text x="' + tx.toFixed(1) + '" y="' + (y + 47) + '" text-anchor="' + (neg ? "end" : "start") + '" fill="#F5F3EE" font-size="16" font-weight="700">' + pc(r[1]) + "</text>";
  });
  box.querySelector("[data-levchart]").innerHTML = "<figcaption>" + t.lchart + "</figcaption>" + s + "</svg>";
}
function pitch() {
  var box = app.querySelector("[data-fin-pitch]"); if (!box) return;
  var saved = get("cl-fin-pitch") || [], n = 0, t = T();
  box.querySelectorAll("input[data-fin-p]").forEach(function (b, i) { b.checked = !!saved[i]; if (b.checked) n++; });
  var o = box.querySelector("[data-fin-pout]");
  if (o) o.textContent = (n >= 3 ? t.many : n > 0 ? t.some : t.none).replace("{n}", n);
}
function restore() {
  var box = app.querySelector("[data-fin-calc]");
  if (box && !box.__r) { box.__r = true; var v = get("cl-fin-calc"); if (v) box.querySelectorAll("input[name]").forEach(function (el) { var s = v[el.name]; if (s == null) return; if (el.type === "checkbox") el.checked = !!s; else el.value = s; }); }
  var lb = app.querySelector("[data-fin-lev]");
  if (lb && !lb.__r) { lb.__r = true; var lv = get("cl-fin-lev"); if (lv) lb.querySelectorAll("input[name]").forEach(function (el) { if (lv[el.name] != null) el.value = lv[el.name]; }); }
  calc(); lev(); pitch();
}
app.addEventListener("input", function (e) {
  var c = e.target.closest && e.target.closest("[data-fin-calc]");
  if (c) { var v = {}; c.querySelectorAll("input[name]").forEach(function (el) { v[el.name] = el.type === "checkbox" ? el.checked : el.value; }); set("cl-fin-calc", v); calc(); }
  var l = e.target.closest && e.target.closest("[data-fin-lev]");
  if (l) { var lv = {}; l.querySelectorAll("input[name]").forEach(function (el) { lv[el.name] = el.value; }); set("cl-fin-lev", lv); lev(); }
});
app.addEventListener("change", function (e) {
  var b = e.target;
  if (b.matches && b.matches("[data-fin-calc] input[type=checkbox]")) { b.dispatchEvent(new Event("input", { bubbles: true })); }
  if (b.matches && b.matches("[data-fin-pitch] input")) { var p = []; app.querySelectorAll("[data-fin-pitch] input").forEach(function (x) { p.push(x.checked); }); set("cl-fin-pitch", p); pitch(); }
});
app.addEventListener("click", function (e) {
  var r = e.target.closest && e.target.closest("[data-fin-reset]"); if (!r) return;
  set("cl-fin-pitch", null); pitch();
});
var pend = false;
new MutationObserver(function () { if (pend) return; pend = true; setTimeout(function () { pend = false; restore(); }, 0); }).observe(app, { childList: true, subtree: true });
var fmq = window.matchMedia("(max-width: 767px)"); if (fmq.addEventListener) fmq.addEventListener("change", function () { if (app.querySelector("[data-fin-calc]")) calc(); });
document.addEventListener("DOMContentLoaded", restore); window.addEventListener("load", restore); restore();
})();

/* ---------- side business + investing basics: calculators, checklists ---------- */
(function () {
"use strict";
var app = document.getElementById("app"); if (!app) return;
function get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function money(n, d) { d = d == null ? 2 : d; return (n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
function vals(box) { var v = {}; box.querySelectorAll("input[name]").forEach(function (el) { v[el.name] = el.value; }); return v; }
function put(el, html) { if (el && el.__h !== html) { el.innerHTML = html; el.__h = html; } }
function row(a, b) { return '<div class="r-row"><dt>' + a + "</dt><dd>" + b + "</dd></div>"; }
function sb(box, t, C, mob) {
  var d = C.sideHustle(vals(box));
  put(box.querySelector("[data-tp-out]"), '<dl class="ds-results"><div class="r-big ' + (d.diff != null && d.diff >= 0 ? "pos" : "") + '"><span class="r-label">' + t.hourly + '</span><span class="r-value">' + (d.hourly == null ? "—" : money(d.hourly)) + "</span></div>" +
    row(t.adv, d.advertised == null ? "—" : money(d.advertised)) + row(t.base, money(d.baseline)) + row(t.diff, d.diff == null ? '<span class="muted small">' + t.na + "</span>" : money(d.diff)) + row(t.keep, money(d.keep)) + row(t.tot, String(d.totalHours)) + "</dl>");
  var rows = [[t.fees, d.fees, "#C98A5A"], [t.mat, d.materials, "#FFB15C"], [t.mil, d.mileage, "#FFD2B0"], [t.oth, d.other, "#8a6a55"], [t.se, d.seTax, "#FF5A1F"], [t.it, d.otherTax, "#b0593a"], [t.kp, d.keep, d.keep < 0 ? "#8a8a8a" : "#4CC38A"]];
  var max = Math.max.apply(null, rows.map(function (r) { return Math.abs(r[1]); }).concat([d.gross])) || 1;
  var W = mob ? 320 : 600, rh = mob ? 58 : 42, L = mob ? 0 : 190, s = '<svg viewBox="0 0 ' + W + " " + (rh * rows.length + 6) + '" role="img" aria-label="' + t.chart + ": " + rows.map(function (r) { return r[0] + " " + money(r[1]); }).join(", ") + '">';
  rows.forEach(function (r, i) {
    var y = 4 + i * rh;
    if (mob) { var wm = Math.abs(r[1]) / max * (W - 96); s += '<text x="0" y="' + (y + 20) + '" fill="#F5F3EE" font-size="17">' + r[0] + '</text><rect x="0" y="' + (y + 28) + '" width="' + Math.max(2, wm) + '" height="22" rx="6" fill="' + r[2] + '"/><text x="' + (Math.max(2, wm) + 8) + '" y="' + (y + 45) + '" fill="#F5F3EE" font-size="17" font-weight="700">' + money(r[1], 0) + "</text>"; return; }
    var w = Math.abs(r[1]) / max * (W - L - 100);
    s += '<text x="' + (L - 10) + '" y="' + (y + 23) + '" text-anchor="end" fill="#F5F3EE" font-size="14">' + r[0] + '</text><rect x="' + L + '" y="' + (y + 6) + '" width="' + Math.max(2, w) + '" height="24" rx="6" fill="' + r[2] + '"/><text x="' + (L + Math.max(2, w) + 8) + '" y="' + (y + 24) + '" fill="#F5F3EE" font-size="14" font-weight="700">' + money(r[1], 0) + "</text>";
  });
  put(box.querySelector("[data-tp-chart]"), "<figcaption>" + t.chart + "</figcaption>" + s + "</svg>");
}
function iv(box, t, C, mob) {
  var d = C.compound(vals(box));
  put(box.querySelector("[data-tp-out]"), '<dl class="ds-results"><div class="r-big"><span class="r-label">' + t.cost + '</span><span class="r-value">' + money(d.feeCost, 0) + "</span></div>" +
    row(t.end, money(d.end, 0)) + row(t.endNo, money(d.endNoFee, 0)) + row(t.contrib, money(d.contributed, 0)) + "</dl>");
  var S = d.series, n = S.length - 1, W = mob ? 340 : 640, H = mob ? 230 : 260, l = mob ? 8 : 12, r = mob ? 8 : 12, top = 34, bot = 28;
  var max = Math.max.apply(null, S.map(function (p) { return p[0]; }).concat([1]));
  function X(i) { return l + (n ? i / n : 0) * (W - l - r); } function Y(v) { return top + (1 - Math.max(0, v) / max) * (H - top - bot); }
  var a = S.map(function (p, i) { return X(i).toFixed(1) + "," + Y(p[0]).toFixed(1); }), b = S.map(function (p, i) { return X(i).toFixed(1) + "," + Y(p[1]).toFixed(1); });
  var fs = mob ? 13 : 13;
  var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + t.lineT + ": " + t.noFee + " " + money(d.endNoFee, 0) + ", " + t.withFee + " " + money(d.end, 0) + '">' +
    '<polygon points="' + a.join(" ") + " " + b.slice().reverse().join(" ") + '" fill="#FF5A1F" fill-opacity=".22"/>' +
    '<polyline points="' + a.join(" ") + '" fill="none" stroke="#FFD2B0" stroke-width="2.5" stroke-dasharray="6 4"/><polyline points="' + b.join(" ") + '" fill="none" stroke="#FF5A1F" stroke-width="3"/>' +
    '<line x1="' + l + '" y1="' + (H - bot) + '" x2="' + (W - r) + '" y2="' + (H - bot) + '" stroke="#5a544d"/>' +
    '<rect x="' + l + '" y="6" width="14" height="4" fill="#FFD2B0"/><text x="' + (l + 20) + '" y="12" fill="#F5F3EE" font-size="' + fs + '">' + t.noFee + '</text><rect x="' + (l + (mob ? 130 : 160)) + '" y="6" width="14" height="4" fill="#FF5A1F"/><text x="' + (l + (mob ? 150 : 180)) + '" y="12" fill="#F5F3EE" font-size="' + fs + '">' + t.withFee + "</text>" +
    '<text x="' + l + '" y="' + (H - 8) + '" fill="#BDB6AC" font-size="' + fs + '">' + t.yr + ' 0</text><text x="' + (W - r) + '" y="' + (H - 8) + '" fill="#BDB6AC" font-size="' + fs + '" text-anchor="end">' + t.yr + " " + n + "</text>" +
    '<text x="' + (W - r) + '" y="' + (top - 6) + '" fill="#F5F3EE" font-size="' + fs + '" font-weight="700" text-anchor="end">' + money(d.endNoFee, 0) + "</text></svg>";
  put(box.querySelector("[data-tp-chart]"), "<figcaption>" + t.lineT + "</figcaption>" + s);
}
function calc(box) {
  var C = window.CLCalc; if (!C) return;
  var t = JSON.parse(box.getAttribute("data-t") || "{}"), mob = window.innerWidth < 768;
  if (box.getAttribute("data-kind") === "sb") sb(box, t, C, mob); else iv(box, t, C, mob);
  var fo = box.querySelector("[data-tp-feeout]"), fi = box.querySelector("input[name=feePct]"), fr = box.querySelector("[data-tp-fee]");
  if (fo && fi) { var tx = (+fi.value || 0) + "%"; if (fo.textContent !== tx) fo.textContent = tx; if (fr && fr.value !== fi.value) fr.value = fi.value; }
}
function check(box) {
  var key = box.getAttribute("data-store"), mode = box.getAttribute("data-mode"), m = JSON.parse(box.getAttribute("data-m") || "[]");
  var saved = get(key) || [], n = 0, items = box.querySelectorAll("input[data-tp-i]");
  items.forEach(function (b, i) { b.checked = !!saved[i]; if (b.checked) n++; });
  var any = saved.some(Boolean), msg = "", cls = "ix-out";
  if (mode === "score") { var bar = box.querySelector("[data-tp-bar]"); if (bar) bar.style.width = n / items.length * 100 + "%"; if (any) { msg = n >= 4 ? m[1] : n >= 2 ? m[2] : m[3]; cls += n >= 4 ? " is-ok" : " is-warn"; } }
  else if (any) { msg = (n >= 3 ? m[3] : n >= 1 ? m[2] : m[1]).replace("{n}", n); cls += n >= 1 ? " is-warn" : " is-ok"; }
  var o = box.querySelector("[data-tp-out-msg]"); if (o.textContent !== msg) o.textContent = msg; if (o.className !== cls) o.className = cls;
}
function all() {
  app.querySelectorAll("[data-tp-calc]").forEach(function (box) {
    if (!box.__r) { box.__r = true; var v = get(box.getAttribute("data-store")); if (v) box.querySelectorAll("input[name]").forEach(function (el) { if (v[el.name] != null) el.value = v[el.name]; }); }
    if (!box.querySelector("[data-tp-chart] svg")) calc(box);
  });
  app.querySelectorAll("[data-tp-check]").forEach(check);
}
app.addEventListener("input", function (e) {
  var box = e.target.closest && e.target.closest("[data-tp-calc]"); if (!box) return;
  if (e.target.matches("[data-tp-fee]")) { var fi = box.querySelector("input[name=feePct]"); if (fi) fi.value = e.target.value; }
  set(box.getAttribute("data-store"), vals(box)); calc(box);
});
app.addEventListener("change", function (e) {
  var box = e.target.closest && e.target.closest("[data-tp-check]"); if (!box) return;
  var a = []; box.querySelectorAll("input[data-tp-i]").forEach(function (x) { a.push(x.checked); }); set(box.getAttribute("data-store"), a); check(box);
});
app.addEventListener("click", function (e) { var r = e.target.closest && e.target.closest("[data-tp-reset]"); if (!r) return; var box = r.closest("[data-tp-check]"); set(box.getAttribute("data-store"), null); check(box); });
var pend = false;
new MutationObserver(function () { if (pend) return; pend = true; setTimeout(function () { pend = false; all(); }, 0); }).observe(app, { childList: true, subtree: true });
var tmq = window.matchMedia("(max-width: 767px)"); if (tmq.addEventListener) tmq.addEventListener("change", function () { app.querySelectorAll("[data-tp-calc]").forEach(calc); });
window.addEventListener("load", all); all();
})();

/* ---------- trading costs calculator ---------- */
(function () {
"use strict";
var app = document.getElementById("app"); if (!app) return;
function get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function money(n, d) { d = d == null ? 2 : d; return (n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
function vals(box) { var v = {}; box.querySelectorAll("input[name]").forEach(function (el) { v[el.name] = el.value; }); return v; }
function row(a, b) { return '<div class="r-row"><dt>' + a + "</dt><dd>" + b + "</dd></div>"; }
function draw(box) {
  var C = window.CLCalc; if (!C || !C.tradingCosts) return;
  var x = JSON.parse(box.getAttribute("data-t") || "{}"), d = C.tradingCosts(vals(box)), mob = window.innerWidth < 768;
  var out = box.querySelector("[data-tr-out]");
  var html = '<dl class="ds-results"><div class="r-big"><span class="r-label">' + x.yearly + '</span><span class="r-value">' + money(d.yearly) + "</span></div>" +
    row(x.be, money(d.yearly)) + row(x.bePct, d.breakEvenPct == null ? "—" : d.breakEvenPct.toFixed(1) + "%") + row(x.per, money(d.perTrade)) + row(x.n, d.tradesYear.toLocaleString("en-US")) + "</dl>";
  if (out.__h !== html) { out.innerHTML = html; out.__h = html; }
  var rows = [[x.fees, d.feesYear, "#FFB15C"], [x.spread, d.spreadYear, "#FF5A1F"], [x.oth, d.otherYear, "#C98A5A"]];
  var max = Math.max.apply(null, rows.map(function (r) { return r[1]; }).concat([1]));
  var W = mob ? 320 : 600, rh = mob ? 58 : 42, L = mob ? 0 : 170, s = '<svg viewBox="0 0 ' + W + " " + (rh * rows.length + 6) + '" role="img" aria-label="' + x.chart + ": " + rows.map(function (r) { return r[0] + " " + money(r[1]); }).join(", ") + '">';
  rows.forEach(function (r, i) {
    var y = 4 + i * rh;
    if (mob) { var wm = r[1] / max * (W - 100); s += '<text x="0" y="' + (y + 20) + '" fill="#F5F3EE" font-size="17">' + r[0] + '</text><rect x="0" y="' + (y + 28) + '" width="' + Math.max(2, wm) + '" height="22" rx="6" fill="' + r[2] + '"/><text x="' + (Math.max(2, wm) + 8) + '" y="' + (y + 45) + '" fill="#F5F3EE" font-size="17" font-weight="700">' + money(r[1], 0) + "</text>"; return; }
    var w = r[1] / max * (W - L - 100);
    s += '<text x="' + (L - 10) + '" y="' + (y + 23) + '" text-anchor="end" fill="#F5F3EE" font-size="14">' + r[0] + '</text><rect x="' + L + '" y="' + (y + 6) + '" width="' + Math.max(2, w) + '" height="24" rx="6" fill="' + r[2] + '"/><text x="' + (L + Math.max(2, w) + 8) + '" y="' + (y + 24) + '" fill="#F5F3EE" font-size="14" font-weight="700">' + money(r[1], 0) + "</text>";
  });
  var fig = "<figcaption>" + x.chart + "</figcaption>" + s + "</svg>", c = box.querySelector("[data-tr-chart]");
  if (c.__h !== fig) { c.innerHTML = fig; c.__h = fig; }
}
function all() { app.querySelectorAll("[data-tr-calc]").forEach(function (box) { if (!box.__r) { box.__r = true; var v = get("cl-tr-calc"); if (v) box.querySelectorAll("input[name]").forEach(function (el) { if (v[el.name] != null) el.value = v[el.name]; }); } draw(box); }); }
app.addEventListener("input", function (e) { var box = e.target.closest && e.target.closest("[data-tr-calc]"); if (!box) return; set("cl-tr-calc", vals(box)); draw(box); });
var pend = false;
new MutationObserver(function () { if (pend) return; pend = true; setTimeout(function () { pend = false; all(); }, 0); }).observe(app, { childList: true, subtree: true });
var q = window.matchMedia("(max-width: 767px)"); if (q.addEventListener) q.addEventListener("change", all);
window.addEventListener("load", all); all();
})();
