/* Homepage clip: plays the silent loop; "Tap for sound" swaps in the full version with audio. */
(function () {
  var box = document.getElementById("clip");
  if (!box) return;
  var v = document.getElementById("clip-video");
  var sound = document.getElementById("clip-sound");
  var replay = document.getElementById("clip-replay");
  var caption = document.getElementById("clip-caption");
  var FULL = "/assets/video/guru-full.mp4";
  var es = false;
  try { es = localStorage.getItem("cl-lang") === "es"; } catch (e) {}
  if (/[?&]lang=es\b/.test(location.search)) es = true;
  var T = es
    ? { sound: "\u25B6 Toca para o\u00EDr", replay: "\u21BB Repetir", label: "Vista previa en silencio de un video corto de Courseless Labs", full: "Video corto de Courseless Labs, con sonido", title: "Video corto sobre los cursos de gur\u00FAs" }
    : { sound: "\u25B6 Tap for sound", replay: "\u21BB Replay", label: "Silent looping preview of a short Courseless Labs video", full: "Short Courseless Labs video, with sound", title: "Short video about guru courses" };
  sound.textContent = T.sound;
  replay.textContent = T.replay;
  v.setAttribute("aria-label", T.label);
  document.getElementById("clip-label").textContent = T.title;
  if (es) { caption.hidden = false; document.documentElement.lang = "es"; }

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    v.removeAttribute("autoplay");
    v.pause();
    v.removeAttribute("src");
    var src = v.querySelector("source"); if (src) src.remove();
    v.load();
  } else {
    v.muted = true;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }

  function startFull() {
    sound.hidden = true;
    replay.hidden = true;
    v.pause();
    v.loop = false;
    v.muted = false;
    v.controls = true;
    v.preload = "auto";
    var src = v.querySelector("source"); if (src) src.remove();
    v.src = FULL;
    v.poster = "";
    v.setAttribute("aria-label", T.full);
    v.load();
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  sound.addEventListener("click", startFull);
  replay.addEventListener("click", function () { replay.hidden = true; v.currentTime = 0; var p = v.play(); if (p && p.catch) p.catch(function () {}); });
  v.addEventListener("ended", function () { if (v.src.indexOf(FULL) !== -1) replay.hidden = false; });
  v.addEventListener("play", function () { replay.hidden = true; });
})();
