/* Emerald Mobility: Thai translation layer (clone only, 2026-11-09).
   When the app is in Thai, any text or screen-reader label that the design left in English
   is swapped for Thai. Switching back to English restores the original words.
   It changes words only, never layout. Brand and place names stay as they are. */
(function () {
  "use strict";
  /* Two Stitch screens call a language function that the export never defined (select-ride, cancel).
     Defining a harmless one stops the error; the words themselves are handled below. */
  if (!window.toggleAppLanguage) window.toggleAppLanguage = function () {};
  if (!window.toggleLanguage) window.toggleLanguage = function () {};

  var DICT = window.EM_TH_DICT || {};
  var RULES = window.EM_TH_RULES || [];
  var ATTRS = ["aria-label", "placeholder", "title", "alt"];
  var textOrig = new WeakMap();   // text node -> {en, th}
  var busy = false, obs = null;

  function isTh() { return document.documentElement.lang === "th"; }

  function tr(s) {
    var key = s.replace(/\s+/g, " ").trim();
    if (!key || !/[A-Za-z]/.test(key)) return null;
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];
    for (var i = 0; i < RULES.length; i++) {
      var m = key.match(RULES[i][0]);
      if (m) return typeof RULES[i][1] === "function" ? RULES[i][1].apply(null, m) : key.replace(RULES[i][0], RULES[i][1]);
    }
    return null;
  }

  function harvest() {
    /* the design's own English/Thai pairs (data-en / data-th) join the dictionary */
    document.querySelectorAll("[data-en][data-th]").forEach(function (e) {
      var en = e.getAttribute("data-en").replace(/\s+/g, " ").trim(), th = e.getAttribute("data-th");
      if (th.indexOf("<") >= 0) return;
      if (!(en in DICT)) DICT[en] = th;
    });
  }

  function toThai(root) {
    /* blocks whose Thai holds markup (for example a line break and bold amount) */
    root.querySelectorAll && root.querySelectorAll("[data-en][data-th]").forEach(function (e) {
      var th = e.getAttribute("data-th");
      if (th.indexOf("<") < 0) return;
      if (!e.hasAttribute("data-em-en-html")) e.setAttribute("data-em-en-html", e.innerHTML);
      if (e.innerHTML !== th) e.innerHTML = th;
    });
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (n) {
      var p = n.parentElement; if (!p || /^(SCRIPT|STYLE)$/.test(p.tagName)) return;
      var rec = textOrig.get(n);
      if (rec && n.nodeValue === rec.thFull) return;
      var t = tr(n.nodeValue); if (t == null) return;
      var lead = n.nodeValue.match(/^\s*/)[0], trail = n.nodeValue.match(/\s*$/)[0];
      var full = lead + t + trail;
      textOrig.set(n, { en: n.nodeValue, thFull: full });
      n.nodeValue = full;
    });
    var els = root.querySelectorAll ? root.querySelectorAll("[" + ATTRS.join("],[") + "]") : [];
    [].forEach.call(els, function (e) {
      ATTRS.forEach(function (a) {
        var v = e.getAttribute(a); if (!v) return;
        if (e.getAttribute("data-em-th-" + a) === v) return;
        var t = tr(v); if (t == null) return;
        if (window.EM_SPEAK) t = window.EM_SPEAK(t, true);
        e.setAttribute("data-em-en-" + a, v); e.setAttribute("data-em-th-" + a, t); e.setAttribute(a, t);
      });
    });
  }

  function toEnglish() {
    document.querySelectorAll("[data-em-en-html]").forEach(function (e) { e.innerHTML = e.getAttribute("data-em-en-html"); e.removeAttribute("data-em-en-html"); });
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { var r = textOrig.get(n); if (r && n.nodeValue === r.thFull) n.nodeValue = r.en; textOrig.delete(n); }
    ATTRS.forEach(function (a) {
      document.querySelectorAll("[data-em-en-" + a + "]").forEach(function (e) {
        if (e.getAttribute(a) === e.getAttribute("data-em-th-" + a)) e.setAttribute(a, e.getAttribute("data-em-en-" + a));
        e.removeAttribute("data-em-en-" + a); e.removeAttribute("data-em-th-" + a);
      });
    });
  }

  function run() {
    if (busy) return; busy = true;
    if (obs) obs.disconnect();
    var th = isTh();
    if (th) {
      toThai(document.body);
      var tt = tr(window.EM_EN_TITLE || document.title); if (tt) document.title = tt;
    } else {
      toEnglish();
      if (window.EM_EN_TITLE && tr(window.EM_EN_TITLE)) document.title = window.EM_EN_TITLE;
    }
    /* label-and-value lines read by the screen reader are rebuilt from the translated words */
    if (window.EM && window.EM.refreshPairs) window.EM.refreshPairs();
    if (th) toThai(document.body);
    if (window.EM_FIX) window.EM_FIX();
    if (obs) obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS.concat(["aria-pressed", "aria-current", "aria-roledescription"]) });
    busy = false;
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.EM_EN_TITLE) window.EM_EN_TITLE = document.title;
    harvest();
    var pending = false;
    obs = new MutationObserver(function () {
      if (busy || pending) return;
      pending = true;
      setTimeout(function () { pending = false; run(); }, 0);
    });
    /* after the screen's own scripts and the shared layer have set up the page */
    setTimeout(run, 0);
    document.addEventListener("em-lang", function () { setTimeout(run, 0); });
  });
})();
