# 19 Nov 2026: review 4 (DB1 v4 PDF) and AA's requests, the parts that live in the screens themselves.
# Run once, then inject_th.py. Re-running is harmless (each change checks first).
import os
ROOT = os.path.dirname(os.path.abspath(__file__))
V2 = os.path.join(ROOT, "..", "v2")

def edit(name, pairs):
    f = os.path.join(V2, name); s = open(f).read()
    a, b = s.split("<!--EM-TH-START-->", 1); mid, c = b.split("<!--EM-TH-END-->", 1)
    body = a + "\x00" + c
    for x, y in pairs:
        if x in body: body = body.replace(x, y); print("OK  ", name, x[:60])
        elif y in body: print("done", name, x[:60])
        else: print("MISSING", name, x[:60])
    a, c = body.split("\x00")
    open(f, "w").write(a + "<!--EM-TH-START-->" + mid + "<!--EM-TH-END-->" + c)

# review 4: the first ride is just "Standard Car" / "รถมาตรฐาน" on screen and for VoiceOver
edit("select-ride.html", [
    ('>JustRide / Standard Car</h3>', '>Standard Car</h3>'),
    ('aria-label="JustRide Standard Car,', 'aria-label="Standard Car,'),
])

# review 4: "Finish trip (demo)" is there from the start, not only once the driver has arrived.
# AA: Cancel ride (and the finish button) stay pinned to the bottom of the screen.
edit("ride.html", [
    ("  // a demo control appears only when the driver has arrived, so the last screen can be reached\n",
     "  // a demo control to reach the last screen; shown from the start (review 4)\n"),
    ("fin.className=share.className+' w-full mt-3';fin.hidden=true;\n  cancel.insertAdjacentElement('afterend',fin);",
     "fin.className=share.className+' w-full mt-2';\n  var dockBox=document.createElement('div');dockBox.className='bg-white px-4 pt-3 pb-4 space-y-0 border-t border-gray-100';\n"
     "  cancel.parentNode.insertBefore(dockBox,cancel);dockBox.appendChild(cancel);dockBox.appendChild(fin);if(window.EM_DOCK)EM_DOCK(dockBox);"),
])
