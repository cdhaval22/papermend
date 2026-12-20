#!/usr/bin/env python3
"""Write licenses.txt: the open-source notices shown in the app (Help > Open-source licences).
Run from web/:  python3 tools/mklicenses.py
Reads fonts.json (each built-in font's own copyright line), ../LICENSE (AGPL-3.0) and tools/licenses/*.txt."""
import base64, gzip, io, json, os
from fontTools.ttLib import TTFont

L = "tools/licenses/"
rd = lambda p: open(p, encoding="utf-8").read().strip()
WHOLE = {"Carlito"}  # shipped unmodified (see tools/mkfonts.py)
APACHE_FONTS = {"Caladea", "RobotoSlab"}
VERA = {"DejaVuSans"}

out = []
w = out.append
w("""PaperMend

Copyright (C) 2026 Padmaforge (Dhaval Chaudhary)

PaperMend is free software: you can redistribute it and/or modify it under the terms of the
GNU Affero General Public License as published by the Free Software Foundation, either
version 3 of the License, or (at your option) any later version.

PaperMend is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY;
without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
See the GNU Affero General Public License (below) for more details.

Source code: https://github.com/cdhaval22/papermend

===========================================================================
COMPONENTS
===========================================================================

MuPDF 1.28.1 - Copyright (C) Artifex Software, Inc. - AGPL-3.0-or-later. MuPDF includes FreeType, HarfBuzz, Little CMS, OpenJPEG, jbig2dec, Brotli, Gumbo, extract, libjpeg and zlib (see THIRD-PARTY LIBRARIES below). Its built-in fonts: Nimbus (URW, AGPL-3.0) and Droid Sans Fallback (Apache-2.0).

Tesseract OCR (tesseract.js-core 6.1.1) - Apache-2.0. It includes Leptonica, libtiff, giflib, libpng, libjpeg and zlib (see THIRD-PARTY LIBRARIES below).

Tesseract language data (tessdata_best, via @tesseract.js-data) - Apache-2.0.

Capacitor 8 (core, android) - Copyright (c) 2017-present Drifty Co. - MIT.

Capacitor plugins app, filesystem, share - Copyright 2020-present Ionic - MIT.

AndroidX libraries - Copyright The Android Open Source Project - Apache-2.0.

===========================================================================
BUILT-IN FONTS
===========================================================================

Built-in fonts are trimmed by PaperMend to Western European letters (a modified version of each font), except Carlito, which is included unmodified. Fonts downloaded while you work come unmodified from Google Fonts or Fontsource and keep their own licences (mostly the SIL Open Font License 1.1).
""")
pack = json.load(open("fonts.json"))
for key, v in pack.items():
    f = next(x for x in v["f"] if x)
    nm = TTFont(io.BytesIO(gzip.decompress(base64.b64decode(f))))["name"]
    cp = " ".join((nm.getDebugName(0) or "").split())
    fam = v["n"].split(" (")[0]
    lic = "Apache-2.0" if key in APACHE_FONTS else "Bitstream Vera licence; DejaVu changes are public domain" if key in VERA else "SIL Open Font License 1.1"
    w(f"{fam} - {cp} - {lic}{' (unmodified)' if key in WHOLE else ''}.\n")

def section(title, body):
    w("\n===========================================================================\n" + title +
      "\n===========================================================================\n\n" + body)

mit = rd(L + "MIT-capacitor-core.txt")
section("MIT LICENSE (Capacitor; each component's copyright line is listed above)", mit)
section("APACHE LICENSE 2.0 (Tesseract, language data, AndroidX, Caladea, Roboto Slab, Droid Sans Fallback)", rd(L + "Apache-2.0.txt"))
section("SIL OPEN FONT LICENSE 1.1 (fonts as listed above)", rd(L + "OFL-1.1.txt"))
section("DEJAVU FONTS LICENCE (Bitstream Vera and Arev licences)", rd(L + "DejaVu.txt"))
libs = """This software is based in part on the work of the Independent JPEG Group (libjpeg, used by MuPDF and Tesseract).

Portions of this software are copyright (C) The FreeType Project (www.freetype.org). All rights reserved. (FreeType is used under the GNU GPL option of its dual licence.)

jbig2dec and extract - Copyright (C) Artifex Software, Inc. - AGPL-3.0.

Gumbo HTML parser - Copyright 2010, 2011 Google Inc. - Apache-2.0.

libpng - Copyright (c) the PNG Reference Library Authors - PNG Reference Library License. zlib - Copyright (C) Jean-loup Gailly and Mark Adler - zlib licence."""
for name, f in [("HarfBuzz", "harfbuzz"), ("Little CMS", "lcms2"), ("OpenJPEG", "openjpeg"), ("Brotli", "brotli"), ("Leptonica", "leptonica"), ("libtiff", "libtiff"), ("giflib", "giflib")]:
    libs += "\n\n--- " + name + " ---\n\n" + rd(L + "lib-" + f + ".txt")
section("THIRD-PARTY LIBRARIES", libs)
section("GNU AFFERO GENERAL PUBLIC LICENSE 3.0 (PaperMend, MuPDF)", rd("../LICENSE"))
open("licenses.txt", "w", encoding="utf-8").write("\n".join(out) + "\n")
print("wrote licenses.txt", os.path.getsize("licenses.txt") // 1024, "KB")
