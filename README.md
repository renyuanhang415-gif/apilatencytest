# API Latency Test — OpenAI & LLM Gateway Tester, SSE & Prompt-Billing Audit & MCP Server

[![Verified Clean API & Unbuffered SSE](https://apilatencytest.com/verified-badge.svg)](https://apilatencytest.com)

- **Global Workbench (English · Free · No Login · Zero Key Storage):** [https://apilatencytest.com](https://apilatencytest.com)
- **中文开发者测速与官方包月比价工作台:** [https://apilatencytest.com/zh](https://apilatencytest.com/zh)
- **Remote MCP Server (`com.apilatencytest/checker`):** `https://apilatencytest.com/api/mcp`

Returning `HTTP 200` on a simple `curl` ping does not prove an LLM gateway is safe for production. Unverified relays, reverse proxies, and misconfigured self-hosted servers routinely fail under real agent workloads in four concrete ways:

| Failure Mode Caught by Live Audit | What Actually Happens Under the Hood | How `apilatencytest.com` Detects It |
| :--- | :--- | :--- |
| **Hidden Prompt-Token Inflation** | Reverse-engineered OAuth/cookie pools inject `1,500–4,200+` hidden system tokens before a 30-token user message, inflating billed `prompt_tokens` up to 100×. | Compares expected tokenized payload size against reported `usage.prompt_tokens` (`Prompt billing & injection audit`). |
| **Proxy / CDN SSE Buffering** | Nginx (`proxy_buffering on`) or Cloudflare buffers `stream: true` chunks and dumps the entire reply in 1–2 final frames, freezing IDE/chat UIs for 5–20s. | Separates network **TTFB**, true first-content **TTFT**, chunk count, and **ITL P95 / Max Stall** on a visual SSE waterfall. |
| **Silent Model Downgrade / Replay** | High-margin relays rewrite `claude-opus-5-5` or `gpt-6.3-astra` to a cheap mini model or serve cached answers to static benchmark questions. | Generates 4 per-run randomized dynamic probes (`CHK-XXXX` nonce echo, dynamic arithmetic, strict JSON, and array trace). |
| **2026 Agent Protocol Drops** | Gateways pass plain chat but drop `tool_calls`, ignore `response_format: { type: "json_schema" }`, or fail OpenAI `/v1/responses` streaming. | Optional 1-click compatibility probes for **Tool Calling**, **Strict JSON Schema**, and **`/v1/responses`**. |

---

## Core Diagnostic Workbenches & Troubleshooting Guides

- **[OpenAI API Tester & Compatibility Checker](https://apilatencytest.com/)** — Live browser audit for `GET /v1/models`, `POST /v1/chat/completions`, unbuffered `stream: true` SSE delivery, hidden token inflation, and randomized control probes.
- **[OpenAI-Compatible API Checker](https://apilatencytest.com/openai-compatible-api-checker)** — Verify third-party gateway JSON structure, delta chunks, and `[DONE]` termination before switching production `base_url`.
- **[OpenAI API Latency Test](https://apilatencytest.com/openai-api-latency-test)** & **[Online TTFT Test](https://apilatencytest.com/ttft-test)** — Benchmark exact Time to First Token (ms), inter-token latency (ITL P95), and decode throughput (`Tokens/sec`).
- **[Concurrent API Load & Rate-Limit Benchmark](https://apilatencytest.com/load-test)** — Stress-test `P50` / `P95` TTFT, aggregate TPS, and `429` throttling thresholds across parallel streams with randomized KV-cache-bypass prefixes.
- **[API Relay Quality & Anti-Spoofing Test](https://apilatencytest.com/api-relay-test)** — Catch empty `200 OK` responses, buffered fake streams, and silent model-tier downgrades.
- **[OpenAI API Key & Endpoint Validator](https://apilatencytest.com/openai-api-validator)** — Isolate `401`, `403`, `404`, and `429` configuration errors in seconds.
- **[OpenAI Base URL Reference List (14+ Providers)](https://apilatencytest.com/guides/openai-api-base-url)** — Copy-paste `/v1` roots with one-click live connectivity testing.
- **[Fix OpenAI Streaming Not Working](https://apilatencytest.com/guides/openai-streaming-not-working)** — Copy-paste Nginx (`proxy_buffering off`), Cloudflare, FastAPI, and Next.js unbuffered SSE configs.
- **[How to Test Any OpenAI-Compatible API](https://apilatencytest.com/guides/test-openai-compatible-api)** — 5-layer pre-production verification checklist.

---

## Verified Gateways, Agent Protocol Tools & Cost Calculators

- **[AI Coding Plan vs BYOK API Cost Calculator](https://apilatencytest.com/calculators/ai-coding-plan-calculator)** — Compare real monthly coding spend across Cursor (`$8` / `$30` / `$100` / `$200` + overage), Claude Code Pro & Max (`$20` / `$100` / `$200`), Windsurf, and 0%-markup BYOK API keys.
- **[Claude Code Pricing & 5-Hour Quota Calculator](https://apilatencytest.com/calculators/claude-code-pricing)** — Model 5-hour rolling window limits, parallel subagent fan-out (`1.5×–4.0×`), and 90% prompt-cache reads.
- **[Claude Code Router Config Generator & `/v1/messages` Tester](https://apilatencytest.com/tools/claude-code-router)** — Export conflict-free `.zshrc`, `.claude/settings.local.json` (`ANTHROPIC_API_KEY=""`), and PowerShell configs, and probe Anthropic `/v1/messages` streaming live.
- **[Online Remote MCP Inspector & Server Directory](https://apilatencytest.com/mcp-inspector)** & **[MCP Token Bloat Calculator](https://apilatencytest.com/tools/mcp-token-calculator)** — Inspect remote Streamable-HTTP/SSE `tools/list` schemas in your browser without `npx` or login, and quantify per-turn schema token overhead.
- **[Free LLM API Providers & OpenRouter `:free` Directory](https://apilatencytest.com/free-llm-api)** — Filter 12 no-credit-card free LLM API tiers by RPM/RPD, commercial license, and Zero Data Retention (ZDR), with a live `429` congestion probe.
- **[LiteLLM Alternatives & Verified LLM Gateway Directory](https://apilatencytest.com/directory/llm-gateways)** — Compare 12 Go/Rust (`<1.5 ms` P99), Python, and edge AI gateways (Cloudflare AI Gateway, Bifrost, Portkey, Helicone, TensorZero, Kong, LiteLLM).
- **[Qwen 4 VRAM & GGUF Offload Calculator](https://apilatencytest.com/calculators/qwen-4-vram-calculator)** & **[GPT-6.3 Astra 95% Cache Calculator](https://apilatencytest.com/models/gpt-6-3-astra)** — Hardware sizing and prompt-cache bill modeling, alongside **[Qwen 4 Pricing](https://apilatencytest.com/models/qwen-4)**, **[GLM 6 Pricing](https://apilatencytest.com/models/glm-6)**, **[0%-Fee OpenRouter Alternatives](https://apilatencytest.com/compare/openrouter-alternatives)**, and live **[OpenAI](https://apilatencytest.com/status/openai) / [Gemini](https://apilatencytest.com/status/gemini) / [OpenRouter](https://apilatencytest.com/status/openrouter)** status monitors.

---

## 中文开发者工具与官方算账矩阵 (Chinese Developer Suite)

面向国内独立开发者与研发团队的 100% 合规直连选型、防伪测速与成本核算工具集：

- **[AI API 中转站防伪与流式延迟检测台 (`/zh`)](https://apilatencytest.com/zh)** — 在线实测第三方接口是否存在上游隐藏提示词偷扣 Token（如单次暗塞 `+4,000` Token）、Nginx 整包伪流式缓冲或小模型冒充旗舰。
- **[2026 国内外官方 AI Coding Plan / Token Plan 包月比价计算器](https://apilatencytest.com/zh/calculators/ai-coding-plan-calculator)** — 同一代码库上下文口径对比 **阿里云百炼 Token Plan（`sk-sp-` 独立积分与晚间闲时折扣）**、**智谱 GLM Coding Plan（5 小时窗口与原生 `/api/anthropic`）**、**Kimi Coding Plan（Moderato / Allegretto）**、**字节火山方舟**、**百度千帆 / 腾讯云**、**硅基流动 0 月租按量基线** 与海外 **Cursor / Claude Max**，一键导出环境变量。
- **[国内直连大模型 API 人民币（¥ / 百万 Token）比价榜](https://apilatencytest.com/zh/cn-llm-api-pricing)** — 对比硅基流动、DeepSeek 官方、阿里云百炼、火山方舟、智谱开放平台与 OpenRouter 支付宝通道的缓存命中底价、QPS 并发上限与企业增值税专票支持。
- **[5 分钟自建私有 New-API 网关与防流式卡顿 Nginx 生成器](https://apilatencytest.com/zh/tools/new-api-deploy)** — 自动生成随机强密钥 `docker-compose.yml`、关闭缓冲的 `proxy_buffering off` 反代配置与边缘网关脚本。
- **[国内合规使用 Claude Code 与支付宝直充防封算账指南](https://apilatencytest.com/zh/guides/claude-openrouter-china)** — 核算第三方成品号封号沉没成本，对比支付宝扫码直充、国产官方 Coding 包月与团队私有网关路线。
- **[Claude Code 路由配置生成器 (`/zh/tools/claude-code-router`)](https://apilatencytest.com/zh/tools/claude-code-router)** · **[Qwen 4 本地显存计算器 (`/zh/calculators/qwen-4-vram-calculator`)](https://apilatencytest.com/zh/calculators/qwen-4-vram-calculator)** · **[免费大模型 API 汇总 (`/zh/free-llm-api`)](https://apilatencytest.com/zh/free-llm-api)** · **[在线 MCP 检测器 (`/zh/mcp-inspector`)](https://apilatencytest.com/zh/mcp-inspector)**

---

## Quick Copy-Paste `/v1` Base URL Table

| Provider / Engine | Exact `OPENAI_BASE_URL` | Path Note |
| :--- | :--- | :--- |
| **Official OpenAI** | `https://api.openai.com/v1` | Default in official Python & JS SDKs |
| **OpenRouter** | `https://openrouter.ai/api/v1` | Requires `/api/v1` prefix |
| **Google Gemini (OpenAI SDK)** | `https://generativelanguage.googleapis.com/v1beta/openai` | Official Gemini OpenAI-compatible root |
| **Groq Cloud** | `https://api.groq.com/openai/v1` | Requires `/openai/v1` subpath |
| **DeepSeek Official** | `https://api.deepseek.com/v1` | Supports automatic disk prompt cache |
| **Alibaba Cloud Bailian (CN)** | `https://dashscope.aliyuncs.com/compatible-mode/v1` | Use `sk-sp-` key for Token Plan |
| **Zhipu BigModel (Anthropic CLI)** | `https://open.bigmodel.cn/api/anthropic` | Native `/v1/messages` for Claude Code |
| **SiliconFlow (CN)** | `https://api.siliconflow.cn/v1` | OpenAI-compatible `/v1` root |
| **Together AI** | `https://api.together.xyz/v1` | Uses `.xyz` domain |
| **Fireworks AI** | `https://api.fireworks.ai/inference/v1` | Requires `/inference/v1` segment |
| **Ollama (Local)** | `http://localhost:11434/v1` | Localhost unless tunneled |
| **vLLM / SGLang** | `http://<host>:8000/v1` | Standard OpenAI-compatible serving port |

---

## Embed the "Verified Clean API" Badge in Your Gateway Docs or README

If you operate a legitimate AI gateway, inference cloud, or open-source proxy that passes all integrity checks on [apilatencytest.com](https://apilatencytest.com) (**1:1 clean prompt token billing**, **unbuffered SSE streaming**, and **4/4 dynamic control probes**), click **Verified Badge** on your live report or embed:

```markdown
[![Verified Clean Token Billing & Unbuffered SSE on API Latency Test](https://apilatencytest.com/verified-badge.svg)](https://apilatencytest.com/?baseUrl=https%3A%2F%2Fyour-gateway.example.com%2Fv1)
```

---

## Connect via Remote MCP Server (`com.apilatencytest/checker`)

API Latency Test exposes a zero-install **Streamable HTTP Model Context Protocol (MCP)** endpoint at `https://apilatencytest.com/api/mcp`:

```json
{
  "mcpServers": {
    "api-latency-test": {
      "type": "streamable-http",
      "url": "https://apilatencytest.com/api/mcp"
    }
  }
}
```

**Available MCP Tools:** `lookup_openai_base_url`, `probe_public_openai_endpoint`, `diagnose_streaming_error`, `compare_llm_gateway_pricing`.
**Open Machine-Readable Feed:** [`https://apilatencytest.com/.well-known/llm-price-radar.json`](https://apilatencytest.com/.well-known/llm-price-radar.json)

---

## Self-Hosting Locally

Requires Node.js 18+ (zero external runtime npm dependencies):

```bash
git clone https://github.com/renyuanhang415-gif/apilatencytest.git
cd apilatencytest
npm start
# Open http://localhost:3000
```

## Privacy & Security

API keys entered in the live tester are held strictly in memory for the duration of your immediate probe and are never written to any database, public leaderboard, or log archive. Always use low-quota or temporary test keys when auditing third-party endpoints.
