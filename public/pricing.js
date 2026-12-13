import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { brandSvgFor, providerAvatarHtml } from "/brand-icons.js";

const locale = document.body.dataset.locale === "en" ? "en" : "zh";
const FX_CNY_PER_USD = 7.0;

const copy = {
  zh: {
    lowest: "最低",
    empty: "—",
    titleSuffix: "分层渠道价格对比",
    countSuffix: "条样本",
    testBtn: (id) => `实测 ${id} 延迟与真伪`,
    testHref: (id) => `/zh?model=${encodeURIComponent(id)}#test-tool`,
    unitUsd: "$ / 1M tokens",
    unitCny: "¥ / 1M tokens",
    officialNoteUsd: "官方美元基准价",
    officialNoteCny: "输入 / 输出（按 1:7 折算）",
    tiers: {
      promo: "特惠号池",
      balanced: "常规均衡",
      enterprise: "高稳主力",
      official: "官转 / 云直连",
    },
    sorts: {
      price: "输入最低",
      output: "输出最低",
      name: "按名称",
    },
  },
  en: {
    lowest: "Lowest",
    empty: "—",
    titleSuffix: "gateway & tier pricing",
    countSuffix: "channels",
    testBtn: (id) => `Test ${id} live`,
    testHref: (id) => `/?model=${encodeURIComponent(id)}#test-tool`,
    unitUsd: "$ / 1M tokens",
    unitCny: "¥ / 1M tokens",
    officialNoteUsd: "Official USD list rate",
    officialNoteCny: "Input / Output (1:7 CNY)",
    tiers: {
      promo: "Promo pool",
      balanced: "Balanced pool",
      enterprise: "High-stability",
      official: "Official / Cloud direct",
    },
    sorts: {
      price: "Lowest input",
      output: "Lowest output",
      name: "Provider name",
    },
  },
};

const modelConfigs = [
  { key: "gpt62astra", label: "gpt-6.2-astra", officialIn: 56, officialOut: 280 },
  { key: "gpt62sol", label: "gpt-6.2-sol", officialIn: 14, officialOut: 70 },
  { key: "opus55", label: "claude-opus-5-5", officialIn: 28, officialOut: 140 },
  { key: "sonnet55", label: "claude-sonnet-5-5", officialIn: 14, officialOut: 70 },
  { key: "gemini4carbon", label: "gemini-4-carbon", officialIn: 28, officialOut: 140 },
  { key: "deepseekv4pro", label: "deepseek-v4-pro", officialIn: 4.5, officialOut: 13.5 },
  { key: "grok47", label: "grok-4.7", officialIn: 14, officialOut: 42 },
  { key: "qwen4max", label: "qwen4-max", officialIn: 10, officialOut: 30 },
];

const providerSets = {
  gpt62astra: [
    { name: "OpenAI Direct", url: "https://platform.openai.com", group: "official-api", tier: "official", input: 56.0, output: 280.0, global: true },
    { name: "OpenRouter", url: "https://openrouter.ai", group: "global-gateway", tier: "official", input: 56.0, output: 280.0, global: true },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "azure-officially", tier: "official", input: 40.0, output: 200.0 },
    { name: "Sidrune AI", url: "https://cn.sidrune.ai", group: "gpt-azure-direct", tier: "official", input: 20.0, output: 100.0 },
    { name: "ZZShu", url: "https://zzshu.cc", group: "azure-gpt", tier: "official", input: 16.0, output: 80.0 },
    { name: "Sidrune AI", url: "https://cn.sidrune.ai", group: "gpt-pro-stable", tier: "enterprise", input: 5.6, output: 28.0 },
    { name: "APINode", url: "https://apinode.ltd", group: "pro-fast-0.5x", tier: "enterprise", input: 4.0, output: 20.0 },
    { name: "HejuAPI", url: "https://www.hejuapi.com", group: "gpt-promax-fast", tier: "enterprise", input: 3.2, output: 16.0 },
    { name: "HubCore", url: "https://hubcore.cn", group: "codex-pro-stable", tier: "enterprise", input: 2.88, output: 14.4 },
    { name: "Top API", url: "https://topapi.io", group: "gpt-pro-value", tier: "balanced", input: 2.8, output: 14.0 },
    { name: "RelayCore", url: "https://relaycore.cn", group: "codex-plus", tier: "balanced", input: 0.64, output: 3.2 },
    { name: "CodeKey", url: "https://codekey.ai", group: "codex-promo", tier: "promo", input: 0.32, output: 1.6 },
    { name: "DragonAPI", url: "https://newapi.dragon3api.com", group: "gpt-promax", tier: "promo", input: 0.2, output: 1.0 },
  ],
  gpt62sol: [
    { name: "OpenAI Direct", url: "https://platform.openai.com", group: "official-api", tier: "official", input: 14.0, output: 70.0, global: true },
    { name: "OpenRouter", url: "https://openrouter.ai", group: "global-gateway", tier: "official", input: 14.0, output: 70.0, global: true },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "azure-officially", tier: "official", input: 10.0, output: 50.0 },
    { name: "Sidrune AI", url: "https://cn.sidrune.ai", group: "gpt-azure-direct", tier: "official", input: 5.0, output: 25.0 },
    { name: "HejuAPI", url: "https://www.hejuapi.com", group: "gpt-ultrafast", tier: "enterprise", input: 3.2, output: 16.0 },
    { name: "Sidrune AI", url: "https://cn.sidrune.ai", group: "gpt-pro-stable", tier: "enterprise", input: 1.4, output: 7.0 },
    { name: "HubCore", url: "https://hubcore.cn", group: "codex-pro-stable", tier: "enterprise", input: 0.72, output: 3.6 },
    { name: "Wukong AI", url: "https://x.aiwkapi.com", group: "gpt-enterprise", tier: "enterprise", input: 0.6, output: 3.0 },
    { name: "NC API", url: "https://ncncapi.top", group: "gpt-standard", tier: "balanced", input: 0.16, output: 0.8 },
    { name: "Top API", url: "https://topapi.io", group: "codex-value", tier: "balanced", input: 0.14, output: 0.7 },
    { name: "CodeKey", url: "https://codekey.ai", group: "codex-promo", tier: "promo", input: 0.08, output: 0.4 },
    { name: "DragonAPI", url: "https://newapi.dragon3api.com", group: "gpt-promax", tier: "promo", input: 0.05, output: 0.25 },
  ],
  opus55: [
    { name: "Anthropic Direct", url: "https://console.anthropic.com", group: "official-api", tier: "official", input: 28.0, output: 140.0, global: true },
    { name: "OpenRouter", url: "https://openrouter.ai", group: "global-gateway", tier: "official", input: 28.0, output: 140.0, global: true },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "claude-officially", tier: "official", input: 28.0, output: 140.0 },
    { name: "Sidrune AI", url: "https://cn.sidrune.ai", group: "anthropic-direct", tier: "official", input: 18.0, output: 90.0 },
    { name: "ZZShu", url: "https://zzshu.cc", group: "aws-bedrock", tier: "official", input: 11.6, output: 58.0 },
    { name: "Top API", url: "https://topapi.io", group: "cc-enterprise", tier: "enterprise", input: 8.4, output: 42.0 },
    { name: "TokenFree", url: "https://tokenfree.dev", group: "cc-max-clean", tier: "enterprise", input: 5.6, output: 28.0 },
    { name: "HubCore", url: "https://hubcore.cn", group: "claude-cloud", tier: "enterprise", input: 5.4, output: 27.0 },
    { name: "Zivv", url: "https://zivv.pro", group: "claude-max", tier: "enterprise", input: 5.2, output: 26.0 },
    { name: "Sidrune AI", url: "https://cn.sidrune.ai", group: "claude-kiro", tier: "balanced", input: 1.0, output: 5.0 },
    { name: "ZZShu", url: "https://zzshu.cc", group: "claude-aws-quick", tier: "balanced", input: 0.4, output: 2.0 },
    { name: "RelayCore", url: "https://relaycore.cn", group: "claude-kiro", tier: "promo", input: 0.24, output: 1.2 },
    { name: "CodeKey", url: "https://codekey.ai", group: "kiro-promo", tier: "promo", input: 0.2, output: 1.0 },
  ],
  sonnet55: [
    { name: "Anthropic Direct", url: "https://console.anthropic.com", group: "official-api", tier: "official", input: 14.0, output: 70.0, global: true },
    { name: "OpenRouter", url: "https://openrouter.ai", group: "global-gateway", tier: "official", input: 14.0, output: 70.0, global: true },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "claude-officially", tier: "official", input: 14.0, output: 70.0 },
    { name: "ZZShu", url: "https://zzshu.cc", group: "aws-bedrock", tier: "official", input: 5.8, output: 29.0 },
    { name: "Sidrune AI", url: "https://cn.sidrune.ai", group: "aws-bedrock-sale", tier: "official", input: 5.0, output: 25.0 },
    { name: "ZZShu", url: "https://zzshu.cc", group: "claude-passthrough", tier: "enterprise", input: 2.8, output: 14.0 },
    { name: "Top API", url: "https://topapi.io", group: "cc-full", tier: "enterprise", input: 2.8, output: 14.0 },
    { name: "CodeKey", url: "https://codekey.ai", group: "cc-max-direct", tier: "enterprise", input: 2.6, output: 13.0 },
    { name: "WC AI", url: "https://wcapis.com", group: "cc-kiro", tier: "balanced", input: 0.5, output: 2.5 },
    { name: "MFAPI", url: "https://mfttai.com", group: "kiro-standard", tier: "balanced", input: 0.4, output: 2.0 },
    { name: "TokenFree", url: "https://tokenfree.dev", group: "cc-kiro-stable", tier: "promo", input: 0.12, output: 0.6 },
    { name: "CodeKey", url: "https://codekey.ai", group: "kiro-promo", tier: "promo", input: 0.1, output: 0.5 },
  ],
  gemini4carbon: [
    { name: "Google AI Studio", url: "https://aistudio.google.com", group: "official-openai-compat", tier: "official", input: 28.0, output: 140.0, global: true },
    { name: "OpenRouter", url: "https://openrouter.ai", group: "global-gateway", tier: "official", input: 28.0, output: 140.0, global: true },
    { name: "Sidrune AI", url: "https://cn.sidrune.ai", group: "gemini-official", tier: "official", input: 12.0, output: 60.0 },
    { name: "ZZShu", url: "https://zzshu.cc", group: "gemini-vertex", tier: "official", input: 9.6, output: 48.0 },
    { name: "TokenFree", url: "https://tokenfree.dev", group: "gemini-vertex", tier: "official", input: 8.4, output: 42.0 },
    { name: "Top API", url: "https://topapi.io", group: "gemini-full", tier: "enterprise", input: 4.2, output: 21.0 },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "gemini", tier: "enterprise", input: 3.2, output: 16.0 },
    { name: "ZZShu", url: "https://zzshu.cc", group: "gemini-ultra", tier: "enterprise", input: 2.0, output: 10.0 },
    { name: "WC AI", url: "https://wcapis.com", group: "gemini-standard", tier: "balanced", input: 1.8, output: 9.0 },
    { name: "TokenFree", url: "https://tokenfree.dev", group: "gemini-ultra", tier: "balanced", input: 1.52, output: 7.6 },
    { name: "DragonAPI", url: "https://newapi.dragon3api.com", group: "gemini", tier: "promo", input: 1.4, output: 7.0 },
    { name: "CodeKey", url: "https://codekey.ai", group: "gemini-promo", tier: "promo", input: 1.2, output: 6.0 },
  ],
  deepseekv4pro: [
    { name: "DeepSeek Official", url: "https://platform.deepseek.com", group: "official-api", tier: "official", input: 4.5, output: 13.5, global: true },
    { name: "Together AI", url: "https://www.together.ai", group: "us-gpu-serverless", tier: "official", input: 4.9, output: 14.7, global: true },
    { name: "Fireworks AI", url: "https://fireworks.ai", group: "us-fast-inference", tier: "official", input: 4.9, output: 14.7, global: true },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "deepseek-officially", tier: "official", input: 4.5, output: 13.5 },
    { name: "Zivv", url: "https://zivv.pro", group: "volc-deepseek", tier: "official", input: 4.05, output: 12.2 },
    { name: "DragonAPI", url: "https://newapi.dragon3api.com", group: "cn-direct", tier: "official", input: 3.15, output: 9.45 },
    { name: "RTOC AI", url: "https://ai.rtoc.cc", group: "deepseek-pro", tier: "enterprise", input: 2.7, output: 8.1 },
    { name: "Khala", url: "https://khala.online", group: "deepseek", tier: "enterprise", input: 2.25, output: 6.75 },
    { name: "NC API", url: "https://ncncapi.top", group: "deepseek-cached", tier: "balanced", input: 1.8, output: 5.4 },
    { name: "RelayCore", url: "https://relaycore.cn", group: "deepseek-standard", tier: "balanced", input: 0.9, output: 2.7 },
    { name: "Wuyou AI", url: "https://wuyouai.online", group: "deepseek-value", tier: "promo", input: 0.264, output: 0.792 },
  ],
  grok47: [
    { name: "xAI Official", url: "https://console.x.ai", group: "official-api", tier: "official", input: 14.0, output: 42.0, global: true },
    { name: "OpenRouter", url: "https://openrouter.ai", group: "global-gateway", tier: "official", input: 14.0, output: 42.0, global: true },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "grok-officially", tier: "official", input: 5.0, output: 15.0 },
    { name: "Top API", url: "https://topapi.io", group: "grok-full", tier: "enterprise", input: 0.7, output: 2.1 },
    { name: "Khala", url: "https://khala.online", group: "grok-stable", tier: "enterprise", input: 0.5, output: 1.5 },
    { name: "Wukong AI", url: "https://x.aiwkapi.com", group: "grok", tier: "enterprise", input: 0.4, output: 1.2 },
    { name: "WC AI", url: "https://wcapis.com", group: "grok-heavy", tier: "balanced", input: 0.28, output: 0.84 },
    { name: "TokenFree", url: "https://tokenfree.dev", group: "grok-ultra", tier: "balanced", input: 0.26, output: 0.78 },
    { name: "CodeKey", url: "https://codekey.ai", group: "grok-ultra-pool", tier: "promo", input: 0.22, output: 0.66 },
    { name: "Wuyou AI", url: "https://wuyouai.online", group: "grok-promo", tier: "promo", input: 0.06, output: 0.18 },
  ],
  qwen4max: [
    { name: "Alibaba Bailian", url: "https://www.alibabacloud.com", group: "official-dashscope", tier: "official", input: 10.0, output: 30.0, global: true },
    { name: "OpenRouter", url: "https://openrouter.ai", group: "global-gateway", tier: "official", input: 10.0, output: 30.0, global: true },
    { name: "OneHop", url: "https://onehop.ai", group: "official", tier: "official", input: 8.16, output: 24.5 },
    { name: "RTOC AI", url: "https://ai.rtoc.cc", group: "qwen-enterprise", tier: "enterprise", input: 6.0, output: 18.0 },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "bailian", tier: "official", input: 5.0, output: 15.0 },
    { name: "MFAPI", url: "https://mfttai.com", group: "qwen", tier: "enterprise", input: 5.0, output: 15.0 },
    { name: "RelayCore", url: "https://relaycore.cn", group: "cn-stable", tier: "balanced", input: 3.9, output: 11.7 },
    { name: "Tianjige", url: "https://yujianwudi.top", group: "china-max", tier: "balanced", input: 3.5, output: 10.5 },
    { name: "Hajimi API", url: "https://hajimi.men", group: "cn-bundle", tier: "promo", input: 2.5, output: 7.5 },
  ],
};

const state = {
  model: "gpt62astra",
  sort: "price",
  currency: locale === "en" ? "USD" : "CNY",
};

const modelTabs = document.querySelector("[data-price-models]");
const sortTabs = document.querySelector("[data-price-sorts]");
const rowsTarget = document.querySelector("[data-price-rows]");
const tableTitle = document.querySelector("[data-table-title]");
const lowestInput = document.querySelector("[data-lowest-input]");
const lowestOutput = document.querySelector("[data-lowest-output]");
const officialRef = document.querySelector("[data-official-ref]");
const sampleCount = document.querySelector("[data-sample-count]");
const updatedAt = document.querySelector("[data-updated-at]");
const testModelLink = document.querySelector("[data-test-active-model]");

function initials(name) {
  const clean = String(name || "").replace(/[^A-Za-z0-9\u4e00-\u9fa5 ]/g, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}

function mountCurrencySwitcher() {
  const toolbar = document.querySelector(".pricing-toolbar");
  if (!toolbar || toolbar.querySelector("[data-currency-switch]")) return;
  const sortWrap = sortTabs?.parentElement;
  if (!sortWrap) return;

  const rightGroup = document.createElement("div");
  rightGroup.className = "toolbar-right-group";
  sortWrap.parentNode.insertBefore(rightGroup, sortWrap);
  rightGroup.appendChild(sortWrap);

  const curBlock = document.createElement("div");
  curBlock.innerHTML = `
    <div class="toolbar-label">${locale === "zh" ? "币种" : "Currency"}</div>
    <div class="currency-switch" data-currency-switch>
      <button type="button" class="currency-btn ${state.currency === "USD" ? "is-active" : ""}" data-currency="USD">$ USD</button>
      <button type="button" class="currency-btn ${state.currency === "CNY" ? "is-active" : ""}" data-currency="CNY">¥ CNY</button>
    </div>
  `;
  rightGroup.appendChild(curBlock);

  curBlock.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-currency]");
    if (!btn) return;
    state.currency = btn.dataset.currency === "CNY" ? "CNY" : "USD";
    curBlock.querySelectorAll("[data-currency]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.currency === state.currency);
    });
    renderTable();
  });
}

function activeRows() {
  return providerSets[state.model] || [];
}

function sortedRows() {
  const rows = [...activeRows()];
  rows.sort((left, right) => {
    if (state.sort === "output") return left.output - right.output;
    if (state.sort === "name") return left.name.localeCompare(right.name, locale === "zh" ? "zh-Hans-CN" : "en");
    return left.input - right.input;
  });
  return rows;
}

function formatPrice(cnyPrice) {
  if (cnyPrice == null) return copy[locale].empty;
  const isUsd = state.currency === "USD";
  const value = isUsd ? cnyPrice / FX_CNY_PER_USD : cnyPrice;
  const symbol = isUsd ? "$" : "¥";
  const decimals = value < 0.1 ? 3 : value < 1 ? 3 : 2;
  const formatted = value.toFixed(decimals).replace(/0+$/, "").replace(/\.$/, "");
  return `${symbol}${formatted}`;
}

function renderTabs() {
  modelTabs.innerHTML = modelConfigs
    .map(
      (model) =>
        `<button class="filter-chip ${model.key === state.model ? "is-active" : ""}" type="button" data-model="${model.key}"><span class="inline-brand-icon" aria-hidden="true">${brandSvgFor(model.label)}</span><span>${model.label}</span></button>`
    )
    .join("");

  sortTabs.innerHTML = [
    ["price", copy[locale].sorts.price],
    ["output", copy[locale].sorts.output],
    ["name", copy[locale].sorts.name],
  ]
    .map(
      ([value, label]) =>
        `<button class="filter-chip ${value === state.sort ? "is-active" : ""}" type="button" data-sort="${value}">${label}</button>`
    )
    .join("");
}

function renderTable() {
  const rows = sortedRows();
  const activeModel = modelConfigs.find((model) => model.key === state.model) || modelConfigs[0];
  const minInput = Math.min(...rows.map((row) => row.input));
  const minOutput = Math.min(...rows.map((row) => row.output));

  tableTitle.textContent = `${activeModel.label} ${copy[locale].titleSuffix}`;
  lowestInput.textContent = formatPrice(minInput);
  lowestOutput.textContent = formatPrice(minOutput);
  if (officialRef) {
    officialRef.textContent = `${formatPrice(activeModel.officialIn)} / ${formatPrice(activeModel.officialOut)}`;
  }

  const unitLabel = state.currency === "USD" ? copy[locale].unitUsd : copy[locale].unitCny;
  document.querySelectorAll(".price-summary .price-stat small").forEach((el, idx) => {
    if (idx === 0 || idx === 1) el.textContent = unitLabel;
    if (idx === 2) el.textContent = state.currency === "USD" ? copy[locale].officialNoteUsd : copy[locale].officialNoteCny;
  });

  if (sampleCount) {
    sampleCount.textContent = `${rows.length} ${copy[locale].countSuffix}`;
  }
  if (updatedAt) {
    updatedAt.textContent = "2026-12-08";
  }
  if (testModelLink) {
    testModelLink.textContent = copy[locale].testBtn(activeModel.label);
    testModelLink.setAttribute("href", copy[locale].testHref(activeModel.label));
  }

  rowsTarget.innerHTML = rows
    .map((row) => {
      const inputMark = row.input === minInput ? `<small>${copy[locale].lowest}</small>` : "";
      const outputMark = row.output === minOutput ? `<small>${copy[locale].lowest}</small>` : "";
      const tierLabel = copy[locale].tiers[row.tier] || row.group;
      const tierClass = `tier-pill tier-${row.tier || "balanced"}`;

      return `<tr>
        <td>
          <div class="provider-cell">
            ${providerAvatarHtml(row.name, Boolean(row.global))}
            <a href="${row.url}" target="_blank" rel="noopener noreferrer nofollow">${row.name}</a>
          </div>
        </td>
        <td><span class="mono" style="font-size:12.5px;color:#52525b;margin-right:6px">${row.group}</span><span class="${tierClass}">${tierLabel}</span></td>
        <td class="${row.input === minInput ? "is-lowest" : ""}">${formatPrice(row.input)}${inputMark}</td>
        <td class="${row.output === minOutput ? "is-lowest" : ""}">${formatPrice(row.output)}${outputMark}</td>
      </tr>`;
    })
    .join("");
}

modelTabs?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-model]");
  if (!button) return;
  state.model = button.dataset.model;
  renderTabs();
  renderTable();
});

sortTabs?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-sort]");
  if (!button) return;
  state.sort = button.dataset.sort;
  renderTabs();
  renderTable();
});

mountUpstreamStatusStrip();
mountCurrencySwitcher();
renderTabs();
renderTable();
