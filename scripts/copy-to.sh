#!/usr/bin/env bash
# Builds Revers and copies it to node_modules/revers of an app, without npm
# publish and without a link. Run it again after every `npm install` in the
# app: npm removes packages that it does not know.
#
#   ./scripts/copy-to.sh ~/code/my-app               builds and copies
#   SKIP_BUILD=1 ./scripts/copy-to.sh ~/code/my-app  copies the last build
set -euo pipefail

SOURCE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP="${1:-}"
[[ -n "$APP" ]] || { echo "Usage: $0 <folder of the app>" >&2; exit 1; }
[[ -f "$APP/package.json" ]] || { echo "No package.json in $APP" >&2; exit 1; }

if [[ "${SKIP_BUILD:-}" != "1" ]]; then
  (cd "$SOURCE" && npm run --silent build)
fi
for file in index.js index.d.ts revers.css core/types.hm; do
  [[ -f "$SOURCE/build/$file" ]] || { echo "build/$file is missing: run npm run build" >&2; exit 1; }
done

APP="$(cd "$APP" && pwd)"
TARGET="$APP/node_modules/revers"
mkdir -p "$TARGET"
rsync -a --delete "$SOURCE/build" "$SOURCE/package.json" "$SOURCE/README.md" "$SOURCE/LICENSE" "$SOURCE/THIRD-PARTY.md" "$TARGET/"
echo "revers $(node -p "require('$TARGET/package.json').version") copied to $TARGET"
