#!/bin/sh
# Publishes dist/ as a new commit on main, which GitHub Pages serves. Never force-pushes.
set -eu
cd "$(dirname "$0")"
npm test
npm run build
git fetch -q origin main
source=$(git rev-parse --short HEAD)
export GIT_DIR="$PWD/.git" GIT_WORK_TREE="$PWD/dist" GIT_INDEX_FILE="$PWD/.git/deploy-index"
rm -f "$GIT_INDEX_FILE"
cd dist
git add -Af .
commit=$(git commit-tree "$(git write-tree)" -p origin/main -m "Publish site from $source")
rm -f "$GIT_INDEX_FILE"
echo "Built release $commit"
[ "${1:-}" = --dry-run ] || git push origin "$commit:refs/heads/main"
