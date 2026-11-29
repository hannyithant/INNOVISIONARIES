# Access Audit version catalog

Nov 27, 2026 · @AA

## How to use this catalog

Every change to the Access Audit prototypes gets a new row in the timeline and a dated section under Changes, newest first. The Emerald Mobility ride app has its own catalog and is not changed by this work.

- Live link (Professional design, the main tool): [Access Audit](https://claude.ai/artifact/31GTBjze2qYRra6twojgw4)
- Concepts link (Innovative, Crazy, Experimental, private): [Access Audit concepts](https://claude.ai/artifact/EXR4nTUjFtGbH9ET4UZ5ja)
- Project files: `audit-app/` (Professional tool as index.html, shared engine in `core/`, screenshots in `assets/`)
- Concept files: `audit-app-concepts/` (three direction pages with their own copy of `core/` and `assets/`), hosting zip `audit-app-concepts/audit-app-concepts-site.zip`
- Hosting zip for Netlify or similar: `audit-app/audit-app-site.zip`
- Product brief the designs follow: `audit-app/PRODUCT.md`

## Version timeline

| Date | Version | What changed | Trigger |
| --- | --- | --- | --- |
| 29 Nov 2026 | v3 | Split: the main link is the Professional design only and opens straight into it; Innovative, Crazy and Experimental moved to a separate concepts link. No design changes | AA: “only display professional UI … separate the other 3” |
| 27 Nov 2026 | v2 | Fully automatic scan replaces the transcript suggestions; two wrong findings in the v1 sample corrected | AA: “fully automatic scan” |
| 27 Nov 2026 | v1 | First build: four design directions on one shared audit engine, sample audit of Emerald Mobility, report with diagrams and before-and-after screens, PDF download | AA brief plus proposal and checklist PDFs |

## Changes

### v3, 29 November 2026

The Access Audit link now shows only the Professional design, and the other three designs have their own link.

- **Main tool:** `access-audit/index.html` (and the Access Audit link) opens straight into the Professional design. The page for choosing a design and the other three pages were removed from it.
- **Concepts:** `access-audit-concepts/` has a start page for Innovative, Crazy and Experimental, with its own copy of `core/` and `assets/`.
- **Unchanged:** every page looks and works exactly as in v2. Both copies use the same engine, checklist, scan and sample data.
- **Checks:** all four pages load with no script errors or missing files; no sideways scrolling at phone width on the Professional report and the concepts start page.

### v2, 27 November 2026

The “analyse” step is now a fully automatic scan, in all four directions.

- **Input:** one Android accessibility dump per screen (`adb shell uiautomator dump`), the matching screenshots, and the screen density. A **Run the sample scan** button scans three Emerald Mobility screens (home, select ride, cancel) that were converted from the original design export into dump files for the demo.
- **What it decides by itself (9 criteria):** A1.1 controls have names, A1.2 labels name the action (no “button”, “icon” or file names), A1.3 tappable things have a role, A1.4 state is exposed, A3.1 reading order follows the layout, A3.3 nothing is read twice, C1 fields have labels, D1 text contrast (measured from the screenshot pixels), D7 touch targets of at least 48 dp. Every other criterion stays Not tested and the report says so.
- **What it writes:** results, one issue per criterion and screen with severity, what TalkBack says now and what it should say, why it fails, the fix, the screenshot with the affected elements outlined, 48 dp touch areas drawn on for D7, and colour pairs that pass for D1. Section 4 of the report draws the reading order of the first scanned screen.
- **Sample scan result:** 5 of 8 decided criteria pass, 3 fail (A1.2 on all three screens, D1 contrast on home and select ride, D7 touch targets on all three).
- **Corrected in the v1 sample:** I1 wrongly said the service tiles had no button role. They have the role and a label, but no action, so double-tap does nothing. I3 wrongly said no screen had a main heading. Only home, pick-up and drop-off lack one, so A1.3 is now a pass.
- **Checks:** axe (WCAG 2.2 AA) finds no violations on any view after a scan, light or dark; no sideways scrolling at phone width; PDF export of a scanned report works (20 pages).

### v1, 27 November 2026

All four directions run the same flow from the proposal: set up the audit, test against the checklist, log issues, get the report.

- **Set up:** app name, company, iOS or Android, version and date. Pick who the app must work for: Blind and Low vision are active; Deaf, Motor and Cognitive are shown but locked until their criteria exist.
- **Analyse:** upload screenshots and paste a VoiceOver or TalkBack transcript. The tool suggests results (missing labels, the word “button” said twice, missing headings, decoration read aloud) and the auditor accepts each one.
- **Checklist:** all 51 criteria from the checklist PDF (sections A to E) with Pass, Fail, Not applicable and Not tested. Not applicable asks for a reason.
- **Issues:** title, criterion, severity, description, impact, fix and evidence, with error messages that are announced and tied to their field.
- **Score:** passed ÷ applicable tested × 100, overall, per disability group and per section, with the counts.
- **Report:** summary, scope, bar charts, a coverage grid, the journey line for E1 to E10, a focus-order diagram of the home screen before and after, each issue with what VoiceOver says now and what it should say, why the old design fails, real before-and-after screenshots, the section F approval check and the Not tested list.
- **Directions:** Professional (calm ledger, Atkinson Hyperlegible), Innovative (swipe simulator that steps through the screen like VoiceOver, as designed and as fixed), Crazy but really nice (loud bento board, score drawn as braille cells), Experimental (journey tape with red-pen notes and a command bar such as “fail D7”).
- **Screen reader:** every page has landmarks, one heading per view, labelled controls, announced changes and visible focus. An automated scan (axe, WCAG 2.2 AA) found no violations on any view, light or dark.

## Assumptions and open questions

- [ ] **Other disabilities:** the checklist only covers blind and low-vision users. Send criteria for deaf, motor and cognitive groups if those should be graded too.
- [ ] **“Analyse the app”:** answered by AA on 27 Nov: fully automatic scan. Built in v2 for Android dumps; see Known limits.
- [ ] **Grade:** shown as a percentage plus a band (Strong 90+, Good with gaps 75+, Needs work 50+, Major barriers below 50). Confirm or give your own grades.
- [ ] **Name:** “Access Audit” is a placeholder. Give the real product name.
- [ ] **Which direction:** answered by AA on 29 Nov: Professional is the main tool; the other three are kept as concepts.
- [ ] **Sample results:** the Emerald Mobility audit is demonstration data from the project’s build notes and measurements, not a formal audit.

## Known limits

- Audits are saved in each viewer’s own browser, not shared between people.
- Download PDF makes a real PDF on the Claude link’s first page; inside the four direction pages the Claude viewer may not allow saving, in which case use the hosted copy, where it opens the print dialog.
- The swipe simulator and journey tape are drawn for the Emerald Mobility home screen only. The report’s reading-order diagram follows the scan.
- Screen-reader testing was automated (accessibility tree and axe scan). It has not yet been tried with VoiceOver or TalkBack on a phone.
- The scan reads Android dumps only. iOS has no equivalent file export, so an iOS app would need the Xcode Accessibility Inspector or a test run to produce one.
- The scan cannot tell whether a control actually does something when activated (the v1 tile problem), nor judge whether a label makes sense. Those need a person with the screen reader.
- Contrast is estimated from screenshot pixels and errs toward passing; text over pictures or gradients can be misread.
- The sample dump files were made from the design export in a browser, not from a real phone.
