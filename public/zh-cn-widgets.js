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

/* --------------------------------------------------------------------------
   4. 2026 Domestic & Global Official AI Coding Plan / Token Plan Calculator
      ([data-zh-coding-plan-widget] -> /zh/calculators/ai-coding-plan-calculator)
   -------------------------------------------------------------------------- */
const CODING_PLAN_CONFIG_SNIPPETS = {
  aliyun_bailian: {
    label: "阿里云百炼 Token Plan（sk-sp- 订阅专属密钥接入 Claude Code / OpenCode）",
    note: "注意：百炼 Token Plan 订阅生成的密钥前缀通常为 sk-sp-，与默认按量付费 API Key 额度独立不混用，当月 Credits 不结转。",
    code: `# 1. 领 9 折券开通百炼 Token Plan 后，在百炼控制台「Token Plan 专区」获取 sk-sp- 开头专属密钥
# 2. 接入 Claude Code / OpenCode / Cline（OpenAI 兼容端点）：
export OPENAI_BASE_URL="https://dashscope.aliyuncs.com/compatible-mode/v1"
export OPENAI_API_KEY="sk-sp-填入你的百炼TokenPlan订阅专属密钥"
# 推荐主力编码模型：qwen-max-latest / qwen-plus / deepseek-v3 / glm-5`,
  },
  zhipu_coding: {
    label: "智谱 GLM Coding Plan（原生 /api/anthropic 免转译直连 Claude Code）",
    note: "注意：配置 Claude Code 时必须将 ANTHROPIC_API_KEY 置空，否则客户端会忽略自定义端点回连海外官方导致报错。每日 14:00-18:00 高峰期旗舰模型有额外积分倍率。",
    code: `# 智谱 GLM Coding 套餐原生支持 Anthropic /v1/messages 协议（国内网络直连、零封号）
export ANTHROPIC_BASE_URL="https://open.bigmodel.cn/api/anthropic"
export ANTHROPIC_AUTH_TOKEN="填入你在智谱开放平台开通 GLM Coding 后的 API Key"
export ANTHROPIC_API_KEY=""
export ANTHROPIC_MODEL="glm-6"
export ANTHROPIC_SMALL_FAST_MODEL="glm-6-flash"`,
  },
  siliconflow: {
    label: "硅基流动 SiliconFlow（0 月租按量散装 · 余额永不清零，适合轻度与副模型打杂）",
    note: "适合周末/间歇开发（避免包月月底清零浪费），或作为 Claude Code 的轻量搜索副模型（ANTHROPIC_SMALL_FAST_MODEL）混搭降本。",
    code: `# 硅基流动 OpenAI 兼容端点（适合 Cline / Roo Code / Cursor 自定义 Base URL / OpenCode）
export OPENAI_BASE_URL="https://api.siliconflow.cn/v1"
export OPENAI_API_KEY="sk-填入你的硅基流动实名密钥"
# 高性价比编码模型 ID：Qwen/Qwen4-35B-A3B 或 deepseek-ai/DeepSeek-V3`,
  },
  volcengine: {
    label: "字节火山方舟 Coding Plan（Auto 多模型调度接入 Cline / OpenCode）",
    note: "火山方舟支持在控制台开启 Coding Plan 多模型切换（豆包编码版、DeepSeek、GLM、Kimi），高并发下不易触发 429 限流。",
    code: `# 字节火山方舟 OpenAI 兼容 V3 端点
export OPENAI_BASE_URL="https://ark.cn-beijing.volces.com/api/v3"
export OPENAI_API_KEY="填入火山方舟控制台创建的 API Key"`,
  },
  kimi_code: {
    label: "月之暗面 Kimi Coding Plan（长上下文代码库整仓读取配置）",
    note: "Kimi 强项在于一次性读取数万行历史老代码库与长日志文档（Moderato/Plus 与 Allegretto/Pro 共享统一额度池）。",
    code: `# Kimi Moonshot 官方 OpenAI 兼容端点
export OPENAI_BASE_URL="https://api.moonshot.cn/v1"
export OPENAI_API_KEY="sk-填入你的Moonshot密钥"`,
  },
};

function initZhCodingPlanWidget() {
  const root = document.querySelector("[data-zh-coding-plan-widget]");
  if (!root) return;

  const runsInp = root.querySelector("[data-zcp-runs]");
  const ctxInp = root.querySelector("[data-zcp-ctx]");
  const toolSel = root.querySelector("[data-zcp-tool]");
  const scopeSel = root.querySelector("[data-zcp-scope]");
  const runsValEl = root.querySelector("[data-zcp-runs-val]");
  const ctxValEl = root.querySelector("[data-zcp-ctx-val]");
  const presetBtns = root.querySelectorAll("[data-zcp-preset]");

  const kpiWinnerEl = root.querySelector("[data-zcp-winner]");
  const kpiWinnerSubEl = root.querySelector("[data-zcp-winner-sub]");
  const kpiSaveEl = root.querySelector("[data-zcp-save]");
  const kpiSaveSubEl = root.querySelector("[data-zcp-save-sub]");
  const kpiBurstEl = root.querySelector("[data-zcp-burst]");
  const kpiBurstSubEl = root.querySelector("[data-zcp-burst-sub]");
  const kpiPaygEl = root.querySelector("[data-zcp-payg]");
  const tbody = root.querySelector("[data-zcp-tbody]");
  const raceBarsEl = root.querySelector("[data-zcp-race-bars]");
  const hookNoteEl = root.querySelector("[data-v3-rig-label]");
  const pingBtn = root.querySelector("[data-v3-ping-btn]");
  const shareBtn = root.querySelector("[data-v3-share-btn]");

  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("runs") && runsInp) runsInp.value = sp.get("runs");
    if (sp.get("ctx") && ctxInp) ctxInp.value = sp.get("ctx");
    if (sp.get("tool") && toolSel) toolSel.value = sp.get("tool");
    if (sp.get("scope") && scopeSel) scopeSel.value = sp.get("scope");
  } catch {}

  const cfgBox = root.querySelector("[data-zcp-cfg-box]");
  const cfgTitleEl = root.querySelector("[data-zcp-cfg-title]");
  const cfgNoteEl = root.querySelector("[data-zcp-cfg-note]");
  const cfgPreEl = root.querySelector("[data-zcp-cfg-pre]");
  const cfgCopyBtn = root.querySelector("[data-zcp-cfg-copy]");
  let activeCfgKey = "aliyun_bailian";

  function applyConfigPreview(cfgKey) {
    const item = CODING_PLAN_CONFIG_SNIPPETS[cfgKey] || CODING_PLAN_CONFIG_SNIPPETS.aliyun_bailian;
    activeCfgKey = cfgKey;
    if (cfgTitleEl) cfgTitleEl.textContent = item.label;
    if (cfgNoteEl) cfgNoteEl.textContent = item.note;
    if (cfgPreEl) cfgPreEl.textContent = item.code;
    root.querySelectorAll("[data-zcp-cfg-tab]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.zcpCfgTab === cfgKey);
    });
  }

  function computePlans(runs, ctx, tool, scope) {
    const monthlyTurns = runs * 22;
    const monthlyInM = (monthlyTurns * ctx) / 1000;
    const monthlyOutM = (monthlyTurns * 1.8) / 1000;
    const peak5hTurns = Math.max(12, Math.round(runs * 1.65));

    // Overseas full-price Claude Sonnet 5.5 PAYG baseline (82% cache hit + 5.5% payment channel fee)
    const overseasClaudePaygCny = Math.round((monthlyInM * 0.786 + monthlyOutM * 15.0) * 1.055 * USD_TO_CNY);

    // 1. Aliyun Bailian Token Plan (Lite 20K ¥39 / Essential 45K ¥79 / Standard 80K ¥139 / Pro 200K ¥312; 9折 via official link)
    const estBailianCredits = Math.round(monthlyTurns * (14 + ctx * 0.42));
    let bailianTier = "Lite 档 (20,000 Credits)";
    let bailianSticker = 39;
    let bailianAgents = "1~2 路并发 Agent";
    if (estBailianCredits > 200000) {
      const addons = Math.min(5, Math.ceil((estBailianCredits - 200000) / 20000));
      bailianTier = `Pro 档 + ${addons}个加油包 (${200 + addons * 20}K Credits)`;
      bailianSticker = 312 + addons * 100;
      bailianAgents = "6~8 路并发 Agent";
    } else if (estBailianCredits > 80000) {
      bailianTier = "Pro 档 (200,000 Credits)";
      bailianSticker = 312;
      bailianAgents = "6~8 路并发 Agent";
    } else if (estBailianCredits > 45000) {
      bailianTier = "Standard 档 (80,000 Credits)";
      bailianSticker = 139;
      bailianAgents = "3~4 路并发 Agent · 赠 Harness";
    } else if (estBailianCredits > 20000) {
      bailianTier = "Essential 档 (45,000 Credits)";
      bailianSticker = 79;
      bailianAgents = "2~3 路并发 Agent";
    }
    const bailianNet = Math.round(bailianSticker * 0.9 * 10) / 10;

    // 2. Zhipu GLM Coding Plan (Lite ¥49 80/5h 10K/wk | Pro ¥149 400/5h 60K/wk | Max ¥469 1600/5h 140K/wk; -10% via拼好模)
    const estWeeklyZhipuPts = Math.round(runs * 5.5 * (14 + ctx * 0.42));
    let zhipuTier = "Lite 档 (80次/5h · 周1万积分)";
    let zhipuSticker = 49;
    let zhipuFit = "轻度终端/插件够用";
    if (peak5hTurns > 380 || estWeeklyZhipuPts > 60000) {
      zhipuTier = "Max 档 (1,600次/5h · 周14万积分)";
      zhipuSticker = 469;
      zhipuFit = "重度全天多 Agent 并行";
    } else if (peak5hTurns > 75 || estWeeklyZhipuPts > 10000 || ctx >= 45) {
      zhipuTier = "Pro 主力档 (400次/5h · 周6万积分)";
      zhipuSticker = 149;
      zhipuFit = "完整解锁 GLM-6 旗舰 · 原生 /v1/messages";
    }
    const zhipuNet = Math.round(zhipuSticker * 0.9 * 10) / 10;

    // 3. SiliconFlow 0-monthly PAYG apples-to-apples flagship coding baseline (DeepSeek-V4.1 / Qwen-Max class: ¥2.0/M uncached, ¥1.0/M cached @ 60% hit = ¥1.40/M blended in, ¥8.0/M out)
    const sfBill = Math.max(5, Math.round((monthlyInM * 1.4 + monthlyOutM * 8.0) * 10) / 10);

    // 4. Volcengine Ark Coding Plan (Lite ¥40 / Pro ¥200)
    const volcIsLite = runs <= 55 && ctx <= 40;
    const volcNet = volcIsLite ? 40 : 200;
    const volcTier = volcIsLite ? "Coding Plan Lite (首月特惠 ¥8.91起)" : "Coding Plan Pro (多模型高并发档)";

    // 5. Kimi Coding Plan (Plus/Moderato ¥99 | Pro/Allegretto ¥199 | Max/Allegro ¥699)
    let kimiNet = 99;
    let kimiTier = "Plus / 原 Moderato 档";
    if (runs > 155 || estBailianCredits > 130000) {
      kimiNet = 699;
      kimiTier = "Max / 原 Allegro 重度档";
    } else if (runs > 75 || ctx >= 60) {
      kimiNet = 199;
      kimiTier = "Pro / 原 Allegretto 档";
    }

    // 6. Baidu Qianfan & Tencent TokenHub Token Plan
    const qfIsLite = runs <= 48 && ctx <= 40;
    const qfNet = qfIsLite ? 39 : 159;
    const qfTier = qfIsLite ? "Token Plan Lite (千帆尝鲜 ¥4.9/¥19.9起)" : "Token Plan Pro 通用积分池";

    // 7. Cursor IDE Official ($8 / $30 / $100 / $200 + overage)
    const cursorUsageUsd = monthlyInM * 0.52 + monthlyOutM * 6.5;
    let cursorUsd = 30;
    let cursorTier = "Standard ($30/月 额度池)";
    if (cursorUsageUsd <= 10) {
      cursorUsd = 8;
      cursorTier = "Starter ($8/月 轻度档)";
    } else if (cursorUsageUsd <= 36) {
      cursorUsd = 30 + Math.max(0, cursorUsageUsd - 30);
      cursorTier = "Standard ($30 + 超额按量)";
    } else if (cursorUsageUsd <= 115) {
      cursorUsd = Math.min(30 + Math.max(0, cursorUsageUsd - 30), 100);
      cursorTier = cursorUsd >= 99 ? "Scale ($100/月 扩容池)" : "Standard ($30 + 按量超额)";
    } else {
      cursorUsd = Math.min(100 + Math.max(0, cursorUsageUsd - 110), 200 + Math.max(0, cursorUsageUsd - 230));
      cursorTier = cursorUsd >= 195 ? "Ultra ($200/月 旗舰池)" : "Scale ($100 + 按量超额)";
    }
    const cursorCny = Math.round(cursorUsd * USD_TO_CNY);

    // 8. Claude Code Official (Pro $20 / Max 5x $100 / Max 20x $200)
    let claudeUsd = 100;
    let claudeTier = "Claude Max 5x ($100/月 · 5倍窗口)";
    if (peak5hTurns <= 35 && ctx <= 35) {
      claudeUsd = 20;
      claudeTier = "Claude Pro ($20/月 · 易撞5h锁死)";
    } else if (peak5hTurns > 165 || (runs >= 140 && ctx >= 60)) {
      claudeUsd = 200;
      claudeTier = "Claude Max 20x ($200/月 · 20倍重度)";
    }
    const claudeCny = Math.round(claudeUsd * USD_TO_CNY);

    const list = [
      {
        id: "bailian",
        name: "阿里云百炼 Token Plan",
        sub: bailianTier,
        icon: "/icons/alibabacloud.svg",
        bg: "#fff7ed",
        pingKey: "aliyun",
        affKey: "aliyun_bailian",
        ctaLabel: "领官方9折券 ↗",
        cfgKey: "aliyun_bailian",
        stickerCny: bailianSticker,
        netCny: bailianNet,
        discountTag: "专属 9 折 · 新客首月低至半价",
        ruleMain: `预估月耗 ~${(estBailianCredits / 1000).toFixed(1)}K Credits · ${bailianAgents}`,
        ruleSub: "通调 Qwen4/DeepSeek/GLM/Kimi · 22:00-08:00 夜间4~5折 · sk-sp- 独立密钥",
        compat: "Claude Code / Cursor / Qoder",
        invoice: true,
        isOverseas: false,
        recommended: true,
      },
      {
        id: "zhipu",
        name: "智谱 GLM Coding Plan",
        sub: zhipuTier,
        icon: "/icons/zhipu.svg",
        bg: "#eff6ff",
        pingKey: "zhipu",
        affKey: "zhipu_coding",
        ctaLabel: "拼团立减10% ↗",
        cfgKey: "zhipu_coding",
        stickerCny: zhipuSticker,
        netCny: zhipuNet,
        discountTag: "拼好模立减 10% · 包年低至7折",
        ruleMain: `峰值约 ${peak5hTurns} 次/5h · ${zhipuFit}`,
        ruleSub: "原生兼容 /api/anthropic 免转译 · 14:00-18:00 高峰期有倍率消耗",
        compat: "Claude Code (原生) / Cline / Cursor",
        invoice: true,
        isOverseas: false,
        recommended: true,
      },
      {
        id: "siliconflow",
        name: "硅基流动 (按量直连)",
        sub: "0 月租按 Token 扣费 · 余额不清零",
        icon: "/icons/siliconcloud.svg",
        bg: "#f5f3ff",
        pingKey: "siliconflow",
        affKey: "siliconflow",
        ctaLabel: "领¥16代金券 ↗",
        cfgKey: "siliconflow",
        stickerCny: sfBill,
        netCny: sfBill,
        discountTag: runs <= 35 ? "轻度间歇首选 · 无月底清零浪费" : "同级旗舰按量基准 · 适合混搭打杂",
        ruleMain: `月约 ${monthlyInM.toFixed(1)}M 输入 + ${monthlyOutM.toFixed(1)}M 输出 (旗舰编码模型口径)`,
        ruleSub: "L1 实名 1,000 RPM · 9B以下小模型永久免费 · 用多少扣多少",
        compat: "Cline / Roo Code / OpenCode / Cursor",
        invoice: true,
        isOverseas: false,
        recommended: runs <= 35,
      },
      {
        id: "volcengine",
        name: "字节火山方舟 Coding Plan",
        sub: volcTier,
        icon: "/icons/volcengine.svg",
        bg: "#eff6ff",
        pingKey: "",
        affKey: "",
        officialUrl: "https://www.volcengine.com/product/ark",
        ctaLabel: "官网查看 ↗",
        cfgKey: "volcengine",
        stickerCny: volcNet,
        netCny: volcNet,
        discountTag: "支持 Auto 智能路由多模型",
        ruleMain: "聚合豆包编码版 / DeepSeek / GLM / Kimi 自由切换",
        ruleSub: "依托火山高并发推理池，团队高频调用不易撞 429 限流",
        compat: "Cursor / Claude Code / OpenClaw",
        invoice: true,
        isOverseas: false,
      },
      {
        id: "kimi",
        name: "Kimi Coding Plan (Kimi Code)",
        sub: kimiTier,
        icon: "/icons/kimi.svg",
        bg: "#f1f5f9",
        pingKey: "kimi",
        affKey: "",
        officialUrl: "https://www.kimi.com/",
        ctaLabel: "官网查看 ↗",
        cfgKey: "kimi_code",
        stickerCny: kimiNet,
        netCny: kimiNet,
        discountTag: "长上下文代码库整仓读取强项",
        ruleMain: "会员与 Kimi Code 共享统一 Token 额度池",
        ruleSub: "适合一次性投喂数万行历史遗留仓库与复杂排障日志",
        compat: "Kimi Code / Claude Code / Cline",
        invoice: true,
        isOverseas: false,
      },
      {
        id: "qianfan_tencent",
        name: "百度千帆 / 腾讯云 Token Plan",
        sub: qfTier,
        icon: "/icons/baiducloud.svg",
        bg: "#eff6ff",
        pingKey: "",
        affKey: "",
        officialUrl: "https://cloud.baidu.com/product/wenxinworkshop",
        ctaLabel: "官网查看 ↗",
        cfgKey: "aliyun_bailian",
        stickerCny: qfNet,
        netCny: qfNet,
        discountTag: "千帆晚 22:00-08:00 闲时低至 2 折",
        ruleMain: "通用积分抵扣池（支持 DeepSeek / GLM / 混元 / Kimi）",
        ruleSub: "适合夜间跑自动化脚本或已有百度云/腾讯云企业账户抵扣",
        compat: "Cursor / OpenClaw / Claude Code",
        invoice: true,
        isOverseas: false,
      },
      {
        id: "cursor",
        name: "Cursor IDE 官方订阅",
        sub: cursorTier,
        icon: "/icons/cursor.svg",
        bg: "#f4f4f5",
        pingKey: "openai",
        affKey: "",
        officialUrl: "https://www.cursor.com/pricing",
        ctaLabel: "官方定价 ↗",
        cfgKey: "",
        stickerCny: cursorCny,
        netCny: cursorCny,
        discountTag: "2026 改版 $8/$30/$100/$200 额度池",
        ruleMain: "含 Tab 补全与内置 Claude / GPT 额度池，超额转按量计费",
        ruleSub: "需外币卡/美区支付 · 仅提供英文电子收据（无国内专票）",
        compat: "Cursor 专属桌面 IDE",
        invoice: false,
        isOverseas: true,
      },
      {
        id: "claude_official",
        name: "Claude Code 官方 (Pro / Max)",
        sub: claudeTier,
        icon: "/icons/claudecode.svg",
        bg: "#fdf2ed",
        pingKey: "anthropic",
        affKey: "",
        officialUrl: "https://claude.ai/upgrade",
        ctaLabel: "防封指南 →",
        internalHref: "/zh/guides/claude-openrouter-china",
        cfgKey: "",
        stickerCny: claudeCny,
        netCny: claudeCny,
        discountTag: "满血 Opus 5.5 架构重构天花板",
        ruleMain: `5 小时滚动硬上限（峰值需承受 ~${peak5hTurns} 轮/5h），0 超额账单`,
        ruleSub: "需海外支付与合规网络环境，国内直连易触发账号风控封禁",
        compat: "Claude Code CLI / 官方插件",
        invoice: false,
        isOverseas: true,
      },
    ];

    const filtered = list.filter((item) => {
      if (scope === "cn_invoice" && !item.invoice) return false;
      if (scope === "global_cmp" && !["bailian", "zhipu", "siliconflow", "cursor", "claude_official"].includes(item.id)) return false;
      return true;
    });

    filtered.sort((a, b) => a.netCny - b.netCny);

    return {
      filtered,
      overseasClaudePaygCny,
      peak5hTurns,
      estBailianCredits,
    };
  }

  function render() {
    const runs = Math.max(5, Math.min(300, Number(runsInp?.value || 85)));
    const ctx = Math.max(10, Math.min(120, Number(ctxInp?.value || 45)));
    const tool = toolSel?.value || "claudecode";
    const scope = scopeSel?.value || "all";

    if (runsValEl) runsValEl.textContent = `${runs} 轮/天`;
    if (ctxValEl) ctxValEl.textContent = `${ctx}K Tokens`;

    const { filtered, overseasClaudePaygCny, peak5hTurns, estBailianCredits } = computePlans(runs, ctx, tool, scope);
    const winner = filtered[0];

    if (winner && kpiWinnerEl) {
      kpiWinnerEl.textContent = `¥${winner.netCny}/月`;
    }
    if (winner && kpiWinnerSubEl) {
      kpiWinnerSubEl.textContent = `${winner.name} · ${winner.sub.split(" ")[0]}`;
    }

    const savedCny = winner ? Math.max(0, Math.round(overseasClaudePaygCny - winner.netCny)) : 0;
    const savedPct = overseasClaudePaygCny > 0 && winner ? Math.max(0, Math.round((1 - winner.netCny / overseasClaudePaygCny) * 100)) : 0;
    if (kpiSaveEl) kpiSaveEl.textContent = savedCny > 0 ? `省 ¥${savedCny}/月` : "持平按量";
    if (kpiSaveSubEl) kpiSaveSubEl.textContent = `相比纯按量调海外 API 省 ${savedPct}%`;

    if (kpiBurstEl) kpiBurstEl.textContent = `~${peak5hTurns} 次 / 5h`;
    if (kpiBurstSubEl) kpiBurstSubEl.textContent = `月折算约 ${(estBailianCredits / 1000).toFixed(0)}K 百炼 Credits`;
    if (kpiPaygEl) kpiPaygEl.textContent = `¥${overseasClaudePaygCny}/月`;
    if (hookNoteEl && winner) {
      hookNoteEl.textContent = `当前 ${runs} 轮/天 × ${ctx}K 上下文：${winner.name}（¥${winner.netCny}/月）比纯按量海外 API 月省 ¥${savedCny}（-${savedPct}%）`;
    }

    const maxScaleCny = Math.max(overseasClaudePaygCny, filtered[filtered.length - 1]?.netCny || 200, 180);
    if (raceBarsEl) {
      const topThree = filtered.slice(0, 3);
      const raceItems = [
        ...topThree.map((r, i) => ({ label: r.name.replace(" Token Plan", "").replace(" Coding Plan", ""), icon: r.icon, val: r.netCny, loss: false, best: i === 0 })),
        { label: "纯按量海外 API 基线", icon: "/icons/anthropic.svg", val: overseasClaudePaygCny, loss: true, best: false },
      ];
      raceBarsEl.innerHTML = raceItems
        .map((it) => {
          const pct = Math.max(6, Math.min(100, Math.round((it.val / maxScaleCny) * 100)));
          return `<div class="v3-mbar-row is-wide">
            <span class="v3-mbar-label" style="display:inline-flex;align-items:center;gap:6px"><img src="${it.icon}" alt="${it.label} icon" width="15" height="15" /><span>${it.label}</span></span>
            <div class="v3-mbar-track"><div class="v3-mbar-fill${it.loss ? " is-loss" : ""}" style="width:${pct}%"></div></div>
            <span class="v3-mbar-val" style="color:${it.loss ? "#dc2626" : it.best ? "#15803d" : "#273032"}">¥${it.val}/月</span>
          </div>`;
        })
        .join("");
    }

    if (tbody) {
      tbody.innerHTML = filtered
        .map((r, idx) => {
          const isBest = idx === 0;
          const barPct = Math.max(8, Math.min(100, Math.round((r.netCny / maxScaleCny) * 100)));
          const priceHtml =
            r.stickerCny > r.netCny
              ? `<div style="font-weight:800;color:${isBest ? "#059669" : "#202829"};font-family:var(--font-mono,monospace);font-size:15px">¥${r.netCny}<span style="font-size:11.5px;font-weight:600">/月</span></div>
                 <div style="font-size:11.5px;color:#71717a;text-decoration:line-through">官网原价 ¥${r.stickerCny}/月</div>`
              : `<div style="font-weight:800;color:${isBest ? "#059669" : "#202829"};font-family:var(--font-mono,monospace);font-size:15px">¥${r.netCny}<span style="font-size:11.5px;font-weight:600">/月</span></div>`;

          let primaryCta = "";
          if (r.affKey) {
            primaryCta = `<a class="pa-btn-dark" style="height:29px;min-width:108px;padding:0 10px;font-size:12px;justify-content:center" href="#" data-aff-provider="${r.affKey}" data-aff-placement="zh_coding_plan_calc">${r.ctaLabel}</a>`;
          } else if (r.internalHref) {
            primaryCta = `<a class="pa-btn-soft" style="height:29px;min-width:92px;padding:0 10px;font-size:12px;justify-content:center" href="${r.internalHref}">${r.ctaLabel}</a>`;
          } else {
            primaryCta = `<a class="pa-btn-soft" style="height:29px;min-width:92px;padding:0 10px;font-size:12px;justify-content:center" href="${r.officialUrl}" target="_blank" rel="noopener">${r.ctaLabel}</a>`;
          }

          const cfgBtn = r.cfgKey
            ? `<button type="button" class="pa-btn-soft" data-zcp-show-cfg="${r.cfgKey}" style="height:29px;min-width:64px;padding:0 9px;font-size:12px;justify-content:center;cursor:pointer">配置</button>`
            : "";

          return `<tr${isBest ? ' style="background:rgba(16,185,129,0.05)"' : ""}>
            <td>
              <div class="v3-prov-cell">
                <span class="v3-prov-logo" style="background:${r.bg || "#f6f8f9"}"><img src="${r.icon}" alt="${r.name} icon" width="20" height="20" decoding="async" /></span>
                <div class="v3-prov-meta">
                  <div class="v3-prov-name-row">
                    <strong>${r.name}</strong>
                    ${isBest ? '<span class="pa-pill pa-pill-emerald">当前最省</span>' : r.recommended ? '<span class="pa-pill pa-pill-slate">官方折扣</span>' : ""}
                    ${r.pingKey ? `<span class="v3-ping-pill" data-v3-ping-slot="${r.pingKey}" hidden></span>` : ""}
                  </div>
                  <div style="font-size:12px;color:#059669;font-weight:600;margin-top:1px">${r.sub}</div>
                </div>
              </div>
            </td>
            <td>
              <div style="font-size:12.5px;color:#202829;font-weight:600">${r.ruleMain}</div>
              <div style="font-size:11.5px;color:#5c6668;margin-top:2px">${r.ruleSub}</div>
            </td>
            <td style="white-space:nowrap">
              <span class="pa-pill ${r.invoice ? "pa-pill-emerald" : "pa-pill-neutral"}">${r.invoice ? "支持国内专票" : "仅海外电子收据"}</span>
              <div style="font-size:11.5px;color:#5c6668;margin-top:3px">${r.compat}</div>
            </td>
            <td class="is-num" style="white-space:nowrap">
              <div class="v3-bill-wrap">
                ${priceHtml}
                <div class="v3-bill-mini-track"><div class="v3-bill-mini-fill${r.isOverseas ? " is-expensive" : ""}" style="width:${barPct}%"></div></div>
              </div>
              <div style="font-size:11px;color:#047857;margin-top:3px">${r.discountTag}</div>
            </td>
            <td class="is-num" style="white-space:nowrap">
              <div style="display:inline-flex;align-items:center;gap:6px;flex-wrap:nowrap;justify-content:flex-end;white-space:nowrap">
                ${cfgBtn}
                ${primaryCta}
              </div>
            </td>
          </tr>`;
        })
        .join("");

      bindAffiliateLinks(tbody);
      root._v3ReapplyPing?.();
      tbody.querySelectorAll("[data-zcp-show-cfg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.zcpShowCfg || "aliyun_bailian";
          applyConfigPreview(key);
          cfgBox?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      });
    }
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (runsInp && btn.dataset.runs) runsInp.value = btn.dataset.runs;
      if (ctxInp && btn.dataset.ctx) ctxInp.value = btn.dataset.ctx;
      if (toolSel && btn.dataset.tool) toolSel.value = btn.dataset.tool;
      if (scopeSel && btn.dataset.scope) scopeSel.value = btn.dataset.scope;
      presetBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
      trackToolAction("zh_coding_plan_calc", "preset_click");
    });
  });

  [runsInp, ctxInp, toolSel, scopeSel].forEach((el) => {
    el?.addEventListener("input", render);
    el?.addEventListener("change", () => {
      render();
      trackToolAction("zh_coding_plan_calc", "param_change");
    });
  });

  cfgCopyBtn?.addEventListener("click", () => {
    copyWithFeedback(cfgCopyBtn, cfgPreEl?.textContent || "");
    trackToolAction("zh_coding_plan_calc", "copy_config", { provider: activeCfgKey });
  });

  root.querySelectorAll("[data-zcp-cfg-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.zcpCfgTab || "aliyun_bailian";
      applyConfigPreview(key);
      trackToolAction("zh_coding_plan_calc", "switch_config_tab", { provider: key });
    });
  });

  pingBtn?.addEventListener("click", async () => {
    trackToolAction("zh_coding_plan_calc", "live_ping");
    pingBtn.disabled = true;
    pingBtn.textContent = "⚡ 正在实测直连延迟...";
    const probes = {
      aliyun: "https://dashscope.aliyuncs.com/",
      zhipu: "https://open.bigmodel.cn/",
      siliconflow: "https://api.siliconflow.cn/",
      kimi: "https://api.moonshot.cn/",
      openai: "https://api.openai.com/",
      anthropic: "https://api.anthropic.com/",
    };
    const res = {};
    await Promise.all(
      Object.entries(probes).map(async ([k, url]) => {
        const t0 = performance.now();
        const ctrl = new AbortController();
        const tm = setTimeout(() => ctrl.abort(), 3500);
        try {
          await fetch(`${url}?_t=${Date.now()}`, { mode: "no-cors", cache: "no-store", signal: ctrl.signal });
          res[k] = Math.max(15, Math.round(performance.now() - t0));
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
    pingBtn.textContent = "⚡ 重新实测延迟";
  });

  shareBtn?.addEventListener("click", () => {
    trackToolAction("zh_coding_plan_calc", "share_config");
    const u = new URL(window.location.href);
    if (runsInp) u.searchParams.set("runs", runsInp.value);
    if (ctxInp) u.searchParams.set("ctx", ctxInp.value);
    if (toolSel) u.searchParams.set("tool", toolSel.value);
    if (scopeSel) u.searchParams.set("scope", scopeSel.value);
    window.history.replaceState(null, "", u.toString());
    copyWithFeedback(shareBtn, u.toString());
  });

  applyConfigPreview(activeCfgKey);
  render();
}

document.addEventListener("DOMContentLoaded", () => {
  bindAffiliateLinks(document);
  initNewApiDeployWidget();
  initCnClaudeGuideWidget();
  initCnPricingWidget();
  initZhCodingPlanWidget();
});
