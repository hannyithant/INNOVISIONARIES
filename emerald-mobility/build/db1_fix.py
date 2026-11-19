# DB1 Thai VoiceOver review (15 Nov 2026): wording and data fixes, old -> new.
# Applied to the clone's v2 screens and build sources. Run once; re-running is harmless.
import glob, os
ROOT = os.path.dirname(os.path.abspath(__file__))
FIX = [
 # reviewer's wording where it differs from the 9 Nov fixes
 ("ใช้กับการเดินทางครั้งถัดไป", "ใช้กับการเดินทางรอบถัดไป"),
 ("รับส่งฟรีทันที พร้อมลด 30% ของใช้ในครัวและของสด เมื่อสั่งซื้อครบ...", "รับสิทธิ์ส่งฟรีทันทีพร้อมลด 30% ของใช้ในครัวและอาหารสด เมื่อสั่งซื้อครบ..."),
 ("{ text: 'หน้าแรก', aria: 'หน้าแรก' }", "{ text: 'หน้าแรก', aria: 'แท็บหน้าแรก' }"),
 ("{ text: 'กิจกรรม', aria: 'กิจกรรม' }", "{ text: 'กิจกรรม', aria: 'แท็บกิจกรรม' }"),
 ("{ text: 'การชำระเงิน', aria: 'การชำระเงิน' }", "{ text: 'การชำระเงิน', aria: 'แท็บการชำระเงิน' }"),
 ("{ text: 'ข้อความ', aria: 'ข้อความ' }", "{ text: 'ข้อความ', aria: 'แท็บข้อความ' }"),
 ("{ text: 'บัญชี', aria: 'บัญชี' }", "{ text: 'บัญชี', aria: 'แท็บบัญชี' }"),
 ("aria-label=\"หน้าแรก\" class", "aria-label=\"แท็บหน้าแรก\" class"),
 ("aria-label=\"กิจกรรม\" class", "aria-label=\"แท็บกิจกรรม\" class"),
 ("aria-label=\"การชำระเงิน\" class", "aria-label=\"แท็บการชำระเงิน\" class"),
 ("aria-label=\"ข้อความ\" class", "aria-label=\"แท็บข้อความ\" class"),
 ("aria-label=\"บัญชี\" class", "aria-label=\"แท็บบัญชี\" class"),
 ("'จุดรับ':'Pick-up Location'", "'จุดรับผู้โดยสาร':'Pick-up Location'"),
 ("'สถานที่ที่บันทึกไว้'", "'สถานที่บันทึกไว้'"),
 ("'เลือกตำแหน่งบน EmeraldMaps'", "'เลือกจากแผนที่ EmeraldMaps'"),
 ("\"ถึงที่หมายเวลา 09:38 • เดินทางกับสมชาย ป.\"", "\"เดินทางเสร็จเวลา 09:38 • เดินทางกับสมชาย ป.\""),
 ("\"ข้ามและกลับไปหน้าแรก\"", "\"ข้ามและกลับหน้าแรก\""),
 ("\"เพิ่มรายละเอียดจุดรับ (เช่น ใกล้ประตู)\"", "\"เพิ่มรายละเอียดจุดรับ (เช่น ใกล้ประตู)\""),
 # Camry is แคมรี
 ("คัมรี", "แคมรี"),
 # map description in the reviewer's words
 ("'แผนที่: รถอยู่บนถนนอังรีดูนังต์ ห่างประมาณ '+(m*150)+' เมตร'", "'แผนที่ รถยนต์กำลังวิ่งบนถนนอังรีดูนังต์ อยู่ห่างจากจุดนัดพบที่จุฬาลงกรณ์มหาวิทยาลัย ประตูหนึ่งอีก '+(m*150)+' เมตร'"),
 ("'แผนที่: รถอยู่ที่จุดรับของคุณแล้ว'", "'แผนที่ รถยนต์มาถึงจุดนัดพบที่จุฬาลงกรณ์มหาวิทยาลัย ประตูหนึ่งแล้ว'"),
 # one car on every screen: white Toyota Camry 2กข 8920 (reviewer's request)
 ("White Toyota Camry • 1กก-8842", "White Toyota Camry • 2กข 8920"),
 ("license plate 1, Gor Gai, Gor Gai, 8 8 4 2", "license plate 2, Gor Gai, Khor Khai, 8 9 2 0"),
 ("ทะเบียน 1 กอ ไก่ กอ ไก่ 8 8 4 2", "ทะเบียน 2 กอ ไก่ ขอ ไข่ 8 9 2 0"),
 ("Toyota Corolla Altis • 1กข 8421", "White Toyota Camry • 2กข 8920"),
 ("Toyota Corolla Altis • <span aria-hidden=\"true\">1กข 8421</span>", "White Toyota Camry • <span aria-hidden=\"true\">2กข 8920</span>"),
 ("โตโยต้า โคโรลล่า อัลติส • <span aria-hidden=\"true\">1กข 8421</span>", "โตโยต้า แคมรี สีขาว • <span aria-hidden=\"true\">2กข 8920</span>"),
 ("plate 1, Gor Gai, Khor Khai, 8 4 2 1", "plate 2, Gor Gai, Khor Khai, 8 9 2 0"),
 ("ทะเบียน 1 กอ ไก่ ขอ ไข่ 8 4 2 1", "ทะเบียน 2 กอ ไก่ ขอ ไข่ 8 9 2 0"),
 # bug: in Thai, "More options" labels are Thai, so tapping them also picked the place
 ("function(ev){ if(ev.target.closest('button[aria-label^=\"More options\"]'))return;", "function(ev){ var bt=ev.target.closest('button'); if(bt&&!bt.classList.contains('em-place'))return;"),
 ("function(ev){if(ev.target.closest('button[aria-label^=\"More options\"]'))return;if(ev.target!==b)b.click();}", "function(ev){var bt=ev.target.closest('button');if(bt&&bt!==b)return;if(ev.target!==b)b.click();}"),
 # bug: the chosen destination was the English name even in Thai
 ("EM.store('dest',name); EM.go('pickup',(EM.th()?'ตั้งปลายทางแล้ว: ':'Destination set: ')+name);",
  "name=a.querySelector('.em-place').textContent.trim(); EM.store('dest',name); EM.go('pickup',(EM.th()?'ตั้งปลายทางแล้ว: ':'Destination set: ')+name);"),
]
files = glob.glob(os.path.join(ROOT, "..", "v2", "*.html")) + glob.glob(os.path.join(ROOT, "src", "*.html")) + [os.path.join(ROOT, f) for f in ("build.py", "em.js", "em-th-dict.js", "fix_thai.py")]
hits = {}
for f in files:
    s = open(f).read(); o = s
    for a, b in FIX:
        n = s.count(a)
        if n and a != b: hits[a] = hits.get(a, 0) + n; s = s.replace(a, b)
    if s != o: open(f, "w").write(s)
for a, b in FIX:
    print(("OK " if a in hits else "-- ") + str(hits.get(a, 0)) + "  " + a[:70])
