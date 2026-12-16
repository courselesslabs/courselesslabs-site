/* Courseless Labs — /links page. Buttons are rendered from the LINKS array.

   TO ADD A PRODUCT OR LINK: copy one object below, edit it, and place it in the
   order you want it to appear. Fields:
     title, sub    — button text and its one-line subtitle
     href          — "../curb-appeal/" style paths for pages on this site, or a full https:// URL
     icon          — one of the keys in ICONS below
     thumb         — optional image URL shown instead of the icon (add thumbAlt for its alt text)
     external      — true opens in a new tab
     hidden        — true keeps the entry off the page until you flip it to false
     muted         — true shows a dimmed, non-clickable card (no href needed)
*/
var LINKS = [
  { title: "Curb Appeal", sub: "In development — follow the build", href: "../curb-appeal/", icon: "house", thumb: "../images/curb-appeal-thumb-640.jpg", thumbAlt: "Concept art for Curb Appeal" },
  { title: "Free resources", sub: "Real estate calculators and guides", href: "../resources/", icon: "calc" },
  { title: "Our website", sub: "courselesslabs.com", href: "../", icon: "globe" },
  { title: "Instagram", sub: "@courselesslabs", href: "https://www.instagram.com/courselesslabs/", icon: "instagram", external: true },
  // Un-hide X and YouTube once the accounts exist (set the real URL, then hidden: false).
  { title: "X", sub: "@courselesslabs", href: "https://x.com/courselesslabs", icon: "x", external: true, hidden: true },
  { title: "YouTube", sub: "@courselesslabs", href: "https://www.youtube.com/@courselesslabs", icon: "youtube", external: true, hidden: true },
  { title: "More coming soon", sub: "New simulators and apps are in the lab", icon: "plus", muted: true }
];

var ICONS = {
  house: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 10.5V20h13v-9.5" fill="currentColor"/><rect x="10" y="14" width="4" height="6" fill="#0B0B0B"/></svg>',
  calc: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/></svg>',
  globe: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 4l14 16M19 4 5 20"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
};

function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }

function render(){
  var list = document.getElementById("links-list");
  if(!list) return;
  list.innerHTML = LINKS.filter(function(l){ return !l.hidden; }).map(function(l){
    var inner = (l.thumb ? '<span class="link-thumb"><img src="' + esc(l.thumb) + '" alt="' + esc(l.thumbAlt || "") + '" width="64" height="64" loading="lazy"></span>' : '<span class="link-icon">' + (ICONS[l.icon] || "") + '</span>') +
      '<span class="link-text"><strong>' + esc(l.title) + '</strong><span>' + esc(l.sub) + '</span></span>' +
      (l.muted ? "" : '<span class="link-arrow" aria-hidden="true">→</span>');
    if(l.muted || !l.href) return '<div class="link-btn is-muted">' + inner + '</div>';
    return '<a class="link-btn" href="' + esc(l.href) + '"' + (l.external ? ' target="_blank" rel="noopener me"' : "") + '>' + inner + '</a>';
  }).join("");
}
render();
