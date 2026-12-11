#!/usr/bin/env bash
# Shared by the smoke and documentation renderers. Callers set repo, work,
# CODEXBAR_MOCK_STATE and failed, and run with set -euo pipefail.
set -euo pipefail

# package NAME KEY=VALUE... copies the checkout with scenario defaults.
package() {
    local dir="$work/pkg-$1"
    shift
    mkdir -p "$dir"
    cp -r "$repo/metadata.json" "$repo/contents" "$dir/"
    if compgen -G "$repo/po/*.po" >/dev/null; then
        command -v msgfmt >/dev/null 2>&1 \
            || { echo "msgfmt is required for translated smoke packages" >&2; return 1; }
        local plugin_id translation_domain po_file language mo_dir
        plugin_id="$(python3 - "$repo/metadata.json" <<'PY'
import json
import sys

with open(sys.argv[1], encoding="utf-8") as handle:
    print(json.load(handle)["KPlugin"]["Id"])
PY
)"
        translation_domain="plasma_applet_$plugin_id"
        for po_file in "$repo"/po/*.po; do
            language="${po_file##*/}"
            language="${language%.po}"
            mo_dir="$dir/contents/locale/$language/LC_MESSAGES"
            mkdir -p "$mo_dir"
            msgfmt --check --check-format \
                -o "$mo_dir/$translation_domain.mo" "$po_file"
        done
    fi
    local xml="$dir/contents/config/main.xml" pair key value
    for pair in "$@"; do
        key="${pair%%=*}"
        value="${pair#*=}"
        awk -v key="$key" -v value="$value" '
            index($0, "<entry name=\"" key "\"") { hit = 1 }
            hit && /<default>/ { sub(/<default>.*<\/default>/, "<default>" value "</default>"); hit = 0 }
            { print }
        ' "$xml" >"$xml.new"
        mv "$xml.new" "$xml"
        grep -q -F "<default>$value</default>" "$xml" || { echo "unknown setting: $key" >&2; return 1; }
    done
    echo "$dir"
}

# expect_config ID... checks the mock config.json's enabled providers.
expect_config() {
    local want have
    want="$(printf '%s\n' "$@" | sort | tr '\n' ' ')"
    have="$({ cat "$CODEXBAR_MOCK_STATE" 2>/dev/null || echo codex; } | sort | tr '\n' ' ')"
    if [[ "$want" != "$have" ]]; then
        echo "config.json enables [$have], expected [$want]" >&2
        failed=1
    fi
}
