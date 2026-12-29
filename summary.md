# PaperMend device test

25 passed, 0 failed

- PASS app info (0.1 s): {"android":"15","model":"sdk_gphone64_x86_64"}
- PASS home screen on first start (8.8 s): {"phoneLayout":true}
- PASS first-start tour shows and can be skipped (2.4 s): {"title":"Edit the text itself"}
- PASS open a PDF with 'Open with' (1.4 s): {"pages":3,"seconds":0.797,"status":"Click text to edit it, drag it to move it, or click empty space to add text"}
- PASS bottom bar and More sheet (3.2 s): {"mode":"edit"}
- PASS built-in fonts loaded (0.0 s): {"fonts":30}
- NOTE console error: warning: dropping unclosed device
- PASS edit a line of text (6.7 s): {"status":"Click text to edit it, drag it to move it, or click empty space to add text"}
- PASS type other alphabets (Greek, Cyrillic, Chinese) (3.5 s): {"status":"Click text to edit it, drag it to move it, or click empty space to add text"}
- PASS save with Android's 'Save as' screen (8.4 s): {"tapped":"{\"res\":{}}","status":"Saved android-test.pdf","downloads":"-rw-rw---- 1 u0_a193 media_rw 26109 2026-12-29 17:56 android-test.pdf"}
- NOTE console error: {message: Share canceled}
- PASS share from the save panel (7.3 s): {"focus":"mCurrentFocus=Window{3800929 u0 com.android.intentresolver/com.android.intentresolver.ChooserActivityLauncher}\n  mFocusedApp=ActivityRecord{a6875a2 u0 com.android.intentresolver/.ChooserActivityLauncher t9}"}
- PASS back button closes the help screen (1.4 s): closed
- PASS open-source licences in Help; back closes them (2.7 s): {"chars":73444,"whatsNewOnFirstStart":false}
- PASS add a comment from the More sheet (4.4 s): {"status":"Click text to edit it, drag it to move it, or click empty space to add text"}
- PASS open a second PDF with 'Share' (0.4 s): {"file":"form-test-edited.pdf","pages":1}
- PASS fill a form field (0.5 s): {"fields":9}
- PASS OCR a scanned page in German (4.4 s): {"status":"Read 7 words on 1 page(s). You can now search, select and edit that text. | Reading page 1 (1 of 1)…","find":"1 match on 1 page(s)"}
- PASS share a photo into the app: it becomes a PDF (1.6 s): {"file":"photo-edited.pdf","page":[0,0,632,842]}
- PASS camera scanner (9.0 s): {"camera":"1392x1856","file":"Scan 2026-12-29 17.56-edited.pdf","pages":1}
- PASS save a page as a picture in the gallery (2.6 s): {"status":"Saved 1 picture to Pictures/PaperMend","gallery":"_display_name=Scan 2026-12-29 17.56-page1.jpg, relative_path=Pictures/PaperMend/"}
- PASS night mode from the menu (1.7 s): {"on":true}
- PASS print opens Android's print screen (7.8 s): {"focus":"mCurrentFocus=Window{8834ea0 u0 com.android.printspooler/com.android.printspooler.ui.PrintActivity}"}
- PASS feedback: app version and phone are known (3.7 s): {"info":{"version":"1.3.26","model":"Google sdk_gphone64_x86_64","android":"15","sdk":35},"mail":"email app opened"}
- PASS back to home: tool sheet closes, file is in Recent (2.5 s): {"sheet":false,"recent":5,"cont":true,"logo":true,"links":["Share PaperMend","Rate PaperMend","Show the tour"]}
- PASS back button on the main screen: press again to exit (3.1 s): {"focus":"mCurrentFocus=Window{9b16dd8 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}"}
- PASS no app crashes in the phone's crash log
