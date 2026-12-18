import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { brandCircleHtml } from "/brand-icons.js";
import { bindAffiliateLinks, trackToolAction } from "/affiliate-config.js";

mountUpstreamStatusStrip();
bindAffiliateLinks(document);

function isZh() {
  const loc = (document.body?.dataset?.locale || document.documentElement.lang || "").toLowerCase();
  return loc.startsWith("zh") || document.documentElement.dataset.uiLang === "zh";
}

function escHtml(val = "") {
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtUsd(n) {
  if (!Number.isFinite(n)) return "$0.00";
  return n >= 100 ? `$${Math.round(n).toLocaleString()}` : `$${n.toFixed(2)}`;
}

async function copyTextWithFeedback(btn, text) {
  if (!btn) return;
  const orig = btn.textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = isZh() ? "已复制 ✓" : "Copied ✓";
  } catch {
    btn.textContent = isZh() ? "请手动复制" : "Select & Copy";
  }
  setTimeout(() => {
    btn.textContent = orig;
  }, 1600);
}

/* ==========================================================================
   1. /free-llm-api — Free LLM API Directory Filter + Inline Live 429 Probe
   ========================================================================== */
function initFreeApiDirectory() {
  const root = document.querySelector("[data-free-api-widget]");
  if (!root) return;

  const searchInput = root.querySelector("[data-free-search]");
  const filterChecks = root.querySelectorAll("[data-free-flag]");
  const rows = Array.from(root.querySelectorAll("tbody[data-free-tbody] tr[data-provider-row]"));
  const countEl = root.querySelector("[data-free-visible-count]");

  const applyFilter = () => {
    const q = (searchInput?.value || "").trim().toLowerCase();
    const requiredFlags = Array.from(filterChecks)
      .filter((c) => c.checked)
      .map((c) => c.dataset.freeFlag);

    let visible = 0;
    for (const tr of rows) {
      const hay = (tr.dataset.searchText || tr.textContent || "").toLowerCase();
      const rowFlags = (tr.dataset.flags || "").split(",").filter(Boolean);
      const matchQuery = !q || hay.includes(q);
      const matchFlags = requiredFlags.every((f) => rowFlags.includes(f));
      const show = matchQuery && matchFlags;
      tr.hidden = !show;
      if (show) visible += 1;
    }
    if (countEl) countEl.textContent = isZh() ? `已匹配 ${visible} 家免费 API 渠道` : `${visible} Verified Free Tiers`;
  };

  if (searchInput) searchInput.addEventListener("input", applyFilter);
  filterChecks.forEach((c) =>
    c.addEventListener("change", () => {
      applyFilter();
      trackToolAction("free_api_dir", "filter_flag", { flag: c.dataset.freeFlag || "" });
    })
  );

  // Inline Live Free Endpoint 429 & TTFT Probe
  const form = root.querySelector("[data-free-probe-form]");
  const baseInput = root.querySelector("[data-free-base]");
  const modelInput = root.querySelector("[data-free-model]");
  const keyInput = root.querySelector("[data-free-key]");
  const demoBtn = root.querySelector("[data-free-demo]");
  const outEl = root.querySelector("[data-free-probe-out]");

  root.querySelectorAll("[data-load-free-probe]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (baseInput) baseInput.value = btn.dataset.baseUrl || "";
      if (modelInput) modelInput.value = btn.dataset.model || "";
      form?.scrollIntoView({ behavior: "smooth", block: "center" });
      keyInput?.focus();
    });
  });

  const runProbe = async (isDemo = false) => {
    if (!outEl) return;
    const baseUrl = isDemo ? `${window.location.origin}/v1` : (baseInput?.value || "").trim();
    const model = isDemo ? "gemini-4-neon" : (modelInput?.value || "").trim();
    const apiKey = isDemo ? "demo-free-tier-key" : (keyInput?.value || "").trim();

    if (!baseUrl) {
      outEl.hidden = false;
      outEl.className = "pa-probe-result-card is-warn";
      outEl.textContent = "Select a free provider row or enter an OpenAI-compatible /v1 Base URL.";
      return;
    }
    outEl.hidden = false;
    outEl.className = "pa-probe-result-card";
    outEl.textContent = `Probing ${baseUrl} (${model || "auto"}) for HTTP 429 saturation and first-token latency...`;

    try {
      const res = await fetch("/api/test?phase=supplement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ baseUrl, apiKey, model }),
      });
      const data = await res.json();
      const streamObj = data?.stream || {};
      const ttft = streamObj?.timings?.ttftMs ?? data?.metrics?.streamFirstTokenMs ?? null;
      const tps = streamObj?.telemetry?.decodeTps ?? data?.metrics?.decodeTokensPerSec ?? null;
      const status = streamObj?.status || res.status;
      const passed = res.ok && !data?.error && (streamObj.ok === true || data?.compatibility === "pass");

      if (passed) {
        outEl.className = "pa-probe-result-card is-ok";
        outEl.innerHTML = isZh()
          ? `<strong>200 OK · 免费节点正常放行</strong> — 模型 <code>${escHtml(data?.input?.model || model)}</code> 实测首字延迟 TTFT <strong>${ttft ? `${Math.round(ttft)} ms` : "已通过"}</strong>${tps ? ` · <strong>${Number(tps).toFixed(1)} tok/s</strong>` : ""}（当前无 HTTP 429 排队限流）。`
          : `<strong>200 OK · Free Tier Accepting Traffic</strong> — Model <code>${escHtml(data?.input?.model || model)}</code> responded with TTFT <strong>${ttft ? `${Math.round(ttft)} ms` : "verified"}</strong>${tps ? ` · <strong>${Number(tps).toFixed(1)} tok/s</strong>` : ""} (Zero HTTP 429 queuing).`;
      } else {
        outEl.className = status === 429 ? "pa-probe-result-card is-warn" : "pa-probe-result-card is-err";
        const errMsg = data?.error || streamObj?.error || `HTTP ${status}`;
        outEl.innerHTML = isZh()
          ? `<strong>${status === 429 ? "触发 HTTP 429 限流排队" : "节点拒绝请求"}</strong> — ${escHtml(errMsg)}`
          : `<strong>${status === 429 ? "HTTP 429 Rate Limit Triggered" : "Endpoint Rejected Probe"}</strong> — ${escHtml(errMsg)}`;
      }
    } catch (err) {
      outEl.className = "pa-probe-result-card is-err";
      outEl.textContent = `Probe failed: ${err.message}`;
    }
  };

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      trackToolAction("free_api_dir", "run_probe", { is_demo: false });
      runProbe(false);
    });
  }
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      if (baseInput) baseInput.value = `${window.location.origin}/v1`;
      if (modelInput) modelInput.value = "gemini-4-neon";
      trackToolAction("free_api_dir", "run_probe", { is_demo: true });
      runProbe(true);
    });
  }
}

/* ==========================================================================
   2. /mcp-inspector — Browser Remote MCP Handshake, tools/call Sandbox & Slimmer
   ========================================================================== */
const MCP_RECENT_KEY = "apilatency_recent_mcps_v1";

const MCP_SAMPLE_ARGS = {
  lookup_base_url: { provider: "openrouter" },
  probe_openai_models: { baseUrl: "https://openrouter.ai/api/v1" },
  fix_sse_error: { status: 401, gateway: "openrouter" },
  compare_gateway_pricing: { model: "deepseek-v4", monthlyInputM: 50, monthlyOutputM: 10 },
};

function readRecentMcps() {
  try {
    const arr = JSON.parse(localStorage.getItem(MCP_RECENT_KEY) || "[]");
    return Array.isArray(arr) ? arr.filter((u) => typeof u === "string" && u.startsWith("http")).slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveRecentMcp(url) {
  try {
    if (!url || url.includes("/api/mcp")) return;
    const prev = readRecentMcps().filter((u) => u !== url);
    localStorage.setItem(MCP_RECENT_KEY, JSON.stringify([url, ...prev].slice(0, 5)));
  } catch {}
}

function initMcpInspector() {
  const root = document.querySelector("[data-mcp-inspector-widget]");
  if (!root) return;

  const zh = isZh();
  const form = root.querySelector("[data-mcp-form]");
  const urlInput = root.querySelector("[data-mcp-url]");
  const tokenInput = root.querySelector("[data-mcp-token]");
  const demoBtns = root.querySelectorAll("[data-mcp-demo]");
  const kpiLatency = root.querySelector("[data-mcp-kpi-ms]");
  const kpiProto = root.querySelector("[data-mcp-kpi-proto]");
  const kpiStatus = root.querySelector("[data-mcp-kpi-status]");
  const kpiTools = root.querySelector("[data-mcp-kpi-tools]");
  const outBox = root.querySelector("[data-mcp-out]");
  const configPre = root.querySelector("[data-mcp-config-pre]");
  const copyCfgBtn = root.querySelector("[data-mcp-copy-cfg]");
  const recentBar = root.querySelector("[data-mcp-recent-bar]");
  const timelineEl = root.querySelector("[data-mcp-timeline]");
  const cfgFmtBtns = root.querySelectorAll("[data-mcp-cfg-fmt]");
  const batchPingBtn = root.querySelector("[data-mcp-batch-ping]");
  const shareBtn = root.querySelector("[data-v3-share-btn]");
  const hookNoteEl = root.querySelector("[data-v3-rig-label]");

  let activeCfgFmt = "cursor";
  let lastTools = [];
  let disabledToolNames = new Set();
  let lastAuthRequired = false;

  const renderRecentChips = () => {
    if (!recentBar) return;
    const recents = readRecentMcps();
    if (!recents.length) {
      recentBar.hidden = true;
      return;
    }
    recentBar.hidden = false;
    recentBar.innerHTML =
      `<span>${zh ? "🕒 最近检测过：" : "🕒 Recent Endpoints:"}</span>` +
      recents
        .map((u) => {
          let label = u;
          try {
            const p = new URL(u);
            label = p.hostname + (p.pathname !== "/" ? p.pathname : "");
          } catch {}
          return `<button type="button" class="v3-recent-chip" data-recent-mcp="${escHtml(u)}">${escHtml(label.slice(0, 38))}</button>`;
        })
        .join("");
    recentBar.querySelectorAll("[data-recent-mcp]").forEach((btn) => {
      btn.addEventListener("click", () => runInspect(btn.dataset.recentMcp));
    });
  };

  const setTimelineState = (s1, t1, s2, t2, s3, t3) => {
    if (!timelineEl) return;
    const node = (num, state, title, sub) => `
      <div class="v3-step-node is-${state}">
        <span class="v3-step-badge">${state === "done" ? "✓" : state === "warn" ? "!" : state === "err" ? "✕" : num}</span>
        <div style="min-width:0">
          <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${title}</div>
          <div style="font-size:11px;opacity:0.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${sub}</div>
        </div>
      </div>`;
    timelineEl.innerHTML =
      node("1", s1, "POST initialize", t1) +
      node("2", s2, zh ? "协议与 OAuth 门禁" : "Protocol & Auth Gate", t2) +
      node("3", s3, zh ? "tools/list 工具与 Token" : "tools/list & Token Audit", t3);
  };

  const updateConfigSnippet = (targetUrl) => {
    if (!configPre) return;
    const cleanUrl = targetUrl || `${window.location.origin}/api/mcp`;
    let slug = "remote-mcp";
    try {
      const u = new URL(cleanUrl);
      slug = u.hostname.replace(/^mcp\.|^api\.|^docs\.|^www\./, "").split(".")[0] || "remote-mcp";
    } catch {}
    const disabledArr = Array.from(disabledToolNames);
    const needBearer = lastAuthRequired || Boolean((tokenInput?.value || "").trim());

    if (activeCfgFmt === "claude_cli") {
      const authFlag = needBearer ? ` \\\n  --header "Authorization: Bearer \${MCP_BEARER_TOKEN}"` : "";
      const trimNote = disabledArr.length
        ? `\n# ${zh ? "已勾选剔除高消耗工具" : "Trimmed tools"} (${disabledArr.length}): ${disabledArr.join(", ")}`
        : "";
      configPre.textContent = `claude mcp add --transport http ${slug} "${cleanUrl}"${authFlag}${trimNote}`;
      return;
    }

    if (activeCfgFmt === "vscode") {
      const srv = {
        type: "http",
        url: cleanUrl,
        ...(needBearer ? { headers: { Authorization: "Bearer ${input:mcp_token}" } } : {}),
      };
      configPre.textContent = JSON.stringify({ servers: { [slug]: srv } }, null, 2);
      return;
    }

    if (activeCfgFmt === "windsurf") {
      const srv = {
        serverUrl: cleanUrl,
        ...(needBearer ? { headers: { Authorization: "Bearer YOUR_MCP_TOKEN" } } : {}),
        ...(disabledArr.length ? { disabledTools: disabledArr } : {}),
      };
      configPre.textContent = JSON.stringify({ mcpServers: { [slug]: srv } }, null, 2);
      return;
    }

    // Default: Cursor (.cursor/mcp.json)
    const srv = {
      type: "streamable-http",
      url: cleanUrl,
      ...(needBearer ? { headers: { Authorization: "Bearer YOUR_MCP_TOKEN" } } : {}),
      ...(disabledArr.length ? { disabledTools: disabledArr } : {}),
    };
    configPre.textContent = JSON.stringify({ mcpServers: { [slug]: srv } }, null, 2);
  };

  const executeLiveToolCall = async (targetUrl, tool, argsObj, drawerRpcBox, runBtn) => {
    const origText = runBtn.textContent;
    runBtn.disabled = true;
    runBtn.textContent = zh ? "⏳ 正在调用..." : "⏳ Calling...";

    const rpcReqPreview = {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: tool.name, arguments: argsObj },
    };

    try {
      let rpcResp = null;
      let elapsedMs = 0;
      const t0 = performance.now();

      const res = await fetch("/api/mcp-inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "call_tool",
          url: targetUrl,
          bearerToken: (tokenInput?.value || "").trim(),
          toolName: tool.name,
          toolArgs: argsObj,
        }),
      });
      const data = await res.json();

      if (data && data.mode === "call_tool") {
        rpcResp = data.rpcResponse;
        elapsedMs = data.callMs || Math.round(performance.now() - t0);
      } else {
        // Direct browser JSON-RPC fallback (works immediately on same-origin /api/mcp & CORS-open servers)
        const headers = { "Content-Type": "application/json", Accept: "application/json, text/event-stream" };
        const tok = (tokenInput?.value || "").trim();
        if (tok) headers.Authorization = tok.toLowerCase().startsWith("bearer ") ? tok : `Bearer ${tok}`;
        const directInit = await fetch(targetUrl, {
          method: "POST",
          headers,
          body: JSON.stringify({
            jsonrpc: "2.0",
            id: 1,
            method: "initialize",
            params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "mcp-web-sandbox", version: "1.0" } },
          }),
        });
        const sid = directInit.headers.get("mcp-session-id");
        if (sid) headers["Mcp-Session-Id"] = sid;
        const t1 = performance.now();
        const directCall = await fetch(targetUrl, {
          method: "POST",
          headers,
          body: JSON.stringify(rpcReqPreview),
        });
        elapsedMs = Math.max(1, Math.round(performance.now() - t1));
        const raw = await directCall.text();
        try {
          rpcResp = JSON.parse(raw);
        } catch {
          const dataLine = raw.split(/\r?\n/).find((l) => l.startsWith("data:"));
          rpcResp = dataLine ? JSON.parse(dataLine.slice(5).trim()) : { raw };
        }
      }

      drawerRpcBox.hidden = false;
      drawerRpcBox.innerHTML = `
        <div class="v3-rpc-pane">
          <div class="v3-rpc-pane-head">→ JSON-RPC Request (tools/call)</div>
          <pre style="margin:0;white-space:pre-wrap;word-break:break-word">${escHtml(JSON.stringify(rpcReqPreview, null, 2))}</pre>
        </div>
        <div class="v3-rpc-pane">
          <div class="v3-rpc-pane-head" style="color:${rpcResp?.error ? "#fca5a5" : "#6ee7b7"}">← JSON-RPC Response (${elapsedMs} ms)</div>
          <pre style="margin:0;white-space:pre-wrap;word-break:break-word">${escHtml(JSON.stringify(rpcResp, null, 2))}</pre>
        </div>`;
    } catch (err) {
      drawerRpcBox.hidden = false;
      drawerRpcBox.innerHTML = `
        <div class="v3-rpc-pane">
          <div class="v3-rpc-pane-head">→ JSON-RPC Request</div>
          <pre style="margin:0;white-space:pre-wrap">${escHtml(JSON.stringify(rpcReqPreview, null, 2))}</pre>
        </div>
        <div class="v3-rpc-pane">
          <div class="v3-rpc-pane-head" style="color:#fca5a5">← Execution Error</div>
          <pre style="margin:0;white-space:pre-wrap">${escHtml(err.message || "Call failed")}</pre>
        </div>`;
    } finally {
      runBtn.disabled = false;
      runBtn.textContent = origText;
    }
  };

  const renderToolsWorkspace = (data, targetUrl) => {
    const tools = (data.tools || []).map((t) => ({
      ...t,
      estTokens: t.estTokens || Math.max(16, Math.ceil(JSON.stringify(t.rawSchema || t).length / 3.8)),
    }));
    lastTools = tools;
    disabledToolNames = new Set();

    const srvName = data.serverInfo?.name ? `${data.serverInfo.name} (${data.serverInfo.version || "1.0"})` : targetUrl;
    const totalAllTokens = tools.reduce((s, t) => s + t.estTokens, 0);
    const maxSingleTok = Math.max(60, ...tools.map((t) => t.estTokens));

    const toolsCards = tools
      .map((t, idx) => {
        const sampleDefaults = MCP_SAMPLE_ARGS[t.name] || {};
        const paramsHtml = (t.params || []).length
          ? `<div class="pa-param-tags">${t.params
              .map((p) => `<span class="pa-param-tag ${p.required ? "is-req" : ""}">${escHtml(p.name)}: ${escHtml(p.type)}${p.required ? "*" : ""}</span>`)
              .join("")}</div>`
          : `<span style="font-size:11.5px;color:#8c9596">${zh ? "无输入参数（可直接试调）" : "Zero input arguments (ready to call)"}</span>`;

        const argInputsHtml = (t.params || []).length
          ? `<div class="v3-arg-grid">${t.params
              .map((p) => {
                const defVal =
                  sampleDefaults[p.name] !== undefined
                    ? sampleDefaults[p.name]
                    : p.defaultVal !== undefined
                      ? p.defaultVal
                      : p.type === "number" || p.type === "integer"
                        ? "10"
                        : "";
                return `<div class="v3-arg-field">
                  <label>${escHtml(p.name)}${p.required ? " *" : ""} <span style="opacity:0.6">(${escHtml(p.type)})</span></label>
                  <input type="text" data-arg-name="${escHtml(p.name)}" data-arg-type="${escHtml(p.type)}" value="${escHtml(String(defVal))}" placeholder="${escHtml(p.description || p.type)}" />
                </div>`;
              })
              .join("")}</div>`
          : "";

        const tokPct = Math.max(10, Math.min(100, Math.round((t.estTokens / maxSingleTok) * 100)));
        return `
          <div class="v3-tool-card" data-tool-card="${idx}">
            <div class="v3-tool-top">
              <label style="display:inline-flex;align-items:center;gap:7px;cursor:pointer;min-width:0">
                <input type="checkbox" checked data-mcp-tool-chk="${escHtml(t.name)}" style="accent-color:#16884e;width:15px;height:15px" />
                <code style="font-weight:700;font-size:12.5px;color:#141c1e">${escHtml(t.name)}</code>
              </label>
              <div style="display:inline-flex;align-items:center;gap:5px;flex-shrink:0">
                <span class="pa-pill ${t.estTokens > 260 ? "pa-pill-amber" : "pa-pill-neutral"}" title="Context tokens injected per turn">~${t.estTokens} tok</span>
                <span class="pa-pill ${t.readOnly ? "pa-pill-emerald" : "pa-pill-slate"}">${t.readOnly ? "readOnly" : "tool"}</span>
              </div>
            </div>
            <p class="pa-mcp-tool-desc">${escHtml(t.description || "No tool description declared.")}</p>
            ${paramsHtml}
            <div class="v3-bill-mini-track" style="width:100%;margin-top:7px"><div class="v3-bill-mini-fill${t.estTokens > 260 ? " is-expensive" : ""}" style="width:${tokPct}%"></div></div>
            <div class="v3-tool-actions">
              <button type="button" class="v3-mini-btn is-primary" data-open-play="${idx}">▶ ${zh ? "在线试调 tools/call" : "Try tools/call"}</button>
              <button type="button" class="v3-mini-btn" data-open-schema="${idx}">{ } ${zh ? "原始 Schema" : "Raw Schema"}</button>
            </div>
            <div class="v3-tool-drawer" data-play-drawer="${idx}" hidden>
              ${argInputsHtml}
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                <span style="font-size:11px;color:#576264">${zh ? "发送真实 JSON-RPC 2.0 tools/call 请求至该 MCP 端点" : "Sends live JSON-RPC 2.0 tools/call to this MCP endpoint"}</span>
                <button type="button" class="v3-mini-btn is-primary" data-exec-call="${idx}">${zh ? "发送 JSON-RPC 请求 ↗" : "Execute Call ↗"}</button>
              </div>
              <div class="v3-rpc-split" data-rpc-split="${idx}" hidden></div>
            </div>
            <div class="v3-tool-drawer" data-schema-drawer="${idx}" hidden>
              <div class="v3-rpc-pane" style="max-height:180px">
                <div class="v3-rpc-pane-head">inputSchema (${t.estTokens} est. tokens)</div>
                <pre style="margin:0;white-space:pre-wrap">${escHtml(JSON.stringify(t.rawSchema || {}, null, 2))}</pre>
              </div>
            </div>
          </div>`;
      })
      .join("");

    outBox.className = "pa-probe-result-card is-ok";
    outBox.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">
        <div>
          <strong>${escHtml(srvName)}</strong>
          <span style="margin-left:8px;font-size:12.5px;color:#5a6061">${zh ? "握手" : "Handshake"} ${data.handshakeMs} ms${data.toolsListMs ? ` · tools/list ${data.toolsListMs} ms` : ""} · ${escHtml(data.transport || "streamable-http")}</span>
        </div>
        <span class="pa-pill pa-pill-emerald">Protocol ${escHtml(data.protocolVersion || "2025-03-26")}</span>
      </div>
      ${
        tools.length
          ? `<div class="v3-token-budget-card">
               <div style="font-size:12.5px;color:#1e282a" data-mcp-tok-summary>
                 <strong>${zh ? "上下文 Schema 占用：" : "Context Schema Footprint:"}</strong>
                 <span class="mono" style="color:#15803d;font-weight:700">${totalAllTokens} tokens</span>
                 <span style="color:#5c6668;margin-left:6px">(${zh ? `已勾选 ${tools.length}/${tools.length} 个工具，取消勾选可自动写入 disabledTools 瘦身` : `${tools.length}/${tools.length} tools enabled — uncheck bloated tools to trim mcp.json`})</span>
               </div>
             </div>
             <div class="pa-mcp-tools-grid">${toolsCards}</div>`
          : `<p style="margin:8px 0 0;font-size:13px;color:#5a6061">${escHtml(data.diagnosis)}</p>`
      }
    `;

    const tokSummaryEl = outBox.querySelector("[data-mcp-tok-summary]");
    outBox.querySelectorAll("[data-mcp-tool-chk]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const tName = chk.dataset.mcpToolChk;
        const card = chk.closest(".v3-tool-card");
        if (chk.checked) disabledToolNames.delete(tName);
        else disabledToolNames.add(tName);
        card?.classList.toggle("is-muted", !chk.checked);

        const activeToks = tools.filter((t) => !disabledToolNames.has(t.name)).reduce((s, t) => s + t.estTokens, 0);
        const activeCnt = tools.length - disabledToolNames.size;
        const savedToks = totalAllTokens - activeToks;
        if (tokSummaryEl) {
          tokSummaryEl.innerHTML = zh
            ? `<strong>上下文 Schema 占用：</strong> <span class="mono" style="color:#15803d;font-weight:700">${activeToks} tokens</span>（启用 ${activeCnt}/${tools.length} 个工具${savedToks > 0 ? `，已省 <strong style="color:#15803d">-${savedToks} tok/轮</strong>` : ""}）`
            : `<strong>Context Schema Footprint:</strong> <span class="mono" style="color:#15803d;font-weight:700">${activeToks} tokens</span> (${activeCnt}/${tools.length} enabled${savedToks > 0 ? ` · saved <strong style="color:#15803d">-${savedToks} tok/turn</strong>` : ""})`;
        }
        updateConfigSnippet(urlInput?.value.trim() || targetUrl);
        trackToolAction("mcp_inspector", "trim_schema", { disabled_count: disabledToolNames.size });
      });
    });

    outBox.querySelectorAll("[data-open-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.dataset.openPlay;
        const d = outBox.querySelector(`[data-play-drawer="${idx}"]`);
        if (d) d.hidden = !d.hidden;
      });
    });
    outBox.querySelectorAll("[data-open-schema]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.dataset.openSchema;
        const d = outBox.querySelector(`[data-schema-drawer="${idx}"]`);
        if (d) d.hidden = !d.hidden;
      });
    });
    outBox.querySelectorAll("[data-exec-call]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.execCall);
        const tool = tools[idx];
        const drawer = outBox.querySelector(`[data-play-drawer="${idx}"]`);
        const rpcBox = outBox.querySelector(`[data-rpc-split="${idx}"]`);
        if (!tool || !drawer || !rpcBox) return;
        const argsObj = {};
        drawer.querySelectorAll("[data-arg-name]").forEach((inp) => {
          const rawVal = inp.value.trim();
          if (!rawVal) return;
          const tp = inp.dataset.argType;
          if ((tp === "number" || tp === "integer") && !Number.isNaN(Number(rawVal))) argsObj[inp.dataset.argName] = Number(rawVal);
          else if (tp === "boolean") argsObj[inp.dataset.argName] = rawVal === "true";
          else argsObj[inp.dataset.argName] = rawVal;
        });
        executeLiveToolCall(targetUrl, tool, argsObj, rpcBox, btn);
        trackToolAction("mcp_inspector", "call_tool", { tool_id: tool.name });
      });
    });
  };

  const runInspect = async (overrideUrl = "", isSilentAuto = false) => {
    const targetUrl = (overrideUrl || urlInput?.value || "").trim();
    if (!targetUrl) return;
    if (!isSilentAuto) {
      trackToolAction("mcp_inspector", "inspect_endpoint");
    }
    if (urlInput && overrideUrl) urlInput.value = targetUrl;

    setTimelineState(
      "running",
      zh ? "正在发送 JSON-RPC 握手..." : "Sending JSON-RPC 2.0...",
      "pending",
      zh ? "等待响应头..." : "Awaiting headers...",
      "pending",
      zh ? "等待拉取 Schema..." : "Queued..."
    );

    if (outBox && !isSilentAuto) {
      outBox.hidden = false;
      outBox.className = "pa-probe-result-card";
      outBox.innerHTML = zh
        ? `正在向 <code>${escHtml(targetUrl)}</code> 发送 JSON-RPC 2.0 <code>initialize</code> + <code>tools/list</code> 协议探测...`
        : `Sending JSON-RPC 2.0 <code>initialize</code> + <code>tools/list</code> handshake to <code>${escHtml(targetUrl)}</code>...`;
    }

    try {
      const res = await fetch("/api/mcp-inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: targetUrl,
          bearerToken: (tokenInput?.value || "").trim(),
        }),
      });
      const data = await res.json();
      lastAuthRequired = Boolean(data.authRequired);
      if (!isSilentAuto) {
        saveRecentMcp(targetUrl);
        renderRecentChips();
      }

      if (kpiLatency) kpiLatency.textContent = data.handshakeMs ? `${data.handshakeMs} ms` : "—";
      if (kpiProto) kpiProto.textContent = data.protocolVersion || (data.authRequired ? "OAuth 2.1 Gate" : "—");
      if (kpiTools) {
        kpiTools.textContent = data.authRequired
          ? (zh ? "需 OAuth 令牌" : "Auth Required")
          : typeof data.toolsCount === "number"
            ? (zh ? `${data.toolsCount} 个工具` : `${data.toolsCount} Tools`)
            : (zh ? "0 个工具" : "0 Tools");
      }
      if (kpiStatus) {
        kpiStatus.textContent = data.authRequired
          ? (zh ? `HTTP ${data.httpStatus} 受保护` : `HTTP ${data.httpStatus} Protected`)
          : data.ok
            ? (zh ? "200 OK · 已连通" : "200 OK · Verified")
            : `HTTP ${data.httpStatus || "Error"}`;
      }

      updateConfigSnippet(targetUrl);
      if (!outBox) return;
      outBox.hidden = false;

      if (data.authRequired) {
        setTimelineState(
          "done",
          `HTTP ${data.httpStatus} (${data.handshakeMs} ms)`,
          "warn",
          "OAuth 2.1 / Bearer Gate",
          "warn",
          zh ? "填入令牌后可解锁工具表" : "Supply Bearer token to list"
        );
        if (hookNoteEl) {
          hookNoteEl.textContent = zh
            ? `端点在线（${data.handshakeMs} ms），受 OAuth 2.1 保护 —— 填入临时令牌即可展开工具沙盒`
            : `Endpoint online (${data.handshakeMs} ms) behind OAuth 2.1 — paste a Bearer token to unlock tools/call`;
        }
        outBox.className = "pa-probe-result-card is-warn";
        outBox.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">
            <strong>${zh ? `端点在线 · 受 OAuth / Bearer 门禁保护 (${data.handshakeMs} ms)` : `Online & OAuth / Bearer Protected (${data.handshakeMs} ms)`}</strong>
            <span class="pa-pill pa-pill-amber">HTTP ${data.httpStatus} · Auth Gate Active</span>
          </div>
          <p style="margin:8px 0 0;font-size:13px;color:#4f5758">${escHtml(data.diagnosis || "")}</p>
          ${data.wwwAuthenticate ? `<div style="margin-top:8px;font-family:var(--mono);font-size:11.5px;color:#6f7778">WWW-Authenticate: ${escHtml(data.wwwAuthenticate.slice(0, 180))}</div>` : ""}
        `;
        return;
      }

      if (!data.ok) {
        setTimelineState("err", `HTTP ${data.httpStatus || "ERR"}`, "err", zh ? "握手失败" : "Handshake Failed", "err", "—");
        outBox.className = "pa-probe-result-card is-err";
        outBox.innerHTML = `<strong>${zh ? "MCP 握手失败" : "MCP Handshake Failed"}</strong> — ${escHtml(data.diagnosis || data.error || "Invalid JSON-RPC response.")}`;
        return;
      }

      const totTok = (data.tools || []).reduce(
        (s, t) => s + (t.estTokens || Math.max(16, Math.ceil(JSON.stringify(t.rawSchema || t).length / 3.8))),
        0
      );
      setTimelineState(
        "done",
        `200 OK · ${data.handshakeMs} ms`,
        "done",
        `Spec ${data.protocolVersion || "2025-03-26"}`,
        "done",
        `${data.toolsCount || 0} tools (~${totTok} tok)`
      );
      if (hookNoteEl) {
        hookNoteEl.textContent = zh
          ? `已连通 ${data.serverInfo?.name || "MCP"}：握手 ${data.handshakeMs} ms · 发现 ${data.toolsCount} 个可在线试调工具（共约 ${totTok} Schema Tokens）`
          : `Connected to ${data.serverInfo?.name || "MCP"}: ${data.handshakeMs} ms handshake · ${data.toolsCount} playable tools (~${totTok} schema tokens)`;
      }
      renderToolsWorkspace(data, targetUrl);
    } catch (err) {
      setTimelineState("err", "Network Error", "err", "—", "err", "—");
      if (outBox) {
        outBox.hidden = false;
        outBox.className = "pa-probe-result-card is-err";
        outBox.textContent = `Inspector request failed: ${err.message}`;
      }
    }
  };

  cfgFmtBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      cfgFmtBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeCfgFmt = btn.dataset.mcpCfgFmt || "cursor";
      updateConfigSnippet(urlInput?.value.trim());
      trackToolAction("mcp_inspector", "switch_format", { format: activeCfgFmt });
    });
  });

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      runInspect();
    });
  }
  demoBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      runInspect(`${window.location.origin}/api/mcp`);
    });
  });
  if (urlInput) {
    urlInput.addEventListener("input", () => updateConfigSnippet(urlInput.value.trim()));
  }
  if (copyCfgBtn && configPre) {
    copyCfgBtn.addEventListener("click", () => {
      copyTextWithFeedback(copyCfgBtn, configPre.textContent);
      trackToolAction("mcp_inspector", "copy_config", { format: activeCfgFmt });
    });
  }

  root.querySelectorAll("[data-inspect-mcp-url]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.inspectMcpUrl;
      root.scrollIntoView({ behavior: "smooth", block: "start" });
      runInspect(target);
    });
  });

  // Batch Ping All 12 Official Remote MCPs in directory
  batchPingBtn?.addEventListener("click", async () => {
    trackToolAction("mcp_inspector", "batch_ping_12");
    batchPingBtn.disabled = true;
    batchPingBtn.textContent = zh ? "⚡ 正在并发探测 12 个端点..." : "⚡ Probing All 12 MCPs...";
    const dirRows = Array.from(root.querySelectorAll("tbody[data-mcp-dir-tbody] tr[data-mcp-row]"));
    const queue = [...dirRows];
    const worker = async () => {
      while (queue.length) {
        const tr = queue.shift();
        const btn = tr?.querySelector("[data-inspect-mcp-url]");
        const target = btn?.dataset.inspectMcpUrl;
        let slot = tr?.querySelector("[data-mcp-live-pill]");
        if (!target || !tr) continue;
        if (!slot) {
          slot = document.createElement("span");
          slot.dataset.mcpLivePill = "1";
          slot.className = "v3-ping-pill";
          tr.querySelector(".pa-entity-title")?.appendChild(slot);
        }
        slot.hidden = false;
        slot.textContent = "...";
        try {
          const r = await fetch("/api/mcp-inspect", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: target }),
          });
          const d = await r.json();
          if (d.authRequired) {
            slot.style.background = "#fffbeb";
            slot.style.color = "#b45309";
            slot.style.borderColor = "#fde68a";
            slot.textContent = `🔒 ${d.httpStatus} · ${d.handshakeMs}ms`;
          } else if (d.ok) {
            slot.style.background = "#ecfdf5";
            slot.style.color = "#15803d";
            slot.style.borderColor = "#bbf7d0";
            slot.textContent = `🟢 ${d.handshakeMs}ms (${d.toolsCount ?? 0} tools)`;
          } else {
            slot.textContent = `⚠ HTTP ${d.httpStatus || "ERR"}`;
          }
        } catch {
          slot.textContent = "timeout";
        }
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    batchPingBtn.disabled = false;
    batchPingBtn.textContent = zh ? "⚡ 重新批量测活 (12)" : "⚡ Re-Probe All 12 MCPs";
  });

  shareBtn?.addEventListener("click", () => {
    const u = new URL(window.location.href);
    if (urlInput?.value.trim()) u.searchParams.set("url", urlInput.value.trim());
    window.history.replaceState(null, "", u.toString());
    copyTextWithFeedback(shareBtn, u.toString());
    trackToolAction("mcp_inspector", "share_url");
  });

  // Directory filter chips on /mcp-inspector
  const mcpFilterBtns = root.querySelectorAll("[data-mcp-cat]");
  const mcpRows = Array.from(root.querySelectorAll("tbody[data-mcp-dir-tbody] tr[data-mcp-row]"));
  mcpFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      mcpFilterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const cat = btn.dataset.mcpCat || "all";
      for (const r of mcpRows) {
        r.hidden = cat !== "all" && !(r.dataset.mcpTags || "").includes(cat);
      }
    });
  });

  renderRecentChips();
  let initialUrl = `${window.location.origin}/api/mcp`;
  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("url")) initialUrl = sp.get("url");
  } catch {}
  if (urlInput) urlInput.value = initialUrl;
  updateConfigSnippet(initialUrl);
  runInspect(initialUrl, initialUrl.includes("/api/mcp"));
}

/* ==========================================================================
   3. /tools/claude-code-router — Visual Brand Wall, 3-Slot Topology & SSE Studio
   ========================================================================== */
const CCR_SAVED_KEY = "apilatency_ccr_profiles_v1";

const CC_GATEWAY_PRESETS = {
  openrouter: {
    label: "OpenRouter (Native Anthropic Skin)",
    shortName: "OpenRouter",
    subTag: "300+ models · 0 daemon",
    subTagZh: "支付宝可充 · 免转换代理",
    icon: "openrouter",
    baseUrl: "https://openrouter.ai/api",
    envKeyName: "OPENROUTER_API_KEY",
    placeholderKey: "sk-or-v1-YOUR_OPENROUTER_KEY",
    primaryModel: "anthropic/claude-sonnet-5.5",
    fastModel: "qwen/qwen4-coder-plus",
    opusModel: "anthropic/claude-opus-5.5",
    authMode: "bearer",
    cacheBadge: "Pass-Through (-90%)",
    estTurnUsd: 0.026,
    note: 'CRITICAL: OpenRouter\'s Anthropic root is https://openrouter.ai/api (omit /v1!) and ANTHROPIC_API_KEY must be set to "" so Claude Code does not fall back to first-party login.',
    noteZh: '关键避坑：OpenRouter 的 Anthropic 兼容根路径为 https://openrouter.ai/api（末尾切勿加 /v1），同时必须把 ANTHROPIC_API_KEY 显式设为空字符串 ""，防止 CLI 回退到官方登录态报错。',
  },
  bailian_cn: {
    label: "阿里云百炼国内版 (Token Plan / Qwen 4)",
    shortName: "阿里云百炼",
    subTag: "China Direct · 9折专票",
    subTagZh: "国内直连 · Token Plan 9折",
    icon: "alibabacloud",
    baseUrl: "https://coding.dashscope.aliyuncs.com/apps/anthropic",
    envKeyName: "DASHSCOPE_API_KEY",
    placeholderKey: "sk-sp-YOUR_BAILIAN_TOKEN_PLAN_KEY",
    primaryModel: "qwen4-max",
    fastModel: "qwen4-coder-plus",
    opusModel: "deepseek-v4.1",
    authMode: "bearer",
    cacheBadge: "Auto Prefix Cache",
    estTurnUsd: 0.008,
    note: "Alibaba Cloud Bailian Coding / Token Plan exposes a dedicated Anthropic-compatible /apps/anthropic root using sk-sp- keys.",
    noteZh: "阿里云百炼国内 Token Plan 专属兼容入口为 https://coding.dashscope.aliyuncs.com/apps/anthropic（按量通用 Key 则用 dashscope.aliyuncs.com/apps/anthropic），免代理直连且支持国内专票。",
  },
  bigmodel_cn: {
    label: "智谱 BigModel 国内版 (GLM-6 Coding)",
    shortName: "智谱 GLM 国内",
    subTag: "open.bigmodel.cn",
    subTagZh: "原生 /api/anthropic 免代理",
    icon: "zhipu",
    baseUrl: "https://open.bigmodel.cn/api/anthropic",
    envKeyName: "ZHIPU_API_KEY",
    placeholderKey: "YOUR_BIGMODEL_CN_CODING_KEY",
    primaryModel: "glm-6",
    fastModel: "glm-6-flash",
    opusModel: "glm-6",
    authMode: "bearer",
    cacheBadge: "Auto Prefix Cache",
    estTurnUsd: 0.009,
    note: "Zhipu BigModel domestic China endpoint natively implements Anthropic /v1/messages for GLM-6 Coding Plan subscribers.",
    noteZh: "智谱国内站 open.bigmodel.cn/api/anthropic 针对 Claude Code CLI 工具调用做了专项原生适配，搭配 GLM Coding 包月套餐性价比极高。",
  },
  deepseek: {
    label: "DeepSeek Official Anthropic Endpoint",
    shortName: "DeepSeek",
    subTag: "$0.15 Off-Peak · -98% Cache",
    subTagZh: "5折错峰 · $0.003 缓存命中",
    icon: "deepseek",
    baseUrl: "https://api.deepseek.com/anthropic",
    envKeyName: "DEEPSEEK_API_KEY",
    placeholderKey: "sk-YOUR_DEEPSEEK_KEY",
    primaryModel: "deepseek-chat",
    fastModel: "deepseek-flash",
    opusModel: "deepseek-reasoner",
    authMode: "bearer",
    cacheBadge: "-98% Prefix Cache",
    estTurnUsd: 0.007,
    note: "DeepSeek's /anthropic compatibility root accepts Claude Code /v1/messages calls directly, including $0.003/1M off-peak cache hits on deepseek-flash.",
    noteZh: "DeepSeek 官方 /anthropic 兼容根路径可直接承接 Claude Code /v1/messages 请求，夜间及周末错峰缓存命中低至 $0.003/百万。",
  },
  kimi_cn: {
    label: "Kimi Code 官方 (Moonshot Anthropic API)",
    shortName: "Kimi Code",
    subTag: "Long-Repo Context",
    subTagZh: "长仓库整仓读取强项",
    icon: "kimi",
    baseUrl: "https://api.kimi.com/coding",
    envKeyName: "KIMI_API_KEY",
    placeholderKey: "sk-kimi-YOUR_CODING_KEY",
    primaryModel: "kimi-for-coding",
    fastModel: "kimi-for-coding",
    opusModel: "kimi-for-coding",
    authMode: "bearer",
    cacheBadge: "Context Cache",
    estTurnUsd: 0.011,
    note: "Kimi Code provides an official Anthropic-compatible coding endpoint sharing quota with Kimi Coding Plan tiers.",
    noteZh: "Kimi Code 官方编程端点原生兼容 Claude Code CLI，与 Kimi 会员共享统一额度池，擅长数万行历史大仓库整仓分析。",
  },
  anthropic: {
    label: "Official Anthropic Direct API",
    shortName: "Anthropic",
    subTag: "1st-Party · -90% Cache",
    subTagZh: "原厂直连 · 90% 缓存折扣",
    icon: "anthropic",
    baseUrl: "https://api.anthropic.com",
    envKeyName: "ANTHROPIC_API_KEY",
    placeholderKey: "sk-ant-api03-YOUR_KEY",
    primaryModel: "claude-sonnet-5-5",
    fastModel: "claude-haiku-5-5",
    opusModel: "claude-opus-5-5",
    authMode: "x-api-key",
    cacheBadge: "Native 5m / 1h (-90%)",
    estTurnUsd: 0.048,
    note: "Direct first-party Anthropic API with native 5-minute and 1-hour prompt caching.",
    noteZh: "Anthropic 官方直连 API，使用原生 ANTHROPIC_API_KEY 鉴权并支持原厂 5 分钟及 1 小时提示词缓存。",
  },
  cloudflare: {
    label: "Cloudflare AI Gateway (Anthropic BYOK)",
    shortName: "Cloudflare",
    subTag: "0% Markup · Edge Logs",
    subTagZh: "0% 加价 · 边缘缓存与限流",
    icon: "cloudflare",
    baseUrl: "https://gateway.ai.cloudflare.com/v1/YOUR_ACCOUNT_ID/YOUR_GATEWAY/anthropic",
    envKeyName: "ANTHROPIC_API_KEY",
    placeholderKey: "sk-ant-api03-YOUR_KEY",
    primaryModel: "claude-sonnet-5-5",
    fastModel: "claude-haiku-5-5",
    opusModel: "claude-opus-5-5",
    authMode: "x-api-key",
    cacheBadge: "Edge + Upstream",
    estTurnUsd: 0.042,
    note: "Cloudflare AI Gateway proxies native Anthropic /v1/messages at 0% token markup with edge caching, rate limits, and cost analytics.",
    noteZh: "Cloudflare AI Gateway 支持 0% 加价代理原生 Anthropic /v1/messages，提供边缘缓存、限流与统一日志面板。",
  },
  bedrock: {
    label: "AWS Bedrock (Enterprise Claude Code)",
    shortName: "AWS Bedrock",
    subTag: "SOC2 / HIPAA · IAM",
    subTagZh: "企业出海合规 · 零封号",
    icon: "bedrock",
    baseUrl: "https://bedrock-runtime.us-east-1.amazonaws.com",
    envKeyName: "AWS_PROFILE",
    placeholderKey: "your-aws-sso-profile",
    primaryModel: "us.anthropic.claude-sonnet-5-5-v1:0",
    fastModel: "us.anthropic.claude-haiku-5-5-v1:0",
    opusModel: "us.anthropic.claude-opus-5-5-v1:0",
    authMode: "aws",
    cacheBadge: "Cross-Region (-90%)",
    estTurnUsd: 0.048,
    note: "Enterprise SOC2 / HIPAA setup: Claude Code includes native AWS Bedrock support via CLAUDE_CODE_USE_BEDROCK=1 with cross-region prompt caching.",
    noteZh: "企业级合规方案：Claude Code 原生支持通过 CLAUDE_CODE_USE_BEDROCK=1 直连 AWS Bedrock，零封号风险且符合海外数据合规。",
  },
  vllm_gpu: {
    label: "Private Cloud GPU (RunPod / Vultr vLLM)",
    shortName: "Private Cloud GPU",
    subTag: "Vultr $300 / RunPod",
    subTagZh: "私有零日志 · 送 $300 赠金",
    icon: "vultr",
    baseUrl: "https://YOUR_POD_ID-4000.proxy.runpod.net",
    envKeyName: "PRIVATE_VPC_KEY",
    placeholderKey: "sk-private-vpc-token",
    primaryModel: "qwen4-35b-a3b-fp8",
    fastModel: "qwen4-9b-coder",
    opusModel: "nemochonk-95b-fp8",
    authMode: "bearer",
    cacheBadge: "vLLM Prefix KV",
    estTurnUsd: 0.006,
    note: "Zero-log US/EU VPC setup: self-host Qwen 4 or Mistral 5 NemoChonk on a dedicated Vultr ($300 credit) or RunPod GPU with LiteLLM /v1/messages.",
    noteZh: "私有云零日志方案：在 Vultr（新号送 $300）或 RunPod 独享云 GPU 上部署 Qwen 4 / Mistral 5 + LiteLLM 原生 /v1/messages 接口，代码绝不出境。",
  },
  ollama: {
    label: "Ollama Local (v0.14+ Native Anthropic API)",
    shortName: "Ollama Local",
    subTag: "localhost:11434 · $0",
    subTagZh: "纯本地离线显卡 · $0",
    icon: "ollama",
    baseUrl: "http://localhost:11434",
    envKeyName: "OLLAMA_AUTH_TOKEN",
    placeholderKey: "ollama",
    primaryModel: "qwen4:35b-a3b",
    fastModel: "qwen4:8b",
    opusModel: "nemochonk:95b",
    authMode: "bearer",
    cacheBadge: "Local KV Cache",
    estTurnUsd: 0.0,
    note: "Ollama v0.14+ natively implements /v1/messages on port 11434 with zero external proxy required.",
    noteZh: "Ollama v0.14+ 已在本地 11434 端口原生实现 /v1/messages 协议，无需额外挂载转换代理。",
  },
  litellm: {
    label: "LiteLLM Self-Hosted Proxy",
    shortName: "LiteLLM Proxy",
    subTag: "localhost:4000 · Multi-Cloud",
    subTagZh: "自建多云聚合网关",
    icon: "byok",
    baseUrl: "http://localhost:4000",
    envKeyName: "LITELLM_VIRTUAL_KEY",
    placeholderKey: "sk-litellm-virtual-key",
    primaryModel: "claude-sonnet-5-5",
    fastModel: "qwen4-35b-coder",
    opusModel: "claude-opus-5-5",
    authMode: "bearer",
    cacheBadge: "Pass-Through",
    estTurnUsd: 0.019,
    note: "LiteLLM exposes native /v1/messages pass-through and translates open-weight models into Anthropic tool_use blocks.",
    noteZh: "LiteLLM 原生支持 /v1/messages 透传，并可将 Qwen 4、GLM 6、DeepSeek V4.1 等模型自动转换为 Anthropic tool_use 工具调用格式。",
  },
  zai: {
    label: "Z.ai GLM-6 Global (/api/anthropic)",
    shortName: "Z.ai Global",
    subTag: "api.z.ai · GLM-6",
    subTagZh: "智谱海外站 api.z.ai",
    icon: "zai",
    baseUrl: "https://api.z.ai/api/anthropic",
    envKeyName: "ZAI_API_KEY",
    placeholderKey: "your_zai_coding_key",
    primaryModel: "glm-6",
    fastModel: "glm-6-flash",
    opusModel: "glm-6",
    authMode: "bearer",
    cacheBadge: "Supported",
    estTurnUsd: 0.01,
    note: "Z.ai hosts an official Anthropic-compatible /v1/messages endpoint tuned for Claude Code CLI tool calling.",
    noteZh: "智谱海外站 Z.ai 提供针对 Claude Code CLI 适配的 /api/anthropic 接口（国内用户建议直接选上方「智谱 GLM 国内」）。",
  },
  dashscope: {
    label: "Alibaba Model Studio Intl (Singapore)",
    shortName: "Alibaba Intl",
    subTag: "dashscope-intl · Qwen 4",
    subTagZh: "百炼国际站 dashscope-intl",
    icon: "qwen",
    baseUrl: "https://dashscope-intl.aliyuncs.com/apps/anthropic",
    envKeyName: "DASHSCOPE_API_KEY",
    placeholderKey: "sk-YOUR_DASHSCOPE_KEY",
    primaryModel: "qwen4-max",
    fastModel: "qwen4-coder-plus",
    opusModel: "qwen4-max",
    authMode: "bearer",
    cacheBadge: "Supported",
    estTurnUsd: 0.011,
    note: "Alibaba Cloud Model Studio International supports native Anthropic Messages API routing for Qwen 4 Max and Qwen 4 Coder.",
    noteZh: "阿里云百炼国际站（新加坡节点）支持原生 Anthropic Messages API（国内直连专票用户请选「阿里云百炼」国内版）。",
  },
};

function readSavedCcrProfiles() {
  try {
    const arr = JSON.parse(localStorage.getItem(CCR_SAVED_KEY) || "[]");
    return Array.isArray(arr) ? arr.slice(0, 6) : [];
  } catch {
    return [];
  }
}

function writeSavedCcrProfiles(list) {
  try {
    localStorage.setItem(CCR_SAVED_KEY, JSON.stringify(list.slice(0, 6)));
  } catch {}
}

function estimateModelUnitCost(modelId = "") {
  const m = modelId.toLowerCase();
  if (!m || m.includes("ollama") || m.includes(":35b") || m.includes(":8b") || m.includes(":95b")) return 0.002;
  if (m.includes("opus")) return 0.095;
  if (m.includes("sonnet")) return 0.036;
  if (m.includes("haiku")) return 0.011;
  if (m.includes("flash") || m.includes("coder") || m.includes("nano")) return 0.005;
  if (m.includes("deepseek") || m.includes("qwen") || m.includes("glm") || m.includes("kimi") || m.includes("mistral")) return 0.009;
  return 0.025;
}

function initClaudeCodeRouter() {
  const root = document.querySelector("[data-cc-router-widget]");
  if (!root) return;

  const zh = isZh();
  const gwSelect = root.querySelector("[data-cc-gateway]");
  const gwWall = root.querySelector("[data-cc-gw-wall]");
  const primaryInput = root.querySelector("[data-cc-primary-model]");
  const fastInput = root.querySelector("[data-cc-fast-model]");
  const opusInput = root.querySelector("[data-cc-opus-model]");
  const baseInput = root.querySelector("[data-cc-base-url]");
  const formatBtns = root.querySelectorAll("[data-cc-format]");
  const codePre = root.querySelector("[data-cc-code-pre]");
  const copyBtn = root.querySelector("[data-cc-copy]");
  const downloadBtn = root.querySelector("[data-cc-download]");
  const noteEl = root.querySelector("[data-cc-note]");
  const linterEl = root.querySelector("[data-cc-linter]");
  const savingsBar = root.querySelector("[data-cc-savings-bar]");
  const savingsLabel = root.querySelector("[data-cc-savings-label]");
  const profilesBar = root.querySelector("[data-cc-profiles-bar]");
  const saveProfileBtn = root.querySelector("[data-cc-save-profile]");
  const pingBtn = root.querySelector("[data-v3-ping-btn]");
  const shareBtn = root.querySelector("[data-v3-share-btn]");
  const hookNoteEl = root.querySelector("[data-v3-rig-label]");

  let activeFormat = "zsh";

  const WALL_KEYS = zh
    ? ["bailian_cn", "bigmodel_cn", "deepseek", "kimi_cn", "openrouter", "ollama", "vllm_gpu", "anthropic"]
    : ["openrouter", "anthropic", "cloudflare", "bedrock", "deepseek", "vllm_gpu", "ollama", "zai"];

  // Ensure <select> contains all keys in WALL_KEYS + presets so syncing never drops a value
  if (gwSelect) {
    Object.entries(CC_GATEWAY_PRESETS).forEach(([k, p]) => {
      if (!gwSelect.querySelector(`option[value="${k}"]`)) {
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = p.label;
        gwSelect.appendChild(opt);
      }
    });
  }

  const renderGwWall = () => {
    if (!gwWall) return;
    const cur = gwSelect?.value || "openrouter";
    gwWall.innerHTML = WALL_KEYS.map((k) => {
      const p = CC_GATEWAY_PRESETS[k];
      if (!p) return "";
      return `<button type="button" class="v3-gw-tile${cur === k ? " is-active" : ""}" data-gw-tile="${k}">
        <span class="v3-gw-tile-logo"><img src="/icons/${p.icon}.svg" alt="${escHtml(p.shortName)} logo" width="18" height="18" decoding="async" /></span>
        <span class="v3-gw-tile-meta">
          <span class="v3-gw-tile-name">${escHtml(p.shortName)}</span>
          <span class="v3-gw-tile-sub">${escHtml(zh ? p.subTagZh : p.subTag)}</span>
        </span>
      </button>`;
    }).join("");

    gwWall.querySelectorAll("[data-gw-tile]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.gwTile;
        if (gwSelect && CC_GATEWAY_PRESETS[k]) {
          gwSelect.value = k;
          gwSelect.dispatchEvent(new Event("change"));
        }
      });
    });
  };

  const renderSavedProfiles = () => {
    if (!profilesBar) return;
    const list = readSavedCcrProfiles();
    if (!list.length) {
      profilesBar.hidden = true;
      return;
    }
    profilesBar.hidden = false;
    profilesBar.innerHTML =
      `<span style="font-size:11.5px;color:#556062">${zh ? "★ 我的收藏路由：" : "★ Saved Setups:"}</span>` +
      list
        .map(
          (item, i) =>
            `<button type="button" class="v3-profile-pill" data-load-prof="${i}"><span>${escHtml(item.title)}</span><span class="v3-profile-del" data-del-prof="${i}" title="Remove">×</span></button>`
        )
        .join("");

    profilesBar.querySelectorAll("[data-load-prof]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const delIdx = e.target?.dataset?.delProf;
        if (delIdx !== undefined) {
          e.stopPropagation();
          const cur = readSavedCcrProfiles();
          cur.splice(Number(delIdx), 1);
          writeSavedCcrProfiles(cur);
          renderSavedProfiles();
          return;
        }
        const item = readSavedCcrProfiles()[Number(btn.dataset.loadProf)];
        if (!item) return;
        if (gwSelect && CC_GATEWAY_PRESETS[item.gw]) gwSelect.value = item.gw;
        if (baseInput) baseInput.value = item.baseUrl || "";
        if (primaryInput) primaryInput.value = item.primary || "";
        if (fastInput) fastInput.value = item.fast || "";
        if (opusInput) opusInput.value = item.opus || "";
        renderConfig();
      });
    });
  };

  const updateLinterAndSavings = (gwKey, preset, baseUrl, opus, primary, fast) => {
    const clean = baseUrl.replace(/\/+$/, "");
    const hasTrailingV1Trap =
      gwKey !== "cloudflare" &&
      (clean.endsWith("/v1") || clean.endsWith("/v1/messages") || clean.endsWith("/chat/completions"));
    const isLocal = clean.includes("localhost") || clean.includes("127.0.0.1");
    const needsEmptyApiKey = gwKey !== "anthropic" && gwKey !== "cloudflare" && gwKey !== "bedrock";

    if (linterEl) {
      const pathPill = hasTrailingV1Trap
        ? `<span class="v3-lint-pill is-warn">⚠ ${zh ? "末尾多了 /v1（会导致 404）" : "Trailing /v1 trap (causes 404)"}<button type="button" class="v3-lint-fix-btn" data-cc-autofix-url>${zh ? "一键修剪" : "Auto-Fix"}</button></span>`
        : `<span class="v3-lint-pill">✓ ${zh ? "根路径格式正确（免 /v1 拼接冲突）" : "Clean Anthropic Root URL"}</span>`;

      const authPill = needsEmptyApiKey
        ? `<span class="v3-lint-pill">✓ ${zh ? '已注入 ANTHROPIC_API_KEY="" 防冲突' : 'ANTHROPIC_API_KEY="" Clash Shield'}</span>`
        : `<span class="v3-lint-pill">✓ ${zh ? "原厂一级鉴权" : "Native 1st-Party Auth"}</span>`;

      const cachePill = `<span class="v3-lint-pill">✓ ${zh ? "缓存：" : "Cache: "}${escHtml(preset.cacheBadge || "Supported")}</span>`;
      const proxyPill = `<span class="v3-lint-pill">${isLocal ? "⚙ Local Port" : zh ? "✓ 免本地转换守护进程" : "✓ Zero Local Proxy Needed"}</span>`;

      linterEl.innerHTML = pathPill + authPill + cachePill + proxyPill;
      linterEl.querySelector("[data-cc-autofix-url]")?.addEventListener("click", () => {
        if (!baseInput) return;
        baseInput.value = clean
          .replace(/\/v1\/chat\/completions$/i, "")
          .replace(/\/v1\/messages$/i, "")
          .replace(/\/v1$/i, "");
        renderConfig();
        trackToolAction("claude_code_router", "autofix_v1_trap");
      });
    }

    // 100-turn blended cost comparison (15% Opus architect + 45% Primary + 40% Fast subagent) vs pure Anthropic unsplit baseline ($5.20 / 100 turns)
    const pureBaseline100 = 5.2;
    const blended100 =
      (estimateModelUnitCost(opus) * 15 + estimateModelUnitCost(primary) * 45 + estimateModelUnitCost(fast) * 40);
    const savePct = Math.max(0, Math.min(96, Math.round((1 - blended100 / pureBaseline100) * 100)));
    const barPct = Math.max(6, Math.min(100, Math.round((blended100 / pureBaseline100) * 100)));

    if (savingsBar) {
      savingsBar.style.width = `${barPct}%`;
      savingsBar.style.background = savePct >= 35 ? "#16a34a" : "#2563eb";
    }
    if (savingsLabel) {
      savingsLabel.innerHTML = zh
        ? `当前三槽分流预估：每 100 轮编码约 <strong>$${blended100.toFixed(2)}</strong>（相比全走满血 Opus/Sonnet 基准 $5.20 <strong>立省 ${savePct}%</strong>）`
        : `3-Slot Split Estimate: <strong>$${blended100.toFixed(2)} / 100 turns</strong> vs $5.20 unsplit frontier baseline (<strong>saves ${savePct}%</strong>)`;
    }
    if (hookNoteEl) {
      hookNoteEl.textContent = zh
        ? `当前路由：${preset.shortName} · 子代理走 ${fast}（预估立省 ${savePct}% Token 成本）`
        : `Active route: ${preset.shortName} · Fast subagents on ${fast} (~${savePct}% lower token spend)`;
    }
  };

  const renderConfig = () => {
    const gwKey = gwSelect?.value || (zh ? "bailian_cn" : "openrouter");
    const preset = CC_GATEWAY_PRESETS[gwKey] || CC_GATEWAY_PRESETS.openrouter;
    const baseUrl = (baseInput?.value || preset.baseUrl).trim();
    const primary = (primaryInput?.value || preset.primaryModel).trim();
    const fast = (fastInput?.value || preset.fastModel).trim();
    const opus = (opusInput?.value || preset.opusModel || primary).trim();

    renderGwWall();
    updateLinterAndSavings(gwKey, preset, baseUrl, opus, primary, fast);

    if (noteEl) noteEl.textContent = zh ? preset.noteZh || preset.note : preset.note;
    if (!codePre) return;

    if (gwKey === "bedrock" && activeFormat !== "ccr") {
      if (activeFormat === "settings") {
        codePre.textContent = JSON.stringify(
          {
            env: {
              CLAUDE_CODE_USE_BEDROCK: "1",
              AWS_REGION: "us-east-1",
              AWS_PROFILE: preset.placeholderKey,
              ANTHROPIC_MODEL: primary,
              ANTHROPIC_DEFAULT_OPUS_MODEL: opus,
              ANTHROPIC_SMALL_FAST_MODEL: fast,
            },
          },
          null,
          2
        );
      } else if (activeFormat === "ps1") {
        codePre.textContent = [
          `# Windows PowerShell — AWS Bedrock Enterprise Mode for Claude Code`,
          `$env:CLAUDE_CODE_USE_BEDROCK = "1"`,
          `$env:AWS_REGION = "us-east-1"`,
          `$env:AWS_PROFILE = "${preset.placeholderKey}"`,
          `$env:ANTHROPIC_MODEL = "${primary}"`,
          `$env:ANTHROPIC_DEFAULT_OPUS_MODEL = "${opus}"`,
          `$env:ANTHROPIC_SMALL_FAST_MODEL = "${fast}"`,
          `claude`,
        ].join("\n");
      } else {
        codePre.textContent = [
          `# ~/.zshrc or ~/.bashrc — AWS Bedrock Enterprise Mode for Claude Code`,
          `export CLAUDE_CODE_USE_BEDROCK="1"`,
          `export AWS_REGION="us-east-1"`,
          `export AWS_PROFILE="${preset.placeholderKey}"`,
          `export ANTHROPIC_MODEL="${primary}"`,
          `export ANTHROPIC_DEFAULT_OPUS_MODEL="${opus}"`,
          `export ANTHROPIC_SMALL_FAST_MODEL="${fast}"`,
        ].join("\n");
      }
      return;
    }

    if ((gwKey === "anthropic" || gwKey === "cloudflare") && activeFormat !== "ccr") {
      const includeBase = gwKey === "cloudflare";
      if (activeFormat === "settings") {
        codePre.textContent = JSON.stringify(
          {
            env: {
              ...(includeBase ? { ANTHROPIC_BASE_URL: baseUrl } : {}),
              ANTHROPIC_API_KEY: preset.placeholderKey,
              ANTHROPIC_MODEL: primary,
              ANTHROPIC_DEFAULT_OPUS_MODEL: opus,
              ANTHROPIC_SMALL_FAST_MODEL: fast,
            },
          },
          null,
          2
        );
      } else if (activeFormat === "ps1") {
        codePre.textContent = [
          `# Windows PowerShell — ${includeBase ? "Cloudflare AI Gateway BYOK" : "Direct Anthropic API"} for Claude Code`,
          ...(includeBase ? [`$env:ANTHROPIC_BASE_URL = "${baseUrl}"`] : []),
          `$env:ANTHROPIC_API_KEY = "${preset.placeholderKey}"`,
          `$env:ANTHROPIC_MODEL = "${primary}"`,
          `$env:ANTHROPIC_DEFAULT_OPUS_MODEL = "${opus}"`,
          `$env:ANTHROPIC_SMALL_FAST_MODEL = "${fast}"`,
          `claude`,
        ].join("\n");
      } else {
        codePre.textContent = [
          `# ~/.zshrc or ~/.bashrc — ${includeBase ? "Cloudflare AI Gateway BYOK" : "Direct Anthropic API"} for Claude Code`,
          ...(includeBase ? [`export ANTHROPIC_BASE_URL="${baseUrl}"`] : []),
          `export ANTHROPIC_API_KEY="${preset.placeholderKey}"`,
          `export ANTHROPIC_MODEL="${primary}"`,
          `export ANTHROPIC_DEFAULT_OPUS_MODEL="${opus}"`,
          `export ANTHROPIC_SMALL_FAST_MODEL="${fast}"`,
        ].join("\n");
      }
      return;
    }

    if (activeFormat === "settings") {
      const obj = {
        env: {
          ANTHROPIC_BASE_URL: baseUrl,
          ANTHROPIC_AUTH_TOKEN: preset.placeholderKey,
          ANTHROPIC_API_KEY: "",
          ANTHROPIC_MODEL: primary,
          ANTHROPIC_DEFAULT_SONNET_MODEL: primary,
          ANTHROPIC_DEFAULT_OPUS_MODEL: opus,
          ANTHROPIC_SMALL_FAST_MODEL: fast,
          ANTHROPIC_DEFAULT_HAIKU_MODEL: fast,
          CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1",
        },
      };
      codePre.textContent = JSON.stringify(obj, null, 2);
    } else if (activeFormat === "ps1") {
      codePre.textContent = [
        `# Windows PowerShell — Persist Claude Code Custom Gateway (${preset.shortName})`,
        `[Environment]::SetEnvironmentVariable("ANTHROPIC_BASE_URL", "${baseUrl}", "User")`,
        `[Environment]::SetEnvironmentVariable("ANTHROPIC_AUTH_TOKEN", "${preset.placeholderKey}", "User")`,
        `# CRITICAL: Must be empty string so Claude Code does not collide with native login`,
        `[Environment]::SetEnvironmentVariable("ANTHROPIC_API_KEY", "", "User")`,
        `[Environment]::SetEnvironmentVariable("ANTHROPIC_MODEL", "${primary}", "User")`,
        `[Environment]::SetEnvironmentVariable("ANTHROPIC_DEFAULT_OPUS_MODEL", "${opus}", "User")`,
        `[Environment]::SetEnvironmentVariable("ANTHROPIC_SMALL_FAST_MODEL", "${fast}", "User")`,
      ].join("\n");
    } else if (activeFormat === "ccr") {
      const ccr = {
        LOG: false,
        Providers: [
          {
            name: gwKey,
            api_base_url: baseUrl.includes("openrouter")
              ? "https://openrouter.ai/api/v1/chat/completions"
              : `${baseUrl.replace(/\/+$/, "")}/v1/chat/completions`,
            api_key: preset.placeholderKey,
            models: Array.from(new Set([primary, fast, opus])),
          },
        ],
        Router: {
          default: `${gwKey},${primary}`,
          background: `${gwKey},${fast}`,
          think: `${gwKey},${opus}`,
          longContext: `${gwKey},${primary}`,
        },
      };
      codePre.textContent = JSON.stringify(ccr, null, 2);
    } else {
      codePre.textContent = [
        `# ~/.zshrc or ~/.bashrc — ${preset.label}`,
        `export ANTHROPIC_BASE_URL="${baseUrl}"`,
        `export ANTHROPIC_AUTH_TOKEN="${preset.placeholderKey}"`,
        `export ANTHROPIC_API_KEY="" # CRITICAL: Leave explicitly empty to prevent auth clash`,
        `export ANTHROPIC_MODEL="${primary}"`,
        `export ANTHROPIC_DEFAULT_OPUS_MODEL="${opus}"`,
        `export ANTHROPIC_SMALL_FAST_MODEL="${fast}"`,
        `export CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC="1"`,
      ].join("\n");
    }
  };

  // Restore query params if present
  try {
    const sp = new URLSearchParams(window.location.search);
    const qGw = sp.get("gw");
    if (qGw && CC_GATEWAY_PRESETS[qGw] && gwSelect) {
      gwSelect.value = qGw;
      const p = CC_GATEWAY_PRESETS[qGw];
      if (baseInput) baseInput.value = sp.get("base") || p.baseUrl;
      if (primaryInput) primaryInput.value = sp.get("primary") || p.primaryModel;
      if (fastInput) fastInput.value = sp.get("fast") || p.fastModel;
      if (opusInput) opusInput.value = sp.get("opus") || p.opusModel;
    } else if (zh && gwSelect && !window.location.search) {
      // Default Chinese visitors to domestic Bailian Coding Plan or keep synced
      const curP = CC_GATEWAY_PRESETS[gwSelect.value] || CC_GATEWAY_PRESETS.openrouter;
      if (opusInput && !opusInput.value) opusInput.value = curP.opusModel;
    }
    if (sp.get("fmt")) {
      activeFormat = sp.get("fmt");
      formatBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.ccFormat === activeFormat));
    }
  } catch {}

  if (gwSelect) {
    gwSelect.addEventListener("change", () => {
      const preset = CC_GATEWAY_PRESETS[gwSelect.value] || CC_GATEWAY_PRESETS.openrouter;
      if (baseInput) baseInput.value = preset.baseUrl;
      if (primaryInput) primaryInput.value = preset.primaryModel;
      if (fastInput) fastInput.value = preset.fastModel;
      if (opusInput) opusInput.value = preset.opusModel || preset.primaryModel;
      renderConfig();
      trackToolAction("claude_code_router", "select_gateway", { gateway: gwSelect.value });
    });
  }
  [baseInput, primaryInput, fastInput, opusInput].forEach((el) => el?.addEventListener("input", renderConfig));

  // Quick-fill model slot chips
  root.querySelectorAll("[data-slot-target]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const targetSlot = chip.dataset.slotTarget;
      const modelVal = chip.dataset.slotModel || "";
      if (targetSlot === "opus" && opusInput) opusInput.value = modelVal;
      if (targetSlot === "primary" && primaryInput) primaryInput.value = modelVal;
      if (targetSlot === "fast" && fastInput) fastInput.value = modelVal;
      renderConfig();
      trackToolAction("claude_code_router", "select_slot_model", { slot: targetSlot });
    });
  });

  formatBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      formatBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeFormat = btn.dataset.ccFormat || "zsh";
      renderConfig();
      trackToolAction("claude_code_router", "switch_format", { format: activeFormat });
    });
  });

  if (copyBtn && codePre) {
    copyBtn.addEventListener("click", () => {
      copyTextWithFeedback(copyBtn, codePre.textContent);
      trackToolAction("claude_code_router", "copy_config", { format: activeFormat });
    });
  }

  downloadBtn?.addEventListener("click", () => {
    trackToolAction("claude_code_router", "download_config", { format: activeFormat });
    const content = codePre?.textContent || "";
    const fname =
      activeFormat === "settings"
        ? "settings.local.json"
        : activeFormat === "ccr"
          ? "claude-code-router.config.json"
          : activeFormat === "ps1"
            ? "claude-code-env.ps1"
            : "claude-code-env.sh";
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  });

  saveProfileBtn?.addEventListener("click", () => {
    trackToolAction("claude_code_router", "save_profile");
    const gw = gwSelect?.value || "openrouter";
    const p = CC_GATEWAY_PRESETS[gw] || CC_GATEWAY_PRESETS.openrouter;
    const fast = (fastInput?.value || p.fastModel).split("/").pop();
    const title = `${p.shortName} (${fast})`;
    const list = readSavedCcrProfiles().filter((x) => x.title !== title);
    list.unshift({
      title,
      gw,
      baseUrl: baseInput?.value || p.baseUrl,
      primary: primaryInput?.value || p.primaryModel,
      fast: fastInput?.value || p.fastModel,
      opus: opusInput?.value || p.opusModel,
    });
    writeSavedCcrProfiles(list);
    renderSavedProfiles();
    const orig = saveProfileBtn.textContent;
    saveProfileBtn.textContent = zh ? "★ 已存入收藏夹" : "★ Saved!";
    setTimeout(() => {
      saveProfileBtn.textContent = orig;
    }, 1400);
  });

  shareBtn?.addEventListener("click", () => {
    trackToolAction("claude_code_router", "share_url");
    const u = new URL(window.location.href);
    u.searchParams.set("gw", gwSelect?.value || "openrouter");
    if (baseInput?.value) u.searchParams.set("base", baseInput.value);
    if (primaryInput?.value) u.searchParams.set("primary", primaryInput.value);
    if (fastInput?.value) u.searchParams.set("fast", fastInput.value);
    if (opusInput?.value) u.searchParams.set("opus", opusInput.value);
    u.searchParams.set("fmt", activeFormat);
    window.history.replaceState(null, "", u.toString());
    copyTextWithFeedback(shareBtn, u.toString());
  });

  pingBtn?.addEventListener("click", async () => {
    trackToolAction("claude_code_router", "ping_gateways");
    pingBtn.disabled = true;
    pingBtn.textContent = zh ? "⚡ 正在实测各家延迟..." : "⚡ Probing Endpoints...";
    const probes = {
      openrouter: "https://openrouter.ai/api/v1/models",
      anthropic: "https://api.anthropic.com/",
      cloudflare: "https://gateway.ai.cloudflare.com/",
      deepseek: "https://api.deepseek.com/",
      zai: "https://api.z.ai/",
      bigmodel_cn: "https://open.bigmodel.cn/",
      bailian_cn: "https://dashscope.aliyuncs.com/",
      dashscope: "https://dashscope-intl.aliyuncs.com/",
      kimi_cn: "https://api.moonshot.cn/",
      vllm_gpu: "https://www.vultr.com/favicon.ico",
    };
    const res = {};
    await Promise.all(
      Object.entries(probes).map(async ([k, url]) => {
        const t0 = performance.now();
        const ctrl = new AbortController();
        const tm = setTimeout(() => ctrl.abort(), 3500);
        try {
          await fetch(`${url}?_t=${Date.now()}`, { mode: "no-cors", cache: "no-store", signal: ctrl.signal });
          res[k] = Math.max(16, Math.round(performance.now() - t0));
        } catch {
          res[k] = null;
        } finally {
          clearTimeout(tm);
        }
      })
    );
    const fastest = Object.entries(res).filter(([, v]) => Number.isFinite(v)).sort((a, b) => a[1] - b[1])[0]?.[0] || "";
    root.querySelectorAll("[data-select-cc-gw]").forEach((btn) => {
      const k = btn.dataset.selectCcGw;
      const tr = btn.closest("tr");
      const titleBox = tr?.querySelector(".pa-entity-title");
      if (!titleBox || !Number.isFinite(res[k])) return;
      let pill = titleBox.querySelector("[data-ccr-ping]");
      if (!pill) {
        pill = document.createElement("span");
        pill.dataset.ccrPing = "1";
        pill.className = "v3-ping-pill";
        titleBox.appendChild(pill);
      }
      pill.textContent = k === fastest ? `🥇 ${res[k]}ms` : `⚡ ${res[k]}ms`;
    });
    pingBtn.disabled = false;
    pingBtn.textContent = zh ? "⚡ 重新实测延迟" : "⚡ Re-Ping Gateways";
  });

  // Quick load buttons from gateway table below
  root.querySelectorAll("[data-select-cc-gw]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.selectCcGw;
      if (gwSelect && CC_GATEWAY_PRESETS[key]) {
        gwSelect.value = key;
        gwSelect.dispatchEvent(new Event("change"));
        root.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  renderSavedProfiles();
  renderConfig();

  // Live Anthropic /v1/messages SSE Waterfall & Terminal Typewriter
  const probeForm = root.querySelector("[data-anth-probe-form]");
  const probeKeyInput = root.querySelector("[data-anth-key]");
  const probeAuthSelect = root.querySelector("[data-anth-auth]");
  const probeDemoBtn = root.querySelector("[data-anth-demo]");
  const probeOut = root.querySelector("[data-anth-out]");
  let streamTypeTimer = null;

  const runAnthropicProbe = async (isDemo = false) => {
    if (!probeOut) return;
    if (streamTypeTimer) clearInterval(streamTypeTimer);
    const baseUrl = isDemo ? window.location.origin : (baseInput?.value || "").trim();
    const model = isDemo ? "claude-sonnet-5-5" : (primaryInput?.value || "claude-sonnet-5-5").trim();
    const apiKey = isDemo ? "demo-anthropic-sandbox" : (probeKeyInput?.value || "").trim();
    const authMode = isDemo ? "auto" : probeAuthSelect?.value || "auto";

    probeOut.hidden = false;
    probeOut.className = "v3-sse-console";
    probeOut.innerHTML = `
      <div style="font-family:var(--mono);font-size:12px;color:#93c5fd">
        → POST ${escHtml(baseUrl.replace(/\/+$/, ""))}/v1/messages (stream: true · model: ${escHtml(model)})...
      </div>
      <div class="v3-sse-stages">
        <span class="v3-sse-pill">message_start</span>
        <span class="v3-sse-pill">content_block_start</span>
        <span class="v3-sse-pill">content_block_delta</span>
        <span class="v3-sse-pill">message_stop</span>
      </div>`;

    try {
      const res = await fetch("/api/test-anthropic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ baseUrl, model, apiKey, authMode }),
      });
      const data = await res.json();
      if (data.ok) {
        const ttft = data.ttftMs || 120;
        const tot = Math.max(ttft + 20, data.totalMs || ttft + 180);
        const ttftPct = Math.max(12, Math.min(82, Math.round((ttft / tot) * 100)));
        const decPct = 100 - ttftPct;
        const stages = ["message_start", "content_block_start", "content_block_delta", "message_delta", "message_stop"];
        const seen = new Set(data.eventsSeen || stages);

        probeOut.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">
            <strong style="color:#6ee7b7;font-size:13px">${zh ? "✓ 200 OK · Anthropic /v1/messages 原生流式握手通过" : "✓ 200 OK · Anthropic /v1/messages SSE Stream Verified"}</strong>
            <span class="pa-pill pa-pill-emerald">TTFT ${ttft} ms${data.tps ? ` · ${data.tps} tok/s` : ""} · ${data.chunkCount} chunks</span>
          </div>
          <div class="v3-sse-stages" data-sse-pills>
            ${stages
              .map(
                (st) =>
                  `<span class="v3-sse-pill" data-stage-pill="${st}">${st === "content_block_delta" ? `content_block_delta ×${data.chunkCount}` : st}</span>`
              )
              .join(" → ")}
          </div>
          <div style="margin:8px 0">
            <div class="v3-stack-bar" style="height:12px;background:#1f292c">
              <div class="v3-stack-seg" style="width:${ttftPct}%;background:#3b82f6" title="TTFT ${ttft} ms"></div>
              <div class="v3-stack-seg" style="width:${decPct}%;background:${data.bufferedWarning ? "#f59e0b" : "#10b981"}" title="Stream Decode ${tot - ttft} ms"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-family:var(--mono);font-size:11px;color:#9fb0b3;margin-top:4px">
              <span>🔵 TTFT: ${ttft} ms (${escHtml(data.authHeaderUsed)})</span>
              <span>${data.bufferedWarning ? "🟠 Single-Chunk Buffered Proxy Warning" : `🟢 Unbuffered Stream: ${tot - ttft} ms`}</span>
            </div>
          </div>
          <div style="margin-top:8px;padding:9px 11px;border-radius:8px;background:#0c1012;border:1px solid #263235;font-family:var(--mono);font-size:12px;color:#e2f1ec">
            <span data-sse-typewriter></span><i class="v3-stream-cursor"></i>
          </div>`;

        // Sequentially light up SSE lifecycle stage pills
        const pillEls = Array.from(probeOut.querySelectorAll("[data-stage-pill]"));
        pillEls.forEach((el, idx) => {
          setTimeout(() => {
            const st = el.dataset.stagePill;
            if (data.bufferedWarning && st === "content_block_delta") el.classList.add("is-warn");
            else if (seen.has(st) || data.chunkCount > 0) el.classList.add("is-lit");
          }, idx * 85);
        });

        const replyTxt = data.outputText || `[200 OK] Verified ${data.resolvedUrl} (${data.model})`;
        const target = probeOut.querySelector("[data-sse-typewriter]");
        let pos = 0;
        streamTypeTimer = setInterval(() => {
          pos += 3;
          if (target) target.textContent = replyTxt.slice(0, pos);
          if (pos >= replyTxt.length) {
            clearInterval(streamTypeTimer);
            streamTypeTimer = null;
          }
        }, 22);
      } else {
        probeOut.innerHTML = `<div style="color:#fca5a5;font-weight:700">✕ /v1/messages Probe Rejected</div><div style="margin-top:6px;font-size:12.5px;color:#cbd5e1">${escHtml(data.diagnosis || data.error || "Incompatible endpoint.")}</div>`;
      }
    } catch (err) {
      probeOut.innerHTML = `<div style="color:#fca5a5;font-weight:700">✕ Probe Request Failed</div><div style="margin-top:4px;font-size:12px">${escHtml(err.message)}</div>`;
    }
  };

  if (probeForm) {
    probeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      trackToolAction("claude_code_router", "probe_sse", { is_demo: false });
      runAnthropicProbe(false);
    });
  }
  if (probeDemoBtn) {
    probeDemoBtn.addEventListener("click", () => {
      trackToolAction("claude_code_router", "probe_sse", { is_demo: true });
      runAnthropicProbe(true);
    });
  }
}

/* ==========================================================================
   4. /calculators/claude-code-pricing — 5h Window, Subagent & Cache Calculator
   ========================================================================== */
function initClaudeCodePricingCalc() {
  const root = document.querySelector("[data-cc-pricing-widget]");
  if (!root) return;

  const promptsEl = root.querySelector("[data-ccp-prompts]");
  const ctxEl = root.querySelector("[data-ccp-ctx]");
  const subEl = root.querySelector("[data-ccp-subagents]");
  const mixEl = root.querySelector("[data-ccp-mix]");
  const tbody = root.querySelector("[data-ccp-tbody]");

  const kpiWinner = root.querySelector("[data-ccp-winner]");
  const kpiWinnerSub = root.querySelector("[data-ccp-winner-sub]");
  const kpiApi = root.querySelector("[data-ccp-api-bill]");
  const kpiWindow = root.querySelector("[data-ccp-window-status]");
  const kpiHybrid = root.querySelector("[data-ccp-hybrid-bill]");
  const batteryBarsEl = root.querySelector("[data-ccp-battery-bars]");
  const batteryTitleEl = root.querySelector("[data-ccp-battery-title]");
  const hookNoteEl = root.querySelector("[data-v3-rig-label]");
  const pingBtn = root.querySelector("[data-v3-ping-btn]");
  const shareBtn = root.querySelector("[data-v3-share-btn]");

  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("prompts") && promptsEl) promptsEl.value = sp.get("prompts");
    if (sp.get("ctx") && ctxEl) ctxEl.value = sp.get("ctx");
    if (sp.get("sub") && subEl) subEl.value = sp.get("sub");
    if (sp.get("mix") && mixEl) mixEl.value = sp.get("mix");
  } catch {}

  const MIX_PROFILES = {
    "sonnet_cache90": { label: "Sonnet 5.5 ($3/$15) · 90% Cache Hit", inUsd: 3.0, outUsd: 15.0, cacheHit: 0.9 },
    "blended_80_20": { label: "80% Sonnet 5.5 + 20% Opus 5.5 · 88% Cache", inUsd: 5.4, outUsd: 27.0, cacheHit: 0.88 },
    "opus_heavy": { label: "100% Claude Opus 5.5 ($15/$75) · 85% Cache", inUsd: 15.0, outUsd: 75.0, cacheHit: 0.85 },
    "uncached_low": { label: "Sonnet 5.5 · Low 45% Cache (Short Sessions)", inUsd: 3.0, outUsd: 15.0, cacheHit: 0.45 },
  };

  const recalc = () => {
    const promptsPerDay = Math.max(5, Number(promptsEl?.value || 80));
    const ctxK = Math.max(5, Number(ctxEl?.value || 55));
    const subMult = Math.max(1, Number(subEl?.value || 1.5));
    const mix = MIX_PROFILES[mixEl?.value || "blended_80_20"] || MIX_PROFILES.blended_80_20;
    const workDays = 22;

    const effectiveTurnsPerDay = promptsPerDay * subMult;
    const monthlyInputM = (effectiveTurnsPerDay * ctxK * workDays) / 1000;
    const monthlyOutputM = (effectiveTurnsPerDay * 1.35 * workDays) / 1000;

    // Anthropic prompt caching math: cached read = 0.10x, cache write (~10% of misses) = 1.25x, uncached = 1.0x
    const cachedFactor = mix.cacheHit * 0.10 + (1 - mix.cacheHit) * 1.08;
    const directApiMonthly = monthlyInputM * mix.inUsd * cachedFactor + monthlyOutputM * mix.outUsd;
    const uncachedApiMonthly = monthlyInputM * mix.inUsd + monthlyOutputM * mix.outUsd;

    // Hybrid Router: keep primary architect turns on Anthropic API, offload subagent search/lint turns (60%) to Qwen 4 / GLM 6 ($0.35/$1.20)
    const primaryShare = 1 / subMult;
    const subShare = 1 - primaryShare;
    const hybridMonthly =
      directApiMonthly * Math.max(0.4, primaryShare) +
      (monthlyInputM * Math.max(0.25, subShare) * 0.22 + monthlyOutputM * Math.max(0.25, subShare) * 1.1);

    // 5-hour rolling window quota estimation (Pro ~45 standard 55K turns / 5h; Max 5x ~225; Max 20x ~900)
    const peak5hTurns = Math.round(effectiveTurnsPerDay * 0.62 * (ctxK / 55) * (mix.inUsd > 6 ? 2.2 : 1));
    const proFits = peak5hTurns <= 45;
    const max5Fits = peak5hTurns <= 225;

    let bestLabel = "Claude Max 5x ($100)";
    let bestCost = 100;
    if (directApiMonthly < 20) {
      bestLabel = `Direct Anthropic API (${fmtUsd(directApiMonthly)})`;
      bestCost = directApiMonthly;
    } else if (proFits && directApiMonthly >= 20) {
      bestLabel = "Claude Pro ($20/mo)";
      bestCost = 20;
    } else if (directApiMonthly < 100) {
      bestLabel = `Direct Cached API (${fmtUsd(directApiMonthly)})`;
      bestCost = directApiMonthly;
    } else if (max5Fits) {
      bestLabel = "Claude Max 5x ($100/mo)";
      bestCost = 100;
    } else if (directApiMonthly < 200) {
      bestLabel = `Direct Cached API (${fmtUsd(directApiMonthly)})`;
      bestCost = directApiMonthly;
    } else {
      bestLabel = "Claude Max 20x ($200/mo)";
      bestCost = 200;
    }

    const zh = isZh();
    const perMo = zh ? "/月" : "/mo";
    if (kpiWinner) kpiWinner.textContent = fmtUsd(bestCost) + perMo;
    if (kpiWinnerSub) kpiWinnerSub.textContent = bestLabel;
    if (kpiApi) kpiApi.textContent = fmtUsd(directApiMonthly) + perMo;
    if (kpiHybrid) kpiHybrid.textContent = fmtUsd(hybridMonthly) + perMo;
    if (kpiWindow) {
      kpiWindow.textContent = zh
        ? (proFits ? "Pro ($20) 够用" : max5Fits ? "需升 Max 5x" : "需升 Max 20x")
        : (proFits ? "Fits Pro ($20)" : max5Fits ? "Needs Max 5x" : "Needs Max 20x");
    }
    if (hookNoteEl) {
      const cacheSaved = Math.max(0, uncachedApiMonthly - directApiMonthly);
      hookNoteEl.textContent = zh
        ? `当前 5h 峰值约 ${peak5hTurns} 单元 · 提示词缓存每月省 ${fmtUsd(cacheSaved)}，混合路由可再降至 ${fmtUsd(hybridMonthly)}/月`
        : `Peak 5h burst: ~${peak5hTurns} quota units · Prompt cache saves ${fmtUsd(cacheSaved)}/mo; Hybrid Router drops spend to ${fmtUsd(hybridMonthly)}/mo`;
    }
    if (batteryTitleEl) {
      batteryTitleEl.textContent = zh
        ? `🔋 5 小时滚动窗口峰值负载（当前约 ${peak5hTurns} 单元）vs 各订阅档位锁死红线`
        : `🔋 Peak 5-Hour Rolling Window Burst (~${peak5hTurns} units) vs Subscription Lockout Caps`;
    }
    if (batteryBarsEl) {
      const tiers = [
        { name: zh ? "Pro ($20)" : "Claude Pro ($20)", cap: 45 },
        { name: zh ? "Max 5x ($100)" : "Max 5x ($100)", cap: 225 },
        { name: zh ? "Max 20x ($200)" : "Max 20x ($200)", cap: 900 },
      ];
      batteryBarsEl.innerHTML = tiers
        .map((t) => {
          const pct = Math.max(6, Math.min(100, Math.round((peak5hTurns / t.cap) * 100)));
          const over = peak5hTurns > t.cap;
          const tight = !over && pct >= 82;
          const color = over ? "#dc2626" : tight ? "#d97706" : "#16a34a";
          const status = over ? (zh ? "触顶锁死!" : "LOCKOUT") : `${pct}%`;
          return `<div class="v3-meter-line">
            <span class="v3-meter-name">${t.name}</span>
            <div class="v3-meter-track"><div class="v3-meter-fill" style="width:${pct}%;background:${color}">${status}</div></div>
            <span class="v3-meter-cap">${peak5hTurns}/${t.cap}u</span>
          </div>`;
        })
        .join("");
    }

    if (!tbody) return;
    const rows = zh
      ? [
          {
            brand: "Claude Code",
            name: "Claude Pro 订阅套餐",
            price: 20,
            window: proFits ? `够用（约 ${peak5hTurns}/45 单元）` : `易触顶限流（约 ${peak5hTurns}/45 单元）`,
            windowOk: proFits,
            subNote: "5 小时滚动限额 · 主力 Sonnet 5.5，Opus 额度受限",
            verdict: proFits ? "轻度首选（<45 轮/5h）" : "存在 5 小时锁死风险",
          },
          {
            brand: "Claude Code",
            name: "Claude Max 5x 订阅套餐",
            price: 100,
            window: max5Fits ? `充裕（约 ${peak5hTurns}/225 单元）` : `偏紧（约 ${peak5hTurns}/225 单元）`,
            windowOk: max5Fits,
            subNote: "5 倍 Pro 额度 · 全职单兵使用 Claude Code 甜点档",
            verdict: !proFits && max5Fits && directApiMonthly > 100 ? "最划算包月档" : "5 倍滚动配额",
          },
          {
            brand: "Claude Code",
            name: "Claude Max 20x 旗舰套餐",
            price: 200,
            window: `完全够用（约 ${peak5hTurns}/900 单元）`,
            windowOk: true,
            subNote: "20 倍 Pro 额度 · 重度 Opus 5.5 与多并行子代理重构",
            verdict: !max5Fits && directApiMonthly > 200 ? `比直连 API 月省 ${fmtUsd(directApiMonthly - 200)}` : "封顶不超支",
          },
          {
            brand: "Anthropic",
            name: "Anthropic 官方直连 API（含提示词缓存）",
            price: directApiMonthly,
            window: "无 5 小时冷却锁（按 RPM）",
            windowOk: true,
            subNote: `月输入 ${monthlyInputM.toFixed(1)}M / 输出 ${monthlyOutputM.toFixed(1)}M · 无缓存原价需 ${fmtUsd(uncachedApiMonthly)}`,
            verdict: directApiMonthly < 100 && !proFits ? "比买 Max 5x 更便宜" : "按实际 Token 结算",
          },
          {
            brand: "OpenRouter",
            name: "混合路由（Claude 主干 + Qwen 4 / GLM 6 子代理）",
            price: hybridMonthly,
            window: "无冷却限制 · BYOK 容灾",
            windowOk: true,
            subNote: "主编辑走 Claude，检索/单测子代理分流至 $0.30/1M 开源权重",
            verdict: "节省约 " + Math.max(18, Math.round((1 - hybridMonthly / Math.max(1, directApiMonthly)) * 100)) + "% API 账单",
          },
        ]
      : [
          {
            brand: "Claude Code",
            name: "Claude Pro Subscription",
            price: 20,
            window: proFits ? `Fits (~${peak5hTurns}/45 units)` : `Caps Out (~${peak5hTurns}/45 units)`,
            windowOk: proFits,
            subNote: "5-hour rolling cap · Sonnet 5.5 primary, limited Opus",
            verdict: proFits ? "Best Under 45 Turns/5h" : "5h Lockout Risk",
          },
          {
            brand: "Claude Code",
            name: "Claude Max 5x Plan",
            price: 100,
            window: max5Fits ? `Fits (~${peak5hTurns}/225 units)` : `Tight (~${peak5hTurns}/225 units)`,
            windowOk: max5Fits,
            subNote: "5× Pro quota · Daily full-time Claude Code CLI sweet spot",
            verdict: !proFits && max5Fits && directApiMonthly > 100 ? "Recommended Flat-Rate" : "5× Rolling Quota",
          },
          {
            brand: "Claude Code",
            name: "Claude Max 20x Plan",
            price: 200,
            window: `Fits (~${peak5hTurns}/900 units)`,
            windowOk: true,
            subNote: "20× Pro quota · Heavy Opus 5.5 + parallel subagent swarms",
            verdict: !max5Fits && directApiMonthly > 200 ? "Saves " + fmtUsd(directApiMonthly - 200) + "/mo vs API" : "Zero Overage Cap",
          },
          {
            brand: "Anthropic",
            name: "Direct Anthropic API (Cached)",
            price: directApiMonthly,
            window: "No 5h Lockout (Tier RPM)",
            windowOk: true,
            subNote: `${monthlyInputM.toFixed(1)}M in / ${monthlyOutputM.toFixed(1)}M out · Uncached would be ${fmtUsd(uncachedApiMonthly)}`,
            verdict: directApiMonthly < 100 && !proFits ? "Cheaper Than Max 5x" : "Exact Pay-Per-Token",
          },
          {
            brand: "OpenRouter",
            name: "Hybrid Router (Claude + Qwen 4 / GLM 6)",
            price: hybridMonthly,
            window: "Unlimited BYOK Failover",
            windowOk: true,
            subNote: "Route main edits to Claude & background subagents to $0.30/1M open weights",
            verdict: "Cuts API Spend ~" + Math.max(18, Math.round((1 - hybridMonthly / Math.max(1, directApiMonthly)) * 100)) + "%",
          },
        ];

    const maxRowSpend = Math.max(directApiMonthly, 200);
    const pingSlotFor = (brand) => (brand === "OpenRouter" ? "openrouter" : "anthropic");
    tbody.innerHTML = rows
      .map((r) => {
        const isBest = Math.abs(r.price - bestCost) < 0.5;
        const barPct = Math.max(8, Math.min(100, Math.round((r.price / maxRowSpend) * 100)));
        return `
        <tr${isBest ? ' style="background:#f3faf6"' : ""}>
          <td>
            <div class="pa-entity">
              ${brandCircleHtml(r.brand, isBest ? "is-top" : "")}
              <div class="pa-entity-meta">
                <div class="pa-entity-title">
                  <span>${escHtml(r.name)}</span>
                  ${isBest ? `<span class="pa-pill pa-pill-emerald">${zh ? "最低合规成本" : "Lowest Valid Fit"}</span>` : ""}
                  <span class="v3-ping-pill" data-v3-ping-slot="${pingSlotFor(r.brand)}" hidden></span>
                </div>
                <span class="pa-entity-sub">${escHtml(r.subNote)}</span>
              </div>
            </div>
          </td>
          <td><span class="pa-pill ${r.windowOk ? "pa-pill-emerald" : "pa-pill-amber"}">${escHtml(r.window)}</span></td>
          <td><span class="pa-pill pa-pill-slate">${escHtml(r.verdict)}</span></td>
          <td class="is-num">
            <div class="v3-bill-wrap">
              <span class="pa-price-num ${isBest ? "is-best" : ""}">${fmtUsd(r.price)}</span>
              <div class="v3-bill-mini-track"><div class="v3-bill-mini-fill${!r.windowOk || r.price > 200 ? " is-expensive" : ""}" style="width:${barPct}%"></div></div>
            </div>
          </td>
        </tr>`;
      })
      .join("");
    root._v3ReapplyPing?.();
  };

  root.querySelectorAll("[data-ccp-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-ccp-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (promptsEl) promptsEl.value = btn.dataset.prompts || "80";
      if (ctxEl) ctxEl.value = btn.dataset.ctx || "55";
      if (subEl) subEl.value = btn.dataset.sub || "1.5";
      if (mixEl) mixEl.value = btn.dataset.mix || "blended_80_20";
      recalc();
      trackToolAction("claude_code_pricing", "preset_click", { preset: btn.dataset.ccpPreset || "" });
    });
  });

  [promptsEl, ctxEl, subEl, mixEl].forEach((el) => {
    el?.addEventListener("input", recalc);
    el?.addEventListener("change", () => {
      recalc();
      trackToolAction("claude_code_pricing", "param_change");
    });
  });

  pingBtn?.addEventListener("click", async () => {
    trackToolAction("claude_code_pricing", "ping_gateways");
    const zh = isZh();
    pingBtn.disabled = true;
    pingBtn.textContent = zh ? "⚡ 正在实测延迟..." : "⚡ Probing RTT...";
    const probes = {
      anthropic: "https://api.anthropic.com/",
      openrouter: "https://openrouter.ai/api/v1/models",
    };
    const res = {};
    await Promise.all(
      Object.entries(probes).map(async ([k, url]) => {
        const t0 = performance.now();
        const ctrl = new AbortController();
        const tm = setTimeout(() => ctrl.abort(), 3500);
        try {
          await fetch(`${url}?_t=${Date.now()}`, { mode: "no-cors", cache: "no-store", signal: ctrl.signal });
          res[k] = Math.max(18, Math.round(performance.now() - t0));
        } catch {
          res[k] = null;
        } finally {
          clearTimeout(tm);
        }
      })
    );
    const fastest = Object.entries(res).filter(([, v]) => Number.isFinite(v)).sort((a, b) => a[1] - b[1])[0]?.[0] || "";
    const apply = () => {
      root.querySelectorAll("[data-v3-ping-slot]").forEach((el) => {
        const k = el.dataset.v3PingSlot;
        if (Number.isFinite(res[k])) {
          el.hidden = false;
          el.textContent = k === fastest ? `🥇 ${res[k]}ms` : `⚡ ${res[k]}ms`;
        }
      });
    };
    apply();
    root._v3ReapplyPing = apply;
    pingBtn.disabled = false;
    pingBtn.textContent = zh ? "⚡ 重新实测延迟" : "⚡ Re-Ping RTT";
  });

  shareBtn?.addEventListener("click", async () => {
    trackToolAction("claude_code_pricing", "share_url");
    const zh = isZh();
    const u = new URL(window.location.href);
    if (promptsEl) u.searchParams.set("prompts", promptsEl.value);
    if (ctxEl) u.searchParams.set("ctx", ctxEl.value);
    if (subEl) u.searchParams.set("sub", subEl.value);
    if (mixEl) u.searchParams.set("mix", mixEl.value);
    window.history.replaceState(null, "", u.toString());
    const orig = shareBtn.textContent;
    try {
      await navigator.clipboard.writeText(u.toString());
      shareBtn.textContent = zh ? "已复制 ✓" : "Copied ✓";
    } catch {
      shareBtn.textContent = zh ? "已更新链接 ✓" : "URL Updated ✓";
    }
    setTimeout(() => {
      shareBtn.textContent = orig;
    }, 1500);
  });

  recalc();
}

/* ==========================================================================
   5. /directory/llm-gateways — LiteLLM Alternatives & Gateway Filter
   ========================================================================== */
function initGatewayDirectory() {
  const root = document.querySelector("[data-gw-dir-widget]");
  if (!root) return;

  const filterBtns = root.querySelectorAll("[data-gw-filter]");
  const searchEl = root.querySelector("[data-gw-search]");
  const rows = Array.from(root.querySelectorAll("tbody[data-gw-dir-tbody] tr[data-gw-row]"));
  const countEl = root.querySelector("[data-gw-count]");

  let activeTag = "all";

  const apply = () => {
    const q = (searchEl?.value || "").trim().toLowerCase();
    let shown = 0;
    for (const tr of rows) {
      const tags = (tr.dataset.gwTags || "").split(",");
      const hay = (tr.textContent || "").toLowerCase();
      const okTag = activeTag === "all" || tags.includes(activeTag);
      const okQ = !q || hay.includes(q);
      tr.hidden = !(okTag && okQ);
      if (!tr.hidden) shown += 1;
    }
    if (countEl) countEl.textContent = isZh() ? `已匹配 ${shown} 款 AI 网关` : `${shown} Gateways Matched`;
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeTag = btn.dataset.gwFilter || "all";
      apply();
      trackToolAction("gateway_dir", "filter_tag", { tag: activeTag });
    });
  });
  if (searchEl) searchEl.addEventListener("input", apply);
}

initFreeApiDirectory();
initMcpInspector();
initClaudeCodeRouter();
initClaudeCodePricingCalc();
initGatewayDirectory();
