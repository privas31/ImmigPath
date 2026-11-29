#!/bin/sh
# Chrome para cinecode sin GPU: fuerza WebGL por software (SwiftShader).
for c in /usr/bin/google-chrome /usr/bin/chromium /usr/bin/chromium-browser /opt/pw-browsers/chromium; do
  [ -x "$c" ] && exec "$c" --use-angle=swiftshader --enable-unsafe-swiftshader "$@"
done
echo "cinecode-chrome: no se encontró Chrome/Chromium" >&2; exit 1
