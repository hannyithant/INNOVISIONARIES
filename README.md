# Optimized Interface Service for Blind Users

Two web prototypes that explore how mobile apps can work well for blind and low-vision people who use the screen readers already built into their phones (VoiceOver on iPhone, TalkBack on Android).

1. **Emerald Mobility** (`emerald-mobility/`): a ride-hailing app made screen-reader friendly, always on.
    --> https://prototype-db1-ridehailing.netlify.app/home.html <--    
2. **Access Audit** (`access-audit/`): a tool that grades how accessible a mobile app is and writes a report with fixes, in its Professional design.
    --> https://visio-audit-advisory-prototype-v2.netlify.app/#report <--






## The idea

Blind users we interviewed already rely on VoiceOver and TalkBack. So these prototypes do **not** add a separate "blind mode", an accessibility toggle, or an app-made voice. The design stays exactly as sighted users see it, and only what the screen reader hears changes:

- Everything you can press is one stop, read as its name and then "button" ("Rides, button"). Icons and sub-text inside it are not read again.
- Information such as promotions and fares is read as plain text, never as a control.
- Screen and card titles are real headings.
- Labels are read together with their values ("EmeraldPay Balance: ฿420.50").
- Decoration, maps and fake phone chrome are hidden from the reader.
- Live updates (driver found, minutes away, driver arrived) are announced through the phone's own screen reader.

Background research: [docs/research-ride-hailing-blind-users.md](docs/research-ride-hailing-blind-users.md).

## Live demo and downloads

- Emerald Mobility v14: https://prototype-db1-ridehailing.netlify.app
- Ready-to-host zips of both prototypes are attached to this repository's latest **Release**.

## Repository layout

```
prototype/            first prototype (6 Nov 2026), with screen-reader labels
emerald-mobility/
  v2/                 the app's 7 screens (current version, v14)
  build/              build and fix scripts (one db*_fix.py per tester review round)
  emerald-mobility-app.html   Stitch build v1, a rejected redesign kept for reference
  thai-translation-changes.md word-by-word change log
  test-runs/          simulated VoiceOver test run
access-audit/         audit tool (v3): the Professional design, standalone
access-audit-concepts/ three alternative designs of the audit tool, with their own copy of core/ and assets/
docs/                 research and the full version catalogs of both apps
```

Earlier versions are in this repository's history: see the tags and [CHANGELOG.md](CHANGELOG.md).

## Running locally

Everything is static HTML, CSS and JavaScript, with no build step needed to view it.

- Emerald Mobility: open `emerald-mobility/v2/home.html` in a browser.
- Access Audit: open `access-audit/index.html`. It opens straight into the tool.
- Access Audit concepts: open `access-audit-concepts/index.html` and choose Innovative, Crazy or Experimental.

To test with a screen reader, serve the folder (for example `python3 -m http.server`) and open it on a phone with VoiceOver or TalkBack on. To host it, drag a zip from the latest Release onto a Netlify site's Deploys page, or turn on GitHub Pages for this repository.

### Changing Emerald Mobility

The screens in `emerald-mobility/v2/` are the source of truth and are edited directly. After changing the Thai and screen-reader layer (`build/em-th-dict.js`, `build/em-review.js`, `build/em-th.js`), run:

```
python3 emerald-mobility/build/inject_th.py
```

`build/build.py` rebuilt the screens from the raw design export, which is not included in this repository because it still carries a third-party brand. The built screens in `v2/` already contain everything.

## Status and limits

- Prototypes for research and user testing, not production apps.
- Buttons that did nothing in the original design (Top Up, Food, Call, Share and similar) still do nothing.
- The Access Audit sample results are demonstration data, and its automatic scan reads Android `uiautomator` dumps only.
- "Emerald Mobility" and its brand names are placeholders.

## License

MIT. See [LICENSE](LICENSE).
