/* Courseless Labs resources-v2: lead tracker (Deal Sourcing) and optional pack "notify me" forms.
   Tracker data stays in this browser (localStorage). Notify forms send only an email the visitor
   chooses to enter, plus the pack name, to the same FormSubmit endpoint as the suggestion form. */
(function () {
"use strict";
var ENDPOINT = "https://formsubmit.co/ajax/hello@courselesslabs.com";
var KEY = "cl-lead-tracker";
var app = document.getElementById("app");
if (!app) return;

function L() { var I = window.CL_I18N || {}; return I[document.documentElement.lang] || I.en; }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function load() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
function save(rows) { try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch (e) {} }

function drawTracker() {
  var box = app.querySelector("[data-tracker-list]"); if (!box) return;
  var u = L().ui2, rows = load();
  if (!rows.length) { box.innerHTML = '<p class="muted small">' + esc(u.trEmpty) + "</p>"; return; }
  box.innerHTML = '<ul class="tracker-rows">' + rows.map(function (r, i) {
    return '<li class="tracker-row"><div><strong>' + esc(r.addr) + '</strong><span class="muted small">' + esc(u.trSources[r.src] || "") + (r.notes ? " · " + esc(r.notes) : "") + "</span></div>" +
      '<select data-tr-status="' + i + '" aria-label="' + esc(u.trStatus) + '">' + u.trStatuses.map(function (s, j) { return '<option value="' + j + '"' + (Number(r.status) === j ? " selected" : "") + ">" + esc(s) + "</option>"; }).join("") + "</select>" +
      '<button type="button" class="btn btn-outline btn-sm" data-tr-del="' + i + '">' + esc(u.trRemove) + "</button></li>";
  }).join("") + "</ul>";
}

app.addEventListener("submit", function (e) {
  var f = e.target;
  if (f.matches("[data-tracker-form]")) {
    e.preventDefault();
    var addr = f.elements.addr.value.trim(); if (!addr) { f.elements.addr.focus(); return; }
    var rows = load(); rows.push({ addr: addr, src: Number(f.elements.src.value), notes: f.elements.notes.value.trim(), status: 0 }); save(rows);
    f.reset(); drawTracker();
  } else if (f.matches("[data-notify]")) {
    e.preventDefault();
    var K = L().packs, msg = f.querySelector(".guru-msg"), err = f.querySelector(".guru-err"), inp = f.elements.email;
    var email = inp.value.trim();
    err.hidden = true; inp.removeAttribute("aria-invalid");
    if (f.elements._honey && f.elements._honey.value) return;
    if (!email) { msg.textContent = K.okNoEmail; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.hidden = false; inp.setAttribute("aria-invalid", "true"); return; }
    var btn = f.querySelector("button"); btn.disabled = true;
    fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email: email, pack: f.getAttribute("data-pack"), _subject: "Courseless pack notification request", _template: "table", _captcha: "false" }) })
      .then(function (r) { if (!r.ok) throw new Error("bad"); msg.textContent = K.ok; f.reset(); })
      .catch(function () { msg.textContent = K.errSend; })
      .then(function () { btn.disabled = false; });
  }
});
app.addEventListener("click", function (e) {
  var b = e.target.closest("[data-tr-del]"); if (!b) return;
  var rows = load(); rows.splice(Number(b.getAttribute("data-tr-del")), 1); save(rows); drawTracker();
});
app.addEventListener("change", function (e) {
  var s = e.target; if (!s.matches("[data-tr-status]")) return;
  var rows = load(); var r = rows[Number(s.getAttribute("data-tr-status"))]; if (r) { r.status = Number(s.value); save(rows); }
});
new MutationObserver(drawTracker).observe(app, { childList: true });
drawTracker();
})();
