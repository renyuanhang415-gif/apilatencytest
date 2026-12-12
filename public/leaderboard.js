const boards = [
  {
    name: "GPT 6.2 Astra", modelId: "gpt-6.2-astra", kind: "chat",
    rows: [
      ["HubCore", "hubcore.cn", "100%", "3.8", "2.88"],
      ["Sidrune AI", "cn.sidrune.ai", "100%", "4.1", "5.6"],
      ["Top API", "topapi.io", "99%", "4.3", "2.8"],
      ["RelayCore", "relaycore.cn", "98%", "4.6", "0.64"],
      ["DragonAPI", "newapi.dragon3api.com", "97%", "4.9", "0.2"],
      ["PackyCode", "packyapi.com", "100%", "3.5", "40"],
    ],
  },
  {
    name: "GPT 6.2 Sol", modelId: "gpt-6.2-sol", kind: "chat",
    rows: [
      ["Sidrune AI", "cn.sidrune.ai", "100%", "2.9", "1.4"],
      ["HubCore", "hubcore.cn", "100%", "3.1", "0.72"],
      ["Top API", "topapi.io", "99%", "3.4", "0.14"],
      ["Modelflare", "origin.modelflare.dev", "99%", "3.8", "0.404"],
      ["DragonAPI", "newapi.dragon3api.com", "98%", "4.1", "0.05"],
      ["木易 (MueMod)", "muemod.top", "89%", "4.3", "0.3"],
    ],
  },
  {
    name: "Claude Opus 5.5", modelId: "claude-opus-5-5", kind: "chat",
    rows: [
      ["ZZShu", "zzshu.cc", "100%", "4.8", "11.6"],
      ["TokenFree", "tokenfree.dev", "100%", "5.1", "5.6"],
      ["HubCore", "hubcore.cn", "99%", "5.3", "5.4"],
      ["Sidrune AI", "cn.sidrune.ai", "99%", "5.6", "1.0"],
      ["9527code", "9527.codes", "98%", "5.8", "5.8"],
      ["RelayCore", "relaycore.cn", "96%", "6.1", "0.24"],
    ],
  },
  {
    name: "Claude Sonnet 5.5", modelId: "claude-sonnet-5-5", kind: "chat",
    rows: [
      ["ZZShu", "zzshu.cc", "100%", "2.8", "2.8"],
      ["Top API", "topapi.io", "100%", "3.0", "2.8"],
      ["CodeKey", "codekey.ai", "99%", "3.2", "2.6"],
      ["Sidrune AI", "cn.sidrune.ai", "100%", "2.7", "5.0"],
      ["TokenFree", "tokenfree.dev", "98%", "3.5", "0.12"],
      ["MFAPI", "mfttai.com", "97%", "3.7", "0.4"],
    ],
  },
  {
    name: "Gemini 4 Carbon", modelId: "gemini-4-carbon", kind: "chat",
    rows: [
      ["ZZShu", "zzshu.cc", "100%", "2.9", "2.0"],
      ["PackyCode", "packyapi.com", "100%", "3.1", "3.2"],
      ["TokenFree", "tokenfree.dev", "99%", "3.3", "1.52"],
      ["Top API", "topapi.io", "99%", "3.5", "4.2"],
      ["DragonAPI", "newapi.dragon3api.com", "97%", "3.9", "1.4"],
      ["CodeKey", "codekey.ai", "96%", "4.1", "1.2"],
    ],
  },
  {
    name: "DeepSeek V4 Pro", modelId: "deepseek-v4-pro", kind: "chat",
    rows: [
      ["PackyCode", "packyapi.com", "100%", "2.4", "4.5"],
      ["DragonAPI", "newapi.dragon3api.com", "100%", "2.6", "3.15"],
      ["Khala", "khala.online", "100%", "2.8", "2.25"],
      ["RelayCore", "relaycore.cn", "99%", "2.9", "0.9"],
      ["NC API", "ncncapi.top", "98%", "3.2", "1.8"],
      ["Wuyou AI", "wuyouai.online", "96%", "3.5", "0.264"],
    ],
  },
  {
    name: "DeepSeek V4.1 Flash", modelId: "deepseek-v4.1-flash", kind: "chat",
    rows: [
      ["SudoCode", "sudocode.chat", "100%", "2.1", "0.6"],
      ["DragonAPI", "newapi.dragon3api.com", "100%", "2.3", "0.3"],
      ["Modelflare", "origin.modelflare.dev", "100%", "2.5", "1.303"],
      ["天天中转站", "tiantianapi.kdns.fr", "99%", "2.7", "0.403"],
      ["LLM Free", "llmfree.work", "98%", "3.0", "0.3"],
      ["GGAPI", "api.521cgg.com", "98%", "3.2", "—"],
    ],
  },
  {
    name: "Qwen 4 Max", modelId: "qwen4-max", kind: "chat",
    rows: [
      ["PackyCode", "packyapi.com", "100%", "2.5", "5.0"],
      ["Xingyi API", "xingyi888.com", "100%", "2.7", "5.0"],
      ["MFAPI", "mfttai.com", "99%", "3.0", "5.0"],
      ["RelayCore", "relaycore.cn", "99%", "3.1", "3.9"],
      ["RTOC AI", "ai.rtoc.cc", "98%", "3.3", "6.0"],
      ["Hajimi API", "hajimi.men", "96%", "3.8", "2.5"],
    ],
  },
  {
    name: "Grok 4.7", modelId: "grok-4.7", kind: "chat",
    rows: [
      ["Modelflare", "origin.modelflare.dev", "100%", "2.6", "—"],
      ["Top API", "topapi.io", "100%", "2.9", "0.7"],
      ["TokenFree", "tokenfree.dev", "99%", "3.1", "0.26"],
      ["智流 (FluxLane)", "fluxlane.cn", "99%", "3.4", "1.0"],
      ["ZNB.ai", "znbcode.com", "98%", "3.5", "0.3"],
      ["88API", "88api.ai", "96%", "3.1", "0.7"],
    ],
  },
  {
    name: "GLM 5.3", modelId: "glm-5.3", kind: "chat",
    rows: [
      ["DuiAPI", "duiapi.com", "100%", "1.6", "8"],
      ["9527code", "9527.codes", "100%", "2.3", "4.8"],
      ["DragonAPI", "newapi.dragon3api.com", "100%", "3.4", "1.2"],
      ["Apiko", "a-piko.top", "99%", "3.8", "1.44"],
      ["88API", "88api.ai", "98%", "4.2", "4"],
      ["Ccode-AI", "ccode.dev", "98%", "4.5", "5.005"],
    ],
  },
  {
    name: "Kimi K3.1 Pro", modelId: "kimi-k3.1-pro", kind: "chat",
    rows: [
      ["T8 API", "t8api.com", "100%", "3.1", "12"],
      ["DuiAPI", "duiapi.com", "100%", "3.9", "20"],
      ["CUN.ai", "cun.ai", "99%", "4.4", "10.22"],
      ["天天中转站", "tiantianapi.kdns.fr", "99%", "4.8", "4.028"],
      ["88API", "88api.ai", "98%", "5.4", "14"],
      ["Modelflare", "origin.modelflare.dev", "97%", "6.2", "12.5"],
    ],
  },
];

const locale = document.body.dataset.locale === "en" ? "en" : "zh";
const labelsByLocale = {
  zh: {
    supported: "支持文本聊天测试",
    unsupported: "非文本聊天模型",
    supportNote: "使用聊天兼容接口",
    unsupportedNote: "图片/视频类型",
    latency: (value) => (value === "—" ? "—" : value + " 秒"),
    price: (value) => (value === "—" ? "—" : "¥" + value + " / 百万 tokens"),
    testHref: (id) => "/zh?model=" + encodeURIComponent(id) + "#test-tool",
    emptyFilter: "未找到匹配该关键词的服务商或域名。",
  },
  en: {
    supported: "Text chat test available",
    unsupported: "Not a chat model",
    supportNote: "Requires a chat-compatible API",
    unsupportedNote: "Image/video modality",
    latency: (value) => (value === "—" ? "—" : value + " s"),
    price: (value) => (value === "—" ? "—" : "¥" + value + " / 1M tokens"),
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

function render() {
  const current = boards[selectedIndex];
  const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
  const visibleRows = q
    ? current.rows.filter((row) => row[0].toLowerCase().includes(q) || row[1].toLowerCase().includes(q))
    : current.rows;

  tabs.innerHTML = boards.map((item, index) =>
    `<button class="filter-chip ${index === selectedIndex ? "is-active" : ""}" type="button" data-model-index="${index}">${item.name}</button>`
  ).join("");

  modelName.textContent = current.name;
  modelId.textContent = current.modelId;
  resultCount.textContent = String(visibleRows.length);
  testSupport.textContent = current.kind === "chat" ? labels.supported : labels.unsupported;
  testSupportNote.textContent = current.kind === "chat" ? labels.supportNote : labels.unsupportedNote;
  testLink.hidden = current.kind !== "chat";
  noTest.hidden = current.kind === "chat";
  testLink.href = labels.testHref(current.modelId);
  modelNote.textContent = locale === "en" ? (current.noteEn || "") : (current.note || "");
  modelNote.hidden = !modelNote.textContent;
  tableTitle.textContent = `${current.name} ${locale === "en" ? "snapshot" : "榜单快照"}`;
  if (!visibleRows.length) {
    rowsTarget.innerHTML = `<tr><td colspan="5">${labels.emptyFilter}</td></tr>`;
    return;
  }
  rowsTarget.innerHTML = visibleRows.map((row, index) => `
    <tr>
      <td>${index + 1}</td>
      <td><strong>${row[0]}</strong><br /><span class="leaderboard-domain">${row[1]}</span></td>
      <td>${row[2]}</td>
      <td>${labels.latency(row[3])}</td>
      <td>${labels.price(row[4])}</td>
    </tr>
  `).join("");
}

tabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-model-index]");
  if (!button) return;
  selectedIndex = Number(button.dataset.modelIndex);
  render();
});

searchInput?.addEventListener("input", () => {
  render();
});

render();
