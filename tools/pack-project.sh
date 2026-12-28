#!/bin/bash
# Picks the files a player needs from a project folder and packs them: pack-project.sh <id> <project folder> <output folder>
set -euo pipefail; here=$(cd "$(dirname "$0")" && pwd); id=$1; from=$2; out=$3; rm -rf "${out:?}"; mkdir -p "$out"; news=$(mktemp)
case $id in
  streamsim) cp -r "$from"/{server.js,public,plugins,LICENSE,README.md,CHANGELOG.md} "$out"; version=$(sed -n "s/^const VERSION = '\([^']*\)'.*/\1/p" "$from/server.js"); extra=--serve=server.js ;;
  civic) cp "$from"/{*.js,*.css,index.html,LICENSE,NOTICE.md} "$out"; version=$(sed -n 's/^## \([A-Z][a-z]* [0-9]*\).*/\1/p' "$from/CHANGELOG.md" | head -1); extra= ;;
  *) echo "Unknown project: $id"; exit 1 ;;
esac
node "$here/news-from-changelog.mjs" "$from" > "$news"
node "$here/pack-for-launcher.mjs" "--id=$id" "--folder=$out" "--version=$version" "--notes=$news" $extra
