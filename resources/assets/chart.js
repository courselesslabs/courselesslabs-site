/* Courseless Labs: rates & inflation line chart (vanilla JS, inline SVG).
   Reads /resources/data/rates.json, which a daily GitHub Actions workflow refreshes from public FRED data.
   Full chart (Financing section of /resources/, English and Spanish): hover, tap, drag or arrow keys show a
   crosshair and tooltip; the callouts update to that date; 1Y/5Y/10Y/Max ranges; legend chips toggle series.
   Mini chart (home page): static 5-year view inside a link.
   Nothing is stored or sent; the only request is for the site's own JSON file. */
(function () {
"use strict";
var T = {
  en: {
    mortgage30: "30-year mortgage", fedfunds: "Fed funds rate", cpi: "Inflation (CPI, yearly)",
    asOf: "as of", updated: "Updated",
    source: "Sources: Freddie Mac Primary Mortgage Market Survey (30-year rate), Federal Reserve (fed funds) and BLS CPI-U (inflation), via",
    note: "Informational only, not financial advice.",
    chartLabel: "Interactive line chart of the 30-year mortgage rate, the fed funds rate and yearly CPI inflation. Use the left and right arrow keys to move through dates.",
    miniLabel: "Line chart of the 30-year mortgage rate, the fed funds rate and yearly CPI inflation over the last five years",
    unavailable: "Chart data couldn’t load.",
    rangeLabel: "Time range", seriesLabel: "Show or hide a line",
    r1: "1Y", r5: "5Y", r10: "10Y", rmax: "Max",
    hint: "Hover, tap or use arrow keys to see any date.",
    na: "n/a", showing: "Showing"
  },
  es: {
    mortgage30: "Hipoteca a 30 años", fedfunds: "Tasa de fondos federales", cpi: "Inflación (IPC, anual)",
    asOf: "al", updated: "Actualizado",
    source: "Fuentes: Freddie Mac Primary Mortgage Market Survey (tasa a 30 años), la Reserva Federal (fondos federales) y el IPC-U de BLS (inflación), vía",
    note: "Solo informativo, no es asesoría financiera.",
    chartLabel: "Gráfica interactiva de líneas de la tasa hipotecaria a 30 años, la tasa de fondos federales y la inflación anual del IPC. Usa las flechas izquierda y derecha para recorrer las fechas.",
    miniLabel: "Gráfica de líneas de la tasa hipotecaria a 30 años, la tasa de fondos federales y la inflación anual del IPC en los últimos cinco años",
    unavailable: "No se pudieron cargar los datos de la gráfica.",
    rangeLabel: "Periodo", seriesLabel: "Mostrar u ocultar una línea",
    r1: "1A", r5: "5A", r10: "10A", rmax: "Todo",
    hint: "Pasa el cursor, toca o usa las flechas para ver cualquier fecha.",
    na: "n/d", showing: "Mostrando"
  }
};
var KEYS = ["mortgage30", "fedfunds", "cpi"];
var RANGES = [["1", "r1"], ["5", "r5"], ["10", "r10"], ["max", "rmax"]];
var cache = null;
var states = typeof WeakMap === "function" ? new WeakMap() : null;

function langOf(el) {
  var l = el.getAttribute("data-chart-lang") || document.documentElement.lang || "en";
  return T[l] ? l : "en";
}
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function pct(v, lang) { return v == null ? T[lang].na : new Intl.NumberFormat(lang === "es" ? "es-US" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v) + "%"; }
function dateStr(d, lang, long) {
  var dt = new Date(d + "T12:00:00Z");
  return new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", long ? { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" } : { year: "numeric", month: "short", timeZone: "UTC" }).format(dt);
}
function ts(d) { return new Date(d + "T00:00:00Z").getTime(); }
function iso(t) { return new Date(t).toISOString().slice(0, 10); }

/* latest point at or before time t (binary search); null if none */
function atOrBefore(points, t) {
  var lo = 0, hi = points.length - 1, ans = -1;
  while (lo <= hi) { var mid = (lo + hi) >> 1; if (points[mid]._t <= t) { ans = mid; lo = mid + 1; } else hi = mid - 1; }
  return ans < 0 ? null : points[ans];
}

function prep(data) {
  if (data._prepped) return data;
  KEYS.forEach(function (k) { data.series[k].points.forEach(function (p) { p._t = ts(p[0]); }); });
  data._prepped = true;
  return data;
}

function stateOf(el) {
  var st = states.get(el);
  if (!st) { st = { range: "5", on: { mortgage30: true, fedfunds: true, cpi: true }, cursor: null }; states.set(el, st); }
  return st;
}

function view(data, st, mini) {
  var range = mini ? "5" : st.range;
  var end = Math.max.apply(null, KEYS.map(function (k) { var p = data.series[k].points; return p[p.length - 1]._t; }));
  var start;
  if (range === "max") start = Math.min.apply(null, KEYS.map(function (k) { return data.series[k].points[0]._t; }));
  else { var d = new Date(end); d.setUTCFullYear(d.getUTCFullYear() - Number(range)); start = d.getTime(); }
  var vis = KEYS.filter(function (k) { return mini || st.on[k]; });
  return { start: start, end: end, vis: vis };
}

function draw(data, st, lang, mini, W) {
  var t = T[lang], v = view(data, st, mini);
  var H = mini ? 150 : (W < 520 ? 240 : 320);
  var padL = 42, padR = 14, padT = 12, padB = 28;
  var ys = [];
  v.vis.forEach(function (k) {
    var pts = data.series[k].points;
    var first = atOrBefore(pts, v.start); if (first) ys.push(first[1]);
    pts.forEach(function (p) { if (p._t >= v.start && p._t <= v.end) ys.push(p[1]); });
  });
  if (!ys.length) ys = [0, 1];
  var lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys);
  var yMin = Math.min(0, Math.floor(lo));
  var span = hi - yMin;
  var step = span > 16 ? 5 : span > 8 ? 2 : 1;
  var yMax = Math.ceil((hi + 0.3) / step) * step;
  if (yMax <= yMin) yMax = yMin + step;
  function X(time) { return padL + (time - v.start) / (v.end - v.start) * (W - padL - padR); }
  function Y(val) { return padT + (yMax - val) / (yMax - yMin) * (H - padT - padB); }
  var s = '<svg viewBox="0 0 ' + W + " " + H + '" class="rates-svg" aria-hidden="true" focusable="false">';
  for (var val = yMin; val <= yMax + 1e-9; val += step) {
    var y = Y(val);
    s += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" class="rates-grid"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" class="rates-tick">' + val + "%</text>";
  }
  // x ticks: years, or months for 1Y
  var years = (v.end - v.start) / (365.25 * 864e5);
  if (years <= 1.01) {
    var d0 = new Date(v.start); d0.setUTCDate(1); d0.setUTCMonth(d0.getUTCMonth() + 1);
    var everyM = W < 520 ? 3 : 2, mi = 0;
    while (d0.getTime() <= v.end) {
      if (mi % everyM === 0) {
        var xm = X(d0.getTime());
        if (xm > padL + 8 && xm < W - padR - 8) s += '<text x="' + xm.toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" class="rates-tick">' + new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { month: "short", timeZone: "UTC" }).format(d0) + "</text>";
      }
      mi++; d0.setUTCMonth(d0.getUTCMonth() + 1);
    }
  } else {
    var y0 = new Date(v.start).getUTCFullYear(), yEnd = new Date(v.end).getUTCFullYear();
    var every = Math.max(1, Math.ceil((yEnd - y0) / (mini || W < 520 ? 4 : 8)));
    for (var yr = y0 + 1; yr <= yEnd; yr++) {
      if ((yr - y0) % every && yr !== yEnd) continue;
      if (yr !== yEnd && (yEnd - yr) < every * 0.6) continue;
      var xx = X(Date.UTC(yr, 0, 1));
      if (xx < padL + 6 || xx > W - padR - 12) continue;
      s += '<text x="' + xx.toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" class="rates-tick">' + yr + "</text>";
    }
  }
  v.vis.forEach(function (k) {
    var pts = data.series[k].points, d = "", started = false;
    var first = atOrBefore(pts, v.start);
    if (first && first._t < v.start) { d += "M" + X(v.start).toFixed(1) + " " + Y(first[1]).toFixed(1); started = true; }
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (p._t < v.start || p._t > v.end) continue;
      d += (started ? "L" : "M") + X(p._t).toFixed(1) + " " + Y(p[1]).toFixed(1); started = true;
    }
    var lastP = atOrBefore(pts, v.end);
    if (lastP && pts.length && pts[pts.length - 1]._t < v.end) d += "L" + X(v.end).toFixed(1) + " " + Y(lastP[1]).toFixed(1);
    s += '<path d="' + d + '" class="rates-line s-' + k + '"/>';
    if (lastP) s += '<circle cx="' + X(Math.min(lastP._t, v.end)).toFixed(1) + '" cy="' + Y(lastP[1]).toFixed(1) + '" r="' + (mini ? 3 : 4) + '" class="rates-dot s-' + k + '"/>';
  });
  s += '<g class="rates-cursor" hidden><line class="rates-cross" y1="' + padT + '" y2="' + (H - padB) + '"></line>';
  v.vis.forEach(function (k) { s += '<circle r="4.5" class="rates-cdot s-' + k + '" data-k="' + k + '"></circle>'; });
  s += "</g></svg>";
  return { html: s, W: W, H: H, X: X, Y: Y, v: v, padL: padL, padR: padR };
}

function legend(data, st, lang, mini) {
  var t = T[lang];
  return '<div class="rates-legend"' + (mini ? "" : ' role="group" aria-label="' + esc(t.seriesLabel) + '"') + ">" + KEYS.map(function (k) {
    var l = data.series[k].latest;
    var inner = '<span class="rates-name"><i aria-hidden="true"></i>' + esc(t[k]) + '</span><strong data-val="' + k + '">' + pct(l.value, lang) + "</strong>" +
      (mini ? "" : '<span class="rates-asof" data-asof="' + k + '">' + esc(t.asOf) + " " + esc(dateStr(l.date, lang, true)) + "</span>");
    if (mini) return '<div class="rates-item s-' + k + '">' + inner + "</div>";
    return '<button type="button" class="rates-item rates-chip s-' + k + '" data-series="' + k + '" aria-pressed="' + st.on[k] + '">' + inner + "</button>";
  }).join("") + "</div>";
}

function render(el, data) {
  prep(data);
  var lang = langOf(el), t = T[lang], mini = el.getAttribute("data-size") === "mini";
  var st = stateOf(el);
  var W = Math.max(260, Math.round(el.clientWidth || 640));
  var d = draw(data, st, lang, mini, W);
  var h = "";
  if (!mini) {
    h += '<div class="rates-top"><div class="rates-ranges" role="group" aria-label="' + esc(t.rangeLabel) + '">' + RANGES.map(function (r) {
      return '<button type="button" class="rates-range" data-range="' + r[0] + '" aria-pressed="' + (st.range === r[0]) + '">' + esc(t[r[1]]) + "</button>";
    }).join("") + "</div></div>";
  }
  h += legend(data, st, lang, mini);
  h += '<div class="rates-plot"' + (mini ? "" : ' tabindex="0" role="application" aria-label="' + esc(t.chartLabel) + '"') + ">" + d.html + (mini ? "" : '<div class="rates-tip" hidden></div>') + "</div>";
  if (!mini) h += '<p class="sr-only rates-live" aria-live="polite"></p><p class="rates-hint">' + esc(t.hint) + "</p>";
  if (!mini) {
    h += '<p class="rates-foot">' + esc(t.source) + ' <a href="https://fred.stlouisfed.org/" target="_blank" rel="noopener">FRED</a>. ' +
      esc(t.updated) + " " + esc(dateStr(data.updated, lang, true)) + ". " + esc(t.note) + "</p>";
  } else {
    h += '<p class="rates-foot">' + esc(t.updated) + " " + esc(dateStr(data.updated, lang, true)) + " · FRED · " + esc(t.note) + "</p>";
  }
  el.innerHTML = h;
  el.setAttribute("data-w", W);
  el._draw = d;
  if (!mini) { bindInteractive(el, data); if (st.cursor != null) showAt(el, data, st.cursor, false); }
}

/* dates the keyboard steps through: union of visible series dates inside the view */
function steps(data, d) {
  var set = {};
  d.v.vis.forEach(function (k) { data.series[k].points.forEach(function (p) { if (p._t >= d.v.start && p._t <= d.v.end) set[p._t] = 1; }); });
  return Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
}

function showAt(el, data, time, announce) {
  var d = el._draw, lang = langOf(el), t = T[lang], st = stateOf(el);
  time = Math.max(d.v.start, Math.min(d.v.end, time));
  st.cursor = time;
  var plot = el.querySelector(".rates-plot"), svg = plot.querySelector("svg");
  var g = svg.querySelector(".rates-cursor"); g.removeAttribute("hidden");
  var x = d.X(time);
  var line = g.querySelector(".rates-cross"); line.setAttribute("x1", x.toFixed(1)); line.setAttribute("x2", x.toFixed(1));
  var vals = {}, labelDate = null;
  d.v.vis.forEach(function (k) {
    var p = atOrBefore(data.series[k].points, time);
    var c = g.querySelector('.rates-cdot[data-k="' + k + '"]');
    if (!p) { if (c) c.setAttribute("hidden", ""); vals[k] = null; return; }
    vals[k] = p;
    if (c) { c.removeAttribute("hidden"); c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", d.Y(p[1]).toFixed(1)); }
  });
  // tooltip date: the hovered date itself
  var ds = iso(time);
  var tip = plot.querySelector(".rates-tip");
  tip.innerHTML = '<strong class="rates-tip-date">' + esc(dateStr(ds, lang, true)) + "</strong>" + d.v.vis.map(function (k) {
    return '<span class="rates-tip-row s-' + k + '"><i aria-hidden="true"></i><span>' + esc(t[k]) + "</span><b>" + pct(vals[k] ? vals[k][1] : null, lang) + "</b></span>";
  }).join("");
  tip.hidden = false;
  var scale = svg.getBoundingClientRect().width / d.W;
  var px = x * scale, tw = tip.offsetWidth;
  var left = px + 14; if (left + tw > plot.clientWidth - 4) left = px - tw - 14; if (left < 4) left = 4;
  tip.style.left = left + "px";
  tip.style.top = "8px";
  // callouts update to hovered point
  KEYS.forEach(function (k) {
    var strong = el.querySelector('[data-val="' + k + '"]'), asof = el.querySelector('[data-asof="' + k + '"]');
    if (!strong) return;
    if (d.v.vis.indexOf(k) < 0) return;
    strong.textContent = pct(vals[k] ? vals[k][1] : null, lang);
    if (asof) asof.textContent = vals[k] ? t.asOf + " " + dateStr(vals[k][0], lang, true) : "";
  });
  el.classList.add("is-hover");
  if (announce) {
    var live = el.querySelector(".rates-live");
    if (live) live.textContent = dateStr(ds, lang, true) + ". " + d.v.vis.map(function (k) { return t[k] + " " + pct(vals[k] ? vals[k][1] : null, lang); }).join(". ");
  }
}

function clearHover(el, data) {
  var st = stateOf(el), lang = langOf(el), t = T[lang];
  st.cursor = null;
  var g = el.querySelector(".rates-cursor"); if (g) g.setAttribute("hidden", "");
  var tip = el.querySelector(".rates-tip"); if (tip) tip.hidden = true;
  KEYS.forEach(function (k) {
    var l = data.series[k].latest;
    var strong = el.querySelector('[data-val="' + k + '"]'), asof = el.querySelector('[data-asof="' + k + '"]');
    if (strong) strong.textContent = pct(l.value, lang);
    if (asof) asof.textContent = t.asOf + " " + dateStr(l.date, lang, true);
  });
  el.classList.remove("is-hover");
}

function bindInteractive(el, data) {
  var plot = el.querySelector(".rates-plot"), svg = plot.querySelector("svg");
  function timeFromEvent(e) {
    var d = el._draw, r = svg.getBoundingClientRect();
    var vx = (e.clientX - r.left) / r.width * d.W;
    var f = (vx - d.padL) / (d.W - d.padL - d.padR);
    return d.v.start + Math.max(0, Math.min(1, f)) * (d.v.end - d.v.start);
  }
  var touching = false;
  plot.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch" && !touching) return;
    showAt(el, data, timeFromEvent(e), false);
  });
  plot.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "touch" || e.pointerType === "pen") { touching = true; showAt(el, data, timeFromEvent(e), true); }
  });
  plot.addEventListener("pointerup", function () { touching = false; });
  plot.addEventListener("pointerleave", function (e) {
    if (e.pointerType === "mouse") clearHover(el, data);
  });
  plot.addEventListener("keydown", function (e) {
    var d = el._draw, st = stateOf(el), arr = steps(data, d);
    if (!arr.length) return;
    var cur = st.cursor, idx = -1;
    if (cur != null) { for (var i = 0; i < arr.length; i++) { if (arr[i] <= cur + 1) idx = i; } }
    var k = e.key;
    if (k === "ArrowRight" || k === "ArrowUp") idx = cur == null ? arr.length - 1 : Math.min(arr.length - 1, idx + 1);
    else if (k === "ArrowLeft" || k === "ArrowDown") idx = cur == null ? arr.length - 1 : Math.max(0, idx - 1);
    else if (k === "Home") idx = 0;
    else if (k === "End") idx = arr.length - 1;
    else if (k === "Escape") { clearHover(el, data); return; }
    else return;
    e.preventDefault();
    showAt(el, data, arr[idx], true);
  });
  plot.addEventListener("blur", function () { clearHover(el, data); });
  Array.prototype.forEach.call(el.querySelectorAll("[data-range]"), function (b) {
    b.addEventListener("click", function () {
      var st = stateOf(el); st.range = b.getAttribute("data-range"); st.cursor = null;
      render(el, data);
      var nb = el.querySelector('[data-range="' + st.range + '"]'); if (nb) nb.focus();
    });
  });
  Array.prototype.forEach.call(el.querySelectorAll("[data-series]"), function (b) {
    b.addEventListener("click", function () {
      var st = stateOf(el), k = b.getAttribute("data-series");
      var onCount = KEYS.filter(function (x) { return st.on[x]; }).length;
      if (st.on[k] && onCount === 1) return; // keep at least one line
      st.on[k] = !st.on[k]; st.cursor = null;
      render(el, data);
      var nb = el.querySelector('[data-series="' + k + '"]'); if (nb) nb.focus();
    });
  });
  // tap outside closes a touch tooltip
  if (!el._docBound) {
    el._docBound = true;
    document.addEventListener("pointerdown", function (e) {
      if (!el.contains(e.target) && stateOf(el).cursor != null && cache) clearHover(el, cache);
    });
  }
}

function load() {
  if (cache) return Promise.resolve(cache);
  return fetch("/resources/data/rates.json", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { cache = d; return d; });
}

function mount() {
  var els = document.querySelectorAll("[data-rates]");
  if (!els.length) return;
  load().then(function (d) {
    Array.prototype.forEach.call(els, function (el) { render(el, d); });
  }).catch(function () {
    Array.prototype.forEach.call(els, function (el) { el.innerHTML = '<p class="rates-foot">' + esc(T[langOf(el)].unavailable) + "</p>"; });
  });
}
var rt;
window.addEventListener("resize", function () {
  clearTimeout(rt);
  rt = setTimeout(function () {
    if (!cache) return;
    Array.prototype.forEach.call(document.querySelectorAll("[data-rates]"), function (el) {
      if (Math.abs(Math.round(el.clientWidth) - Number(el.getAttribute("data-w"))) > 24) render(el, cache);
    });
  }, 150);
});
window.CLChart = { mount: mount };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
