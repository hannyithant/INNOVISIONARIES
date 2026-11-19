# Thai translation fixes (clone, 9 Nov 2026)

**Clone:** `/mnt/project-files/stitch-app-thai/` (open `v2/home.html`). The original `/mnt/project-files/stitch-app/` was not changed.
**Backup of the original:** `/mnt/project-files/backups/emerald-mobility-original-2026-11-09.zip`
Design and layout are unchanged. Only words changed, and only in Thai mode. English mode reads exactly as before (checked on all 7 screens).

## Bugs fixed in Thai mode
| Screen | Problem | Fix |
|---|---|---|
| Driver on the way | **Cancel button did nothing in Thai.** The script looked for the English word "Cancel", didn't find it, and stopped. That also hid "Finish trip (demo)" and stopped the minute countdown. | The button is found in either language. |
| Choose a ride | Thai never switched on. The design's language switch called a function the export never defined. | Thai now shows, using the design's own Thai words (corrected below). |
| Cancel | Same as above: the page stayed in English. | Same fix. |
| Where to | The EmeraldMaps button kept its English label (broken selector). | Fixed. |
| All screens | About 70 screen-reader labels and page titles stayed in English (Go back, Add stop, Safety center, Download receipt, ride options, plate, map description...). | Translated. Brand names (EmeraldPay, JustRide...) and street addresses stay as they are. |

## Wrong or unnatural Thai that was corrected
| Where | English | Before | After | Why |
|---|---|---|---|---|
| Ride status | 15:42 ETA | ถึงเวลา 15:42 | คาดว่าจะถึง 15:42 | "ถึงเวลา" means "it's time", not "arriving at". |
| Ride title | Live Ride Tracking | ติดตามการเดินทางแบบสด | ติดตามการเดินทางแบบเรียลไทม์ | "แบบสด" reads as "fresh"/live broadcast. |
| Ride status badge | EN ROUTE | กำลังเดินทาง | กำลังมารับ | The driver is coming to pick you up. |
| Ride heading | Driver is 3 mins away | คนขับกำลังเดินทางมา 3 นาที | คนขับจะมาถึงในอีก 3 นาที | Says "has been driving for 3 minutes". |
| Ride card | Pickup Note Shared | โน้ตจุดรับ | แชร์โน้ตจุดรับแล้ว | "Shared" was missing. |
| Pickup note | (quote) | ป้อมรปภ. … สวมเสื้อแจ็คเก็ต | ป้อม รปภ. … ใส่เสื้อแจ็กเก็ต | Spacing and standard spelling (แจ็กเก็ต). |
| Plates (screen reader) | 2กข 8920 | 2 ก ข 8 9 2 0 | 2 กอ ไก่ ขอ ไข่ 8 9 2 0 | Thai voices read lone consonants unclearly. This is how Thais say plates. |
| Where to | Where to? | ไปที่ไหน | จะไปที่ไหน? | Natural question form. |
| Where to tabs | Saved | บันทึกไว้ | ที่บันทึกไว้ | "Saved (places)", not "saved it". |
| Where to search | Find airports by flight no. | ค้นหาสนามบินตามเที่ยวบิน | ค้นหาสนามบินด้วยเลขเที่ยวบิน | "by flight number". |
| Tab labels (reader) | Home, Recent... | แท็บหน้าแรก, แท็บสถานที่ล่าสุด | หน้าแรก, สถานที่ล่าสุด | The reader already says "tab"/"link"; it was said twice. |
| Choose a ride | No tolls (avoid tollway) | ไม่มีค่าผ่านทาง | เลี่ยงทางด่วน | Matches "avoid tollway". |
| Choose a ride | Later | กำหนดเวลาล่วงหน้า | จองล่วงหน้า | Same word as on the Where to screen. |
| Choose a ride | Available Services | บริการที่พร้อมให้บริการ | บริการที่มีให้เลือก | "service that is ready to serve" was redundant. |
| Choose a ride | Ride & Driver Preferences | ความต้องการคนขับและการเดินทาง | ตัวเลือกการเดินทางและคนขับ | Read as "the driver's needs". |
| Choose a ride | Quiet ride requested | รถเงียบ (ไม่ชวนคุย) | ขอเดินทางเงียบ ๆ (ไม่ชวนคุย) | "Quiet car" described the engine. |
| Choose a ride | Air conditioning high | แอร์เย็นฉ่ำ | ขอเปิดแอร์เย็นจัด | Advertising slang, not a setting. |
| Choose a ride | 1 Promo | 1 ส่วนลด | ส่วนลด 1 รายการ | Thai counts after the noun. |
| Cancel | Select 1 reason… | โปรดเลือก 1 เหตุผล… | โปรดเลือกเหตุผล 1 ข้อ… | Thai counts after the noun. |
| Cancel | Found alternative transportation | พบการเดินทางอื่นแล้ว | ได้วิธีเดินทางอื่นแล้ว | Natural phrasing. |
| Cancel | Booked by mistake | จองผิดพลาด | จองผิดโดยไม่ได้ตั้งใจ | "จองผิดพลาด" means a booking error (the app's fault). |
| Cancel | Keep My Ride | เดินทางต่อ | ไม่ยกเลิก (สมชายจะถึงในอีก 3 นาที) | The trip hasn't started, so "continue the trip" was wrong. |
| Review | Trip completed at 09:38 | เดินทางเสร็จเวลา | ถึงที่หมายเวลา | Natural phrasing. |
| Review fare | Booking fee | ค่าบริการ | ค่าธรรมเนียมการจอง | "ค่าบริการ" is a general service charge. |
| Review | Skip and return to home | ข้ามและกลับหน้าแรก | ข้ามและกลับไปหน้าแรก | Missing "ไป". |
| Home | Driver / Valet | ไดรฟ์เวอร์ | ขับรถแทน | "Valet" means someone drives your car for you. |
| Home | Advance / Schedule | กำหนดการ | ตั้งเวลา | "กำหนดการ" means an agenda. |
| Home promo | Payweek Grocery Essentials Mega Deal | ดีลใหญ่สัปดาห์เงินเดือน… | ดีลใหญ่ช่วงเงินเดือนออก ของใช้จำเป็นในบ้าน | "Payweek" means payday week. |
| Home promo | …fresh produce… | อาหารสด | ของสด | Standard word for fresh produce. |
| Home promo | Apply to Next Ride | รอบถัดไป | ครั้งถัดไป | More standard. |
| Spoken updates | Driver found / arrived / cancelled | (several) | smoother wording, with plates read as above | |

## Sources
thai-language.com doesn't allow automated reading (its robots.txt blocks it), so its pages couldn't be read from here. Its dictionary entries were found through search and confirmed as headwords, for example [ทางด่วน](http://www.thai-language.com/id/199712), [ใบเสร็จ](http://www.thai-language.com/id/199438), [หมวกกันน็อค](http://www.thai-language.com/id/197795), [รถเข็น](http://www.thai-language.com/id/199039), [ผู้โดยสาร](http://www.thai-language.com/id/198440), [ค่าบริการ](http://www.thai-language.com/id/199517), [จุดหมายปลายทาง](http://www.thai-language.com/id/197721), [คาด](http://www.thai-language.com/id/136006). Wording choices also follow standard Thai usage and Royal Institute spelling. A native Thai speaker should still review the list.

## Files in the clone
- `v2/*.html`: the app with all fixes.
- `build/em-th.js` and `build/em-th-dict.js`: the Thai layer and its word list. Edit the list, then run `python3 build/inject_th.py`.
- `build/fix_thai.py`: the wording corrections (old to new).
- `build/build.py` in the clone now writes only into the clone.

---

# DB1 Thai VoiceOver review: changes (15 Nov 2026)

The review was done on the old link (Kkhnq3SAa89s3vytuoqqX8), before the 9 Nov fixes above. The bugs it reports for sections 4, 6, 7 and 8 were already fixed in the clone: Choose a ride stayed in English, the screen froze after the driver was found, Cancel did nothing, Cancel stayed in English, and the Finish trip button was missing.

**Applied from the review (both languages, nothing visible changes except the car):**
- Landmark words are gone ("main จุดสังเกต", "ท้าย navigation", "banner").
- "•" is no longer read as "หัวข้อย่อย", and "..." is read as "จุด จุด จุด".
- Toggles are plain buttons: Now/Later, the Recent/Suggested/Saved tabs, pick-up places and compliments. **VoiceOver no longer says which one is selected.**
- The bottom tabs are buttons: "แท็บหน้าแรก, ปุ่ม".
- Merged into one stop:
  - Each destination: name, then distance and address, then "ปุ่ม".
  - Pick-up places: "ที่ทำงาน 0.1 กิโลเมตร".
  - Ride status, ETA, "driver is X min away", car and plate (one heading).
  - Plate and car.
  - Meeting point (one heading).
  - Tip label and "สมชายได้รับทิป 100%".
- Home: the balance is read as "420 บาท 50 สตางค์", RIDESAFE is spelled out, the 19:00 to 23:59 times are read in words, and the 48dp note is not read. Promotions lose the extra "โปรโมชั่น" heading, and their buttons say just "เก็บคูปอง", "รายละเอียด" and "ใช้กับการเดินทางรอบถัดไป".
- Where to: the hidden "ไปที่ไหน" title was removed. Place names and addresses are in Thai in Thai mode.
- Labels as written by the reviewer: สลับเป็นภาษาอังกฤษ, จองตอนนี้, การค้นหาด้วยภาพ, เพิ่มจุดแวะ, รายละเอียดเพิ่มเติม, เลือกจากแผนที่ EmeraldMaps, แชทซัพพอร์ต, ปรับศูนย์กลางแผนที่ใหม่, เพิ่มรายละเอียดจุดรับ เช่น ใกล้ประตู, โปรไฟล์, นำทาง, โปรไฟล์คนขับ, ดูรายละเอียดค่าโดยสาร 4 รายการ, เพิ่มคำชม, ข้ามและกลับหน้าแรก, and the map description.
- Wording put back to the reviewer's version: รอบถัดไป, the promo text, แท็บ…, จุดรับผู้โดยสาร, สถานที่บันทึกไว้, เดินทางเสร็จเวลา, and ข้ามและกลับหน้าแรก. Camry is spelled แคมรี.
- **One car everywhere:** White Toyota Camry 2กข 8920 on Driver on the way, Cancel and Review. Review used to show a Corolla 1กข 8421, and Cancel showed 1กก-8842.
- The pick-up note reads "ป้อมยามรักษาความปลอดภัย" instead of "รปภ.". VoiceOver read "รปภ." as "ระปบ".

**New bugs found and fixed:** in Thai, tapping "More options" on a destination or pick-up place also chose that place. The chosen destination was always saved under its English name.

**Not changed:**
- The service tiles that do nothing yet: the reviewer asked to tell testers this, not to change the app.
- VoiceOver still reads the destination field's grey hint text. Stopping that means removing the visible hint.
- VoiceOver says the English hints "double tap to edit" and "double tap to toggle" itself. The app can't change them.

Files: `build/em-review.js` (new), `build/db1_fix.py`, `build/em-th-dict.js`, `build/em-th.js`. Run `python3 build/inject_th.py` after editing.

## Update 15 Nov: the reviewer's wording, row by row (AA's rule)
Rows marked "Yes" now say what the reviewer heard. Rows marked "No" use the text in "What it should say instead". This undoes some of the 9 Nov rewordings: ติดตามการเดินทางแบบสด, กำลังเดินทาง, ถึงเวลา 15:42, คนขับกำลังเดินทางมา, ขับปลอดภัยแล้ว, โน้ตจุดรับ, the original promo title, ป้อมรปภ. … สวมเสื้อแจ๊คเก็ต, แท็ป…, and plates read as กอไก่ ขอไข่.
An automated check (`verify.js`, which reads each screen's accessibility tree) checked 111 rows against the PDF, and all of them pass. Rows that can't match word for word are listed in the thread reply.
Script: `build/db1b_fix.py`.

## Update 15 Nov (later): sections 4 and 7 in real Thai, and the TH/EN switch
**Choose a ride (section 4)**
| English | Before | Now | Why |
|---|---|---|---|
| Pick up now | เรียกรถตอนนี้ | จองตอนนี้ | Same word as on Where to. |
| EmeraldCar Premium | EmeraldCar Premium (read in English) | EmeraldCar รถหรู | "Premium" was English and "พรีเมียม" is only the English word in Thai letters. |
| Spacious premium ride… | รถพรีเมียมกว้างขวาง… | รถหรูกว้างขวาง… | Same reason. |
| EmeraldBike (Win) | EmeraldBike (วิน), read as "EmeraldBike Win" | EmeraldBike (รถจักรยานยนต์รับจ้าง) | Standard Thai term for a motorcycle taxi. |
| EmeraldAccess / Assist | Assist (read in English) | EmeraldAccess / ช่วยเหลือผู้โดยสาร | Thai word, the same one used in "อบรมการช่วยเหลือผู้โดยสารแล้ว". |
| Assist Trained | อบรมการช่วยเหลือแล้ว | อบรมการช่วยเหลือผู้โดยสารแล้ว | The words on screen now match what is read aloud. |
| Air conditioning high | ขอเปิดแอร์เย็นจัด | ขอเปิดเครื่องปรับอากาศเย็นจัด | "แอร์" is the English word in Thai letters. |
| Route 1: Phaya Thai Rd | ถ.พญาไท | ถนนพญาไท | VoiceOver reads "ถ." as a single letter. |
Brand names (JustRide, EmeraldCar, EmeraldBike, EmeraldAccess, EmeraldPay) stay as they are.

**Cancel (section 7)**
- The car on screen showed the old plate 1กก-8842. It now shows 2กข 8920, the same as everywhere else.
- "คนขับสมชายอยู่ห่างออกไป 3 นาที" (literally "3 minutes away" as a distance) is now "คนขับสมชายจะมาถึงในอีก 3 นาที".
- The Keep button read "ไม่ยกเลิก ใช้รถคันนี้ต่อ" but showed "ไม่ยกเลิก (สมชายจะถึงในอีก 3 นาที)". Both now say "ไม่ยกเลิก สมชายจะมาถึงในอีก 3 นาที".

**TH/EN switch:** on every screen, after the button is pressed, everything VoiceOver reads is compared with the same screen opened fresh in that language, in both directions. The fixes:
- The tip group on Review was still read as "ทิป" in English.
- On Pick-up, the places lost their distance after switching, and the second place stopped being a button. The design's own switch code overwrote them.
- On Driver on the way, the meeting point lost "จุดนัดพบ" after switching.

**Words in the reviewer's PDF that are English in Thai letters.** They were kept because AA asked for the reviewer's wording, so AA should decide on each one:
- แชทซัพพอร์ต (could be แชทกับฝ่ายช่วยเหลือ)
- โปรไฟล์ / โปรไฟล์คนขับ (could be ข้อมูลส่วนตัว / ข้อมูลคนขับ)
- แท็ป… on the bottom tabs
- ทิป (could be เงินพิเศษ, though ทิป is very common)
- โปรโมชั่น
Script: `build/db2_fix.py`.

## Update 15 Nov: language button voice
In English mode, VoiceOver read the TH/EN button with the Thai voice. Each screen's design wrote its own label for the button, and several of them mixed in Thai (for example "สลับเป็นภาษาไทย / Switch to Thai" on Home, and "Switch language to Thai เปลี่ยนภาษาเป็นไทย" on Choose a ride). VoiceOver hears Thai letters and switches to the Thai voice. The button now says only "Switch to Thai" in English mode and only "สลับเป็นภาษาอังกฤษ" in Thai mode, on every screen, and carries a matching lang tag. The "฿" sign is also a Thai character, so in English mode amounts such as the balance are read as "420.50 Baht". A check on all 7 screens finds no Thai characters left in what VoiceOver reads in English mode. The page language switches between en and th correctly in both directions.
**Follow-up (same day):** AA still heard the Thai accent. The label fix wasn't enough because iPhone VoiceOver keeps the voice of the language the page was loaded in, and changing the language while the page stays open doesn't switch the voice. Pressing TH/EN now reloads the screen in the new language, and focus lands back on the language button, so VoiceOver confirms in the new voice. Each screen also starts in the saved language from the first moment it loads. Before, Home always started as Thai and the other screens as English, until the scripts ran. One side effect: a choice that isn't saved, such as the selected ride option or cancel reason, goes back to its default after switching.

# Review 2 (Google Doc, 16 Nov 2026)
Every row was marked "No". The reviewer tested before the 15 Nov evening update, so some rows were already fixed. All rows are now checked automatically: 143 rows in total across both reviews, and all pass.

| Section | Change |
|---|---|
| All | "main จุดสังเกต" and "ท้าย main" are gone. The page's main, header, nav, footer and section blocks are now plain blocks (role="none" wasn't enough on iPhone), and screens look the same. Unlabelled icons are hidden, which removes "ภาพ" after "หน้าแรก". |
| 2 Where to | The language button no longer says the extra "เปลี่ยนภาษา" (its tooltip was being read). The destination field no longer reads its grey hint, which is now drawn so the field looks the same. Postal codes are read digit by digit (10400 is read as หนึ่ง ศูนย์ สี่ ศูนย์ ศูนย์). |
| 3 Pick-up | The hidden "เลือกจุดรับ" title is removed. |
| 4 Choose a ride | Vehicle names now follow the reviewer's list. Thai: รถพรีเมี่ยม, วินมอเตอร์ไซค์, รถสำหรับผู้พิการ. English: Emerald Car Premium, Emerald Bike, Emerald Assist. Discounted rides also say "จาก 188 บาท" and "จาก 64 บาท". Confirm says "ยืนยันการจอง 169 บาท", and the price follows the chosen ride. The route is one stop: "เส้นทาง 1 ถนนพญาไท เร็วที่สุด เลี่ยงทางด่วน 1.97 กิโลเมตร". |
| 5 Driver on the way | The plate is read as "สอง กอไก่ ขอไข่ แปด เก้า สอง ศูนย์". Minutes are read as สามนาที, สองนาที, หนึ่งนาที (also in the spoken updates). The arrival message says ประตูหนึ่ง. The note reads "ฉันยืนอยู่ที่ป้อมรอปอภอ ประตู 1 สวมเสื้อแจ๊คเก็ตสีกรมท่า". |
| 6 Cancel | The plate is read in Thai words, as above. |
| 7 Review | The heading is now "ถึงซอยสุขุมวิท อย่างปลอดภัย" (the space stops VoiceOver from saying "วิททอ"). The fare button no longer says "ยุบ/ขยาย". Each fare line is now one stop, for example "ค่าโดยสารเริ่มต้น 35 บาท 1 จาก 4", and the discount is "ส่วนลด 19 บาท 4 จาก 4". Compliments are selection buttons ("ปุ่มเลือก"), read with their state and position. |
| TH/EN | Switching now also passes the language in the address. A test showed the saved language was sometimes lost during the reload. |

Not changeable in the app: "double tap to edit", "double tap to toggle setting" and "double tap to expand" are VoiceOver's own hints. Each phone can turn them off in Settings › Accessibility › VoiceOver › Verbosity › Speak Hints.
Scripts: build/db3_fix.py and build/em-review.js.

## 17 Nov (v12): ride preferences without the toggle hint
The three preferences on Choose a ride are now read like the ride options: "ปุ่มเลือก", then their state, then "1 จาก 3". As checkboxes, VoiceOver added "double tap to toggle setting". They still tick on and off as before and look the same.

## 19 Nov 2026: review 4 (DB1 v4 PDF) and AA's layout requests (v13)
Scripts: `build/db4_fix.py` (screen edits) and `build/em-review.js` (layer), then `build/inject_th.py`.
- Choose a ride: booking chips read "รูปแบบการจอง จองตอนนี้" / "รูปแบบการจอง จองล่วงหน้า" (EN "Booking type, Pick up now / Schedule later").
- "JustRide / Standard Car" became "Standard Car" / "รถมาตรฐาน" on screen and in the ride option label.
- Confirm button label: "ยืนยันการจอง <chosen ride>" (EN "Confirm booking, <ride>"), updated on every pick. Was "ยืนยันการจอง N บาท".
- Driver on the way: "จบการเดินทาง (ทดลอง)" shown from the start.
- AA: Confirm booking footer (payment, promo, confirm), Cancel ride + Finish trip, and the Confirm cancellation footer are pinned to the bottom of the screen (EM_DOCK). DOM order unchanged.
- AA: pick-up spots: the "More options" three-dot buttons became tick boxes (role radio, one at a time). The tick box carries the spot's name and distance; the name text is hidden from VoiceOver so each spot is one stop.
- AA: home advertisements: all text and headings hidden from VoiceOver; only buttons/links are read.
- Not changed: "double tap to edit" on the where-to text fields (VoiceOver hint; phone setting Speak Hints).
- Checker: scratchpad verify.js now 147 rows, all pass (old v12 copy: verify-v12.js).

## 19 Nov 2026: simulated VoiceOver test run (v14)
Transcript: `test-runs/voiceover-transcript-2026-11-19.md`. Changes in `build/em-review.js` only.
- Cancel screen: the ride card names the booked ride and price (EM.store('ride')), both languages; was always Standard Car 169.
- English labels aligned with Thai: full place names (no "Chulalo..", "Lobb..."), no trailing commas, "0.1 km", promo buttons name-only, "Home tab" etc., "Pay with EmeraldPay, balance 450 Baht", "1 promo applied, save 19 Baht", "Passengers, 1 seat", period before "White Toyota Camry" in the ride heading.
- Thai wording unchanged; checker 147/147.
