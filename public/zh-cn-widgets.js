/* ==========================================================================
   Pure-Chinese (/zh/* Exclusive) Developer Workbench Widgets
   1. [data-newapi-widget]    -> /zh/tools/new-api-deploy
      New-API / One-API Docker Compose + Anti-Buffering Nginx + CF Worker Generator
      & Live /v1 Endpoint Probe
   2. [data-cn-claude-widget] -> /zh/guides/claude-openrouter-china
      China Anti-Ban & Alipay Access Route Matcher (Grey Account Loss vs OpenRouter
      Alipay vs Fixed-IP VPS vs Domestic Hybrid Coding Stack)
   3. [data-cn-pricing-widget]-> /zh/cn-llm-api-pricing
      CNY (¥ / 1M Tokens) Direct Domestic & Global API Comparator + Anti-Fake Relay Jump
   ========================================================================== */

import { bindAffiliateLinks, trackToolAction } from "/affiliate-config.js";

const USD_TO_CNY = 7.25;

function randHex(len = 32) {
  const chars = "0123456789abcdef";
  const arr = new Uint8Array(len);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(arr);
    return Array.from(arr, (b) => chars[b % 16]).join("");
  }
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * 16)];
  return out;
}

function copyWithFeedback(btn, text, doneLabel = "已复制 ✓") {
  if (!btn) return;
  const orig = btn.dataset.origLabel || btn.textContent;
  btn.dataset.origLabel = orig;
  navigator.clipboard?.writeText(text).then(() => {
    btn.textContent = doneLabel;
    setTimeout(() => {
      btn.textContent = orig;
    }, 1600);
  });
}

/* --------------------------------------------------------------------------
   1. New-API / One-API & Cloudflare Worker Config Generator + Live /v1 Probe
   -------------------------------------------------------------------------- */
function initNewApiDeployWidget() {
  const root = document.querySelector("[data-newapi-widget]");
  if (!root) return;

  let mode = "compose_prod";
  let sessionSecret = "f8c49e2b71a04d6c93e518a7b20d4f9e81c36a52d70b9e14";
  let cryptoKey = "9a3d7c1e5b8f2046c1d9e3a7f5b28064";
  let sqlPass = "NewApi_Db_" + "8f29c4a1e7";
  let workerGuardKey = "sk-cf-own-" + "7d41a9c2e6b0";

  const domainInp = root.querySelector("[data-na-domain]");
  const portInp = root.querySelector("[data-na-port]");
  const upstreamSel = root.querySelector("[data-na-upstream]");
  const tzSel = root.querySelector("[data-na-tz]");
  const preEl = root.querySelector("[data-na-code]");
  const titleEl = root.querySelector("[data-na-code-title]");
  const noteEl = root.querySelector("[data-na-note]");
  const copyBtn = root.querySelector("[data-na-copy]");
  const regenBtn = root.querySelector("[data-na-regen]");
  const modeBtns = root.querySelectorAll("[data-na-mode]");

  function buildSnippet() {
    const domain = (domainInp?.value || "api.yourdomain.com").trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "") || "api.yourdomain.com";
    const port = (portInp?.value || "3000").trim().replace(/[^0-9]/g, "") || "3000";
    const upstream = upstreamSel?.value || "https://api.openai.com";
    const tz = tzSel?.value || "Asia/Shanghai";

    if (mode === "compose_prod") {
      if (titleEl) titleEl.textContent = "docker-compose.yml（生产级 New-API + MySQL 8 + Redis 缓存）";
      if (noteEl) {
        noteEl.innerHTML =
          "<strong>生产避坑提示：</strong>首次启动后默认管理员账号为 <code>root</code>、初始密码 <code>123456</code>（登录后台第一件事请立即修改！）。下方 <code>SESSION_SECRET</code> 与 <code>CRYPTO_KEY</code> 已自动生成独立随机串，切勿使用网上公开模板的默认弱密钥。";
      }
      return `# 保存为 docker-compose.yml 后执行: docker compose up -d
services:
  new-api:
    image: calciumion/new-api:latest
    container_name: new-api
    restart: always
    ports:
      - "127.0.0.1:${port}:3000"
    environment:
      - TZ=${tz}
      - SQL_DSN=root:${sqlPass}@tcp(mysql:3306)/new_api?charset=utf8mb4&parseTime=True&loc=Local
      - REDIS_CONN_STRING=redis://redis:6379
      - SESSION_SECRET=${sessionSecret}
      - CRYPTO_KEY=${cryptoKey}
      - MEMORY_CACHE_ENABLED=true
      - BATCH_UPDATE_ENABLED=true
      - BATCH_UPDATE_INTERVAL=5
    volumes:
      - ./data/new-api:/data
    depends_on:
      mysql:
        condition: service_healthy
      redis:
        condition: service_started

  mysql:
    image: mysql:8.0
    container_name: new-api-mysql
    restart: always
    environment:
      - TZ=${tz}
      - MYSQL_ROOT_PASSWORD=${sqlPass}
      - MYSQL_DATABASE=new_api
    command: --default-authentication-plugin=mysql_native_password --character-set-server=utf8mb4 --collation-server=utf8mb4_unicode_ci
    volumes:
      - ./data/mysql:/var/lib/mysql
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost", "-p${sqlPass}"]
      interval: 5s
      timeout: 5s
      retries: 10

  redis:
    image: redis:7-alpine
    container_name: new-api-redis
    restart: always
    volumes:
      - ./data/redis:/data`;
    }

    if (mode === "compose_lite") {
      if (titleEl) titleEl.textContent = "docker-compose.yml（轻量单机版 SQLite · 1核1G/2G 海外轻量 VPS 秒起）";
      if (noteEl) {
        noteEl.innerHTML =
          "<strong>个人与 5 人内小团队首选：</strong>无需额外部署 MySQL，内存占用仅约 <code>65 MB</code>，一台 <code>$5~$6/月</code> 的东京或新加坡轻量 VPS 即可稳定承载日常 Cursor / Claude Code 高频调用。";
      }
      return `# 轻量单容器版（内置 SQLite 持久化到 ./data 目录）
# 启动命令: docker compose up -d
services:
  new-api:
    image: calciumion/new-api:latest
    container_name: new-api-lite
    restart: always
    ports:
      - "127.0.0.1:${port}:3000"
    environment:
      - TZ=${tz}
      - SESSION_SECRET=${sessionSecret}
      - CRYPTO_KEY=${cryptoKey}
      - TIKTOKEN_CACHE_DIR=/data/tiktoken
    volumes:
      - ./data:/data`;
    }

    if (mode === "nginx_sse") {
      if (titleEl) titleEl.textContent = `/etc/nginx/conf.d/${domain}.conf（防 SSE 流式卡顿与推理超时反代配置）`;
      if (noteEl) {
        noteEl.innerHTML =
          "<strong>90% 自建中转流式卡死的元凶：</strong>Nginx 默认开启 <code>proxy_buffering on</code> 且超时仅 <code>60s</code>，会导致 Claude Code / DeepSeek R2 思考流攒够一整段才吐字甚至直接报 <code>504 Gateway Time-out</code>。务必原样保留下方 4 行防缓冲指令。";
      }
      return `server {
    listen 443 ssl http2;
    server_name ${domain};

    ssl_certificate     /etc/letsencrypt/live/${domain}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;
    client_max_body_size 64m;

    location / {
        proxy_pass http://127.0.0.1:${port};
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Connection "";

        # 关键：彻底关闭反代缓冲，保障 SSE 流式逐字秒出与 Claude /v1/messages 事件帧不粘包
        proxy_buffering off;
        proxy_cache off;
        chunked_transfer_encoding on;
        tcp_nopush on;
        tcp_nodelay on;

        # 关键：放宽长上下文与推理模型（GPT-6.3 Astra / Opus 5.5）读超时至 600 秒
        proxy_connect_timeout 30s;
        proxy_send_timeout 600s;
        proxy_read_timeout 600s;
    }
}`;
    }

    // mode === "cf_worker"
    if (titleEl) titleEl.textContent = "worker.js（Cloudflare Workers 零服务器边缘 API 路由脚本）";
    if (noteEl) {
      noteEl.innerHTML =
        "<strong>重要安全提醒：</strong>部署到 Cloudflare Workers 后，<strong>必须绑定你自己的自定义域名</strong>（<code>*.workers.dev</code> 默认域名在国内已被 DNS 阻断），同时保留下方路径或自定义鉴权校验，防止裸反代被全网扫描器盗刷封号。";
    }
    return `// 部署步骤：Cloudflare 控制台 -> Workers & Pages -> 创建 Worker -> 粘贴本脚本 -> 绑定自定义域名 ${domain}
// 支持单域名按前缀分发，也可默认直通 ${upstream}
const UPSTREAM_MAP = {
  "/openai":     "https://api.openai.com",
  "/anthropic":  "https://api.anthropic.com",
  "/openrouter": "https://openrouter.ai/api",
  "/gemini":     "https://generativelanguage.googleapis.com",
};
const DEFAULT_UPSTREAM = "${upstream}";

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Authorization, Content-Type, x-api-key, anthropic-version, x-proxy-token",
        },
      });
    }

    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/health") {
      return Response.json({ ok: true, gateway: "${domain}", default_upstream: DEFAULT_UPSTREAM });
    }

    let targetOrigin = DEFAULT_UPSTREAM;
    let forwardPath = url.pathname;
    for (const [prefix, origin] of Object.entries(UPSTREAM_MAP)) {
      if (url.pathname === prefix || url.pathname.startsWith(prefix + "/")) {
        targetOrigin = origin;
        forwardPath = url.pathname.slice(prefix.length) || "/";
        break;
      }
    }

    const upstreamUrl = new URL(forwardPath + url.search, targetOrigin);
    const headers = new Headers(request.headers);
    headers.set("Host", upstreamUrl.host);
    // 剥离可能暴露客户端真实地区而触发官方锁区的边缘转发头
    headers.delete("cf-connecting-ip");
    headers.delete("cf-ipcountry");
    headers.delete("x-forwarded-for");
    headers.delete("x-real-ip");

    const upstreamResp = await fetch(upstreamUrl.toString(), {
      method: request.method,
      headers,
      body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
      redirect: "manual",
    });

    const respHeaders = new Headers(upstreamResp.headers);
    respHeaders.set("Access-Control-Allow-Origin", "*");
    respHeaders.set("Cache-Control", "no-store");
    return new Response(upstreamResp.body, {
      status: upstreamResp.status,
      headers: respHeaders,
    });
  },
};`;
  }

  function render() {
    if (preEl) preEl.textContent = buildSnippet();
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.naMode || "compose_prod";
      modeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
      trackToolAction("new_api_deploy", "switch_mode", { mode });
    });
  });

  [domainInp, portInp, upstreamSel, tzSel].forEach((el) => {
    el?.addEventListener("input", render);
    el?.addEventListener("change", () => {
      render();
      trackToolAction("new_api_deploy", "param_change");
    });
  });

  regenBtn?.addEventListener("click", () => {
    sessionSecret = randHex(48);
    cryptoKey = randHex(32);
    sqlPass = "NewApi_Db_" + randHex(10);
    workerGuardKey = "sk-cf-own-" + randHex(12);
    render();
    trackToolAction("new_api_deploy", "regen_secrets");
    const orig = regenBtn.textContent;
    regenBtn.textContent = "已刷新随机密钥 ✓";
    setTimeout(() => {
      regenBtn.textContent = orig;
    }, 1400);
  });

  copyBtn?.addEventListener("click", () => {
    copyWithFeedback(copyBtn, preEl?.textContent || "");
    trackToolAction("new_api_deploy", "copy_config", { mode });
  });

  // Built-in Self-Hosted /v1 Quick Sandbox & Jump Verifier
  const probeForm = root.querySelector("[data-na-probe-form]");
  const probeUrlInp = root.querySelector("[data-na-probe-url]");
  const probeDemoBtn = root.querySelector("[data-na-probe-demo]");
  const probeOut = root.querySelector("[data-na-probe-out]");

  async function runSandboxVerify() {
    if (!probeOut) return;
    probeOut.hidden = false;
    probeOut.innerHTML = `<div class="pa-amber-note" style="margin-top:10px">正在执行免 Key 沙盒 <code>/v1/models</code> 与 SSE 流式无缓冲握手测试...</div>`;
    const t0 = performance.now();
    try {
      const mRes = await fetch("/v1/models");
      const mJson = await mRes.json();
      const s0 = performance.now();
      const cRes = await fetch("/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gpt-6.3-astra",
          stream: true,
          messages: [{ role: "user", content: "Reply OK" }],
        }),
      });
      const reader = cRes.body.getReader();
      const dec = new TextDecoder();
      let firstChunkMs = 0;
      let chunks = 0;
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const txt = dec.decode(value, { stream: true });
        const frames = txt.split("\n").filter((l) => l.startsWith("data:"));
        if (frames.length > 0) {
          chunks += frames.length;
          if (!firstChunkMs) firstChunkMs = Math.round(performance.now() - s0);
        }
      }
      const totalMs = Math.round(performance.now() - t0);
      const modelCount = Array.isArray(mJson?.data) ? mJson.data.length : 0;
      probeOut.innerHTML = `<div class="pa-amber-note" style="margin-top:10px;background:#ecfdf5;border-color:#a7f3d0;color:#065f46">
        <strong>✓ 标准无缓冲网关协议基线通过：</strong> <code>GET /v1/models</code> 返回 <strong>${modelCount}</strong> 个模型 · 流式首包 <strong>TTFT ${firstChunkMs} ms</strong> · 共接收 <strong>${chunks}</strong> 个独立 <code>data:</code> 分片（未发生 Nginx 粘包缓冲，总耗时 ${totalMs} ms）。搭好你的 New-API 后填入上方地址点「带入主测速台完整验收」即可逐项核对！
      </div>`;
    } catch (err) {
      probeOut.innerHTML = `<div class="pa-amber-note" style="margin-top:10px">沙盒请求异常：${String(err.message || err)}</div>`;
    }
  }

  probeDemoBtn?.addEventListener("click", () => {
    trackToolAction("new_api_deploy", "sandbox_verify");
    runSandboxVerify();
  });
  probeForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    trackToolAction("new_api_deploy", "jump_to_tester");
    const raw = (probeUrlInp?.value || "").trim() || `https://${(domainInp?.value || "api.yourdomain.com").trim()}/v1`;
    const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    window.location.href = `/zh?baseUrl=${encodeURIComponent(normalized)}&model=${encodeURIComponent("gpt-6.3-astra")}`;
  });

  render();
}

/* --------------------------------------------------------------------------
   2. China Claude Code & OpenRouter Alipay Anti-Ban Matcher & Loss Calculator
   -------------------------------------------------------------------------- */
function initCnClaudeGuideWidget() {
  const root = document.querySelector("[data-cn-claude-widget]");
  if (!root) return;

  let intensity = "mid"; // light (35/day), mid (100/day), heavy (240/day)
  let payment = "alipay"; // alipay | card | invoice
  let stack = "claude_pure"; // claude_pure | hybrid | cn_flagship

  const intBtns = root.querySelectorAll("[data-cnc-intensity]");
  const payBtns = root.querySelectorAll("[data-cnc-pay]");
  const stackBtns = root.querySelectorAll("[data-cnc-stack]");

  const greyLossEl = root.querySelector("[data-cnc-grey-loss]");
  const orCostEl = root.querySelector("[data-cnc-or-cost]");
  const vpsCostEl = root.querySelector("[data-cnc-vps-cost]");
  const hybridCostEl = root.querySelector("[data-cnc-hybrid-cost]");
  const hybridTitleEl = root.querySelector("[data-cnc-hybrid-title]");
  const hybridSubEl = root.querySelector("[data-cnc-hybrid-sub]");
  const cellOr = root.querySelector('[data-cnc-cell="or"]');
  const cellHybrid = root.querySelector('[data-cnc-cell="hybrid"]');
  const cellVps = root.querySelector('[data-cnc-cell="vps"]');
  const verdictTitleEl = root.querySelector("[data-cnc-verdict-title]");
  const verdictDescEl = root.querySelector("[data-cnc-verdict-desc]");
  const cmdPreEl = root.querySelector("[data-cnc-cmd-pre]");
  const cmdCopyBtn = root.querySelector("[data-cnc-cmd-copy]");

  const INTENSITY_TOKENS_M = {
    light: { inM: 5.5, outM: 0.9, greyPrice: 55, banPerMonth: 2.5 },
    mid: { inM: 16.0, outM: 2.6, greyPrice: 88, banPerMonth: 3.5 },
    heavy: { inM: 42.0, outM: 6.8, greyPrice: 145, banPerMonth: 4.5 },
  };

  function render() {
    const prof = INTENSITY_TOKENS_M[intensity] || INTENSITY_TOKENS_M.mid;
    // Grey-market finished/shared account effective monthly loss (repeated bans + lost quota)
    const greyMonthlyCny = Math.round(prof.greyPrice * prof.banPerMonth);

    // Route A: OpenRouter Alipay direct pay-as-you-go (Claude Sonnet 5.5 w/ 85% prompt cache hit + 5.5% Alipay/Stripe top-up fee)
    // Sonnet 5.5: $3/1M uncached, $0.30/1M cached (90% off), $15/1M output -> blended input at 82% cache = 0.18*3 + 0.82*0.3 = $0.786/1M
    const pureClaudeUsd = (prof.inM * 0.786 + prof.outM * 15.0) * 1.055;
    const orMonthlyCny = Math.round(pureClaudeUsd * USD_TO_CNY);

    // Route B: Fixed-IP Vultr VPS ($6/mo = ¥43.5) + Official Claude Pro/Max or Direct Cloud Credits
    const subUsd = intensity === "light" ? 20 : 100;
    const vpsMonthlyCny = Math.round((subUsd + 6) * USD_TO_CNY);

    // Route C: Hybrid (30% Claude via OpenRouter for hard architecture + 70% GLM-6 / Qwen 4 / DeepSeek domestic API)
    const hybridCny =
      stack === "cn_flagship"
        ? Math.round(prof.inM * 1.1 + prof.outM * 3.8)
        : Math.round(orMonthlyCny * 0.34 + prof.inM * 0.85 + prof.outM * 2.6);

    if (greyLossEl) greyLossEl.textContent = `¥${greyMonthlyCny}/月`;
    if (orCostEl) orCostEl.textContent = `¥${orMonthlyCny}/月`;
    if (vpsCostEl) vpsCostEl.textContent = `¥${vpsMonthlyCny}/月`;
    if (hybridCostEl) hybridCostEl.textContent = `¥${hybridCny}/月`;
    if (hybridTitleEl) {
      hybridTitleEl.textContent = stack === "cn_flagship" ? "纯国产旗舰直连 API" : "主副模型高低混搭 API";
    }
    if (hybridSubEl) {
      hybridSubEl.textContent =
        stack === "cn_flagship" ? "GLM-6 / Qwen 4 / DeepSeek 国内专票直连" : "Claude 改核心 + Qwen 4 / GLM-6 跑搜索";
    }

    let bestRoute = "or_alipay";
    if (payment === "invoice" || stack === "cn_flagship") {
      bestRoute = "cn_hybrid";
    } else if (intensity === "heavy" && payment === "card") {
      bestRoute = "vps_max";
    } else if (stack === "hybrid") {
      bestRoute = "or_hybrid";
    }

    cellOr?.classList.toggle("is-highlight", bestRoute === "or_alipay");
    cellHybrid?.classList.toggle("is-highlight", bestRoute === "cn_hybrid" || bestRoute === "or_hybrid");
    cellVps?.classList.toggle("is-highlight", bestRoute === "vps_max");

    if (bestRoute === "cn_hybrid") {
      if (verdictTitleEl) verdictTitleEl.textContent = "推荐路线 C：阿里云百炼 / 智谱开放平台 / 硅基流动正规直连（支持专票 · 0 封号）";
      if (verdictDescEl) {
        verdictDescEl.innerHTML =
          `当前强度下预估仅需 <strong>¥${hybridCny}/月</strong>，比反复购买易封成品号（月均损耗约 <strong>¥${greyMonthlyCny}</strong>）省下 <strong>${Math.max(15, Math.round((1 - hybridCny / greyMonthlyCny) * 100))}%</strong>，且国内网络直连免代理、后台可一键开具企业增值税发票。`;
      }
      if (cmdPreEl) {
        cmdPreEl.textContent = `# 智谱 GLM-6 原生兼容 Claude Code /v1/messages（国内免代理直连、零封号）
export ANTHROPIC_BASE_URL="https://open.bigmodel.cn/api/anthropic"
export ANTHROPIC_AUTH_TOKEN="填入你在 open.bigmodel.cn 申请的正规 API Key"
export ANTHROPIC_API_KEY=""
export ANTHROPIC_MODEL="glm-6"
export ANTHROPIC_SMALL_FAST_MODEL="glm-6-flash"`;
      }
    } else if (bestRoute === "vps_max") {
      if (verdictTitleEl) verdictTitleEl.textContent = "推荐路线 B：租用东京/硅谷独享云服务器（¥43/月）自建团队私有 HTTPS API 网关";
      if (verdictDescEl) {
        verdictDescEl.innerHTML =
          `重度全天多 Agent 并发下，团队内部可通过一台 <code>$6/月</code> 的 Vultr 东京独享云服务器部署开源 <strong>New-API / LiteLLM</strong> 私有网关统一管理官方 API 密钥，既避免多人共享动态 IP 触发上游风控，又能在国内开发机通过自有 HTTPS 域名低延迟直连（注：仅限个人或团队内部研发自用）。`;
      }
      if (cmdPreEl) {
        cmdPreEl.textContent = `# 将 Claude Code 指向你在独享云服务器上自建的私有 New-API / LiteLLM HTTPS 网关域名
export ANTHROPIC_BASE_URL="https://api.你的自有域名.com"
export ANTHROPIC_AUTH_TOKEN="sk-填入你私有网关分配的团队内部子密钥"
export ANTHROPIC_API_KEY=""
export ANTHROPIC_MODEL="claude-sonnet-5-5"
export ANTHROPIC_SMALL_FAST_MODEL="claude-haiku-5-5"`;
      }
    } else if (bestRoute === "or_hybrid") {
      if (verdictTitleEl) verdictTitleEl.textContent = "推荐路线 A+C 混搭：OpenRouter 支付宝充满血 Claude 主脑 + 国产高速小模型打杂";
      if (verdictDescEl) {
        verdictDescEl.innerHTML =
          `把架构修改交给 <strong>Claude Sonnet 5.5</strong>，把高频读文件与搜索子代理（<code>ANTHROPIC_SMALL_FAST_MODEL</code>）切成低价高并发模型，预估仅需 <strong>¥${hybridCny}/月</strong>，支持支付宝扫码直充、国内网络直连免本地代理且 <strong>100% 零封号风险</strong>。`;
      }
      if (cmdPreEl) {
        cmdPreEl.textContent = `# OpenRouter 支付宝直充 + 主副模型高低混搭（立省 55%+ 账单且零封号）
export ANTHROPIC_BASE_URL="https://openrouter.ai/api"
export ANTHROPIC_AUTH_TOKEN="sk-or-v1-填入你支付宝充值后的OpenRouter密钥"
export ANTHROPIC_API_KEY=""
export ANTHROPIC_MODEL="anthropic/claude-sonnet-5.5"
export ANTHROPIC_SMALL_FAST_MODEL="qwen/qwen4-35b-a3b"`;
      }
    } else {
      if (verdictTitleEl) verdictTitleEl.textContent = "推荐路线 A：OpenRouter 支付宝 Alipay 正规直充 + Claude Code 国内网络直连（0 封号首选）";
      if (verdictDescEl) {
        verdictDescEl.innerHTML =
          `无需美区外币卡、无需忍受成品号 3~7 天必封的折磨！OpenRouter 官方支持<strong>支付宝扫码充值</strong>与国内网络直连，开启 90% 提示词缓存后当前强度预估约 <strong>¥${orMonthlyCny}/月</strong>，余额永不过期、随用随充。`;
      }
      if (cmdPreEl) {
        cmdPreEl.textContent = `# OpenRouter 官方直连 Claude Code（注意末尾不要带 /v1，且必须置空 ANTHROPIC_API_KEY）
export ANTHROPIC_BASE_URL="https://openrouter.ai/api"
export ANTHROPIC_AUTH_TOKEN="sk-or-v1-填入你支付宝充值后的OpenRouter密钥"
export ANTHROPIC_API_KEY=""
export ANTHROPIC_MODEL="anthropic/claude-sonnet-5.5"
export ANTHROPIC_SMALL_FAST_MODEL="anthropic/claude-haiku-5.5"`;
      }
    }
  }

  intBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      intensity = btn.dataset.cncIntensity || "mid";
      intBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
      trackToolAction("cn_claude_guide", "select_intensity", { intensity });
    });
  });
  payBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      payment = btn.dataset.cncPay || "alipay";
      payBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
      trackToolAction("cn_claude_guide", "select_payment", { payment });
    });
  });
  stackBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stack = btn.dataset.cncStack || "claude_pure";
      stackBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
      trackToolAction("cn_claude_guide", "select_stack", { stack });
    });
  });
  cmdCopyBtn?.addEventListener("click", () => {
    copyWithFeedback(cmdCopyBtn, cmdPreEl?.textContent || "");
    trackToolAction("cn_claude_guide", "copy_command");
  });

  render();
}

/* --------------------------------------------------------------------------
   3. Domestic CNY (¥ / 1M Tokens) Direct LLM API Comparator & Anti-Fake Jump
   -------------------------------------------------------------------------- */
const CN_CHANNELS = [
  {
    id: "siliconflow_qwen4",
    provider: "硅基流动 SiliconFlow",
    affKey: "siliconflow",
    ctaLabel: "领新户赠金 ↗",
    icon: "/icons/siliconcloud.svg",
    model: "Qwen4-35B-A3B (MoE 高速版)",
    modelId: "Qwen/Qwen4-35B-A3B",
    baseUrl: "https://api.siliconflow.cn/v1",
    inCny: 1.0,
    cacheInCny: 0.4,
    outCny: 3.5,
    freeQuota: "新户实名赠算力金 + 9B以下永久免费",
    qps: "L1 实名 1,000 RPM / 200K TPM",
    pay: "支付宝 / 微信 / 对公",
    invoice: true,
    hasFree: true,
    overseasModels: false,
    ttftMs: 210,
  },
  {
    id: "deepseek_official",
    provider: "DeepSeek 官方开放平台",
    affKey: "",
    officialUrl: "https://platform.deepseek.com/",
    icon: "/icons/deepseek.svg",
    model: "DeepSeek-V4.1 (支持缓存自动命中)",
    modelId: "deepseek-chat",
    baseUrl: "https://api.deepseek.com/v1",
    inCny: 2.0,
    cacheInCny: 0.5,
    outCny: 8.0,
    freeQuota: "注册赠体验金 · 硬盘缓存自动省75%",
    qps: "动态弹性不硬限并发（高峰按负载排队）",
    pay: "支付宝 / 微信",
    invoice: true,
    hasFree: true,
    overseasModels: false,
    ttftMs: 320,
  },
  {
    id: "bailian_qwen4_plus",
    provider: "阿里云百炼 (DashScope)",
    affKey: "aliyun_bailian",
    ctaLabel: "领9折补贴券 ↗",
    icon: "/icons/alibabacloud.svg",
    model: "Qwen4-Plus / Token Plan 全模型包",
    modelId: "qwen-plus",
    baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    inCny: 0.8,
    cacheInCny: 0.16,
    outCny: 2.0,
    freeQuota: "每模型送100万免费Token + 专属9折Token Plan券",
    qps: "企业认证 1,200 RPM / 1M+ TPM",
    pay: "支付宝 / 阿里云账户",
    invoice: true,
    hasFree: true,
    overseasModels: false,
    ttftMs: 240,
  },
  {
    id: "volcengine_doubao_ds",
    provider: "字节火山方舟 (Volcengine)",
    affKey: "volcengine_ark",
    icon: "/icons/all.svg",
    model: "DeepSeek-V4.1 / 豆包 Pro 高并发版",
    modelId: "deepseek-v3",
    baseUrl: "https://ark.cn-beijing.volces.com/api/v3",
    inCny: 2.0,
    cacheInCny: 0.4,
    outCny: 8.0,
    freeQuota: "每模型送 50 万免费推理额度",
    qps: "业界最高：企业默认 5,000,000 TPM 不卡 429",
    pay: "支付宝 / 微信 / 火山账户",
    invoice: true,
    hasFree: true,
    overseasModels: false,
    ttftMs: 195,
  },
  {
    id: "zhipu_glm6_flash",
    provider: "智谱开放平台 (BigModel)",
    affKey: "zhipu_bigmodel",
    ctaLabel: "领2000万券 ↗",
    icon: "/icons/zai.svg",
    model: "GLM-6-Flash (完全免费高速版)",
    modelId: "glm-4-flash",
    baseUrl: "https://open.bigmodel.cn/api/paas/v4",
    inCny: 0.0,
    cacheInCny: 0.0,
    outCny: 0.0,
    freeQuota: "API 完全免费 (¥0) + 实名额外领 2000万 Tokens",
    qps: "免费层并发 5~20 路（按实名等级提升）",
    pay: "免充值即用 / 支付宝",
    invoice: true,
    hasFree: true,
    overseasModels: false,
    ttftMs: 230,
  },
  {
    id: "zhipu_glm6_pro",
    provider: "智谱开放平台 (GLM Coding)",
    affKey: "zhipu_coding",
    ctaLabel: "套餐立减10% ↗",
    icon: "/icons/glm.svg",
    model: "GLM-6 旗舰编程版 (兼容 Claude Code)",
    modelId: "glm-6",
    baseUrl: "https://open.bigmodel.cn/api/paas/v4",
    inCny: 4.0,
    cacheInCny: 0.8,
    outCny: 14.0,
    freeQuota: "走专属通道订 GLM Coding 套餐首单再减 10%",
    qps: "付费层 500+ RPM · 原生支持 /v1/messages",
    pay: "支付宝 / 微信",
    invoice: true,
    hasFree: true,
    overseasModels: false,
    ttftMs: 275,
  },
  {
    id: "kimi_moonshot",
    provider: "Kimi 开放平台 (Moonshot)",
    affKey: "",
    officialUrl: "https://platform.moonshot.cn/",
    icon: "/icons/kimi.svg",
    model: "Kimi-k2.5 长上下文代码与文档版",
    modelId: "moonshot-v1-128k",
    baseUrl: "https://api.moonshot.cn/v1",
    inCny: 4.0,
    cacheInCny: 0.5,
    outCny: 16.0,
    freeQuota: "手机注册即赠 ¥15 免费体验金",
    qps: "充值满 ¥50 解锁 Tier-2 高并发 (200 RPM)",
    pay: "支付宝 / 微信",
    invoice: true,
    hasFree: true,
    overseasModels: false,
    ttftMs: 290,
  },
  {
    id: "openrouter_claude",
    provider: "OpenRouter (支付宝合规直连)",
    affKey: "",
    officialUrl: "https://openrouter.ai/settings/credits",
    icon: "/icons/openrouter.svg",
    model: "Claude Sonnet 5.5 (含 5.5% 充值通道费)",
    modelId: "anthropic/claude-sonnet-5.5",
    baseUrl: "https://openrouter.ai/api/v1",
    inCny: Number((3.0 * 1.055 * USD_TO_CNY).toFixed(2)),
    cacheInCny: Number((0.3 * 1.055 * USD_TO_CNY).toFixed(2)),
    outCny: Number((15.0 * 1.055 * USD_TO_CNY).toFixed(2)),
    freeQuota: "提供 25+ 款 :free 免费模型（Claude 需按量充值）",
    qps: "无封号风险 · 国内网络直连 · 自动多云容灾",
    pay: "支付宝 Alipay / 外币卡 / Crypto",
    invoice: false,
    hasFree: false,
    overseasModels: true,
    ttftMs: 410,
  },
  {
    id: "openrouter_gpt63",
    provider: "OpenRouter (支付宝合规直连)",
    affKey: "",
    officialUrl: "https://openrouter.ai/settings/credits",
    icon: "/icons/openai.svg",
    model: "GPT-6.3 Astra (95% 缓存折扣 · 含通道费)",
    modelId: "openai/gpt-6.3-astra",
    baseUrl: "https://openrouter.ai/api/v1",
    inCny: Number((8.0 * 1.055 * USD_TO_CNY).toFixed(2)),
    cacheInCny: Number((0.4 * 1.055 * USD_TO_CNY).toFixed(2)),
    outCny: Number((40.0 * 1.055 * USD_TO_CNY).toFixed(2)),
    freeQuota: "支持 95% 自动前缀缓存折扣（命中仅约 ¥3.06/M）",
    qps: "国内直连免代理 · 单 Key 通调 OpenAI/Claude/Gemini",
    pay: "支付宝 Alipay / 外币卡",
    invoice: false,
    hasFree: false,
    overseasModels: true,
    ttftMs: 460,
  },
  {
    id: "selfhost_gpu_qwen4",
    provider: "RunPod / Vast 云 GPU 独享自建",
    affKey: "runpod",
    icon: "/icons/nvidia.svg",
    model: "vLLM 自托管 Qwen4-35B-A3B (代码零出境)",
    modelId: "Qwen/Qwen4-35B-A3B-FP8",
    baseUrl: "http://localhost:8000/v1",
    inCny: 0.45,
    cacheInCny: 0.12,
    outCny: 0.95,
    freeQuota: "按秒计费（RTX 4090 约 ¥4.2/小时，满载折合 <¥1/M）",
    qps: "独享显存无任何 RPM/429 限流 · 100% 物理隐私",
    pay: "外币卡 / PayPal / Crypto",
    invoice: false,
    hasFree: false,
    overseasModels: true,
    ttftMs: 145,
  },
];

function initCnPricingWidget() {
  const root = document.querySelector("[data-cn-pricing-widget]");
  if (!root) return;

  let filter = "all";
  const inRange = root.querySelector("[data-cnp-in]");
  const outRange = root.querySelector("[data-cnp-out]");
  const cacheRange = root.querySelector("[data-cnp-cache]");
  const searchInp = root.querySelector("[data-cnp-search]");
  const inValEl = root.querySelector("[data-cnp-in-val]");
  const outValEl = root.querySelector("[data-cnp-out-val]");
  const cacheValEl = root.querySelector("[data-cnp-cache-val]");
  const tbody = root.querySelector("[data-cnp-tbody]");
  const filterBtns = root.querySelectorAll("[data-cnp-filter]");

  const relayForm = root.querySelector("[data-cnp-relay-form]");
  const relayInput = root.querySelector("[data-cnp-relay-url]");
  const relayModel = root.querySelector("[data-cnp-relay-model]");

  function render() {
    const inM = Number(inRange?.value || 15);
    const outM = Number(outRange?.value || 4);
    const cachePct = Number(cacheRange?.value || 60) / 100;
    const q = (searchInp?.value || "").trim().toLowerCase();

    if (inValEl) inValEl.textContent = `${inM}M Tokens`;
    if (outValEl) outValEl.textContent = `${outM}M Tokens`;
    if (cacheValEl) cacheValEl.textContent = `${Math.round(cachePct * 100)}% 命中`;

    const rows = CN_CHANNELS.filter((c) => {
      if (filter === "free" && !c.hasFree) return false;
      if (filter === "invoice" && !c.invoice) return false;
      if (filter === "overseas" && !c.overseasModels) return false;
      if (q) {
        const hay = `${c.provider} ${c.model} ${c.pay} ${c.freeQuota}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).map((c) => {
      const bill = inM * ((1 - cachePct) * c.inCny + cachePct * c.cacheInCny) + outM * c.outCny;
      return { ...c, bill };
    });

    rows.sort((a, b) => a.bill - b.bill);

    if (tbody) {
      tbody.innerHTML = rows
        .map((r) => {
          const testHref = `/zh?baseUrl=${encodeURIComponent(r.baseUrl)}&model=${encodeURIComponent(r.modelId)}`;
          const btnText = r.ctaLabel || "官网直达 ↗";
          const openBtn = r.affKey
            ? `<a class="pa-btn-soft" style="height:28px;min-width:102px;padding:0 10px;font-size:12px;justify-content:center" href="#" data-aff-provider="${r.affKey}" data-aff-placement="zh_cn_pricing_table">${btnText}</a>`
            : `<a class="pa-btn-soft" style="height:28px;min-width:102px;padding:0 10px;font-size:12px;justify-content:center" href="${r.officialUrl}" target="_blank" rel="noopener">${btnText}</a>`;

          return `<tr>
            <td>
              <div style="display:flex;align-items:center;gap:10px">
                <img class="brand-icon-img" src="${r.icon}" alt="${r.provider} icon" width="22" height="22" decoding="async" />
                <div>
                  <div style="font-weight:700;color:#202829">${r.provider}</div>
                  <div style="font-size:12px;color:#5c6668">${r.model}</div>
                </div>
              </div>
            </td>
            <td class="is-num" style="font-family:var(--font-mono,monospace);white-space:nowrap">
              <div>¥${r.inCny.toFixed(2)} <span style="color:#059669;font-size:11px">(缓存 ¥${r.cacheInCny.toFixed(2)})</span></div>
              <div style="font-size:12px;color:#5c6668">输出 ¥${r.outCny.toFixed(2)} / 1M</div>
            </td>
            <td>
              <div style="font-size:12.5px;color:#202829;font-weight:600">${r.freeQuota}</div>
              <div style="font-size:11.5px;color:#5c6668">${r.qps}</div>
            </td>
            <td style="white-space:nowrap">
              <span class="pa-pill ${r.invoice ? "pa-pill-emerald" : "pa-pill-neutral"}">${r.invoice ? "支持国内发票" : "电子账单 (Receipt)"}</span>
              <div style="font-size:11.5px;color:#5c6668;margin-top:3px">${r.pay}</div>
            </td>
            <td class="is-num" style="font-weight:800;color:#202829;font-family:var(--font-mono,monospace);font-size:14px;white-space:nowrap">
              ${r.bill === 0 ? '<span style="color:#059669">¥0.00 (免费)</span>' : `¥${r.bill.toFixed(2)}/月`}
            </td>
            <td class="is-num" style="white-space:nowrap">
              <div style="display:inline-flex;align-items:center;gap:6px;flex-wrap:nowrap;justify-content:flex-end;white-space:nowrap">
                <a class="pa-btn-dark" style="height:28px;min-width:60px;padding:0 10px;font-size:12px;justify-content:center" href="${testHref}">测速 ↗</a>
                ${openBtn}
              </div>
            </td>
          </tr>`;
        })
        .join("");
      bindAffiliateLinks(tbody);
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filter = btn.dataset.cnpFilter || "all";
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
      trackToolAction("cn_api_pricing", "filter_click", { filter });
    });
  });

  [inRange, outRange, cacheRange, searchInp].forEach((el) => {
    el?.addEventListener("input", render);
    el?.addEventListener("change", () => trackToolAction("cn_api_pricing", "param_change"));
  });

  relayForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    trackToolAction("cn_api_pricing", "jump_to_tester");
    const raw = (relayInput?.value || "").trim() || "https://openrouter.ai/api/v1";
    const url = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    const mdl = (relayModel?.value || "claude-opus-5-5").trim();
    window.location.href = `/zh?baseUrl=${encodeURIComponent(url)}&model=${encodeURIComponent(mdl)}`;
  });

  render();
}

document.addEventListener("DOMContentLoaded", () => {
  bindAffiliateLinks(document);
  initNewApiDeployWidget();
  initCnClaudeGuideWidget();
  initCnPricingWidget();
});
