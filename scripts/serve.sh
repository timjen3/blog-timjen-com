#!/usr/bin/env bash
# Preview the blog at http://localhost:1313. Pass a port to use a different one.
# Uses Hugo if it is installed, otherwise Docker.
set -euo pipefail

port="${1:-1313}"
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Polling is needed to notice edits to files on a Windows drive.
args=(server --port "$port" --poll 700ms --buildDrafts --disableFastRender --renderToMemory --noBuildLock)

if command -v hugo >/dev/null; then
  exec hugo "${args[@]}" --source "$root"
fi

exec docker run --rm -it \
  -p "127.0.0.1:$port:$port" \
  -v "$root:/project" \
  -e HUGO_PARAMS_THEME \
  "ghcr.io/gohugoio/hugo:v$(cat "$root/.hugo-version")" \
  "${args[@]}" --bind 0.0.0.0
