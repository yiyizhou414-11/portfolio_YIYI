#!/bin/zsh
cd "${0:A:h}" || exit 1
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if [[ -d .git ]]; then
  baseline=$(git config --local --get portfolio.baseline)
  if [[ -n "$baseline" ]] && ! git rev-parse --verify HEAD >/dev/null 2>&1; then
    if git fetch origin main && git merge-base --is-ancestor "$baseline" origin/main; then
      git read-tree "$baseline" && git update-ref HEAD "$baseline" "" && git config --unset portfolio.baseline
    fi
  fi
  if [[ "$(git branch --show-current)" == main ]] && git rev-parse --verify HEAD >/dev/null 2>&1 && [[ -z "$(git status --porcelain)" ]]; then
    git pull --ff-only origin main || echo "Offline or diverged. Serving local files."
  fi
fi
exec node dev.mjs --open
