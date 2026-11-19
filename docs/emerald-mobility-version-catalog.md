# Emerald Mobility – version catalog

Nov 16, 2026 · @AA

## How to use this catalog

The current app is version 14 of [emerald\_mobility](https://claude.ai/artifact/9irKzKSPfmKqUx4L1c9kwo). That link always opens the latest screens, so close it and reopen it after each update.

**For user testing, use the hosted site:** [prototype-db1-ridehailing.netlify.app](https://prototype-db1-ridehailing.netlify.app) (Netlify, set up by AA on 17 Nov). It opens the app on its own page, so VoiceOver doesn't hear the claude.ai "main" landmarks. It holds v14 (zip rebuilt 19 Nov; re-upload it to update the site). After each update, drag the rebuilt `emerald-mobility-site.zip` folder onto the site's Deploys page so it matches the claude.ai link.


- **Working copy:** `/mnt/project-files/stitch-app-thai/` (screens in `v2/`, scripts in `build/`). Every change since 9 Nov is made here.
- **Frozen original:** `/mnt/project-files/stitch-app/`. It has not changed since 9 Nov. Backup: `/mnt/project-files/backups/emerald-mobility-original-2026-11-09.zip`.
- **Detailed change log:** `/mnt/project-files/stitch-app-thai/thai-translation-changes.md` (word-by-word before and after).
- **Keeping it current:** every future update adds a row to the timeline and a section under Changes, newest first, in the same session that publishes it.

## Version timeline

Fourteen published versions of the Thai clone sit on one link. They follow three earlier builds, newest first.

| Date | Version | Where | What changed | Trigger |
| --- | --- | --- | --- | --- |
| 19 Nov | v14 | same (Netlify after re-upload) | Cancel screen names the booked ride and price; English labels aligned with the Thai ones | AA: simulated blind-tester run |
| 19 Nov | v13 | same (Netlify after re-upload) | Review 4 fixes; Confirm booking, Cancel and Confirm cancellation pinned to the bottom; tick boxes for pick-up spots; ads read only their buttons | Review 4 (DB1 v4 PDF) and AA |
| 17 Nov | v12 hosted | [Netlify site](https://prototype-db1-ridehailing.netlify.app) | Same v12 screens, now also on their own web page for testers, without the claude.ai frame | Review 3: "main" from the claude.ai frame |
| 17 Nov | v12 | same | Ride preferences read like the ride options, so VoiceOver no longer adds "double tap to toggle setting" | AA: remove the hint |
| 16 Nov | v11 | emerald\_mobility link | Fixed publishing: the link now serves the latest screens. v6 to v10 were uploaded to a side folder, so testers saw the 15 Nov afternoon screens. | AA saw old ride names |
| 16 Nov | v10 | same | Review 2 fixes on all 7 screens (see Changes) | Review 2 (Google Doc) |
| 15 Nov | v9 | same | TH/EN reloads the screen so VoiceOver switches voice | AA: English still Thai-accented |
| 15 Nov | v8 | same | Language button speaks one language only; ฿ read as Baht in English | AA: button read in Thai voice |
| 15 Nov | v7 | same | Renamed the artifact to emerald\_mobility | AA |
| 15 Nov | v6 | same | Sections 4 and 7 in real Thai words; TH/EN leaves no old-language text | AA |
| 15 Nov | v5 and earlier | same | Review 1 (DB1 PDF) fixes, reviewer's wording row by row, focus moves to each screen's title | Review 1 (DB1 PDF) |
| 9 Nov | Thai clone v1 | same | Thai corrections, Cancel button fixed in Thai, Choose a ride and Cancel switch to Thai | AA: research the Thai |
| 6 Nov | Stitch build v2 | [old link](https://claude.ai/artifact/Kkhnq3SAa89s3vytuoqqX8) | AA's 7 Stitch screens with a screen-reader layer on top, design unchanged | AA's Stitch export |
| 6 Nov | Stitch build v1 | file only | A redesign of the screens. Rejected. | First attempt |
| 6 Nov | Prototype | [prototype link](https://claude.ai/artifact/Q6rFHcqb5mZbS1LoYoSQyW) | AA's original prototype with screen-reader labels; the separate Accessibility mode was removed | AA's prototype |

## Changes

### 19 Nov: simulated VoiceOver test run (v14)

- Cancel the ride: the ride card now names the ride that was booked and its price (it always said รถมาตรฐาน 169 บาท, even after booking รถพรีเมี่ยม for 240).
- English only (Thai was already right): full names instead of cut-off ones ("Intellectual Property Institute of Chulalongkorn University", "Park Origin Phayathai Lobby Entrance"); no stray commas after ride prices; promo buttons say just their name, like the Thai; bottom tabs say "Home tab" like "แท็ปหน้าแรก"; payment, promo and seat buttons worded like the Thai.
- Thai wording unchanged.

Test report: [Emerald Mobility – VoiceOver test run v14](https://claude.ai/artifact/Qpudk3ZoM1kmcRFS46RNvD). The full journey passed in Thai and English, and all 147 reviewer rows match. The live Claude link was checked against these files on 19 Nov.

### 19 Nov: review 4 and AA's layout requests (v13)

- Choose a ride: the booking chips say "รูปแบบการจอง จองตอนนี้" and "รูปแบบการจอง จองล่วงหน้า" (English: "Booking type, Pick up now / Schedule later").
- The first ride is called "Standard Car" / "รถมาตรฐาน" on screen and for VoiceOver (JustRide removed from its name).
- Confirm says the chosen ride, not the price: "ยืนยันการจอง รถมาตรฐาน", and it changes when another ride is picked.
- Driver on the way: "จบการเดินทาง (ทดลอง)" is there from the start, not only after the driver arrives.
- Confirm booking (with payment and promo), Cancel ride with Finish trip, and Confirm cancellation now stay pinned to the bottom of the screen, so nobody has to scroll to them. VoiceOver still reaches them last, in the same order.
- Pick-up point: the three dots next to each spot became a tick box. Ticking a spot (or tapping its row) chooses it, one at a time. VoiceOver reads each spot once: "ที่ทำงาน 0.1 กิโลเมตร ปุ่มเลือก เลือกอยู่".
- Home: advertisements are no longer read as headings or text. Only their buttons are read (ดูทั้งหมด, เก็บคูปอง, รายละเอียด, ใช้กับการเดินทางรอบถัดไป).
- Not changed: "double tap to edit" on the two text fields (review 4, section 2). VoiceOver adds it to every text field and the app can't remove it; turn off Speak Hints on the test phone.

### 17 Nov: ride preferences (v12)

- The three preferences on Choose a ride (quiet ride, women driver, air conditioning) are read like the ride options: "ปุ่มเลือก", their state, and "1 จาก 3". As checkboxes, VoiceOver added "double tap to toggle setting". They still tick on and off, and look the same.

### 16 Nov: review 2 and publishing fix (v10, v11)

- No more "main", "จุดสังเกต" or "ท้าย main" on any screen, and no "ภาพ" after "หน้าแรก". The screens look the same.
- Where to and Pick-up: the hidden titles are removed, there is no extra "เปลี่ยนภาษา", the destination hint is not read, and postal codes are read digit by digit.
- Choose a ride: names from AA's list (รถพรีเมี่ยม, วินมอเตอร์ไซค์, รถสำหรับผู้พิการ; English: Emerald Car Premium, Emerald Bike, Emerald Assist). Original price read ("169 บาท จาก 188 บาท"). Confirm reads the chosen price. The route is one stop.
- Driver on the way and Cancel: plate, minutes and gate in Thai words ("สอง กอไก่ ขอไข่ แปด เก้า สอง ศูนย์", สามนาที, ประตูหนึ่ง), including spoken updates. The note says "ป้อมรอปอภอ".
- Review: heading typo fixed, fare button has no collapsed/expanded state, each fare line is one stop ("ค่าโดยสารเริ่มต้น 35 บาท 1 จาก 4"), compliments read as "ปุ่มเลือก" with state and position.
- TH/EN carries the language in the address so a switch is never lost.
- v11: the link served old copies of the screens from v6 to v10. Fixed and checked against the live files.

### 15 Nov: review 1, Thai wording and the language button (v5 to v9)

- Review 1 (DB1 PDF) applied row by row: rows marked Yes keep the words the reviewer heard, rows marked No use the reviewer's text, and instruction rows are carried out.
- No landmark or toggle-state words; name and address read as one stop; Thai place names; one car everywhere (White Toyota Camry 2กข 8920); บาท and สตางค์; RIDESAFE spelled out.
- Focus moves to each new screen's title, so VoiceOver stops reading the previous screen.
- Bugs fixed: "More options" also chose the place; the destination was saved in English.
- Sections 4 and 7 in real Thai, with the same words as the other screens (จองตอนนี้, เครื่องปรับอากาศ, ถนนพญาไท, จะมาถึงในอีก 3 นาที).
- TH/EN: nothing from the old language is left; the button says only "Switch to Thai" or "สลับเป็นภาษาอังกฤษ"; the screen reloads so VoiceOver changes voice.

### 9 Nov: Thai clone (v1)

- The original was frozen and backed up; all work moved to the clone.
- Thai wording corrected (for example คาดว่าจะถึง, เลี่ยงทางด่วน, ค่าธรรมเนียมการจอง). Some of these were later put back to the reviewer's wording on 15 Nov.
- Cancel button fixed in Thai; Choose a ride and Cancel now switch to Thai; about 70 screen-reader labels translated.

### 6 Nov: Stitch build (v1 rejected, v2 kept)

- v2 keeps AA's 7 Stitch screens exactly and adds the screen-reader layer: real buttons read once, titles as headings, labels with values, plates read character by character, spoken updates through VoiceOver.
- Visible changes: Grab names became Emerald; the separate Accessibility button and card were removed; plain driver silhouettes.

### 6 Nov: prototype

- AA's original prototype with screen-reader labels and no separate blind mode.

## Standing rules from AA

- Keep AA's design exactly. Change only what the screen reader gets; visual changes only when AA asks.
- No separate blind or accessibility mode, and no app voice. VoiceOver and TalkBack do the speaking.
- Never change the original `stitch-app/`. All work goes into the clone.
- Review rows: Yes means keep what the reviewer heard; No means use the reviewer's text; an instruction is carried out, not copied.
- Thai must be real Thai words, the same term on every screen. Where a reviewer's wording or list differs, the reviewer wins.
- After TH/EN, everything VoiceOver reads must be in the new language.
- Every update goes to the same link, and this catalog gets a new row.

## Known limits and open questions

- VoiceOver's own hints ("double tap to edit / toggle / expand") can't be removed by the app. Turn them off in Settings › Accessibility › VoiceOver › Verbosity › Speak Hints.
- For English to sound English, turn on VoiceOver › Speech › Detect Languages and add English to the Rotor Languages.
- Switching TH/EN resets choices that aren't saved, such as the selected ride or cancel reason.
- Open: the reviewer's own loanwords (แชทซัพพอร์ต, โปรไฟล์, แท็ป, ทิป, โปรโมชั่น) are kept until AA decides.
- Open: the bike row in review 2 said "Emerald bike วิน"; the name list (วินมอเตอร์ไซค์) was used.
- Service tiles and some buttons (Top Up, Call, Share…) still do nothing, as in the design.

Review 3 (17 Nov) found that "main จุดสังเกต" and "ท้าย main" are still read, but only on each screen's first and last item. The app has no landmarks left, so these come from the claude.ai page that holds the app. Fix: open the app on its own web page. A ready-to-host copy is at `/mnt/project-files/stitch-app-thai/emerald-mobility-site.zip`.

Done on 17 Nov: AA hosted it at [prototype-db1-ridehailing.netlify.app](https://prototype-db1-ridehailing.netlify.app). The link is public, so anyone with it can open the app.
