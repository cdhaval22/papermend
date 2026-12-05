# PaperMend

**Edit the text in your PDFs.** PaperMend is a free, open-source PDF editor for Android and the web.
It edits existing text in place (like Adobe Acrobat or Sejda): change words, restyle single words, move and
re-wrap paragraphs, edit table rows and columns, and much more. Files never leave your device.

## Features
- Edit existing text in place; bold/italic/underline/colour on single words; alignment, line spacing, resizable paragraphs
- Close font matching (built-in look-alikes for Calibri, Arial, Times New Roman, Georgia…), ~1,900 Google Fonts on demand, your own fonts
- Any Latin, Greek or Cyrillic alphabet, plus Chinese, Japanese and Korean
- Tables: add, duplicate, move and delete rows; add, delete columns; merge cells
- Pictures: add, move, resize, rotate, flip, crop, fade, replace, delete
- Find and replace, whole words, search and **redact** (emails, phone numbers…)
- Mark up: highlight, draw, shapes, notes, stamps, whiteout, links, signatures (draw, type, upload); comments list
- Forms: fill in, add text fields, checkboxes, dropdowns, lists, radio buttons; detect fields on flat forms
- Pages: reorder, rotate, delete, insert, combine, split, extract, page size, bookmarks, watermark, page numbers, crop
- OCR for scanned pages in 14 languages; password protection; print

## How the app is built
The whole editor is one web page (`web/`), built from:

| File | What |
|---|---|
| `web/head.html` | layout and styles |
| `web/app.js` | the editor (includes the MuPDF and Tesseract JavaScript wrappers) |
| `web/extras.js` | in-place editor, layout, fonts, mark-up, forms, Android glue |
| `web/fonts.json`, `web/fontcat.txt` | built-in fonts and the Google Fonts list |
| `web/lang/` | OCR language data (other than English) |
| `web/make_assets.py`, `web/build.py` | embed the engines and assemble the page |

`app/` is a [Capacitor](https://capacitorjs.com) Android project that shows that page and adds Android features
(open PDFs from other apps, Save as, Share, Print, back button). The native code is in
`app/android/app/src/main/java/com/papermend/app/`.

## Website
The web version is live at https://papermend.padmaforge.com (Cloudflare Pages). Build it with `bash scripts/build-www.sh`; the folder `app/www` (index.html, lang/) plus `docs/privacy.html` is what gets uploaded.

## Building
The **Build Android app** workflow (`.github/workflows/android.yml`) runs when started by hand on GitHub (Actions → Build Android app → Run workflow):
1. `scripts/build-www.sh` builds the editor page into `app/www`
2. `npx cap sync android` copies it into the Android project
3. Gradle builds **PaperMend-test-apk** (installable test app) and, if signing secrets are set, the **Play Store bundle**

Download the APK from the workflow run's *Artifacts* section, open it on your phone and allow installing from
your browser or files app when asked.

To build on a computer instead: Node 22+, Python 3, JDK 21 and the Android SDK, then
`bash scripts/build-www.sh && cd app && npm ci && npx cap sync android && cd android && ./gradlew assembleDebug`.

### Signing for the Play Store
Add these repository secrets (Settings → Secrets and variables → Actions): `ANDROID_KEYSTORE_B64` (the upload
keystore, base64), `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`. The workflow then also
produces a signed `app-release.aab` for Google Play.

## Licence
PaperMend is free software under the **GNU Affero General Public License v3.0 or later** (see `LICENSE`), because it
includes MuPDF by Artifex Software, which is AGPL-licensed. Anyone who receives the app can get this source code.
Third-party components and their licences are listed in `THIRD_PARTY_NOTICES.md`.

## A note on `web/app.js`
`app.js` is a readable (de-minified) bundle of the editor, kept as the source after the original modular files were
lost. It has machine-shortened local names but is complete and buildable.
