# 15 Nov 2026, AA: sections 4 (Choose a ride) and 7 (Cancel) use real Thai words, the same words as the other screens.
# Run once; re-running is harmless. Then run inject_th.py.
import glob, os
ROOT = os.path.dirname(os.path.abspath(__file__))
FIX = [
 # section 4: same words as Where to ("Book now" = จองตอนนี้)
 ('data-th="เรียกรถตอนนี้"', 'data-th="จองตอนนี้"'),
 ('"Pick up now": "เรียกรถตอนนี้"', '"Pick up now": "จองตอนนี้"'),
 # "ถ." is read as the letter ถอ; say the word
 ('data-th="เส้นทาง 1: ถ.พญาไท"', 'data-th="เส้นทาง 1: ถนนพญาไท"'),
 # transliterations -> Thai words
 ('data-th="ขอเปิดแอร์เย็นจัด"', 'data-th="ขอเปิดเครื่องปรับอากาศเย็นจัด"'),
 ('"Spacious premium ride & top 1% drivers": "รถพรีเมียมกว้างขวาง คนขับคะแนนสูงสุด 1%"', '"Spacious premium ride & top 1% drivers": "รถหรูกว้างขวาง คนขับคะแนนสูงสุด 1%"'),
 ('"EmeraldBike (Win)": "EmeraldBike (วิน)"', '"EmeraldBike (Win)": "EmeraldBike (รถจักรยานยนต์รับจ้าง)",\n  "EmeraldCar Premium": "EmeraldCar รถหรู",\n  "EmeraldAccess / Assist": "EmeraldAccess / ช่วยเหลือผู้โดยสาร"'),
 ('"Assist Trained": "อบรมการช่วยเหลือแล้ว"', '"Assist Trained": "อบรมการช่วยเหลือผู้โดยสารแล้ว"'),
 ('return name.replace("Standard Car", "รถมาตรฐาน")', 'return name.replace("Standard Car", "รถมาตรฐาน").replace("EmeraldCar Premium", "EmeraldCar รถหรู").replace("EmeraldBike Win", "EmeraldBike รถจักรยานยนต์รับจ้าง").replace("EmeraldAccess Assist", "EmeraldAccess ช่วยเหลือผู้โดยสาร")'),
 # section 7: one car everywhere, and the same "arrives in X minutes" wording as the Keep button
 ('"White Toyota Camry • 2กข 8920": "โตโยต้า แคมรี สีขาว • 1กก-8842"', '"White Toyota Camry • 2กข 8920": "โตโยต้า แคมรี สีขาว • 2กข 8920"'),
 ('คนขับสมชายอยู่ห่างออกไป 3 นาที', 'คนขับสมชายจะมาถึงในอีก 3 นาที'),
 ('สมชายจะถึงในอีก 3 นาที', 'สมชายจะมาถึงในอีก 3 นาที'),
 ('"Keep my ride": "ไม่ยกเลิก ใช้รถคันนี้ต่อ"', '"Keep my ride": "ไม่ยกเลิก สมชายจะมาถึงในอีก 3 นาที"'),
]
files = glob.glob(os.path.join(ROOT, "..", "v2", "*.html")) + glob.glob(os.path.join(ROOT, "src", "*.html")) + [os.path.join(ROOT, f) for f in ("build.py", "em.js", "em-th-dict.js", "fix_thai.py") if os.path.exists(os.path.join(ROOT, f))]
hits = {}
for f in files:
    s = open(f).read(); o = s
    for a, b in FIX:
        if a in s: hits[a] = hits.get(a, 0) + s.count(a); s = s.replace(a, b)
    if s != o: open(f, "w").write(s)
for a, b in FIX:
    print(("OK " if a in hits else "-- ") + str(hits.get(a, 0)) + "  " + a[:70])
