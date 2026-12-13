#!/bin/zsh
cd "${0:A:h}"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
(sleep 1 && open 'http://127.0.0.1:4173/') &
exec node dev.mjs
