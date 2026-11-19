/* Emerald Mobility: shared screen-reader layer added on top of the Stitch screens.
   It changes behaviour and labels only. Speech always comes from VoiceOver / TalkBack. */
(function () {
  "use strict";
  var PAGES = { home: "home.html", dest: "where-to.html", pickup: "pickup.html", confirm: "select-ride.html", trip: "ride.html", cancel: "cancel.html", review: "review.html" };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem("em-" + k); localStorage.setItem("em-" + k, v); } catch (e) { return null; } }
  function sess(k, v) { try { if (v === undefined) { var x = sessionStorage.getItem("em-" + k); sessionStorage.removeItem("em-" + k); return x; } sessionStorage.setItem("em-" + k, v); } catch (e) { return null; } }

  var EM = window.EM = {
    store: store,
    lang: function () { return store("lang") || "en"; },
    th: function () { return EM.lang() === "th"; },
    go: function (page, msg) { if (msg) sess("announce", msg); location.href = PAGES[page]; },
    back: function (fallback) {
      var sameSite = document.referrer && document.referrer.indexOf(location.origin) === 0;
      if (sameSite && history.length > 1) history.back(); else location.href = PAGES[fallback || "home"];
    },
    announce: function (msg, urgent) {
      var el = document.getElementById(urgent ? "em-live-assertive" : "em-live-polite");
      if (!el) return;
      el.textContent = "";
      setTimeout(function () { el.textContent = msg; }, 80);
      clearTimeout(el._t); el._t = setTimeout(function () { el.textContent = ""; }, 10000);
    },
    /* Make a set of buttons behave as a single choice, reusing the design's own selected / unselected styles */
    choice: function (buttons, opts) {
      opts = opts || {};
      var attr = opts.attr || "aria-pressed";
      var sel = buttons.filter(function (b) { return b.getAttribute(attr) === "true"; })[0] || buttons[0];
      var unsel = buttons.filter(function (b) { return b !== sel; })[0];
      var on = { cls: sel.className, style: sel.getAttribute("style") || "", svg: sel.querySelector("svg") && sel.querySelector("svg").outerHTML };
      var off = { cls: unsel.className, style: unsel.getAttribute("style") || "", svg: unsel.querySelector("svg") && unsel.querySelector("svg").outerHTML };
      buttons.forEach(function (b) {
        if (!b.hasAttribute(attr)) b.setAttribute(attr, String(b === sel));
        b.addEventListener("click", function () {
          buttons.forEach(function (x) {
            var s = x === b ? on : off;
            x.setAttribute(attr, String(x === b));
            x.className = s.cls;
            if (s.style) x.setAttribute("style", s.style); else x.removeAttribute("style");
            if (opts.swapSvg && s.svg && x.querySelector("svg")) x.querySelector("svg").outerHTML = s.svg;
          });
          if (opts.onChange) opts.onChange(b);
        });
      });
    }
  };

  /* A small label and its value are read together in one stop, e.g. "Total paid: 169 Baht" */
  var pairs = [];
  EM.pair = function (els, textFn) {
    els = els.filter(Boolean); if (!els.length) return;
    var sr = document.createElement("span"); sr.className = "sr-only";
    els[0].parentNode.insertBefore(sr, els[0]);
    els.forEach(function (e) { e.setAttribute("aria-hidden", "true"); });
    var p = { sr: sr, fn: textFn }; pairs.push(p); sr.textContent = textFn();
  };
  EM.refreshPairs = function () { pairs.forEach(function (p) { p.sr.textContent = p.fn(); }); };
  EM.text = function (el) { return el ? el.textContent.replace(/\s+/g, " ").trim() : ""; };
  /* A short title that labels a block is read as a heading */
  EM.heading = function (el, level) { if (el) { el.setAttribute("role", "heading"); el.setAttribute("aria-level", String(level || 3)); } };

  function plateWords(p, th) {
    var names = { "ก": th ? "กอไก่" : "Gor Gai", "ข": th ? "ขอไข่" : "Khor Khai", "น": th ? "นอหนู" : "Nor Nu" };
    return p.replace(/[\s-]/g, "").split("").map(function (c) { return names[c] || c; }).join(", ");
  }
  EM.plateWords = plateWords;

  document.addEventListener("DOMContentLoaded", function () {
    /* live regions for announcements */
    ["polite", "assertive"].forEach(function (k) {
      var d = document.createElement("div");
      d.id = "em-live-" + k; d.className = "sr-only";
      d.setAttribute("aria-live", k); d.setAttribute("aria-atomic", "true");
      document.body.appendChild(d);
    });

    /* decorative phone chrome is hidden from screen readers */
    document.querySelectorAll('[data-purpose="ios-status-bar"],[data-purpose="home-indicator"],[data-purpose="ios-home-indicator"],[data-purpose="map-view"],[data-purpose="map-background"]').forEach(function (e) { e.setAttribute("aria-hidden", "true"); });

    /* anything styled as a button but built from a div becomes a real button, so it is one stop read as "..., button" */
    document.querySelectorAll('[role="button"]:not(button):not(a)').forEach(function (e) {
      if (e.querySelector("button,a,input")) { e.tabIndex = 0; e.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); e.click(); } }); return; }
      var b = document.createElement("button");
      b.type = "button";
      for (var i = 0; i < e.attributes.length; i++) { var a = e.attributes[i]; if (a.name !== "role" && a.name !== "tabindex") b.setAttribute(a.name, a.value); }
      while (e.firstChild) b.appendChild(e.firstChild);
      e.parentNode.replaceChild(b, e);
    });

    /* Information is never focusable like a control: labelled text blocks become plain text for the screen reader */
    document.querySelectorAll("[aria-label]").forEach(function (e) {
      var tag = e.tagName;
      var role = e.getAttribute("role");
      if (/^(BUTTON|A|INPUT|SELECT|TEXTAREA|NAV|SVG)$/.test(tag)) return;
      if (role && role !== "region") return;
      var label = e.getAttribute("aria-label");
      var th = e.getAttribute("data-label-th");
      e.removeAttribute("aria-label"); e.removeAttribute("role"); e.removeAttribute("tabindex");
      var wrap = document.createElement("span");
      wrap.setAttribute("aria-hidden", "true"); wrap.style.display = "contents";
      while (e.firstChild) wrap.appendChild(e.firstChild);
      var sr = document.createElement("span");
      sr.className = "sr-only"; sr.textContent = label;
      if (th) { sr.setAttribute("data-sr-en", label); sr.setAttribute("data-sr-th", th); }
      e.appendChild(sr); e.appendChild(wrap);
    });

    /* Back buttons go back */
    document.querySelectorAll('button[aria-label^="Go back"]').forEach(function (b) {
      b.addEventListener("click", function (ev) { ev.preventDefault(); ev.stopImmediatePropagation(); EM.back(); }, true);
    });

    /* One language across every screen */
    var btn = document.getElementById("lang-toggle-btn");
    var pageLang = document.body.getAttribute("data-page-lang") || "en";
    var current = pageLang;
    function refresh() {
      document.documentElement.lang = current;
      document.querySelectorAll("[data-sr-en]").forEach(function (s) { s.textContent = s.getAttribute("data-sr-" + current) || s.getAttribute("data-sr-en"); });
      document.dispatchEvent(new CustomEvent("em-lang", { detail: current }));
    }
    if (btn) {
      if (EM.lang() !== pageLang) { btn.click(); current = EM.lang(); }
      btn.addEventListener("click", function (ev) { current = current === "en" ? "th" : "en"; store("lang", current); refresh();
        /* iPhone VoiceOver keeps the voice of the language the page loaded in, so a real tap reloads the screen in the new language */
        if (ev.isTrusted) { var u = new URL(location.href); u.searchParams.set("lang", current); u.searchParams.set("sw", "1"); location.replace(u.toString()); } });   // the language rides in the address too, in case storage is slow to save
    }
    refresh();

    /* A labelled control is read once: its label, then its role. The icon and text inside are not read again one by one. */
    function hideInner() {
      document.querySelectorAll('button[aria-label],a[aria-label],[role="radio"][aria-label],[role="checkbox"][aria-label]').forEach(function (c) {
        for (var i = 0; i < c.children.length; i++) c.children[i].setAttribute("aria-hidden", "true");
      });
    }
    EM.hideInner = hideInner;
    document.addEventListener("em-lang", function () { hideInner(); EM.refreshPairs(); });

    /* Page-specific wiring */
    if (window.EM_PAGE) window.EM_PAGE(EM);
    hideInner();

    /* Message carried over from the previous screen (for example "Ride cancelled") */
    var msg = sess("announce");
    if (msg) setTimeout(function () { EM.announce(msg); }, 900);
  });
})();
