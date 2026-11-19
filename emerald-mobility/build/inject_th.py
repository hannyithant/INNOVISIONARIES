# Inserts the Thai translation layer (em-th-dict.js + em-th.js) into the <head> of each screen in ../v2.
# Run again after editing either file; it replaces the previous copy. Writes only to this clone.
import os, re, glob
ROOT = os.path.dirname(os.path.abspath(__file__))
V2 = os.path.join(ROOT, "..", "v2")
layer = "\n".join(open(os.path.join(ROOT, f)).read() for f in ("em-th-dict.js", "em-review.js", "em-th.js"))
block = "<!--EM-TH-START--><script>" + layer + "</script><!--EM-TH-END-->"
for f in sorted(glob.glob(os.path.join(V2, "*.html"))):
    if f.endswith("index.html"): continue
    s = open(f).read()
    s = re.sub(r"<!--EM-TH-START-->.*?<!--EM-TH-END-->", "", s, flags=re.S)
    s = s.replace("</head>", block + "\n</head>", 1)
    open(f, "w").write(s); print("layer added:", os.path.basename(f))
