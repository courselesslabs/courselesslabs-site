/* Courseless Labs — tiny, dependency-free site script. */

/* ============================================================
   EARLY-ACCESS EMAIL SIGNUP — PARKED (no email form on the site for now).
   To bring it back: restore the form in index.html (see the comment in
   the #follow section), un-comment SIGNUP_ENDPOINT and setupSignup()
   below, and un-comment the setupSignup() call at the bottom of this file.
   Paste a Formspree (https://formspree.io/f/xxxx), Buttondown or Kit form
   URL as the endpoint; the email is POSTed as "email". While it is empty,
   the button opens Instagram instead.
   ============================================================ */
// const SIGNUP_ENDPOINT = "";

const INSTAGRAM_URL = "https://www.instagram.com/courselesslabs/";

/* ============================================================
   PRODUCTS  — one object per card. To add a new simulator or app,
   copy an object below, edit it, and put it where you want it in
   the list. No other code changes needed.
     status:  "live" (accent badge) | "soon" (grey badge, dashed card)
     art:     "house" | "soon"   (the little illustration; add more in ART)
     img:     optional { path, alt, label } — path without extension; needs path.webp, path.jpg, path-640.webp and path-640.jpg in /images (replaces art)
     cta:     { label, href }  — an https:// href opens in a new tab; "#id" scrolls on this page
   ============================================================ */
const PRODUCTS = [
  {
    name: "Curb Appeal",
    status: "live",
    badge: "In development",
    pitch: "A real-estate investing simulator with a pseudo-realistic look. Fix up houses, run the numbers, buy and rent, all at your own pace.",
    art: "house",
    img: { path: "images/curb-appeal-thumb", alt: "Concept art: a person holding a tablet on a golden-hour suburban street, looking at a run-down house among well-kept neighbors.", label: "Concept art" },
    cta: { label: "Explore Curb Appeal", href: "curb-appeal/" }
  },
  {
    name: "More coming",
    status: "soon",
    badge: "Coming later",
    pitch: "More simulators and apps that let you practice real-world decisions before you risk the real thing.",
    art: "soon",
    cta: { label: "Follow for updates", href: INSTAGRAM_URL }
  },
  {
    name: "Something new",
    status: "soon",
    badge: "In the lab",
    pitch: "We’re cooking up more ways to learn by doing. Tell us you’re in and we’ll let you know first.",
    art: "soon",
    cta: { label: "Follow for updates", href: INSTAGRAM_URL }
  }
];

const ART = {
  house: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="320" height="200" fill="#141414"/><rect y="160" width="320" height="40" fill="#1e1e1e"/><rect y="154" width="320" height="8" fill="#FF5A1F"/><path d="M60 154V90l70-50 70 50v64z" fill="#FF5A1F"/><path d="M48 94l82-60 82 60" fill="none" stroke="#0B0B0B" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><rect x="112" y="108" width="36" height="46" rx="3" fill="#0B0B0B"/><rect x="164" y="102" width="26" height="26" rx="2" fill="#0B0B0B"/><rect x="226" y="110" width="10" height="50" fill="#3a3a3a"/><circle cx="231" cy="98" r="26" fill="#B43A0F"/><circle cx="256" cy="112" r="16" fill="#D9480F"/></svg>',
  soon: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="320" height="200" fill="#141414"/><g fill="none" stroke="#3a3a3a" stroke-width="3" stroke-dasharray="8 8"><rect x="96" y="40" width="128" height="120" rx="16"/></g><text x="160" y="118" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="56" fill="#FF5A1F">?</text></svg>'
};

function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }

function cardImg(i){
  var sizes = "(min-width:900px) 360px, (min-width:640px) 50vw, 100vw";
  return '<picture><source type="image/webp" srcset="' + esc(i.path) + '-640.webp 640w, ' + esc(i.path) + '.webp 1280w" sizes="' + sizes + '">' +
    '<img src="' + esc(i.path) + '.jpg" srcset="' + esc(i.path) + '-640.jpg 640w, ' + esc(i.path) + '.jpg 1280w" sizes="' + sizes + '" width="1280" height="720" alt="' + esc(i.alt) + '" loading="lazy" decoding="async"></picture>' +
    (i.label ? '<span class="concept-tag">' + esc(i.label) + '</span>' : "");
}

function renderProducts(){
  var grid = document.getElementById("product-grid");
  if(!grid) return;
  grid.innerHTML = PRODUCTS.map(function(p){
    var soon = p.status === "soon";
    var h = p.cta.href;
    var scroll = h.charAt(0) === "#" ? ' data-scroll="' + esc(h.slice(1)) + '"' : (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : "");
    return '<article class="card' + (soon ? " soon" : "") + '">' +
      '<div class="card-art">' + (p.img ? cardImg(p.img) : (ART[p.art] || ART.soon)) + '</div>' +
      '<div class="card-body">' +
        '<span class="badge ' + (soon ? "badge-soon" : "badge-live") + '">' + esc(p.badge) + '</span>' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p>' + esc(p.pitch) + '</p>' +
        '<a class="btn btn-sm ' + (soon ? "btn-accent btn-ghost" : "btn-accent") + '" href="' + esc(p.cta.href) + '"' + scroll + '>' + esc(p.cta.label) + '</a>' +
      '</div></article>';
  }).join("");
}

/* Smooth-scroll to on-page sections when the target exists on this page. */
document.addEventListener("click", function(e){
  var a = e.target.closest && e.target.closest("[data-scroll]");
  if(!a) return;
  var el = document.getElementById(a.getAttribute("data-scroll"));
  if(el){
    e.preventDefault();
    el.scrollIntoView({behavior: "smooth", block: "start"});
    if(history.replaceState) history.replaceState(null, "", "#" + el.id);
  }
});

/* PARKED — see the note at the top of this file.
function setupSignup(){
  var form = document.getElementById("signup-form");
  if(!form) return;
  var msg = document.getElementById("form-msg");
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var email = form.elements.email.value.trim();
    if(!SIGNUP_ENDPOINT){
      msg.textContent = "Follow us on Instagram for launch news. Opening it now…";
      window.open(INSTAGRAM_URL, "_blank", "noopener");
      return;
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      msg.textContent = "Please enter a valid email address.";
      return;
    }
    msg.textContent = "Sending…";
    fetch(SIGNUP_ENDPOINT, {method: "POST", body: new FormData(form), headers: {"Accept": "application/json"}})
      .then(function(r){
        if(!r.ok) throw new Error("bad response");
        form.reset();
        msg.textContent = "You’re on the list. Thanks!";
      })
      .catch(function(){ msg.textContent = "Something went wrong. Please try again, or follow us on Instagram."; });
  });
}

*/

renderProducts();
// setupSignup();
