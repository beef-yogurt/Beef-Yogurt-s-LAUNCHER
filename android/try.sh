#!/bin/bash
# Installs the signed app on the connected phone, starts it, opens a project, goes back, and keeps pictures and the log
mkdir -p shots; A=com.beefyogurt.vibeprojects; shot() { adb exec-out screencap -p > shots/$1.png; }
for i in $(seq 40); do adb shell ping -c1 -W2 github.io >/dev/null 2>&1 && break; sleep 3; done # a fresh virtual phone has no internet for a while
adb install "$1" || exit 1; adb shell settings put global hide_error_dialogs 1; adb logcat -c; adb shell am start -W -n $A/.Shelf; sleep 40; shot 1-shelf
adb shell input text p; sleep 2; shot 2-tapped; sleep 60; shot 3-playing
adb shell input keyevent BACK; sleep 1; adb shell input keyevent BACK; sleep 25; shot 4-back; adb shell pidof $A || { adb logcat -d > shots/log.txt; exit 1; }
adb shell svc wifi disable; adb shell svc data disable; adb shell am force-stop $A; adb shell am start -W -n $A/.Shelf; sleep 12; shot 5-offline
adb logcat -d | grep -i "chromium\|vibeprojects\|AndroidRuntime" | tail -300 > shots/log.txt; ! grep -q "FATAL EXCEPTION" shots/log.txt
