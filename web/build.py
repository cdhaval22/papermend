#!/usr/bin/env python3
"""Assemble the single-file editor: python3 build.py [out.html]
Needs the three asset files produced by make_assets.py (w.b64, ocr_w.b64, ocr_d.b64)."""
import sys
out=sys.argv[1] if len(sys.argv)>1 else "pdf-editor.html"
rd=lambda n:open(n,encoding="utf-8").read()
MID1='</script>\n<script id="ocrw" type="application/octet-stream">'
MID2='</script><script id="ocrd" type="application/octet-stream">'
MID3='</script>\n<script type="module">'
import os
FP=rd("fonts.json") if os.path.exists("fonts.json") else "{}"
FC=rd("fontcat.txt") if os.path.exists("fontcat.txt") else ""
LIC=rd("licenses.txt") if os.path.exists("licenses.txt") else ""
assert "</script" not in LIC.lower()
MIDF='</script>\n<script id="fontpack" type="application/json">'+FP+'</script>\n<script id="fontcat" type="text/plain">'+FC+'</script>\n<script id="licences" type="text/plain">'+LIC
page=rd("head.html")+rd("w.b64")+MID1+rd("ocr_w.b64")+MID2+rd("ocr_d.b64")+MIDF+MID3+rd("app.js")+"</script>\n<script type=\"module\">\n"+rd("extras.js")+"\n</script>\n</body></html>\n"
open(out,"w",encoding="utf-8").write(page)
print("wrote",out,round(len(page)/1e6,1),"MB (Cloudflare Pages allows up to 25 MB per file)")
