# Product

<!-- impeccable:product-schema 1 -->

Source: AA's brief (2026-11-27) plus `audit_app_proposal.pdf` and `auditing_app_checklist.pdf`. Items marked ASSUMED were inferred, not confirmed by AA.

## Platform

web

## Stack

delegated: static HTML/CSS/JS, one shared engine file plus one page per design direction. Chosen because the prototypes must open from a link or a zip with no build step, like the Emerald Mobility prototype.

## Users

- Accessibility auditors who test a client's mobile app by hand with TalkBack (Android) and VoiceOver (iOS), record results per criterion, log issues with evidence, and hand a report to the client.
- Client teams (product owners, designers, developers) who read the report and need to know what fails, why it matters, and how to fix it.
- Auditors and readers may themselves be blind or low-vision, so the platform must be fully usable with a screen reader.

## Product Purpose

A web platform that grades how accessible a mobile app is for chosen disability groups, against a fixed checklist (WCAG 2.2 AA, EN 301 549 V4.1.1), and produces a detailed report: score, coverage, passed and failed criteria, issues with severity, recommendations, diagrams, before-and-after designs, and plain explanations of why the old design fails and why the fix helps.

Success: an auditor completes an audit from app details to downloaded report, and a client can act on every finding without a follow-up call.

## Positioning

It pairs a manual, screen-reader-tested checklist with a report that shows the fix (redesigned screens and spoken-output transcripts, before and after), not just a list of failed rules.

## Operating Context

Journey (proposal section 3): create audit, enter app info (name, company, OS, version, date), open checklist, test the real app with TalkBack/VoiceOver, mark Pass / Fail / Not Applicable / Not Tested, record evidence and recommendations for failures, score is calculated, generate and download PDF.

## Capabilities and Constraints

- Checklist sections A (screen reader), B (navigation), C (forms), D (visual), E (end-to-end journeys), F (audit approval rules). Criterion IDs and WCAG/EN references come from the checklist PDF verbatim.
- Score = passed / (applicable tested criteria) x 100. Show passed, failed, N/A and not-tested counts. The score is an internal indicator, not certification or legal compliance.
- Issues: title, description, evidence screenshot, linked criterion, severity (Critical, Major, Minor), recommendation, impact on users.
- An audit is complete only when F's rules hold (N/A justified, Not Tested disclosed, every failure has severity, impact and recommendation).
- Disability selection: AA asked for grading per chosen disability. The checklist covers blind and low-vision only. ASSUMED: other groups (deaf and hard of hearing, motor, cognitive) appear as selectable but marked "checklist not written yet" until AA supplies criteria.
- "Analyses the app": ASSUMED to mean the platform pre-suggests likely results from uploaded screenshots and screen-reader transcripts, which the auditor confirms. No real automated scanner exists in the prototype; suggestions are labelled as such.
- PDF output: the prototype uses the browser's print-to-PDF.

## Evidence on Hand

- Demo subject: the project's own Emerald Mobility ride app (v13, /mnt/project-files/stitch-app-thai/) and its VoiceOver transcript (test-runs/voiceover-transcript-2026-11-19.md). Audit results in the prototypes are synthetic demonstration data and are labelled so.
- No real clients, customers, pricing or certifications exist. Do not invent them.

## Product Principles

1. The report teaches: every failure says what a blind user hears, why it blocks them, and what the fixed version sounds like.
2. Honest scoring: untested and N/A are disclosed, never hidden inside a percentage.
3. The tool practises what it audits: it passes its own checklist.
4. Evidence over opinion: every issue links a criterion, a reference, and evidence.

## Accessibility & Inclusion

The platform itself must meet WCAG 2.2 AA and work with VoiceOver, TalkBack, NVDA and JAWS: real headings, landmarks, labelled controls, announced state changes, visible focus, 200% text zoom, reduced motion respected, no colour-only meaning.
