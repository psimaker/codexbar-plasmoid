#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(git -C "$script_dir" rev-parse --show-toplevel 2>/dev/null)" \
    || { printf 'i18n-extract: the script must be run from a Git worktree\n' >&2; exit 1; }
cd "$repo_root"
# The *.qml globs below sort by locale; keep the catalog's order everywhere.
export LC_ALL=C.UTF-8

for tool in python3 xgettext; do
    command -v "$tool" >/dev/null 2>&1 \
        || { printf 'i18n-extract: required tool is not available: %s\n' "$tool" >&2; exit 1; }
done

readarray -t metadata_values < <(
    python3 - metadata.json <<'PY'
import json
import sys

with open(sys.argv[1], encoding="utf-8") as handle:
    metadata = json.load(handle)
plugin = metadata["KPlugin"]
print(plugin["Id"])
print(plugin["Version"])
PY
)
plugin_id="${metadata_values[0]}"
version="${metadata_values[1]}"

xgettext \
    --language=JavaScript \
    --from-code=UTF-8 \
    --add-comments=TRANSLATORS \
    --keyword=i18n:1 \
    --keyword=i18np:1,2 \
    --keyword=i18nc:1c,2 \
    --keyword=i18ncp:1c,2,3 \
    --keyword=xi18n:1 \
    --keyword=xi18np:1,2 \
    --keyword=xi18nc:1c,2 \
    --keyword=xi18ncp:1c,2,3 \
    --package-name="plasma_applet_${plugin_id}" \
    --package-version="$version" \
    --no-wrap \
    -o po/codexbar.pot \
    contents/ui/*.qml contents/config/*.qml

printf 'Updated po/codexbar.pot\n'
