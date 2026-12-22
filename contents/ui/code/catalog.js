// Provider catalog extracted from CodexBar (Sources/CodexBarCore/Providers/*).
// Keys are the CLI --provider identifiers of the codexbar CLI; `minCli` marks
// providers that older CLI releases within the supported range do not know.
// `logoColor` marks a fully colored logo (its dominant intrinsic color);
// `chipColor` replaces a brand color too light to carry the white logo.
.pragma library

var PROVIDERS = {
    // Order follows `codexbar usage --help` (CodexBar 0.87.0).
    "codex":        { name: "Codex",              color: "#49A3B0", dashboard: "https://chatgpt.com/settings/usage?tab=overview", status: "https://status.openai.com/", icon: "ProviderIcon-codex.svg", critter: "codex" },
    "openai":       { name: "OpenAI",             color: "#0F826E", dashboard: "https://platform.openai.com/usage", status: "https://status.openai.com", icon: "ProviderIcon-codex.svg" },
    "azure-openai": { name: "Azure OpenAI",       color: "#0078D4", dashboard: "https://ai.azure.com", status: "https://azure.status.microsoft/en-us/status", icon: "ProviderIcon-codex.svg" },
    "claude":       { name: "Claude",             color: "#CC7C5E", dashboard: "https://platform.claude.com/usage", status: "https://status.claude.com/", icon: "ProviderIcon-claude.svg", critter: "claude" },
    "clinepass":    { name: "ClinePass",          color: "#5487C8", dashboard: "https://app.cline.bot/dashboard/subscription?personal=true", status: "", icon: "ProviderIcon-clinepass.svg", minCli: "0.44.0" },
    "cursor":       { name: "Grok Build",         color: "#F54E00", dashboard: "https://cursor.com/dashboard?tab=usage", status: "https://status.cursor.com", icon: "ProviderIcon-cursor.svg" },
    "opencode":     { name: "OpenCode",           color: "#3B82F6", dashboard: "https://opencode.ai/auth", status: "", icon: "ProviderIcon-opencode.svg" },
    "opencodego":   { name: "OpenCode Go",        color: "#3B82F6", dashboard: "https://opencode.ai/auth", status: "", icon: "ProviderIcon-opencodego.svg" },
    "alibaba-coding-plan": { name: "Alibaba Coding Plan", color: "#FF6A00", dashboard: "https://modelstudio.console.alibabacloud.com/ap-southeast-1/?tab=coding-plan#/efm/coding_plan", status: "https://status.aliyun.com", icon: "ProviderIcon-alibaba.svg" },
    "alibaba-token-plan":  { name: "Alibaba Token Plan",  color: "#FF6A00", dashboard: "https://modelstudio.console.alibabacloud.com/ap-southeast-1/?tab=plan#/efm/subscription/token-plan", status: "https://status.aliyun.com", icon: "ProviderIcon-alibaba.svg" },
    "qwen-cloud":   { name: "Qwen Cloud",         color: "#615CED", dashboard: "https://home.qwencloud.com/billing/subscription/token-plan-individual", status: "https://status.alibabacloud.com", icon: "ProviderIcon-qwencloud.svg", minCli: "0.46.0" },
    "factory":      { name: "Droid",              color: "#FF6B35", dashboard: "https://app.factory.ai/settings/billing", status: "https://status.factory.ai", icon: "ProviderIcon-factory.svg" },
    "fireworks":    { name: "Fireworks",          color: "#F25B1C", dashboard: "https://app.fireworks.ai", status: "", icon: "ProviderIcon-fireworks.svg" },
    "gemini":       { name: "Gemini",             color: "#AB87EA", dashboard: "https://gemini.google.com", status: "https://www.google.com/appsstatus/dashboard/products/npdyhgECDJ6tB66MxXyo/history", icon: "ProviderIcon-gemini.svg" },
    "antigravity":  { name: "Antigravity",        color: "#60BA7E", dashboard: "", status: "https://www.google.com/appsstatus/dashboard/products/npdyhgECDJ6tB66MxXyo/history", icon: "ProviderIcon-antigravity.svg" },
    "copilot":      { name: "Copilot",            color: "#A855F7", dashboard: "https://github.com/settings/copilot", status: "https://www.githubstatus.com/", icon: "ProviderIcon-copilot.svg" },
    "devin":        { name: "Devin",              color: "#317CFF", dashboard: "https://app.devin.ai", status: "", icon: "ProviderIcon-devin.svg" },
    "zai":          { name: "z.ai / GLM",         color: "#E85A6A", dashboard: "https://z.ai/manage-apikey/coding-plan/personal/my-plan", status: "", icon: "ProviderIcon-zai.svg" },
    "minimax":      { name: "MiniMax",            color: "#FE603C", dashboard: "https://platform.minimax.io/user-center/payment/coding-plan?cycle_type=3", status: "", icon: "ProviderIcon-minimax.svg" },
    "manus":        { name: "Manus",              color: "#34322D", dashboard: "https://manus.im", status: "", icon: "ProviderIcon-manus.svg" },
    "kimi":         { name: "Kimi Code",          color: "#FE603C", dashboard: "https://www.kimi.com/code/console", status: "", icon: "ProviderIcon-kimi.svg" },
    "kilo":         { name: "Kilo",               color: "#F27027", dashboard: "https://app.kilo.ai/usage", status: "", icon: "ProviderIcon-kilo.svg" },
    "kiro":         { name: "Kiro",               color: "#9046FF", dashboard: "https://app.kiro.dev/account/usage", status: "https://health.aws.amazon.com/health/status", icon: "ProviderIcon-kiro.svg" },
    "vertexai":     { name: "Vertex AI",          color: "#4285F4", dashboard: "https://console.cloud.google.com/vertex-ai", status: "https://status.cloud.google.com", icon: "ProviderIcon-vertexai.svg" },
    "augment":      { name: "Augment",            color: "#1AA049", dashboard: "https://app.augmentcode.com/account/subscription", status: "https://status.augmentcode.com", icon: "ProviderIcon-augment.svg" },
    "jetbrains":    { name: "JetBrains AI",       color: "#FF3399", dashboard: "", status: "", icon: "ProviderIcon-jetbrains.svg" },
    "moonshot":     { name: "Moonshot / Kimi Open Platform", color: "#205DEB", dashboard: "https://platform.moonshot.ai/console/account", status: "", icon: "ProviderIcon-kimi.svg" },
    "amp":          { name: "Amp",                color: "#F34E3F", dashboard: "https://ampcode.com/settings/usage", status: "", icon: "ProviderIcon-amp.svg" },
    "t3chat":       { name: "T3 Chat",            color: "#F56647", dashboard: "https://t3.chat/settings/customization", status: "", icon: "ProviderIcon-t3chat.svg" },
    "langdock":     { name: "Langdock",           color: "#5A4AE7", dashboard: "https://app.langdock.com/settings/account/usage", status: "", icon: "ProviderIcon-langdock.svg", minCli: "0.73.0" },
    "ollama":       { name: "Ollama",             color: "#888888", dashboard: "https://ollama.com/settings", status: "", icon: "ProviderIcon-ollama.svg" },
    "synthetic":    { name: "Synthetic",          color: "#141414", dashboard: "", status: "", icon: "ProviderIcon-synthetic.svg" },
    "openrouter":   { name: "OpenRouter",         color: "#6467F2", dashboard: "https://openrouter.ai/activity", status: "https://status.openrouter.ai", icon: "ProviderIcon-openrouter.svg" },
    "elevenlabs":   { name: "ElevenLabs",         color: "#EBEBE6", chipColor: "#000000", dashboard: "https://elevenlabs.io/app/developers/usage", status: "https://status.elevenlabs.io", icon: "ProviderIcon-elevenlabs.svg" },
    "warp":         { name: "Warp",               color: "#938BB4", dashboard: "https://docs.warp.dev/reference/cli/api-keys", status: "", icon: "ProviderIcon-warp.svg" },
    "windsurf":     { name: "Windsurf",           color: "#34E8BB", dashboard: "https://windsurf.com/subscription/usage", status: "", icon: "ProviderIcon-windsurf.svg" },
    "zed":          { name: "Zed",                color: "#084EFF", dashboard: "", status: "", icon: "ProviderIcon-zed.svg" },
    "perplexity":   { name: "Perplexity",         color: "#20B2AA", dashboard: "https://www.perplexity.ai/account/usage", status: "https://status.perplexity.com/", icon: "ProviderIcon-perplexity.svg" },
    "mimo":         { name: "Xiaomi MiMo",        color: "#FF6900", dashboard: "https://platform.xiaomimimo.com/#/console/balance", status: "", icon: "ProviderIcon-mimo.svg" },
    "doubao":       { name: "Doubao",             color: "#3370FF", logoColor: "#006EFF", dashboard: "https://console.volcengine.com/ark/region:ark+cn-beijing/openManagement?LLM=%7B%7D&advancedActiveKey=subscribe", status: "", icon: "ProviderIcon-doubao.svg" },
    "sakana":       { name: "Sakana AI",          color: "#2975DB", dashboard: "https://console.sakana.ai/billing", status: "", icon: "ProviderIcon-sakana.svg" },
    "abacusai":     { name: "Abacus AI",          color: "#814EE8", dashboard: "https://apps.abacus.ai/chatllm/admin/compute-points-usage", status: "", icon: "ProviderIcon-abacus.svg" },
    "mistral":      { name: "Mistral",            color: "#FF5229", dashboard: "https://admin.mistral.ai/organization/usage", status: "https://status.mistral.ai", icon: "ProviderIcon-mistral.svg" },
    "deepseek":     { name: "DeepSeek",           color: "#4D6BFE", dashboard: "https://platform.deepseek.com/usage", status: "https://status.deepseek.com", icon: "ProviderIcon-deepseek.svg" },
    "deepinfra":    { name: "DeepInfra",          color: "#2A3275", dashboard: "https://deepinfra.com/dash", status: "https://status.deepinfra.com", icon: "ProviderIcon-deepinfra.svg", minCli: "0.45.0" },
    "codebuff":     { name: "Codebuff",           color: "#00FF95", logoColor: "#44FF00", dashboard: "https://www.codebuff.com/usage", status: "", icon: "ProviderIcon-codebuff.svg" },
    "venice":       { name: "Venice",             color: "#3C8FDD", dashboard: "https://venice.ai/settings/api", status: "", icon: "ProviderIcon-venice.svg" },
    "commandcode":  { name: "Command Code",       color: "#8C4EDD", dashboard: "https://commandcode.ai/studio", status: "", icon: "ProviderIcon-commandcode.svg" },
    "qoder":        { name: "Qoder",              color: "#10B981", dashboard: "https://qoder.com/account/usage", status: "", icon: "ProviderIcon-qoder.svg" },
    "stepfun":      { name: "StepFun",            color: "#2196F2", dashboard: "https://platform.stepfun.com/plan-usage", status: "", icon: "ProviderIcon-stepfun.svg" },
    "bedrock":      { name: "AWS Bedrock",        color: "#01A88D", dashboard: "https://console.aws.amazon.com/bedrock", status: "https://health.aws.amazon.com/health/status", icon: "ProviderIcon-bedrock.svg" },
    "grok":         { name: "Grok",               color: "#10A37F", dashboard: "https://grok.com/?_s=usage", status: "https://status.x.ai", icon: "ProviderIcon-grok.svg" },
    "groqcloud":    { name: "Groq",               color: "#F56844", dashboard: "https://console.groq.com/dashboard/usage", status: "https://status.groq.com", icon: "ProviderIcon-groq.svg" },
    "llmproxy":     { name: "LLM Proxy",          color: "#24B47E", dashboard: "", status: "", icon: "ProviderIcon-llmproxy.svg" },
    "litellm":      { name: "LiteLLM",            color: "#4C89F0", dashboard: "", status: "", icon: "ProviderIcon-litellm.svg" },
    "bifrost":      { name: "Bifrost",            color: "#33C09E", dashboard: "", status: "", icon: "ProviderIcon-bifrost.svg", minCli: "0.65.0" },
    "aixy":         { name: "Aixy",               color: "#123650", dashboard: "https://dash.aixy-gateway.com", status: "", icon: "ProviderIcon-aixy.svg", minCli: "0.67.0" },
    "deepgram":     { name: "Deepgram",           color: "#6467F2", dashboard: "https://console.deepgram.com/project/", status: "https://status.deepgram.com", icon: "ProviderIcon-deepgram.svg" },
    "soniox":       { name: "Soniox",             color: "#253772", dashboard: "https://console.soniox.com", status: "https://status.soniox.com", icon: "ProviderIcon-soniox.svg", minCli: "0.80.0" },
    "poe":          { name: "Poe",                color: "#5D5CDE", dashboard: "https://poe.com/api/keys", status: "", icon: "ProviderIcon-poe.svg" },
    "chutes":       { name: "Chutes",             color: "#3184FF", dashboard: "https://chutes.ai", status: "", icon: "ProviderIcon-chutes.svg" },
    "neuralwatt":   { name: "Neuralwatt",         color: "#D55934", dashboard: "https://portal.neuralwatt.com/dashboard", status: "", icon: "ProviderIcon-neuralwatt.svg", minCli: "0.44.0" },
    "helmcode":     { name: "Helmcode",           color: "#4934E1", dashboard: "https://cloud.helmcode.com/dashboard", status: "", icon: "ProviderIcon-helmcode.svg", minCli: "0.64.0" },
    "clawrouter":   { name: "ClawRouter",         color: "#596EF6", dashboard: "https://clawrouter.openclaw.ai/dashboard/access", status: "", icon: "ProviderIcon-clawrouter.svg" },
    "longcat":      { name: "LongCat",            color: "#29E154", dashboard: "https://longcat.chat/platform/", status: "", icon: "ProviderIcon-longcat.svg", minCli: "0.44.0" },
    "sub2api":      { name: "sub2api",            color: "#14B8A6", logoColor: "#2DC6D8", dashboard: "", status: "", icon: "ProviderIcon-sub2api.svg" },
    "wayfinder":    { name: "Wayfinder",          color: "#10A37F", dashboard: "", status: "", icon: "ProviderIcon-wayfinder.svg" },
    "zenmux":       { name: "ZenMux",             color: "#6C5CE7", dashboard: "https://zenmux.ai/platform/management", status: "", icon: "ProviderIcon-zenmux.svg", minCli: "0.44.0" },
    "aiand":        { name: "ai&",                color: "#E25C2B", dashboard: "https://console.aiand.com", status: "", icon: "ProviderIcon-aiand.svg", minCli: "0.45.0" },
    "zoommate":     { name: "ZoomMate",           color: "#0B5CFF", logoColor: "#0B5CFF", dashboard: "https://zoommate.zoom.us/#/?settings=credit-usage", status: "https://www.zoomstatus.com/", icon: "ProviderIcon-zoommate.svg", minCli: "0.46.0" },
    "xai":          { name: "xAI",                color: "#8E8E93", dashboard: "https://console.x.ai", status: "https://status.x.ai", icon: "ProviderIcon-xai.svg" },
    "xapi":         { name: "X API",              color: "#71767B", dashboard: "https://console.x.com", status: "", icon: "ProviderIcon-xapi.svg", minCli: "0.74.0" },
    "notion":       { name: "Notion AI",          color: "#337EA9", dashboard: "https://app.notion.com/", status: "https://status.notion.so/", icon: "ProviderIcon-notion.svg", minCli: "0.47.0" },
    "ibmbob":       { name: "IBM Bob",            color: "#0E61FA", logoColor: "#0E61FA", dashboard: "https://bob.ibm.com", status: "https://status.bob.ibm.com", icon: "ProviderIcon-ibmbob.svg", minCli: "0.49.0" },
    "nous":         { name: "Nous Portal",        color: "#D6A55C", dashboard: "https://portal.nousresearch.com/usage", status: "", icon: "ProviderIcon-nous.svg", minCli: "0.61.0" },
    "muse":         { name: "Muse Code",          color: "#0668E1", dashboard: "https://dev.meta.ai", status: "", icon: "ProviderIcon-muse.svg", minCli: "0.61.0" },
    "coderabbit":   { name: "CodeRabbit",         color: "#FF5C35", dashboard: "https://app.coderabbit.ai", status: "https://status.coderabbit.ai", icon: "ProviderIcon-coderabbit.svg", minCli: "0.61.0" },
    "replicate":    { name: "Replicate",          color: "#000000", dashboard: "https://replicate.com/account/billing", status: "", icon: "ProviderIcon-replicate.svg", minCli: "0.61.0" },
    "huggingface":  { name: "Hugging Face",       color: "#FFD21E", dashboard: "https://huggingface.co/settings/billing", status: "https://status.huggingface.co", icon: "ProviderIcon-huggingface.svg", minCli: "0.61.0" },
    "raycast":      { name: "Raycast",            color: "#FF6363", dashboard: "https://www.raycast.com/settings", status: "", icon: "ProviderIcon-raycast.svg", minCli: "0.67.0" },
    "pi":           { name: "Pi",                 color: "#4D9ABF", dashboard: "https://github.com/earendil-works/pi", status: "", icon: "ProviderIcon-pi.svg", minCli: "0.63.0" },
    "v0":           { name: "v0",                 color: "#111111", dashboard: "https://v0.app/settings/billing", status: "", icon: "ProviderIcon-v0.svg", minCli: "0.64.0" },
    "typesafe":     { name: "TypeSafe",           color: "#111111", dashboard: "https://console.typesafe.ai/usage", status: "", icon: "ProviderIcon-typesafe.svg", minCli: "0.64.0" },
    "hyper":        { name: "Charm Hyper",        color: "#FF60FF", dashboard: "https://hyper.charm.land", status: "", icon: "ProviderIcon-hyper.svg", minCli: "0.65.0" },
    "gitkraken":    { name: "GitKraken AI",       color: "#179287", dashboard: "https://gitkraken.dev/account#ai-usage", status: "", icon: "ProviderIcon-gitkraken.svg", minCli: "0.65.0" },
    "futureagi":    { name: "Future AGI",         color: "#7857FC", logoColor: "#7857FC", dashboard: "https://app.futureagi.com/dashboard/settings/usage-summary", status: "", icon: "ProviderIcon-futureagi.svg", minCli: "0.77.0" },
    "devpass":      { name: "DevPass",            color: "#2563EB", dashboard: "https://devpass.llmgateway.io/dashboard", status: "", icon: "ProviderIcon-devpass.svg", minCli: "0.66.0" },
    "atlascloud":   { name: "Atlas Cloud",        color: "#5975F5", dashboard: "https://www.atlascloud.ai/console", status: "", icon: "ProviderIcon-atlascloud.svg", minCli: "0.66.0" },
    "vercel":       { name: "Vercel AI Gateway",  color: "#FFFFFF", chipColor: "#000000", dashboard: "https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway", status: "", icon: "ProviderIcon-vercel.svg", minCli: "0.66.0" },
    "llmman":       { name: "llmman",             color: "#6CC5B0", dashboard: "", status: "", icon: "ProviderIcon-llmman.svg", minCli: "0.66.0" },
    "xkiro":        { name: "xKiro",              color: "#52C99B", dashboard: "https://xkiro.com", status: "", icon: "ProviderIcon-xkiro.svg", minCli: "0.67.0" },
    "museai":       { name: "Muse (muse.ai)",     color: "#0668E1", dashboard: "https://muse.ai/?settings_tab=general", status: "", icon: "ProviderIcon-museai.svg", minCli: "0.71.0" },
    "lithosai":     { name: "LithosAI",           color: "#6B7280", dashboard: "https://console.lithosai.cloud", status: "", icon: "ProviderIcon-lithosai.svg", minCli: "0.71.0" },
    "workbuddy":    { name: "WorkBuddy",          color: "#0DC8A6", dashboard: "https://www.workbuddy.cn/profile/plans-usage", status: "", icon: "ProviderIcon-workbuddy.svg", minCli: "0.72.0" },
    "tavily":       { name: "Tavily",             color: "#78B0A1", dashboard: "https://app.tavily.com", status: "", icon: "ProviderIcon-tavily.svg", minCli: "0.74.0" },
    "linkup":       { name: "Linkup",             color: "#202020", dashboard: "https://app.linkup.so/organization/billing", status: "", icon: "ProviderIcon-linkup.svg", minCli: "0.74.0" },
    "tinyapi":      { name: "TinyApi",            color: "#F97316", dashboard: "https://tinyapi.rest/dashboard", status: "", icon: "ProviderIcon-tinyapi.svg", minCli: "0.74.0" },
    "exa":          { name: "Exa",                color: "#0143D9", dashboard: "https://dashboard.exa.ai/api-keys", status: "", icon: "ProviderIcon-exa.svg", minCli: "0.74.0" },
    "cosmic":       { name: "Cosmic AI",          color: "#29ABE2", dashboard: "https://app.cosmicjs.com", status: "", icon: "ProviderIcon-cosmic.svg", minCli: "0.74.0" },
    "aerostack":    { name: "Aerostack",          color: "#6366F1", dashboard: "https://app.aerostack.dev/settings/billing", status: "", icon: "ProviderIcon-aerostack.svg", minCli: "0.74.0" },
    "sailresearch": { name: "Sail Research",      color: "#2C4681", dashboard: "https://app.sailresearch.com", status: "", icon: "ProviderIcon-sailresearch.svg", minCli: "0.74.0" },
    "sofya":        { name: "Sofya",              color: "#B0B820", dashboard: "https://sofya.co/dashboard", status: "", icon: "ProviderIcon-sofya.svg", minCli: "0.74.0" },
    "fal":          { name: "fal",                color: "#7C3AED", dashboard: "https://fal.ai/dashboard/billing", status: "", icon: "ProviderIcon-fal.svg", minCli: "0.75.0" },
    "flora":        { name: "FLORA",              color: "#111111", dashboard: "https://app.flora.ai", status: "", icon: "ProviderIcon-flora.svg", minCli: "0.75.0" },
    "parallel":     { name: "Parallel",           color: "#1D1C1A", dashboard: "https://platform.parallel.ai", status: "", icon: "ProviderIcon-parallel.svg", minCli: "0.75.0" },
    "claudeplatform": { name: "Claude Platform",    color: "#CC7C5E", dashboard: "https://platform.claude.com/settings/billing", status: "https://status.claude.com/", icon: "ProviderIcon-claudeplatform.svg", minCli: "0.76.0" },
    "munito":       { name: "Munito",             color: "#702CF6", dashboard: "https://console.munito.ai", status: "", icon: "ProviderIcon-munito.svg", minCli: "0.77.0" },
    "traecn":       { name: "Trae CN",            color: "#4D7CFE", dashboard: "https://www.trae.cn/dashboard#usage", status: "", icon: "ProviderIcon-traecn.svg", minCli: "0.80.0" },
    "chatbox":      { name: "Chatbox AI",         color: "#228BE6", dashboard: "https://chatboxai.app", status: "", icon: "ProviderIcon-chatbox.svg", minCli: "0.81.0" },
    "abliteration": { name: "abliteration.ai",    color: "#1B1B1B", dashboard: "https://abliteration.ai", status: "", icon: "ProviderIcon-abliteration.svg", minCli: "0.81.0" },
    "opendesign":   { name: "OpenDesign",         color: "#202020", dashboard: "https://open-design.ai/cloud/dashboard", status: "", icon: "ProviderIcon-opendesign.svg", minCli: "0.83.0" },
    "siliconflow":  { name: "SiliconFlow",        color: "#6E29F5", dashboard: "https://cloud.siliconflow.cn", status: "", icon: "ProviderIcon-siliconflow.svg", minCli: "0.84.0" },
    "tripo":        { name: "Tripo",              color: "#F8CF00", dashboard: "https://developers.tripo3d.ai/en/billing", status: "https://tripo3d.statuspage.io", icon: "ProviderIcon-tripo.svg", minCli: "0.84.0" },
    "googledeveloper": { name: "Google Developer Program", color: "#5B8DEF", dashboard: "https://me.developers.google.com/benefits", status: "", icon: "ProviderIcon-googledeveloper.svg", minCli: "0.85.0" },
    "trustedrouter": { name: "TrustedRouter",      color: "#A9CDB9", dashboard: "https://trustedrouter.com/console", status: "", icon: "ProviderIcon-trustedrouter.svg", minCli: "0.85.0" },
    "morse":        { name: "Morse",              color: "#44566B", dashboard: "https://console.trymorse.ai", status: "", icon: "ProviderIcon-morse.svg", minCli: "0.86.0" }
}

// Providers whose local logs the `codexbar cost` command can price.
var COST_PROVIDERS = ["claude", "codex"]

// Providers whose rate windows carry a detail such as "$1.80 / $10.00" in
// resetDescription instead of a reset time (usesDetailBackedWindow in their
// upstream descriptors). Like the CLI, their cards say "Resets …" only for a
// reset date and show the description as a detail line (windowDetail).
var DETAIL_BACKED_WINDOWS = [
    "abacusai", "abliteration", "aixy", "bifrost", "chutes", "claudeplatform",
    "deepinfra", "deepseek", "googledeveloper", "kilo", "llmman", "litellm",
    "longcat", "manus", "mimo", "mistral", "morse", "neuralwatt", "perplexity",
    "qoder", "raycast", "trustedrouter", "v0", "warp", "workbuddy"
]

function isDetailBacked(id) {
    return DETAIL_BACKED_WINDOWS.indexOf(id) >= 0
}

// Providers whose usage bars upstream draws in the text color rather than
// the brand color (progressColorStyle: .label in their descriptors): white,
// black or pale brands that would vanish on a light or a dark theme.
var LABEL_COLORED_BARS = ["abliteration", "elevenlabs", "morse", "opendesign", "soniox", "trustedrouter", "vercel"]

// The fill of a provider's usage bars, like upstream's menu card: the brand
// color, the text color for LABEL_COLORED_BARS, and staleColor while the bars
// still show the data from before a failed refresh.
function barColor(id, textColor, retained, staleColor) {
    if (retained === true)
        return staleColor
    return LABEL_COLORED_BARS.indexOf(id) >= 0 ? textColor : meta(id).color
}

// Display names of providers the catalog does not know, such as user plugins
// listed in CodexBar's config.json.
var EXTRA_NAMES = {}

function registerName(id, name) {
    if (PROVIDERS[id] === undefined && typeof name === "string" && name !== "")
        EXTRA_NAMES[id] = name
}

function meta(id) {
    return PROVIDERS[id] || { name: EXTRA_NAMES[id] || id, color: "#888888", dashboard: "", status: "", icon: "" }
}

// A fully colored logo brings its own color and disappears on a chip in the
// same or a nearby shade (upstream brand colors can move while the artwork
// stays). Keep the chip behind such a logo transparent. Themeable logos are
// drawn white, so a near-white brand color gets a darker chip instead.
function logoBackgroundColor(id) {
    var provider = meta(id)
    if (provider.logoColor)
        return "transparent"
    return provider.chipColor || provider.color
}

function orderedIds() {
    return Object.keys(PROVIDERS)
}

// `codexbar usage --json` reports CodexBar's internal provider id, which
// differs from the --provider name for these providers.
var REPORTED_PROVIDER_IDS = {
    "azure-openai": "azureopenai",
    "alibaba-coding-plan": "alibaba",
    "alibaba-token-plan": "alibabatokenplan",
    "qwen-cloud": "qwencloud",
    "abacusai": "abacus",
    "groqcloud": "groq"
}

function reportedProviderId(id) {
    return REPORTED_PROVIDER_IDS[id] || id
}

// The --provider name for an id the CLI reports.
function cliProviderId(reported) {
    for (var id in REPORTED_PROVIDER_IDS) {
        if (REPORTED_PROVIDER_IDS[id] === reported)
            return id
    }
    return reported
}

// Before CodexBar 0.85.0 the CLI did not reject a --provider name it does
// not know (a provider that is newer than the installed CLI, or one removed
// upstream); it reported the providers enabled in its own config instead.
// Keep only the entries of the requested provider. Entries without a
// provider field are kept.
function entriesForProvider(entries, id) {
    if (!Array.isArray(entries))
        return []
    var reported = reportedProviderId(id)
    return entries.filter(function (entry) {
        return entry !== null && typeof entry === "object"
            && (typeof entry.provider !== "string"
                || entry.provider === reported || entry.provider === id)
    })
}

// Since CodexBar 0.85.0 the CLI rejects a --provider name it does not know
// with an argument error ("Error: unknown provider 'x'") in its "cli" entry.
// Other argument errors do not name a provider.
function rejectsProvider(entries) {
    if (!Array.isArray(entries))
        return false
    return entries.some(function (entry) {
        var error = entry !== null && typeof entry === "object" && entry.provider === "cli"
            ? entry.error : null
        return !!error && error.kind === "args" && typeof error.message === "string"
            && /provider/i.test(error.message)
    })
}

// The CLI's own explanation when a usage request fails: the message of the
// provider's error entry, such as a missing login, or of the "cli" entry the
// CLI answers with when it cannot run at all, for example while config.json
// cannot be decoded. Empty when the response holds neither.
function errorForProvider(entries, id) {
    var candidates = entriesForProvider(entries, id).concat(entriesForProvider(entries, "cli"))
    for (var i = 0; i < candidates.length; i++) {
        var error = candidates[i].error
        if (error && typeof error.message === "string" && error.message.trim() !== "")
            return error.message.trim()
    }
    return ""
}

// --- formatting helpers (mirror CodexBar's UsageFormatter) ---

function compactTokens(n) {
    if (n === undefined || n === null) return ""
    var sign = n < 0 ? "-" : ""
    var a = Math.abs(n)
    if (a < 1e3) return sign + Math.round(a)
    var units = [[1e9, "B"], [1e6, "M"], [1e3, "K"]]
    var idx = 0
    while (idx < units.length - 1 && a < units[idx][0]) idx++
    function fmt(v) { return v >= 10 ? String(Math.round(v)) : String(Math.round(v * 10) / 10) }
    var s = fmt(a / units[idx][0])
    // rounding can push across the unit boundary (999500 -> "1000K" -> "1M")
    if (parseFloat(s) >= 1000 && idx > 0) {
        idx--
        s = fmt(a / units[idx][0])
    }
    return sign + s + units[idx][1]
}

function money(v) {
    if (v === undefined || v === null) return ""
    return "$ " + v.toFixed(2)
}

function finite(v) {
    return typeof v === "number" && isFinite(v)
}

// An amount in a cost snapshot's currency: dollars like money(), anything
// else (Codex's "Credits") with its code after the number.
function amountText(amount, currencyCode) {
    if (!finite(amount))
        return ""
    if (!currencyCode || currencyCode === "USD")
        return money(amount)
    return amount.toFixed(2) + " " + currencyCode
}

// Balances a card lists from usage.providerCost, as upstream's per-provider
// cost presentation names them: [{ label, amount, currencyCode }]. A
// balance of zero is listed, a missing one is not.
function costBalances(providerId, cost) {
    if (!cost || typeof cost !== "object")
        return []
    function one(label, amount) {
        return finite(amount) ? [{ label: label, amount: amount, currencyCode: cost.currencyCode }] : []
    }
    switch (providerId) {
    case "claude":
        return one("Extra usage balance", cost.balance)
    case "codex":
        return cost.currencyCode === "Credits" ? one("Extra usage balance", cost.balance) : []
    case "devin":
        return cost.period === "Extra usage balance" ? one("Extra usage", cost.used) : []
    case "litellm":
        return finite(cost.limit) && cost.limit <= 0 ? one(cost.period || "Spend", cost.used) : []
    default:
        return one("Balance", cost.balance)
    }
}

// The detail rows that hold a provider's balance, in the order they are
// tried, as CodexBar 0.87.0's providers name them for the menu bar
// (menuBarBalanceDetailLabels; providers that report nothing but a balance
// default to "Balance").
var BALANCE_DETAIL_LABELS = {
    "abliteration":  ["Balance"],
    "atlascloud":    ["Available balance"],
    "devpass":       ["Cycle remaining"],
    "fal":           ["Credit balance"],
    "flora":         ["Available"],
    "jetbrains":     ["Remaining"],
    "linkup":        ["Credit balance"],
    "lithosai":      ["Balance"],
    "morse":         ["Balance", "Remaining"],
    "notion":        ["Remaining credits"],
    "nous":          ["Total usable", "Top-up credits"],
    "ollama":        ["Credit balance"],
    "openrouter":    ["Remaining"],
    "parallel":      ["Balance"],
    "poe":           ["Balance"],
    "sailresearch":  ["Credit balance"],
    "siliconflow":   ["Balance"],
    "sofya":         ["Available credits"],
    "tinyapi":       ["Available credits"],
    "traecn":        ["Remaining"],
    "tripo":         ["Balance"],
    "trustedrouter": ["Remaining"],
    "vercel":        ["Available balance"],
    "xapi":          ["Balance"],
    "zai":           ["Account balance"]
}

// Providers that may report their balance only in the login method
// ("Balance: $4.98"), which upstream's menu bar reads after the detail rows.
var BALANCE_LOGIN_METHODS = ["poe", "typesafe"]

// The value of the first detail row with one of labels, trying the labels in
// order, or "".
function detailValue(usage, labels) {
    var sections = usage && Array.isArray(usage.details) ? usage.details : []
    for (var i = 0; i < labels.length; i++) {
        for (var s = 0; s < sections.length; s++) {
            var rows = sections[s] && Array.isArray(sections[s].rows) ? sections[s].rows : []
            for (var r = 0; r < rows.length; r++) {
                var row = rows[r]
                if (row && row.label === labels[i] && typeof row.value === "string" && row.value.trim() !== "")
                    return row.value.trim()
            }
        }
    }
    return ""
}

// The rest of text after prefix, without suffix, or "" when text does not
// start with prefix.
function prefixedValue(text, prefix, suffix) {
    var value = typeof text === "string" ? text.trim() : ""
    if (value.indexOf(prefix) !== 0)
        return ""
    value = value.slice(prefix.length).trim()
    if (suffix && value.length >= suffix.length && value.slice(value.length - suffix.length) === suffix)
        value = value.slice(0, value.length - suffix.length).trim()
    return value
}

function loginMethodOf(usage) {
    return usage.loginMethod || (usage.identity ? usage.identity.loginMethod : "") || ""
}

function windowDescription(w) {
    w = usableWindow(w)
    return w && typeof w.resetDescription === "string" ? w.resetDescription.trim() : ""
}

// The balance a provider's panel label shows (#73), or "" when the provider
// reports none: the first balance its card lists (costBalances), written as
// the card writes it, else the balance CodexBar's menu bar finds elsewhere,
// as the CLI writes it.
function panelBalance(providerId, usage) {
    if (!usage)
        return ""
    var balances = costBalances(providerId, usage.providerCost)
    if (balances.length > 0)
        return amountText(balances[0].amount, balances[0].currencyCode)
    switch (providerId) {
    case "deepseek": {
        // "¥12.34 (Paid: ¥10.00 / Granted: ¥2.34)"
        var description = windowDescription(usage.primary)
        if (description.charAt(0) === "$" || description.charAt(0) === "¥")
            return description.split(" ")[0]
        return ""
    }
    case "deepinfra": {
        // "$95.81 available · $3.94 spent this month", "$1.25 owed · …",
        // after "Suspended · " while the account is suspended
        var parts = windowDescription(usage.primary).split(" · ")
        var part = parts.length > 1 ? parts[parts.length - 2].trim() : ""
        if (part.charAt(0) !== "$")
            return ""
        return (part.indexOf(" owed") >= 0 ? "-" : "") + part.split(" ")[0]
    }
    case "moonshot":
        // "Balance: $49.58 · $0.42 in deficit"
        return prefixedValue(loginMethodOf(usage), "Balance:", "").split("·")[0].trim()
    case "mistral":
        return prefixedValue(loginMethodOf(usage), "API spend:", " this month")
    case "opencodego": {
        var cost = usage.providerCost
        return cost && cost.period === "Zen balance" ? amountText(cost.used, cost.currencyCode) : ""
    }
    case "mimo":
    case "hyper":
        // "¥12.34 (Paid: ¥10.00 / Granted: ¥2.34)"
        return detailValue(usage, ["Balance"]).split(" (Paid:")[0]
    }
    var fromDetails = detailValue(usage, BALANCE_DETAIL_LABELS[providerId] || [])
    if (fromDetails !== "")
        return fromDetails
    if (BALANCE_LOGIN_METHODS.indexOf(providerId) >= 0)
        return prefixedValue(loginMethodOf(usage), "Balance:", "")
    return ""
}

// Whether a provider's label shows its balance rather than the percentage of
// its window unless an override says otherwise: the only window of DeepSeek
// and of DeepInfra stands for the balance, so its percentage says little
// (upstream's menu bar shows the balance there too).
function balanceReplacesPercent(providerId) {
    return providerId === "deepseek" || providerId === "deepinfra"
}

// Whether a card without a usable primary window shows the generic
// "Cost: used / limit" line; balance-only snapshots do not.
function showsCostFallback(providerId, cost) {
    if (!cost || typeof cost !== "object")
        return false
    var empty = cost.used === 0 && cost.limit === 0
    switch (providerId) {
    case "codex":
        return cost.currencyCode !== "Credits" || !empty
    case "devin":
        return cost.period !== "Extra usage balance"
    case "litellm":
        return !(finite(cost.limit) && cost.limit <= 0)
    default:
        return !(empty && finite(cost.balance))
    }
}

// Reset state for the QML presentation layer. The CLI's resetDescription is
// external text and is returned verbatim; all other text is localized in QML.
// Falls back to the CLI's resetDescription when no exact timestamp exists,
// except for detail-backed windows, whose description is no reset time.
function resetState(win, nowMs, detailBacked) {
    if (!win) return { kind: "none" }
    if (win.resetsAt) {
        var t = Date.parse(win.resetsAt)
        if (!isNaN(t)) {
            var s = Math.floor((t - nowMs) / 1000)
            if (s <= 0) return { kind: "now" }
            return { kind: "duration", seconds: s }
        }
    }
    if (detailBacked === true)
        return { kind: "none" }
    if (win.resetDescription) {
        var desc = win.resetDescription.trim()
        return {
            kind: "external",
            text: desc,
            prefixReset: desc.toLowerCase().indexOf("reset") !== 0
        }
    }
    return { kind: "none" }
}

// The detail line of a detail-backed provider's window, such as
// "$1.80 / $10.00" (CLIRenderer's detailLineForDetailBackedWindow).
function windowDetail(win, providerId) {
    if (!win || !isDetailBacked(providerId) || typeof win.resetDescription !== "string")
        return ""
    return win.resetDescription.trim()
}

function durationState(s) {
    // Round remaining time UP to whole minutes and drop zero sub-units,
    // matching the upstream UsageFormatter.
    var totalMin = Math.max(1, Math.ceil(s / 60))
    var d = Math.floor(totalMin / 1440)
    var h = Math.floor((totalMin % 1440) / 60)
    var m = totalMin % 60
    return { days: d, hours: h, minutes: m }
}

function updatedState(isoDate, nowMs) {
    if (!isoDate) return { kind: "none" }
    var t = Date.parse(isoDate)
    if (isNaN(t)) return { kind: "none" }
    // clamp future timestamps (clock skew) to "just now"
    var s = Math.max(0, Math.floor((nowMs - t) / 1000))
    if (s < 90) return { kind: "justNow" }
    if (s < 3600) return { kind: "minutes", value: Math.floor(s / 60) }
    if (s < 86400) return { kind: "hours", value: Math.floor(s / 3600) }
    return { kind: "days", value: Math.floor(s / 86400) }
}

// Why a provider's numbers may be out of date, for the panel's warning
// emblem and the tooltip (#74): the CLI's error when its last refresh failed,
// else the age of data fetched longer than maxAgeMs ago. null while the data
// is current, and before the provider's first answer, so starting up shows no
// warning. data is the provider's entry in the widget's usageData.
function staleReasonState(data, maxAgeMs, nowMs) {
    if (!data || !data.fetchedAt)
        return null
    if (typeof data.error === "string" && data.error.trim() !== "")
        return { kind: "external", text: data.error.trim() }
    if (nowMs - data.fetchedAt > maxAgeMs)
        return { kind: "age", state: updatedState(new Date(data.fetchedAt).toISOString(), nowMs) }
    return null
}

// --- rate-window helpers (synthetic placeholders, unknown usage) ---

// The CLI marks windows it invented as isSyntheticPlaceholder; treat those
// as absent everywhere.
function usableWindow(w) {
    if (!w) return null
    if (w.isSyntheticPlaceholder === true) return null
    return w
}

// Extra rate windows report unknown usage on the named entry rather than on
// its window; carry it over so the window helpers treat it as unknown.
function namedWindow(ew) {
    var w = ew ? usableWindow(ew.window) : null
    if (!w || ew.usageKnown !== false)
        return w
    return Object.assign({}, w, { usageKnown: false })
}

// The usable { id, title } entries of a list, trimmed, one per id.
function windowOptions(list) {
    var out = []
    var seen = {}
    for (var i = 0; i < list.length; i++) {
        var item = list[i]
        if (!item || typeof item.id !== "string" || typeof item.title !== "string")
            continue
        var id = item.id.trim()
        var title = item.title.trim()
        if (id === "" || title === "" || seen[id])
            continue
        seen[id] = true
        out.push({ id: id, title: title })
    }
    return out
}

// The named extra rate windows a provider reports a value for, as
// [{ id, title }]. Like CodexBar's layout editor it leaves out windows of
// unknown usage and synthetic placeholders, which could only show "–".
function extraWindowOptions(usage) {
    var extras = usage && Array.isArray(usage.extraRateWindows) ? usage.extraRateWindows : []
    return windowOptions(extras.filter(function (ew) {
        return remainingPick(namedWindow(ew)) !== null
    }))
}

// What the percentage window picker offers besides the automatic choices:
// the reported windows, plus a saved one the provider does not report right
// now, named after its id as CodexBar does for Antigravity ("gemini weekly").
function pinnableWindows(reported, savedSource) {
    var out = windowOptions(Array.isArray(reported) ? reported : [])
    var saved = typeof savedSource === "string" ? savedSource.trim() : ""
    if (isNamedWindowSource(saved) && !out.some(function (w) { return w.id === saved }))
        out.push({ id: saved, title: saved.replace(ANTIGRAVITY_SUMMARY_PREFIX, "").replace(/-/g, " ") })
    return out
}

function parseDiscoveredWindows(rawJson) {
    var map = {}
    if (typeof rawJson !== "string" || rawJson.trim() === "")
        return map
    var decoded = null
    try {
        decoded = JSON.parse(rawJson)
    } catch (e) {
        return map
    }
    if (decoded === null || typeof decoded !== "object" || Array.isArray(decoded))
        return map
    var ids = Object.keys(decoded)
    for (var i = 0; i < ids.length; i++) {
        var items = Array.isArray(decoded[ids[i]]) ? windowOptions(decoded[ids[i]]) : []
        if (ids[i] !== "" && items.length > 0)
            map[ids[i]] = items
    }
    return map
}

// Update one provider's discovered windows. When enabledProviderIds is given,
// entries for providers that are no longer enabled are pruned as well.
function mergeDiscoveredWindows(rawJson, providerId, usage, enabledProviderIds) {
    var map = parseDiscoveredWindows(rawJson)
    var enabled = Array.isArray(enabledProviderIds) ? enabledProviderIds : null
    if (enabled !== null) {
        var existing = Object.keys(map)
        for (var e = 0; e < existing.length; e++) {
            if (enabled.indexOf(existing[e]) < 0)
                delete map[existing[e]]
        }
    }
    if (typeof providerId === "string" && providerId !== ""
            && (enabled === null || enabled.indexOf(providerId) >= 0)) {
        var options = extraWindowOptions(usage)
        if (options.length > 0)
            map[providerId] = options
        else
            delete map[providerId]
    }
    var out = {}
    var ids = Object.keys(map).sort()
    for (var i = 0; i < ids.length; i++)
        out[ids[i]] = map[ids[i]]
    return JSON.stringify(out)
}

function discoveredWindowsFor(rawJson, providerId) {
    if (typeof providerId !== "string" || providerId === "")
        return []
    var map = parseDiscoveredWindows(rawJson)
    return map[providerId] || []
}

// The Kimi endpoint omits `windowMinutes` for its weekly window. Treat slots
// as transport fields rather than as semantic names: providers may return
// rate windows in either order.
function effectiveWindowMinutes(w, providerId, slot) {
    if (!w) return 0
    var minutes = Number(w.windowMinutes)
    if (isFinite(minutes) && minutes > 0) return minutes

    var description = String(w.resetDescription || "").toLowerCase()
    if (/per\s*5\s*hours?|5\s*h(?:ours?)?/.test(description)) return 300
    if (providerId === "kimi" && slot === "primary") return 10080
    return 0
}

function windowFor(usage, providerId, wantedMinutes) {
    if (!usage) return null
    if (providerId === "antigravity")
        return antigravityWindowFor(usage, wantedMinutes)
    var slots = ["primary", "secondary", "tertiary"]
    for (var i = 0; i < slots.length; i++) {
        var w = usableWindow(usage[slots[i]])
        if (w && effectiveWindowMinutes(w, providerId, slots[i]) === wantedMinutes)
            return w
    }
    // Preserve the legacy slot contract for other providers whose API payloads
    // do not include a window duration. Kimi is the only known inverted pair.
    if (providerId !== "kimi") {
        if (wantedMinutes === 300) return usableWindow(usage.primary)
        if (wantedMinutes === 10080) return usableWindow(usage.secondary)
    }
    return null
}

// Antigravity reports its quota per model family. The quota summary arrives
// as named extra windows (Gemini / Claude-GPT, 5-hour / weekly), while
// primary and secondary only repeat the most constrained bucket of each
// family, so neither slot means "session" or "weekly". Like CodexBarCore's
// Antigravity presentation, pick the most constrained known bucket with the
// wanted cadence. Local reports without a summary carry no cadence at all.
var ANTIGRAVITY_SUMMARY_PREFIX = "antigravity-quota-summary-"

function antigravitySummaryWindows(usage) {
    var extras = usage && usage.extraRateWindows ? usage.extraRateWindows : []
    return extras.filter(function (ew) {
        return ew && typeof ew.id === "string"
            && ew.id.indexOf(ANTIGRAVITY_SUMMARY_PREFIX) === 0
    })
}

function antigravityWindowFor(usage, wantedMinutes) {
    var summary = antigravitySummaryWindows(usage)
    var candidates = summary.length > 0
        ? summary.map(namedWindow)
        : [usage.primary, usage.secondary, usage.tertiary].map(usableWindow)
    var best = null
    for (var i = 0; i < candidates.length; i++) {
        var w = candidates[i]
        if (!windowUsageKnown(w) || Number(w.windowMinutes) !== wantedMinutes)
            continue
        if (best === null || Number(w.usedPercent) > Number(best.usedPercent))
            best = w
    }
    return best
}

// Usage is known when a window reports a finite usedPercent and does not
// say otherwise; null, NaN or a string are no reading.
function windowUsageKnown(w) {
    return !!w && w.usageKnown !== false && typeof w.usedPercent === "number"
        && isFinite(w.usedPercent)
}

// Time until the reset of the window behind a panel percentage. `kind` is
// "duration" with seconds, or "none" when there is no future reset time.
function panelCountdownState(pick, nowMs) {
    if (!pick || !pick.window || !pick.window.resetsAt)
        return { kind: "none" }
    var t = Date.parse(pick.window.resetsAt)
    if (isNaN(t) || t - nowMs < 1000)
        return { kind: "none" }
    return { kind: "duration", seconds: Math.floor((t - nowMs) / 1000) }
}

function remainingPick(w) {
    return windowUsageKnown(w) ? { window: w, remaining: 100 - normalizedPercent(w.usedPercent) } : null
}

function isMonthly(minutes) {
    return minutes >= 40000 && minutes <= 46000
}

// Whether a percentage source names one provider's extra rate window rather
// than one of the automatic choices.
function isNamedWindowSource(source) {
    return typeof source === "string" && source !== ""
        && source !== "session" && source !== "weekly" && source !== "lowest"
}

// The window behind a panel percentage and its remaining percent, or null.
// A named source only matches its extra rate window; when it is missing or
// its usage is unknown the result is null (shown as "–"), never a fallback to
// another window. Otherwise source is "session" or "weekly" (each falls back
// to the other) or "lowest", which also weighs monthly windows and usable
// extra windows such as model-scoped weekly limits, since any of them can run
// out first.
function panelWindow(usage, providerId, source) {
    if (!usage)
        return null
    if (isNamedWindowSource(source)) {
        var namedExtras = usage.extraRateWindows || []
        for (var k = 0; k < namedExtras.length; k++) {
            if (namedExtras[k] && namedExtras[k].id === source)
                return remainingPick(namedWindow(namedExtras[k]))
        }
        return null
    }
    var session = remainingPick(windowFor(usage, providerId, 300))
    var weekly = remainingPick(windowFor(usage, providerId, 10080))
    if (source === "weekly")
        return weekly || session
    if (source !== "lowest")
        return session || weekly
    var picks = [session, weekly]
    var slots = ["primary", "secondary", "tertiary"]
    for (var s = 0; s < slots.length; s++) {
        var w = usableWindow(usage[slots[s]])
        if (w && isMonthly(effectiveWindowMinutes(w, providerId, slots[s])))
            picks.push(remainingPick(w))
    }
    var extras = usage.extraRateWindows || []
    for (var i = 0; i < extras.length; i++)
        picks.push(remainingPick(namedWindow(extras[i])))
    var lowest = null
    for (var j = 0; j < picks.length; j++) {
        if (picks[j] && (lowest === null || picks[j].remaining < lowest.remaining))
            lowest = picks[j]
    }
    return lowest
}

function normalizedPercent(value) {
    var n = Number(value)
    if (!isFinite(n)) return 0
    return Math.max(0, Math.min(100, Math.round(n)))
}

function windowUsedText(w) {
    return windowUsageKnown(w) ? String(normalizedPercent(w.usedPercent)) : "–"
}

function windowRemainingText(w) {
    return windowUsageKnown(w) ? String(100 - normalizedPercent(w.usedPercent)) : "–"
}

function windowBarPercent(w) {
    return windowUsageKnown(w) ? normalizedPercent(w.usedPercent) : 0
}

// Bar fill under CodexBar's "Usage bars fill" preference (usageBarsShowUsed):
// remaining quota by default, used quota when showUsed is set.
function windowBarFill(w, showUsed) {
    if (!windowUsageKnown(w))
        return 0
    var used = normalizedPercent(w.usedPercent)
    return showUsed ? used : 100 - used
}

// The CLI's pace payload for a rate-window slot, or null. CodexBar computes
// it per slot (`pace.primary`, `.secondary`, `.tertiary`) for every window
// the provider's descriptor paces: session, weekly and monthly alike.
function slotPace(entry, slot) {
    var pace = entry && entry.pace && typeof entry.pace === "object" ? entry.pace[slot] : null
    return pace && typeof pace === "object" ? pace : null
}

// CodexBar's pace stages (UsagePace.Stage) and how its summary words them.
var PACE_STAGES = {
    onTrack: "onPace",
    slightlyAhead: "deficit", ahead: "deficit", farAhead: "deficit",
    slightlyBehind: "reserve", behind: "reserve", farBehind: "reserve",
}

// The CLI's pace payload as states for QML to word, or null when it holds
// something this version cannot word; the CLI's summary is shown then. Two
// things are only in that summary ("left | Expected N% used | right"): a
// session window is "Projected empty" where others "run out", and Codex may
// get a headroom hint at the end.
function structuredPace(pace) {
    if (!pace || typeof pace !== "object" || typeof pace.deltaPercent !== "number"
            || !isFinite(pace.deltaPercent))
        return null
    var stage = PACE_STAGES[pace.stage]
    if (typeof stage !== "string")
        return null
    var left = { kind: stage }
    if (stage !== "onPace")
        left.percent = Math.round(Math.abs(pace.deltaPercent))

    var parts = typeof pace.summary === "string"
        ? pace.summary.split("|").map(function (p) { return p.trim() }) : []
    var right = null
    if (pace.willLastToReset === true) {
        right = { kind: "lastsUntilReset" }
    } else if (typeof pace.etaSeconds === "number" && isFinite(pace.etaSeconds)) {
        if (pace.etaSeconds < 1)
            return null
        var session = parts.length > 2 && parts[2].indexOf("Projected empty") === 0
        right = { kind: session ? "projectedEmptyIn" : "runsOutIn", seconds: pace.etaSeconds }
    }
    var state = { kind: "local", left: left, right: right }
    var rest = parts.slice(right === null ? 2 : 3)
    if (rest.length > 0) {
        var headroom = right !== null && rest.length === 1
            ? /^([\d.]+)× headroom$/.exec(rest[0]) : null
        if (headroom === null)
            return null
        state.headroom = headroom[1]
    }
    return state
}

// Pace state for the QML presentation layer. A structured CLI payload wins.
// For older CLI versions, the summary is retained as external payload instead
// of being parsed into translated labels; its legacy "Expected" segment is
// filtered away so the existing English presentation stays unchanged.
function paceState(pace, win, windowMinutes, nowMs, providerId) {
    var structured = structuredPace(pace)
    if (structured)
        return structured
    if (pace && typeof pace.summary === "string") {
        var parts = pace.summary.split("|").map(function (p) { return p.trim() })
        var keep = parts.filter(function (p) { return p.indexOf("Expected") !== 0 })
        if (keep.length > 0)
            return { kind: "external", text: keep.join(" · ") }
    }
    if (!(windowMinutes > 0) || !windowUsageKnown(win) || !win.resetsAt)
        return { kind: "none" }

    var resetMs = Date.parse(win.resetsAt)
    var durationMs = windowMinutes * 60 * 1000
    var timeUntilReset = resetMs - nowMs
    if (isNaN(resetMs) || timeUntilReset <= 0 || timeUntilReset > durationMs)
        return { kind: "none" }

    var elapsed = Math.max(0, Math.min(durationMs, durationMs - timeUntilReset))
    var actual = Math.max(0, Math.min(100, Number(win.usedPercent)))
    if (elapsed === 0 && actual > 0)
        return { kind: "none" }
    var expected = (elapsed / durationMs) * 100
    // CodexBarCore hides pace until enough of the window has elapsed.
    if (expected < 3 && actual < 100)
        return { kind: "none" }
    var delta = actual - expected
    var deltaDisplay = Math.round(Math.abs(delta))
    var left = (Math.abs(delta) <= 2 || deltaDisplay === 0)
        ? { kind: "onPace" }
        : { kind: delta > 0 ? "deficit" : "reserve", percent: deltaDisplay }

    var right = null
    if (actual >= 100) {
        right = { kind: "runsOutNow" }
    } else if (elapsed > 0 && actual > 0) {
        var etaMs = (100 - actual) / (actual / elapsed)
        right = etaMs >= timeUntilReset ? { kind: "lastsUntilReset" }
                                        : { kind: "runsOutIn", seconds: Math.ceil(etaMs / 1000) }
    } else if (elapsed > 0 && actual === 0) {
        right = { kind: "lastsUntilReset" }
    }
    return { kind: "local", left: left, right: right }
}

function titleState(kind, text) {
    if (typeof text === "string" && text !== "")
        return { kind: "external", text: text }
    return { kind: kind }
}

// Section title state for a rate window; QML translates the stable own labels.
function windowTitleState(windowMinutes, fallbackKind) {
    if (windowMinutes === 300) return titleState("session", "")
    if (windowMinutes === 10080) return titleState("weekly", "")
    if (isMonthly(windowMinutes)) return titleState("monthly", "")
    return { kind: fallbackKind }
}

// Whether the merged panel meter is stale. It shows, for each of `sources`,
// the lowest remaining value of the merged providers, so it is stale when
// one of those values comes from a stale provider, and without any value
// when every provider is stale. pickOf(provider, source) is the provider's
// panel pick, staleOf(provider) its staleness.
function mergedStale(providers, sources, pickOf, staleOf) {
    var shown = []
    for (var s = 0; s < sources.length; s++) {
        var lowest = null
        var provider = ""
        for (var i = 0; i < providers.length; i++) {
            var pick = pickOf(providers[i], sources[s])
            if (pick && (lowest === null || pick.remaining < lowest.remaining)) {
                lowest = pick
                provider = providers[i]
            }
        }
        if (provider !== "" && shown.indexOf(provider) < 0)
            shown.push(provider)
    }
    if (shown.length > 0)
        return shown.some(function (p) { return staleOf(p) })
    return providers.every(function (p) { return staleOf(p) })
}

// Rate-window slots the provider card lists. With an Antigravity quota
// summary every bucket already arrives as a titled extra window, so the
// repeated family slots are skipped and each quota is listed once.
function cardSlots(usage, providerId) {
    if (providerId === "antigravity" && antigravitySummaryWindows(usage).length > 0)
        return []
    return ["primary", "secondary", "tertiary"]
}

// The name CodexBar gives a slot's window, from the `rateWindowLabels` the
// CLI reports next to the usage (CodexBar 0.65 and newer): Copilot's
// "Premium" and "Chat", Gemini's "Pro", "Flash" and "Flash Lite", or "Limit"
// for TrustedRouter's key limit. "" when there is none. A provider without a
// name for its third window gets the generic "Sonnet" there, which upstream
// does not show; only Claude's third window is Sonnet.
function windowLabel(labels, slot, providerId) {
    var label = labels !== null && typeof labels === "object" ? labels[slot] : null
    if (typeof label !== "string")
        return ""
    label = label.trim()
    if (slot === "tertiary" && label === "Sonnet" && providerId !== "claude")
        return ""
    return label
}

// Card title state for a slot window: CodexBar's own name for it
// (windowLabel), else one from its duration or slot. Antigravity's slots are
// model families (CodexBarCore's session/weekly labels for it), not time
// windows.
function slotTitleState(providerId, slot, windowMinutes, label) {
    if (typeof label === "string" && label !== "")
        return titleState("external", label)
    if (providerId === "antigravity") {
        if (slot === "primary") return titleState("antigravityGemini", "")
        if (slot === "secondary") return titleState("antigravityClaudeGpt", "")
    }
    var fallbackKind = slot === "primary" ? "session"
                 : slot === "secondary" ? "weekly" : "monthly"
    return windowTitleState(windowMinutes, fallbackKind)
}

// Extra windows already carry titles from the CLI; show those as sent.
function extraTitleState(title) {
    return titleState("extra", title)
}

// The windows notifications watch, as the card lists them: [{ key, label,
// remaining, resetsAt }] for every window with a known reading. labels are
// the entry's rateWindowLabels.
function notificationWindows(usage, providerId, labels) {
    var out = []
    if (!usage)
        return out
    var slots = cardSlots(usage, providerId)
    for (var i = 0; i < slots.length; i++) {
        var w = usableWindow(usage[slots[i]])
        if (!windowUsageKnown(w))
            continue
        out.push({
            key: slots[i],
            label: slotTitleState(providerId, slots[i],
                                  effectiveWindowMinutes(w, providerId, slots[i]),
                                  windowLabel(labels, slots[i], providerId)),
            remaining: 100 - normalizedPercent(w.usedPercent),
            resetsAt: typeof w.resetsAt === "string" ? w.resetsAt : ""
        })
    }
    var extras = usage.extraRateWindows || []
    for (var j = 0; j < extras.length; j++) {
        var ew = namedWindow(extras[j])
        if (!windowUsageKnown(ew))
            continue
        out.push({
            key: "extra:" + (extras[j].id || extras[j].title || j),
            label: extraTitleState(extras[j].title),
            remaining: 100 - normalizedPercent(ew.usedPercent),
            resetsAt: typeof ew.resetsAt === "string" ? ew.resetsAt : ""
        })
    }
    return out
}

// Plan text like the original card's top-right label
function planText(entry) {
    if (!entry || !entry.usage) return ""
    var lm = entry.usage.loginMethod || (entry.usage.identity ? entry.usage.identity.loginMethod : "")
    if (!lm) return ""
    var map = {
        "prolite": "Pro 5x", "pro": "Pro", "plus": "Plus", "free": "Free",
        "team": "Team", "business": "Business", "enterprise": "Enterprise", "edu": "Edu",
        "max": "Max", "max5x": "Max 5x", "max20x": "Max 20x", "apikey": "API key"
    }
    return map[lm] || (lm.charAt(0).toUpperCase() + lm.slice(1))
}

function statusColor(indicator) {
    switch (indicator) {
    case "none": return "#2BB673"
    case "minor": return "#F5A623"
    case "major": return "#F57C23"
    case "critical": return "#E0443E"
    default: return "#999999"
    }
}
