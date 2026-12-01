#!/usr/bin/env bash
# Runs inside the Android emulator job: installs PaperMend, puts test PDFs on the phone, drives the app.
# Never fails the job by itself: results (with screenshots and the phone's log) go to the test-results branch.
set -x
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
OUT="$ROOT/test-out"; mkdir -p "$OUT/shots"
adb wait-for-device
# let the phone finish starting up, and keep "app isn't responding" pop-ups from covering the screen
until [ "$(adb shell getprop sys.boot_completed | tr -d '\r')" = "1" ]; do sleep 2; done
adb shell settings put global hide_error_dialogs 1
adb shell settings put global anr_show_background 0
sleep 40
adb shell am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS
adb shell getprop ro.build.version.release > "$OUT/android-version.txt"
adb shell dumpsys package com.google.android.webview | grep -m1 versionName > "$OUT/webview-version.txt" || true
adb install -r -g "$ROOT/apk/app-debug.apk" > "$OUT/install.txt" 2>&1
# first start creates the app's folders
adb shell am start -W -n com.papermend.app/.MainActivity
sleep 10
adb shell am force-stop com.papermend.app
# test PDFs go into the app's cache (the debug app allows run-as); the test then opens them through
# the app's own FileProvider, the same kind of content:// link other apps send
for f in "$ROOT"/tests/android/files/*.pdf "$ROOT"/tests/android/files/*.jpg; do
  b=$(basename "$f"); adb push "$f" "/data/local/tmp/$b"; adb shell chmod 644 "/data/local/tmp/$b"
  adb shell run-as com.papermend.app sh -c "'mkdir -p cache/testfiles && cp /data/local/tmp/$b cache/testfiles/$b'"
done
adb shell run-as com.papermend.app ls -l cache/testfiles
adb logcat -c
(cd "$ROOT/tests/android" && timeout 1500 node e2e.mjs "$OUT")
echo "e2e exit code $?" >> "$OUT/install.txt"
adb logcat -d > "$OUT/logcat.txt"
grep -iE "chromium|Capacitor|AndroidRuntime|papermend|FATAL|WebView" "$OUT/logcat.txt" | tail -600 > "$OUT/logcat-app.txt"
exit 0
