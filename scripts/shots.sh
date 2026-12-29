#!/usr/bin/env bash
# npm run shots: screenshots of the built site at desktop and phone width, into shots/.
# Needs Chromium: set CHROME, or have Playwright's headless shell installed.
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME=${CHROME:-$(find ~/.cache/ms-playwright -type f \( -name chrome-headless-shell -o -name headless_shell \) | sort | tail -1)}
[ -x "$CHROME" ] || { echo "Chromium not found; set CHROME" >&2; exit 1; }
mkdir -p shots
python3 -m http.server 8123 --bind 127.0.0.1 --directory _site >/dev/null 2>&1 &
server=$!; trap 'kill $server' EXIT
sleep 0.5
pages=("$@"); [ $# -gt 0 ] || pages=(/ /publications/ /lean-repositories/ /cv/ /contact/ /blog/ /2023/05/anomalous-diffusion-fractal-homogenization/ /2026/10/autoformalization-is-now-very-easy/)
for p in "${pages[@]}"; do
  n=$(echo "$p" | sed 's#^/##;s#/$##;s#/#_#g'); n=${n:-home}
  for size in desktop:1280,2600 phone:390,2600; do
    echo "$p ${size#*:} shots/$n-${size%%:*}.png"
  done
done | xargs -P 4 -L 1 sh -c 'timeout 50 "$0" --headless --no-sandbox --disable-gpu --hide-scrollbars --window-size="$2" --virtual-time-budget=4000 --screenshot="$PWD/$3" "http://127.0.0.1:8123$1" >/dev/null 2>&1 && echo "$3"' "$CHROME"
