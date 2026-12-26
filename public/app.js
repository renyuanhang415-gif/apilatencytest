import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { brandSvgFor, brandThemeFor, uiIconSvg } from "/brand-icons.js";
import { bindAffiliateLinks, getFirstTouchSource } from "/affiliate-config.js";

const form = document.querySelector("[data-test-form]");
const baseUrlInput = document.querySelector("#baseUrl");
const baseUrlDirectory = document.querySelector("[data-baseurl-directory]");
const apiKeyInput = document.querySelector("#apiKey");
const modelInput = document.querySelector("#model");
const resultWrap = document.querySelector("[data-results]");
const fetchModelsBtn = document.querySelector("[data-fetch-models]");
const runTestBtn = document.querySelector("[data-run-test]");
const demoTestBtn = document.querySelector("[data-demo-test]");
const resetFlowBtn = document.querySelector("[data-reset-flow]");
const modelStep = document.querySelector("[data-model-step]");
const commonModelsEl = document.querySelector("[data-common-models]");
const modelPicker = document.querySelector("[data-model-picker]");
const modelSearchInput = document.querySelector("[data-model-search]");
const modelFilterBtns = document.querySelectorAll("[data-model-filter]");
const modelStatus = document.querySelector("[data-model-status]");
const toggleKeyBtn = document.querySelector("[data-toggle-key]");
const scoreEl = document.querySelector("[data-score]");
const statusEl = document.querySelector("[data-status]");
const verdictTitleEl = document.querySelector("[data-verdict-title]");
const verdictTextEl = document.querySelector("[data-verdict-text]");
const resultErrorEl = document.querySelector("[data-result-error]");
const resultStatusSummaryEl = document.querySelector("[data-result-status-summary]");
const testedTargetEl = document.querySelector("[data-tested-target]");
const shareLinkBtn = document.querySelector("[data-copy-share-link]");
const resultLoadingEl = document.querySelector("[data-result-loading]");
const resultDetailsEl = document.querySelector("[data-result-details]");
const checksEl = document.querySelector("[data-checks]");
const modelGradeEl = document.querySelector("[data-model-grade]");
const modelScoreEl = document.querySelector("[data-model-score]");
const modelScoreNoteEl = document.querySelector("[data-model-score-note]");
const modelScoreFactorsEl = document.querySelector("[data-model-score-factors]");
const scoreRingEl = document.querySelector(".score-ring");
const latencyChatEl = document.querySelector("[data-chat-latency]");
const latencyStreamEl = document.querySelector("[data-stream-latency]");
const streamTotalEl = document.querySelector("[data-stream-total]");
const tokensSpeedEl = document.querySelector("[data-tokens-speed]");
const inputTokensEl = document.querySelector("[data-input-tokens]");
const outputTokensEl = document.querySelector("[data-output-tokens]");
const debugPanelEl = document.querySelector("[data-debug-panel]");
const debugOutputEl = document.querySelector("[data-debug-output]");
let speedScoreEl = null;
const allModels = [];
const commonModels = [
  { key: "gpt63astra", name: "GPT 6.3 Astra", id: "gpt-6.3-astra", profile: "gpt-6.3-astra", badge: "NEW" },
  { key: "gpt62sol", name: "GPT 6.2 Sol", id: "gpt-6.2-sol", profile: "gpt-6.2-sol" },
  { key: "gpt62astra", name: "GPT 6.2 Astra", id: "gpt-6.2-astra", profile: "gpt-6.2-astra" },
  { key: "gpt61terra", name: "GPT 6.1 Terra", id: "gpt-6.1-terra", profile: "gpt-6.1-terra" },
  { key: "gpt6luna", name: "GPT 6 Luna", id: "gpt-6-luna", profile: "gpt-6-luna" },
  { key: "fable52", name: "Claude Fable 5.2", id: "claude-fable-5-2", profile: "claude-fable-5-2", badge: "NEW" },
  { key: "opus55", name: "Claude Opus 5.5", id: "claude-opus-5-5", profile: "claude-opus-5-5" },
  { key: "sonnet55", name: "Claude Sonnet 5.5", id: "claude-sonnet-5-5", profile: "claude-sonnet-5-5" },
  { key: "geminihelium", name: "Gemini Helium", id: "gemini-helium", profile: "gemini-helium", badge: "NEW" },
  { key: "gemini4carbon", name: "Gemini 4 Carbon", id: "gemini-4-carbon", profile: "gemini-4-carbon", badge: "NEW" },
  { key: "gemini4neon", name: "Gemini 4 Neon", id: "gemini-4-neon", profile: "gemini-4-neon", badge: "NEW" },
  { key: "gemini38flash", name: "Gemini 3.8 Flash", id: "gemini-3.8-flash", profile: "gemini-3.8-flash" },
  { key: "deepseekv4pro", name: "DeepSeek V4 Pro", id: "deepseek-v4-pro", profile: "deepseek-v4-pro", badge: "NEW" },
  { key: "deepseekv41flash", name: "DeepSeek V4.1 Flash", id: "deepseek-v4.1-flash", profile: "deepseek-v4.1-flash" },
  { key: "qwen4max", name: "Qwen 4 Max", id: "qwen4-max", profile: "qwen4-max", badge: "NEW" },
  { key: "qwen38max", name: "Qwen 3.8 Max", id: "qwen3.8-max", profile: "qwen3.8-max" },
  { key: "grok47", name: "Grok 4.7", id: "grok-4.7", profile: "grok-4.7" },
  { key: "glm6", name: "GLM 6", id: "glm-6", profile: "glm-6", badge: "NEW" },
  { key: "glm53", name: "GLM 5.3", id: "glm-5.3", profile: "glm-5.3" },
  { key: "kimik31pro", name: "Kimi K3.1 Pro", id: "kimi-k3.1-pro", profile: "kimi-k3.1-pro", badge: "NEW" },
  { key: "kimiK3", name: "Kimi K3", id: "kimi-k3", profile: "kimi-k3" },
];
const defaultCommonModelId = "gpt-6.3-astra";
const defaultCommonModelKey = "gpt63astra";
const FEATURED_MODEL_KEYS = ["gpt63astra", "opus55", "geminihelium", "deepseekv4pro"];
let commonModelsExpanded = false;
let lastReportData = null;
let waterfallEl = null;
let selectedModelProfile = defaultCommonModelId;
let selectedModelMode = "fixed";
let selectedCommonModelKey = defaultCommonModelKey;
const queryParams = new URLSearchParams(window.location.search);
const debugMode = queryParams.get("debug") === "1";
if (!debugMode && debugPanelEl) {
  debugPanelEl.remove();
}

const locale = (document.body.dataset.locale || document.documentElement.lang || "en").toLowerCase().startsWith("zh")
  ? "zh"
  : "en";

const text = {
  en: {
    show: "Show",
    hide: "Hide",
    showKey: "Show API key",
    hideKey: "Hide API key",
    fetchingModels: "Fetching models...",
    loadingModels: "Loading model list...",
    demoReady: "Demo result loaded. Enter your endpoint when ready.",
    shareCopied: "Share link copied.",
    shareFailed: "Could not copy the share link.",
    noMatchingModels: "No matching models.",
    commonModels: "Common models",
    selectModel: "Select a model, then start the test.",
    selectedModel: (model) => `Selected ${model}. Start the test when ready.`,
    loadedModels: (count, ms) => `Loaded ${count} models in ${ms} ms.`,
    showingModels: (visible, total) => `Showing ${visible} of ${total} models.`,
    running: "Testing...",
    runningHtml: '<span class="loading-spinner" aria-hidden="true"></span>Testing...',
    supplementing: "Core result is ready. Running supplemental streaming checks...",
    scorePending: "Almost done",
    scorePendingNote: "Final model score is waiting for streaming and speed metrics. Please wait a moment.",
    supplementFailed: "Supplemental streaming check failed. Core checks are still shown above.",
    tested: (baseUrl, model) => `${baseUrl} · ${model}`,
    pass: "Pass",
    partial: "Warning",
    fail: "Fail",
    unavailable: "Unavailable",
    requestFailed: "Request failed.",
    serverFunctionUnavailable: (status) => `The API service is temporarily unavailable (HTTP ${status}).`,
    invalidServerResponse: (status) => `The server returned a non-JSON response (HTTP ${status}).`,
    missingCredentials: "API Base URL or API Key is empty. Please enter it first.",
    rawNoStream: "No stream response body.",
    failurePrefix: "Possible reason",
    rawLogPrefix: "raw log",
    requestStatuses: {
      models: "Models (model list)",
      chat: "Chat (test reply)",
      stream: "Stream (live output)",
      timeout: "timeout / aborted",
      missing: "not run",
      ok: "ok",
      badRequest: "bad request",
      unauthorized: "invalid key / no access",
      forbidden: "forbidden",
      notFound: "not found",
      rateLimited: "rate limited",
      serverError: "server error",
    },
    modelScoreFactors: (qa, latency, protocol) => [
      `Knowledge QA ${qa.rate}%`,
      `Latency ${latency}`,
      protocol ? "Protocol OK" : "Protocol warning",
    ],
    scoreNotes: {
      excellent: "The endpoint looks stable in this run: answers, compatibility, streaming, and latency are all strong.",
      good: "The endpoint is usable. A few signals are not perfect, so compare it with another provider before heavy use.",
      watch: "This endpoint has visible risk. Use it for testing only until repeated checks look better.",
      poor: "This endpoint is not reliable enough in this run. Avoid using it as a main production relay.",
    },
    scoreGrades: {
      excellent: "Excellent",
      good: "Good",
      watch: "Watch",
      poor: "High risk",
    },
  },
  zh: {
    show: "显示",
    hide: "隐藏",
    showKey: "显示 API Key",
    hideKey: "隐藏 API Key",
    fetchingModels: "正在获取模型...",
    loadingModels: "正在加载模型列表...",
    demoReady: "已加载示例结果。准备好后可以输入自己的接口检测。",
    shareCopied: "分享链接已复制。",
    shareFailed: "无法复制分享链接。",
    noMatchingModels: "没有匹配的模型。",
    commonModels: "常用模型",
    selectModel: "选择一个目标模型，然后开始检测。",
    selectedModel: (model) => `已选择 ${model}，可以开始检测。`,
    loadedModels: (count, ms) => `已获取 ${count} 个模型，用时 ${ms} ms。`,
    showingModels: (visible, total) => `当前显示 ${visible} / ${total} 个模型。`,
    running: "检测中...",
    runningHtml: '<span class="loading-spinner" aria-hidden="true"></span>检测中...',
    supplementing: "核心结论已返回，正在补充流式与速度指标...",
    scorePending: "检测即将结束",
    scorePendingNote: "模型整体评分还在等待流式与速度指标，请稍等。",
    supplementFailed: "流式补充检测失败，当前保留上方核心检测结果。",
    tested: (baseUrl, model) => `${baseUrl} · ${model}`,
    pass: "通过",
    partial: "注意",
    fail: "失败",
    unavailable: "不可用",
    requestFailed: "请求失败。",
    serverFunctionUnavailable: (status) => `检测服务暂时不可用（HTTP ${status}）。`,
    invalidServerResponse: (status) => `服务器返回了非 JSON 响应（HTTP ${status}）。`,
    missingCredentials: "API 接口地址或 API Key 为空，请先输入。",
    rawNoStream: "没有流式响应正文。",
    failurePrefix: "可能原因",
    rawLogPrefix: "原始日志",
    requestStatuses: {
      models: "Models（模型列表）",
      chat: "Chat（问答接口）",
      stream: "Stream（流式输出）",
      timeout: "超时 / 中断",
      missing: "未执行",
      ok: "正常返回",
      badRequest: "请求格式有问题",
      unauthorized: "Key 无效或无权限",
      forbidden: "接口被拒绝",
      notFound: "接口不存在",
      rateLimited: "请求过多被限流",
      serverError: "服务端异常",
    },
    modelScoreFactors: (qa, latency, protocol) => [
      `知识问答通过率 ${qa.rate}%`,
      `延迟 ${latency}`,
      protocol ? "协议正常" : "协议需注意",
    ],
    scoreNotes: {
      excellent: "本次检测质量信号较好：答题、兼容性、流式输出和延迟都比较稳定，可以作为候选接口继续观察。",
      good: "本次检测整体可用，但仍有少量信号不够完美。建议和其它中转站再对比几次，不要只看单次结果。",
      watch: "本次检测存在明显风险信号，更适合先做测试，不建议直接作为长期主力接口。",
      poor: "本次检测质量较差，知识问答、兼容性或延迟至少有一项拖后腿，建议谨慎购买或使用。",
    },
    scoreGrades: {
      excellent: "优秀",
      good: "良好",
      watch: "需观察",
      poor: "高风险",
    },
  },
};

const t = text[locale];

async function readApiJson(response) {
  const body = await response.text();
  try {
    return JSON.parse(body);
  } catch {
    const message = body.includes("FUNCTION_INVOCATION_FAILED")
      ? t.serverFunctionUnavailable(response.status)
      : t.invalidServerResponse(response.status);
    throw new Error(message);
  }
}

let activeModelFilter = "";
const trackedInputSteps = new Set();
let isTesting = false;
let verificationModal = null;
let noticeTimer = null;
let lastShareInput = null;
let backendWarmupStarted = false;

function warmUpBackend() {
  if (backendWarmupStarted) return;
  backendWarmupStarted = true;
  fetch("/v1/models", { method: "GET", cache: "no-store", keepalive: true }).catch(() => {});
}

function demoBankLabelForModel(modelId) {
  const family = modelFamily(modelId);
  const labels = {
    gpt: "GPT",
    claude: "Claude",
    gemini: "Gemini",
    deepseek: "DeepSeek",
    qwen: "Qwen",
    grok: "Grok",
    glm: "GLM",
    kimi: "Kimi",
    other: "General",
  };
  return labels[family] || "GPT";
}

function selectedProbes() {
  const get = (name) => Boolean(form?.querySelector(`[data-probe="${name}"]`)?.checked);
  return {
    tools: get("tools"),
    jsonSchema: get("jsonSchema"),
    responsesApi: get("responsesApi"),
  };
}

function demoResultData() {
  const activeModel = String(modelInput?.value || defaultCommonModelId || "gpt-6.2-sol").trim();
  const probes = selectedProbes();
  const checks = [
    {
      key: "knowledge",
      label: "Dynamic control check",
      labelZh: "动态防缓存校验",
      status: "pass",
      detail: "Passed 4/4 randomized probes (nonce CHK-7A9E; instruction echo, arithmetic, JSON, code trace).",
      detailZh: "通过 4/4 项随机动态题（校验码 CHK-7A9E：指令跟随、动态算术、JSON 格式、代码推理）。",
    },
    {
      key: "stream",
      label: "SSE streaming & buffering",
      labelZh: "流式质量与缓冲检测",
      status: "pass",
      detail: "Unbuffered SSE (14 chunks, TTFB 185 ms, TTFT 340 ms, ITL P95 32 ms).",
      detailZh: "无缓冲真流式（14 个分片，TTFB 185 ms，真 TTFT 340 ms，ITL P95 32 ms）。",
    },
    {
      key: "billing",
      label: "Prompt billing & injection audit",
      labelZh: "Token 计费与注入初筛",
      status: "pass",
      detail: "Prompt billing looks clean (~26 sent / 34 billed prompt_tokens). No hidden prompt injection detected.",
      detailZh: "输入 Token 计费正常（发送约 26 / 实计 34 prompt_tokens），未发现隐藏系统提示词注入。",
    },
    {
      key: "model",
      label: "Model availability",
      labelZh: "模型存在校验",
      status: "pass",
      detail: "Selected model appears in /v1/models.",
      detailZh: "所选模型出现在 /v1/models 列表中。",
    },
    {
      key: "profile",
      label: "Response model routing",
      labelZh: "模型路由一致性",
      status: "pass",
      detail: `Response model field matches requested family (${activeModel}).`,
      detailZh: `响应回显模型与请求家族一致（${activeModel}）。`,
    },
    {
      key: "protocol",
      label: "Protocol & JSON structure",
      labelZh: "协议与响应结构",
      status: "pass",
      detail: "OpenAI-compatible 2xx payload verified.",
      detailZh: "OpenAI 兼容 2xx 协议与响应结构正常。",
    },
  ];
  if (probes.tools) {
    checks.push({
      key: "probe_tools",
      label: "Tool Calling (Function Calls)",
      labelZh: "Tool Calling 工具调用",
      status: "pass",
      detail: 'Returned valid tool_call get_weather({"city":"Tokyo"}) in 420 ms.',
      detailZh: '成功返回标准 tool_calls：get_weather({"city":"Tokyo"})，耗时 420 ms。',
    });
  }
  if (probes.jsonSchema) {
    checks.push({
      key: "probe_json_schema",
      label: "Structured Outputs (json_schema)",
      labelZh: "Structured Outputs 严格 JSON",
      status: "pass",
      detail: 'Strict json_schema enforced cleanly ({"status":"ok","code":200}) in 390 ms.',
      detailZh: '严格 json_schema 透传通过（{"status":"ok","code":200}），耗时 390 ms。',
    });
  }
  if (probes.responsesApi) {
    checks.push({
      key: "probe_responses",
      label: "OpenAI /v1/responses API",
      labelZh: "OpenAI /v1/responses 协议",
      status: "pass",
      detail: "Streaming /responses succeeded (TTFT 260 ms, total 340 ms, 3 events).",
      detailZh: "流式 /responses 接口兼容通过（首字 260 ms，总耗时 340 ms，收到 3 个事件）。",
    });
  }
  return {
    input: {
      baseUrl: "https://demo.apilatencytest.com/v1",
      model: activeModel,
      targetModel: activeModel,
      selectionMode: "fixed",
    },
    score: 100,
    phase: "demo",
    pendingSupplement: false,
    compatibility: "pass",
    verdict: {
      level: "excellent",
      title: "Excellent demo result",
      titleZh: "示例结果",
      text: "This sample shows a clean endpoint with randomized control verification, unbuffered SSE streaming, clean token billing, and strong decode throughput.",
      textZh: "这个示例展示了检测自己的 OpenAI 兼容接口后会看到的新版诊断结果。",
    },
    checks,
    results: {
      models: { ok: true, status: 200, timings: { firstByteMs: 190, totalMs: 240 } },
      chat: { ok: true, status: 200, timings: { firstByteMs: 360, totalMs: 1120 } },
      streaming: { ok: true, status: 200, stream: true, timings: { firstByteMs: 340, ttfbMs: 185, ttftMs: 340, totalMs: 1410, generationMs: 1070 } },
    },
    summary: {
      isReasoningModel: false,
      latencyMs: {
        models: 190,
        chat: 360,
        ttfb: 185,
        streamingFirstToken: 340,
        streamingTotal: 1410,
        generationMs: 1070,
        itlP50: 21,
        itlP95: 32,
        maxStall: 48,
      },
      streaming: {
        ttfbMs: 185,
        ttftMs: 340,
        totalMs: 1410,
        generationMs: 1070,
        chunkCount: 14,
        itlP50Ms: 21,
        itlP95Ms: 32,
        maxStallMs: 48,
        isBuffered: false,
        bufferingReason: null,
        hasMidStreamStall: false,
        hasReasoningStream: false,
      },
      billing: {
        status: "pass",
        reportedInputTokens: 34,
        expectedInputTokens: 26,
        extraTokens: 8,
        cachedTokens: null,
        suspectedInjection: false,
      },
      qa: {
        passed: 4,
        total: 4,
        rate: 100,
        bankLabel: "Dynamic",
        nonce: "CHK-7A9E",
        results: [{ latencyMs: 360 }],
      },
      tokens: {
        input: 34,
        output: 58,
        perSecond: 54.2,
      },
      supported: {
        modelsEndpoint: true,
        chatCompletions: true,
        streaming: true,
      },
    },
  };
}

function fmtMs(ms) {
  if (ms === null || ms === undefined) return "-";
  if (ms >= 1000) return `${(ms / 1000).toFixed(1)}s`;
  return `${ms}ms`;
}

function fmtValue(value, suffix = "") {
  if (value === null || value === undefined) return "-";
  return `${value}${suffix}`;
}

function ensureSpeedScoreCard() {
  if (speedScoreEl?.isConnected) return speedScoreEl;
  const metricStrip = document.querySelector(".metric-strip");
  if (!metricStrip) return null;
  const card = document.createElement("div");
  card.className = "speed-score-card";
  card.dataset.tone = "pending";
  metricStrip.parentNode.insertBefore(card, metricStrip);
  speedScoreEl = card;
  return card;
}

function injectSpeedScoreStyles() {
  if (document.querySelector("[data-speed-score-styles]")) return;
  const style = document.createElement("style");
  style.dataset.speedScoreStyles = "";
  style.textContent = `
    .speed-score-card {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 8px 14px;
      align-items: center;
      padding: 14px 16px;
      border: 1px solid #e4e4e7;
      border-radius: 12px;
      background: #fafafa;
      color: #09090b;
    }
    .speed-score-card strong {
      display: block;
      margin-bottom: 2px;
      font-size: 14.5px;
      line-height: 1.3;
    }
    .speed-score-card p {
      margin: 0;
      color: #52525b;
      font-size: 13px;
      line-height: 1.5;
    }
    .speed-score-reasons {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .speed-score-reason {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 9px;
      border-radius: 999px;
      border: 1px solid rgba(9, 9, 11, 0.08);
      background: #fff;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 11.5px;
      font-weight: 600;
      line-height: 1.25;
    }
    .speed-score-reason-label,
    .speed-score-reason-title {
      opacity: .75;
    }
    .speed-score-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 76px;
      padding: 5px 11px;
      border-radius: 999px;
      border: 1px solid currentColor;
      background: #fff;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
    }
    .speed-score-card[data-tone="excellent"] {
      border-color: #a7f3d0;
      background: #ecfdf5;
      color: #047857;
    }
    .speed-score-card[data-tone="good"] {
      border-color: #bfdbfe;
      background: #eff6ff;
      color: #1d4ed8;
    }
    .speed-score-card[data-tone="watch"] {
      border-color: #fde68a;
      background: #fffbeb;
      color: #b45309;
    }
    .speed-score-card[data-tone="poor"] {
      border-color: #fecaca;
      background: #fef2f2;
      color: #b91c1c;
    }
    @media (max-width: 720px) {
      .speed-score-card {
        grid-template-columns: minmax(0, 1fr);
      }
      .speed-score-badge {
        justify-self: start;
      }
    }
  `;
  document.head.appendChild(style);
}

function speedGrade(latencyMs, tokensPerSecond, streamingOk = true, options = {}) {
  const ttft = latencyMs?.streamingFirstToken ?? 99999;
  const speed = Number.isFinite(tokensPerSecond) ? tokensPerSecond : null;
  const isReasoning = Boolean(options.isReasoning);
  const isBuffered = Boolean(options.isBuffered);
  if (!streamingOk) return "poor";
  if (isBuffered) return ttft <= 6000 ? "watch" : "poor";
  if (isReasoning) {
    if (ttft <= 3000) return "excellent";
    if (ttft <= 8000) return "good";
    if (ttft <= 15000) return "watch";
    return "poor";
  }
  if (ttft <= 1500 && (speed === null || speed >= 25)) return "excellent";
  if (ttft <= 3500 && (speed === null || speed >= 12)) return "good";
  if (ttft <= 7000 && (speed === null || speed >= 6)) return "watch";
  return "poor";
}

function speedCopy(grade) {
  const copy = {
    en: {
      excellent: {
        badge: "Excellent",
        title: "Speed score: Excellent",
        detail: "Fast first token, short total streaming time, and strong output speed.",
      },
      good: {
        badge: "Good",
        title: "Speed score: Good",
        detail: "Fast enough for most apps, with a small latency or throughput trade-off.",
      },
      watch: {
        badge: "Watch",
        title: "Speed score: Watch",
        detail: "Usable, but users may notice slower first token, streaming, or output speed.",
      },
      poor: {
        badge: "High risk",
        title: "Speed score: High risk",
        detail: "Too slow or unstable for a primary production endpoint in this run.",
      },
    },
    zh: {
      excellent: {
        badge: "优秀",
        title: "速度评分：优秀",
        detail: "首 Token 快、流式总耗时短，输出速度也比较强。",
      },
      good: {
        badge: "良好",
        title: "速度评分：良好",
        detail: "大多数场景够用，但首 Token、总耗时或输出速度有一点取舍。",
      },
      watch: {
        badge: "需观察",
        title: "速度评分：需观察",
        detail: "可以跑通，但用户可能感受到首 Token、流式输出或吐字速度偏慢。",
      },
      poor: {
        badge: "高风险",
        title: "速度评分：高风险",
        detail: "本次速度或稳定性不适合作为主要生产接口。",
      },
    },
  };
  return copy[locale][grade] || copy[locale].poor;
}

function hasNoOutput(data) {
  const outputTokens = data.summary?.tokens?.output;
  const qaResults = data.summary?.qa?.results || [];
  const qaAnswers = qaResults.filter((item) => Object.prototype.hasOwnProperty.call(item, "answer"));
  const qaAllEmpty = qaAnswers.length > 0 && qaAnswers.every((item) => !String(item.answer || "").trim());
  return outputTokens === 0 || qaAllEmpty;
}

function speedGradeForData(data) {
  if (hasNoOutput(data)) return "poor";
  const latencyMs = data.summary?.latencyMs || {};
  const tokensPerSecond = data.summary?.tokens?.perSecond;
  const streamingOk = data.summary?.supported?.streaming !== false;
  return speedGrade(latencyMs, tokensPerSecond, streamingOk, {
    isReasoning: Boolean(data.summary?.isReasoningModel),
    isBuffered: Boolean(data.summary?.streaming?.isBuffered),
  });
}

function speedLimitReasons(data, grade) {
  if (grade === "excellent") return [];
  const latencyMs = data.summary?.latencyMs || {};
  const tokensPerSecond = data.summary?.tokens?.perSecond;
  const streamingOk = data.summary?.supported?.streaming !== false;
  const isReasoning = Boolean(data.summary?.isReasoningModel);
  const isBuffered = Boolean(data.summary?.streaming?.isBuffered);
  const reasons = [];
  const add = (label, value, limit) => reasons.push({ label, value, limit });

  if (hasNoOutput(data)) {
    add("Output", "0 tokens", "no output tokens returned");
  }
  if (!streamingOk) {
    add("Streaming", "not supported", "required");
  }
  if (isBuffered) {
    add("SSE Buffering", "suspected proxy buffer", "unbuffered chunks needed");
  }
  const ttftTarget = isReasoning ? 3000 : 1500;
  if ((latencyMs.streamingFirstToken ?? 99999) > ttftTarget) {
    add("TTFT", fmtMs(latencyMs.streamingFirstToken), `needs ${isReasoning ? "3.0s" : "1.5s"} or less`);
  }
  if (!isReasoning && Number.isFinite(tokensPerSecond) && tokensPerSecond < 25) {
    add("Decode speed", `${tokensPerSecond} tok/s`, "needs 25+ tok/s");
  }
  if (Number.isFinite(latencyMs.maxStall) && latencyMs.maxStall >= 2500) {
    add("Max stall", fmtMs(latencyMs.maxStall), "mid-stream pause");
  }
  return reasons.slice(0, 3);
}

function capScoreBySpeed(score, grade) {
  if (grade === "excellent") return score;
  if (grade === "good") return Math.min(score, 96);
  if (grade === "watch") return Math.min(score, 84);
  return Math.min(score, 64);
}

function renderSpeedScore(data) {
  injectSpeedScoreStyles();
  const card = ensureSpeedScoreCard();
  if (!card) return;
  const grade = speedGradeForData(data);
  const copy = speedCopy(grade);
  const reasons = speedLimitReasons(data, grade);
  const reasonHtml = reasons.length
    ? `<div class="speed-score-reasons" aria-label="Why not Excellent"><span class="speed-score-reason speed-score-reason-title">Why not Excellent</span>${reasons
        .map(
          (reason) =>
            `<span class="speed-score-reason"><span class="speed-score-reason-label">${reason.label}</span>${reason.value} · ${reason.limit}</span>`
        )
        .join("")}</div>`
    : "";
  card.dataset.tone = grade === "poor" ? "poor" : grade;
  card.innerHTML = `
    <div>
      <strong>${copy.title}</strong>
      <p>${copy.detail}</p>
      ${reasonHtml}
    </div>
    <span class="speed-score-badge">${copy.badge}</span>
  `;
}

function explainFailure(message) {
  const raw = String(message || "").trim();
  const lower = raw.toLowerCase();
  let reason =
    locale === "zh"
      ? "接口连接失败。可能是地址不对、接口不可用、网络超时、Key 无权限、余额不足或上游服务异常。"
      : "The endpoint could not be reached. Possible causes include a wrong URL, unavailable endpoint, timeout, missing access, insufficient balance, or upstream failure.";

  if (/401|invalid api key|api key 无效|unauthorized/.test(lower)) {
    reason = locale === "zh" ? "API Key 无效，或当前 Key 没有访问权限。" : "The API key is invalid or does not have access.";
  } else if (/403|forbidden|无权限|permission/.test(lower)) {
    reason = locale === "zh" ? "接口拒绝访问，可能是 Key 权限不足、模型未授权或账户余额不足。" : "Access was rejected. The key may lack permission, model access, or account balance.";
  } else if (/429|rate limit|too many|限流/.test(lower)) {
    reason = locale === "zh" ? "请求过多被限流，建议稍后重试或换线路。" : "The endpoint is rate limited. Try again later or switch routes.";
  } else if (/timeout|aborted|timed out|超时|中断/.test(lower)) {
    reason = locale === "zh" ? "请求超时或被中断，可能是线路慢、上游卡住或高并发不稳定。" : "The request timed out or was aborted. The route may be slow, stuck upstream, or unstable under load.";
  } else if (/insufficient|balance|quota|credit|余额|额度|欠费/.test(lower)) {
    reason = locale === "zh" ? "账户余额、额度或配额可能不足，请检查中转站后台。" : "The account may have insufficient balance, quota, or credits.";
  } else if (/404|not found/.test(lower)) {
    reason = locale === "zh" ? "接口路径不存在，请检查 API 接口地址是否填到了正确的根地址。" : "The endpoint path was not found. Check whether the API base URL is correct.";
  }

  const rawLog = raw ? ` ${t.rawLogPrefix}: ${raw}` : "";
  return `${t.failurePrefix}: ${reason}${rawLog}`;
}

function requestStatusText(label, result) {
  if (!result) return `${label}: ${t.requestStatuses.missing}`;
  if (Number.isFinite(result.status) && result.status > 0) {
    let meaning = t.requestStatuses.serverError;
    if (result.status >= 200 && result.status < 300) meaning = t.requestStatuses.ok;
    else if (result.status === 400) meaning = t.requestStatuses.badRequest;
    else if (result.status === 401) meaning = t.requestStatuses.unauthorized;
    else if (result.status === 403) meaning = t.requestStatuses.forbidden;
    else if (result.status === 404) meaning = t.requestStatuses.notFound;
    else if (result.status === 429) meaning = t.requestStatuses.rateLimited;
    const wrappedMeaning = locale === "zh" ? `（${meaning}）` : ` (${meaning})`;
    return `${label}: HTTP ${result.status}${wrappedMeaning}`;
  }
  if (result.error || /aborted|timeout/i.test(String(result.text || ""))) return `${label}: ${t.requestStatuses.timeout}`;
  return `${label}: ${t.requestStatuses.missing}`;
}

function renderStatusSummary(data) {
  if (!resultStatusSummaryEl) return;
  const lines = [
    requestStatusText(t.requestStatuses.models, data.results?.models),
    requestStatusText(t.requestStatuses.chat, data.results?.chat),
    requestStatusText(t.requestStatuses.stream, data.results?.streaming),
  ];
  resultStatusSummaryEl.innerHTML = lines.map((line) => `<span>${line}</span>`).join("");
  resultStatusSummaryEl.hidden = false;
}

function clearModelsFailRescue() {
  document.querySelectorAll("[data-models-fail-rescue]").forEach((el) => el.remove());
}

function setModelStatus(message, kind = "") {
  if (!modelStatus) return;
  if (kind !== "fail") clearModelsFailRescue();
  modelStatus.textContent = message;
  modelStatus.className = kind ? `hint status-${kind}` : "hint";
}

function showTemporaryNotice(message, kind = "fail") {
  let notice = document.querySelector("[data-temporary-notice]");
  if (!notice) {
    notice = document.createElement("div");
    notice.className = "temporary-notice";
    notice.dataset.temporaryNotice = "";
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    document.body.appendChild(notice);
  }

  notice.textContent = message;
  notice.dataset.kind = kind;
  notice.classList.add("is-visible");
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    notice.classList.remove("is-visible");
  }, 2200);
}

function buildShareLink(input = lastShareInput) {
  if (!input?.baseUrl) return "";
  const url = new URL(window.location.href);
  url.hash = "";
  url.search = "";
  url.searchParams.set("baseUrl", input.baseUrl);
  if (input.model) url.searchParams.set("model", input.model);
  return url.toString();
}

async function copyText(textValue) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(textValue);
    return;
  }
  const input = document.createElement("textarea");
  input.value = textValue;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.left = "-9999px";
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  input.remove();
}

function updateShareLink(input) {
  lastShareInput = input?.baseUrl ? { baseUrl: input.baseUrl, model: input.model || "" } : null;
  if (!shareLinkBtn) return;
  shareLinkBtn.hidden = !lastShareInput;
  shareLinkBtn.dataset.shareUrl = lastShareInput ? buildShareLink(lastShareInput) : "";
}

function applySharedParams() {
  const baseUrl = String(queryParams.get("baseUrl") || "").trim();
  const model = String(queryParams.get("model") || "").trim();
  if (baseUrlInput && baseUrl) baseUrlInput.value = baseUrl;
  if (modelInput && model) {
    modelInput.value = model;
    selectedModelProfile = model;
    selectedModelMode = "fixed";
    selectedCommonModelKey = commonModels.find((item) => item.id === model)?.key || "";
  }
  if (form && (baseUrl || model) && !form.querySelector(".pa-prefill-toast")) {
    let hostLabel = baseUrl;
    try {
      if (baseUrl) hostLabel = new URL(baseUrl).host + new URL(baseUrl).pathname;
    } catch {}
    const toast = document.createElement("div");
    toast.className = "pa-prefill-toast";
    const span = document.createElement("span");
    const codeEl = document.createElement("code");
    codeEl.textContent = [hostLabel, model].filter(Boolean).join(" · ");
    if (locale === "zh") {
      span.append("✓ 已自动带入 ", codeEl, " — 粘贴临时测试 Key 或点「试跑示例」即可测速");
    } else {
      span.append("✓ Pre-filled ", codeEl, " — paste a temporary test key or click Try demo");
    }
    toast.appendChild(span);
    form.prepend(toast);
    if (baseUrl && apiKeyInput) {
      window.setTimeout(() => apiKeyInput.focus({ preventScroll: true }), 120);
    }
  }
  return { baseUrl, model };
}

function fieldHasUserInput(input) {
  if (!input) return false;
  if (input.matches?.(":placeholder-shown")) return false;
  return Boolean(String(input.value || "").trim());
}

function hasRequiredCredentials() {
  return fieldHasUserInput(baseUrlInput) && fieldHasUserInput(apiKeyInput);
}

function requireCredentials() {
  if (hasRequiredCredentials()) return true;
  showTemporaryNotice(t.missingCredentials);
  if (!fieldHasUserInput(baseUrlInput)) {
    baseUrlInput?.focus();
  } else {
    apiKeyInput?.focus();
  }
  return false;
}

function displayPayload(payload) {
  return {
    ...payload,
    apiKey: payload.apiKey ? "[hidden]" : "",
  };
}

function renderJson(el, data) {
  if (!el) return;
  el.textContent = JSON.stringify(data, null, 2);
}

function statusText(status) {
  if (status === "pass") return t.pass;
  if (status === "partial" || status === "warning") return t.partial;
  return t.fail;
}

function modelFamily(model) {
  const value = String(model || "").toLowerCase();
  if (value.includes("gpt") || value.includes("openai")) return "gpt";
  if (
    value.includes("claude") ||
    value.includes("anthropic") ||
    value.includes("sonnet") ||
    value.includes("opus") ||
    value.includes("haiku") ||
    value.includes("fable")
  ) {
    return "claude";
  }
  if (value.includes("gemini") || value.includes("gemma")) return "gemini";
  if (value.includes("deepseek")) return "deepseek";
  if (value.includes("qwen") || value.includes("qwq") || value.includes("tongyi")) return "qwen";
  if (value.includes("grok")) return "grok";
  if (value.includes("glm") || value.includes("zhipu")) return "glm";
  if (value.includes("kimi") || value.includes("moonshot")) return "kimi";
  return "other";
}

function trackEvent(name, params = {}) {
  const firstSource = getFirstTouchSource();
  if (typeof window.gtag === "function") {
    window.gtag("event", name, {
      app_locale: locale,
      first_source: firstSource,
      ...params,
    });
  }
  if (typeof window.clarity === "function") {
    window.clarity("event", name);
  }
}

// On the directory page only, report preset names, never the URL a visitor typed.
function directoryMetrics(url, placement) {
  if (!baseUrlDirectory) return {};
  const preset = [...baseUrlDirectory.querySelectorAll("[data-use-snippet]")].find(
    btn => btn.dataset.useSnippet === url.trim().replace(/\/+$/, "")
  );
  return { placement, provider: preset?.dataset.providerName || "custom" };
}

document.querySelector("[data-bu-guide]")?.addEventListener("click", () => {
  trackEvent("base_url_guide_click", { placement: "tester_base_url" });
});

function injectDiagnosticAddonStyles() {
  if (document.querySelector("[data-diag-addon-styles]")) return;
  const style = document.createElement("style");
  style.dataset.diagAddonStyles = "";
  style.textContent = `
    .report-actions {
      flex-wrap: wrap;
    }
    .check-remediation-note {
      grid-column: 2 / -1;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      margin-top: 4px;
      padding: 8px 11px;
      border-radius: 8px;
      border: 1px dashed rgba(9, 9, 11, 0.14);
      background: rgba(9, 9, 11, 0.025);
      color: #52525b;
      font-size: 12px;
      line-height: 1.55;
    }
    .check-remediation-copy {
      min-width: 0;
    }
    .check-remediation-copy strong {
      display: inline !important;
      font-size: 12px !important;
      font-weight: 700 !important;
      color: #27272a !important;
      margin-right: 4px;
    }
    .check-remediation-links {
      display: inline;
    }
    .check-remediation-links a {
      color: #18181b;
      font-weight: 600;
      text-decoration: underline;
      text-decoration-color: rgba(24, 24, 27, 0.32);
      text-underline-offset: 2px;
      white-space: nowrap;
    }
    .check-remediation-links a:hover {
      color: #047857;
      text-decoration-color: #047857;
    }
    .check-remediation-close {
      flex: 0 0 auto;
      border: 0;
      background: transparent;
      color: #71717a;
      font-size: 14px;
      line-height: 1;
      padding: 1px 4px;
      border-radius: 4px;
      cursor: pointer;
    }
    .check-remediation-close:hover {
      color: #18181b;
      background: rgba(9, 9, 11, 0.06);
    }
    .share-link-btn.is-verified-btn {
      border-color: #a7f3d0;
      background: #ecfdf5;
      color: #065f46;
      font-weight: 700;
    }
    .share-link-btn.is-verified-btn:hover {
      border-color: #059669;
      background: #d1fae5;
      color: #064e3b;
    }
    .verified-badge-drawer {
      margin-top: 10px;
      padding: 11px 12px;
      border-radius: 10px;
      border: 1px solid #a7f3d0;
      background: #f0fdf4;
      text-align: left;
      font-size: 12px;
      color: #065f46;
    }
    .verified-badge-drawer[hidden] {
      display: none !important;
    }
    .verified-badge-preview {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 8px;
    }
    .verified-badge-preview img {
      height: 22px;
      width: auto;
      display: block;
    }
    .verified-badge-note {
      margin: 0 0 8px;
      color: #047857;
      font-size: 11.5px;
      line-height: 1.45;
    }
    .verified-badge-btns {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .verified-badge-btns button {
      flex: 1 1 auto;
      min-height: 28px;
      padding: 0 9px;
      border-radius: 7px;
      border: 1px solid #6ee7b7;
      background: #ffffff;
      color: #065f46;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .verified-badge-btns button:hover {
      border-color: #059669;
      background: #ecfdf5;
    }
    .endpoint-fail-rescue {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 15px 16px;
      border-radius: 14px;
      border: 1px solid rgba(217, 119, 6, 0.26);
      background: linear-gradient(180deg, rgba(255, 251, 235, 0.88) 0%, #ffffff 68%);
      box-shadow: 0 2px 10px rgba(9, 9, 11, 0.04);
      text-align: left;
      max-width: 100%;
      box-sizing: border-box;
    }
    .endpoint-fail-rescue.is-compact {
      margin-top: 10px;
      padding: 11px 13px;
      gap: 8px;
      border-radius: 11px;
    }
    .endpoint-fail-rescue-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
    }
    .endpoint-fail-rescue-title {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 7px;
      margin: 0;
      font-size: 13.5px;
      font-weight: 700;
      color: #18181b;
      line-height: 1.4;
    }
    .endpoint-fail-rescue-badge {
      display: inline-flex;
      align-items: center;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(245, 158, 11, 0.14);
      color: #b45309;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.01em;
    }
    .endpoint-fail-rescue-sub {
      margin: 4px 0 0;
      font-size: 12.5px;
      color: #52525b;
      line-height: 1.55;
    }
    .endpoint-fail-rescue-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(195px, 1fr));
      gap: 8px;
    }
    .endpoint-rescue-card {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 11px;
      border-radius: 10px;
      border: 1px solid rgba(9, 9, 11, 0.1);
      background: #ffffff;
      text-decoration: none;
      color: #18181b;
      transition: border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
      min-width: 0;
    }
    .endpoint-rescue-card:hover {
      border-color: #059669;
      box-shadow: 0 4px 12px rgba(5, 150, 105, 0.1);
      transform: translateY(-1px);
    }
    .endpoint-rescue-icon {
      flex: 0 0 30px;
      width: 30px;
      height: 30px;
      border-radius: 8px;
      border: 1px solid rgba(9, 9, 11, 0.08);
      background: #fafafa;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .endpoint-rescue-icon img {
      width: 18px;
      height: 18px;
      object-fit: contain;
      display: block;
    }
    .endpoint-rescue-meta {
      display: flex;
      flex-direction: column;
      min-width: 0;
      gap: 2px;
    }
    .endpoint-rescue-meta strong {
      font-size: 12.5px !important;
      font-weight: 700 !important;
      color: #18181b !important;
      line-height: 1.3;
      display: block !important;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .endpoint-rescue-meta span {
      font-size: 11.5px;
      color: #047857;
      font-weight: 600;
      line-height: 1.35;
    }
    .endpoint-fail-rescue-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      align-items: center;
    }
    .endpoint-rescue-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid rgba(9, 9, 11, 0.12);
      background: #ffffff;
      color: #18181b;
      font-size: 12px;
      font-weight: 600;
      text-decoration: none;
      line-height: 1.3;
      transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
    }
    .endpoint-rescue-pill img {
      width: 14px;
      height: 14px;
      object-fit: contain;
      flex: 0 0 14px;
      display: block;
    }
    .endpoint-rescue-pill:hover {
      border-color: #059669;
      background: #ecfdf5;
      color: #065f46;
    }
    .endpoint-rescue-pill.is-internal {
      background: rgba(9, 9, 11, 0.03);
      color: #3f3f46;
    }
    .endpoint-fail-rescue-foot {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px 12px;
      padding-top: 8px;
      border-top: 1px dashed rgba(9, 9, 11, 0.1);
      font-size: 12px;
      color: #52525b;
    }
    .endpoint-fail-rescue-foot a {
      color: #047857;
      font-weight: 600;
      text-decoration: none;
    }
    .endpoint-fail-rescue-foot a:hover {
      text-decoration: underline;
    }
  `;
  document.head.appendChild(style);
}

function buildRemediationNoteEl(checkKey) {
  const wrap = document.createElement("div");
  wrap.className = "check-remediation-note";
  wrap.dataset.remediationNote = checkKey;

  let lead = "";
  let linksHtml = "";
  if (locale === "zh") {
    if (checkKey === "billing") {
      lead = "<strong>排查建议：</strong>检测到上游隐藏提示词注入或计费倍率膨胀（常见于第三方逆向号池）。高频编码建议对照计费透明的官方直连源：";
    } else if (checkKey === "knowledge") {
      lead = "<strong>排查建议：</strong>动态随机防伪题未全过，存在静默降级小模型或缓存复用风险。生产环境建议对照官方直连基准：";
    } else {
      lead = "<strong>排查建议：</strong>流式分片存在反向代理整包缓冲或超时异常。终端编码建议切换至无缓冲官方直连源：";
    }
    linksHtml = [
      `<a href="#" data-aff-provider="aliyun_bailian" data-aff-placement="tester_diag_${checkKey}">阿里云百炼 Coding 套餐（官方9折）↗</a>`,
      `<a href="#" data-aff-provider="zhipu_coding" data-aff-placement="tester_diag_${checkKey}">智谱 GLM Coding（立减10%）↗</a>`,
      `<a href="#" data-aff-provider="siliconflow" data-aff-placement="tester_diag_${checkKey}">硅基流动按量源 ↗</a>`,
      `<a href="/zh/calculators/ai-coding-plan-calculator">官方包月比价计算器</a>`,
    ].join(" · ");
  } else {
    if (checkKey === "billing") {
      lead = "<strong>Diagnostic note:</strong> Upstream prompt token inflation detected (common on reverse-engineered relay pools). For clean 1:1 token billing, compare verified direct routes: ";
    } else if (checkKey === "knowledge") {
      lead = "<strong>Diagnostic note:</strong> Randomized control probe failed (possible silent model downgrade). Compare verified direct endpoints: ";
    } else {
      lead = "<strong>Diagnostic note:</strong> Proxy buffering or broken SSE chunks detected. For unbuffered streaming, compare verified gateways or private vLLM: ";
    }
    linksHtml = [
      `<a href="#" data-aff-provider="vultr_gpu" data-aff-placement="tester_diag_${checkKey}">Vultr Cloud GPU ($300 Free Credit) ↗</a>`,
      `<a href="#" data-aff-provider="runpod" data-aff-placement="tester_diag_${checkKey}">Private vLLM on RunPod ↗</a>`,
      `<a href="/directory/llm-gateways">Verified LLM Gateways</a>`,
      `<a href="/calculators/ai-coding-plan-calculator">Coding Plan vs BYOK Calculator</a>`,
    ].join(" · ");
  }

  const copyDiv = document.createElement("div");
  copyDiv.className = "check-remediation-copy";
  copyDiv.innerHTML = `${lead}<span class="check-remediation-links">${linksHtml}</span>`;

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "check-remediation-close";
  closeBtn.setAttribute("aria-label", locale === "zh" ? "关闭排障提示" : "Dismiss diagnostic note");
  closeBtn.title = locale === "zh" ? "关闭提示" : "Dismiss";
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", () => {
    wrap.remove();
  });

  wrap.append(copyDiv, closeBtn);
  bindAffiliateLinks(wrap);
  trackEvent("rescue_card_shown", { placement: `tester_diag_${checkKey}` });
  return wrap;
}

function buildHardFailureRescueCardEl(message = "") {
  injectDiagnosticAddonStyles();
  const lower = String(message || "").toLowerCase();
  const isPath404 = /404|not found/.test(lower);

  const wrap = document.createElement("div");
  wrap.className = "endpoint-fail-rescue";
  wrap.dataset.hardFailRescue = "1";

  const head = document.createElement("div");
  head.className = "endpoint-fail-rescue-head";

  const headCopy = document.createElement("div");
  if (locale === "zh") {
    const diagTip = isPath404
      ? "检测到 404 路径错误（多数兼容接口需以 /v1 结尾）。若第三方中转站线路已失效，生产与高频编码可直接切换至官方高可用直连源："
      : "401 鉴权失败、502 网关报错或超时常见于第三方中转号池掉线或欠费。生产与终端编码可切换至支持直连、透明计费的官方稳定源：";
    headCopy.innerHTML = `
      <p class="endpoint-fail-rescue-title">
        <span class="endpoint-fail-rescue-badge">连接排障</span>
        <span>接口无法连通 · 官方高可用直连替代方案</span>
      </p>
      <p class="endpoint-fail-rescue-sub">${diagTip}</p>
    `;
  } else {
    const diagTip = isPath404
      ? "HTTP 404 usually means a missing /v1 suffix on your Base URL. If your proxy gateway is down, switch to a verified high-SLA route or private GPU endpoint:"
      : "HTTP 401/403/502 errors and timeouts often indicate a dead third-party proxy pool or expired key. For uninterrupted production uptime, compare verified direct routes:";
    headCopy.innerHTML = `
      <p class="endpoint-fail-rescue-title">
        <span class="endpoint-fail-rescue-badge">Endpoint Recovery</span>
        <span>Connection Failed · Verified High-SLA Fallback Routes</span>
      </p>
      <p class="endpoint-fail-rescue-sub">${diagTip}</p>
    `;
  }

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "check-remediation-close";
  closeBtn.setAttribute("aria-label", locale === "zh" ? "关闭替代方案卡片" : "Dismiss recovery options");
  closeBtn.title = locale === "zh" ? "关闭" : "Dismiss";
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", () => wrap.remove());
  head.append(headCopy, closeBtn);

  const grid = document.createElement("div");
  grid.className = "endpoint-fail-rescue-grid";
  if (locale === "zh") {
    grid.innerHTML = `
      <a href="#" class="endpoint-rescue-card" data-aff-provider="aliyun_bailian" data-aff-placement="tester_hard_fail">
        <span class="endpoint-rescue-icon"><img src="/icons/alibabacloud.svg" width="18" height="18" alt="阿里云百炼" loading="lazy" /></span>
        <span class="endpoint-rescue-meta">
          <strong>阿里云百炼 Coding 套餐</strong>
          <span>官方直连 9 折 · 支持企业专票 ↗</span>
        </span>
      </a>
      <a href="#" class="endpoint-rescue-card" data-aff-provider="zhipu_coding" data-aff-placement="tester_hard_fail">
        <span class="endpoint-rescue-icon"><img src="/icons/zhipu.svg" width="18" height="18" alt="智谱 GLM" loading="lazy" /></span>
        <span class="endpoint-rescue-meta">
          <strong>智谱 GLM Coding 直连</strong>
          <span>专属立减 10% · 原生 Claude Code ↗</span>
        </span>
      </a>
      <a href="#" class="endpoint-rescue-card" data-aff-provider="siliconflow" data-aff-placement="tester_hard_fail">
        <span class="endpoint-rescue-icon"><img src="/icons/siliconcloud.svg" width="18" height="18" alt="硅基流动" loading="lazy" /></span>
        <span class="endpoint-rescue-meta">
          <strong>硅基流动按量 API</strong>
          <span>注册送 ¥16 额度 · DeepSeek/Qwen ↗</span>
        </span>
      </a>
    `;
  } else {
    grid.innerHTML = `
      <a href="#" class="endpoint-rescue-card" data-aff-provider="vultr_gpu" data-aff-placement="tester_hard_fail">
        <span class="endpoint-rescue-icon"><img src="/icons/vultr.svg" width="18" height="18" alt="Vultr Cloud GPU" loading="lazy" /></span>
        <span class="endpoint-rescue-meta">
          <strong>Vultr Cloud GPU</strong>
          <span>$300 Free Credit · Private vLLM ↗</span>
        </span>
      </a>
      <a href="#" class="endpoint-rescue-card" data-aff-provider="runpod" data-aff-placement="tester_hard_fail">
        <span class="endpoint-rescue-icon"><img src="/icons/runpod.svg" width="18" height="18" alt="RunPod" loading="lazy" /></span>
        <span class="endpoint-rescue-meta">
          <strong>RunPod Serverless GPU</strong>
          <span>$5–$500 Bonus · Zero Rate Limits ↗</span>
        </span>
      </a>
      <a href="#" class="endpoint-rescue-card" data-aff-provider="vast" data-aff-placement="tester_hard_fail">
        <span class="endpoint-rescue-icon"><img src="/icons/vastai.svg" width="18" height="18" alt="Vast.ai" loading="lazy" /></span>
        <span class="endpoint-rescue-meta">
          <strong>Vast.ai Dedicated GPUs</strong>
          <span>Save 60–80% on H100 / RTX 5090 ↗</span>
        </span>
      </a>
    `;
  }

  const foot = document.createElement("div");
  foot.className = "endpoint-fail-rescue-foot";
  if (locale === "zh") {
    foot.innerHTML = `
      <span>排障与比价工具：</span>
      <a href="/zh/calculators/ai-coding-plan-calculator">AI 编程包月 vs 按量比价器 →</a>
      <a href="/zh/tools/claude-code-router">Claude Code 免代理直连配置生成 →</a>
      <a href="/zh/guides/openai-api-base-url">官方 Base URL 速查表 →</a>
    `;
  } else {
    foot.innerHTML = `
      <span>Fix & compare routes:</span>
      <a href="/directory/llm-gateways">Verified LLM Gateways →</a>
      <a href="/tools/claude-code-router">Claude Code Router & /v1 Linter →</a>
      <a href="/guides/openai-api-base-url">Official Base URL List →</a>
    `;
  }

  wrap.append(head, grid, foot);
  bindAffiliateLinks(wrap);
  trackEvent("rescue_card_shown", { placement: "tester_hard_fail" });
  return wrap;
}

function renderModelsFailRescue(message = "") {
  clearModelsFailRescue();
  if (!modelStatus || !modelStatus.parentElement) return;
  injectDiagnosticAddonStyles();

  const wrap = document.createElement("div");
  wrap.className = "endpoint-fail-rescue is-compact";
  wrap.dataset.modelsFailRescue = "1";

  const head = document.createElement("div");
  head.className = "endpoint-fail-rescue-head";

  const copy = document.createElement("div");
  const lower = String(message || "").toLowerCase();
  const isPath404 = /404|not found/.test(lower);
  if (locale === "zh") {
    copy.innerHTML = `
      <p class="endpoint-fail-rescue-sub" style="margin:0">
        <strong style="color:#18181b">拉取 /v1/models 失败？</strong>${
          isPath404
            ? "请检查 Base URL 末尾是否漏写了 /v1；也可直接点上方预设模型强测，或切换官方稳定直连源："
            : "部分中转站已掉线或屏蔽模型列表接口。可直接点上方预设模型强测，或切换官方稳定直连源："
        }
      </p>
    `;
  } else {
    copy.innerHTML = `
      <p class="endpoint-fail-rescue-sub" style="margin:0">
        <strong style="color:#18181b">/v1/models fetch failed?</strong> ${
          isPath404
            ? "Check that your Base URL ends with /v1, pick a preset model above to test directly, or switch to a verified route:"
            : "Pick a preset model above to test chat directly, check your API key, or switch to a verified high-SLA endpoint:"
        }
      </p>
    `;
  }

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "check-remediation-close";
  closeBtn.setAttribute("aria-label", locale === "zh" ? "关闭提示" : "Dismiss");
  closeBtn.title = locale === "zh" ? "关闭" : "Dismiss";
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", () => wrap.remove());
  head.append(copy, closeBtn);

  const pills = document.createElement("div");
  pills.className = "endpoint-fail-rescue-pills";
  if (locale === "zh") {
    pills.innerHTML = `
      <a href="#" class="endpoint-rescue-pill" data-aff-provider="aliyun_bailian" data-aff-placement="tester_models_fail">
        <img src="/icons/alibabacloud.svg" width="14" height="14" alt="" loading="lazy" />
        <span>阿里云百炼 9 折 ↗</span>
      </a>
      <a href="#" class="endpoint-rescue-pill" data-aff-provider="zhipu_coding" data-aff-placement="tester_models_fail">
        <img src="/icons/zhipu.svg" width="14" height="14" alt="" loading="lazy" />
        <span>智谱 Coding 立减 10% ↗</span>
      </a>
      <a href="#" class="endpoint-rescue-pill" data-aff-provider="siliconflow" data-aff-placement="tester_models_fail">
        <img src="/icons/siliconcloud.svg" width="14" height="14" alt="" loading="lazy" />
        <span>硅基流动送 ¥16 ↗</span>
      </a>
      <a href="/zh/calculators/ai-coding-plan-calculator" class="endpoint-rescue-pill is-internal">
        <span>官方包月比价器 →</span>
      </a>
    `;
  } else {
    pills.innerHTML = `
      <a href="#" class="endpoint-rescue-pill" data-aff-provider="vultr_gpu" data-aff-placement="tester_models_fail">
        <img src="/icons/vultr.svg" width="14" height="14" alt="" loading="lazy" />
        <span>Vultr GPU ($300 Free Credit) ↗</span>
      </a>
      <a href="#" class="endpoint-rescue-pill" data-aff-provider="runpod" data-aff-placement="tester_models_fail">
        <img src="/icons/runpod.svg" width="14" height="14" alt="" loading="lazy" />
        <span>RunPod Private vLLM ↗</span>
      </a>
      <a href="/guides/openai-api-base-url" class="endpoint-rescue-pill is-internal">
        <img src="/icons/openrouter.svg" width="14" height="14" alt="" loading="lazy" />
        <span>Official Base URLs →</span>
      </a>
    `;
  }

  wrap.append(head, pills);
  bindAffiliateLinks(wrap);
  modelStatus.insertAdjacentElement("afterend", wrap);
  trackEvent("rescue_card_shown", { placement: "tester_models_fail" });
}

function renderChecks(checks, reportData = null) {
  if (!checksEl) return;
  injectDiagnosticAddonStyles();
  checksEl.innerHTML = "";
  const isLiveRun = Boolean(reportData && reportData.phase !== "demo");
  const remediationCandidates = ["billing", "knowledge", "stream"];
  let primaryIssueKey = "";
  if (isLiveRun) {
    for (const candidateKey of remediationCandidates) {
      const hit = checks.find((c) => c.key === candidateKey && c.status !== "pass" && !c.pending);
      if (hit) {
        primaryIssueKey = candidateKey;
        break;
      }
    }
  }

  checks.forEach((check) => {
    const row = document.createElement("div");
    row.className = `check-row status-${check.status}`;

    const icon = document.createElement("span");
    icon.className = "check-icon";
    icon.textContent = check.status === "pass" ? "✓" : check.status === "partial" ? "!" : "×";

    const main = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = locale === "zh" ? check.labelZh : check.label;
    const detail = document.createElement("p");
    detail.textContent = locale === "zh" ? check.detailZh : check.detail;
    main.append(title, detail);

    const result = document.createElement("span");
    result.className = "check-status";
    result.textContent = statusText(check.status);

    row.append(icon, main, result);
    if (primaryIssueKey && check.key === primaryIssueKey) {
      row.appendChild(buildRemediationNoteEl(primaryIssueKey));
    }
    checksEl.appendChild(row);
  });
}

function modelGrade(score) {
  if (score >= 98) return "excellent";
  if (score >= 75) return "good";
  if (score >= 60) return "watch";
  return "poor";
}

function scoreRingTone(score) {
  if (score >= 100) return "perfect";
  if (score >= 98) return "excellent";
  if (score >= 75) return "good";
  if (score >= 60) return "watch";
  return "poor";
}

function responseLatencyScore(latencyMs) {
  const chat = latencyMs?.chat ?? 99999;
  const ttft = latencyMs?.streamingFirstToken ?? 99999;
  if (chat <= 2500 && ttft <= 1500) return 10;
  if (chat <= 6000 && ttft <= 3000) return 7;
  if (chat <= 10000 && ttft <= 6000) return 4;
  return 0;
}

function verdictFromChecks(checks, latencyMs) {
  const failCount = checks.filter((item) => item.status === "fail").length;
  const partialCount = checks.filter((item) => item.status === "partial").length;
  const ttft = latencyMs?.streamingFirstToken;
  const chat = latencyMs?.chat;

  if (failCount >= 2) {
    return {
      level: "high-risk",
      title: "High risk",
      titleZh: "高风险",
      text: "Multiple core checks failed. Do not rely on this endpoint before comparing another provider.",
      textZh: "多个核心检测项失败。建议先换一个接口对比，不要直接长期使用。",
    };
  }

  if (ttft > 10000 || chat > 15000) {
    return {
      level: "high-risk",
      title: "High risk",
      titleZh: "高风险",
      text: "The endpoint responds, but the latency is too slow for production use. Compare another provider before relying on it.",
      textZh: "接口能返回，但延迟已经不适合正式使用。建议先换一个接口对比，不要直接依赖。",
    };
  }

  if (failCount || partialCount >= 2 || ttft > 3000 || chat > 6000) {
    return {
      level: "watch",
      title: "Usable, but watch it",
      titleZh: "可用，但要谨慎",
      text: "The endpoint works, but speed or compatibility signals are not clean. Test again before production use.",
      textZh: "接口能跑通，但速度或兼容性信号不够干净。正式使用前建议多测几次。",
    };
  }

  return {
    level: "good",
    title: "Looks clean",
    titleZh: "质量信号较好",
    text: "Core compatibility, streaming, and latency signals look good in this single test.",
    textZh: "本次测试里，核心兼容性、流式输出和延迟信号都比较好。",
  };
}

function qaLatencyCap(qa) {
  const latencies = (qa?.results || [])
    .map((item) => item.latencyMs)
    .filter((value) => Number.isFinite(value));
  if (!latencies.length) return 10;

  const max = Math.max(...latencies);
  const avg = latencies.reduce((sum, value) => sum + value, 0) / latencies.length;
  if (max >= 11000 || avg >= 7000) return 0;
  if (max >= 8000 || avg >= 5000) return 5;
  return 10;
}

function renderModelScore(data) {
  const score = Number(data.score || 0);
  const grade = modelGrade(score);
  const qa = data.summary?.qa || { passed: 0, total: 0, rate: 0 };
  const latency = fmtMs(data.summary?.latencyMs?.chat);
  const protocolOk = data.checks?.every((item) => item.key !== "protocol" || item.status === "pass");

  if (scoreRingEl) {
    scoreRingEl.style.setProperty("--score-progress", `${Math.max(0, Math.min(100, score))}`);
    scoreRingEl.dataset.tone = scoreRingTone(score);
  }
  if (modelGradeEl) modelGradeEl.textContent = t.scoreGrades[grade];
  if (modelScoreEl) modelScoreEl.textContent = `${score}%`;
  if (modelScoreNoteEl) modelScoreNoteEl.textContent = t.scoreNotes[grade];
  if (!modelScoreFactorsEl) return;
  modelScoreFactorsEl.innerHTML = "";
}

function renderDebug(data) {
  if (!debugMode || !debugPanelEl || !debugOutputEl) return;
  debugPanelEl.hidden = false;
  const qa = data.summary?.qa || {};
  debugOutputEl.textContent = JSON.stringify(
    {
      phase: data.phase,
      model: data.input?.model,
      targetModel: data.input?.targetModel,
      selectionMode: data.input?.selectionMode,
      score: data.score,
      qaRate: qa.rate,
      qaMode: qa.mode,
      qaTimings: qa.timings,
      qaBatchError: qa.batchError,
      qaResults: (qa.results || []).map((item) => ({
        id: item.id,
        status: item.status,
        ok: item.ok,
        source: item.source,
        latencyMs: item.latencyMs,
        prompt: item.prompt,
        expected: item.expected,
        answer: item.answer,
        error: item.error,
        rawPreview: item.rawPreview,
      })),
    },
    null,
    2
  );
}

function renderModelScorePending() {
  if (scoreRingEl) {
    scoreRingEl.style.setProperty("--score-progress", "0");
    scoreRingEl.dataset.tone = "pending";
  }
  if (modelGradeEl) {
    modelGradeEl.innerHTML = `<span class="loading-spinner" aria-hidden="true"></span>${t.scorePending}`;
  }
  if (modelScoreEl) modelScoreEl.textContent = "...";
  if (modelScoreNoteEl) modelScoreNoteEl.textContent = t.scorePendingNote;
  if (modelScoreFactorsEl) modelScoreFactorsEl.innerHTML = "";
}

function renderSupplementFailed() {
  if (scoreRingEl) {
    scoreRingEl.style.setProperty("--score-progress", "0");
    scoreRingEl.dataset.tone = "watch";
  }
  if (modelGradeEl) modelGradeEl.textContent = t.partial;
  if (modelScoreEl) modelScoreEl.textContent = "-";
  if (modelScoreNoteEl) modelScoreNoteEl.textContent = t.supplementFailed;
  if (modelScoreFactorsEl) modelScoreFactorsEl.innerHTML = "";
}

function renderRequestFailed(message = "") {
  if (scoreRingEl) {
    scoreRingEl.style.setProperty("--score-progress", "0");
    scoreRingEl.dataset.tone = "poor";
  }
  if (modelGradeEl) modelGradeEl.textContent = "-";
  if (modelScoreEl) modelScoreEl.textContent = "-";
  if (modelScoreNoteEl) modelScoreNoteEl.textContent = locale === "zh" ? "本次检测未完成" : "This test did not complete.";
  if (modelScoreFactorsEl) modelScoreFactorsEl.innerHTML = "";
  if (speedScoreEl) speedScoreEl.remove();
  latencyChatEl.textContent = "-";
  latencyStreamEl.textContent = "-";
  streamTotalEl.textContent = "-";
  tokensSpeedEl.textContent = "-";
  inputTokensEl.textContent = "-";
  outputTokensEl.textContent = "-";
  if (resultErrorEl) {
    resultErrorEl.hidden = false;
    resultErrorEl.textContent = explainFailure(message);
  }
  if (resultStatusSummaryEl) {
    resultStatusSummaryEl.hidden = true;
    resultStatusSummaryEl.innerHTML = "";
  }
  if (checksEl) {
    checksEl.innerHTML = "";
    checksEl.appendChild(buildHardFailureRescueCardEl(message));
  }
}

function renderTestResult(data, options = {}) {
  const forceFinished = Boolean(data.phase === "quick" && data.pendingSupplement);
  const showFinalScore = options.showFinalScore !== false && (!data.pendingSupplement || forceFinished);
  data.score = capScoreBySpeed(Number(data.score || 0), speedGradeForData(data));
  if (forceFinished) {
    data.pendingSupplement = false;
    const streamCheck = data.checks?.find((item) => item.key === "stream");
    if (streamCheck?.status === "partial") {
      streamCheck.detail = "Streaming result was not finalized in the quick path.";
      streamCheck.detailZh = "快检阶段没有拿到最终流式结果。";
    }
  }
  const kind = data.compatibility === "pass" ? "pass" : data.compatibility === "partial" ? "partial" : "fail";
  if (resultLoadingEl) resultLoadingEl.hidden = true;
  if (resultDetailsEl) resultDetailsEl.hidden = false;
  scoreEl.textContent = `${data.score}%`;
  statusEl.textContent = statusText(kind);
  statusEl.className = `status-pill status-${kind}`;
  verdictTitleEl.textContent = locale === "zh" ? data.verdict.titleZh : data.verdict.title;
  verdictTextEl.textContent = locale === "zh" ? data.verdict.textZh : data.verdict.text;
  if (resultErrorEl) {
    resultErrorEl.hidden = true;
    resultErrorEl.textContent = "";
  }
  if (resultStatusSummaryEl) {
    renderStatusSummary(data);
  }
  testedTargetEl.textContent = t.tested(data.input.baseUrl, data.input.model);
  updateShareLink(data.input);

  renderChecks(data.checks || [], data);
  renderStreamWaterfall(data);
  ensureCopyMarkdownButton();
  lastReportData = data;
  syncVerifiedBadgeUi(data);
  if (data.phase !== "demo") {
    saveRecentRun(data);
  }
  if (showFinalScore) {
    renderModelScore(data);
  } else {
    renderModelScorePending();
  }
  renderDebug(data);
  renderSpeedScore(data);
  latencyChatEl.textContent = fmtMs(data.summary.latencyMs.chat);
  latencyStreamEl.textContent = fmtMs(data.summary.latencyMs.streamingFirstToken);
  streamTotalEl.textContent = fmtMs(data.summary.latencyMs.streamingTotal);
  tokensSpeedEl.textContent = fmtValue(data.summary.tokens?.perSecond);
  inputTokensEl.textContent = fmtValue(data.summary.tokens?.input);
  outputTokensEl.textContent = fmtValue(data.summary.tokens?.output);
}

function mergeSupplementResult(baseData, supplementData) {
  const merged = structuredClone(baseData);
  const stream = supplementData.stream || {};
  const chat = supplementData.chat || {};
  const streamOk = Boolean(stream.ok && String(stream.text || "").includes("data:"));
  const streamCheck = merged.checks?.find((item) => item.key === "stream");
  if (streamCheck) {
    streamCheck.pending = false;
    streamCheck.status = streamOk ? "pass" : "fail";
    streamCheck.detail = streamOk ? "Streaming returned event-style chunks." : "Streaming did not return normal event chunks.";
    streamCheck.detailZh = streamOk ? "流式接口返回了事件格式分片。" : "流式接口没有返回正常事件分片。";
  }

  merged.phase = "supplement";
  merged.pendingSupplement = false;
  merged.summary.latencyMs.streamingFirstToken = stream.timings?.firstByteMs ?? null;
  merged.summary.latencyMs.streamingTotal = stream.timings?.totalMs ?? null;
  merged.summary.supported.streaming = Boolean(stream.ok);

  const outputTokens = chat.usage?.output ?? (chat.outputText ? Math.max(1, Math.round(String(chat.outputText).length / 4)) : null);
  merged.summary.tokens.output = outputTokens;
  merged.summary.tokens.perSecond =
    outputTokens && chat.timings?.totalMs ? Math.round((outputTokens / (chat.timings.totalMs / 1000)) * 10) / 10 : null;

  const failedChecks = merged.checks.filter((item) => item.status === "fail").length;
  const partialChecks = merged.checks.filter((item) => item.status === "partial").length;
  const streamScore = streamOk ? 10 : 0;
  const latencyScore = Math.min(responseLatencyScore(merged.summary.latencyMs), qaLatencyCap(merged.summary.qa));
  const previousStreamPendingScore = 0;
  merged.score = Math.min(100, merged.score + streamScore + latencyScore - previousStreamPendingScore);
  merged.compatibility = failedChecks === 0 && partialChecks === 0 ? "pass" : failedChecks <= 1 ? "partial" : "fail";
  merged.verdict = verdictFromChecks(merged.checks, merged.summary.latencyMs);
  return merged;
}

function setFlowModelsLoaded() {
  if (modelStep) modelStep.hidden = false;
  if (modelSearchInput) modelSearchInput.hidden = false;
  if (modelPicker) modelPicker.hidden = false;
  if (modelFilterBtns.length) {
    modelFilterBtns.forEach((button) => {
      button.hidden = false;
    });
  }
  const filtersWrap = document.querySelector("[data-model-filters]");
  if (filtersWrap) filtersWrap.hidden = false;
  if (fetchModelsBtn) fetchModelsBtn.hidden = true;
  if (resetFlowBtn) resetFlowBtn.hidden = false;
}

function resetResults() {
  clearModelsFailRescue();
  if (resultWrap) resultWrap.hidden = true;
  if (resultLoadingEl) resultLoadingEl.hidden = false;
  if (resultDetailsEl) resultDetailsEl.hidden = true;
  if (checksEl) checksEl.innerHTML = "";
  if (modelGradeEl) modelGradeEl.textContent = "-";
  if (modelScoreEl) modelScoreEl.textContent = "-";
  if (modelScoreNoteEl) modelScoreNoteEl.textContent = "";
  if (modelScoreFactorsEl) modelScoreFactorsEl.innerHTML = "";
  if (speedScoreEl) speedScoreEl.remove();
  if (waterfallEl) {
    waterfallEl.remove();
    waterfallEl = null;
  }
  lastReportData = null;
  syncVerifiedBadgeUi(null);
  if (debugPanelEl) debugPanelEl.hidden = true;
  if (debugOutputEl) debugOutputEl.textContent = "{}";
  if (scoreEl) scoreEl.textContent = "-";
  if (statusEl) statusEl.textContent = "-";
  if (resultErrorEl) {
    resultErrorEl.hidden = true;
    resultErrorEl.textContent = "";
  }
  if (resultStatusSummaryEl) {
    resultStatusSummaryEl.hidden = true;
    resultStatusSummaryEl.innerHTML = "";
  }
  if (testedTargetEl) testedTargetEl.textContent = "-";
  updateShareLink(null);
}

function resetFlow() {
  allModels.length = 0;
  if (modelInput) modelInput.value = defaultCommonModelId;
  selectedModelProfile = defaultCommonModelId;
  selectedModelMode = "fixed";
  selectedCommonModelKey = defaultCommonModelKey;
  if (modelSearchInput) {
    modelSearchInput.value = "";
    modelSearchInput.hidden = true;
  }
  if (modelPicker) {
    modelPicker.innerHTML = `<span class="hint">${locale === "zh" ? "可直接选择常用模型。" : "Choose a common model above."}</span>`;
    modelPicker.hidden = true;
  }
  if (modelStep) modelStep.hidden = false;
  if (fetchModelsBtn) fetchModelsBtn.hidden = false;
  if (resetFlowBtn) resetFlowBtn.hidden = true;
  activeModelFilter = "";
  modelFilterBtns.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.modelFilter === "");
    button.hidden = true;
  });
  const filtersWrap = document.querySelector("[data-model-filters]");
  if (filtersWrap) filtersWrap.hidden = true;
  renderCommonModels(modelInput?.value || defaultCommonModelId);
  resetResults();
  setModelStatus(
    locale === "zh"
      ? `已默认选择 ${defaultCommonModelId}，可直接开始检测。`
      : `Defaulted to ${defaultCommonModelId}. Start the test when ready.`,
    "pass"
  );
}

function renderModelPicker(models, selectedModel = modelInput?.value) {
  if (!modelPicker || !form) return;
  modelPicker.innerHTML = "";

  if (!models.length) {
    modelPicker.innerHTML = `<span class="hint">${t.noMatchingModels}</span>`;
    return;
  }

  models.forEach((model, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "model-card";
    button.dataset.model = model;
    button.textContent = model;
    button.title = model;
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
      selectModel(model, "model_list");
    });

    if (model === selectedModel || (!selectedModel && index === 0)) {
      modelInput.value = model;
      button.classList.add("is-active");
      button.setAttribute("aria-pressed", "true");
    }

    modelPicker.appendChild(button);
  });
}

function normalizeModelId(model) {
  return String(model || "")
    .trim()
    .toLowerCase()
    .replace(/[._]/g, "-");
}

function modelMatchesCandidate(model, candidateId) {
  const modelId = normalizeModelId(model);
  const candidate = normalizeModelId(candidateId);
  return modelId === candidate || modelId.includes(candidate);
}

function availableCommonModels() {
  return commonModels.map((item) => ({ ...item, model: item.id, source: item }));
}

function selectModel(model, source = "model_list") {
  if (!form || !model) return;
  modelInput.value = model;
  selectedModelProfile = model;
  selectedModelMode = source === "model_list" ? "fetched" : "fixed";
  if (source === "model_list") selectedCommonModelKey = "";
  document.querySelectorAll(".model-card, .common-model-card").forEach((card) => {
    const input = card.querySelector(".common-model-id-input");
    const selected =
      card.classList.contains("common-model-card")
        ? source === "common_model" && card.dataset.commonKey === selectedCommonModelKey
        : card.dataset.model === model;
    if (selected && card.dataset.profileModel) selectedModelProfile = card.dataset.profileModel;
    card.classList.toggle("is-active", selected);
    card.setAttribute("aria-pressed", selected ? "true" : "false");
  });
  setModelStatus(t.selectedModel(model), "pass");
  trackEvent("model_selected", { model_family: modelFamily(model), source });
}

function preferredDefaultModel(models) {
  const current = String(modelInput?.value || "").trim();
  if (current && models.includes(current)) return current;
  for (const item of commonModels) {
    if (models.includes(item.id)) return item.id;
  }
  const chatCandidate = models.find((id) => !/embed|tts|whisper|dall-e|image|audio|rerank|moderation/i.test(id));
  return chatCandidate || models[0] || "";
}

function renderCommonModels(selectedModel = modelInput?.value) {
  if (!commonModelsEl) return;
  const allPresets = availableCommonModels();
  commonModelsEl.innerHTML = "";
  if (!allPresets.length) return;

  let visibleModels = allPresets;
  if (!commonModelsExpanded) {
    const featured = FEATURED_MODEL_KEYS.map((k) => allPresets.find((m) => m.key === k)).filter(Boolean);
    const activeItem = allPresets.find((item) =>
      selectedModelMode === "fixed" ? item.key === selectedCommonModelKey : item.model === selectedModel
    );
    if (activeItem && !featured.some((item) => item.key === activeItem.key)) {
      featured[featured.length - 1] = activeItem;
    }
    visibleModels = featured;
  }

  const heading = document.createElement("div");
  heading.className = "common-models-heading";
  heading.innerHTML = `<span>${t.commonModels}</span><span>${
    commonModelsExpanded
      ? locale === "zh"
        ? `全部 ${allPresets.length} 个预设`
        : `${allPresets.length} presets`
      : locale === "zh"
        ? "4 个主力旗舰"
        : "4 flagship presets"
  }</span>`;
  commonModelsEl.appendChild(heading);

  const grid = document.createElement("div");
  grid.className = "common-model-grid";
  visibleModels.forEach((item) => {
    const card = document.createElement("div");
    card.className = "common-model-card";
    card.dataset.commonKey = item.key;
    card.dataset.profileModel = item.profile || item.source?.profile || item.id;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    const isSelected = selectedModelMode === "fixed" ? item.key === selectedCommonModelKey : item.model === selectedModel;
    card.setAttribute("aria-pressed", isSelected ? "true" : "false");
    card.title = item.model;
    if (isSelected) card.classList.add("is-active");
    card.classList.add("has-brand-logo");

    const theme = brandThemeFor(item.model || item.name);
    const logoWrap = document.createElement("span");
    logoWrap.className = "common-model-logo";
    logoWrap.setAttribute("aria-hidden", "true");
    logoWrap.style.background = theme.bg;
    logoWrap.style.borderColor = theme.border;
    logoWrap.style.color = theme.fg;
    logoWrap.innerHTML = theme.svg;

    const textCol = document.createElement("div");
    textCol.className = "common-model-copy";
    const title = document.createElement("strong");
    title.textContent = item.name;
    const idText = document.createElement("span");
    idText.className = "common-model-id-text";
    idText.textContent = item.model;
    const idInput = document.createElement("input");
    idInput.className = "common-model-id-input";
    idInput.value = item.model;
    idInput.spellcheck = false;
    idInput.autocomplete = "off";
    idInput.setAttribute("aria-label", locale === "zh" ? `${item.name} 模型 ID` : `${item.name} model id`);
    idInput.hidden = true;
    textCol.append(title, idText, idInput);

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "common-model-edit";
    editBtn.setAttribute("aria-label", locale === "zh" ? `编辑 ${item.name} 模型 ID` : `Edit ${item.name} model id`);
    editBtn.title = locale === "zh" ? "编辑模型 ID" : "Edit model id";
    editBtn.innerHTML = "✎";
    card.append(logoWrap, textCol, editBtn);

    if (item.badge) {
      const badge = document.createElement("small");
      badge.textContent = item.badge;
      card.appendChild(badge);
    }

    const commitInputValue = () => {
      const nextValue = idInput.value.trim();
      const source = item.source || item;
      source.id = nextValue || source.id;
      item.id = source.id;
      item.model = source.id;
      idInput.value = source.id;
      idText.textContent = source.id;
      card.title = item.id;
      card.classList.remove("is-editing");
      idInput.hidden = true;
      idText.hidden = false;
      if (card.classList.contains("is-active")) {
        modelInput.value = item.id;
        selectedModelProfile = card.dataset.profileModel;
        selectedCommonModelKey = item.key;
        setModelStatus(t.selectedModel(item.id), "pass");
      }
    };

    const openEditor = (event) => {
      event.stopPropagation();
      card.classList.add("is-editing");
      idText.hidden = true;
      idInput.hidden = false;
      idInput.focus();
      idInput.select();
    };

    card.addEventListener("click", () => {
      selectedCommonModelKey = item.key;
      selectModel(idInput.value.trim(), "common_model");
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectedCommonModelKey = item.key;
        selectModel(idInput.value.trim(), "common_model");
      }
    });
    editBtn.addEventListener("click", openEditor);
    idInput.addEventListener("click", (event) => event.stopPropagation());
    idInput.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Enter") {
        event.preventDefault();
        commitInputValue();
        card.focus();
      }
      if (event.key === "Escape") {
        event.preventDefault();
        idInput.value = item.id;
        card.classList.remove("is-editing");
        idInput.hidden = true;
        idText.hidden = false;
        card.focus();
      }
    });
    idInput.addEventListener("keypress", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        event.stopPropagation();
      }
    });
    idInput.addEventListener("change", commitInputValue);
    idInput.addEventListener("blur", commitInputValue);
    grid.appendChild(card);
  });

  commonModelsEl.appendChild(grid);

  if (allPresets.length > 4) {
    const expandRow = document.createElement("div");
    expandRow.className = "model-expand-row";
    const expandBtn = document.createElement("button");
    expandBtn.type = "button";
    expandBtn.className = "model-expand-btn";
    expandBtn.dataset.toggleAllModels = "";
    expandBtn.setAttribute("aria-expanded", commonModelsExpanded ? "true" : "false");
    expandBtn.textContent = commonModelsExpanded
      ? locale === "zh"
        ? "收起模型列表 ⌃"
        : "Collapse model list ⌃"
      : locale === "zh"
        ? `展开全部 ${allPresets.length} 个模型 ⌄`
        : `Show all ${allPresets.length} models ⌄`;
    expandBtn.addEventListener("click", () => {
      commonModelsExpanded = !commonModelsExpanded;
      renderCommonModels(modelInput?.value);
    });
    expandRow.appendChild(expandBtn);
    commonModelsEl.appendChild(expandRow);
  }
}

function filteredModels() {
  const keyword = String(modelSearchInput?.value || "").trim().toLowerCase();
  return allModels.filter((model) => {
    const value = model.toLowerCase();
    const matchesKeyword = !keyword || value.includes(keyword);
    const matchesFilter = !activeModelFilter || value.includes(activeModelFilter);
    return matchesKeyword && matchesFilter;
  });
}

function refreshModelPicker() {
  renderCommonModels(modelInput?.value);
  renderModelPicker(filteredModels(), modelInput?.value);
}

function initDefaultModelShortcuts() {
  const shared = applySharedParams();
  if (modelInput && !modelInput.value) {
    modelInput.value = defaultCommonModelId;
    selectedModelProfile = defaultCommonModelId;
  }
  renderCommonModels(modelInput?.value || defaultCommonModelId);
  setModelStatus(
    shared.baseUrl
      ? locale === "zh"
        ? `已从分享链接预填 ${shared.model || modelInput?.value || defaultCommonModelId}，可直接开始检测。`
        : `Prefilled from a share link with ${shared.model || modelInput?.value || defaultCommonModelId}. Start the test when ready.`
      : locale === "zh"
      ? `已默认选择 ${modelInput?.value || defaultCommonModelId}，可直接开始检测。`
      : `Defaulted to ${modelInput?.value || defaultCommonModelId}. Start the test when ready.`,
    "pass"
  );
}

function ensureVerificationModal() {
  if (verificationModal) return verificationModal;

  const copy =
    locale === "zh"
      ? {
          title: "请先完成滑动验证",
          subtitle: "滑到右侧后开始本次检测。",
          drag: "按住滑块拖到最右侧",
          success: "验证通过，正在开始检测",
          cancel: "取消",
          close: "关闭验证窗口",
          handle: "拖动滑块完成验证",
        }
      : {
          title: "Complete the slider check",
          subtitle: "Slide to the right to start this test.",
          drag: "Drag the slider all the way to the right",
          success: "Verified. Starting the test",
          cancel: "Cancel",
          close: "Close verification dialog",
          handle: "Drag slider to verify",
        };

  const overlay = document.createElement("div");
  overlay.className = "verify-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="verify-dialog" role="dialog" aria-modal="true" aria-labelledby="verify-title">
      <button class="verify-close" type="button" data-verify-close aria-label="${copy.close}">×</button>
      <div class="verify-copy">
        <h3 id="verify-title">${copy.title}</h3>
        <p>${copy.subtitle}</p>
      </div>
      <div class="verify-slider" data-verify-slider>
        <div class="verify-slider-fill" data-verify-fill></div>
        <div class="verify-slider-text" data-verify-label>${copy.drag}</div>
        <button class="verify-thumb" type="button" data-verify-thumb aria-label="${copy.handle}">
          <span>→</span>
        </button>
      </div>
      <div class="verify-actions">
        <button class="btn btn-secondary btn-small" type="button" data-verify-cancel>${copy.cancel}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const slider = overlay.querySelector("[data-verify-slider]");
  const fill = overlay.querySelector("[data-verify-fill]");
  const label = overlay.querySelector("[data-verify-label]");
  const thumb = overlay.querySelector("[data-verify-thumb]");
  const closeBtn = overlay.querySelector("[data-verify-close]");
  const cancelBtn = overlay.querySelector("[data-verify-cancel]");

  const state = {
    overlay,
    slider,
    fill,
    label,
    thumb,
    closeBtn,
    cancelBtn,
    dragText: copy.drag,
    successText: copy.success,
    onSuccess: null,
    dragging: false,
    startX: 0,
    startOffset: 0,
    offset: 0,
  };

  function maxOffset() {
    return Math.max(0, slider.clientWidth - thumb.offsetWidth - 8);
  }

  function applyOffset(nextOffset) {
    const max = maxOffset();
    const clamped = Math.min(max, Math.max(0, nextOffset));
    state.offset = clamped;
    thumb.style.transform = `translateX(${clamped}px)`;
    fill.style.width = `${clamped + thumb.offsetWidth}px`;
    return max ? clamped / max : 0;
  }

  function resetVerification() {
    state.dragging = false;
    slider.classList.remove("is-success");
    label.textContent = state.dragText;
    applyOffset(0);
  }

  function closeVerification() {
    overlay.hidden = true;
    document.body.classList.remove("verify-open");
    state.onSuccess = null;
    resetVerification();
  }

  function completeVerification() {
    slider.classList.add("is-success");
    label.textContent = state.successText;
    trackEvent("human_verify_success");
    const onSuccess = state.onSuccess;
    window.setTimeout(() => {
      closeVerification();
      onSuccess?.();
    }, 220);
  }

  function handlePointerMove(event) {
    if (!state.dragging) return;
    const ratio = applyOffset(state.startOffset + event.clientX - state.startX);
    if (ratio >= 0.98) {
      state.dragging = false;
      completeVerification();
    }
  }

  function handlePointerUp() {
    if (!state.dragging) return;
    state.dragging = false;
    resetVerification();
  }

  thumb.addEventListener("pointerdown", (event) => {
    if (slider.classList.contains("is-success")) return;
    state.dragging = true;
    state.startX = event.clientX;
    state.startOffset = state.offset;
    thumb.setPointerCapture?.(event.pointerId);
  });

  window.addEventListener("pointermove", handlePointerMove);
  window.addEventListener("pointerup", handlePointerUp);
  closeBtn?.addEventListener("click", () => {
    trackEvent("human_verify_cancel");
    closeVerification();
  });
  cancelBtn?.addEventListener("click", () => {
    trackEvent("human_verify_cancel");
    closeVerification();
  });

  verificationModal = {
    open(onSuccess) {
      state.onSuccess = onSuccess;
      overlay.hidden = false;
      document.body.classList.add("verify-open");
      resetVerification();
      trackEvent("human_verify_open");
    },
    close: closeVerification,
  };

  return verificationModal;
}

async function runTestSubmission() {
  if (isTesting) return;
  isTesting = true;
  clearModelsFailRescue();

  if (!modelInput.value && allModels[0]) modelInput.value = allModels[0];

  resultWrap.hidden = false;
  if (resultLoadingEl) resultLoadingEl.hidden = false;
  if (resultDetailsEl) resultDetailsEl.hidden = true;
  scoreEl.textContent = "...";
  statusEl.textContent = t.running;
  statusEl.className = "status-pill status-partial";
  verdictTitleEl.innerHTML = t.runningHtml;
  verdictTextEl.textContent = locale === "zh" ? "正在检查兼容性、延迟、流式输出和响应结构。" : "Checking compatibility, latency, streaming, and response shape.";
  checksEl.innerHTML = "";

  const payload = {
    baseUrl: baseUrlInput.value,
    apiKey: apiKeyInput.value,
    model: modelInput.value,
    targetModel: modelInput.value,
    selectionMode: selectedModelMode,
    probes: selectedProbes(),
  };
  const testMetrics = directoryMetrics(payload.baseUrl, "guide_tester");
  trackEvent("test_start", {
    ...testMetrics,
    model_family: modelFamily(payload.model),
    has_api_key: Boolean(String(payload.apiKey || "").trim()),
  });

  try {
    const quickRes = await fetch("/api/test?phase=quick", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const quickData = await readApiJson(quickRes);
    if (!quickRes.ok) throw new Error(quickData.error || t.requestFailed);

    renderTestResult(quickData);
    trackEvent("test_success", {
      ...testMetrics,
      model_family: modelFamily(payload.model),
      score: quickData.score,
      compatibility: quickData.compatibility,
      qa_rate: quickData.summary?.qa?.rate ?? null,
      latency_ms: quickData.summary?.latencyMs?.chat ?? null,
    });
  } catch (error) {
    if (resultLoadingEl) resultLoadingEl.hidden = true;
    if (resultDetailsEl) resultDetailsEl.hidden = false;
    scoreEl.textContent = "-";
    statusEl.textContent = t.fail;
    statusEl.className = "status-pill status-fail";
    verdictTitleEl.textContent = t.unavailable;
    verdictTextEl.textContent = locale === "zh" ? "接口连接失败，请查看下面的原因提示。" : "The endpoint could not be tested. See the reason below.";
    checksEl.innerHTML = "";
    renderRequestFailed(error.message);
    trackEvent("test_failure", {
      ...testMetrics,
      model_family: modelFamily(payload.model),
    });
  } finally {
    isTesting = false;
  }
}

toggleKeyBtn?.addEventListener("click", () => {
  const isHidden = apiKeyInput.type === "password";
  apiKeyInput.type = isHidden ? "text" : "password";
  toggleKeyBtn.textContent = isHidden ? t.hide : t.show;
  toggleKeyBtn.setAttribute("aria-label", isHidden ? t.hideKey : t.showKey);
  toggleKeyBtn.title = isHidden ? t.hideKey : t.showKey;
});

modelSearchInput?.addEventListener("input", () => {
  const visibleCount = filteredModels().length;
  refreshModelPicker();
  if (allModels.length) {
    setModelStatus(t.showingModels(visibleCount, allModels.length), visibleCount ? "pass" : "partial");
  }
});

modelFilterBtns.forEach((button) => {
  button.addEventListener("click", () => {
    activeModelFilter = button.dataset.modelFilter || "";
    modelFilterBtns.forEach((item) => item.classList.toggle("is-active", item === button));
    const visibleCount = filteredModels().length;
    refreshModelPicker();
    if (allModels.length) {
      setModelStatus(t.showingModels(visibleCount, allModels.length), visibleCount ? "pass" : "partial");
    }
  });
});

resetFlowBtn?.addEventListener("click", resetFlow);

shareLinkBtn?.addEventListener("click", async () => {
  const shareUrl = shareLinkBtn.dataset.shareUrl || buildShareLink();
  if (!shareUrl) return;
  try {
    await copyText(shareUrl);
    const labelSpan = shareLinkBtn.querySelector("span");
    if (labelSpan) {
      const orig = shareLinkBtn.dataset.origLabel || labelSpan.textContent;
      shareLinkBtn.dataset.origLabel = orig;
      labelSpan.textContent = locale === "zh" ? "已复制" : "Copied";
      window.setTimeout(() => {
        labelSpan.textContent = orig;
      }, 1600);
    }
    showTemporaryNotice(t.shareCopied, "success");
    trackEvent("share_link_copied");
  } catch {
    showTemporaryNotice(t.shareFailed, "fail");
  }
});

demoTestBtn?.addEventListener("click", () => {
  if (isTesting) return;
  warmUpBackend();
  resetResults();
  if (resultWrap) resultWrap.hidden = false;
  renderTestResult(demoResultData());
  setModelStatus(t.demoReady, "pass");
  resultWrap?.scrollIntoView({ behavior: "smooth", block: "start" });
  trackEvent("demo_test_viewed");
});

baseUrlInput?.addEventListener("focus", warmUpBackend, { once: true });
apiKeyInput?.addEventListener("focus", warmUpBackend, { once: true });

document.addEventListener("click", async (event) => {
  const copyBtn = event.target.closest?.("[data-copy-url]");
  if (copyBtn) {
    const urlToCopy = String(copyBtn.dataset.copyUrl || "").trim();
    if (!urlToCopy) return;
    try {
      await copyText(urlToCopy);
      const original = copyBtn.dataset.originalLabel || copyBtn.textContent;
      copyBtn.dataset.originalLabel = original;
      copyBtn.textContent = locale === "zh" ? "已复制" : "Copied";
      copyBtn.classList.add("is-copied");
      window.setTimeout(() => {
        copyBtn.textContent = original;
        copyBtn.classList.remove("is-copied");
      }, 1600);
      showTemporaryNotice(locale === "zh" ? `已复制：${urlToCopy}` : `Copied: ${urlToCopy}`, "success");
      trackEvent("base_url_copied", baseUrlDirectory ? directoryMetrics(urlToCopy, "directory") : { copied_url: urlToCopy });
    } catch {
      showTemporaryNotice(locale === "zh" ? "复制失败，请手动复制。" : "Copy failed. Please copy manually.", "fail");
    }
    return;
  }

  const fillBtn = event.target.closest?.("[data-fill-url]");
  if (fillBtn && baseUrlInput) {
    const urlToFill = String(fillBtn.dataset.fillUrl || "").trim();
    if (!urlToFill) return;
    if (baseUrlDirectory && baseUrlInput.value.trim().replace(/\/+$/, "") !== urlToFill) {
      if (apiKeyInput?.value) {
        const message = locale === "zh"
          ? "切换地址会清空当前 API Key，请使用新平台的密钥。继续切换吗？"
          : "Switching endpoints clears the current API key. Continue and enter a key for the new provider?";
        if (!window.confirm(message)) return;
        apiKeyInput.value = "";
      }
      resetFlow();
    }
    warmUpBackend();
    baseUrlInput.value = urlToFill;
    const toolEl = document.querySelector("#test-tool") || form;
    toolEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      apiKeyInput?.focus();
    }, 280);
    setModelStatus(
      locale === "zh"
        ? `已填入 ${urlToFill}，输入 API Key 即可开始检测。`
        : `Filled ${urlToFill}. Paste your API key to test connectivity.`,
      "pass"
    );
    trackEvent("base_url_prefilled", baseUrlDirectory
      ? directoryMetrics(urlToFill, fillBtn.closest("[data-bu-cat]") ? "directory" : "tester_preset")
      : { filled_url: urlToFill });
  }
});

baseUrlInput?.addEventListener("blur", () => {
  if (trackedInputSteps.has("base_url")) return;
  if (!String(baseUrlInput.value || "").trim()) return;
  trackedInputSteps.add("base_url");
  trackEvent("base_url_entered");
});

apiKeyInput?.addEventListener("blur", () => {
  if (trackedInputSteps.has("api_key")) return;
  if (!String(apiKeyInput.value || "").trim()) return;
  trackedInputSteps.add("api_key");
  trackEvent("api_key_entered");
});

fetchModelsBtn?.addEventListener("click", async () => {
  if (!requireCredentials()) return;
  resetResults();
  setModelStatus(t.fetchingModels, "partial");
  trackEvent("models_fetch_start", {
    has_api_key: Boolean(String(apiKeyInput.value || "").trim()),
  });
  if (modelStep) modelStep.hidden = false;
  if (modelPicker) modelPicker.innerHTML = `<span class="hint">${t.loadingModels}</span>`;

  try {
    const res = await fetch("/api/models", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        baseUrl: baseUrlInput.value,
        apiKey: apiKeyInput.value,
      }),
    });
    const data = await readApiJson(res);
    if (!res.ok) throw new Error(data.error || "Failed to fetch models.");

    allModels.length = 0;
    allModels.push(...data.models);
    if (modelSearchInput) modelSearchInput.value = "";
    activeModelFilter = "";
    modelFilterBtns.forEach((button) => button.classList.toggle("is-active", button.dataset.modelFilter === ""));
    const defaultModel = preferredDefaultModel(data.models);
    if (defaultModel) {
      modelInput.value = defaultModel;
      selectedModelProfile = defaultModel;
      selectedModelMode = "fetched";
    }
    renderCommonModels(defaultModel);
    renderModelPicker(filteredModels(), defaultModel);
    if (defaultModel) selectModel(defaultModel, "model_list");
    setFlowModelsLoaded();
    setModelStatus(
      defaultModel
        ? `${t.loadedModels(data.models.length, data.timings.totalMs)} ${t.selectedModel(defaultModel)}`
        : `${t.loadedModels(data.models.length, data.timings.totalMs)} ${t.selectModel}`,
      "pass"
    );
    trackEvent("models_fetch_success", {
      model_count: data.models.length,
      latency_ms: data.timings.totalMs,
    });
  } catch (error) {
    setModelStatus(error.message, "fail");
    if (modelPicker) modelPicker.innerHTML = `<span class="hint">${error.message}</span>`;
    renderModelsFailRescue(error.message);
    trackEvent("models_fetch_failure");
  }
});

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (document.activeElement?.classList.contains("common-model-id-input")) return;
  if (isTesting) return;
  if (!requireCredentials()) return;
  ensureVerificationModal().open(() => {
    void runTestSubmission();
  });
});

const RECENT_STORAGE_KEY = "apilatency_recent_runs_v1";
const QUICK_PROVIDERS = [
  { label: "OpenAI", url: "https://api.openai.com/v1" },
  { label: "OpenRouter", url: "https://openrouter.ai/api/v1" },
  { label: "Gemini", url: "https://generativelanguage.googleapis.com/v1beta/openai" },
  { label: "Groq", url: "https://api.groq.com/openai/v1" },
  { label: "DeepSeek", url: "https://api.deepseek.com/v1" },
  { label: "Together", url: "https://api.together.xyz/v1" },
];

function readRecentRuns() {
  try {
    const raw = window.localStorage.getItem(RECENT_STORAGE_KEY);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveRecentRun(data) {
  try {
    const rawUrl = String(data?.input?.baseUrl || "").trim();
    if (!rawUrl) return;
    let host = rawUrl;
    try {
      host = new URL(rawUrl).host + new URL(rawUrl).pathname.replace(/\/+$/, "");
    } catch {
      host = rawUrl;
    }
    const entry = {
      baseUrl: rawUrl,
      host,
      model: String(data?.input?.model || "-"),
      score: Number(data?.score ?? 0),
      ttftMs: data?.summary?.latencyMs?.streamingFirstToken ?? null,
      tps: data?.summary?.tokens?.perSecond ?? null,
      ts: Date.now(),
    };
    const next = [entry, ...readRecentRuns().filter((r) => !(r.baseUrl === entry.baseUrl && r.model === entry.model))].slice(0, 5);
    window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
    refreshRecentRunsUi();
  } catch {
    // Ignore localStorage quota/privacy errors
  }
}

function refreshRecentRunsUi() {
  const countEl = document.querySelector("[data-recent-count]");
  const listEl = document.querySelector("[data-recent-list]");
  const runs = readRecentRuns();
  if (countEl) countEl.textContent = String(runs.length);
  if (!listEl) return;
  if (!runs.length) {
    listEl.innerHTML = `<div class="hint" style="margin:0">${
      locale === "zh"
        ? "暂无本地记录。完成一次真实检测后，这里会保存最近 5 条网关的得分与 TTFT（绝不保存 Key）方便横向对比。"
        : "No local runs yet. Complete a live test to compare up to 5 gateways side-by-side here (keys are never stored)."
    }</div>`;
    return;
  }
  listEl.innerHTML = runs
    .map((item) => {
      const scoreClass = item.score >= 85 ? "is-good" : item.score >= 60 ? "is-warn" : "is-bad";
      return `<div class="recent-run-row">
        <span class="recent-run-host" title="${item.baseUrl}">${item.host}</span>
        <span class="recent-run-meta">${item.model}</span>
        <span class="recent-run-meta">TTFT ${fmtMs(item.ttftMs)}</span>
        <span class="recent-run-score ${scoreClass}">${item.score}%</span>
        <button class="inline-action-btn" type="button" data-fill-url="${item.baseUrl}">${locale === "zh" ? "填入" : "Use"}</button>
      </div>`;
    })
    .join("");
}

function renderStreamWaterfall(data) {
  if (!checksEl || !checksEl.parentNode) return;
  const streamMeta = data.summary?.streaming || {};
  const ttft = streamMeta.ttftMs ?? data.summary?.latencyMs?.streamingFirstToken;
  const ttfb = streamMeta.ttfbMs ?? data.summary?.latencyMs?.ttfb ?? null;
  const total = streamMeta.totalMs ?? data.summary?.latencyMs?.streamingTotal;
  if (!Number.isFinite(ttft) || !Number.isFinite(total) || total <= 0) {
    if (waterfallEl) {
      waterfallEl.remove();
      waterfallEl = null;
    }
    return;
  }
  const safeTtft = Math.max(0, Math.min(ttft, total));
  const streamBody = Math.max(0, total - safeTtft);
  const ttftPct = Math.round((safeTtft / total) * 100);
  const streamPct = Math.max(0, 100 - ttftPct);
  const chunks = streamMeta.chunkCount ?? null;
  const itlP95 = streamMeta.itlP95Ms ?? data.summary?.latencyMs?.itlP95 ?? null;
  const maxStall = streamMeta.maxStallMs ?? data.summary?.latencyMs?.maxStall ?? null;
  const isBuffered =
    typeof streamMeta.isBuffered === "boolean"
      ? streamMeta.isBuffered
      : total >= 600 && ttftPct >= 88 && (chunks === null || chunks <= 3);
  const hasStall = Boolean(streamMeta.hasMidStreamStall);
  const hasReasoning = Boolean(streamMeta.hasReasoningStream);

  if (!waterfallEl || !waterfallEl.isConnected) {
    waterfallEl = document.createElement("div");
    waterfallEl.className = "stream-waterfall";
    waterfallEl.dataset.streamWaterfall = "";
    checksEl.parentNode.insertBefore(waterfallEl, checksEl);
  }

  const badgeText = isBuffered
    ? locale === "zh"
      ? `疑似代理缓冲 (${chunks ?? "?"} 分片 · 首字占 ${ttftPct}%)`
      : `Possible Proxy Buffering (${chunks ?? "?"} chunks · ${ttftPct}% wait)`
    : hasStall
      ? locale === "zh"
        ? `流式卡顿警告 (最大停顿 ${fmtMs(maxStall)})`
        : `Mid-Stream Stall (${fmtMs(maxStall)} pause)`
      : locale === "zh"
        ? `无缓冲真流式 (${chunks ?? "-"} 分片${hasReasoning ? " · 含思考流" : ""})`
        : `Unbuffered SSE (${chunks ?? "-"} chunks${hasReasoning ? " · Reasoning" : ""})`;

  const extraItems = [
    Number.isFinite(ttfb) ? `<span class="waterfall-legend-item">TTFB: ${fmtMs(ttfb)}</span>` : "",
    Number.isFinite(itlP95) ? `<span class="waterfall-legend-item">ITL P95: ${fmtMs(itlP95)}</span>` : "",
    Number.isFinite(maxStall) ? `<span class="waterfall-legend-item">${locale === "zh" ? "最大停顿" : "Max stall"}: ${fmtMs(maxStall)}</span>` : "",
  ]
    .filter(Boolean)
    .join("");

  waterfallEl.innerHTML = `
    <div class="waterfall-head">
      <strong>${locale === "zh" ? "流式响应时间轴（真 TTFT 首字等待 vs 持续解码吐字）" : "SSE Streaming Waterfall (True TTFT vs Decode Stream)"}</strong>
      <span class="waterfall-badge ${isBuffered || hasStall ? "is-buffered" : "is-clean"}">${badgeText}</span>
    </div>
    <div class="waterfall-track" role="img" aria-label="TTFT ${ttftPct}% vs Streaming ${streamPct}%">
      <div class="waterfall-seg-ttft ${isBuffered || hasStall ? "is-buffered" : ""}" style="width: ${Math.max(4, ttftPct)}%"></div>
      <div class="waterfall-seg-stream" style="width: ${Math.max(4, streamPct)}%"></div>
    </div>
    <div class="waterfall-legend">
      <span class="waterfall-legend-item"><span class="legend-swatch" style="background:${isBuffered || hasStall ? "#d97706" : "#3b82f6"}"></span>TTFT: ${fmtMs(safeTtft)} (${ttftPct}%)</span>
      <span class="waterfall-legend-item"><span class="legend-swatch" style="background:#10b981"></span>${locale === "zh" ? "解码吐字" : "Decode"}: ${fmtMs(streamBody)} (${streamPct}%)</span>
      <span class="waterfall-legend-item">${locale === "zh" ? "总耗时" : "Total"}: ${fmtMs(total)}</span>
      ${extraItems}
    </div>
  `;
}

function buildMarkdownReport(data) {
  if (!data) return "";
  const host = data.input?.baseUrl || "-";
  const model = data.input?.model || "-";
  const lat = data.summary?.latencyMs || {};
  const tok = data.summary?.tokens || {};
  const stream = data.summary?.streaming || {};
  const rows = [
    `### API Latency Test Report (\`${model}\`)`,
    "",
    `- **Endpoint**: \`${host}\``,
    `- **Quality Score**: **${data.score}%** (${t.scoreGrades[modelGrade(Number(data.score || 0))] || "-"})`,
    "",
    "| Metric | Result |",
    "| :--- | :--- |",
    `| Network TTFB | ${fmtMs(lat.ttfb)} |`,
    `| True TTFT (First Token) | ${fmtMs(lat.streamingFirstToken)} |`,
    `| Decode Throughput | ${fmtValue(tok.perSecond, " tokens/sec")} |`,
    `| ITL P95 / Max Stall | ${fmtMs(lat.itlP95)} / ${fmtMs(lat.maxStall)} |`,
    `| Streaming Total / Chunks | ${fmtMs(lat.streamingTotal)} (${stream.chunkCount ?? "-"} chunks, ${stream.isBuffered ? "buffered" : "unbuffered"}) |`,
    `| Input / Output Tokens | ${fmtValue(tok.input)} / ${fmtValue(tok.output)} |`,
    "",
    ...(data.checks || []).map((c) => `- **${c.label}**: \`${c.status.toUpperCase()}\` — ${c.detail}`),
    "",
    `_Verified via [apilatencytest.com](https://apilatencytest.com)_`,
  ];
  return rows.join("\n");
}

function isCleanVerifiedReport(data) {
  if (!data || data.pendingSupplement) return false;
  const score = Number(data.score || 0);
  const checks = Array.isArray(data.checks) ? data.checks : [];
  if (score < 92 || checks.length < 4) return false;
  return checks.every((c) => c.status === "pass");
}

function buildVerifiedEmbedSnippets(data) {
  const baseOrigin = "https://apilatencytest.com";
  const pathPrefix = locale === "zh" ? "/zh" : "/";
  const verifyUrlObj = new URL(pathPrefix, baseOrigin);
  if (data?.input?.baseUrl && data.phase !== "demo") {
    verifyUrlObj.searchParams.set("baseUrl", data.input.baseUrl);
  }
  if (data?.input?.model) {
    verifyUrlObj.searchParams.set("model", data.input.model);
  }
  const verifyUrl = verifyUrlObj.toString();
  const badgeImgUrl = `${baseOrigin}/verified-badge.svg`;
  const modelLabel = String(data?.input?.model || "OpenAI-Compatible API").replace(/["<>]/g, "");
  const altText =
    locale === "zh"
      ? `API Latency Test 零隐藏注入与无缓冲真流式实测通过 (${modelLabel})`
      : `Verified Clean Token Billing & Unbuffered SSE on API Latency Test (${modelLabel})`;

  const markdown = `[![${altText}](${badgeImgUrl})](${verifyUrl})`;
  const html = `<a href="${verifyUrl}" target="_blank" rel="noopener" title="${altText}"><img src="${badgeImgUrl}" alt="${altText}" width="248" height="24" style="height:24px;width:auto;vertical-align:middle" /></a>`;
  return { markdown, html, badgeImgUrl };
}

function syncVerifiedBadgeUi(data) {
  injectDiagnosticAddonStyles();
  const head = document.querySelector(".model-score-head");
  const panel = document.querySelector(".model-score-panel");
  if (!head || !panel) return;

  let badgeBtn = head.querySelector("[data-toggle-verified-badge]");
  let drawer = panel.querySelector("[data-verified-badge-drawer]");

  if (!isCleanVerifiedReport(data)) {
    if (badgeBtn) badgeBtn.hidden = true;
    if (drawer) drawer.hidden = true;
    return;
  }

  let actions = head.querySelector(".report-actions");
  if (!actions) {
    ensureCopyMarkdownButton();
    actions = head.querySelector(".report-actions");
  }
  if (!badgeBtn && actions) {
    badgeBtn = document.createElement("button");
    badgeBtn.type = "button";
    badgeBtn.className = "share-link-btn is-verified-btn";
    badgeBtn.dataset.toggleVerifiedBadge = "";
    badgeBtn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg><span>${
      locale === "zh" ? "验真徽章" : "Verified Badge"
    }</span>`;
    actions.appendChild(badgeBtn);
  }

  if (!drawer) {
    drawer = document.createElement("div");
    drawer.className = "verified-badge-drawer";
    drawer.dataset.verifiedBadgeDrawer = "";
    drawer.hidden = true;
    drawer.innerHTML = `
      <div class="verified-badge-preview">
        <img src="/verified-badge.svg" alt="API Latency Test Verified Clean API badge" width="210" height="20" />
      </div>
      <p class="verified-badge-note">${
        locale === "zh"
          ? "当前接口全项通过（无隐藏 Token 注入 · 真无缓冲流式）。服务商或开源项目可嵌入官网或 README 供用户一键复测："
          : "All integrity checks passed (1:1 clean token billing & unbuffered SSE). Embed in your docs or GitHub README for 1-click user verification:"
      }</p>
      <div class="verified-badge-btns">
        <button type="button" data-copy-badge="md">${locale === "zh" ? "复制 Markdown 徽章" : "Copy Markdown"}</button>
        <button type="button" data-copy-badge="html">${locale === "zh" ? "复制官网 HTML 徽章" : "Copy HTML"}</button>
      </div>
    `;
    panel.appendChild(drawer);

    drawer.querySelectorAll("[data-copy-badge]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!lastReportData) return;
        const snippets = buildVerifiedEmbedSnippets(lastReportData);
        const kind = btn.dataset.copyBadge;
        const val = kind === "html" ? snippets.html : snippets.markdown;
        try {
          await copyText(val);
          showTemporaryNotice(
            locale === "zh"
              ? kind === "html"
                ? "HTML 验真徽章代码已复制。"
                : "Markdown 验真徽章已复制。"
              : kind === "html"
                ? "HTML verified badge copied."
                : "Markdown verified badge copied.",
            "success"
          );
          trackEvent("verified_badge_copied", { format: kind });
        } catch {
          showTemporaryNotice(locale === "zh" ? "复制失败。" : "Copy failed.", "fail");
        }
      });
    });

    badgeBtn?.addEventListener("click", () => {
      drawer.hidden = !drawer.hidden;
      if (!drawer.hidden) {
        trackEvent("verified_badge_opened");
      }
    });
  }

  if (badgeBtn) badgeBtn.hidden = false;
}

function ensureCopyMarkdownButton() {
  const head = document.querySelector(".model-score-head");
  if (!head || head.querySelector("[data-copy-markdown]")) return;
  let actions = head.querySelector(".report-actions");
  if (!actions) {
    actions = document.createElement("div");
    actions.className = "report-actions";
    if (shareLinkBtn && shareLinkBtn.parentNode === head) {
      head.appendChild(actions);
      actions.appendChild(shareLinkBtn);
    } else {
      head.appendChild(actions);
    }
  }
  const mdBtn = document.createElement("button");
  mdBtn.type = "button";
  mdBtn.className = "share-link-btn";
  mdBtn.dataset.copyMarkdown = "";
  mdBtn.innerHTML = `<span>${locale === "zh" ? "复制 MD" : "Copy MD"}</span>`;
  mdBtn.addEventListener("click", async () => {
    const md = buildMarkdownReport(lastReportData);
    if (!md) return;
    try {
      await copyText(md);
      showTemporaryNotice(locale === "zh" ? "Markdown 诊断报告已复制。" : "Markdown benchmark report copied.", "success");
      trackEvent("markdown_report_copied");
    } catch {
      showTemporaryNotice(locale === "zh" ? "复制失败。" : "Could not copy Markdown.", "fail");
    }
  });
  actions.prepend(mdBtn);
}

function enhanceWorkbenchChrome() {
  mountUpstreamStatusStrip();
  if (!form || form.dataset.workbenchEnhanced === "1") return;
  form.dataset.workbenchEnhanced = "1";

  // 1. Top Workbench Segmented Mode Bar + Local Recent Runs Drawer
  const bar = document.createElement("div");
  bar.className = "workbench-bar";
  bar.innerHTML = `
    <div class="mode-tabs" role="tablist" aria-label="${locale === "zh" ? "检测模式" : "Diagnostic mode"}">
      <button type="button" class="mode-tab is-active" data-mode-tab="endpoint"><span class="inline-btn-icon">${uiIconSvg("pulse")}</span><span>${locale === "zh" ? "接口与流式检测" : "Endpoint & SSE"}</span></button>
      <button type="button" class="mode-tab" data-mode-tab="presets"><span class="inline-btn-icon">${uiIconSvg("sliders")}</span><span>${locale === "zh" ? "主流平台预设" : "Provider Presets"}</span></button>
      <a class="mode-tab" href="${locale === "zh" ? "/zh/load-test" : "/load-test"}"><span class="inline-btn-icon">${uiIconSvg("gauge")}</span><span>${locale === "zh" ? "并发压测 ↗" : "Load Benchmark ↗"}</span></a>
    </div>
    <button type="button" class="recent-runs-btn" data-toggle-recent aria-expanded="false">
      <span class="inline-btn-icon">${uiIconSvg("history")}</span>
      <span>${locale === "zh" ? "本地对比历史" : "Recent runs"}</span>
      <span class="recent-runs-count" data-recent-count>0</span>
    </button>
  `;

  const drawer = document.createElement("div");
  drawer.className = "recent-runs-drawer";
  drawer.hidden = true;
  drawer.dataset.recentDrawer = "";
  drawer.innerHTML = `
    <div class="recent-runs-head">
      <span>${locale === "zh" ? "本地检测历史（仅存域名、模型与耗时，不存 Key）" : "Local benchmark history (host & metrics only — keys never stored)"}</span>
      <button type="button" class="recent-runs-clear" data-clear-recent>${locale === "zh" ? "清空" : "Clear"}</button>
    </div>
    <div class="recent-runs-list" data-recent-list></div>
  `;

  form.prepend(drawer);
  form.prepend(bar);

  const recentBtn = bar.querySelector("[data-toggle-recent]");
  recentBtn?.addEventListener("click", () => {
    drawer.hidden = !drawer.hidden;
    recentBtn.setAttribute("aria-expanded", drawer.hidden ? "false" : "true");
    if (!drawer.hidden) refreshRecentRunsUi();
  });
  drawer.querySelector("[data-clear-recent]")?.addEventListener("click", () => {
    try {
      window.localStorage.removeItem(RECENT_STORAGE_KEY);
    } catch {}
    refreshRecentRunsUi();
  });
  refreshRecentRunsUi();

  // 2. Prefix SVG icons on Base URL & API Key + Quick Provider Presets bar
  if (baseUrlInput && !baseUrlInput.parentNode.classList.contains("input-with-icon")) {
    const wrap = document.createElement("div");
    wrap.className = "input-with-icon";
    baseUrlInput.parentNode.insertBefore(wrap, baseUrlInput);
    wrap.innerHTML = `<svg class="input-prefix-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`;
    wrap.appendChild(baseUrlInput);

    const presetBar = document.createElement("div");
    presetBar.className = "quick-presets-bar";
    presetBar.dataset.quickPresetsBar = "";
    presetBar.innerHTML = `<span class="quick-preset-label">${locale === "zh" ? "快填:" : "Quick fill:"}</span>` +
      QUICK_PROVIDERS.map(
        (p) => `<button type="button" class="quick-preset-chip" data-fill-url="${p.url}"><span class="inline-brand-icon" aria-hidden="true">${brandSvgFor(p.label)}</span><span>${p.label}</span></button>`
      ).join("");
    wrap.insertAdjacentElement("afterend", presetBar);

    bar.querySelectorAll("[data-mode-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        bar.querySelectorAll("[data-mode-tab]").forEach((b) => b.classList.toggle("is-active", b === tabBtn));
        if (tabBtn.dataset.modeTab === "presets") {
          presetBar.style.outline = "2px solid #09090b";
          presetBar.style.outlineOffset = "4px";
          presetBar.style.borderRadius = "8px";
          window.setTimeout(() => {
            presetBar.style.outline = "";
          }, 1200);
          baseUrlInput.focus();
        }
      });
    });
  }

  if (apiKeyInput && apiKeyInput.parentNode.classList.contains("secret-field")) {
    const keyIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    keyIcon.setAttribute("class", "input-prefix-icon");
    keyIcon.setAttribute("viewBox", "0 0 24 24");
    keyIcon.setAttribute("fill", "none");
    keyIcon.setAttribute("stroke", "currentColor");
    keyIcon.setAttribute("stroke-width", "2");
    keyIcon.setAttribute("stroke-linecap", "round");
    keyIcon.setAttribute("stroke-linejoin", "round");
    keyIcon.setAttribute("aria-hidden", "true");
    keyIcon.style.top = "50%";
    keyIcon.style.transform = "translateY(-50%)";
    keyIcon.style.zIndex = "2";
    keyIcon.innerHTML = '<path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"></path>';
    apiKeyInput.parentNode.prepend(keyIcon);
    apiKeyInput.style.paddingLeft = "36px";
  }

  // 3. Optional 2026 production compatibility probes strip (Tool Calling, JSON Schema, /v1/responses)
  const actionRow = form.querySelector(".action-row");
  if (actionRow && !form.querySelector(".pro-probes-bar")) {
    const probesBar = document.createElement("div");
    probesBar.className = "pro-probes-bar";
    probesBar.innerHTML = `
      <span class="pro-probes-label">${locale === "zh" ? "进阶兼容探针（可选）:" : "Optional 2026 probes:"}</span>
      <label class="pro-probe-chip" title="${locale === "zh" ? "检测网关是否真实透传 tools 并返回合法 tool_calls" : "Verify gateway forwards tools and returns valid tool_calls"}">
        <input type="checkbox" data-probe="tools" />
        <span class="inline-btn-icon">${uiIconSvg("wrench")}</span>
        <span>Tool Calling</span>
      </label>
      <label class="pro-probe-chip" title="${locale === "zh" ? "检测 response_format strict json_schema 是否正常执行" : "Verify strict response_format json_schema enforcement"}">
        <input type="checkbox" data-probe="jsonSchema" />
        <span class="inline-btn-icon">${uiIconSvg("braces")}</span>
        <span>JSON Schema</span>
      </label>
      <label class="pro-probe-chip" title="${locale === "zh" ? "检测新版 OpenAI /v1/responses 流式协议（Codex / Agents 必备）" : "Verify OpenAI /v1/responses streaming compatibility"}">
        <input type="checkbox" data-probe="responsesApi" />
        <span class="inline-btn-icon">${uiIconSvg("zap")}</span>
        <span>/v1/responses</span>
      </label>
    `;
    actionRow.insertAdjacentElement("beforebegin", probesBar);
  }

  // 4. Move verbose key warning into sleek emerald-shield trust badge in action row
  const keyFieldNote = apiKeyInput?.closest(".field")?.querySelector(".field-note");
  if (actionRow && !actionRow.querySelector(".workbench-trust")) {
    if (keyFieldNote) keyFieldNote.hidden = true;
    const trust = document.createElement("div");
    trust.className = "workbench-trust";
    trust.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg><span>${
      locale === "zh"
        ? "内存即测即焚 · 绝不存储或记录 API Key"
        : "Memory-only probe · Zero key storage or logging"
    }</span>`;
    actionRow.prepend(trust);
  }
}

initDefaultModelShortcuts();
enhanceWorkbenchChrome();
