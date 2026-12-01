#!/usr/bin/env bash
# Runs inside the Android emulator job: installs PaperMend, puts test PDFs on the phone, drives the app.
# Never fails the job by itself: results (with screenshots and the phone's log) go to the test-results branch.
set -x
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
OUT="$ROOT/test-out"; mkdir -p "$OUT/shots"
adb wait-for-device
adb shell getprop ro.build.version.release > "$OUT/android-version.txt"
adb shell dumpsys package com.google.android.webview | grep -m1 versionName > "$OUT/webview-version.txt" || true
adb install -r -g "$ROOT/apk/app-debug.apk" > "$OUT/install.txt" 2>&1
# first start creates the app's folders
adb shell am start -W -n com.papermend.app/.MainActivity
sleep 10
adb shell am force-stop com.papermend.app
D=/sdcard/Android/data/com.papermend.app/files
adb shell mkdir -p "$D"
for f in "$ROOT"/tests/android/files/*.pdf; do adb push "$f" "$D/"; done
adb shell ls -l "$D"
adb logcat -c
(cd "$ROOT/tests/android" && timeout 1500 node e2e.mjs "$OUT")
echo "e2e exit code $?" >> "$OUT/install.txt"
adb logcat -d > "$OUT/logcat.txt"
grep -iE "chromium|Capacitor|AndroidRuntime|papermend|FATAL|WebView" "$OUT/logcat.txt" | tail -600 > "$OUT/logcat-app.txt"
exit 0
