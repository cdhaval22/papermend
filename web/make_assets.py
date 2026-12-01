#!/usr/bin/env python3
"""Create the three embedded asset files from npm packages.
  npm install mupdf tesseract.js-core @tesseract.js-data/eng
  python3 make_assets.py
w.b64      MuPDF engine (WebAssembly, gzipped, base64)       - AGPL
ocr_w.b64  Tesseract engine (WebAssembly, gzipped, base64)   - Apache 2.0
ocr_d.b64  English OCR model (best_int, already gzipped)     - Apache 2.0"""
import gzip,base64
nm="node_modules/"
def put(name,data): open(name,"w").write(base64.b64encode(data).decode()); print(name,round(len(data)/1e6,2),"MB before base64")
put("w.b64",gzip.compress(open(nm+"mupdf/dist/mupdf-wasm.wasm","rb").read(),9))
put("ocr_w.b64",gzip.compress(open(nm+"tesseract.js-core/tesseract-core-lstm.wasm","rb").read(),9))
put("ocr_d.b64",open(nm+"@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz","rb").read())
