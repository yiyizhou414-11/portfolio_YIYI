#!/bin/zsh
set -e
cd "${0:A:h}"
if [[ ! -d .git ]] || [[ "$(git branch --show-current)" != main ]] || ! git rev-parse --verify HEAD >/dev/null 2>&1; then
  echo "Open Start.command first in the main checkout."
  exit 1
fi
git fetch origin main
git merge-base --is-ancestor origin/main HEAD || { echo "Please integrate the latest main before publishing."; exit 1; }
for script in src/*.js dev.mjs; do node --check "$script"; done
git diff --cached --quiet || { echo "Review your staged files before publishing."; exit 1; }
files=(index.html src/*.js src/style.css assets/*.webp)
git add -- "${files[@]}"
if ! git diff --cached --quiet; then
  git commit -m "Update portfolio content and presentation" -- "${files[@]}"
fi
git push origin main
