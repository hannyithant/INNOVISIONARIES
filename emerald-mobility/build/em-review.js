/* Emerald Mobility clone: fixes from the DB1 Thai VoiceOver review (15 Nov 2026).
   Changes only what VoiceOver reads, never what is seen. Runs after every language change
   (called from em-th.js), in both languages. */
(function () {
  "use strict";
  var page = (location.pathname.split("/").pop() || "home.html").replace(".html", "");
  function th() { return document.documentElement.lang === "th"; }
  function $(s) { return document.querySelector(s); }
  function $$(s) { return [].slice.call(document.querySelectorAll(s)); }

  var THDIG = ["ศูนย์", "หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด", "แปด", "เก้า"];
  function digits(n, sep) { return String(n).split("").map(function (d) { return THDIG[+d]; }).join(sep || ""); }

  /* What VoiceOver should hear for a piece of text */
  function speak(s, isTh) {
    s = s.replace(/\s*[•·]\s*/g, isTh ? " " : ", ");                       // Thai VoiceOver read "•" as "หัวข้อย่อย"
    s = s.replace(/RIDESAFE/g, isTh ? "อาร์ ไอ ดี อี เอส เอ เอฟ อี" : "R I D E S A F E");
    s = s.replace(/Somchai P\.(?!r)/g, "Somchai Prasert");
    if (isTh) {
      s = s.replace(/(\d+)\.(\d\d) บาท/g, "$1 บาท $2 สตางค์");
      s = s.replace(/(\d)\s*กม\./g, "$1 กิโลเมตร");
      s = s.replace(/(\d)\s*km\b/g, "$1 กิโลเมตร");
      s = s.replace("เวลา 19:00 ถึง 23:59 น.", "เวลาสิบเก้านาฬิกา ถึง ยี่สิบสามนาฬิกา 59 นาที");
      s = s.replace("ยอดเงิน EmeraldPay:", "ยอดเงิน EmeraldPay");
      s = s.replace(/สมชาย ป\.(?!ร)/g, "สมชาย ประเสริฐ");
      s = s.replace(/รหัส:/g, "รหัส");
      s = s.replace(/\s*(\.\.\.|…)/g, " จุด จุด จุด");
      /* postal codes digit by digit in Thai words: 10400 -> "หนึ่ง ศูนย์ สี่ ศูนย์ ศูนย์" (review 16 Nov) */
      s = s.replace(/(^|\s)(1\d{4})(?=\s|,|$)/g, function (m, sp, code) { return sp + digits(code, " "); });
      /* review 16 Nov: numbers on the ride screens in Thai words (VoiceOver read them in English) */
      s = s.replace(/(\d) กอไก่ ขอไข่ (\d) (\d) (\d) (\d)/g, function (m, a, b, c, d, e) { return digits(a) + " กอไก่ ขอไข่ " + digits(b + c + d + e, " "); });
      if (page === "ride" || page === "cancel") {
        s = s.replace(/ป้อมรปภ\.\s*/g, "ป้อมรอปอภอ ");                 // reviewer: "รปภ." was read as "ระปบ"
        s = s.replace(/^\s*["“](.*ป้อมรอปอภอ.*)["”]\s*$/, "$1");           // the pick-up note is read without its quote marks
        s = s.replace(/(^|[^\d:.])(\d) นาที/g, function (m, pre, n) { return pre + digits(n) + "นาที"; });
        s = s.replace(/(?<!ป้อมรอปอภอ )ประตู (\d)(?!\d)/g, function (m, n) { return "ประตู" + digits(n); });
      }
      s = s.replace("สุขุมวิทอย่าง", "สุขุมวิท อย่าง");                  // VoiceOver read "สุขุมวิททออย่าง" without the break
    } else {
      s = s.replace(/฿\s?(\d[\d,]*(\.\d+)?)/g, "$1 Baht");              // "฿" is a Thai character: keeps the English voice
      /* 19 Nov test run: English read cut-off names, stray commas and labels worded unlike the Thai ones */
      s = s.replace(/Intellectual Property Institute Of Chulalo\.\./g, "Intellectual Property Institute of Chulalongkorn University");
      s = s.replace(/Park Origin Phayathai Lobb\.\.\./g, "Park Origin Phayathai Lobby Entrance");
      s = s.replace(/(\d)km\b/g, "$1 km");
      s = s.replace("EmeraldPay balance 450 Baht payment", "Pay with EmeraldPay, balance 450 Baht");
      s = s.replace("1 Promo applied save 19 Baht", "1 promo applied, save 19 Baht");
      s = s.replace("1 Seat passenger", "Passengers, 1 seat");
      s = s.replace(/(mins? away) (White Toyota)/, "$1. $2").replace(/White Camry\s+Driver rating/, "White Camry, driver rating");
      s = s.replace(/,(\s*,)+/g, ",").replace(/,\s*$/, "");
    }
    return s.replace(/\s+/g, " ").trim();
  }
  window.EM_SPEAK = speak;

  /* Each new screen starts the screen reader at its title. Moving focus there cuts off what was
     still being read on the previous screen (for example a long destination name and address). */
  /* the page is in the saved language while it loads (what VoiceOver reads first); the design's own switch code
     expects its built-in language, so that is put back just before the screen's scripts run */
  var html = document.documentElement, builtIn = html.lang;
  var qs = new URLSearchParams(location.search), qLang = qs.get("lang"), switched = qs.get("sw") === "1";
  if (qLang === "th" || qLang === "en") {
    try { localStorage.setItem("em-lang", qLang); } catch (e) {}
    qs.delete("lang"); qs.delete("sw");
    try { history.replaceState(history.state, "", location.pathname + (qs.toString() ? "?" + qs : "") + location.hash); } catch (e) {}
  }
  try { var saved = localStorage.getItem("em-lang"); if (saved === "th" || saved === "en") html.lang = saved; } catch (e) {}
  document.addEventListener("DOMContentLoaded", function () { html.lang = builtIn; });
  function focusStart() {
    var t = (switched && document.getElementById("lang-toggle-btn")) || document.querySelector("h1, [role=heading][aria-level=\"1\"]") || document.getElementById("input-destination");
    if (!t) return;
    if (!/^(INPUT|BUTTON|A)$/.test(t.tagName)) t.setAttribute("tabindex", "-1");
    t.setAttribute("data-em-start", "");
    try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); }
  }
  document.addEventListener("DOMContentLoaded", function () { setTimeout(focusStart, 300); });
  window.addEventListener("pageshow", function (e) { if (e.persisted) setTimeout(focusStart, 300); });   // coming back with the Back button
  var st = document.createElement("style"); st.textContent = "[data-em-start]:focus,[data-em-start]:focus-visible{outline:none!important;box-shadow:none!important}"; document.head.appendChild(st);

  /* text as the screen reader would get it (skips hidden parts; root itself may be hidden) */
  function acc(el, root) {
    if (!el) return "";
    if (el.nodeType === 3) return el.nodeValue;
    if (el.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(el.tagName)) return "";
    if (!root && el.getAttribute("aria-hidden") === "true") return "";
    var s = ""; el.childNodes.forEach(function (c) { s += " " + acc(c); }); return s.replace(/\s+/g, " ").trim();
  }

  /* several bits read as one stop, optionally as a heading (EM.pair, plus a heading level) */
  function merge(els, fn, level) {
    els = els.filter(Boolean); if (!els.length || !window.EM) return;
    if (els[0].hasAttribute("data-em-merged")) return;
    els.forEach(function (e) { e.setAttribute("data-em-merged", ""); });
    EM.pair(els, function () { return speak(fn(), th()); });
    var sr = els[0].previousSibling;
    if (level) EM.heading(sr, level);
  }

  /* AA 19 Nov: main action buttons stay on screen (pinned to the bottom) instead of at the end of the page.
     A spacer keeps the page's own space so nothing is hidden behind them. Reading order does not change. */
  function dock(el, noSpacer) {
    if (!el || el.hasAttribute("data-em-dock")) return;
    el.setAttribute("data-em-dock", "");
    var sp = null;
    if (!noSpacer) { sp = document.createElement("div"); sp.setAttribute("aria-hidden", "true"); el.parentNode.insertBefore(sp, el); }
    var s = el.style; s.position = "fixed"; s.left = "0"; s.right = "0"; s.bottom = "0"; s.margin = "0 auto"; s.maxWidth = "430px"; s.zIndex = "40";
    if (sp) { var fit = function () { sp.style.height = el.offsetHeight + "px"; }; fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(el); }
  }
  window.EM_DOCK = dock;

  /* AA 19 Nov: a tick box drawn in the design's green */
  function drawTick(b, on) {
    b.setAttribute("aria-checked", String(on));
    var box = b.firstElementChild;
    box.style.background = on ? "#00B14F" : "#fff";
    box.style.borderColor = on ? "#00B14F" : "#cbd5e1";
    box.firstElementChild.style.visibility = on ? "visible" : "hidden";
  }

  /* review 4: Confirm says the chosen ride, "ยืนยันการจอง รถมาตรฐาน" */
  function confirmLabel() {
    var cb = $("#confirm-booking-btn"); if (!cb) return;
    var sel = $('[role="radio"].service-card[aria-checked="true"] h3');
    var name = sel ? sel.textContent.replace(/\s+/g, " ").trim() : "";
    cb.setAttribute("aria-label", th() ? "ยืนยันการจอง" + (name ? " " + name : "") : "Confirm booking" + (name ? ", " + name : ""));
  }

  /* one-time setup per screen */
  var setup = {
    home: function () {
      $$("*").forEach(function (e) { if (e.children.length === 0 && /48dp/.test(e.textContent)) e.setAttribute("aria-hidden", "true"); });
      $$("[data-em-tag=nav] a, nav a").forEach(function (a) { a.setAttribute("role", "button"); a.removeAttribute("aria-current"); });
    },
    pickup: function () {
      var work = $('[data-purpose="location-card-work"] h3 > button');
      if (work) {                                               // reviewer: Work is read as text, not a button
        var t = document.createElement("span"); t.className = "sr-only em-work-text"; work.parentNode.insertBefore(t, work);
        work.setAttribute("aria-hidden", "true"); work.tabIndex = -1;
      }
      /* the design's TH/EN button rewrites these titles by id; moving the id onto the place button keeps our wrapping */
      $$('[data-purpose^="location-card"] h3[id] > button').forEach(function (b) { var h = b.parentNode; b.id = h.id; h.removeAttribute("id"); });
      var h1 = $("#em-h1"); if (h1) h1.remove();              // review 16 Nov: hidden title should not be read
      /* AA 19 Nov: the three dots next to each pick-up spot became a tick box. Ticking a spot chooses it (one at a time).
         The tick box carries the spot's name and distance, so each spot is one stop: "ที่ทำงาน 0.1 กิโลเมตร ปุ่มเลือก". */
      var cards = $$('[data-purpose^="location-card"]');
      if (cards.length) cards[0].parentNode.setAttribute("role", "radiogroup");
      var ticks = cards.map(function (c) {
        var name = c.querySelector("h3 > button"), more = c.querySelector(":scope > button");
        if (!name || !more) return null;
        name.setAttribute("aria-hidden", "true"); name.tabIndex = -1;
        var wt = c.querySelector(".em-work-text"); if (wt) wt.setAttribute("aria-hidden", "true");
        more.className = "em-tick p-2 flex-shrink-0 active:scale-95 transition-all";
        more.setAttribute("role", "radio");
        more.innerHTML = '<span aria-hidden="true" style="display:flex;width:22px;height:22px;border:2px solid #cbd5e1;border-radius:6px;align-items:center;justify-content:center;transition:background .15s">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>';
        more.addEventListener("click", function (e) { e.stopPropagation(); name.click(); });
        return more;
      });
      cards.forEach(function (c, i) {
        var name = c.querySelector("h3 > button"); if (!name) return;
        name.addEventListener("click", function () { ticks.forEach(function (t, j) { if (t) drawTick(t, j === i); }); });
      });
      ticks.forEach(function (t, i) { if (t) drawTick(t, i === 0); });
    },
    cancel: function () {
      dock($('[data-purpose="actions-footer"]'));           // AA 19 Nov: Confirm cancellation always on screen
    },
    "select-ride": function () {
      dock($('[data-em-tag="footer"]'));                      // AA 19 Nov: Confirm booking always on screen
      $$('[role="radio"].service-card').forEach(function (c) { c.addEventListener("click", function () { setTimeout(confirmLabel, 0); }); });
      /* AA 17 Nov: checkboxes made VoiceOver add "double tap to toggle setting". Read them like the ride options
         ("ปุ่มเลือก", state, "1 จาก 3"), which VoiceOver reads without that hint. They still tick on and off as before. */
      var prefs = $$('[data-purpose="ride-preferences"] input[type="checkbox"]');
      if (prefs.length) {
        prefs[0].closest("label").parentNode.setAttribute("role", "radiogroup");
        prefs.forEach(function (i) {
          var sync = function () { i.setAttribute("aria-checked", String(i.checked)); };
          i.setAttribute("role", "radio"); sync(); i.addEventListener("change", sync);
        });
      }
      /* review 16 Nov: route name, "fastest" and toll/distance are one stop */
      var rn = $("#txt-route-name"), toll = $("#txt-toll-info");
      if (rn && toll) merge([rn.parentNode, toll], function () {
        var tag = $("#txt-route-tag");
        return th() ? acc(rn, 1).replace(":", "") + " " + acc(tag, 1) + " " + acc(toll, 1)
                    : acc(rn, 1) + ", " + acc(tag, 1) + ", " + acc(toll, 1);
      });
    },
    "where-to": function () {
      var h1 = $("#em-h1"); if (h1) h1.remove();              // reviewer: this hidden title should go
    },
    ride: function () {
      var banner = $('[data-purpose="driver-eta-banner"]');
      if (banner) {
        var status = banner.querySelector(".sr-only"), h2 = banner.querySelector("h2"), car = h2 && h2.nextElementSibling;
        merge([status, h2, car], function () {
          var s = acc(status, 1) + " " + acc(h2, 1) + " " + acc(car, 1).replace(/ทะเบียน:\s*ทะเบียน/, "ทะเบียน").replace(/License plate:\s*plate/i, "license plate");
          return th() ? s.replace("สถานะ:", "สถานะ").replace(/\.(\s|$)/g, "$1") : s;
        }, 1);                                                  // reviewer: one stop, heading level 1
      var photo = $('[data-purpose="driver-information"] img'); if (photo) photo.setAttribute("role", "button");
      }
      var plate = $('[data-purpose="driver-information"] span[aria-hidden="true"] + .sr-only');
      if (plate) {
        var row = plate.parentNode;
        merge([row], function () {
          var p = acc(plate, 1), c = acc(row.lastElementChild, 1);
          return th() ? p.replace("ทะเบียน", "ทะเบียนรถ") + " รถยนต์" + c : p.replace(/^plate/, "Plate") + ", " + c;
        });
      }
      var mp = $('[data-purpose="meeting-point-details"] h4');
      if (mp) merge([mp, mp.nextElementSibling], function () { var k = th() ? "data-i18n-th" : "data-i18n-en"; return (th() ? "จุดนัดพบ " : "Meeting Point ") + mp.getAttribute(k) + " " + mp.nextElementSibling.getAttribute(k); }, 4);
    },
    review: function () {
      /* review 16 Nov: compliments say their state and position, like the ride options ("ปุ่มเลือก … 1 จาก 4") */
      var cg = $('[data-purpose="compliments-grid"]');
      if (cg) { cg.setAttribute("role", "radiogroup"); cg.removeAttribute("aria-label"); cg.setAttribute("data-em-nolabel", ""); }
      $$('[data-purpose="compliments-grid"] [aria-checked]').forEach(function (b) { b.setAttribute("role", "radio"); });
      /* review 16 Nov: the fare button says no "collapsed/expanded" state */
      var fb = $("#em-breakdown-btn");
      if (fb) { fb.removeAttribute("aria-expanded"); var sa = fb.setAttribute; fb.setAttribute = function (n, v) { if (n !== "aria-expanded") sa.call(this, n, v); }; }
      /* review 16 Nov: each fare line is one stop, "ค่าโดยสารเริ่มต้น 35 บาท 1 จาก 4"; no list or term/definition roles */
      var dl = $("#em-breakdown");
      if (dl) {
        dl.setAttribute("role", "none");
        var rows = [].slice.call(dl.children), n = rows.length;
        rows.forEach(function (r, i) {
          var dt = r.querySelector("dt"), dd = r.querySelector("dd");
          if (dt) dt.setAttribute("role", "none"); if (dd) dd.setAttribute("role", "none");
          merge([r], function () {
            var raw = acc(dd, 1), amt = raw.replace(/^[−-]\s*/, "");
            return th() ? acc(dt, 1) + " " + amt + " " + (i + 1) + " จาก " + n : acc(dt, 1) + ", " + (amt !== raw ? "minus " : "") + amt + ", " + (i + 1) + " of " + n;
          });
        });
      }
      var cl = $('[data-i18n="compliments_label"]');
      merge([cl], function () { return th() ? "เพิ่มคำชม" : "Add compliments (optional)"; }, 4);   // reviewer: "หัวข้อย่อย" = subheading
      var tl = $("#tip-label");
      merge([tl], function () { return th() ? "ให้ทิปคนขับ สมชายได้รับทิป 100%" : "Add tip for driver. 100% goes to Somchai."; });
      var grp = $('[data-purpose="driver-tip-chips"]'); if (grp) { grp.removeAttribute("aria-labelledby"); }
    }
  };

  /* runs after every language change */
  window.EM_FIX = function () {
    var isTh = th();
    if (!window.EM_FIX.done) {
      window.EM_FIX.done = true;
      /* iPhone VoiceOver still said "main จุดสังเกต" with role="none" (review 16 Nov), so landmark tags become plain divs.
         Children are moved, not copied, so their click handlers stay. */
      $$("main,header,nav,footer,aside,section").forEach(function (e) {
        var d = document.createElement("div");
        for (var i = 0; i < e.attributes.length; i++) d.setAttribute(e.attributes[i].name, e.attributes[i].value);
        d.setAttribute("data-em-tag", e.tagName.toLowerCase());
        while (e.firstChild) d.appendChild(e.firstChild);
        e.parentNode.replaceChild(d, e);
      });
      if (setup[page]) setup[page]();
      /* spoken updates ("driver arrived at gate 1") get the same wording as the screen */
      if (window.EM && EM.announce && !EM.announce.emSpeak) { var an = EM.announce; EM.announce = function (m, k) { return an.call(EM, speak(String(m), th()), k); }; EM.announce.emSpeak = true; }
    }

    /* no landmark announcements ("main จุดสังเกต", "ท้าย navigation") */
    $$("header,main,nav,footer,aside,section[aria-label],[role=banner],[role=main],[role=navigation],[role=contentinfo],[role=region]").forEach(function (e) { e.setAttribute("role", "none"); });
    /* plain buttons, not toggles ("ปุ่มสลับกดอยู่") */
    $$("[aria-pressed]").forEach(function (e) { e.removeAttribute("aria-pressed"); });
    /* "Promotion:" before promo titles is not read */
    $$(".em-pre").forEach(function (e) { e.setAttribute("aria-hidden", "true"); });
    $$("[aria-roledescription]").forEach(function (e) { e.removeAttribute("aria-roledescription"); });
    /* promo buttons say just their own name: "เก็บคูปอง, ปุ่ม" (both languages since 19 Nov) */
    $$('[id^="promo"][id*="btn"]').forEach(function (b) { b.setAttribute("aria-label", b.textContent.replace(/\s+/g, " ").trim()); });
    if (isTh) {
      if (page === "home") $$("[data-em-tag=nav] a, nav a").forEach(function (a) { var t = a.textContent.replace(/\s+/g, " ").trim(); if (t && t.indexOf("แท็ป") !== 0) a.setAttribute("aria-label", "แท็ป" + t); });
      if (page === "where-to") {
        var maps = $('[data-purpose="floating-map-trigger"] button'); if (maps) maps.setAttribute("aria-label", "เลือกจากแผนที่ EmeraldMaps");
      }
    }
    /* em-lang-btn: the language button speaks only the current language, so VoiceOver uses that voice
       (some designs mixed Thai into the English label, which made VoiceOver read it with the Thai voice) */
    var lb = document.getElementById("lang-toggle-btn");
    if (lb) { lb.setAttribute("aria-label", isTh ? "สลับเป็นภาษาอังกฤษ" : "Switch to Thai"); lb.setAttribute("lang", isTh ? "th" : "en"); lb.removeAttribute("title"); }   // title was read as an extra "เปลี่ยนภาษา" (review 16 Nov)
    /* unlabelled icons are decoration ("หน้าแรก ภาพ", review 16 Nov) */
    $$("svg:not([aria-hidden]):not([aria-label]):not([role])").forEach(function (s) { s.setAttribute("aria-hidden", "true"); });
    /* review 16 Nov: the destination field's grey hint is not read. It is drawn by a hidden overlay instead of the
       placeholder attribute, so the field looks the same. */
    var di = $("#input-destination");
    if (di && di.getAttribute("placeholder")) {
      var ph = di.getAttribute("placeholder"), ov = $("#em-dest-hint");
      if (!ov) {
        var cs = getComputedStyle(di), pcs = getComputedStyle(di, "::placeholder"), par = di.parentNode;
        if (getComputedStyle(par).position === "static") par.style.position = "relative";
        var r = di.getBoundingClientRect(), pr0 = par.getBoundingClientRect();
        ov = document.createElement("span"); ov.id = "em-dest-hint"; ov.setAttribute("aria-hidden", "true");
        ov.style.cssText = "position:absolute;pointer-events:none;white-space:nowrap;overflow:hidden;display:flex;align-items:center;" +
          "left:" + (r.left - pr0.left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth)) + "px;top:" + (r.top - pr0.top) + "px;height:" + r.height + "px;" +
          "max-width:" + (r.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) + "px;" +
          "font:" + cs.font + ";color:" + pcs.color + ";letter-spacing:" + cs.letterSpacing;
        di.parentNode.appendChild(ov);
        var sync = function () { ov.style.display = di.value ? "none" : "flex"; };
        di.addEventListener("input", sync); sync();
      }
      ov.textContent = ph; di.removeAttribute("placeholder");
    }
    /* review 16 Nov: ride options also say the price before the discount; Confirm says the price of the chosen ride */
    $$('[role="radio"].service-card').forEach(function (c) {
      var old = c.querySelector(".line-through"), v = c.getAttribute("aria-label") || "";
      if (!old || /จาก \d+ บาท|was \d+ Baht/.test(v)) return;
      var o = (old.textContent.match(/\d+/) || [])[0]; if (!o) return;
      c.setAttribute("aria-label", v.replace(/,\s*$/, "") + (isTh ? " จาก " + o + " บาท" : ", was " + o + " Baht"));
    });
    confirmLabel();
    /* review 4: the booking chips say what they choose: "รูปแบบการจอง จองตอนนี้ ปุ่ม" */
    [["#txt-chip-now", "จองตอนนี้", "Pick up now"], ["#txt-chip-later", "จองล่วงหน้า", "Schedule later"]].forEach(function (c) {
      var s = $(c[0]), b = s && s.closest("button");
      if (b) b.setAttribute("aria-label", isTh ? "รูปแบบการจอง " + c[1] : "Booking type, " + c[2]);
    });
    var tipGrp = $('[data-purpose="driver-tip-chips"]'); if (tipGrp) tipGrp.setAttribute("aria-label", isTh ? "ทิป" : "Tip");
    if (page === "home" && !isTh) $$("[data-em-tag=nav] a, nav a").forEach(function (a) { a.setAttribute("aria-label", a.textContent.replace(/\s+/g, " ").trim() + " tab"); });   // matches the Thai "แท็ป…"
    /* 19 Nov test run: the cancel screen names the ride that was booked (it always said Standard Car, 169) */
    if (page === "cancel" && window.EM) {
      var RIDES = [["Standard Car", "รถมาตรฐาน", 169], ["Emerald Car Premium", "รถพรีเมี่ยม", 240], ["Emerald Bike", "วินมอเตอร์ไซค์", 57], ["Emerald Assist", "รถสำหรับผู้พิการ", 169]];
      var booked = EM.store("ride"), r = RIDES.filter(function (x) { return booked && (booked === x[0] || booked === x[1]); })[0];
      var art = $('[data-purpose^="ride-summa"]');
      if (r && art) {
        var nm = art.querySelector("span.font-bold"), pr2 = nm && nm.parentNode.nextElementSibling;
        if (nm) nm.textContent = isTh ? r[1] : r[0];
        if (pr2) pr2.textContent = "฿" + r[2];
        var NAME = /^(รถมาตรฐาน|Standard Car|รถพรีเมี่ยม|Emerald Car Premium|วินมอเตอร์ไซค์|Emerald Bike|รถสำหรับผู้พิการ|Emerald Assist),? \d+ (บาท|Baht)/;
        var sr = art.querySelector(":scope > .sr-only");      // em.js keeps this card's label here, with both languages
        if (sr) {
          if (sr.hasAttribute("data-sr-en")) sr.setAttribute("data-sr-en", sr.getAttribute("data-sr-en").replace(NAME, r[0] + ", " + r[2] + " Baht"));
          if (sr.hasAttribute("data-sr-th")) sr.setAttribute("data-sr-th", sr.getAttribute("data-sr-th").replace(NAME, r[1] + " " + r[2] + " บาท"));
          sr.textContent = sr.textContent.replace(NAME, isTh ? r[1] + " " + r[2] + " บาท" : r[0] + ", " + r[2] + " Baht");
        }
      }
    }

    /* place name and address (or distance) are one button: "name, address, ปุ่ม" */
    $$(".em-place, [data-purpose^='location-card'] h3 > button").forEach(function (b) {
      var h = b.parentNode, info = h.nextElementSibling;
      if (h.tagName === "H3") h.setAttribute("role", "none");
      b.removeAttribute("aria-describedby");
      if (info) info.setAttribute("aria-hidden", "true");
      var wt = b.previousSibling; if (wt && wt.className === "sr-only em-work-text") wt.textContent = speak(b.textContent + (info ? " " + info.textContent : ""), isTh);
      b.setAttribute("aria-label", speak(b.textContent + (info ? (isTh ? " " : ", ") + info.textContent : ""), isTh));
      var tick = h.closest("[data-purpose^='location-card']"); tick = tick && tick.querySelector(":scope > .em-tick");
      if (tick) tick.setAttribute("aria-label", b.getAttribute("aria-label"));   // the tick box speaks for its spot
    });

    /* labels and hidden text: no "หัวข้อย่อย", baht and satang, spelled codes */
    $$("[aria-label]").forEach(function (e) { var v = e.getAttribute("aria-label"), t = speak(v, isTh); if (t !== v) e.setAttribute("aria-label", t); });
    $$(".sr-only").forEach(function (e) { if (e.children.length) return; var v = e.textContent, t = speak(v, isTh); if (t !== v.trim()) e.textContent = t; });

    /* review: car name is a subheading, the plate is read after it (reviewer: two stops) */
    var car = $("#em-car");
    if (car) {
      car.setAttribute("aria-hidden", "true");
      var ch = car.previousSibling;
      if (!ch || !ch.hasAttribute || !ch.hasAttribute("data-em-car")) {
        ch = document.createElement("span"); ch.className = "sr-only"; ch.setAttribute("data-em-car", ""); EM.heading(ch, 4);
        var cp = document.createElement("span"); cp.className = "sr-only"; cp.setAttribute("data-em-car", "plate");
        car.parentNode.insertBefore(ch, car); car.parentNode.insertBefore(cp, car); ch = cp;
      }
      var plateEl = car.querySelector(".sr-only"), name = car.textContent.split("•")[0].trim();
      ch.previousSibling.textContent = name; ch.textContent = plateEl ? speak(plateEl.textContent, isTh) : "";
    }

    /* visible text that would be read badly gets a hidden twin with the right words */
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, todo = [];
    while ((n = w.nextNode())) {
      var p = n.parentElement; if (!p || /^(SCRIPT|STYLE)$/.test(p.tagName)) continue;
      if (p.closest('[aria-hidden="true"], .sr-only, button, a, [role="button"], [aria-label], [data-em-twin]')) continue;
      if (speak(n.nodeValue, isTh) !== n.nodeValue.replace(/\s+/g, " ").trim()) todo.push(p);
    }
    todo.forEach(function (p) {
      if (p.hasAttribute("data-em-twinned")) return;
      p.setAttribute("data-em-twinned", ""); p.setAttribute("aria-hidden", "true");
      var t = document.createElement("span"); t.className = "sr-only"; t.setAttribute("data-em-twin", "");
      if (/^H[1-6]$/.test(p.tagName)) { t.setAttribute("role", "heading"); t.setAttribute("aria-level", p.tagName.charAt(1)); }
      if (p.id === "promo1-tag") EM.heading(t, 4);               // reviewer: "หัวข้อย่อย" = subheading
      p.parentNode.insertBefore(t, p);
    });
    $$("[data-em-twinned]").forEach(function (p) {
      var t = p.previousSibling; if (!t || !t.hasAttribute || !t.hasAttribute("data-em-twin")) return;
      var v = speak(acc(p, 1), isTh); if (t.textContent !== v) t.textContent = v;
    });

    /* AA 19 Nov: advertisements are not read, no headings or text; only their buttons are */
    var ads = $('[data-purpose="promotions-list"]');
    if (ads) (function quiet(el) {
      [].forEach.call(el.children, function (c) {
        if (c.matches("button, a, [role=button]")) return;
        if (c.querySelector("button, a, [role=button]")) { if (/^(ARTICLE|H\d)$/.test(c.tagName) || c.hasAttribute("role")) c.setAttribute("role", "none"); quiet(c); }
        else c.setAttribute("aria-hidden", "true");
      });
    })(ads);
  };
})();
