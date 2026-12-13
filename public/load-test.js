import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { brandSvgFor, uiIconSvg } from "/brand-icons.js";

mountUpstreamStatusStrip();

const locale = (document.body.dataset.locale || document.documentElement.lang || "en").toLowerCase().startsWith("zh")
  ? "zh"
  : "en";

const COPY = {
  en: {
    quickFill: "Quick fill:",
    startBtn: "Start Load Benchmark",
    runningBtn: "Running benchmark…",
    none: "None",
    noSlo: "No concurrency step met SLO",
    doneTitle: "Benchmark Complete",
    summary: (levels, ratioPct) => `Completed ${levels} concurrency step${levels === 1 ? "" : "s"}; valid completion threshold set to ${ratioPct}%.`,
    config: (c) => `Model: ${c.model}  |  Target input: ${c.requestedInputTokens} tok (random prefix cache-bypass)  |  Max output: ${c.requestedOutputTokens} tok  |  Step: ${c.durationSeconds}s  |  Warmup: ${c.warmupSeconds}s`,
    pass: "PASS",
    fail: "FAIL",
    runningHint: "Warming up and executing stepped concurrency ladder — keep this tab open…",
    doneHint: "Benchmark finished. Truncated responses below the minimum output ratio are excluded from speed percentiles but counted in total requests.",
    failPrefix: "Load benchmark failed: ",
    demoFilled: "Local demo parameters loaded — click “Start Load Benchmark” to run.",
    defaultFail: "Load benchmark failed",
  },
  zh: {
    quickFill: "快填:",
    startBtn: "开始压测",
    runningBtn: "压测进行中…",
    none: "无",
    noSlo: "没有档位满足 SLO",
    doneTitle: "压测完成",
    summary: (levels, ratioPct) => `共完成 ${levels} 个并发档位；有效输出比例阈值为 ${ratioPct}%。`,
    config: (c) => `模型：${c.model}｜目标输入：${c.requestedInputTokens} token（随机前缀防 KV 缓存）｜输出上限：${c.requestedOutputTokens} token｜每档：${c.durationSeconds}s｜预热：${c.warmupSeconds}s`,
    pass: "通过",
    fail: "未通过",
    runningHint: "正在预热并执行并发阶梯，请保持页面打开…",
    doneHint: "压测完成。低于最低输出比例的请求已从性能统计中剔除，但仍保留在请求总数中。",
    failPrefix: "压测失败：",
    demoFilled: "已填入本地 Demo 参数；点击“开始压测”执行。",
    defaultFail: "压测失败",
  },
};

const t = COPY[locale];

const form = document.querySelector("[data-load-form]");
const statusEl = document.querySelector("[data-load-status]");
const resultsEl = document.querySelector("[data-load-results]");
const rowsEl = document.querySelector("[data-load-rows]");
const maxConcurrencyEl = document.querySelector("[data-max-concurrency]");
const verdictEl = document.querySelector("[data-load-verdict]");
const summaryEl = document.querySelector("[data-load-summary]");
const configEl = document.querySelector("[data-load-config]");
const notesEl = document.querySelector("[data-load-notes]");
const startButton = document.querySelector("[data-start-load]");
const demoButton = document.querySelector("[data-demo-load]");
const presetsEl = document.querySelector("[data-load-presets]");

const QUICK_PROVIDERS = [
  { label: "OpenAI", url: "https://api.openai.com/v1", model: "gpt-6.2-sol" },
  { label: "OpenRouter", url: "https://openrouter.ai/api/v1", model: "qwen4-max" },
  { label: "Gemini", url: "https://generativelanguage.googleapis.com/v1beta/openai", model: "gemini-3.8-flash" },
  { label: "Groq", url: "https://api.groq.com/openai/v1", model: "deepseek-v4.1-flash" },
  { label: "DeepSeek", url: "https://api.deepseek.com/v1", model: "deepseek-v4-pro" },
  { label: "Together", url: "https://api.together.xyz/v1", model: "qwen4-max" },
];

if (presetsEl) {
  presetsEl.innerHTML =
    `<span class="quick-preset-label">${t.quickFill}</span>` +
    QUICK_PROVIDERS.map(
      (p) =>
        `<button type="button" class="quick-preset-chip" data-fill-url="${p.url}" data-fill-model="${p.model}"><span class="inline-brand-icon" aria-hidden="true">${brandSvgFor(p.label)}</span><span>${p.label}</span></button>`
    ).join("");
  presetsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-fill-url]");
    if (!btn) return;
    if (form.elements.baseUrl) form.elements.baseUrl.value = btn.dataset.fillUrl;
    if (form.elements.model && !form.elements.model.value) form.elements.model.value = btn.dataset.fillModel || "gpt-6.2-sol";
  });
}

if (startButton && !startButton.querySelector("svg")) {
  startButton.innerHTML = `<span class="inline-btn-icon">${uiIconSvg("play")}</span><span data-start-label>${t.startBtn}</span>`;
}
if (demoButton && !demoButton.querySelector("svg")) {
  demoButton.insertAdjacentHTML("afterbegin", `<span class="inline-btn-icon">${uiIconSvg("zap")}</span>`);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatNumber(value, digits = 2) {
  return Number.isFinite(Number(value)) ? Number(value).toFixed(digits) : "-";
}

function formatMs(value) {
  return Number.isFinite(Number(value)) ? `${formatNumber(value)} ms` : "-";
}

function field(name) {
  return form.elements[name]?.value?.trim?.() ?? form.elements[name]?.value ?? "";
}

function payloadFromForm() {
  return {
    baseUrl: field("baseUrl"),
    apiKey: field("apiKey"),
    model: field("model"),
    inputTokens: Number(field("inputTokens")),
    outputTokens: Number(field("outputTokens")),
    minOutputRatio: Number(field("minOutputRatio")),
    concurrency: field("concurrency"),
    durationSeconds: Number(field("durationSeconds")),
    warmupSeconds: Number(field("warmupSeconds")),
    locale,
  };
}

function setBusy(busy) {
  startButton.disabled = busy;
  const lbl = startButton.querySelector("[data-start-label]");
  if (lbl) lbl.textContent = busy ? t.runningBtn : t.startBtn;
  else startButton.textContent = busy ? t.runningBtn : t.startBtn;
}

function renderResult(data) {
  resultsEl.hidden = false;
  const max = data.maximumCompliantConcurrency;
  maxConcurrencyEl.textContent = max ?? t.none;
  verdictEl.textContent = max === null ? t.noSlo : t.doneTitle;
  summaryEl.textContent = t.summary(data.levels.length, Math.round(data.config.minOutputRatio * 100));
  configEl.textContent = t.config(data.config);
  rowsEl.innerHTML = data.levels
    .map(
      (item) => `
    <tr>
      <td>${item.concurrency}</td>
      <td>${item.totalRequests}</td>
      <td>${item.validRequests}/${item.successfulRequests}</td>
      <td>${formatNumber(item.errorRate * 100)}%</td>
      <td>${formatMs(item.ttftAvgMs)} / ${formatMs(item.ttftP95Ms)}</td>
      <td>${formatNumber(item.tpsAvg)} / ${formatNumber(item.tpsP95)}</td>
      <td>${formatMs(item.tpotAvgMs)} / ${formatMs(item.tpotP95Ms)}</td>
      <td>${formatMs(item.itlP95Ms)} / ${formatMs(item.maxStallMs)}</td>
      <td><span class="load-status ${item.sloPass ? "is-pass" : "is-fail"}">${item.sloPass ? t.pass : t.fail}</span></td>
    </tr>
  `
    )
    .join("");
  notesEl.innerHTML = (data.notes || []).map((note) => `<li>${escapeHtml(note)}</li>`).join("");
}

async function runLoadTest(payload) {
  setBusy(true);
  resultsEl.hidden = true;
  statusEl.textContent = t.runningHint;
  try {
    const response = await fetch("/api/load-test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || t.defaultFail);
    renderResult(data);
    statusEl.textContent = t.doneHint;
  } catch (error) {
    statusEl.textContent = `${t.failPrefix}${error.message}`;
  } finally {
    setBusy(false);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  runLoadTest(payloadFromForm());
});

demoButton?.addEventListener("click", () => {
  form.elements.baseUrl.value = window.location.origin;
  form.elements.apiKey.value = "";
  form.elements.model.value = "gpt-6.2-sol";
  form.elements.inputTokens.value = "1024";
  form.elements.outputTokens.value = "16";
  form.elements.minOutputRatio.value = "0";
  form.elements.concurrency.value = "1,5";
  form.elements.durationSeconds.value = "2";
  form.elements.warmupSeconds.value = "0";
  statusEl.textContent = t.demoFilled;
});
