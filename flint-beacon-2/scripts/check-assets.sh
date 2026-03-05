#!/bin/bash
# Checks that all local images referenced in src/ exist in public/ AND are tracked by git.
# Run before pushing to catch missing assets.

set -euo pipefail
cd "$(dirname "$0")/.."

errors=0

# Extract all /images/* paths from source files
# Match /images/filename.ext patterns (must have a filename with extension)
paths=$(grep -roh '/images/[a-zA-Z0-9._-]\+\.[a-zA-Z0-9]\+' src/ 2>/dev/null | sort -u)

for img in $paths; do
  file="public${img}"
  if [ ! -f "$file" ]; then
    echo "MISSING FILE: $file (referenced in src/)"
    errors=$((errors + 1))
    continue
  fi
  if ! git ls-files --error-unmatch "$file" >/dev/null 2>&1; then
    echo "UNTRACKED: $file exists locally but is not committed"
    errors=$((errors + 1))
  fi
done

if [ $errors -gt 0 ]; then
  echo ""
  echo "$errors asset issue(s) found. Fix before pushing."
  exit 1
else
  echo "All referenced assets exist and are tracked."
fi
