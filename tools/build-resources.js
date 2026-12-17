// Prerenders the Resources section and the legal pages from resources/i18n/en.js.
// Run from the repo root: node tools/build-resources.js
// Edit content in resources/i18n/*.js, layout in resources/assets/render.js, then rebuild.
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const R = require("../resources/assets/render.js");
const EN = require("../resources/i18n/en.js");
const states = JSON.parse(fs.readFileSync(path.join(ROOT, "resources/data/states.json"), "utf8"));
const LANGS = [{ code: "en", name: "English" }, { code: "es", name: "Español" }];
const SITE = "https://courselesslabs.com";
const BUILD = "20261217s";

const ORG = { "@context": "https://schema.org", "@type": "Organization", name: "Courseless Labs", url: SITE + "/", logo: SITE + "/assets/icon-512.png",
  description: "An indie studio building simulators and apps that let you practice real-world investing before you risk real money.", slogan: "Be your own guru", sameAs: ["https://www.instagram.com/courselesslabs/"] };
const WEBSITE = { "@context": "https://schema.org", "@type": "WebSite", name: "Courseless Labs", alternateName: "Courseless", url: SITE + "/",
  publisher: { "@type": "Organization", name: "Courseless Labs", url: SITE + "/" } };

function ld(obj) { return '<script type="application/ld+json">\n' + JSON.stringify(obj, null, 2).replace(/</g, "\\u003c") + "\n<\/script>\n"; }

function extraLd(key) {
  const out = [];
  const crumbs = [{ "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" }];
  if (key === "hub") {
    crumbs.push({ "@type": "ListItem", position: 2, name: "Resources", item: SITE + "/resources/" });
    out.push({ "@context": "https://schema.org", "@type": "CollectionPage", name: EN.hub.title, description: EN.hub.desc, url: SITE + "/resources/", inLanguage: ["en", "es"],
      mainEntity: { "@type": "ItemList", itemListElement: ["deal", "brrrr", "wholesaling", "section8", "sourcing", "llc", "taxdeeds", "dscalc", "dsbasics", "dsproducts", "dsmargins", "dsflags", "fincalc", "finbasics", "fintypes", "finopm", "finflags", "sbcalc", "sbbasics", "sbtaxes", "sbvalidate", "sbflags", "ivcalc", "ivbasics", "ivtrade", "ivfees", "ivflags", "trwhat", "trcalc", "trstudies", "trmargin"].map((k, i) => ({ "@type": "ListItem", position: i + 1, name: EN.hub.cards[k].t, url: SITE + R.PAGES[k].path })) } });
  }
  const P = EN.pages[key];
  if (P && P.howto) {
    crumbs.push({ "@type": "ListItem", position: 2, name: "Resources", item: SITE + "/resources/" }, { "@type": "ListItem", position: 3, name: P.crumb, item: SITE + R.PAGES[key].path });
    out.push({ "@context": "https://schema.org", "@type": "HowTo", name: "How to use the " + P.crumb, description: R.strip(P.intro),
      step: P.howto.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: R.strip(s) })) });
    out.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: P.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  }
  if (R.PAGES[key] && R.PAGES[key].kind === "guide" && key.indexOf("fin") === 0) {
    crumbs.push({ "@type": "ListItem", position: 2, name: "Resources", item: SITE + "/resources/" }, { "@type": "ListItem", position: 3, name: EN.hub.niches.realestate, item: SITE + "/resources/#g-realestate" },
      { "@type": "ListItem", position: 4, name: EN.hub.niches.financing, item: SITE + "/resources/financing/" });
    if (key !== "fincalc") crumbs.push({ "@type": "ListItem", position: 5, name: EN.guides[key].crumb, item: SITE + R.PAGES[key].path });
  } else if (R.PAGES[key] && R.PAGES[key].kind === "guide" && key.indexOf("tr") === 0) {
    crumbs.push({ "@type": "ListItem", position: 2, name: "Resources", item: SITE + "/resources/" }, { "@type": "ListItem", position: 3, name: EN.hub.niches.basics, item: SITE + "/resources/investing-basics/" },
      { "@type": "ListItem", position: 4, name: "Trading", item: SITE + "/resources/investing-basics/trading/" });
    if (key !== "trwhat") crumbs.push({ "@type": "ListItem", position: 5, name: EN.guides[key].crumb, item: SITE + R.PAGES[key].path });
  } else if (R.PAGES[key] && R.PAGES[key].kind === "guide") crumbs.push({ "@type": "ListItem", position: 2, name: "Resources", item: SITE + "/resources/" }, { "@type": "ListItem", position: 3, name: EN.guides[key].crumb, item: SITE + R.PAGES[key].path });
  if (R.PAGES[key] && R.PAGES[key].kind === "guide" && EN.guides[key] && EN.guides[key].faq) out.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: EN.guides[key].faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  if (key === "packs") crumbs.push({ "@type": "ListItem", position: 2, name: "Packs", item: SITE + "/packs/" });
  if (R.PAGES[key] && R.PAGES[key].kind === "legal") crumbs.push({ "@type": "ListItem", position: 2, name: EN.pages[key].crumb || EN.pages[key].h1, item: SITE + R.PAGES[key].path });
  if (crumbs.length > 1) out.push({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs });
  return out;
}

function html(key) {
  const kind = R.PAGES[key].kind;
  const m = R.meta(key, EN);
  const url = SITE + R.PAGES[key].path;
  const state = kind === "tool" ? R.initialState(key, EN) : {};
  if (key === "section8") state.s8 = {};
  const body = R.page(key, EN, EN, { states }, LANGS, state);
  const legalComment = kind === "legal" ? "<!-- TEMPLATE PENDING LEGAL REVIEW: this page is a plain-language draft and has not been reviewed by a lawyer. -->\n" : "";
  const esc = R.esc;
  return "<!doctype html>\n" + legalComment + '<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + esc(m.title) + "</title>\n" +
    '<meta name="description" content="' + esc(m.desc) + '">\n' +
    '<link rel="canonical" href="' + url + '">\n' +
    '<meta property="og:type" content="website">\n<meta property="og:site_name" content="Courseless Labs">\n<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="es_US">\n' +
    '<meta property="og:title" content="' + esc(m.title) + '">\n<meta property="og:description" content="' + esc(m.desc) + '">\n<meta property="og:url" content="' + url + '">\n' +
    '<meta property="og:image" content="' + SITE + '/assets/og-image.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="Courseless Labs — Be your own guru">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="' + esc(m.title) + '">\n<meta name="twitter:description" content="' + esc(m.desc) + '">\n<meta name="twitter:image" content="' + SITE + '/assets/og-image.png">\n<meta name="twitter:image:alt" content="Courseless Labs — Be your own guru">\n' +
    '<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">\n<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png">\n<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">\n<link rel="icon" type="image/png" sizes="512x512" href="/assets/icon-512.png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<meta name="theme-color" content="#0B0B0B">\n' +
    '<link rel="preload" href="/fonts/unbounded-var-latin.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="/fonts/inter-var-latin.woff2" as="font" type="font/woff2" crossorigin>\n' +
    '<link rel="stylesheet" href="/css/style.css?v=' + BUILD + '">\n<link rel="stylesheet" href="/resources/assets/resources.css?v=' + BUILD + '">\n' +
    "<script>try{var l=localStorage.getItem('cl-lang');if(l&&l!=='en'){document.documentElement.lang=l;document.documentElement.className+=' i18n-pending'}}catch(e){}<\/script>\n" +
    ld(ORG) + ld(WEBSITE) + extraLd(key).map(ld).join("") +
    "</head>\n" + '<body data-page="' + key + '">\n' +
    '<div class="aurora" aria-hidden="true"><span class="a1"></span><span class="a2"></span><span class="a3"></span><span class="a4"></span></div>\n' +
    '<div id="app">\n' + body + "\n</div>\n" +
    '<script src="/resources/i18n/en.js?v=' + BUILD + '"><\/script>\n<script src="/resources/assets/calc.js?v=' + BUILD + '"><\/script>\n<script src="/resources/assets/render.js?v=' + BUILD + '"><\/script>\n<script src="/resources/assets/app.js?v=' + BUILD + '"><\/script>\n<script src=\"/resources/assets/mobile.js?v=' + BUILD + '\" defer><\/script>\n' +
    (["sourcing", "llc", "taxdeeds", "packs"].indexOf(key) >= 0 ? '<script src="/resources/assets/extras.js?v=' + BUILD + '" defer><\/script>\n' : "") + (key === "hub" ? '<script src="/resources/assets/chart.js?v=' + BUILD + '" defer><\/script>\n<script src="/resources/assets/request.js?v=' + BUILD + '" defer><\/script>\n' : "") +
    "</body>\n</html>\n";
}

let n = 0;
for (const key of Object.keys(R.PAGES)) {
  const out = path.join(ROOT, R.PAGES[key].path, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html(key));
  n++;
  const m = R.meta(key, EN);
  console.log(R.PAGES[key].path.padEnd(30), String(m.title.length).padStart(3), String(m.desc.length).padStart(4), m.title);
}
console.log("built " + n + " pages");
