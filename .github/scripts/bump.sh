#!/usr/bin/env bash
# Raises the patch version in index.html (<span id="ver">vX.Y.Z</span>) and adds a CHANGELOG.md
# entry listing the commits since the last version tag. Prints the new version (X.Y.Z).
set -euo pipefail

cur=$(grep -oE 'id="ver">v[0-9]+\.[0-9]+\.[0-9]+' index.html | grep -oE '[0-9]+\.[0-9]+\.[0-9]+' || true)
if [ -z "$cur" ]; then echo "Version not found in index.html" >&2; exit 1; fi
IFS=. read -r major minor patch <<< "$cur"
new="$major.$minor.$((patch + 1))"
perl -pi -e "s/id=\"ver\">v\Q$cur\E</id=\"ver\">v$new</" index.html
# The ?v= query on app.js and style.css makes browsers fetch the new files instead of cached ones.
perl -pi -e "s/(app\.js|style\.css)\?v=[0-9.]+/\$1?v=$new/g" index.html

prev=$(git describe --tags --abbrev=0 --match 'v[0-9]*' 2>/dev/null || true)
range=${prev:+$prev..}HEAD
notes=$(git log --no-merges --format='- %s' "$range" | grep -v 'Bump version' || true)
[ -n "$notes" ] || notes="- Maintenance."

entry=$(printf '## v%s – %s\n\n%s\n' "$new" "$(date -u +%F)" "$notes")
if [ -f CHANGELOG.md ] && grep -q '^## v' CHANGELOG.md; then
  ENTRY="$entry" perl -0pi -e 's/^## v/$ENV{ENTRY}\n\n## v/m' CHANGELOG.md
else
  printf '# Changelog\n\n%s\n' "$entry" >> CHANGELOG.md
fi

echo "$new"
