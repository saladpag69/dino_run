#!/usr/bin/env bash
# Test, then put web/baby/index.html live on gh-pages. Touches only baby/index.html.
#   bash web/baby/deploy.sh             test + deploy
#   bash web/baby/deploy.sh --rollback  bring back the previous live version
set -euo pipefail
ROOT="$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"; cd "$ROOT"
git fetch -q origin gh-pages
TMP="$(mktemp -d)"; trap 'git worktree remove --force "$TMP/site" 2>/dev/null || true; rm -rf "$TMP"' EXIT
git worktree add -q --detach "$TMP/site" FETCH_HEAD
if [ "${1:-}" = "--rollback" ]; then
  PREV="$(git -C "$TMP/site" log -2 --format=%H -- baby/index.html | tail -1)"
  git -C "$TMP/site" checkout -q "$PREV" -- baby/index.html; MSG="Little Learners: roll back to ${PREV:0:7}"
else
  if [ -n "$(git status --porcelain -- web/baby/index.html)" ]; then echo "Commit web/baby/index.html first"; exit 1; fi
  node web/baby/test.js
  cp web/baby/index.html "$TMP/site/baby/index.html"; MSG="Little Learners: $(git log -1 --format=%s -- web/baby/index.html)"
fi
git -C "$TMP/site" add baby/index.html
if git -C "$TMP/site" diff --cached --quiet; then echo "Already live, nothing to deploy"; exit 0; fi
git -C "$TMP/site" commit -q -m "$MSG"
git -C "$TMP/site" push -q origin HEAD:gh-pages
git fetch -q origin gh-pages
git show FETCH_HEAD:baby/index.html | cmp - "$TMP/site/baby/index.html" && echo "DEPLOYED $(git rev-parse --short FETCH_HEAD)"
