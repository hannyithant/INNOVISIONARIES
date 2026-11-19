# DB1 review, AA's rule (15 Nov): rows marked "Yes" keep the wording the reviewer heard; "No" rows use the reviewer's text exactly.
import glob, os
ROOT = os.path.dirname(os.path.abspath(__file__))
FIX = [
 ("ติดตามการเดินทางแบบเรียลไทม์", "ติดตามการเดินทางแบบสด"),
 ("data-i18n-th=\"กำลังมารับ\"", "data-i18n-th=\"กำลังเดินทาง\""),
 ("data-i18n-th=\"คาดว่าจะถึง 15:42\"", "data-i18n-th=\"ถึงเวลา 15:42\""),
 ("data-i18n-th=\"คนขับจะมาถึงในอีก 3 นาที\"", "data-i18n-th=\"คนขับกำลังเดินทางมา 3 นาที\""),
 ("'คนขับจะมาถึงในอีก '+m+' นาที'", "'คนขับกำลังเดินทางมา '+m+' นาที'"),
 ("ขับปลอดภัยมาแล้ว 2,400+ เที่ยว", "ขับปลอดภัยแล้ว 2,400+ เที่ยว"),
 ("data-i18n-th=\"แชร์โน้ตจุดรับแล้ว\"", "data-i18n-th=\"โน้ตจุดรับ\""),
 ("ฉันยืนอยู่ที่ป้อม รปภ. ประตู 1 ใส่เสื้อแจ็กเก็ตสีกรมท่า", "ฉันยืนอยู่ที่ป้อมรปภ. ประตู 1 สวมเสื้อแจ๊คเก็ตสีกรมท่า"),
 ("ดีลใหญ่ช่วงเงินเดือนออก ของใช้จำเป็นในบ้าน", "ดีลใหญ่สัปดาห์เงินเดือน สินค้าจำเป็นในครัวเรือน"),
 ("class=\"sr-only\">ทะเบียน 2 กอ ไก่ ขอ ไข่ 8 9 2 0", "class=\"sr-only\">ทะเบียนรถ 2 กอไก่ ขอไข่ 8 9 2 0"),
 ("กอ ไก่", "กอไก่"), ("ขอ ไข่", "ขอไข่"), ("นอ หนู", "นอหนู"),
 ("aria: 'แท็บ", "aria: 'แท็ป"), ("aria-label=\"แท็บ", "aria-label=\"แท็ป"),
]
files = glob.glob(os.path.join(ROOT, "..", "v2", "*.html")) + glob.glob(os.path.join(ROOT, "src", "*.html")) + [os.path.join(ROOT, f) for f in ("build.py", "em.js", "em-th-dict.js", "em-review.js")]
hits = {}
for f in files:
    s = open(f).read(); o = s
    for a, b in FIX:
        n = s.count(a)
        if n: hits[a] = hits.get(a, 0) + n; s = s.replace(a, b)
    if s != o: open(f, "w").write(s)
for a, b in FIX: print(("OK " if a in hits else "-- ") + str(hits.get(a, 0)) + "  " + a[:60])
