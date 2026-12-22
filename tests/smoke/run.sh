#!/usr/bin/env bash
# Render the widget in plasmoidviewer against the mock CodexBar CLI, save a
# screenshot per scenario and fail on QML runtime errors. Run it inside a
# D-Bus session with Xvfb, plasmoidviewer and ImageMagick installed, as
# .github/workflows/plasma-smoke.yml does:
#   dbus-run-session -- bash tests/smoke/run.sh [output-dir]
set -euo pipefail

repo="$(cd "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)"
out="${1:-$repo/dist/smoke}"
mkdir -p "$out"

work="$(mktemp -d)"
export HOME="$work/home"
export XDG_CONFIG_HOME="$HOME/.config" XDG_DATA_HOME="$HOME/.local/share"
export XDG_CACHE_HOME="$HOME/.cache" XDG_RUNTIME_DIR="$work/run"
mkdir -p "$HOME/.local/bin" "$XDG_CONFIG_HOME" "$XDG_RUNTIME_DIR"
chmod 700 "$XDG_RUNTIME_DIR"
# The widget puts ~/.local/bin first on the CLI's PATH.
ln -s "$repo/tests/smoke/codexbar" "$HOME/.local/bin/codexbar"
export CODEXBAR_FIXTURES="$repo/tests/smoke/fixtures" CODEXBAR_MOCK_STATE="$work/mock-config"

export DISPLAY=:99 QT_QPA_PLATFORM=xcb
Xvfb "$DISPLAY" -screen 0 1280x900x24 -nolisten tcp &
xvfb_pid=$!
trap 'kill "$xvfb_pid" 2>/dev/null || true' EXIT
sleep 2

source "$repo/tests/smoke/helpers.sh"

failed=0

# expect_extent NAME height|width MIN MAX CROP checks how tall (horizontal
# panel) or wide (vertical panel) the widget draws in a panel scenario: the
# non-black pixels inside CROP, which leaves out plasmoidviewer's toolbar.
# #47 grew the panel icons from 32 to about 100 px and the job stayed green.
expect_extent() {
    local name="$1" axis="$2" min="$3" max="$4" crop="$5" geometry size
    geometry="$(magick "$out/$name.png" -crop "$crop" +repage -fuzz 3% -trim -format '%wx%h' info: 2>/dev/null || true)"
    if [[ "$axis" == height ]]; then size="${geometry#*x}"; else size="${geometry%x*}"; fi
    if [[ ! "$size" =~ ^[0-9]+$ ]] || (( size < min || size > max )); then
        echo "$name: the widget draws ${geometry:-nothing}, expected a $axis of $min to $max px" >&2
        failed=1
    fi
}

# expect_sources "ID SOURCE"... checks the sources the mock config.json stores.
expect_sources() {
    local want have
    want="$(printf '%s\n' "$@" | sort | tr '\n' ';')"
    have="$({ cat "$CODEXBAR_MOCK_STATE.sources" 2>/dev/null || echo "claude oauth"; } | sort | tr '\n' ';')"
    if [[ "$want" != "$have" ]]; then
        echo "config.json stores the sources [$have], expected [$want]" >&2
        failed=1
    fi
}

# shoot NAME WIDTHxHEIGHT saves the screen and the widget's corner of it.
shoot() {
    xwininfo -root -tree >"$out/$1.windows.txt" 2>&1 || true
    import -window root "$out/$1.screen.png"
    magick "$out/$1.screen.png" -crop "${2}+0+0" +repage "$out/$1.png"
}

# installed NAME KEY=VALUE... installs the scenario package into
# $XDG_DATA_HOME, where plasmoidviewer -a finds it by plugin id, and prints
# that id; uninstall removes it again.
installed() {
    local pkg id
    pkg="$(package "$@")"
    id="$(python3 -c 'import json, sys; print(json.load(open(sys.argv[1]))["KPlugin"]["Id"])' "$pkg/metadata.json")"
    mkdir -p "$XDG_DATA_HOME/plasma/plasmoids"
    rm -rf "${XDG_DATA_HOME:?}/plasma/plasmoids/$id"
    cp -R "$pkg" "$XDG_DATA_HOME/plasma/plasmoids/$id"
    echo "$id"
}
uninstall() {
    rm -rf "${XDG_DATA_HOME:?}/plasma/plasmoids"
}

# expect_translated NAME ENGLISH CROP fails when NAME draws CROP like the
# English render ENGLISH, as a popup whose catalog did not load does.
expect_translated() {
    local name="$1" english="$2" crop="$3" pixels
    magick "$out/$name.png" -crop "$crop" +repage "$work/$name.crop.png"
    magick "$out/$english.png" -crop "$crop" +repage "$work/$english.crop.png"
    pixels="$(magick compare -metric AE -fuzz 10% "$work/$name.crop.png" "$work/$english.crop.png" null: 2>&1 || true)"
    pixels="${pixels%% *}"
    pixels="${pixels%%.*}"
    if [[ ! "$pixels" =~ ^[0-9]+$ ]] || (( pixels < 200 )); then
        echo "$name: $crop looks like $english (${pixels:-no} differing pixels), expected a translation" >&2
        failed=1
    fi
}

# render NAME PACKAGE WIDTHxHEIGHT [plasmoidviewer options...]; every run
# starts from a fresh config.json where only Codex is enabled, or from the
# mock's state in $config_state (space-separated) when that is set.
render() {
    local name="$1" pkg="$2" size="$3"
    shift 3
    rm -f "$CODEXBAR_MOCK_STATE" "$CODEXBAR_MOCK_STATE.calls"
    if [[ -n "${config_state:-}" ]]; then
        tr ' ' '\n' <<<"$config_state" >"$CODEXBAR_MOCK_STATE"
    fi
    plasmoidviewer -a "$pkg" -s "$size" "$@" >"$out/$name.log" 2>&1 &
    local pid=$!
    sleep "${SMOKE_WAIT:-15}"
    shoot "$name" "$size"
    kill "$pid" 2>/dev/null || true
    wait "$pid" 2>/dev/null || true
}

three="enabledProviders=codex,claude,antigravity"
panel=(-c org.kde.panel -f horizontal -l topedge)
render panel-meters "$(package meters "$three" showPercentInPanel=true panelPercentSource=lowest)" \
    640x140 "${panel[@]}"
expect_extent panel-meters height 16 40 640x88+0+0
# Nothing is probed before the CLI check, whose answer would be dropped.
cp "$CODEXBAR_MOCK_STATE.calls" "$out/panel-meters.calls.txt"
if [[ "$(head -n 1 "$CODEXBAR_MOCK_STATE.calls" | cut -d ' ' -f 2-)" != "--version" ]]; then
    echo "The widget called the CLI before checking it: $(head -n 1 "$CODEXBAR_MOCK_STATE.calls")" >&2
    failed=1
fi
# The widget's own list moved to config.json on first start (#25).
expect_config codex claude antigravity
render panel-logos "$(package logos "$three" panelDisplayMode=logos showPercentInPanel=true)" \
    640x140 "${panel[@]}"
expect_extent panel-logos height 16 40 640x88+0+0
render panel-override "$(package override "$three" showPercentInPanel=true \
    'providerOverrides={"claude":{"panelDisplayMode":"logos"}}')" 640x140 "${panel[@]}"
expect_extent panel-override height 16 40 640x88+0+0
# A pinned window (#92): Antigravity shows Gemini's weekly quota (35%) instead
# of its session, Claude "–" for a window it does not report.
render panel-pinned "$(package pinned "$three" showPercentInPanel=true \
    'providerOverrides={"antigravity":{"panelPercentSource":"antigravity-quota-summary-gemini-weekly"},"claude":{"panelPercentSource":"gone"}}')" \
    640x140 "${panel[@]}"
expect_extent panel-pinned height 16 40 640x88+0+0
render panel-countdown "$(package countdown "$three" panelDisplayMode=logos showPercentInPanel=true \
    showResetCountdown=true)" 640x140 "${panel[@]}"
expect_extent panel-countdown height 16 40 640x88+0+0
render panel-vertical "$(package vertical "$three" showPercentInPanel=true showResetCountdown=true \
    separateIcons=true)" 160x520 -c org.kde.panel -f vertical -l leftedge
expect_extent panel-vertical width 40 120 160x460+0+0
# Balances in the panel label (#73): Replicate reports no quota window, so it
# shows its balance instead of "–", and so does Morse, whose key without a
# spend limit has its balance only in a detail row. Claude's override asks
# for its extra usage balance instead of the percentage. Codex keeps its
# percentage.
balances=(enabledProviders=codex,claude,replicate,morse showPercentInPanel=true
    'providerOverrides={"claude":{"panelValue":"balance"}}')
config_state="codex claude replicate morse" render panel-balance "$(package balance-panel "${balances[@]}" \
    panelDisplayMode=logos)" 640x140 "${panel[@]}"
expect_extent panel-balance height 16 40 640x88+0+0
config_state="codex claude replicate morse" render panel-balance-vertical "$(package balance-vertical \
    "${balances[@]}" separateIcons=true)" 160x520 -c org.kde.panel -f vertical -l leftedge
expect_extent panel-balance-vertical width 40 160 160x460+0+0
# A provider whose refresh fails gets a warning emblem on its panel icon
# (#74). Antigravity's CLI process crashes here, so its logo warns.
CODEXBAR_MOCK_CRASH=antigravity render panel-stale "$(package stale "$three" panelDisplayMode=logos \
    showPercentInPanel=true)" 640x140 "${panel[@]}"
expect_extent panel-stale height 16 40 640x88+0+0
# The merged meter warns too, as Antigravity could be lower than the value
# it shows.
CODEXBAR_MOCK_CRASH=antigravity render panel-stale-merged "$(package stale-merged "$three" \
    showPercentInPanel=true)" 640x140 "${panel[@]}"
expect_extent panel-stale-merged height 16 40 640x88+0+0
render popup "$(package popup "$three")" 560x860 -f planar
render popup-used "$(package popup-used "$three" usageBarsShowUsed=true)" 560x860 -f planar
# The Russian catalog (#91) renders from an installed package, as in Plasma:
# plasmoidviewer -a DIR registers contents/locale under the path instead of
# the plugin id, and gettext ignores LANGUAGE in the C.UTF-8 locale.
if ! grep -qiE '^en_US\.utf-?8$' < <(locale -a); then
    echo "popup-ru needs the en_US.UTF-8 locale (localedef -i en_US -f UTF-8 en_US.UTF-8)" >&2
    exit 1
fi
LANG=en_US.UTF-8 LANGUAGE=ru render popup-ru "$(installed popup-ru "$three")" 560x860 -f planar
uninstall
expect_translated popup-ru popup 340x160+16+358
# A provider only config.json knows, such as a user plugin, still shows up.
render popup-plugin "$(package plugin enabledProviders=codex,myplugin)" 560x860 -f planar
expect_config codex myplugin
# A config.json changed by the user wins over the widget's own list, which
# is not written to it.
config_state="claude myplugin" render popup-curated "$(package curated "$three")" 560x860 -f planar
expect_config claude myplugin
# A provider whose CLI process crashes says so on its card. The CLI stays
# usable, so no setup card takes the card's place.
config_state="antigravity" CODEXBAR_MOCK_CRASH=antigravity render popup-crash \
    "$(package crash enabledProviders=antigravity)" 560x860 -f planar
expect_config antigravity
# A prepaid balance in usage.providerCost shows on the provider's card (#58).
config_state="claude" render popup-balance "$(package balance enabledProviders=claude)" 560x860 -f planar
# A detail-backed window takes the CLI's name for it (TrustedRouter's "Limit")
# and shows its detail ("$1.80 / $10.00") instead of "Resets …".
config_state="trustedrouter" render popup-detail "$(package detail enabledProviders=trustedrouter)" \
    560x860 -f planar
# The Claude account view against a read-only adapter: aliases label the two
# accounts of one email, the rate-limited one shows its last-known usage, a
# long organization name elides beside its email, and no card offers a switch.
config_state="claude" render popup-claude-accounts "$(package claude-accounts enabledProviders=claude \
    enableClaudeAccounts=true "claudeAdapterPath=$repo/tests/smoke/claude-adapter")" 560x860 -f planar
# A config.json the CLI cannot write: the migration fails, the widget keeps
# its own list, and the popup shows the CLI's error.
CODEXBAR_MOCK_READONLY=1 render popup-readonly "$(package readonly "$three")" 560x860 -f planar
expect_config codex
# CLIs before 0.66 keep the widget's own list and leave config.json alone.
export CODEXBAR_MOCK_VERSION=0.65.0
render panel-legacy "$(package legacy "$three" panelDisplayMode=logos showPercentInPanel=true)" \
    640x140 "${panel[@]}"
expect_extent panel-legacy height 16 40 640x88+0+0
unset CODEXBAR_MOCK_VERSION
expect_config codex

# A config.json the CLI cannot decode keeps the widget's own list and the
# migration pending, and the card shows the CLI's error. Once config.json can
# be read again, the next refresh (every minute here) adds the widget's
# providers.
echo broken >"$CODEXBAR_MOCK_STATE"
plasmoidviewer -a "$(package broken enabledProviders=claude refreshIntervalMinutes=1)" \
    -s 560x860 -f planar >"$out/popup-broken.log" 2>&1 &
broken_pid=$!
sleep "${SMOKE_WAIT:-15}"
shoot popup-broken 560x860
rm -f "$CODEXBAR_MOCK_STATE"
for _ in $(seq 90); do
    [[ -f "$CODEXBAR_MOCK_STATE" ]] && break
    sleep 1
done
sleep 3
expect_config codex claude
kill "$broken_pid" 2>/dev/null || true
wait "$broken_pid" 2>/dev/null || true

# Middle and double click on the merged meter run the configured command.
marker="$work/clicked"
plasmoidviewer -a "$(package clicks "$three" middleClickAction=command doubleClickAction=command \
    "launchCommand=touch $marker")" -s 640x140 "${panel[@]}" >"$out/clicks.log" 2>&1 &
clicks_pid=$!
sleep "${SMOKE_WAIT:-15}"
xdotool mousemove 27 70 click 2
sleep 3
[[ -f "$marker" ]] || { echo "Middle click did not run the command" >&2; failed=1; }
rm -f "$marker"
xdotool mousemove 27 70 click --repeat 2 --delay 60 1
sleep 3
[[ -f "$marker" ]] || { echo "Double click did not run the command" >&2; failed=1; }
kill "$clicks_pid" 2>/dev/null || true
wait "$clicks_pid" 2>/dev/null || true

# "About CodexBar" at the bottom of the popup opens the About page, which
# shows the version from metadata.json. The popup opens on the Codex card, so
# this click and the "Settings…" clicks below move with that card's height
# (two rate windows, each with a pace line, in the fixture).
rm -f "$CODEXBAR_MOCK_STATE"
plasmoidviewer -a "$(package about "$three")" -s 560x860 -f planar >"$out/popup-about.log" 2>&1 &
about_pid=$!
sleep "${SMOKE_WAIT:-15}"
# The pointer rests outside the popup, so hover cannot change the frames.
xdotool mousemove 559 859
sleep 1
import -window root "$out/popup-about.before.png"
xdotool mousemove 72 506 click 1 mousemove 559 859
sleep 3
shoot popup-about 560x860
if magick compare -metric AE "$out/popup-about.before.png" "$out/popup-about.screen.png" null: 2>/dev/null; then
    echo "About CodexBar did not open the About page" >&2
    failed=1
fi
# A click that lands on "Settings…" instead also changes the screen.
if xdotool search --name 'CodexBar Settings' >/dev/null 2>&1; then
    echo "The About click opened the settings window" >&2
    failed=1
fi
kill "$about_pid" 2>/dev/null || true
wait "$about_pid" 2>/dev/null || true

# The settings window: the General and Providers pages, and the override
# dialog of Claude, whose seeded override gives it a ticked row.
rm -f "$CODEXBAR_MOCK_STATE"
plasmoidviewer -a "$(package settings "$three" notifyQuota=true notifyStatus=true \
    'providerOverrides={"claude":{"panelDisplayMode":"logos"}}')" -s 560x860 -f planar \
    >"$out/settings.log" 2>&1 &
settings_pid=$!
sleep "${SMOKE_WAIT:-15}"
# "Settings…" at the bottom of the popup opens the configuration window.
xdotool mousemove 60 474 click 1
sleep 5
settings_window="$(xdotool search --name 'CodexBar Settings' | head -n 1)"
if [[ -z "$settings_window" ]]; then
    echo "The settings window did not open" >&2
    failed=1
else
    xdotool windowsize "$settings_window" 1000 890
    sleep 2
    import -window "$settings_window" "$out/settings-general.png"
    # The sidebar's second category is the Providers page.
    xdotool mousemove 63 100 click 1
    sleep 3
    import -window "$settings_window" "$out/settings-providers.png"
    # Claude's gear button (second row) opens its override dialog. The
    # seeded override adds the "Reset All…" info bar above the list, and
    # the reset button sits right of the gear.
    xdotool mousemove 943 250 click 1
    sleep 3
    import -window "$settings_window" "$out/settings-overrides.png"
    if cmp -s "$out/settings-providers.png" "$out/settings-overrides.png"; then
        echo "Claude's gear button did not open the override dialog" >&2
        failed=1
    fi
fi
xwininfo -root -tree >"$out/settings.windows.txt" 2>&1 || true
kill "$settings_pid" 2>/dev/null || true
wait "$settings_pid" 2>/dev/null || true

# The Providers page follows config.json while it is open: the CLI enables
# Groq, the widget reads that (every minute here), and OK, which writes every
# key of the page, keeps Groq enabled.
rm -f "$CODEXBAR_MOCK_STATE"
plasmoidviewer -a "$(package external "$three" refreshIntervalMinutes=1)" -s 560x860 -f planar \
    >"$out/settings-external.log" 2>&1 &
external_pid=$!
sleep "${SMOKE_WAIT:-15}"
xdotool mousemove 60 474 click 1
sleep 5
external_window="$(xdotool search --name 'CodexBar Settings' | head -n 1)"
if [[ -z "$external_window" ]]; then
    echo "The settings window did not open" >&2
    failed=1
else
    xdotool windowsize "$external_window" 1000 890
    sleep 2
    xdotool mousemove 63 100 click 1
    sleep 3
    echo groq >>"$CODEXBAR_MOCK_STATE"
    sleep 70
    import -window "$external_window" "$out/settings-external.png"
    # OK at the bottom right closes the window and saves the page.
    xdotool mousemove 784 869 click 1
    sleep 5
    expect_config codex claude antigravity groq
fi
kill "$external_pid" 2>/dev/null || true
wait "$external_pid" 2>/dev/null || true

# From CLI 0.73.0 on config.json holds the data sources: the widget's own
# --source choices move there once, for providers without a stored source
# (Codex) while a stored one wins (Claude's OAuth), and probes pass no
# --source. The Providers page shows the stored sources among the ones each
# provider supports (listed since 0.83.0), and OK, which writes every key of
# the page, leaves config.json as it is.
rm -f "$CODEXBAR_MOCK_STATE" "$CODEXBAR_MOCK_STATE.sources" "$CODEXBAR_MOCK_STATE.calls"
CODEXBAR_MOCK_VERSION=0.87.0 plasmoidviewer \
    -a "$(package sources "$three" providerSources=claude=cli,codex=api)" -s 560x860 -f planar \
    >"$out/settings-sources.log" 2>&1 &
sources_pid=$!
sleep "${SMOKE_WAIT:-15}"
expect_sources "claude oauth" "codex api"
cp "$CODEXBAR_MOCK_STATE.calls" "$out/settings-sources.calls.txt"
if grep -q -E ' usage .*--source' "$CODEXBAR_MOCK_STATE.calls"; then
    echo "Probes still pass --source with the sources in config.json" >&2
    failed=1
fi
xdotool mousemove 60 474 click 1
sleep 5
sources_window="$(xdotool search --name 'CodexBar Settings' | head -n 1)"
if [[ -z "$sources_window" ]]; then
    echo "The settings window did not open" >&2
    failed=1
else
    xdotool windowsize "$sources_window" 1000 890
    sleep 2
    xdotool mousemove 63 100 click 1
    sleep 3
    import -window "$sources_window" "$out/settings-sources.png"
    xdotool mousemove 784 869 click 1
    sleep 5
    expect_config codex claude antigravity
    expect_sources "claude oauth" "codex api"
fi
kill "$sources_pid" 2>/dev/null || true
wait "$sources_pid" 2>/dev/null || true
rm -f "$CODEXBAR_MOCK_STATE.sources" "$CODEXBAR_MOCK_STATE.calls"

# QML runtime errors from the widget's own files fail the test, and so does
# an applet or containment that could not be loaded at all.
errors="$(grep -h -E 'contents/ui/.*(Error|Unable to assign|is not a function|Cannot read property|is not defined)|does not exist|Containment doesn.t exist' "$out"/*.log || true)"
if [[ -n "$errors" ]]; then
    echo "QML runtime errors:" >&2
    echo "$errors" >&2
    exit 1
fi
[[ "$failed" == 0 ]] || exit 1
echo "Rendered: $(cd "$out" && ls ./*.png | tr '\n' ' ')"
