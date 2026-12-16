/* Courseless Labs: rates & inflation line chart (vanilla JS, inline SVG).
   Reads /resources/data/rates.json, which a daily GitHub Actions workflow refreshes from public FRED data.
   Used on the home page (English) and in the Financing section of /resources/ (English and Spanish).
   Nothing is stored or sent; the only request is for the site's own JSON file. */
(function () {
"use strict";
var T = {
  en: {
    mortgage30: "30-year mortgage", fedfunds: "Fed funds rate", cpi: "Inflation (CPI, yearly)",
    asOf: "as of", updated: "Updated",
    source: "Sources: Freddie Mac Primary Mortgage Market Survey (30-year rate), Federal Reserve (fed funds) and BLS CPI-U (inflation), via",
    note: "Informational only, not financial advice.",
    chartLabel: "Line chart of the 30-year mortgage rate, the fed funds rate and yearly CPI inflation over the last five years",
    unavailable: "Chart data couldn’t load."
  },
  es: {
    mortgage30: "Hipoteca a 30 años", fedfunds: "Tasa de fondos federales", cpi: "Inflación (IPC, anual)",
    asOf: "al", updated: "Actualizado",
    source: "Fuentes: Freddie Mac Primary Mortgage Market Survey (tasa a 30 años), la Reserva Federal (fondos federales) y el IPC-U de BLS (inflación), vía",
    note: "Solo informativo, no es asesoría financiera.",
    chartLabel: "Gráfica de líneas de la tasa hipotecaria a 30 años, la tasa de fondos federales y la inflación anual del IPC en los últimos cinco años",
    unavailable: "No se pudieron cargar los datos de la gráfica."
  }
};
var KEYS = ["mortgage30", "fedfunds", "cpi"];
var cache = null;

function langOf(el) {
  var l = el.getAttribute("data-chart-lang") || document.documentElement.lang || "en";
  return T[l] ? l : "en";
}
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function pct(v, lang) { return new Intl.NumberFormat(lang === "es" ? "es-US" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v) + "%"; }
function dateStr(d, lang, long) {
  var dt = new Date(d + "T12:00:00Z");
  return new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", long ? { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" } : { year: "numeric", month: "short", timeZone: "UTC" }).format(dt);
}
function ts(d) { return new Date(d + "T00:00:00Z").getTime(); }

function svg(data, lang, mini, W) {
  var t = T[lang];
  var H = mini ? 150 : (W < 520 ? 240 : 320);
  var padL = 40, padR = 12, padT = 12, padB = 28;
  var all = [];
  KEYS.forEach(function (k) { data.series[k].points.forEach(function (p) { all.push(p); }); });
  var xs = all.map(function (p) { return ts(p[0]); });
  var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
  var ys = all.map(function (p) { return p[1]; });
  var yMin = Math.min(0, Math.floor(Math.min.apply(null, ys))), yMax = Math.ceil(Math.max.apply(null, ys)) + 0.5;
  var step = yMax - yMin > 8 ? 2 : 1;
  yMax = Math.ceil(yMax / step) * step;
  function X(d) { return padL + (ts(d) - x0) / (x1 - x0) * (W - padL - padR); }
  function Y(v) { return padT + (yMax - v) / (yMax - yMin) * (H - padT - padB); }
  var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(t.chartLabel) + '" class="rates-svg">';
  for (var v = yMin; v <= yMax + 1e-9; v += step) {
    var y = Y(v);
    s += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" class="rates-grid"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" class="rates-tick">' + v + "%</text>";
  }
  var y0 = new Date(x0).getUTCFullYear(), yEnd = new Date(x1).getUTCFullYear();
  var every = mini || W < 520 ? 2 : 1;
  for (var yr = y0 + 1; yr <= yEnd; yr++) {
    if ((yr - y0) % every) continue;
    var xx = X(yr + "-01-01");
    if (xx < padL || xx > W - padR - 10) continue;
    s += '<text x="' + xx.toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" class="rates-tick">' + yr + "</text>";
  }
  KEYS.forEach(function (k) {
    var pts = data.series[k].points;
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join(" ");
    s += '<path d="' + d + '" class="rates-line s-' + k + '"/>';
    var l = pts[pts.length - 1];
    s += '<circle cx="' + X(l[0]).toFixed(1) + '" cy="' + Y(l[1]).toFixed(1) + '" r="' + (mini ? 3 : 4) + '" class="rates-dot s-' + k + '"/>';
  });
  return s + "</svg>";
}

function render(el, data) {
  var lang = langOf(el), t = T[lang], mini = el.getAttribute("data-size") === "mini";
  var W = Math.max(280, Math.round(el.clientWidth || 640) - (mini ? 0 : 0));
  var h = '<div class="rates-legend">' + KEYS.map(function (k) {
    var l = data.series[k].latest;
    return '<div class="rates-item s-' + k + '"><span class="rates-name"><i aria-hidden="true"></i>' + esc(t[k]) + '</span><strong>' + pct(l.value, lang) + "</strong>" +
      (mini ? "" : '<span class="rates-asof">' + esc(t.asOf) + " " + esc(dateStr(l.date, lang, true)) + "</span>") + "</div>";
  }).join("") + "</div>";
  h += svg(data, lang, mini, W);
  if (!mini) {
    h += '<p class="rates-foot">' + esc(t.source) + ' <a href="https://fred.stlouisfed.org/" target="_blank" rel="noopener">FRED</a>. ' +
      esc(t.updated) + " " + esc(dateStr(data.updated, lang, true)) + ". " + esc(t.note) + "</p>";
  } else {
    h += '<p class="rates-foot">' + esc(t.updated) + " " + esc(dateStr(data.updated, lang, true)) + " · FRED · " + esc(t.note) + "</p>";
  }
  el.innerHTML = h;
  el.setAttribute("data-w", W);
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
