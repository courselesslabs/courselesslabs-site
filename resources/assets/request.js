/* Courseless Labs: "What's your guru selling?" suggestion form on the Resources hub.
   Sends to FormSubmit's AJAX endpoint (no page reload). Submissions go only to the
   Courseless Labs inbox by email; nothing is published on the site.
   The same script is used for English and Spanish: messages are read from the
   rendered page, so they follow the language switch. */
(function () {
"use strict";

/* ---------- backend config ----------
   MX lookup for courselesslabs.com (Dec 16, 2026): 10 fwd1.porkbun.com, 20 fwd2.porkbun.com (Porkbun email forwarding).
   FormSubmit needs a one-time activation: the first real submission sends an
   "Activate Form" email to this inbox, and someone must click the link in it. */
var REQUEST_ENDPOINT = "https://formsubmit.co/ajax/hello@courselesslabs.com";
var REQUEST_ENABLED = true; // set false to switch submissions off (shows the "not open yet" message)
/* ------------------------------------ */

var app = document.getElementById("app");
if (!app) return;
var saved = { suggestion: "", topic: 0, email: "" }; // topic kept by option index, so it survives a language switch
var lastMsg = null; // { kind: "ok"|"err"|"off", lang: code } kept across a language switch
var busy = false;

function msgs() {
  var L = window.CL_I18N && (window.CL_I18N[document.documentElement.lang] || window.CL_I18N.en);
  return (L && L.hub && L.hub.request) || (window.CL_I18N && window.CL_I18N.en.hub.request);
}
function form() { return app.querySelector("form[data-request]"); }
function setMsg(kind) {
  var f = form(); if (!f) return;
  var m = f.querySelector("#gr-msg"), Q = msgs();
  m.className = "guru-msg" + (kind ? " is-" + kind : "");
  m.textContent = kind === "ok" ? Q.ok : kind === "off" ? Q.off : kind === "err" ? Q.errSend : "";
  lastMsg = kind ? { kind: kind } : null;
}
function fieldError(f, id, errId, on) {
  var el = f.querySelector("#" + id), err = f.querySelector("#" + errId);
  if (on) { el.setAttribute("aria-invalid", "true"); err.hidden = false; }
  else { el.removeAttribute("aria-invalid"); err.hidden = true; }
}
function restore() {
  var f = form(); if (!f) return;
  ["suggestion", "email"].forEach(function (n) { if (saved[n]) f.elements[n].value = saved[n]; });
  if (saved.topic > 0 && saved.topic < f.elements.topic.options.length) f.elements.topic.selectedIndex = saved.topic;
  if (lastMsg) { var k = lastMsg.kind; setMsg(k); }
}
restore();

// Keep what people typed if they switch language (the hub re-renders).
app.addEventListener("input", remember);
app.addEventListener("change", remember);
function remember(e) {
  var t = e.target; if (!t.form || !t.form.hasAttribute("data-request")) return;
  if (t.name === "topic") saved.topic = t.selectedIndex;
  else if (t.name in saved) saved[t.name] = t.value;
  if (t.name === "suggestion" && t.value.trim()) fieldError(t.form, "gr-claim", "gr-claim-err", false);
  if (t.name === "email") fieldError(t.form, "gr-email", "gr-email-err", false);
}
if (window.MutationObserver) new MutationObserver(function () { if (form() && !form().elements.suggestion.value && (saved.suggestion || saved.topic || saved.email)) restore(); else if (form() && lastMsg && !form().querySelector("#gr-msg").textContent) restore(); }).observe(app, { childList: true });

app.addEventListener("submit", function (e) {
  var f = e.target; if (!f.hasAttribute || !f.hasAttribute("data-request")) return;
  e.preventDefault();
  if (busy) return;
  var Q = msgs();
  var claim = f.elements.suggestion, email = f.elements.email, topic = f.elements.topic, honey = f.elements._honey;

  // Honeypot: bots fill hidden fields. Pretend it worked and send nothing.
  if (honey && honey.value) { f.reset(); saved = { suggestion: "", topic: 0, email: "" }; setMsg("ok"); return; }

  var bad = false, first = null;
  var claimBad = !claim.value.trim();
  fieldError(f, "gr-claim", "gr-claim-err", claimBad);
  if (claimBad) { bad = true; first = claim; }
  var v = email.value.trim();
  var emailBad = !!v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  fieldError(f, "gr-email", "gr-email-err", emailBad);
  if (emailBad && !first) { bad = true; first = email; } else if (emailBad) bad = true;
  if (bad) { setMsg(null); first.focus(); return; }

  if (!REQUEST_ENABLED) { setMsg("off"); return; }

  var btn = f.querySelector('button[type="submit"]');
  var payload = {
    suggestion: claim.value.trim(),
    topic: topic.value || "",
    _subject: "Courseless resource request",
    _captcha: "false",
    _template: "table",
    _honey: ""
  };
  if (v) { payload.email = v; payload._replyto = v; }
  busy = true; btn.disabled = true; btn.textContent = Q.sending;
  setMsg(null);
  fetch(REQUEST_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(payload)
  }).then(function (r) {
    return r.json().catch(function () { return {}; }).then(function (d) {
      var ok = r.ok && (d.success === true || d.success === "true");
      if (!ok) throw new Error("send failed");
      f.reset(); saved = { suggestion: "", topic: 0, email: "" };
      setMsg("ok");
    });
  }).catch(function () {
    setMsg("err");
  }).then(function () {
    busy = false;
    var b = form() && form().querySelector('button[type="submit"]');
    if (b) { b.disabled = false; b.textContent = msgs().send; }
  });
});
})();
