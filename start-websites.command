#!/bin/zsh
# Double-click to install (first time only) and start all three demo websites.
# Close this window or press Ctrl+C to stop them.
cd "${0:A:h}" || exit 1
stop() { echo; echo "$1"; read -k 1 "?Press any key to close."; exit 1 }

export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin"
if ! command -v npm >/dev/null; then
  export DISABLE_AUTO_UPDATE=true
  [ -s "$HOME/.nvm/nvm.sh" ] && source "$HOME/.nvm/nvm.sh"
  command -v npm >/dev/null || { [ -f ~/.zshrc ] && source ~/.zshrc >/dev/null 2>&1 }
fi
command -v npm >/dev/null || stop "Node.js was not found. Install it from https://nodejs.org, then double-click this file again."
node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>20||(a===20&&b>=9)?0:1)' \
  || stop "Node $(node -v) is too old. Install version 22 or newer from https://nodejs.org."

sites=(teduh-escapes kopi-kala jelajah-bali)
ports=(3001 3002 3003)

for p in $ports; do
  curl -s -o /dev/null --max-time 2 "http://localhost:$p" && stop "Something is already running on port $p. Close it first."
done

for s in $sites; do
  if [ ! -x "$s/node_modules/.bin/next" ]; then
    echo "Installing $s (first time only)..."
    (cd "$s" && npm install --no-fund --no-audit) || stop "Could not install $s. Check your internet connection and try again."
  fi
done

pids=()
trap 'trap - EXIT; kill $pids 2>/dev/null; exit 0' INT TERM HUP EXIT
for i in 1 2 3; do
  (cd "${sites[$i]}" && exec ./node_modules/.bin/next dev -p "${ports[$i]}") &
  pids+=($!)
done
for p in $ports; do
  for n in {1..90}; do curl -s -o /dev/null "http://localhost:$p" && break; sleep 1; done
  command -v open >/dev/null && open "http://localhost:$p"
done
echo
echo "All three are running. Keep this window open."
echo "  Teduh Escapes  http://localhost:3001"
echo "  Kopi & Kala    http://localhost:3002"
echo "  Jelajah Bali   http://localhost:3003"
wait
