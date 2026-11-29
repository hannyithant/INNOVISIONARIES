# Changelog

Newest first. Each step is a commit in this repository, and the tag lets you open the files as they were. Full detail is in [docs/emerald-mobility-version-catalog.md](docs/emerald-mobility-version-catalog.md), [docs/access-audit-version-catalog.md](docs/access-audit-version-catalog.md) and [emerald-mobility/thai-translation-changes.md](emerald-mobility/thai-translation-changes.md).

Emerald Mobility Thai versions v1 to v13 and Access Audit v1 were updated in place while they were being built, so no files of them survive. They are described below without a tag.

## Access Audit

### v3 (29 Nov 2026)
Tag: `v1.1` (Release with the two Access Audit site zips)
- The Access Audit tool is now the Professional design only. `access-audit/index.html` opens straight into it, with no page for choosing a design.
- The other three designs (Innovative, Crazy, Experimental) moved to `access-audit-concepts/`, with their own start page, `core/` and `assets/`.
- No design or behaviour changed in any of the four pages.

### v2 (27 Nov 2026)
Tag: `v1.0` (Release with both site zips)
- The "analyse" step is a fully automatic scan in all four design directions. Input is an Android accessibility dump (`adb shell uiautomator dump`) per screen, the matching screenshots and the screen density.
- The scan decides 9 criteria on its own (A1.1 to A1.4, A3.1, A3.3, C1, D1 contrast from screenshot pixels, D7 touch targets of at least 48 dp). Every other criterion stays Not tested, and the report says so.
- Sample scan of three Emerald Mobility screens: 5 of 8 decided criteria pass, 3 fail.
- Two wrong findings in the v1 sample were corrected (I1 service tiles, I3 main headings).

### v1 (27 Nov 2026)
No tag: replaced by v2 the same day.
- Four design directions (Professional, Innovative, Crazy, Experimental) on one shared audit engine.
- Flow: set up the audit, test against the 51-criterion checklist (WCAG 2.2 AA, EN 301 549), log issues, get a scored report with diagrams, before-and-after screens and PDF download.

## Emerald Mobility

### v14 (19 Nov 2026)
Tag: `v0.5-emerald-v14`. Live at https://prototype-db1-ridehailing.netlify.app
- Cancel screen names the booked ride and its price.
- English labels aligned with the Thai ones (full place names, no stray commas, tab and button wording).
- Simulated VoiceOver test run: `emerald-mobility/test-runs/voiceover-transcript-2026-11-19.md`.

### v13 (19 Nov 2026)
No tag. Fix script: `emerald-mobility/build/db4_fix.py`.
- Review 4 fixes. Confirm booking, Cancel ride and Confirm cancellation pinned to the bottom of the screen.
- Pick-up spots use tick boxes instead of three-dot menus. Home ads read only their buttons.

### v12 (17 Nov 2026)
No tag.
- Ride preferences read like the ride options, so VoiceOver no longer adds "double tap to toggle setting".
- Same day: hosted on Netlify so testers no longer hear the claude.ai "main" landmark (review 3).

### v10 and v11 (16 Nov 2026)
No tag. Fix script: `emerald-mobility/build/db3_fix.py`.
- Review 2 fixes on all 7 screens: no landmark words, Thai vehicle names, plates, minutes and gates read as Thai words, one stop per fare line.
- v11 fixed publishing so the shared link served the latest screens.

### v5 to v9 (15 Nov 2026)
No tag. Fix scripts: `emerald-mobility/build/db1_fix.py`, `emerald-mobility/build/db1b_fix.py`, `emerald-mobility/build/db2_fix.py`.
- Review 1 applied row by row, using the reviewer's wording.
- Focus moves to each new screen's title. Sections 4 and 7 in real Thai words.
- TH/EN button speaks one language and reloads the screen so VoiceOver switches voice.

### Thai clone v1 (9 Nov 2026)
No tag. Fix script: `emerald-mobility/build/fix_thai.py`
- The original build was frozen and backed up; all work moved to a clone.
- Thai wording corrected, the Cancel button fixed in Thai, and the Choose a ride and Cancel screens switch to Thai.

### Stitch build v2 (6 Nov 2026)
Tag: `v0.4-emerald-stitch-v2`
- The 7 Stitch screens kept exactly, with a screen-reader layer on top.
- Grab names became Emerald. The separate Accessibility button and card were removed.

### Stitch build v1 (6 Nov 2026)
Tag: `v0.3-emerald-stitch-v1`
- A redesign of the screens. Rejected because it changed the design.

### Screen-reader prototype (6 Nov 2026)
Tag: `v0.2-screen-reader-prototype`
- The original prototype with screen-reader labels and no separate blind mode.

### Original prototype (6 Nov 2026)
Tag: `v0.1-original-prototype`
- The starting design.
