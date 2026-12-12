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
  };
}

function setBusy(busy) {
  startButton.disabled = busy;
  startButton.textContent = busy ? "压测进行中…" : "开始压测";
}

function renderResult(data) {
  resultsEl.hidden = false;
  const max = data.maximumCompliantConcurrency;
  maxConcurrencyEl.textContent = max ?? "无";
  verdictEl.textContent = max === null ? "没有档位满足 SLO" : "压测完成";
  summaryEl.textContent = `共完成 ${data.levels.length} 个并发档位；有效输出比例阈值为 ${Math.round(data.config.minOutputRatio * 100)}%。`;
  configEl.textContent = `模型：${data.config.model}｜目标输入：${data.config.requestedInputTokens} token（随机前缀防 KV 缓存）｜输出上限：${data.config.requestedOutputTokens} token｜每档：${data.config.durationSeconds}s｜预热：${data.config.warmupSeconds}s`;
  rowsEl.innerHTML = data.levels.map((item) => `
    <tr>
      <td>${item.concurrency}</td>
      <td>${item.totalRequests}</td>
      <td>${item.validRequests}/${item.successfulRequests}</td>
      <td>${formatNumber(item.errorRate * 100)}%</td>
      <td>${formatMs(item.ttftAvgMs)} / ${formatMs(item.ttftP95Ms)}</td>
      <td>${formatNumber(item.tpsAvg)} / ${formatNumber(item.tpsP95)}</td>
      <td>${formatMs(item.tpotAvgMs)} / ${formatMs(item.tpotP95Ms)}</td>
      <td>${formatMs(item.itlP95Ms)} / ${formatMs(item.maxStallMs)}</td>
      <td><span class="load-status ${item.sloPass ? "is-pass" : "is-fail"}">${item.sloPass ? "通过" : "未通过"}</span></td>
    </tr>
  `).join("");
  notesEl.innerHTML = (data.notes || []).map((note) => `<li>${escapeHtml(note)}</li>`).join("");
}

async function runLoadTest(payload) {
  setBusy(true);
  resultsEl.hidden = true;
  statusEl.textContent = "正在预热并执行并发阶梯，请保持页面打开…";
  try {
    const response = await fetch("/api/load-test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "压测失败");
    renderResult(data);
    statusEl.textContent = "压测完成。低于最低输出比例的请求已从性能统计中剔除，但仍保留在请求总数中。";
  } catch (error) {
    statusEl.textContent = `压测失败：${error.message}`;
  } finally {
    setBusy(false);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  runLoadTest(payloadFromForm());
});

document.querySelector("[data-demo-load]").addEventListener("click", () => {
  form.elements.baseUrl.value = window.location.origin;
  form.elements.apiKey.value = "";
  form.elements.model.value = "gpt-6.1-sol";
  form.elements.inputTokens.value = "1024";
  form.elements.outputTokens.value = "16";
  form.elements.minOutputRatio.value = "0";
  form.elements.concurrency.value = "1,5";
  form.elements.durationSeconds.value = "2";
  form.elements.warmupSeconds.value = "0";
  statusEl.textContent = "已填入本地 Demo 参数；点击“开始压测”执行。";
});
