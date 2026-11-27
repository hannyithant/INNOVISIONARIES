/* Shared audit engine: state, scoring, transcript analysis, and the semantic HTML for the
   checklist, issue log and report. Each design direction styles these with its own CSS. */
(function () {
  const D = window.AUDIT_DATA;
  const KEY = 'a11y-audit-proto-v1';
  const STATUS = { pass: 'Pass', fail: 'Fail', na: 'Not applicable', nt: 'Not tested' };
  const SHORT = { pass: 'P', fail: 'F', na: 'N/A', nt: 'NT' };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = Object.fromEntries(D.criteria.map((c) => [c.id, c]));
  const clone = (o) => JSON.parse(JSON.stringify(o));

  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.results) return s; } catch (e) {}
    return clone(D.sample);
  }
  let audit = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(audit)); } catch (e) {} }
  function reset() { audit = clone(D.sample); save(); return audit; }
  function blank(info) {
    audit = { id: 'new-' + Date.now(), ...info, results: {}, notes: {}, issues: [], sample: false };
    D.criteria.forEach((c) => (audit.results[c.id] = 'nt'));
    save(); return audit;
  }

  // ---------- scoring ----------
  function scopeSections(groups) {
    const s = new Set();
    (groups || audit.groups).forEach((g) => (D.disabilities.find((d) => d.id === g) || { sections: [] }).sections.forEach((x) => s.add(x)));
    return D.sections.filter((x) => s.has(x.id)).map((x) => x.id);
  }
  function inScope(groups) { const s = scopeSections(groups); return D.criteria.filter((c) => s.includes(c.section)); }
  function tally(list) {
    const t = { pass: 0, fail: 0, na: 0, nt: 0, total: list.length };
    list.forEach((c) => t[audit.results[c.id] || 'nt']++);
    t.tested = t.pass + t.fail;
    t.score = t.tested ? Math.round((t.pass / t.tested) * 100) : null;
    t.coverage = t.total ? Math.round(((t.total - t.nt) / t.total) * 100) : 0;
    return t;
  }
  const score = () => tally(inScope());
  const sectionScores = () => scopeSections().map((id) => ({ id, name: D.sections.find((s) => s.id === id).name, short: D.sections.find((s) => s.id === id).short, ...tally(D.criteria.filter((c) => c.section === id)) }));
  const groupScores = () => audit.groups.map((g) => ({ ...D.disabilities.find((d) => d.id === g), ...tally(inScope([g])) }));
  function band(s) {
    if (s == null) return 'Not scored yet';
    if (s >= 90) return 'Strong'; if (s >= 75) return 'Good, with gaps'; if (s >= 50) return 'Needs work'; return 'Major barriers';
  }
  const issuesFor = (cid) => audit.issues.filter((i) => i.criterion === cid || (i.also || []).includes(cid));

  function approval() {
    const sc = inScope(); const t = tally(sc);
    const failsNoIssue = sc.filter((c) => audit.results[c.id] === 'fail' && !issuesFor(c.id).length).map((c) => c.id);
    const naNoNote = sc.filter((c) => audit.results[c.id] === 'na' && !(audit.notes[c.id] || '').trim()).map((c) => c.id);
    const iss = audit.issues;
    return [
      { ok: t.nt === 0, label: 'All applicable criteria assessed', detail: t.nt ? `${t.nt} not tested, disclosed in the report` : 'Every criterion has a result' },
      { ok: iss.every((i) => i.evidence), label: 'Every issue has supporting evidence', detail: `${iss.filter((i) => i.evidence).length} of ${iss.length}` },
      { ok: iss.every((i) => i.severity), label: 'Every issue has a severity', detail: `${iss.filter((i) => i.severity).length} of ${iss.length}` },
      { ok: iss.every((i) => i.impact), label: 'Every issue explains its impact on users', detail: `${iss.filter((i) => i.impact).length} of ${iss.length}` },
      { ok: !failsNoIssue.length, label: 'Every failed criterion has a recommendation', detail: failsNoIssue.length ? 'Missing for ' + failsNoIssue.join(', ') : 'All covered' },
      { ok: !naNoNote.length, label: 'Not applicable criteria are justified', detail: naNoNote.length ? 'Missing for ' + naNoNote.join(', ') : 'All justified' },
      { ok: true, label: 'Not tested criteria are disclosed', detail: 'Listed in the report automatically' },
      { ok: t.score != null, label: 'Score and coverage calculated', detail: t.score != null ? `${t.score}% score, ${t.coverage}% coverage` : 'No tested criteria yet' },
    ];
  }

  // ---------- live announcements ----------
  let live;
  function announce(msg) {
    if (!live) { live = document.createElement('div'); live.className = 'sr-only'; live.setAttribute('aria-live', 'polite'); live.setAttribute('role', 'status'); document.body.appendChild(live); }
    live.textContent = ''; setTimeout(() => (live.textContent = msg), 60);
  }

  // ---------- checklist ----------
  function checklistHTML(opts = {}) {
    const secs = scopeSections();
    return D.sections.filter((s) => secs.includes(s.id)).map((s) => {
      const rows = D.criteria.filter((c) => c.section === s.id).map((c) => {
        const v = audit.results[c.id] || 'nt'; const nid = 'r-' + c.id.replace('.', '-');
        const radios = Object.keys(STATUS).map((k) => `<label class="seg seg-${k}"><input type="radio" name="${nid}" value="${k}" data-crit="${c.id}" ${v === k ? 'checked' : ''}><span>${STATUS[k]}</span></label>`).join('');
        const linked = issuesFor(c.id).map((i) => i.id).join(', ');
        return `<fieldset class="crit" data-state="${v}" id="crit-${nid}">
          <legend><span class="crit-id">${c.id}</span> <span class="crit-title">${esc(c.title)}</span></legend>
          <p class="crit-note">${esc(c.note)} <span class="crit-ref">${esc(c.ref)}</span></p>
          <div class="segs">${radios}</div>
          ${linked ? `<p class="crit-linked">Linked issues: ${linked}</p>` : ''}
          ${v === 'na' || audit.notes[c.id] ? `<label class="crit-why">Why not applicable or note<textarea data-note="${c.id}" rows="2">${esc(audit.notes[c.id] || '')}</textarea></label>` : ''}
        </fieldset>`;
      }).join('');
      return `<section class="sec" aria-labelledby="sec-${s.id}"><h2 id="sec-${s.id}" class="sec-h">${s.id}. ${esc(s.name)}</h2>${rows}</section>`;
    }).join('');
  }
  function bindChecklist(root, onChange) {
    root.addEventListener('change', (e) => {
      const t = e.target;
      if (t.dataset.crit) {
        audit.results[t.dataset.crit] = t.value; save();
        const fs = t.closest('fieldset'); fs.dataset.state = t.value;
        if (t.value === 'na' && !fs.querySelector('textarea')) {
          fs.insertAdjacentHTML('beforeend', `<label class="crit-why">Why not applicable or note<textarea data-note="${t.dataset.crit}" rows="2"></textarea></label>`);
        }
        const s = score();
        announce(`${t.dataset.crit} set to ${STATUS[t.value]}. Score ${s.score == null ? 'not available' : s.score + ' percent'}, ${s.nt} not tested.`);
        onChange && onChange();
      }
    });
    root.addEventListener('input', (e) => { if (e.target.dataset.note) { audit.notes[e.target.dataset.note] = e.target.value; save(); } });
  }

  // ---------- issue form ----------
  function issueFormHTML() {
    const opts = inScope().map((c) => `<option value="${c.id}">${c.id} – ${esc(c.title)}</option>`).join('');
    const f = (id, label, el, hint) => `<div class="field" id="f-${id}"><label for="i-${id}">${label}</label>${hint ? `<p class="hint" id="h-${id}">${hint}</p>` : ''}${el}<p class="err" id="e-${id}" hidden></p></div>`;
    return `<form class="issue-form" novalidate>
      <p class="hint">Fields marked required must be filled before the issue is saved.</p>
      ${f('title', 'Issue title (required)', '<input id="i-title" name="title" required aria-describedby="e-title">')}
      ${f('criterion', 'Related criterion (required)', `<select id="i-criterion" name="criterion" required aria-describedby="e-criterion"><option value="">Choose a criterion</option>${opts}</select>`)}
      <fieldset class="field sev" id="f-severity" aria-describedby="e-severity"><legend>Severity (required)</legend>
        ${['Critical', 'Major', 'Minor'].map((s) => `<label class="seg"><input type="radio" name="severity" value="${s}"><span>${s}</span></label>`).join('')}
        <p class="err" id="e-severity" hidden></p></fieldset>
      ${f('description', 'What is wrong (required)', '<textarea id="i-description" name="description" rows="3" required aria-describedby="e-description"></textarea>')}
      ${f('impact', 'Impact on users (required)', '<textarea id="i-impact" name="impact" rows="2" required aria-describedby="h-impact e-impact"></textarea>', 'What does a blind or low-vision user experience?')}
      ${f('fix', 'Recommended solution (required)', '<textarea id="i-fix" name="fix" rows="2" required aria-describedby="e-fix"></textarea>')}
      ${f('evidence', 'Evidence: screenshot or recording', '<input id="i-evidence" name="evidence" type="file" accept="image/*,video/*" aria-describedby="h-evidence e-evidence">', 'Optional here, but the audit cannot be approved without evidence.')}
      <button type="submit" class="btn btn-primary">Save issue</button>
    </form>`;
  }
  function bindIssueForm(form, onSaved) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form); const errs = [];
      const need = { title: 'Enter a short title, for example “Tiles not announced as buttons”.', criterion: 'Choose the criterion this issue fails.', severity: 'Choose Critical, Major or Minor.', description: 'Describe what is wrong.', impact: 'Describe what the user experiences.', fix: 'Write the recommended fix.' };
      Object.keys(need).forEach((k) => {
        const ok = (fd.get(k) || '').toString().trim();
        const box = form.querySelector('#e-' + k); const input = form.querySelector('#i-' + k);
        box.hidden = !!ok; box.textContent = ok ? '' : need[k];
        if (input) input.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok) errs.push(k);
      });
      if (errs.length) {
        announce(`${errs.length} ${errs.length === 1 ? 'field needs' : 'fields need'} attention.`);
        const first = form.querySelector('#i-' + errs[0]) || form.querySelector('[name=' + errs[0] + ']'); first && first.focus();
        return;
      }
      const file = fd.get('evidence');
      const issue = { id: 'I' + (audit.issues.length + 1), title: fd.get('title'), criterion: fd.get('criterion'), severity: fd.get('severity'), description: fd.get('description'), impact: fd.get('impact'), fix: fd.get('fix'), why: '', evidence: file && file.name ? 'Attached: ' + file.name : '', before: [], afterT: [] };
      audit.issues.push(issue);
      if (audit.results[issue.criterion] !== 'fail') audit.results[issue.criterion] = 'fail';
      save(); form.reset(); announce(`Issue ${issue.id} saved and ${issue.criterion} marked Fail.`); onSaved && onSaved(issue);
    });
  }
  function issueListHTML() {
    if (!audit.issues.length) return '<p class="empty">No issues logged yet. Mark a criterion as Fail, then describe what you found.</p>';
    return `<ul class="issue-list">${audit.issues.map((i) => `<li class="issue-row sev-${(i.severity || '').toLowerCase()}">
      <h3 class="issue-h"><span class="issue-id">${i.id}</span> ${esc(i.title)}</h3>
      <p class="issue-meta"><span class="sev-tag">${esc(i.severity)}</span> <span>${i.criterion} ${esc(byId[i.criterion].title)}</span>${i.screen ? ` <span>${esc(i.screen)}</span>` : ''}</p>
      <p>${esc(i.description)}</p></li>`).join('')}</ul>`;
  }

  // ---------- diagrams ----------
  function barsSVG(rows, title, id) {
    const h = rows.length * 44 + 10; const W = 560;
    const bars = rows.map((r, i) => {
      const y = i * 44 + 6; const s = r.score == null ? 0 : r.score; const w = Math.round((W - 220) * s / 100);
      return `<text x="0" y="${y + 18}" class="d-label">${esc(r.label)}</text>
        <rect x="200" y="${y + 4}" width="${W - 220}" height="20" class="d-track" rx="3"/>
        <rect x="200" y="${y + 4}" width="${w}" height="20" class="d-bar ${s < 50 ? 'd-low' : s < 75 ? 'd-mid' : 'd-high'}" rx="3"/>
        <text x="${Math.min(200 + w + 6, W - 40)}" y="${y + 19}" class="d-val">${r.score == null ? '–' : r.score + '%'}</text>
        <text x="200" y="${y + 38}" class="d-sub">${r.pass} pass, ${r.fail} fail, ${r.na} N/A, ${r.nt} not tested</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${h}" role="img" aria-labelledby="${id}-t" class="diagram bars"><title id="${id}-t">${esc(title)}: ${rows.map((r) => `${r.label} ${r.score == null ? 'not scored' : r.score + '%'}`).join('; ')}</title>${bars}</svg>`;
  }
  function gridSVG(pre = 'r') {
    const secs = scopeSections(); const crits = D.criteria.filter((c) => secs.includes(c.section));
    const cols = 10, sz = 50; const rows = Math.ceil(crits.length / cols);
    const cell = (c, i) => {
      const x = (i % cols) * sz, y = Math.floor(i / cols) * (sz + 4); const v = audit.results[c.id] || 'nt';
      const mark = v === 'pass' ? `<path d="M${x + 14} ${y + 26} l7 7 l14 -16" class="m-pass"/>` : v === 'fail' ? `<path d="M${x + 16} ${y + 14} l18 18 M${x + 34} ${y + 14} l-18 18" class="m-fail"/>` : v === 'na' ? `<path d="M${x + 14} ${y + 23} h22" class="m-na"/>` : `<circle cx="${x + 25}" cy="${y + 23}" r="3" class="m-nt"/>`;
      return `<g><rect x="${x + 2}" y="${y + 2}" width="${sz - 4}" height="${sz - 4}" rx="6" class="cell c-${v}"/>${mark}<text x="${x + 25}" y="${y + 46}" class="cell-id">${c.id}</text></g>`;
    };
    const t = tally(crits);
    return `<svg viewBox="0 0 ${cols * sz} ${rows * (sz + 4)}" role="img" aria-labelledby="${pre}-grid-t" class="diagram grid"><title id="${pre}-grid-t">Coverage grid, one square per criterion: ${t.pass} pass (tick), ${t.fail} fail (cross), ${t.na} not applicable (dash), ${t.nt} not tested (dot).</title>${crits.map(cell).join('')}</svg>`;
  }
  // f: {w, h, stops:[{name, role, x, y, w, h, issue}], callouts?:[[x, y, w, text]]} in the screenshot's own pixels
  function focusSVG(mode, f) {
    const S = f.stops; const u = f.w / 390; let g = '';
    if (mode === 'after') {
      const pts = S.map((s) => [s.x + Math.min(s.w, 60 * u) / 2 + 2 * u, s.y + Math.min(s.h, 40 * u) / 2]);
      g += `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" class="f-path" style="stroke-width:${3 * u}"/>`;
      g += S.map((s, i) => `<g><circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="${11 * u}" class="f-dot"/><text x="${pts[i][0]}" y="${pts[i][1] + 4 * u}" class="f-num" style="font-size:${11 * u}px">${i + 1}</text></g>`).join('');
    } else {
      g += S.filter((s) => s.issue).map((s) => `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="${10 * u}" class="f-bad" style="stroke-width:${3 * u}"/>`).join('');
      g += (f.callouts || []).map(([x, y, w, t]) => `<g class="f-callout"><rect x="${x}" y="${y}" width="${w}" height="26" rx="6"/><text x="${x + w / 2}" y="${y + 18}">${esc(t)}</text></g>`).join('');
    }
    return `<svg viewBox="0 0 ${f.w} ${f.h}" class="focus-overlay" aria-hidden="true">${g}</svg>`;
  }
  const marksSVG = (i, good) => `<svg viewBox="0 0 ${i.view[0]} ${i.view[1]}" class="focus-overlay" aria-hidden="true">${i.marks.map(([x, y, w, h]) => good
    ? `<rect x="${x + w / 2 - Math.max(w, i.minBox) / 2}" y="${y + h / 2 - Math.max(h, i.minBox) / 2}" width="${Math.max(w, i.minBox)}" height="${Math.max(h, i.minBox)}" rx="8" class="f-good" style="stroke-width:${i.view[0] / 130}"/>`
    : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="f-bad" style="stroke-width:${i.view[0] / 130}"/>`).join('')}</svg>`;
  const swatchesHTML = (sw) => `<ul class="swatches">${sw.map((s) => `<li><span class="sw" aria-hidden="true" style="color:${s.before.fg};background:${s.before.bg}"></span><span class="sw-arrow" aria-hidden="true">→</span><span class="sw" aria-hidden="true" style="color:${s.after.fg};background:${s.after.bg}"></span><span class="sw-txt">“${esc(s.label)}”: ${s.before.fg} on ${s.before.bg} is ${s.before.r}:1. Use ${s.after.fg} on ${s.after.bg}, ${s.after.r}:1.</span></li>`).join('')}</ul>`;
  function journeySVG() {
    const E = D.criteria.filter((c) => c.section === 'E'); const W = 600;
    const step = W / E.length;
    const nodes = E.map((c, i) => {
      const v = audit.results[c.id] || 'nt'; const x = step * i + step / 2;
      const shape = v === 'pass' ? `<circle cx="${x}" cy="40" r="16" class="j j-pass"/><path d="M${x - 7} 40 l5 5 l9 -10" class="m-pass"/>` : v === 'fail' ? `<rect x="${x - 15}" y="25" width="30" height="30" rx="4" class="j j-fail"/><path d="M${x - 6} 34 l12 12 M${x + 6} 34 l-12 12" class="m-fail"/>` : v === 'na' ? `<circle cx="${x}" cy="40" r="16" class="j j-na"/><path d="M${x - 7} 40 h14" class="m-na"/>` : `<circle cx="${x}" cy="40" r="16" class="j j-nt"/><circle cx="${x}" cy="40" r="3" class="m-nt"/>`;
      return `${shape}<text x="${x}" y="78" class="j-id">${c.id}</text><text x="${x}" y="94" class="j-name">${esc(c.title.split(' ')[0])}</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} 104" role="img" aria-labelledby="jour-t" class="diagram journey"><title id="jour-t">End-to-end journeys: ${E.map((c) => `${c.id} ${c.title} ${STATUS[audit.results[c.id] || 'nt']}`).join('; ')}</title><line x1="${step / 2}" y1="40" x2="${W - step / 2}" y2="40" class="j-line"/>${nodes}</svg>`;
  }
  function contrastSVG(m, id) {
    const W = 520; const max = 7;
    const rows = m.map(([label, v, need], i) => {
      const y = i * 46; const w = Math.round((W - 40) * Math.min(v, max) / max); const nx = Math.round((W - 40) * need / max);
      return `<text x="0" y="${y + 14}" class="d-label">${esc(label)}</text><rect x="0" y="${y + 20}" width="${W - 40}" height="14" rx="3" class="d-track"/><rect x="0" y="${y + 20}" width="${w}" height="14" rx="3" class="d-bar ${v >= need ? 'd-high' : 'd-low'}"/><line x1="${nx}" y1="${y + 16}" x2="${nx}" y2="${y + 38}" class="d-need"/><text x="${w + 6}" y="${y + 32}" class="d-val">${v}:1 ${v >= need ? 'passes' : 'fails'} (needs ${need}:1)</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${W + 120} ${m.length * 46}" role="img" aria-labelledby="${id}-t" class="diagram contrast"><title id="${id}-t">Contrast ratios: ${m.map(([l, v, n]) => `${l} ${v} to 1, needs ${n} to 1`).join('; ')}</title>${rows}</svg>`;
  }
  function targetsSVG(t, id, unit = 'pt') {
    const sc = 2.2; let x = 0;
    const boxes = t.map(([l, w, h]) => {
      const bx = x; x += Math.max(w, 44) * sc + 24;
      return `<g><rect x="${bx}" y="10" width="${44 * sc}" height="${44 * sc}" class="t-min" rx="6"/><rect x="${bx}" y="${10 + (44 - h) * sc / 2}" width="${w * sc}" height="${h * sc}" class="t-real" rx="6"/><text x="${bx}" y="${10 + 44 * sc + 18}" class="d-label">${esc(l)}</text><text x="${bx}" y="${10 + 44 * sc + 34}" class="d-sub">${w} × ${h} pt</text></g>`;
    }).join('');
    return `<svg viewBox="0 0 ${x} ${44 * sc + 50}" role="img" aria-labelledby="${id}-t" class="diagram targets"><title id="${id}-t">Touch targets against the ${unit === 'dp' ? '48 by 48 dp' : '44 by 44 point'} minimum: ${t.map(([l, w, h]) => `${l} ${w} by ${h}`).join('; ')}</title>${boxes}</svg>`;
  }
  const table = (cap, head, rows) => `<details class="data-table"><summary>${esc(cap)} as a table</summary><table><caption>${esc(cap)}</caption><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></details>`;
  const transcript = (lines, cls) => (lines && lines.length ? `<ol class="transcript ${cls}">${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ol>` : '');

  // ---------- report ----------
  function reportHTML(o = {}) {
    const A = audit; const img = o.img || '../assets/'; const t = score();
    const gs = groupScores(); const ss = sectionScores(); const appr = approval();
    const sev = ['Critical', 'Major', 'Minor'].map((s) => [s, A.issues.filter((i) => i.severity === s).length]);
    const crits = inScope(); const nts = crits.filter((c) => (A.results[c.id] || 'nt') === 'nt'); const nas = crits.filter((c) => A.results[c.id] === 'na');
    const issueBlock = (i) => {
      const c = byId[i.criterion];
      const src = i.auto ? i.shot : img + i.shot;
      const pics = i.shot && i.marks ? `<div class="ba">
          <figure class="ba-fig ba-before"><div class="shot"><img src="${esc(src)}" alt="${esc(i.screen)} screen with the ${i.marks.length} affected elements outlined" loading="lazy">${marksSVG(i)}</div><figcaption>Before: ${i.marks.length} ${i.marks.length === 1 ? 'element' : 'elements'} marked</figcaption></figure>
          ${i.minBox ? `<figure class="ba-fig ba-after"><div class="shot"><img src="${esc(src)}" alt="${esc(i.screen)} screen with 48 dp touch areas drawn around each small control" loading="lazy">${marksSVG(i, true)}</div><figcaption>After: 48 dp touch area for each</figcaption></figure>` : ''}
        </div>` : i.shot ? `<div class="ba">
          <figure class="ba-fig ba-before"><img src="${img}${i.shot}" alt="${esc(i.screen)} screen as designed" loading="lazy"><figcaption>Before: as designed</figcaption></figure>
          ${i.after ? `<figure class="ba-fig ba-after"><img src="${img}${i.after}" alt="${esc(i.screen)} screen, ${esc(i.afterLabel)}" loading="lazy"><figcaption>After: ${esc(i.afterLabel)}</figcaption></figure>` : ''}
        </div>` : '';
      const said = i.before && i.before.length ? `<div class="said"><div><h5>What ${A.os === 'Android' ? 'TalkBack' : 'VoiceOver'} says now</h5>${transcript(i.before, 'before')}</div><div><h5>What it should say</h5>${transcript(i.afterT, 'after')}</div></div>` : '';
      return `<article class="r-issue sev-${(i.severity || '').toLowerCase()}" aria-labelledby="ri-${i.id}">
        <h4 id="ri-${i.id}"><span class="issue-id">${i.id}</span> ${esc(i.title)}</h4>
        <dl class="r-meta"><div><dt>Severity</dt><dd><span class="sev-tag">${esc(i.severity)}</span></dd></div><div><dt>Criterion</dt><dd>${i.criterion} ${esc(c.title)}${(i.also || []).length ? `; also ${i.also.join(', ')}` : ''}</dd></div><div><dt>Reference</dt><dd>${esc(c.ref)}</dd></div>${i.screen ? `<div><dt>Where</dt><dd>${esc(i.screen)}</dd></div>` : ''}</dl>
        <p><strong>What is wrong.</strong> ${esc(i.description)}</p>
        <p><strong>Impact on users.</strong> ${esc(i.impact)}</p>
        ${i.why ? `<p><strong>Why the current design does not work.</strong> ${esc(i.why)}</p>` : ''}
        ${said}
        ${i.measure ? contrastSVG(i.measure, 'cm-' + i.id) : ''}
        ${i.targets ? targetsSVG(i.targets, 'tg-' + i.id, i.unit) : ''}
        ${i.swatches ? swatchesHTML(i.swatches) : ''}
        ${pics}
        <p class="r-fix"><strong>Recommended improvement.</strong> ${esc(i.fix)}</p>
        <p class="r-ev">Evidence: ${esc(i.evidence || 'none attached')}</p>
      </article>`;
    };
    return `<article class="report" aria-labelledby="rep-title">
      <header class="r-head">
        <h2 id="rep-title">Accessibility assessment: ${esc(A.app)}</h2>
        <p class="r-sub">${esc(A.os)} · ${esc(A.version)} · ${esc(A.company)} · audited ${esc(A.date)}</p>
        ${A.sample ? '<p class="r-flag">Sample report. Results are demonstration data written from the project’s own build notes and measurements, not a formal audit.</p>' : ''}
      </header>
      <section aria-labelledby="r1"><h3 id="r1">1. Summary</h3>
        <div class="r-score"><p class="r-big"><span class="num">${t.score == null ? '–' : t.score + '%'}</span> <span class="band">${band(t.score)}</span></p>
        <p>${t.pass} of ${t.tested} tested criteria pass. ${t.fail} fail, ${t.na} are not applicable and ${t.nt} were not tested. Testing coverage is ${t.coverage}%. ${A.issues.length} issues were found: ${sev.map(([s, n]) => `${n} ${s.toLowerCase()}`).join(', ')}.</p>
        <p class="r-note">Score = passed ÷ applicable tested criteria × 100. It is an internal indicator, not certification or proof of legal compliance.</p></div>
      </section>
      <section aria-labelledby="r2"><h3 id="r2">2. Scope and method</h3>
        <p>Checked for: ${gs.map((g) => esc(g.name)).join(' and ')}. Standard: WCAG 2.2 Level AA and EN 301 549 V4.1.1. ${A.scan ? `Automatic scan of ${A.scan.screens.length} ${A.scan.screens.length === 1 ? 'screen' : 'screens'} (${esc(A.scan.screens.join(', '))}) from the Android accessibility dump and screenshots. The scan decides ${A.scan.covered.join(', ')}; every other criterion needs a person with ${A.os === 'Android' ? 'TalkBack' : 'VoiceOver'} and is listed as not tested in section 6.` : `Tested by hand with ${A.os === 'Android' ? 'TalkBack' : 'VoiceOver'}, plus colour and size measurements.`} Sections in scope: ${scopeSections().join(', ')}.</p>
      </section>
      <section aria-labelledby="r3"><h3 id="r3">3. Results at a glance</h3>
        <figure><figcaption>Score by disability group</figcaption>${barsSVG(gs.map((g) => ({ label: g.name, ...g })), 'Score by disability group', 'bg')}
        ${table('Score by disability group', ['Group', 'Score', 'Pass', 'Fail', 'N/A', 'Not tested'], gs.map((g) => [g.name, g.score == null ? '–' : g.score + '%', g.pass, g.fail, g.na, g.nt]))}</figure>
        <figure><figcaption>Score by checklist section</figcaption>${barsSVG(ss.map((s) => ({ label: s.id + '. ' + s.short, ...s })), 'Score by section', 'bs')}
        ${table('Score by section', ['Section', 'Score', 'Pass', 'Fail', 'N/A', 'Not tested'], ss.map((s) => [s.id + '. ' + s.name, s.score == null ? '–' : s.score + '%', s.pass, s.fail, s.na, s.nt]))}</figure>
        <figure><figcaption>Coverage: one square per criterion. Tick pass, cross fail, dash not applicable, dot not tested.</figcaption>${gridSVG()}</figure>
        <figure><figcaption>End-to-end journeys (section E)</figcaption>${journeySVG()}</figure>
      </section>
      ${(() => {
        const f = A.focus || (A.sample ? { img: img + 'emerald-home.png', w: 390, h: 844, name: 'home', stops: D.homeStops, callouts: [[96, 410, 198, 'No action: double-tap does nothing'], [150, 80, 140, 'Title is not a heading']] } : null);
        if (!f) return `<section aria-labelledby="r4"><h3 id="r4">4. How a blind user moves through the screens</h3><p>Run the automatic scan to draw the reading order of a screen here.</p></section>`;
        const bad = f.stops.filter((s) => s.issue).length;
        return `<section aria-labelledby="r4"><h3 id="r4">4. How a blind user moves through the ${esc(f.name)} screen</h3>
        <p>Left: problem stops outlined (${bad}). Right: the order a swipe follows, ${f.stops.length} stops from top to bottom.</p>
        <div class="ba focus-ba">
          <figure class="ba-fig"><div class="shot"><img src="${esc(f.img)}" alt="${esc(f.name)} screen with problem elements outlined">${focusSVG('before', f)}</div><figcaption>Before: ${bad} stops with problems</figcaption></figure>
          <figure class="ba-fig"><div class="shot"><img src="${esc(f.img)}" alt="${esc(f.name)} screen with numbered focus stops in reading order">${focusSVG('after', f)}</div><figcaption>Reading order: ${f.stops.length} stops</figcaption></figure>
        </div>
        <details class="data-table"><summary>Reading order as a list</summary><ol>${f.stops.map((s) => `<li>${esc(s.name)}${s.role ? ', ' + esc(s.role) : ''}${s.issue ? ' (' + s.issue + ')' : ''}</li>`).join('')}</ol></details>
      </section>`;
      })()}
      <section aria-labelledby="r5"><h3 id="r5">5. Issues and recommended improvements</h3>
        <p>Ordered by severity. Each issue explains what the user experiences, why the current design causes it, and what to change.</p>
        ${['Critical', 'Major', 'Minor'].map((s) => A.issues.filter((i) => i.severity === s).map(issueBlock).join('')).join('')}
      </section>
      <section aria-labelledby="r6"><h3 id="r6">6. Not tested and not applicable</h3>
        <h4>Not tested (${nts.length})</h4>${nts.length ? `<ul>${nts.map((c) => `<li>${c.id} ${esc(c.title)}</li>`).join('')}</ul>` : '<p>None.</p>'}
        <h4>Not applicable (${nas.length})</h4>${nas.length ? `<ul>${nas.map((c) => `<li>${c.id} ${esc(c.title)}: ${esc(A.notes[c.id] || 'no justification yet')}</li>`).join('')}</ul>` : '<p>None.</p>'}
      </section>
      <section aria-labelledby="r7"><h3 id="r7">7. Audit approval check</h3>
        <ul class="approval">${appr.map((a) => `<li class="${a.ok ? 'ok' : 'open'}"><span class="ap-state">${a.ok ? 'Done' : 'Open'}</span> ${esc(a.label)}. <span class="ap-detail">${esc(a.detail)}</span></li>`).join('')}</ul>
        <p class="r-note">Completing an audit does not mean the app passed. This report states its current accessibility and the improvements recommended.</p>
      </section>
    </article>`;
  }

  window.Audit = {
    D, STATUS, SHORT, esc, byId, get audit() { return audit; }, save, reset, blank,
    score, sectionScores, groupScores, band, approval, announce, inScope, scopeSections, issuesFor,
    checklistHTML, bindChecklist, issueFormHTML, bindIssueForm, issueListHTML, reportHTML, gridSVG, journeySVG, focusSVG,
  };
})();
