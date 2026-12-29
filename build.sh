#!/bin/sh
# builds the playable page into dist/
set -e; cd "$(dirname "$0")"; mkdir -p dist; V=$(date +%s)
npx esbuild src/main.js --bundle --minify --target=es2021 --legal-comments=none --outfile=dist/pith.js --log-level=warning
npx esbuild src/pith.css --bundle --minify "--external:*.woff2" --outfile=dist/pith.css --log-level=warning
sed "s/__V__/$V/g" src/index.html > dist/index.html
cp public/* dist/; cp node_modules/@fontsource/shrikhand/files/shrikhand-latin-400-normal.woff2 dist/shrikhand.woff2
cp node_modules/@fontsource-variable/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-latin-wght-normal.woff2 dist/sofia.woff2
ls -la dist | awk '{print $5,$9}'
