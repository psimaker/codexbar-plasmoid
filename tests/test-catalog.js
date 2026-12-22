#!/usr/bin/env node

const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const vm = require("node:vm")
const qmlText = require("./qml-text.js")

const source = fs.readFileSync(
    path.join(__dirname, "..", "contents", "ui", "code", "catalog.js"),
    "utf8"
).replace(/^\.pragma library$/m, "")
const catalog = {}
vm.createContext(catalog)
vm.runInContext(source, catalog, { filename: "catalog.js" })

const text = qmlText([
    "durationState", "durationText", "updatedStateText", "resetStateText", "staleReasonText",
    "paceLeftText", "paceRightText", "paceText", "windowLabelText", "notificationText",
], { Catalog: catalog })
const paceText = text.paceText
const titleText = text.windowLabelText

function resetText(win, nowMs, detailBacked) {
    return text.resetStateText(catalog.resetState(win, nowMs, detailBacked))
}

function staleReasonText(data, maxAgeMs, nowMs) {
    return text.staleReasonText(catalog.staleReasonState(data, maxAgeMs, nowMs))
}

function countdownText(pick, nowMs) {
    const state = catalog.panelCountdownState(pick, nowMs)
    return state.kind === "none" ? "" : text.durationText(state.seconds)
}

function notificationWindows(usage, providerId, labels) {
    return catalog.notificationWindows(usage, providerId, labels).map((row) =>
        Object.assign({}, row, { label: titleText(row.label) }))
}

// Before CodexBar 0.85.0 an unknown --provider made the CLI report the
// providers enabled in its own config; only the requested provider's entries
// may be shown.
const fallbackReport = [
    { provider: "codex", source: "auto", usage: { primary: { usedPercent: 12 } } },
    { provider: "claude", source: "auto", usage: { primary: { usedPercent: 34 } } },
]
const providersOf = (entries) => Array.from(entries, (entry) => entry.provider)
assert.equal(catalog.entriesForProvider(fallbackReport, "hyper").length, 0)
assert.deepEqual(providersOf(catalog.entriesForProvider(fallbackReport, "claude")), ["claude"])
// the report uses CodexBar's internal id for a few --provider names
assert.equal(catalog.reportedProviderId("groqcloud"), "groq")
assert.equal(catalog.reportedProviderId("codex"), "codex")
assert.deepEqual(providersOf(catalog.entriesForProvider(
    [{ provider: "abacus", usage: {} }], "abacusai")), ["abacus"])
for (const id of Object.keys(catalog.REPORTED_PROVIDER_IDS)) {
    assert.ok(catalog.PROVIDERS[id] !== undefined, id)
    assert.equal(catalog.cliProviderId(catalog.reportedProviderId(id)), id)
}
assert.equal(catalog.cliProviderId("myplugin"), "myplugin")
// providers the catalog does not know take the name config.json gives them
assert.equal(catalog.meta("myplugin").name, "myplugin")
catalog.registerName("myplugin", "My Plugin")
catalog.registerName("codex", "Not Codex")
assert.equal(catalog.meta("myplugin").name, "My Plugin")
assert.equal(catalog.meta("codex").name, "Codex")
// CodexBar 0.87 renamed Cursor to Grok Build; its --provider name stays cursor
assert.equal(catalog.meta("cursor").name, "Grok Build")
// entries without a provider field (older CLI output) are kept; junk is not
assert.equal(catalog.entriesForProvider([{ usage: {} }], "codex").length, 1)
assert.equal(catalog.entriesForProvider([null, 3, "x"], "codex").length, 0)
assert.equal(catalog.entriesForProvider({ provider: "codex" }, "codex").length, 0)
assert.equal(catalog.entriesForProvider(null, "codex").length, 0)

// The CLI's own error messages, as CodexBar 0.70 prints them with exit 1.
const decodeError = "Failed to decode CodexBar config: The operation could not be completed. The data isn’t in the correct format."
const cliEnvelope = [{ source: "cli", provider: "cli", error: { message: decodeError, code: 1, kind: "config" } }]
assert.equal(catalog.errorForProvider(cliEnvelope, "claude"), decodeError)
assert.equal(catalog.entriesForProvider(cliEnvelope, "claude").length, 0)
const geminiError = [{ source: "auto", provider: "gemini",
    error: { code: 1, message: "Not logged in to Gemini. Run 'gemini' in Terminal to authenticate.", kind: "provider" } }]
assert.equal(catalog.errorForProvider(geminiError, "gemini"),
    "Not logged in to Gemini. Run 'gemini' in Terminal to authenticate.")
// another provider's error is not this one's; internal ids still match
assert.equal(catalog.errorForProvider(geminiError, "claude"), "")
assert.equal(catalog.errorForProvider([{ provider: "groq", error: { message: "No API key." } }], "groqcloud"),
    "No API key.")
// usage data, empty or malformed messages and other output are no error
assert.equal(catalog.errorForProvider(fallbackReport, "claude"), "")
assert.equal(catalog.errorForProvider([{ provider: "claude", error: { message: "  " } }], "claude"), "")
assert.equal(catalog.errorForProvider([{ provider: "claude", error: { code: 1 } }], "claude"), "")
assert.equal(catalog.errorForProvider([{ provider: "cli", error: "broken" }], "claude"), "")
assert.equal(catalog.errorForProvider(null, "claude"), "")
assert.equal(catalog.errorForProvider({ provider: "cli", error: { message: "x" } }, "claude"), "")

// CodexBar 0.85.0 rejects an unknown --provider with an argument error.
const rejected = [{ provider: "cli", source: "cli", error: { code: 1, message: "Error: unknown provider 'hyper'", kind: "args" } }]
assert.equal(catalog.rejectsProvider(rejected), true)
assert.equal(catalog.entriesForProvider(rejected, "hyper").length, 0)
// other argument errors, config and provider errors, usage and junk are not
assert.equal(catalog.rejectsProvider([{ provider: "cli", source: "cli",
    error: { code: 1, message: "Error: --source must be auto|web|cli|oauth|api.", kind: "args" } }]), false)
assert.equal(catalog.rejectsProvider(cliEnvelope), false)
assert.equal(catalog.rejectsProvider(geminiError), false)
assert.equal(catalog.rejectsProvider([{ provider: "hyper", error: { kind: "args", message: "unknown provider" } }]), false)
assert.equal(catalog.rejectsProvider(fallbackReport), false)
assert.equal(catalog.rejectsProvider([{ provider: "cli", error: { kind: "args" } }]), false)
assert.equal(catalog.rejectsProvider([null]), false)
assert.equal(catalog.rejectsProvider(null), false)

// fully colored logos keep a transparent chip; near-white brands get a dark one
assert.equal(catalog.logoBackgroundColor("codebuff"), "transparent")
assert.equal(catalog.logoBackgroundColor("vercel"), "#000000")
assert.equal(catalog.logoBackgroundColor("codex"), "#49A3B0")

const now = Date.parse("2026-08-30T12:00:00Z")
const weeklyExtra = {
    usedPercent: 10,
    windowMinutes: 10080,
    resetsAt: "2026-09-05T00:00:00Z",
}
const sessionExtra = {
    usedPercent: 10,
    windowMinutes: 300,
    resetsAt: "2026-08-30T14:00:00Z",
}

const weeklyMinutes = catalog.effectiveWindowMinutes(
    weeklyExtra, "codex", "extra"
)
assert.equal(weeklyMinutes, 10080)
assert.equal(
    paceText(catalog.paceState(null, weeklyExtra, weeklyMinutes, now, "codex")),
    "Pace: 11% in reserve · Lasts until reset"
)

// Pace covers every window of known duration (#76), session included.
const sessionMinutes = catalog.effectiveWindowMinutes(
    sessionExtra, "codex", "extra"
)
assert.equal(sessionMinutes, 300)
assert.equal(
    paceText(catalog.paceState(null, sessionExtra, sessionMinutes, now, "codex")),
    "Pace: 50% in reserve · Lasts until reset"
)
const monthlyWindow = { usedPercent: 80, windowMinutes: 43200, resetsAt: "2026-09-09T12:00:00Z" }
assert.equal(paceText(catalog.paceState(null, monthlyWindow, 43200, now, "opencodego")),
    "Pace: 13% in deficit · Runs out in 5d")
const dailyWindow = { usedPercent: 40, windowMinutes: 1440, resetsAt: "2026-08-31T00:00:00Z" }
assert.equal(paceText(catalog.paceState(null, dailyWindow, 1440, now, "myplugin")),
    "Pace: 10% in reserve · Lasts until reset")
// the existing guards hold for every duration: no duration, no reading, a
// reset in the past or further away than the window, or under 3 % elapsed
const noDuration = { usedPercent: 10, resetsAt: "2026-08-30T14:00:00Z" }
assert.equal(catalog.effectiveWindowMinutes(noDuration, "zai", "tertiary"), 0)
assert.equal(paceText(catalog.paceState(null, noDuration, 0, now, "zai")), "")
assert.equal(paceText(catalog.paceState(null, Object.assign({}, sessionExtra, { usageKnown: false }), 300, now, "codex")), "")
assert.equal(paceText(catalog.paceState(null, Object.assign({}, sessionExtra, { resetsAt: "2026-08-30T11:00:00Z" }), 300, now, "codex")), "")
assert.equal(paceText(catalog.paceState(null, Object.assign({}, sessionExtra, { resetsAt: "2026-08-30T18:00:00Z" }), 300, now, "codex")), "")
assert.equal(paceText(catalog.paceState(null, Object.assign({}, sessionExtra, { resetsAt: "2026-08-30T16:55:00Z" }), 300, now, "codex")), "")

// CodexBar's pace payload in each of its stages: the widget words it itself,
// in English exactly as the CLI's summary does.
for (const [stage, deltaPercent, left] of [
    ["onTrack", -1, "On pace"],
    ["slightlyAhead", 4, "4% in deficit"],
    ["ahead", 9, "9% in deficit"],
    ["farAhead", 31, "31% in deficit"],
    ["slightlyBehind", -4, "4% in reserve"],
    ["behind", -9, "9% in reserve"],
    ["farBehind", -31, "31% in reserve"],
]) {
    for (const [right, fields] of [
        ["", {}],
        ["Lasts until reset", { willLastToReset: true }],
        ["Lasts until reset | 1.5× headroom", { willLastToReset: true }],
        ["Runs out in 2h 10m", { etaSeconds: 7800 }],
        ["Runs out in 1d 5m", { etaSeconds: 86700 }],
        ["Projected empty in 2h 10m", { etaSeconds: 7800 }],
    ]) {
        const summary = [left, "Expected 40% used", right].filter(Boolean).join(" | ")
        const state = catalog.paceState(Object.assign(
            { stage, deltaPercent, expectedUsedPercent: 40, willLastToReset: false, summary }, fields),
            null, 300, now, "codex")
        assert.equal(state.kind, "local", summary)
        assert.equal(paceText(state), "Pace: " + summary.replace(" | Expected 40% used", "").replaceAll(" | ", " · "))
    }
}
// What the widget cannot word stays the CLI's text: a new stage, a new part
// of the summary, a window that is empty now.
for (const [summary, fields] of [
    ["Future pace | Expected 40% used | Lasts until reset", { stage: "future", willLastToReset: true }],
    ["9% in deficit | Expected 40% used | Lasts until reset | New hint", { willLastToReset: true }],
    ["9% in deficit | Expected 40% used | Projected empty now", { etaSeconds: 0 }],
]) {
    const state = catalog.paceState(Object.assign(
        { stage: "ahead", deltaPercent: 9, expectedUsedPercent: 40, willLastToReset: false, summary }, fields),
        null, 300, now, "codex")
    assert.equal(state.kind, "external", summary)
    assert.equal(paceText(state), "Pace: " + summary.replace(" | Expected 40% used", "").replaceAll(" | ", " · "))
}

// The CLI's pace payload belongs to the slot it is reported for, whatever the
// window's duration (opencode-go paces its 5-hour, weekly and monthly slots).
const opencodeGo = {
    pace: {
        primary: { summary: "6% in reserve | Expected 6% used | Lasts until reset" },
        secondary: null,
        tertiary: { summary: "11% in reserve | Expected 30% used | Lasts until reset" },
    },
}
assert.equal(paceText(catalog.paceState(catalog.slotPace(opencodeGo, "primary"), sessionExtra, 300, now, "opencodego")),
    "Pace: 6% in reserve · Lasts until reset")
assert.equal(paceText(catalog.paceState(catalog.slotPace(opencodeGo, "tertiary"), monthlyWindow, 43200, now, "opencodego")),
    "Pace: 11% in reserve · Lasts until reset")
// a slot without a payload falls back to the local reconstruction
assert.equal(catalog.slotPace(opencodeGo, "secondary"), null)
assert.equal(paceText(catalog.paceState(catalog.slotPace(opencodeGo, "secondary"), weeklyExtra, 10080, now, "opencodego")),
    "Pace: 11% in reserve · Lasts until reset")
assert.equal(catalog.slotPace({}, "primary"), null)
assert.equal(catalog.slotPace({ pace: "broken" }, "primary"), null)
assert.equal(catalog.slotPace(null, "primary"), null)

// objects cross the vm boundary with a foreign prototype; compare plain copies
function plain(value) { return JSON.parse(JSON.stringify(value)) }

// Antigravity (#27): the slots repeat each model family's most constrained
// bucket; the weekly quotas only exist in the quota summary extra windows.
const antigravity = {
    primary: { usedPercent: 40, windowMinutes: 300 },
    secondary: { usedPercent: 0, windowMinutes: 300 },
    extraRateWindows: [
        { id: "antigravity-quota-summary-gemini-5h", title: "Gemini 5-hour",
          window: { usedPercent: 40, windowMinutes: 300 } },
        { id: "antigravity-quota-summary-gemini-weekly", title: "Gemini weekly",
          window: { usedPercent: 65, windowMinutes: 10080 } },
        { id: "antigravity-quota-summary-3p-5h", title: "Claude/GPT 5-hour",
          window: { usedPercent: 0, windowMinutes: 300 } },
        { id: "antigravity-quota-summary-3p-weekly", title: "Claude/GPT weekly",
          window: { usedPercent: 90, windowMinutes: 10080 }, usageKnown: false },
    ],
}
// the most constrained known bucket wins; an unknown one never does
assert.equal(catalog.windowFor(antigravity, "antigravity", 10080).usedPercent, 65)
assert.equal(catalog.windowFor(antigravity, "antigravity", 300).usedPercent, 40)
assert.deepEqual(plain(catalog.cardSlots(antigravity, "antigravity")), [])
// local reports: the family pools carry no cadence, so no session or weekly
const antigravityLocal = {
    primary: { usedPercent: 30, resetDescription: "in 5h" },
    secondary: { usedPercent: 0 },
}
assert.equal(catalog.windowFor(antigravityLocal, "antigravity", 300), null)
assert.equal(catalog.windowFor(antigravityLocal, "antigravity", 10080), null)
assert.deepEqual(plain(catalog.cardSlots(antigravityLocal, "antigravity")),
    ["primary", "secondary", "tertiary"])
assert.equal(titleText(catalog.slotTitleState("antigravity", "primary", 300, "")), "Gemini Models")
assert.equal(titleText(catalog.slotTitleState("antigravity", "secondary", 0, "")), "Claude and GPT")
// every other provider keeps the slot contract and duration titles
const legacy = { primary: { usedPercent: 5 }, secondary: { usedPercent: 7 } }
assert.equal(catalog.windowFor(legacy, "codex", 300).usedPercent, 5)
assert.equal(catalog.windowFor(legacy, "codex", 10080).usedPercent, 7)
assert.deepEqual(plain(catalog.cardSlots(antigravity, "codex")),
    ["primary", "secondary", "tertiary"])
assert.equal(titleText(catalog.slotTitleState("codex", "secondary", 10080, "")), "Weekly")
assert.equal(titleText(catalog.slotTitleState("codex", "tertiary", 0, "")), "Monthly")

// CodexBar's own names for the windows (rateWindowLabels) win over the
// duration or slot, such as Gemini's three daily model quotas.
const geminiLabels = { primary: "Pro", secondary: "Flash", tertiary: "Flash Lite" }
assert.equal(catalog.windowLabel(geminiLabels, "primary", "gemini"), "Pro")
assert.equal(titleText(catalog.slotTitleState("gemini", "secondary", 1440,
    catalog.windowLabel(geminiLabels, "secondary", "gemini"))), "Flash")
assert.equal(titleText(catalog.slotTitleState("gemini", "tertiary", 1440,
    catalog.windowLabel(geminiLabels, "tertiary", "gemini"))), "Flash Lite")
assert.equal(titleText(catalog.slotTitleState("kimi", "primary", 10080,
    catalog.windowLabel({ primary: " 7-day usage " }, "primary", "kimi"))), "7-day usage")
assert.equal(titleText(catalog.slotTitleState("antigravity", "primary", 300,
    catalog.windowLabel({ primary: "Gemini Models" }, "primary", "antigravity"))), "Gemini Models")
// "Sonnet" is the generic name of a third window, and only Claude's own
assert.equal(catalog.windowLabel({ tertiary: "Sonnet" }, "tertiary", "claude"), "Sonnet")
assert.equal(catalog.windowLabel({ tertiary: "Sonnet" }, "tertiary", "groqcloud"), "")
assert.equal(titleText(catalog.slotTitleState("groqcloud", "tertiary", 0,
    catalog.windowLabel({ tertiary: "Sonnet" }, "tertiary", "groqcloud"))), "Monthly")
assert.equal(catalog.windowLabel({ secondary: "Sonnet" }, "secondary", "groqcloud"), "Sonnet")
// no labels (CLIs before 0.65), another slot's label, an empty or odd one
assert.equal(catalog.windowLabel(undefined, "primary", "codex"), "")
assert.equal(catalog.windowLabel(null, "primary", "codex"), "")
assert.equal(catalog.windowLabel({ primary: "Session" }, "secondary", "codex"), "")
assert.equal(catalog.windowLabel({ secondary: "" }, "secondary", "mistral"), "")
assert.equal(catalog.windowLabel({ primary: 5 }, "primary", "codex"), "")
assert.equal(titleText(catalog.slotTitleState("codex", "secondary", 10080, "")), "Weekly")

// Usage bars: the brand color, the text color for brands that vanish on a
// light or dark theme, and a muted color while showing data from before a
// failed refresh.
assert.equal(catalog.barColor("codex", "#232629", false, "#a0a0a0"), "#49A3B0")
assert.equal(catalog.barColor("vercel", "#232629", false, "#a0a0a0"), "#232629")
assert.equal(catalog.barColor("trustedrouter", "#fcfcfc"), "#fcfcfc")
assert.equal(catalog.barColor("morse", "#232629"), "#232629")
assert.equal(catalog.barColor("codex", "#232629", true, "#a0a0a0"), "#a0a0a0")
assert.equal(catalog.barColor("myplugin", "#232629"), "#888888")
for (const id of catalog.LABEL_COLORED_BARS)
    assert.ok(catalog.PROVIDERS[id] !== undefined, id)

// Detail-backed windows carry a detail instead of a reset time: their cards
// say "Resets …" only for a reset date, like the CLI (TrustedRouter's key
// limit, Google Developer Program's credit).
const resetNow = Date.parse("2026-11-26T12:00:00Z")
const keyLimit = { usedPercent: 18, resetDescription: " $1.80 / $10.00 " }
assert.equal(catalog.isDetailBacked("trustedrouter"), true)
assert.equal(catalog.isDetailBacked("codex"), false)
assert.equal(resetText(keyLimit, resetNow, true), "")
assert.equal(catalog.windowDetail(keyLimit, "trustedrouter"), "$1.80 / $10.00")
const credit = { usedPercent: 40, resetDescription: "$6.00 of $10.00 left", resetsAt: "2026-11-27T15:00:00Z" }
assert.equal(resetText(credit, resetNow, true), "Resets in 1d 3h")
assert.equal(catalog.windowDetail(credit, "googledeveloper"), "$6.00 of $10.00 left")
// Morse's key spend limit: spent / limit as the detail, its own reset date
const spendLimit = { usedPercent: 18, resetDescription: "$1.80 / $10.00", resetsAt: "2026-11-27T15:00:00Z" }
assert.equal(catalog.isDetailBacked("morse"), true)
assert.equal(resetText(spendLimit, resetNow, true), "Resets in 1d 3h")
assert.equal(catalog.windowDetail(spendLimit, "morse"), "$1.80 / $10.00")
// everywhere else the description stays the reset time it is
const described = { usedPercent: 10, resetDescription: "tomorrow at 9:00" }
assert.equal(resetText(described, resetNow), "Resets tomorrow at 9:00")
assert.equal(resetText(described, resetNow, false), "Resets tomorrow at 9:00")
assert.equal(catalog.windowDetail(described, "codex"), "")
assert.equal(catalog.windowDetail({ usedPercent: 10 }, "trustedrouter"), "")
assert.equal(catalog.windowDetail(null, "trustedrouter"), "")
for (const id of catalog.DETAIL_BACKED_WINDOWS)
    assert.ok(catalog.PROVIDERS[id] !== undefined, id)

// unknown usage on a named extra window reaches the window helpers
const unknownExtra = catalog.namedWindow(antigravity.extraRateWindows[3])
assert.equal(catalog.windowUsedText(unknownExtra), "–")
assert.equal(catalog.windowBarPercent(unknownExtra), 0)
assert.equal(catalog.namedWindow(antigravity.extraRateWindows[1]).usedPercent, 65)
assert.equal(catalog.namedWindow({ id: "x", window: { isSyntheticPlaceholder: true } }), null)
assert.equal(catalog.namedWindow(null), null)

// "Usage bars fill": remaining by default, used on request; unknown stays empty
assert.equal(catalog.windowUsedText({ usedPercent: 37.4 }), "37")
assert.equal(catalog.windowRemainingText({ usedPercent: 37.4 }), "63")
assert.equal(catalog.windowRemainingText({ usedPercent: 120 }), "0")
assert.equal(catalog.windowRemainingText({ usageKnown: false, usedPercent: 5 }), "–")
assert.equal(catalog.windowRemainingText(null), "–")
assert.equal(catalog.windowBarFill({ usedPercent: 37.4 }, false), 63)
assert.equal(catalog.windowBarFill({ usedPercent: 37.4 }, true), 37)
assert.equal(catalog.windowBarFill({ usedPercent: 120 }, false), 0)
assert.equal(catalog.windowBarFill({ usageKnown: false, usedPercent: 5 }, false), 0)
assert.equal(catalog.windowBarFill(null, true), 0)
// Panel percentage sources (#23): "lowest" weighs usable extra windows too
const scoped = {
    primary: { usedPercent: 12, windowMinutes: 300 },
    secondary: { usedPercent: 40, windowMinutes: 10080 },
    extraRateWindows: [
        { id: "claude-weekly-scoped-fable", title: "Fable only",
          window: { usedPercent: 88, windowMinutes: 10080 } },
        { id: "unknown", title: "Unknown", window: { usedPercent: 99 }, usageKnown: false },
        { id: "placeholder", title: "Placeholder", window: { usedPercent: 100, isSyntheticPlaceholder: true } },
    ],
}
assert.equal(catalog.panelWindow(scoped, "claude", "session").remaining, 88)
assert.equal(catalog.panelWindow(scoped, "claude", "weekly").remaining, 60)
assert.equal(catalog.panelWindow(scoped, "claude", "lowest").remaining, 12)
assert.equal(catalog.panelWindow(scoped, "claude", "lowest").window.usedPercent, 88)
// pinning a named extra window picks it regardless of the automatic source
const antigravityMixed = {
    primary: { usedPercent: 12, windowMinutes: 300 },
    secondary: { usedPercent: 50, windowMinutes: 10080 },
    extraRateWindows: [
        { id: "antigravity-quota-summary-gemini-5h", title: "Gemini 5-hour",
          window: { usedPercent: 12, windowMinutes: 300 } },
        { id: "antigravity-quota-summary-gemini-weekly", title: "Gemini weekly",
          window: { usedPercent: 4, windowMinutes: 10080 } },
        { id: "antigravity-quota-summary-3p-weekly", title: "Claude/GPT weekly",
          window: { usedPercent: 50, windowMinutes: 10080 } },
        { id: "antigravity-quota-summary-unknown", title: "Unknown",
          window: { usedPercent: 99, windowMinutes: 10080 }, usageKnown: false },
        { id: "antigravity-quota-summary-placeholder", title: "Placeholder",
          window: { usedPercent: 99, windowMinutes: 10080, isSyntheticPlaceholder: true } },
    ],
}
assert.equal(catalog.panelWindow(antigravityMixed, "antigravity", "weekly").remaining, 50)
assert.equal(
    catalog.panelWindow(antigravityMixed, "antigravity", "antigravity-quota-summary-gemini-weekly").remaining,
    96
)
assert.equal(
    catalog.panelWindow(antigravityMixed, "antigravity", "antigravity-quota-summary-gemini-5h").remaining,
    88
)
// a missing or unknown named window shows no value instead of falling back
assert.equal(catalog.isNamedWindowSource("weekly"), false)
assert.equal(catalog.isNamedWindowSource("antigravity-quota-summary-gemini-weekly"), true)
assert.equal(
    catalog.panelWindow(antigravityMixed, "antigravity", "nonexistent"),
    null
)
assert.equal(
    catalog.panelWindow(antigravityMixed, "antigravity", "antigravity-quota-summary-unknown"),
    null
)
assert.equal(
    catalog.panelWindow(antigravityMixed, "antigravity", "antigravity-quota-summary-placeholder"),
    null
)
// The windows the settings dialog offers are kept in discoveredWindows. Those
// without a value are left out: they could only show "–".
assert.deepEqual(plain(catalog.extraWindowOptions(scoped)), [
    { id: "claude-weekly-scoped-fable", title: "Fable only" },
])
let discovered = catalog.mergeDiscoveredWindows("not json", "antigravity", antigravityMixed)
assert.deepEqual(plain(catalog.discoveredWindowsFor(discovered, "antigravity")), [
    { id: "antigravity-quota-summary-gemini-5h", title: "Gemini 5-hour" },
    { id: "antigravity-quota-summary-gemini-weekly", title: "Gemini weekly" },
    { id: "antigravity-quota-summary-3p-weekly", title: "Claude/GPT weekly" },
])
discovered = catalog.mergeDiscoveredWindows(discovered, "codex", { primary: { usedPercent: 10 } },
    ["antigravity", "codex"])
assert.deepEqual(plain(catalog.discoveredWindowsFor(discovered, "codex")), [])
assert.equal(catalog.discoveredWindowsFor(discovered, "antigravity").length, 3)
// The picker offers them, plus a saved window that is not reported right now,
// named after its id.
const reported = catalog.discoveredWindowsFor(discovered, "antigravity")
for (const saved of [undefined, "", "weekly", "antigravity-quota-summary-gemini-weekly"])
    assert.deepEqual(plain(catalog.pinnableWindows(reported, saved)), plain(reported))
assert.deepEqual(plain(catalog.pinnableWindows([], " antigravity-quota-summary-gemini-weekly ")),
    [{ id: "antigravity-quota-summary-gemini-weekly", title: "gemini weekly" }])
assert.deepEqual(plain(catalog.pinnableWindows(null, "claude-weekly-scoped-fable")),
    [{ id: "claude-weekly-scoped-fable", title: "claude weekly scoped fable" }])
// writing prunes providers that are no longer enabled
discovered = catalog.mergeDiscoveredWindows(discovered, "codex", { primary: { usedPercent: 10 } },
    ["codex"])
assert.deepEqual(plain(catalog.discoveredWindowsFor(discovered, "antigravity")), [])
// a provider that is not enabled does not get an entry written
assert.equal(catalog.mergeDiscoveredWindows("{}", "antigravity", antigravityMixed, ["codex"]), "{}")
// session and weekly fall back to each other; nothing known gives null
const weeklyOnly = { secondary: { usedPercent: 30, windowMinutes: 10080 } }
assert.equal(catalog.panelWindow(weeklyOnly, "codex", "session").remaining, 70)
assert.equal(catalog.panelWindow({ primary: { usedPercent: 10, windowMinutes: 300 } }, "codex", "weekly").remaining, 90)
assert.equal(catalog.panelWindow({}, "codex", "lowest"), null)
assert.equal(catalog.panelWindow(null, "codex", "session"), null)

// Only a finite usedPercent is a reading; null, NaN or a string are none.
for (const usedPercent of [null, NaN, Infinity, "40", undefined]) {
    assert.equal(catalog.windowUsageKnown({ usedPercent }), false, String(usedPercent))
    assert.equal(catalog.windowRemainingText({ usedPercent }), "–")
    assert.equal(catalog.panelWindow({ primary: { usedPercent, windowMinutes: 300 } }, "codex", "session"), null)
}
assert.equal(catalog.windowUsageKnown({ usedPercent: 0 }), true)
assert.equal(catalog.windowUsageKnown(null), false)

// "lowest" weighs a monthly window in any slot; other sources do not.
const monthly = {
    primary: { usedPercent: 20, windowMinutes: 300 },
    secondary: { usedPercent: 30, windowMinutes: 10080 },
    tertiary: { usedPercent: 95, windowMinutes: 43200 },
}
assert.equal(catalog.panelWindow(monthly, "codex", "lowest").remaining, 5)
assert.equal(catalog.panelWindow(monthly, "codex", "session").remaining, 80)
assert.equal(catalog.panelWindow(monthly, "codex", "weekly").remaining, 70)
// a tertiary window that is not monthly, or not known, stays out
assert.equal(catalog.panelWindow(Object.assign({}, monthly,
    { tertiary: { usedPercent: 95, windowMinutes: 10080 } }), "claude", "lowest").remaining, 70)
assert.equal(catalog.panelWindow(Object.assign({}, monthly,
    { tertiary: { usedPercent: null, windowMinutes: 43200 } }), "codex", "lowest").remaining, 70)

// The merged meter is stale when a value it shows comes from a stale
// provider, and without any value when every provider is.
{
    const picks = {
        codex: { session: { remaining: 40 }, weekly: { remaining: 90 } },
        claude: { session: { remaining: 70 }, weekly: { remaining: 10 } },
        gemini: { session: { remaining: 95 }, weekly: { remaining: 95 } },
    }
    const pickOf = (p, source) => (picks[p] || {})[source] || null
    const staleOf = (stale) => (p) => stale.includes(p)
    const providers = ["codex", "claude", "gemini"]
    const sources = ["session", "weekly"]
    // Gemini shows nothing, so its staleness does not matter
    assert.equal(catalog.mergedStale(providers, sources, pickOf, staleOf(["gemini"])), false)
    // Claude's weekly value is shown: its staleness does
    assert.equal(catalog.mergedStale(providers, sources, pickOf, staleOf(["claude"])), true)
    assert.equal(catalog.mergedStale(providers, sources, pickOf, staleOf(["codex"])), true)
    // the percentage's source counts as well
    picks.gemini.lowest = { remaining: 1 }
    assert.equal(catalog.mergedStale(providers, sources.concat(["lowest"]), pickOf, staleOf(["gemini"])), true)
    // no value: stale only when every provider is
    const none = () => null
    assert.equal(catalog.mergedStale(providers, sources, none, staleOf(["codex", "claude"])), false)
    assert.equal(catalog.mergedStale(providers, sources, none, staleOf(providers)), true)
    assert.equal(catalog.mergedStale([], sources, none, staleOf([])), true)
}

// Balances in usage.providerCost (#58), named as upstream's cost
// presentation names them; a zero balance is listed, a missing one is not.
{
    const usd = (fields) => Object.assign({ used: 0, limit: 0, currencyCode: "USD" }, fields)
    assert.deepEqual(plain(catalog.costBalances("claude", usd({ used: 3.2, limit: 50, balance: 14.46 }))),
        [{ label: "Extra usage balance", amount: 14.46, currencyCode: "USD" }])
    assert.deepEqual(plain(catalog.costBalances("claude", usd({ balance: 0 }))),
        [{ label: "Extra usage balance", amount: 0, currencyCode: "USD" }])
    assert.deepEqual(plain(catalog.costBalances("claude", usd({}))), [])
    assert.deepEqual(plain(catalog.costBalances("claude", usd({ balance: null }))), [])
    // Codex lists its balance in credits only
    assert.deepEqual(plain(catalog.costBalances("codex", { used: 0, limit: 0, currencyCode: "Credits", balance: 1200 })),
        [{ label: "Extra usage balance", amount: 1200, currencyCode: "Credits" }])
    assert.deepEqual(plain(catalog.costBalances("codex", usd({ balance: 5 }))), [])
    // Devin and LiteLLM carry the amount in `used`
    assert.deepEqual(plain(catalog.costBalances("devin", usd({ used: 7.5, period: "Extra usage balance" }))),
        [{ label: "Extra usage", amount: 7.5, currencyCode: "USD" }])
    assert.deepEqual(plain(catalog.costBalances("devin", usd({ used: 7.5, limit: 20, period: "Monthly" }))), [])
    assert.deepEqual(plain(catalog.costBalances("litellm", usd({ used: 12, period: "This month" }))),
        [{ label: "This month", amount: 12, currencyCode: "USD" }])
    assert.deepEqual(plain(catalog.costBalances("litellm", usd({ used: 12, limit: 0 }))),
        [{ label: "Spend", amount: 12, currencyCode: "USD" }])
    assert.deepEqual(plain(catalog.costBalances("litellm", usd({ used: 12, limit: 100 }))), [])
    // any other provider, such as Grok's purchased credits (CodexBar 0.72)
    assert.deepEqual(plain(catalog.costBalances("grok", usd({ balance: 14.46 }))),
        [{ label: "Balance", amount: 14.46, currencyCode: "USD" }])
    assert.deepEqual(plain(catalog.costBalances("grok", null)), [])

    // the generic used/limit line stays away from balance-only snapshots
    assert.equal(catalog.showsCostFallback("claude", usd({ used: 3.2, limit: 50, balance: 14.46 })), true)
    assert.equal(catalog.showsCostFallback("claude", usd({ balance: 14.46 })), false)
    assert.equal(catalog.showsCostFallback("grok", usd({ balance: 0 })), false)
    assert.equal(catalog.showsCostFallback("codex", { used: 0, limit: 0, currencyCode: "Credits" }), false)
    assert.equal(catalog.showsCostFallback("codex", { used: 10, limit: 0, currencyCode: "Quota" }), true)
    assert.equal(catalog.showsCostFallback("devin", usd({ used: 7.5, period: "Extra usage balance" })), false)
    assert.equal(catalog.showsCostFallback("litellm", usd({ used: 12 })), false)
    assert.equal(catalog.showsCostFallback("litellm", usd({ used: 12, limit: 100 })), true)
    assert.equal(catalog.showsCostFallback("cursor", null), false)

    assert.equal(catalog.amountText(14.46, "USD"), "$ 14.46")
    assert.equal(catalog.amountText(-0.5, undefined), "$ -0.50")
    assert.equal(catalog.amountText(1200, "Credits"), "1200.00 Credits")
    assert.equal(catalog.amountText(NaN, "USD"), "")
}

// The windows notifications watch: the card's windows with a reading.
assert.deepEqual(plain(notificationWindows(scoped, "claude")), [
    { key: "primary", label: "Session", remaining: 88, resetsAt: "" },
    { key: "secondary", label: "Weekly", remaining: 60, resetsAt: "" },
    { key: "extra:claude-weekly-scoped-fable", label: "Fable only", remaining: 12, resetsAt: "" },
])
assert.deepEqual(plain(notificationWindows(
    { primary: { usedPercent: 30, windowMinutes: 300, resetsAt: "2026-10-06T15:00:00Z" } }, "codex")),
    [{ key: "primary", label: "Session", remaining: 70, resetsAt: "2026-10-06T15:00:00Z" }])
// Antigravity's quota summary replaces its family slots, as on the card
assert.deepEqual(plain(notificationWindows(antigravity, "antigravity").map((w) => w.key)), [
    "extra:antigravity-quota-summary-gemini-5h",
    "extra:antigravity-quota-summary-gemini-weekly",
    "extra:antigravity-quota-summary-3p-5h",
])
assert.deepEqual(plain(notificationWindows(null, "codex")), [])
// with the CLI's names for the windows
assert.deepEqual(plain(notificationWindows(
    { primary: { usedPercent: 30, windowMinutes: 1440 }, secondary: { usedPercent: 10, windowMinutes: 1440 } },
    "copilot", { primary: "Premium", secondary: "Chat" }).map((w) => w.label)), ["Premium", "Chat"])

// A notification names its window like the card does.
const watched = catalog.notificationWindows(scoped, "claude")
assert.equal(text.notificationText({ kind: "low", label: watched[0].label, remaining: 5 }, {}), "Session: 5% left")
assert.equal(text.notificationText({ kind: "reset", label: watched[2].label, remaining: 100 }, {}),
    "Fable only was reset: 100% left")

// The balance a panel label shows (#73) is the first one the card lists.
assert.equal(catalog.panelBalance("replicate",
    { providerCost: { used: 3.25, limit: 0, currencyCode: "USD", period: "This month", balance: 42.5 } }), "$ 42.50")
assert.equal(catalog.panelBalance("claude",
    { providerCost: { used: 3.2, limit: 50, currencyCode: "USD", period: "Monthly", balance: 14.46 } }), "$ 14.46")
assert.equal(catalog.panelBalance("siliconflow",
    { providerCost: { used: 0, limit: 0, currencyCode: "CNY", balance: 12.3 } }), "12.30 CNY")
assert.equal(catalog.panelBalance("codex",
    { providerCost: { used: 0, limit: 0, currencyCode: "Credits", balance: 1200 } }), "1200.00 Credits")
// DeepSeek's balance is the start of its window's description, and it
// replaces the window's meaningless percentage
const deepseek = (description) => ({ primary: { usedPercent: 0, resetDescription: description } })
assert.equal(catalog.panelBalance("deepseek", deepseek("¥12.34 (Paid: ¥10.00 / Granted: ¥2.34)")), "¥12.34")
assert.equal(catalog.panelBalance("deepseek", deepseek("$0.00 — add credits at platform.deepseek.com")), "$0.00")
assert.equal(catalog.panelBalance("deepseek", deepseek("Balance unavailable for API calls")), "")
assert.equal(catalog.panelBalance("deepinfra", deepseek("$5.00 (Paid: $5.00 / Granted: $0.00)")), "")
assert.equal(catalog.balanceReplacesPercent("deepseek"), true)
assert.equal(catalog.balanceReplacesPercent("claude"), false)
// a spend without a balance, no cost at all or no usage show no balance
assert.equal(catalog.panelBalance("cursor", { providerCost: { used: 12, limit: 100, currencyCode: "USD" } }), "")
assert.equal(catalog.panelBalance("codex", { providerCost: { used: 0, limit: 0, currencyCode: "USD", balance: 5 } }), "")
assert.equal(catalog.panelBalance("replicate", {}), "")
assert.equal(catalog.panelBalance("replicate", null), "")

// Balances upstream's menu bar reads from detail rows, in the order of the
// provider's labels rather than of the rows
const rows = (...pairs) => ({ details: [{ title: "Credits", rows: pairs.map(([label, value]) => ({ label, value })) }] })
assert.equal(catalog.panelBalance("morse", rows(["Balance", "$18.40"])), "$18.40")
assert.equal(catalog.panelBalance("morse", rows(["Remaining", "$8.20"], ["Limit", "$10.00"])), "$8.20")
assert.equal(catalog.panelBalance("morse", rows(["Remaining", "$8.20"], ["Balance", "$18.40"])), "$18.40")
assert.equal(catalog.panelBalance("nous", rows(["Top-up credits", "$2.00"], ["Total usable", "$6.76"])), "$6.76")
assert.equal(catalog.panelBalance("jetbrains", rows(["Remaining", "54.90 credits"])), "54.90 credits")
assert.equal(catalog.panelBalance("zai", { details: [
    { title: "Plan", rows: [{ label: "Tier", value: "Pro" }] },
    { title: "Quota details", rows: [{ label: "Account balance", value: "¥8.66" }] }] }), "¥8.66")
// providers that report nothing but a balance use "Balance"
assert.equal(catalog.panelBalance("lithosai", rows(["Balance", "Less than $0.01"])), "Less than $0.01")
// a provider without balance labels, an empty row or none at all show none
assert.equal(catalog.panelBalance("claude", rows(["Balance", "$5.00"])), "")
assert.equal(catalog.panelBalance("morse", rows(["Balance", " "], ["Limit", "$10.00"])), "")
assert.equal(catalog.panelBalance("morse", { details: [{ title: "Credits" }, null] }), "")
assert.equal(catalog.panelBalance("morse", {}), "")
// the cost snapshot's balance comes first
assert.equal(catalog.panelBalance("siliconflow", Object.assign(rows(["Balance", "¥99.00"]),
    { providerCost: { used: 0, limit: 0, currencyCode: "CNY", balance: 12.3 } })), "12.30 CNY")
// Poe and TypeSafe may report it in the login method instead
assert.equal(catalog.panelBalance("typesafe", { identity: { loginMethod: "Balance: $4.98" } }), "$4.98")
assert.equal(catalog.panelBalance("poe", { loginMethod: "Balance: 1.2K points" }), "1.2K points")
assert.equal(catalog.panelBalance("poe", Object.assign(rows(["Balance", "250 points"]),
    { loginMethod: "Balance: 1.2K points" })), "250 points")
assert.equal(catalog.panelBalance("zai", { loginMethod: "Balance: ¥8.66" }), "")
// providers whose balance sits elsewhere, as in upstream's menu bar
const window = (description) => ({ primary: { usedPercent: 0, resetDescription: description } })
assert.equal(catalog.panelBalance("deepinfra", window("$95.81 available · $3.94 spent this month")), "$95.81")
assert.equal(catalog.panelBalance("deepinfra", window("$1.25 owed · $3.00 spent this month")), "-$1.25")
assert.equal(catalog.panelBalance("deepinfra",
    window("Suspended: card declined · $1.25 owed · $3.00 spent this month")), "-$1.25")
assert.equal(catalog.balanceReplacesPercent("deepinfra"), true)
assert.equal(catalog.panelBalance("moonshot", { identity: { loginMethod: "Balance: $49.58 · $0.42 in deficit" } }),
    "$49.58")
assert.equal(catalog.panelBalance("moonshot", { loginMethod: "Prepaid" }), "")
assert.equal(catalog.panelBalance("mistral", { identity: { loginMethod: "API spend: $3.20 this month" } }), "$3.20")
assert.equal(catalog.panelBalance("opencodego",
    { providerCost: { used: -4.25, limit: 0, currencyCode: "USD", period: "Zen balance" } }), "$ -4.25")
assert.equal(catalog.panelBalance("opencodego",
    { providerCost: { used: 23.75, limit: 0, currencyCode: "USD", period: "Monthly" } }), "")
assert.equal(catalog.panelBalance("mimo", rows(["Balance", "¥12.34 (Paid: ¥10.00 / Granted: ¥2.34)"])), "¥12.34")
assert.equal(catalog.panelBalance("hyper", rows(["Balance", "1,250 HC"])), "1,250 HC")

// Why a provider's numbers may be out of date (#74): the CLI's error, else
// the age of data fetched more than maxAge ago; nothing before the first
// answer or while the data is current.
const staleNow = Date.parse("2026-11-26T12:00:00Z")
const fifteenMinutes = 15 * 60 * 1000
assert.equal(staleReasonText(undefined, fifteenMinutes, staleNow), "")
assert.equal(staleReasonText({ loading: true }, fifteenMinutes, staleNow), "")
assert.equal(staleReasonText({ fetchedAt: staleNow - 60000, entry: {} }, fifteenMinutes, staleNow), "")
assert.equal(staleReasonText({ fetchedAt: staleNow - 60000, error: " Not logged in to Gemini. " },
    fifteenMinutes, staleNow), "Not logged in to Gemini.")
assert.equal(staleReasonText({ fetchedAt: staleNow - 2 * 3600000, entry: {} }, fifteenMinutes, staleNow),
    "Updated 2h ago")
assert.equal(staleReasonText({ fetchedAt: staleNow - 2 * 3600000, error: "Timed out querying the CodexBar CLI" },
    fifteenMinutes, staleNow), "Timed out querying the CodexBar CLI")
assert.equal(staleReasonText({ fetchedAt: staleNow - 60000, error: "" }, fifteenMinutes, staleNow), "")

// Reset countdown (#30): the window behind the panel percentage
const countdownNow = Date.parse("2026-09-30T12:00:00Z")
const pickAt = (resetsAt) => ({ remaining: 60, window: { usedPercent: 40, resetsAt } })
assert.equal(countdownText(pickAt("2026-09-30T15:50:00Z"), countdownNow), "3h 50m")
assert.equal(countdownText(pickAt("2026-10-04T01:00:00Z"), countdownNow), "3d 13h")
assert.equal(countdownText(pickAt("2026-09-30T11:00:00Z"), countdownNow), "")
assert.equal(countdownText(pickAt("not a date"), countdownNow), "")
assert.equal(countdownText({ remaining: 60, window: { usedPercent: 40 } }, countdownNow), "")
assert.equal(countdownText(null, countdownNow), "")

console.log("Catalog tests passed")
