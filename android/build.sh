#!/bin/bash
# Builds the Android app, unsigned, with nothing but the Android SDK. Result: android/out/unsigned.apk
# The owner's signing key is not in this public repository. Sign with:
#   apksigner sign --ks <key.p12> --out android/Beef-Yogurts-Vibe-Projects-Android.apk android/out/unsigned.apk
set -euo pipefail; cd "$(dirname "$0")"; S=${ANDROID_HOME:-$ANDROID_SDK_ROOT}; T=$(ls -d "$S"/build-tools/3[5-6]* | grep -v rc | sort -V | tail -1); J="$S/platforms/android-35/android.jar"
[ -f "$J" ] || yes | "$S/cmdline-tools/latest/bin/sdkmanager" "platforms;android-35" >/dev/null
rm -rf out; mkdir -p out/c out/d; "$T/aapt2" compile --dir res -o out/res.zip
"$T/aapt2" link -o out/a.apk -I "$J" --manifest AndroidManifest.xml --min-sdk-version 28 --target-sdk-version 34 --version-code "$(cat version-code.txt)" --version-name "1.$(cat version-code.txt)" out/res.zip
javac -nowarn --release 11 -cp "$J" -d out/c $(find src -name '*.java'); "$T/d8" --release --min-api 28 --lib "$J" --output out/d $(find out/c -name '*.class')
(cd out/d && zip -q ../a.apk classes.dex); "$T/zipalign" -f 4 out/a.apk out/unsigned.apk; ls -l out/unsigned.apk
