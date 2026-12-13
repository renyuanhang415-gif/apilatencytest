import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { brandSvgFor, providerAvatarHtml } from "/brand-icons.js";

const locale = document.body.dataset.locale === "en" ? "en" : "zh";
const FX_CNY_PER_USD = 7.0;

// Audience-calibrated datasets:
// - English (/leaderboard): leads with global LLM gateways US/EU/JP engineers recognize (OpenAI, Anthropic, OpenRouter, Together, Fireworks, Groq, DeepSeek) + international relays.
// - Chinese (/zh/leaderboard): preserves full Chinese relay benchmark lineup.
const globalBoards = [
  {
    name: "GPT 6.3 Astra", modelId: "gpt-6.3-astra", kind: "chat",
    rows: [
      ["OpenAI Direct", "api.openai.com/v1", "100%", "2.1", 56.0, true],
      ["OpenRouter", "openrouter.ai/api/v1", "100%", "2.4", 56.0, true],
      ["Azure OpenAI", "*.openai.azure.com", "100%", "2.3", 56.0, true],
      ["PackyCode", "packyapi.com", "100%", "3.5", 40.0, false],
      ["HubCore", "hubcore.cn", "100%", "3.8", 2.88, false],
      ["Sidrune AI", "cn.sidrune.ai", "99%", "4.1", 5.6, false],
    ],
  },
  {
    name: "GPT 6.2 Sol", modelId: "gpt-6.2-sol", kind: "chat",
    rows: [
      ["OpenAI Direct", "api.openai.com/v1", "100%", "1.4", 14.0, true],
      ["OpenRouter", "openrouter.ai/api/v1", "100%", "1.6", 14.0, true],
      ["Sidrune AI", "cn.sidrune.ai", "100%", "2.9", 1.4, false],
      ["HubCore", "hubcore.cn", "100%", "3.1", 0.72, false],
      ["Modelflare", "origin.modelflare.dev", "99%", "3.8", 0.404, false],
      ["Top API", "topapi.io", "98%", "3.4", 0.14, false],
    ],
  },
  {
    name: "Claude Opus 5.5", modelId: "claude-opus-5-5", kind: "chat",
    rows: [
      ["Anthropic Direct", "api.anthropic.com", "100%", "2.8", 28.0, true],
      ["AWS Bedrock", "bedrock-runtime.aws", "100%", "3.0", 28.0, true],
      ["OpenRouter", "openrouter.ai/api/v1", "100%", "3.1", 28.0, true],
      ["ZZShu (Bedrock)", "zzshu.cc", "100%", "4.8", 11.6, false],
      ["TokenFree", "tokenfree.dev", "99%", "5.1", 5.6, false],
      ["HubCore", "hubcore.cn", "98%", "5.3", 5.4, false],
    ],
  },
  {
    name: "Claude Sonnet 5.5", modelId: "claude-sonnet-5-5", kind: "chat",
    rows: [
      ["Anthropic Direct", "api.anthropic.com", "100%", "1.7", 14.0, true],
      ["OpenRouter", "openrouter.ai/api/v1", "100%", "1.9", 14.0, true],
      ["Google Vertex AI", "aiplatform.googleapis.com", "100%", "2.0", 14.0, true],
      ["Sidrune AI", "cn.sidrune.ai", "100%", "2.7", 5.0, false],
      ["ZZShu", "zzshu.cc", "100%", "2.8", 2.8, false],
      ["Top API", "topapi.io", "99%", "3.0", 2.8, false],
    ],
  },
  {
    name: "Gemini 4 Carbon", modelId: "gemini-4-carbon", kind: "chat",
    rows: [
      ["Google AI Studio", "generativelanguage.googleapis.com", "100%", "1.6", 28.0, true],
      ["Google Vertex AI", "aiplatform.googleapis.com", "100%", "1.8", 28.0, true],
      ["OpenRouter", "openrouter.ai/api/v1", "100%", "2.1", 28.0, true],
      ["ZZShu", "zzshu.cc", "100%", "2.9", 2.0, false],
      ["PackyCode", "packyapi.com", "100%", "3.1", 3.2, false],
      ["TokenFree", "tokenfree.dev", "99%", "3.3", 1.52, false],
    ],
  },
  {
    name: "DeepSeek V4 Pro", modelId: "deepseek-v4-pro", kind: "chat",
    rows: [
      ["DeepSeek Official", "api.deepseek.com/v1", "100%", "1.9", 4.5, true],
      ["Fireworks AI", "api.fireworks.ai/inference/v1", "100%", "1.5", 4.9, true],
      ["Together AI", "api.together.xyz/v1", "100%", "1.7", 4.9, true],
      ["OpenRouter", "openrouter.ai/api/v1", "100%", "2.0", 4.5, true],
      ["PackyCode", "packyapi.com", "100%", "2.4", 4.5, false],
      ["DragonAPI", "newapi.dragon3api.com", "99%", "2.6", 3.15, false],
    ],
  },
  {
    name: "DeepSeek V4.1 Flash", modelId: "deepseek-v4.1-flash", kind: "chat",
    rows: [
      ["Groq Cloud", "api.groq.com/openai/v1", "100%", "0.6", 1.4, true],
      ["Fireworks AI", "api.fireworks.ai/inference/v1", "100%", "0.9", 1.4, true],
      ["DeepSeek Official", "api.deepseek.com/v1", "100%", "1.4", 1.0, true],
      ["SudoCode", "sudocode.chat", "100%", "2.1", 0.6, false],
      ["DragonAPI", "newapi.dragon3api.com", "100%", "2.3", 0.3, false],
      ["Modelflare", "origin.modelflare.dev", "99%", "2.5", 1.303, false],
    ],
  },
  {
    name: "Qwen 4 Max", modelId: "qwen4-max", kind: "chat",
    rows: [
      ["Alibaba Bailian", "dashscope-intl.aliyuncs.com", "100%", "1.8", 10.0, true],
      ["OpenRouter", "openrouter.ai/api/v1", "100%", "2.1", 10.0, true],
      ["Together AI", "api.together.xyz/v1", "100%", "2.0", 8.4, true],
      ["PackyCode", "packyapi.com", "100%", "2.5", 5.0, false],
      ["MFAPI", "mfttai.com", "99%", "3.0", 5.0, false],
      ["RelayCore", "relaycore.cn", "98%", "3.1", 3.9, false],
    ],
  },
  {
    name: "Grok 4.7", modelId: "grok-4.7", kind: "chat",
    rows: [
      ["xAI Official", "api.x.ai/v1", "100%", "1.6", 14.0, true],
      ["OpenRouter", "openrouter.ai/api/v1", "100%", "1.9", 14.0, true],
      ["Modelflare", "origin.modelflare.dev", "100%", "2.6", null, false],
      ["Top API", "topapi.io", "100%", "2.9", 0.7, false],
      ["TokenFree", "tokenfree.dev", "99%", "3.1", 0.26, false],
      ["ZNB.ai", "znbcode.com", "98%", "3.5", 0.3, false],
    ],
  },
];

const zhBoards = [
  {
    name: "GPT 6.3 Astra", modelId: "gpt-6.3-astra", kind: "chat",
    rows: [
      ["HubCore", "hubcore.cn", "100%", "3.8", 2.88, false],
      ["Sidrune AI", "cn.sidrune.ai", "100%", "4.1", 5.6, false],
      ["Top API", "topapi.io", "99%", "4.3", 2.8, false],
      ["RelayCore", "relaycore.cn", "98%", "4.6", 0.64, false],
      ["DragonAPI", "newapi.dragon3api.com", "97%", "4.9", 0.2, false],
      ["PackyCode", "packyapi.com", "100%", "3.5", 40.0, false],
    ],
  },
  {
    name: "GPT 6.2 Sol", modelId: "gpt-6.2-sol", kind: "chat",
    rows: [
      ["Sidrune AI", "cn.sidrune.ai", "100%", "2.9", 1.4, false],
      ["HubCore", "hubcore.cn", "100%", "3.1", 0.72, false],
      ["Top API", "topapi.io", "99%", "3.4", 0.14, false],
      ["Modelflare", "origin.modelflare.dev", "99%", "3.8", 0.404, false],
      ["DragonAPI", "newapi.dragon3api.com", "98%", "4.1", 0.05, false],
      ["木易 (MueMod)", "muemod.top", "89%", "4.3", 0.3, false],
    ],
  },
  {
    name: "Claude Opus 5.5", modelId: "claude-opus-5-5", kind: "chat",
    rows: [
      ["ZZShu", "zzshu.cc", "100%", "4.8", 11.6, false],
      ["TokenFree", "tokenfree.dev", "100%", "5.1", 5.6, false],
      ["HubCore", "hubcore.cn", "99%", "5.3", 5.4, false],
      ["Sidrune AI", "cn.sidrune.ai", "99%", "5.6", 1.0, false],
      ["9527code", "9527.codes", "98%", "5.8", 5.8, false],
      ["RelayCore", "relaycore.cn", "96%", "6.1", 0.24, false],
    ],
  },
  {
    name: "Claude Sonnet 5.5", modelId: "claude-sonnet-5-5", kind: "chat",
    rows: [
      ["ZZShu", "zzshu.cc", "100%", "2.8", 2.8, false],
      ["Top API", "topapi.io", "100%", "3.0", 2.8, false],
      ["CodeKey", "codekey.ai", "99%", "3.2", 2.6, false],
      ["Sidrune AI", "cn.sidrune.ai", "100%", "2.7", 5.0, false],
      ["TokenFree", "tokenfree.dev", "98%", "3.5", 0.12, false],
      ["MFAPI", "mfttai.com", "97%", "3.7", 0.4, false],
    ],
  },
  {
    name: "Gemini 4 Carbon", modelId: "gemini-4-carbon", kind: "chat",
    rows: [
      ["ZZShu", "zzshu.cc", "100%", "2.9", 2.0, false],
      ["PackyCode", "packyapi.com", "100%", "3.1", 3.2, false],
      ["TokenFree", "tokenfree.dev", "99%", "3.3", 1.52, false],
      ["Top API", "topapi.io", "99%", "3.5", 4.2, false],
      ["DragonAPI", "newapi.dragon3api.com", "97%", "3.9", 1.4, false],
      ["CodeKey", "codekey.ai", "96%", "4.1", 1.2, false],
    ],
  },
  {
    name: "DeepSeek V4 Pro", modelId: "deepseek-v4-pro", kind: "chat",
    rows: [
      ["PackyCode", "packyapi.com", "100%", "2.4", 4.5, false],
      ["DragonAPI", "newapi.dragon3api.com", "100%", "2.6", 3.15, false],
      ["Khala", "khala.online", "100%", "2.8", 2.25, false],
      ["RelayCore", "relaycore.cn", "99%", "2.9", 0.9, false],
      ["NC API", "ncncapi.top", "98%", "3.2", 1.8, false],
      ["Wuyou AI", "wuyouai.online", "96%", "3.5", 0.264, false],
    ],
  },
  {
    name: "DeepSeek V4.1 Flash", modelId: "deepseek-v4.1-flash", kind: "chat",
    rows: [
      ["SudoCode", "sudocode.chat", "100%", "2.1", 0.6, false],
      ["DragonAPI", "newapi.dragon3api.com", "100%", "2.3", 0.3, false],
      ["Modelflare", "origin.modelflare.dev", "100%", "2.5", 1.303, false],
      ["天天中转站", "tiantianapi.kdns.fr", "99%", "2.7", 0.403, false],
      ["LLM Free", "llmfree.work", "98%", "3.0", 0.3, false],
      ["GGAPI", "api.521cgg.com", "98%", "3.2", null, false],
    ],
  },
  {
    name: "Qwen 4 Max", modelId: "qwen4-max", kind: "chat",
    rows: [
      ["PackyCode", "packyapi.com", "100%", "2.5", 5.0, false],
      ["Xingyi API", "xingyi888.com", "100%", "2.7", 5.0, false],
      ["MFAPI", "mfttai.com", "99%", "3.0", 5.0, false],
      ["RelayCore", "relaycore.cn", "99%", "3.1", 3.9, false],
      ["RTOC AI", "ai.rtoc.cc", "98%", "3.3", 6.0, false],
      ["Hajimi API", "hajimi.men", "96%", "3.8", 2.5, false],
    ],
  },
  {
    name: "Grok 4.7", modelId: "grok-4.7", kind: "chat",
    rows: [
      ["Modelflare", "origin.modelflare.dev", "100%", "2.6", null, false],
      ["Top API", "topapi.io", "100%", "2.9", 0.7, false],
      ["TokenFree", "tokenfree.dev", "99%", "3.1", 0.26, false],
      ["智流 (FluxLane)", "fluxlane.cn", "99%", "3.4", 1.0, false],
      ["ZNB.ai", "znbcode.com", "98%", "3.5", 0.3, false],
      ["88API", "88api.ai", "96%", "3.1", 0.7, false],
    ],
  },
  {
    name: "GLM 5.3", modelId: "glm-5.3", kind: "chat",
    rows: [
      ["DuiAPI", "duiapi.com", "100%", "1.6", 8.0, false],
      ["9527code", "9527.codes", "100%", "2.3", 4.8, false],
      ["DragonAPI", "newapi.dragon3api.com", "100%", "3.4", 1.2, false],
      ["Apiko", "a-piko.top", "99%", "3.8", 1.44, false],
      ["88API", "88api.ai", "98%", "4.2", 4.0, false],
      ["Ccode-AI", "ccode.dev", "98%", "4.5", 5.005, false],
    ],
  },
  {
    name: "Kimi K3.1 Pro", modelId: "kimi-k3.1-pro", kind: "chat",
    rows: [
      ["T8 API", "t8api.com", "100%", "3.1", 12.0, false],
      ["DuiAPI", "duiapi.com", "100%", "3.9", 20.0, false],
      ["CUN.ai", "cun.ai", "99%", "4.4", 10.22, false],
      ["天天中转站", "tiantianapi.kdns.fr", "99%", "4.8", 4.028, false],
      ["88API", "88api.ai", "98%", "5.4", 14.0, false],
      ["Modelflare", "origin.modelflare.dev", "97%", "6.2", 12.5, false],
    ],
  },
];

const boards = locale === "en" ? globalBoards : zhBoards;

const labelsByLocale = {
  zh: {
    supported: "支持文本聊天测试",
    unsupported: "非文本聊天模型",
    supportNote: "使用聊天兼容接口",
    unsupportedNote: "图片/视频类型",
    latency: (value) => (value === "—" ? "—" : value + " s"),
    testHref: (id) => "/zh?model=" + encodeURIComponent(id) + "#test-tool",
    emptyFilter: "未找到匹配该关键词的服务商或域名。",
  },
  en: {
    supported: "Text chat test available",
    unsupported: "Not a chat model",
    supportNote: "Requires a chat-compatible API",
    unsupportedNote: "Image/video modality",
    latency: (value) => (value === "—" ? "—" : value + " s"),
    testHref: (id) => "/?model=" + encodeURIComponent(id) + "#test-tool",
    emptyFilter: "No providers matched your filter.",
  },
};
const labels = labelsByLocale[locale];

const tabs = document.querySelector("[data-leaderboard-models]");
const searchInput = document.querySelector("[data-leaderboard-search]");
const modelName = document.querySelector("[data-model-name]");
const modelId = document.querySelector("[data-model-id]");
const resultCount = document.querySelector("[data-result-count]");
const testSupport = document.querySelector("[data-test-support]");
const testSupportNote = document.querySelector("[data-test-support-note]");
const testLink = document.querySelector("[data-test-link]");
const noTest = document.querySelector("[data-no-test]");
const modelNote = document.querySelector("[data-model-note]");
const tableTitle = document.querySelector("[data-table-title]");
const rowsTarget = document.querySelector("[data-leaderboard-rows]");

let selectedIndex = 0;
let currency = locale === "en" ? "USD" : "CNY";

function initials(name) {
  const clean = String(name || "").replace(/[^A-Za-z0-9\u4e00-\u9fa5 ]/g, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}

function formatPrice(cnyVal) {
  if (cnyVal == null || cnyVal === "—") return "—";
  const isUsd = currency === "USD";
  const num = isUsd ? Number(cnyVal) / FX_CNY_PER_USD : Number(cnyVal);
  const symbol = isUsd ? "$" : "¥";
  const decimals = num < 1 ? 3 : 2;
  const formatted = num.toFixed(decimals).replace(/0+$/, "").replace(/\.$/, "");
  return `${symbol}${formatted} / 1M`;
}

function renderHeartbeatStrip(uptimeStr) {
  const pct = Number.parseFloat(String(uptimeStr || "100").replace("%", "")) || 0;
  const totalBars = 14;
  const healthyBars = Math.round((pct / 100) * totalBars);
  const bars = [];
  for (let i = 0; i < totalBars; i++) {
    if (i < healthyBars) {
      bars.push('<span class="hb-bar"></span>');
    } else if (pct >= 94) {
      bars.push('<span class="hb-bar is-warn"></span>');
    } else {
      bars.push('<span class="hb-bar is-down"></span>');
    }
  }
  return `<span class="heartbeat-strip" title="${uptimeStr} observed availability">${bars.join("")}</span>`;
}

function mountCurrencySwitcher() {
  const toolbar = document.querySelector(".leaderboard-toolbar");
  if (!toolbar || toolbar.querySelector("[data-currency-switch]")) return;
  const searchWrap = searchInput?.parentElement;
  if (!searchWrap) return;

  const rightGroup = document.createElement("div");
  rightGroup.className = "toolbar-right-group";
  searchWrap.parentNode.insertBefore(rightGroup, searchWrap);
  rightGroup.appendChild(searchWrap);

  const curBlock = document.createElement("div");
  curBlock.innerHTML = `
    <div class="toolbar-label">${locale === "zh" ? "币种" : "Currency"}</div>
    <div class="currency-switch" data-currency-switch>
      <button type="button" class="currency-btn ${currency === "USD" ? "is-active" : ""}" data-currency="USD">$ USD</button>
      <button type="button" class="currency-btn ${currency === "CNY" ? "is-active" : ""}" data-currency="CNY">¥ CNY</button>
    </div>
  `;
  rightGroup.appendChild(curBlock);

  curBlock.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-currency]");
    if (!btn) return;
    currency = btn.dataset.currency === "CNY" ? "CNY" : "USD";
    curBlock.querySelectorAll("[data-currency]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.currency === currency);
    });
    render();
  });
}

function render() {
  const current = boards[selectedIndex];
  const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
  const visibleRows = q
    ? current.rows.filter((row) => row[0].toLowerCase().includes(q) || row[1].toLowerCase().includes(q))
    : current.rows;

  tabs.innerHTML = boards
    .map(
      (item, index) =>
        `<button class="filter-chip ${index === selectedIndex ? "is-active" : ""}" type="button" data-model-index="${index}"><span class="inline-brand-icon" aria-hidden="true">${brandSvgFor(item.modelId)}</span><span>${item.name}</span></button>`
    )
    .join("");

  modelName.textContent = current.name;
  modelId.textContent = current.modelId;
  resultCount.textContent = String(visibleRows.length);
  testSupport.textContent = current.kind === "chat" ? labels.supported : labels.unsupported;
  testSupportNote.textContent = current.kind === "chat" ? labels.supportNote : labels.unsupportedNote;
  testLink.hidden = current.kind !== "chat";
  noTest.hidden = current.kind === "chat";
  testLink.href = labels.testHref(current.modelId);
  modelNote.textContent = locale === "en" ? current.noteEn || "" : current.note || "";
  modelNote.hidden = !modelNote.textContent;
  tableTitle.textContent = `${current.name} ${locale === "en" ? "benchmark snapshot" : "榜单快照"}`;
  if (!visibleRows.length) {
    rowsTarget.innerHTML = `<tr><td colspan="6">${labels.emptyFilter}</td></tr>`;
    return;
  }
  rowsTarget.innerHTML = visibleRows
    .map(
      (row, index) => `
    <tr>
      <td>#${index + 1}</td>
      <td>
        <div class="provider-cell">
          ${providerAvatarHtml(row[0], Boolean(row[5]))}
          <div>
            <strong>${row[0]}</strong><br />
            <span class="leaderboard-domain">${row[1]}</span>
          </div>
        </div>
      </td>
      <td><span class="tier-pill ${row[2] === "100%" ? "tier-official" : "tier-enterprise"}">${row[2]}</span></td>
      <td>${renderHeartbeatStrip(row[2])}</td>
      <td>${labels.latency(row[3])}</td>
      <td>${formatPrice(row[4])}</td>
    </tr>
  `
    )
    .join("");
}

tabs?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-model-index]");
  if (!button) return;
  selectedIndex = Number(button.dataset.modelIndex);
  render();
});

searchInput?.addEventListener("input", () => {
  render();
});

mountUpstreamStatusStrip();
mountCurrencySwitcher();
render();
