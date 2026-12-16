#!/usr/bin/env node
/* Fetches public, no-key data and writes resources/data/rates.json for the rates & inflation chart.
   Sources (all public domain / freely reusable, no API key):
     - 30-year fixed mortgage rate: Freddie Mac Primary Mortgage Market Survey, via FRED series MORTGAGE30US (weekly)
     - Federal funds effective rate: Federal Reserve via FRED series FEDFUNDS (monthly average)
     - CPI inflation, year over year: BLS CPI-U, all urban consumers, seasonally adjusted, via FRED series CPIAUCSL (monthly)
   Run from the repo root: node tools/update-rates.js
   Used by .github/workflows/update-rates.yml once a day. Keeps the full history so the chart can show 1Y, 5Y, 10Y and Max. */
"use strict";
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "..", "resources", "data", "rates.json");
const YEARS = 0; // 0 = full history (the chart offers 1Y, 5Y, 10Y and Max)

async function series(id) {
  const url = "https://fred.stlouisfed.org/graph/fredgraph.csv?id=" + id;
  const res = await fetch(url, { headers: { "User-Agent": "courselesslabs-site rates updater" } });
  if (!res.ok) throw new Error(id + ": HTTP " + res.status);
  const text = await res.text();
  const rows = [];
  for (const line of text.trim().split(/\r?\n/).slice(1)) {
    const [d, v] = line.split(",");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) continue;
    const n = Number(v);
    if (v === "." || v === "" || !isFinite(n)) continue;
    rows.push([d, n]);
  }
  if (rows.length < 24) throw new Error(id + ": too few rows (" + rows.length + ")");
  return rows;
}
const r2 = (n) => Math.round(n * 100) / 100;
function since(rows, start) { return rows.filter((r) => r[0] >= start); }

(async () => {
  const [mort, ff, cpi] = await Promise.all([series("MORTGAGE30US"), series("FEDFUNDS"), series("CPIAUCSL")]);
  // CPI year-over-year change
  const byMonth = new Map(cpi.map(([d, v]) => [d.slice(0, 7), v]));
  const yoy = [];
  for (const [d, v] of cpi) {
    const [y, m] = d.split("-").map(Number);
    const prev = byMonth.get((y - 1) + "-" + String(m).padStart(2, "0"));
    if (prev) yoy.push([d, r2((v / prev - 1) * 100)]);
  }
  const last = [mort, ff, yoy].map((s) => s[s.length - 1][0]).sort()[0];
  const start = YEARS ? (Number(last.slice(0, 4)) - YEARS) + last.slice(4) : "0000";
  const pack = (rows, freq) => {
    const pts = since(rows, start);
    const l = rows[rows.length - 1];
    return { freq, latest: { date: l[0], value: r2(l[1]) }, points: pts.map(([d, v]) => [d, r2(v)]) };
  };
  const today = new Date().toISOString().slice(0, 10);
  const out = {
    updated: today,
    series: {
      mortgage30: Object.assign({ id: "MORTGAGE30US", source: "Freddie Mac PMMS via FRED" }, pack(mort, "weekly")),
      fedfunds: Object.assign({ id: "FEDFUNDS", source: "Federal Reserve via FRED" }, pack(ff, "monthly")),
      cpi: Object.assign({ id: "CPIAUCSL", source: "BLS CPI-U via FRED", measure: "year-over-year % change" }, pack(yoy, "monthly"))
    }
  };
  // sanity checks: refuse to write nonsense
  const m = out.series.mortgage30.latest.value, f = out.series.fedfunds.latest.value, c = out.series.cpi.latest.value;
  if (!(m > 0 && m < 25 && f >= 0 && f < 25 && c > -10 && c < 30)) throw new Error("values out of range: " + [m, f, c]);
  let prev = null;
  try { prev = JSON.parse(fs.readFileSync(OUT, "utf8")); } catch (e) {}
  if (prev) { const p = Object.assign({}, prev); delete p.updated; const n = Object.assign({}, out); delete n.updated;
    if (JSON.stringify(p) === JSON.stringify(n)) { console.log("rates unchanged"); return; } }
  fs.writeFileSync(OUT, JSON.stringify(out) + "\n");
  console.log("wrote", OUT, "mortgage", m, "fedfunds", f, "cpi yoy", c);
})().catch((e) => { console.error(e.message); process.exit(1); });
