# 16 Nov 2026 review (Google Doc): vehicle names from the reviewer's list.
# Thai: JustRide / รถมาตรฐาน, รถพรีเมี่ยม, วินมอเตอร์ไซค์, รถสำหรับผู้พิการ
# English: JustRide / Standard Car, Emerald Car Premium, Emerald Bike, Emerald Assist
# Run once, then inject_th.py. Re-running is harmless.
import os, re
ROOT = os.path.dirname(os.path.abspath(__file__))
# English source of the screen (outside the injected layer)
SRC = [
 (">EmeraldCar Premium<", ">Emerald Car Premium<"),
 (">EmeraldBike (Win)<", ">Emerald Bike<"),
 (">EmeraldAccess / Assist<", ">Emerald Assist<"),
 ("EmeraldCar Premium, 7 mins away", "Emerald Car Premium, 7 mins away"),
 ("EmeraldBike Win, 3 mins away", "Emerald Bike, 3 mins away"),
 ("EmeraldAccess Assist, 4 mins away", "Emerald Assist, 4 mins away"),
]
f = os.path.join(ROOT, "..", "v2", "select-ride.html")
s = open(f).read()
a, b = s.split("<!--EM-TH-START-->", 1); mid, c = b.split("<!--EM-TH-END-->", 1)
for x, y in SRC:
    print(("OK " if x in a + c else "-- ") + x); a = a.replace(x, y); c = c.replace(x, y)
open(f, "w").write(a + "<!--EM-TH-START-->" + mid + "<!--EM-TH-END-->" + c)
# Thai words
f = os.path.join(ROOT, "em-th-dict.js"); s = open(f).read()
s = re.sub(r'  "EmeraldBike \(Win\)": "[^"]*",\n  "EmeraldCar Premium": "[^"]*",\n  "EmeraldAccess / Assist": "[^"]*"',
           '  "Emerald Bike": "วินมอเตอร์ไซค์",\n  "Emerald Car Premium": "รถพรีเมี่ยม",\n  "Emerald Assist": "รถสำหรับผู้พิการ"', s)
s = re.sub(r'\.replace\("EmeraldCar Premium", "[^"]*"\)\.replace\("EmeraldBike Win", "[^"]*"\)\.replace\("EmeraldAccess Assist", "[^"]*"\)',
           '.replace("Emerald Car Premium", "รถพรีเมี่ยม").replace("Emerald Bike", "วินมอเตอร์ไซค์").replace("Emerald Assist", "รถสำหรับผู้พิการ")', s)
open(f, "w").write(s)
print("dict OK" if '"Emerald Assist": "รถสำหรับผู้พิการ"' in s and '.replace("Emerald Assist", "รถสำหรับผู้พิการ")' in s else "dict NOT CHANGED")
