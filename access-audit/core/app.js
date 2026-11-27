/* Shared view controller. A direction page provides <section data-view="..."> blocks with
   <h1> headings and [data-slot] containers; this file fills the slots, routes by hash,
   moves focus to the new view's heading, and calls the page's hooks on every change. */
(function () {
  const A = window.Audit; const D = A.D; const esc = A.esc;
  const hooks = {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  function setupHTML() {
    const a = A.audit;
    return `<form class="setup-form" novalidate>
      <fieldset class="fs"><legend>Application</legend>
        <div class="field"><label for="s-app">App name (required)</label><input id="s-app" name="app" required value="${esc(a.app)}" aria-describedby="se-app"><p class="err" id="se-app" hidden></p></div>
        <div class="field"><label for="s-company">Company or developer</label><input id="s-company" name="company" value="${esc(a.company)}"></div>
        <fieldset class="field os"><legend>Operating system</legend>
          ${['iOS', 'Android'].map((o) => `<label class="seg"><input type="radio" name="os" value="${o}" ${a.os === o ? 'checked' : ''}><span>${o} · ${o === 'iOS' ? 'VoiceOver' : 'TalkBack'}</span></label>`).join('')}
        </fieldset>
        <div class="field"><label for="s-version">App version</label><input id="s-version" name="version" value="${esc(a.version)}"></div>
        <div class="field"><label for="s-date">Audit date</label><input id="s-date" name="date" type="date" value="${esc(a.date)}"></div>
      </fieldset>
      <fieldset class="fs groups" aria-describedby="se-groups"><legend>Who should this app work for?</legend>
        <p class="hint">Each group adds its checklist sections and gets its own score.</p>
        <div class="group-grid">${D.disabilities.map((d) => `<label class="group ${d.ready ? '' : 'later'}"><input type="checkbox" name="groups" value="${d.id}" ${a.groups.includes(d.id) ? 'checked' : ''} ${d.ready ? '' : 'disabled'} aria-describedby="gd-${d.id}"><span class="g-name">${esc(d.name)}</span><span class="g-detail" id="gd-${d.id}">${esc(d.detail)}${d.ready ? ` · sections ${d.sections.join(', ')}` : ' · criteria not written yet'}</span></label>`).join('')}</div>
        <p class="err" id="se-groups" hidden></p>
      </fieldset>
      <div class="actions"><button class="btn btn-primary" type="submit" name="mode" value="new">Start a new audit</button> <button class="btn" type="submit" name="mode" value="update">Update this audit</button></div>
    </form>`;
  }
  function bindSetup(root) {
    const form = $('form', root);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form); const groups = fd.getAll('groups');
      const app = (fd.get('app') || '').trim();
      const ea = $('#se-app', form), eg = $('#se-groups', form);
      ea.hidden = !!app; ea.textContent = app ? '' : 'Enter the name of the app you are auditing.'; $('#s-app', form).setAttribute('aria-invalid', app ? 'false' : 'true');
      eg.hidden = !!groups.length; eg.textContent = groups.length ? '' : 'Choose at least one group.';
      if (!app) { $('#s-app', form).focus(); A.announce('Enter the app name.'); return; }
      if (!groups.length) { $('input[name=groups]', form).focus(); A.announce('Choose at least one group.'); return; }
      const info = { app, company: fd.get('company'), os: fd.get('os') || 'iOS', version: fd.get('version'), date: fd.get('date'), groups };
      if (e.submitter && e.submitter.value === 'new') A.blank({ ...info, auditor: 'You' });
      else { Object.assign(A.audit, info); A.save(); }
      A.announce(`${e.submitter && e.submitter.value === 'new' ? 'New audit started' : 'Audit updated'} for ${app}. Opening the checklist.`);
      refresh(); go('checklist');
    });
  }

  function analysisHTML(p) {
    const sc = A.audit.scan;
    return `<div class="analysis">
      <p class="hint">The scan reads each screen's accessibility tree and screenshot and decides ${window.Scanner.COVERED.length} criteria by itself. Everything else stays Not tested until a person checks it with the screen reader.</p>
      <div class="field"><label for="an-xml${p}">Accessibility dumps (.xml)</label><p class="hint" id="an-h1${p}">On the phone or emulator: adb shell uiautomator dump, then adb pull /sdcard/window_dump.xml. One file per screen.</p><input id="an-xml${p}" type="file" accept=".xml,text/xml" multiple aria-describedby="an-h1${p}"></div>
      <div class="field"><label for="an-shots${p}">Screenshots of the same screens</label><p class="hint" id="an-h2${p}">Matched to the dumps by file name, or else by order. Needed for the contrast check and the pictures.</p><input id="an-shots${p}" type="file" accept="image/*" multiple aria-describedby="an-h2${p}"></div>
      <div class="field"><label for="an-dpi${p}">Screen density in dpi</label><p class="hint" id="an-h3${p}">adb shell wm density. Used to turn pixels into dp.</p><input id="an-dpi${p}" type="number" min="100" max="800" step="1" value="420" inputmode="numeric" aria-describedby="an-h3${p}"></div>
      <div class="actions"><button type="button" class="btn btn-primary an-run">Run automatic scan</button> <button type="button" class="btn an-sample">Run the sample scan</button></div>
      <p class="hint">The sample is three Emerald Mobility screens (home, select ride, cancel) converted from the original design export into Android dump files for this demo.</p>
      <div class="scan-out" aria-live="polite">${sc ? `<p>Last scan: ${sc.screens.length} ${sc.screens.length === 1 ? 'screen' : 'screens'}, ${A.audit.issues.length} issues. <a href="#report">Open the report</a></p>` : ''}</div>
    </div>`;
  }
  const readAs = (f, how) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r[how](f); });
  const stem = (n) => n.replace(/\.[^.]+$/, '').toLowerCase();
  function bindAnalysis(root, p) {
    const out = $('.scan-out', root);
    async function run(screens, dpi) {
      out.textContent = 'Scanning…';
      try {
        const r = await window.Scanner.scan(screens, { dpi });
        Object.assign(A.audit, { results: r.results, notes: r.notes, issues: r.issues, focus: r.focus, scan: { screens: r.screens, covered: r.covered }, os: 'Android', sample: false });
        A.save(); refresh(['analysis']);
        const fails = Object.values(r.results).filter((v) => v === 'fail').length;
        out.innerHTML = `<p><strong>Scan done:</strong> ${r.screens.length} ${r.screens.length === 1 ? 'screen' : 'screens'}, ${fails} of ${r.covered.length} criteria fail, ${r.issues.length} issues written. <a href="#report">Open the report</a></p>`;
        A.announce(`Scan done. ${fails} criteria fail, ${r.issues.length} issues.`);
      } catch (e) { out.textContent = 'The scan could not read these files: ' + e.message; A.announce('Scan failed.'); }
    }
    $('.an-run', root).addEventListener('click', async () => {
      const xs = [...$(`#an-xml${p}`, root).files]; const ims = [...$(`#an-shots${p}`, root).files];
      if (!xs.length) { out.textContent = 'Choose at least one accessibility dump (.xml) first.'; $(`#an-xml${p}`, root).focus(); A.announce(out.textContent); return; }
      const screens = await Promise.all(xs.map(async (f, i) => {
        const im = ims.find((m) => stem(m.name) === stem(f.name)) || (ims.length === xs.length ? ims[i] : null);
        return { name: stem(f.name), file: f.name, xml: await readAs(f, 'readAsText'), img: im ? await readAs(im, 'readAsDataURL') : null };
      }));
      run(screens, +$(`#an-dpi${p}`, root).value || 420);
    });
    $('.an-sample', root).addEventListener('click', async () => {
      const base = hooks.img + 'scan-sample/';
      try {
        const screens = await Promise.all([['home', 'home'], ['select-ride', 'select ride'], ['cancel', 'cancel']].map(async ([f, name]) => {
          const r = await fetch(base + f + '.xml'); if (!r.ok) throw new Error(f + '.xml ' + r.status);
          return { name, file: f + '.xml', xml: await r.text(), img: base + f + '.png' };
        }));
        Object.assign(A.audit, { app: 'Emerald Mobility (sample)', company: 'Emerald Mobility', version: 'Design export' });
        run(screens, 320);
      } catch (e) { out.textContent = 'The sample files could not be loaded: ' + e.message; }
    });
  }

  function auditsHTML() {
    const t = A.score();
    return `<div class="table-wrap" role="region" aria-label="Audits table" tabindex="0"><table class="audits"><caption class="sr-only">Audits</caption><thead><tr><th scope="col">App</th><th scope="col">Version</th><th scope="col">System</th><th scope="col">Date</th><th scope="col">Score</th><th scope="col">Status</th></tr></thead><tbody>
      <tr><th scope="row"><a href="#report">${esc(A.audit.app)}</a></th><td>${esc(A.audit.version)}</td><td>${esc(A.audit.os)}</td><td>${esc(A.audit.date)}</td><td>${t.score == null ? '–' : t.score + '%'}</td><td>${A.audit.sample ? 'Sample, in review' : 'In progress'}</td></tr>
      ${D.pastAudits.filter((p) => p.empty).map((p) => `<tr><th scope="row">${esc(p.app)}</th><td>${esc(p.version)}</td><td>${p.os}</td><td>${p.date}</td><td>–</td><td>${p.status}</td></tr>`).join('')}
    </tbody></table></div>`;
  }

  const fill = {
    setup: (el) => { el.innerHTML = setupHTML(); bindSetup(el); },
    analysis: (el, n) => { el.innerHTML = analysisHTML(n); bindAnalysis(el, n); },
    checklist: (el) => { el.innerHTML = A.checklistHTML(); if (!el._b) { A.bindChecklist(el, () => refresh(['checklist', 'analysis', 'setup', 'issue-form'])); el._b = 1; } },
    issues: (el) => { el.innerHTML = A.issueListHTML(); },
    'issue-form': (el) => { el.innerHTML = A.issueFormHTML(); A.bindIssueForm($('form', el), () => refresh(['issue-form', 'setup', 'analysis'])); },
    report: (el) => { el.innerHTML = A.reportHTML({ img: hooks.img }); },
    audits: (el) => { el.innerHTML = auditsHTML(); },
    grid: (el, n) => { el.innerHTML = A.gridSVG('g' + n); },
  };
  function refresh(skip = []) {
    const seen = {};
    $$('[data-slot]').forEach((el) => { const k = el.dataset.slot; seen[k] = (seen[k] || 0) + 1; if (fill[k] && !skip.includes(k)) fill[k](el, seen[k]); });
    $$('[data-stat]').forEach((el) => { const t = A.score(); const k = el.dataset.stat; el.textContent = k === 'score' ? (t.score == null ? '–' : t.score + '%') : k === 'band' ? A.band(t.score) : k === 'issues' ? A.audit.issues.length : k === 'app' ? A.audit.app : t[k]; });
    hooks.update && hooks.update(A.score());
  }

  function go(view, focus = true) {
    const views = $$('[data-view]'); const v = views.find((x) => x.dataset.view === view) || views[0];
    views.forEach((x) => (x.hidden = x !== v));
    $$('[data-nav]').forEach((a) => (a.dataset.nav === v.dataset.view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    const h = $('h1', v);
    document.title = `${h ? h.textContent.trim() : v.dataset.view} – ${hooks.name || 'Audit'}`;
    if (location.hash.slice(1) !== v.dataset.view) history.replaceState(null, '', '#' + v.dataset.view);
    if (focus && h) { h.setAttribute('tabindex', '-1'); h.focus(); }
    hooks.view && hooks.view(v.dataset.view);
  }

  const PDF_LIB = 'https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js';
  const loadLib = () => window.html2pdf ? Promise.resolve() : new Promise((ok, bad) => { const s = document.createElement('script'); s.src = PDF_LIB; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
  // html2canvas mis-sizes inline SVG, so each diagram is swapped for a picture of itself while exporting.
  const PROPS = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'font-size', 'font-weight', 'font-family', 'text-anchor', 'opacity'];
  function svgToImg(svg) {
    const box = svg.getBoundingClientRect(); const c = svg.cloneNode(true);
    const src = [svg, ...svg.querySelectorAll('*')], dst = [c, ...c.querySelectorAll('*')];
    src.forEach((el, i) => { const cs = getComputedStyle(el); PROPS.forEach((p) => dst[i].setAttribute(p, cs.getPropertyValue(p))); });
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', box.width); c.setAttribute('height', box.height);
    const img = new Image(); img.alt = ''; img.className = svg.getAttribute('class') || '';
    img.style.cssText = `width:${box.width}px;height:${box.height}px`;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c));
    svg.replaceWith(img); return [img, svg];
  }
  async function exportPDF(btn) {
    go('report', false);
    const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
    if (!dl) { window.print(); return; }
    const root = document.documentElement; const prev = root.getAttribute('data-theme'); let swaps = [];
    btn && (btn.disabled = true); A.announce('Preparing the PDF. This takes a few seconds.');
    try {
      await loadLib();
      root.setAttribute('data-theme', 'light'); document.body.classList.add('exporting');
      $$('.data-table').forEach((d) => (d.open = false));
      swaps = $$('[data-slot=report] svg').map(svgToImg);
      await Promise.all(swaps.map(([img]) => img.decode().catch(() => {})));
      const name = (A.audit.app || 'audit').replace(/[^\w-]+/g, '-') + '-accessibility-report.pdf';
      const blob = await window.html2pdf().set({ margin: [12, 12, 14, 12], image: { type: 'jpeg', quality: 0.92 }, html2canvas: { scale: 2, backgroundColor: '#ffffff' }, jsPDF: { unit: 'mm', format: 'a4' }, pagebreak: { mode: ['css', 'legacy'], avoid: ['.ba-fig', '.said', '.diagram', '.r-meta', 'tr'] } }).from($('[data-slot=report]')).outputPdf('blob');
      await dl.save({ filename: name, data: blob });
      A.announce('PDF saved.');
    } catch (e) {
      A.announce(e && e.code === 'declined' ? 'The PDF was not saved.' : 'This viewer cannot save the PDF. Open the hosted copy to download it.');
    } finally {
      prev == null ? root.removeAttribute('data-theme') : root.setAttribute('data-theme', prev);
      swaps.forEach(([img, svg]) => img.replaceWith(svg));
      document.body.classList.remove('exporting'); btn && (btn.disabled = false);
    }
  }

  window.App = {
    init(opts) {
      Object.assign(hooks, opts);
      refresh();
      $$('[data-nav]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); go(a.dataset.nav); }));
      document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]:not([data-nav])'); if (a && $$('[data-view]').some((v) => v.dataset.view === a.getAttribute('href').slice(1))) { e.preventDefault(); go(a.getAttribute('href').slice(1)); } });
      $$('[data-print]').forEach((b) => b.addEventListener('click', () => exportPDF(b)));
      $$('[data-reset]').forEach((b) => b.addEventListener('click', () => { A.reset(); refresh(); A.announce('Sample audit restored.'); }));
      window.addEventListener('hashchange', () => go(location.hash.slice(1)));
      go(location.hash.slice(1) || opts.start || 'audits', false);
    },
    go, refresh,
  };
})();
