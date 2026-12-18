import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { brandCircleHtml } from "/brand-icons.js";
import { bindAffiliateLinks } from "/affiliate-config.js";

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
  filterChecks.forEach((c) => c.addEventListener("change", applyFilter));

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
      runProbe(false);
    });
  }
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      if (baseInput) baseInput.value = `${window.location.origin}/v1`;
      if (modelInput) modelInput.value = "gemini-4-neon";
      runProbe(true);
    });
  }
}

/* ==========================================================================
   2. /mcp-inspector — Browser Remote MCP Server Handshake & Schema Inspector
   ========================================================================== */
function initMcpInspector() {
  const root = document.querySelector("[data-mcp-inspector-widget]");
  if (!root) return;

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

  const updateConfigSnippet = (targetUrl) => {
    if (!configPre) return;
    let slug = "remote-mcp";
    try {
      const u = new URL(targetUrl);
      slug = u.hostname.replace(/^mcp\.|^api\.|^www\./, "").split(".")[0] || "remote-mcp";
    } catch {
      // fallback
    }
    const cfg = {
      mcpServers: {
        [slug]: {
          type: "streamable-http",
          url: targetUrl || "https://apilatencytest.com/api/mcp",
        },
      },
    };
    configPre.textContent = JSON.stringify(cfg, null, 2);
  };

  const runInspect = async (overrideUrl = "") => {
    const targetUrl = (overrideUrl || urlInput?.value || "").trim();
    if (!targetUrl) return;
    if (urlInput && overrideUrl) urlInput.value = targetUrl;
    updateConfigSnippet(targetUrl);

    if (outBox) {
      outBox.hidden = false;
      outBox.className = "pa-probe-result-card";
      outBox.innerHTML = `Sending JSON-RPC 2.0 <code>initialize</code> + <code>tools/list</code> handshake to <code>${escHtml(targetUrl)}</code>...`;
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

      if (kpiLatency) kpiLatency.textContent = data.handshakeMs ? `${data.handshakeMs} ms` : "—";
      if (kpiProto) kpiProto.textContent = data.protocolVersion || (data.authRequired ? "OAuth 2.1 Gate" : "—");
      if (kpiTools) {
        kpiTools.textContent = data.authRequired
          ? (isZh() ? "需 OAuth 鉴权" : "Auth Required")
          : typeof data.toolsCount === "number"
            ? (isZh() ? `${data.toolsCount} 个工具` : `${data.toolsCount} Tools`)
            : (isZh() ? "0 个工具" : "0 Tools");
      }
      if (kpiStatus) {
        kpiStatus.textContent = data.authRequired
          ? (isZh() ? `HTTP ${data.httpStatus} 受保护` : `HTTP ${data.httpStatus} Protected`)
          : data.ok
            ? (isZh() ? "200 OK · 已连通" : "200 OK · Verified")
            : `HTTP ${data.httpStatus || "Error"}`;
      }

      if (!outBox) return;
      if (data.authRequired) {
        outBox.className = "pa-probe-result-card is-warn";
        outBox.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">
            <strong>Online &amp; OAuth / Bearer Protected (${data.handshakeMs} ms)</strong>
            <span class="pa-pill pa-pill-amber">HTTP ${data.httpStatus} · Auth Gate Active</span>
          </div>
          <p style="margin:8px 0 0;font-size:13px;color:#4f5758">${escHtml(data.diagnosis || "")}</p>
          ${data.wwwAuthenticate ? `<div style="margin-top:8px;font-family:var(--mono);font-size:11.5px;color:#6f7778">WWW-Authenticate: ${escHtml(data.wwwAuthenticate.slice(0, 180))}</div>` : ""}
        `;
        return;
      }

      if (!data.ok) {
        outBox.className = "pa-probe-result-card is-err";
        outBox.innerHTML = `<strong>MCP Handshake Failed</strong> — ${escHtml(data.diagnosis || data.error || "Invalid JSON-RPC response.")}`;
        return;
      }

      const srvName = data.serverInfo?.name ? `${data.serverInfo.name} (${data.serverInfo.version || "1.0"})` : targetUrl;
      const toolsCards = (data.tools || [])
        .map((t) => {
          const paramsHtml = (t.params || []).length
            ? `<div class="pa-param-tags">${t.params
                .map((p) => `<span class="pa-param-tag ${p.required ? "is-req" : ""}">${escHtml(p.name)}: ${escHtml(p.type)}${p.required ? "*" : ""}</span>`)
                .join("")}</div>`
            : `<span style="font-size:11.5px;color:#8c9596">Zero input arguments</span>`;
          return `
            <div class="pa-mcp-tool-box">
              <div class="pa-mcp-tool-head">
                <code>${escHtml(t.name)}</code>
                <span class="pa-pill ${t.readOnly ? "pa-pill-emerald" : "pa-pill-slate"}">${t.readOnly ? "readOnly" : "tool"}</span>
              </div>
              <p class="pa-mcp-tool-desc">${escHtml(t.description || "No tool description declared.")}</p>
              ${paramsHtml}
            </div>
          `;
        })
        .join("");

      outBox.className = "pa-probe-result-card is-ok";
      outBox.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">
          <div>
            <strong>${escHtml(srvName)}</strong>
            <span style="margin-left:8px;font-size:12.5px;color:#5a6061">Handshake ${data.handshakeMs} ms${data.toolsListMs ? ` · tools/list ${data.toolsListMs} ms` : ""} · ${escHtml(data.transport || "streamable-http")}</span>
          </div>
          <span class="pa-pill pa-pill-emerald">Protocol ${escHtml(data.protocolVersion || "2025-03-26")}</span>
        </div>
        ${toolsCards ? `<div class="pa-mcp-tools-grid">${toolsCards}</div>` : `<p style="margin:8px 0 0;font-size:13px;color:#5a6061">${escHtml(data.diagnosis)}</p>`}
      `;
    } catch (err) {
      if (outBox) {
        outBox.className = "pa-probe-result-card is-err";
        outBox.textContent = `Inspector request failed: ${err.message}`;
      }
    }
  };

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
    updateConfigSnippet(urlInput.value.trim());
  }
  if (copyCfgBtn && configPre) {
    copyCfgBtn.addEventListener("click", () => copyTextWithFeedback(copyCfgBtn, configPre.textContent));
  }

  root.querySelectorAll("[data-inspect-mcp-url]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.inspectMcpUrl;
      root.scrollIntoView({ behavior: "smooth", block: "start" });
      runInspect(target);
    });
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
}

/* ==========================================================================
   3. /tools/claude-code-router — Config Generator + Live /v1/messages Probe
   ========================================================================== */
const CC_GATEWAY_PRESETS = {
  openrouter: {
    label: "OpenRouter (Native Anthropic Skin)",
    baseUrl: "https://openrouter.ai/api",
    envKeyName: "OPENROUTER_API_KEY",
    placeholderKey: "sk-or-v1-YOUR_OPENROUTER_KEY",
    primaryModel: "anthropic/claude-sonnet-5.5",
    fastModel: "anthropic/claude-haiku-5.5",
    opusModel: "anthropic/claude-opus-5.5",
    authMode: "bearer",
    note: "CRITICAL: OpenRouter's Anthropic root is https://openrouter.ai/api (omit /v1!) and ANTHROPIC_API_KEY must be set to \"\" so Claude Code does not fall back to first-party login.",
    noteZh: "关键避坑：OpenRouter 的 Anthropic 兼容根路径为 https://openrouter.ai/api（末尾切勿加 /v1），同时必须把 ANTHROPIC_API_KEY 显式设为空字符串 \"\"，防止 CLI 回退到官方登录态报错。",
  },
  litellm: {
    label: "LiteLLM Self-Hosted Proxy",
    baseUrl: "http://localhost:4000",
    envKeyName: "LITELLM_VIRTUAL_KEY",
    placeholderKey: "sk-litellm-virtual-key",
    primaryModel: "claude-sonnet-5-5",
    fastModel: "qwen4-35b-coder",
    opusModel: "claude-opus-5-5",
    authMode: "bearer",
    note: "LiteLLM exposes native /v1/messages pass-through and translates open-weight models (Qwen 4, GLM 6, DeepSeek V4) into Anthropic tool_use blocks.",
    noteZh: "LiteLLM 原生支持 /v1/messages 透传，并可将 Qwen 4、GLM 6、DeepSeek V4 等开源模型自动转换为 Anthropic tool_use 工具调用格式。",
  },
  zai: {
    label: "Z.ai GLM-6 Coding Plan (Anthropic Endpoint)",
    baseUrl: "https://api.z.ai/api/anthropic",
    envKeyName: "ZAI_API_KEY",
    placeholderKey: "your_zai_coding_key",
    primaryModel: "glm-6",
    fastModel: "glm-6-flash",
    opusModel: "glm-6",
    authMode: "bearer",
    note: "Z.ai hosts an official Anthropic-compatible /v1/messages endpoint specifically tuned for Claude Code CLI tool calling.",
    noteZh: "智谱 Z.ai 官方提供针对 Claude Code CLI 工具调用专项适配的 Anthropic 兼容 /v1/messages 入口。",
  },
  deepseek: {
    label: "DeepSeek Official Anthropic Endpoint",
    baseUrl: "https://api.deepseek.com/anthropic",
    envKeyName: "DEEPSEEK_API_KEY",
    placeholderKey: "sk-YOUR_DEEPSEEK_KEY",
    primaryModel: "deepseek-chat",
    fastModel: "deepseek-chat",
    opusModel: "deepseek-reasoner",
    authMode: "bearer",
    note: "DeepSeek's /anthropic compatibility root accepts Claude Code /v1/messages calls directly at $0.27/1M uncached ($0.07/1M cache hit).",
    noteZh: "DeepSeek 官方 /anthropic 兼容根路径可直接承接 Claude Code /v1/messages 请求，自动支持极低成本的前缀缓存。",
  },
  dashscope: {
    label: "Alibaba Model Studio (Qwen 4 Anthropic API)",
    baseUrl: "https://dashscope-intl.aliyuncs.com/apps/anthropic",
    envKeyName: "DASHSCOPE_API_KEY",
    placeholderKey: "sk-YOUR_DASHSCOPE_KEY",
    primaryModel: "qwen4-max",
    fastModel: "qwen4-coder-plus",
    opusModel: "qwen4-max",
    authMode: "bearer",
    note: "Alibaba Cloud Model Studio supports native Anthropic Messages API routing for Qwen 4 Max and Qwen 4 Coder.",
    noteZh: "阿里云百炼 Model Studio 原生支持 Anthropic Messages API 协议，可直接调度 Qwen 4 Max 与 Qwen 4 Coder。",
  },
  ollama: {
    label: "Ollama Local (v0.14+ Native Anthropic API)",
    baseUrl: "http://localhost:11434",
    envKeyName: "OLLAMA_AUTH_TOKEN",
    placeholderKey: "ollama",
    primaryModel: "qwen4:32b",
    fastModel: "qwen4:8b",
    opusModel: "qwen4:32b",
    authMode: "bearer",
    note: "Ollama v0.14+ natively implements /v1/messages on port 11434 with zero external proxy required.",
    noteZh: "Ollama v0.14+ 已在本地 11434 端口原生实现 /v1/messages 协议，无需额外挂载转换代理。",
  },
  anthropic: {
    label: "Official Anthropic Direct API",
    baseUrl: "https://api.anthropic.com",
    envKeyName: "ANTHROPIC_API_KEY",
    placeholderKey: "sk-ant-api03-YOUR_KEY",
    primaryModel: "claude-sonnet-5-5",
    fastModel: "claude-haiku-5-5",
    opusModel: "claude-opus-5-5",
    authMode: "x-api-key",
    note: "Direct first-party Anthropic API with native 5-minute and 1-hour prompt caching.",
    noteZh: "Anthropic 官方直连 API，使用原生 ANTHROPIC_API_KEY 鉴权并支持原厂 5 分钟及 1 小时提示词缓存。",
  },
  cloudflare: {
    label: "Cloudflare AI Gateway (Anthropic BYOK)",
    baseUrl: "https://gateway.ai.cloudflare.com/v1/YOUR_ACCOUNT_ID/YOUR_GATEWAY/anthropic",
    envKeyName: "ANTHROPIC_API_KEY",
    placeholderKey: "sk-ant-api03-YOUR_KEY",
    primaryModel: "claude-sonnet-5-5",
    fastModel: "claude-haiku-5-5",
    opusModel: "claude-opus-5-5",
    authMode: "x-api-key",
    note: "Cloudflare AI Gateway proxies native Anthropic /v1/messages at 0% token markup with edge caching, rate limits, and cost analytics.",
    noteZh: "Cloudflare AI Gateway 支持 0% 加价代理原生 Anthropic /v1/messages，提供边缘缓存、限流与统一日志面板。",
  },
  bedrock: {
    label: "AWS Bedrock (Enterprise Claude Code)",
    baseUrl: "https://bedrock-runtime.us-east-1.amazonaws.com",
    envKeyName: "AWS_PROFILE",
    placeholderKey: "your-aws-sso-profile",
    primaryModel: "us.anthropic.claude-sonnet-5-5-v1:0",
    fastModel: "us.anthropic.claude-haiku-5-5-v1:0",
    opusModel: "us.anthropic.claude-opus-5-5-v1:0",
    authMode: "aws",
    note: "Enterprise SOC2 / HIPAA setup: Claude Code includes native AWS Bedrock support via CLAUDE_CODE_USE_BEDROCK=1 with cross-region prompt caching.",
    noteZh: "企业级合规方案：Claude Code 原生支持通过 CLAUDE_CODE_USE_BEDROCK=1 直连 AWS Bedrock，零封号风险且符合海外数据合规。",
  },
  vllm_gpu: {
    label: "Private Cloud GPU (RunPod / Vultr vLLM + LiteLLM)",
    baseUrl: "https://YOUR_POD_ID-4000.proxy.runpod.net",
    envKeyName: "PRIVATE_VPC_KEY",
    placeholderKey: "sk-private-vpc-token",
    primaryModel: "qwen4-35b-a3b-fp8",
    fastModel: "qwen4-9b-coder",
    opusModel: "deepseek-v4-fp8",
    authMode: "bearer",
    note: "Zero-log US/EU VPC setup: self-host Qwen 4 or DeepSeek V4 on a dedicated RunPod or Vultr GPU with LiteLLM's native /v1/messages endpoint so code never leaves your instance.",
    noteZh: "私有云零日志方案：在 RunPod 或 Vultr 独享云 GPU 上部署 Qwen 4 / DeepSeek V4 + LiteLLM 原生 /v1/messages 接口，代码绝不出私有环境。",
  },
};

function initClaudeCodeRouter() {
  const root = document.querySelector("[data-cc-router-widget]");
  if (!root) return;

  const gwSelect = root.querySelector("[data-cc-gateway]");
  const primaryInput = root.querySelector("[data-cc-primary-model]");
  const fastInput = root.querySelector("[data-cc-fast-model]");
  const baseInput = root.querySelector("[data-cc-base-url]");
  const formatBtns = root.querySelectorAll("[data-cc-format]");
  const codePre = root.querySelector("[data-cc-code-pre]");
  const copyBtn = root.querySelector("[data-cc-copy]");
  const noteEl = root.querySelector("[data-cc-note]");

  let activeFormat = "zsh";

  const renderConfig = () => {
    const gwKey = gwSelect?.value || "openrouter";
    const preset = CC_GATEWAY_PRESETS[gwKey] || CC_GATEWAY_PRESETS.openrouter;
    const baseUrl = (baseInput?.value || preset.baseUrl).trim();
    const primary = (primaryInput?.value || preset.primaryModel).trim();
    const fast = (fastInput?.value || preset.fastModel).trim();

    if (noteEl) noteEl.textContent = isZh() ? (preset.noteZh || preset.note) : preset.note;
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
          `$env:ANTHROPIC_SMALL_FAST_MODEL = "${fast}"`,
          `claude`,
        ].join("\n");
      } else {
        codePre.textContent = [
          `# ~/.zshrc or ~/.bashrc — ${includeBase ? "Cloudflare AI Gateway BYOK" : "Direct Anthropic API"} for Claude Code`,
          ...(includeBase ? [`export ANTHROPIC_BASE_URL="${baseUrl}"`] : []),
          `export ANTHROPIC_API_KEY="${preset.placeholderKey}"`,
          `export ANTHROPIC_MODEL="${primary}"`,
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
          ANTHROPIC_SMALL_FAST_MODEL: fast,
          ANTHROPIC_DEFAULT_HAIKU_MODEL: fast,
          CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1",
        },
      };
      codePre.textContent = JSON.stringify(obj, null, 2);
    } else if (activeFormat === "ps1") {
      codePre.textContent = [
        `# Windows PowerShell — Persist Claude Code Custom Gateway`,
        `[Environment]::SetEnvironmentVariable("ANTHROPIC_BASE_URL", "${baseUrl}", "User")`,
        `[Environment]::SetEnvironmentVariable("ANTHROPIC_AUTH_TOKEN", "${preset.placeholderKey}", "User")`,
        `# CRITICAL: Must be empty string so Claude Code does not collide with native login`,
        `[Environment]::SetEnvironmentVariable("ANTHROPIC_API_KEY", "", "User")`,
        `[Environment]::SetEnvironmentVariable("ANTHROPIC_MODEL", "${primary}", "User")`,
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
            models: [primary, fast, preset.opusModel],
          },
        ],
        Router: {
          default: `${gwKey},${primary}`,
          background: `${gwKey},${fast}`,
          think: `${gwKey},${preset.opusModel}`,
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
        `export ANTHROPIC_SMALL_FAST_MODEL="${fast}"`,
        `export CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC="1"`,
      ].join("\n");
    }
  };

  if (gwSelect) {
    gwSelect.addEventListener("change", () => {
      const preset = CC_GATEWAY_PRESETS[gwSelect.value] || CC_GATEWAY_PRESETS.openrouter;
      if (baseInput) baseInput.value = preset.baseUrl;
      if (primaryInput) primaryInput.value = preset.primaryModel;
      if (fastInput) fastInput.value = preset.fastModel;
      renderConfig();
    });
  }
  [baseInput, primaryInput, fastInput].forEach((el) => el?.addEventListener("input", renderConfig));

  formatBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      formatBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeFormat = btn.dataset.ccFormat || "zsh";
      renderConfig();
    });
  });

  if (copyBtn && codePre) {
    copyBtn.addEventListener("click", () => copyTextWithFeedback(copyBtn, codePre.textContent));
  }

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

  renderConfig();

  // Live Anthropic /v1/messages Probe
  const probeForm = root.querySelector("[data-anth-probe-form]");
  const probeKeyInput = root.querySelector("[data-anth-key]");
  const probeAuthSelect = root.querySelector("[data-anth-auth]");
  const probeDemoBtn = root.querySelector("[data-anth-demo]");
  const probeOut = root.querySelector("[data-anth-out]");

  const runAnthropicProbe = async (isDemo = false) => {
    if (!probeOut) return;
    const baseUrl = isDemo ? window.location.origin : (baseInput?.value || "").trim();
    const model = isDemo ? "claude-sonnet-5-5" : (primaryInput?.value || "claude-sonnet-5-5").trim();
    const apiKey = isDemo ? "" : (probeKeyInput?.value || "").trim();
    const authMode = isDemo ? "auto" : probeAuthSelect?.value || "auto";

    probeOut.hidden = false;
    probeOut.className = "pa-probe-result-card";
    probeOut.innerHTML = `Probing Anthropic Messages SSE stream on <code>${escHtml(baseUrl)}/v1/messages</code>...`;

    try {
      const res = await fetch("/api/test-anthropic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ baseUrl, model, apiKey, authMode }),
      });
      const data = await res.json();
      if (data.ok) {
        probeOut.className = "pa-probe-result-card is-ok";
        probeOut.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">
            <strong>${isZh() ? "200 OK · Anthropic /v1/messages 流式协议通过" : "200 OK · Anthropic /v1/messages SSE Verified"}</strong>
            <span class="pa-pill pa-pill-emerald">TTFT ${data.ttftMs} ms${data.tps ? ` · ${data.tps} tok/s` : ""} · ${data.chunkCount} chunks</span>
          </div>
          <div style="margin-top:6px;font-size:12.5px;color:#4f5758">
            ${isZh() ? "实际地址" : "Resolved"}: <code>${escHtml(data.resolvedUrl)}</code> · ${isZh() ? "鉴权头" : "Auth"}: <code>${escHtml(data.authHeaderUsed)}</code> · ${isZh() ? "事件序列" : "Events"}: <code>${escHtml((data.eventsSeen || []).join(" → "))}</code>
          </div>
          ${data.outputText ? `<div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:#ffffff;border:1px solid #dfe4e5;font-family:var(--mono);font-size:12px;color:#202829">${escHtml(data.outputText)}</div>` : ""}
        `;
      } else {
        probeOut.className = "pa-probe-result-card is-err";
        probeOut.innerHTML = `<strong>/v1/messages Probe Failed</strong> — ${escHtml(data.diagnosis || data.error || "Incompatible endpoint.")}`;
      }
    } catch (err) {
      probeOut.className = "pa-probe-result-card is-err";
      probeOut.textContent = `Probe request failed: ${err.message}`;
    }
  };

  if (probeForm) {
    probeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runAnthropicProbe(false);
    });
  }
  if (probeDemoBtn) {
    probeDemoBtn.addEventListener("click", () => runAnthropicProbe(true));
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
    });
  });

  [promptsEl, ctxEl, subEl, mixEl].forEach((el) => {
    el?.addEventListener("input", recalc);
    el?.addEventListener("change", recalc);
  });

  pingBtn?.addEventListener("click", async () => {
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
    });
  });
  if (searchEl) searchEl.addEventListener("input", apply);
}

initFreeApiDirectory();
initMcpInspector();
initClaudeCodeRouter();
initClaudeCodePricingCalc();
initGatewayDirectory();
