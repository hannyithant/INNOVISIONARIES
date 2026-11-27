/* Automatic scan. Input per screen: an Android accessibility dump (`adb shell uiautomator dump`)
   and, optionally, a screenshot of the same screen. Output: results for the criteria a machine can
   decide, issues with evidence, and the reading order. Everything else stays Not tested and is
   disclosed in the report. */
(function () {
  const A = window.Audit;
  const ROLE_OK = /\.(Button|ImageButton|CheckBox|RadioButton|Switch|ToggleButton|EditText|Spinner|SeekBar|CompoundButton|CheckedTextView|AutoCompleteTextView)$/;
  const ROLE_WORD = /\b(button|btn|image|icon|picture|graphic)\b|ปุ่ม|รูปภาพ|ไอคอน|ic_|img_|\.(png|jpe?g|svg)\b/i;
  // Criteria the scanner decides. Every other criterion is left Not tested.
  const COVERED = ['A1.1', 'A1.2', 'A1.3', 'A1.4', 'A3.1', 'A3.3', 'C1', 'D1', 'D7'];

  const L = (hex) => hex.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const hex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();

  function parse(xml) {
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('not a valid accessibility dump');
    const all = [...doc.querySelectorAll('node')];
    if (!all.length) throw new Error('no elements found in the dump');
    const box = (n) => { const m = (n.getAttribute('bounds') || '').match(/-?\d+/g) || [0, 0, 0, 0]; const [x1, y1, x2, y2] = m.map(Number); return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 }; };
    const root = box(all[0]);
    const nodes = all.slice(1).map((n) => {
      const g = (k) => n.getAttribute(k) || '';
      return { cls: g('class'), text: g('text').trim(), desc: g('content-desc').trim(), click: g('clickable') === 'true' || g('long-clickable') === 'true', checkable: g('checkable') === 'true', checked: g('checked') === 'true', password: g('password') === 'true', ...box(n) };
    }).filter((n) => n.w > 0 && n.h > 0);
    nodes.forEach((n) => { n.label = n.desc || n.text; });
    return { root, nodes };
  }

  // What TalkBack says for a node, from its class and state.
  function spoken(n) {
    const c = n.cls;
    const role = /RadioButton$/.test(c) ? `Radio button, ${n.checked ? 'checked' : 'not checked'}` : /(CheckBox|Switch|ToggleButton)$/.test(c) ? `${/Switch$/.test(c) ? 'Switch' : 'Checkbox'}, ${n.checked ? 'checked' : 'not checked'}` : /(Button|ImageButton)$/.test(c) ? 'Button' : /EditText$/.test(c) ? 'Edit box' : /ImageView$/.test(c) ? 'Image' : n.click ? 'Double-tap to activate' : '';
    return [n.label || 'Unlabeled', role].filter(Boolean).join(', ');
  }

  // Estimate text contrast inside a node's box from the screenshot: the commonest colour is the
  // background, the strongest-contrast colour that covers at least 0.5% of the box is the text (anti-aliasing spreads
  // text over many shades, so the extreme shade is the true text colour; this errs toward passing).
  function contrastOf(ctx, n, k) {
    const x = Math.round(n.x * k), y = Math.round(n.y * k), w = Math.max(1, Math.round(n.w * k)), h = Math.max(1, Math.round(n.h * k));
    let d; try { d = ctx.getImageData(x, y, w, h).data; } catch (e) { return null; }
    const counts = new Map(); const total = d.length / 4;
    for (let i = 0; i < d.length; i += 4) { const key = (d[i] >> 3) << 10 | (d[i + 1] >> 3) << 5 | d[i + 2] >> 3; counts.set(key, (counts.get(key) || 0) + 1); }
    const col = (key) => [((key >> 10) & 31) * 8 + 4, ((key >> 5) & 31) * 8 + 4, (key & 31) * 8 + 4];
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const bg = col(sorted[0][0]); let fg = null, best = 1;
    sorted.slice(1).forEach(([key, n2]) => { if (n2 / total < 0.005) return; const c = col(key); const r = ratio(bg, c); if (r > best) { best = r; fg = c; } });
    return fg ? { bg, fg, r: Math.round(best * 100) / 100 } : null;
  }
  // A colour pair that passes: deepen the background when the text is white, else push the text darker or lighter.
  function fixPair(fg, bg, need) {
    const step = (c, t) => c.map((v) => v + (t - v) * 0.06);
    let f = fg.slice(), b = bg.slice();
    for (let i = 0; i < 60 && ratio(f, b) < need; i++) {
      if (L(fg) > 0.8) b = step(b, 0); else f = step(f, L(bg) > 0.4 ? 0 : 255);
    }
    return { fg: hex(f), bg: hex(b), r: Math.round(ratio(f, b) * 100) / 100 };
  }

  const list = (xs) => xs.slice(0, 6).map((n) => `“${n.label || 'unlabeled ' + n.cls.split('.').pop()}”`).join(', ') + (xs.length > 6 ? ` and ${xs.length - 6} more` : '');

  async function loadImg(src) {
    if (!src) return null;
    const im = new Image(); im.src = src;
    try { await im.decode(); return im; } catch (e) { return null; }
  }

  /** screens: [{name, xml, img}] where img is a URL. opts.dpi: screen density (default 420). */
  async function scan(screens, opts = {}) {
    const dens = (opts.dpi || 420) / 160; const dp = (px) => Math.round(px / dens);
    const fails = {}; const passes = new Set(); const issues = []; let focus = null;
    const add = (crit, screen, nodes, extra) => { if (!nodes.length) return; (fails[crit] = fails[crit] || []).push({ screen, nodes, ...extra }); };
    for (const s of screens) {
      const { root, nodes } = parse(s.xml);
      const im = await loadImg(s.img); let ctx = null, k = 1;
      if (im) { const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; ctx = c.getContext('2d', { willReadFrequently: true }); ctx.drawImage(im, 0, 0); k = im.naturalWidth / root.w; }
      const act = nodes.filter((n) => n.click || ROLE_OK.test(n.cls));
      const read = nodes.filter((n) => n.label || n.click);
      if (act.length) passes.add('A1.1');
      add('A1.1', s, act.filter((n) => !n.label));
      add('A1.2', s, read.filter((n) => n.label && ROLE_WORD.test(n.label)));
      if (act.length) passes.add('A1.2');
      add('A1.3', s, nodes.filter((n) => n.click && !ROLE_OK.test(n.cls)));
      if (act.length) passes.add('A1.3');
      if (nodes.some((n) => n.checkable)) passes.add('A1.4');
      if (read.length > 2) passes.add('A3.1');
      const jumps = read.filter((n, i) => i && n.y + n.h < read[i - 1].y - root.h * 0.25);
      add('A3.1', s, jumps);
      const dup = read.filter((n, i) => i && n.label && n.label === read[i - 1].label);
      if (read.length > 1) passes.add('A3.3');
      add('A3.3', s, dup);
      const fields = nodes.filter((n) => /EditText$/.test(n.cls));
      if (fields.length) passes.add('C1');
      add('C1', s, fields.filter((n) => !n.desc && !n.text));
      if (ctx) {
        const low = []; const pairs = [];
        // only nodes with their own text: a container's box mixes tints, icons and text and gives false readings
        nodes.filter((n) => n.text && !/(EditText|ImageView)$/.test(n.cls)).forEach((n) => {
          const c = contrastOf(ctx, n, k); if (!c) return;
          const need = dp(n.h) >= 32 && !n.click ? 3 : 4.5;
          if (c.r < need) { low.push(n); pairs.push({ n, ...c, need }); }
        });
        passes.add('D1'); add('D1', s, low, { pairs });
      }
      if (act.length) passes.add('D7');
      add('D7', s, act.filter((n) => dp(n.w) < 48 || dp(n.h) < 48));
      if (!focus) focus = { img: s.img, w: root.w, h: root.h, name: s.name, stops: read.map((n) => ({ name: n.label || 'Unlabeled', role: spoken(n).split(', ').slice(1).join(', '), x: n.x, y: n.y, w: n.w, h: n.h, node: n })) };
    }
    const results = {}; A.D.criteria.forEach((c) => (results[c.id] = 'nt'));
    COVERED.forEach((id) => { if (fails[id]) results[id] = 'fail'; else if (passes.has(id)) results[id] = 'pass'; });
    if (!passes.has('C1')) results.C1 = 'na';
    const notes = {}; if (results.C1 === 'na') notes.C1 = 'The scanned screens have no text fields.';

    const T = {
      'A1.1': ['Controls with no name', 'Critical', 'TalkBack says “Unlabeled, button”, so a blind user cannot tell what the control does.', 'The control is drawn as an icon. The icon means something to a sighted user, but the code gives the screen reader no words for it.', 'Give each control a content description that names its action, such as “Search” or “Close”.', (n) => n.cls.split('.').pop() + ' action'],
      'A1.2': ['Labels describe the picture or repeat the role', 'Major', 'Every control takes longer to hear, and the action word is buried. TalkBack already says “Button”, so it is heard twice.', 'Words like “button”, “icon” or a file name describe how the element looks or is built, not what it does.', 'Name the action only: “Top up”, not “Button top up”.', (n) => n.label.replace(ROLE_WORD, '').replace(/\s+/g, ' ').trim()],
      'A1.3': ['Tappable elements are not announced as controls', 'Critical', 'TalkBack reads the words but no role, so a blind user does not know the element can be activated.', 'The element looks like a card or link to a sighted user, but in code it is a plain container with a tap handler.', 'Use a real Button (or set the role with AccessibilityNodeInfo.setClassName / Modifier.semantics { role = Role.Button }).', (n) => n.label],
      'A3.1': ['Reading order jumps back up the screen', 'Minor', 'Swiping moves focus to something higher on the screen, which breaks the sense of where things are.', 'The order in code does not follow the visual layout.', 'Reorder the views, or set accessibilityTraversalBefore / traversalIndex so focus follows the layout.', (n) => n.label],
      'A3.3': ['The same thing is announced twice in a row', 'Minor', 'Users hear repeated words and wonder whether they missed something.', 'A container and its child both carry the same label.', 'Merge the pair into one focusable item or hide the duplicate from accessibility.', (n) => n.label],
      'C1': ['Text fields with no label', 'Major', 'TalkBack says “Edit box” with no name, so the user does not know what to type.', 'The field relies on a placeholder or nearby text that is not linked to it.', 'Set a label for the field (android:labelFor on its TextView, or a content description).', () => 'Phone number, Edit box'],
      'D1': ['Text does not stand out enough from its background', 'Major', 'Low-vision users, and anyone in bright sunlight, struggle to read this text.', 'Light text on a mid-tone colour, or pale grey text, falls under the contrast the eye needs.', 'Use the colour pairs shown below; they keep the hue and reach the minimum ratio.', (n) => n.label],
      'D7': ['Touch targets are smaller than 48 dp', 'Major', 'People with low vision or tremor miss small targets, and finding them by touch with TalkBack is harder.', 'The control is drawn small to look neat, and its touch area is no bigger than the drawing.', 'Give every control at least 48 × 48 dp of touch area (padding or TouchDelegate), even if the visible shape stays small.', (n) => n.label],
    };
    Object.entries(fails).forEach(([crit, groups]) => {
      groups.forEach((g) => {
        const [title, severity, impact, why, fix, after] = T[crit];
        const ns = g.nodes; const s = g.screen;
        const issue = {
          id: 'S' + (issues.length + 1), auto: true, title, criterion: crit, severity, screen: s.name,
          description: `${ns.length} ${ns.length === 1 ? 'element' : 'elements'} on ${s.name}: ${list(ns)}.`,
          impact, why, fix,
          before: crit === 'D1' || crit === 'D7' ? [] : ns.slice(0, 3).map(spoken),
          afterT: crit === 'D1' || crit === 'D7' ? [] : ns.slice(0, 3).map((n) => [after(n) || n.label, /RadioButton$/.test(n.cls) ? 'Radio button' : /EditText$/.test(n.cls) ? 'Edit box' : 'Button'].join(', ')),
          shot: s.img || null, view: [parse(s.xml).root.w, parse(s.xml).root.h], marks: ns.map((n) => [n.x, n.y, n.w, n.h]),
          evidence: `Automatic scan of ${s.file || s.name}${s.img ? ' with its screenshot' : ''}, ${ns.length} ${ns.length === 1 ? 'element' : 'elements'}.`,
        };
        if (crit === 'A1.2') issue.fix = `Name the action only: “${after(ns[0])}”, not “${ns[0].label}”. TalkBack adds the role itself.`;
        if (crit === 'D7') { issue.targets = ns.slice(0, 5).map((n) => [n.label || 'Unlabeled', dp(n.w), dp(n.h)]); issue.minBox = Math.round(48 * dens); issue.unit = 'dp'; }
        if (crit === 'D1') {
          issue.measure = g.pairs.slice().sort((a, b) => a.r - b.r).slice(0, 4).map((p) => [`“${(p.n.label || '').slice(0, 28)}” ${hex(p.fg)} on ${hex(p.bg)}`, p.r, p.need]);
          issue.swatches = g.pairs.slice().sort((a, b) => a.r - b.r).slice(0, 4).map((p) => ({ label: (p.n.label || '').slice(0, 28), before: { fg: hex(p.fg), bg: hex(p.bg), r: p.r }, after: fixPair(p.fg, p.bg, p.need) }));
        }
        issues.push(issue);
      });
    });
    const rank = { Critical: 0, Major: 1, Minor: 2 };
    issues.sort((a, b) => rank[a.severity] - rank[b.severity]).forEach((x, i) => (x.id = 'S' + (i + 1)));
    if (focus) focus.stops.forEach((st) => { const bad = issues.find((i) => ['A1.1', 'A1.2', 'A1.3'].includes(i.criterion) && i.marks.some((m) => m[0] === st.x && m[1] === st.y && i.shot === focus.img)); st.issue = bad ? bad.id : null; delete st.node; });
    return { results, notes, issues, focus, covered: COVERED, screens: screens.map((s) => s.file || s.name) };
  }

  window.Scanner = { scan, COVERED, ratio };
})();
