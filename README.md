# API Latency Test — OpenAI & Compatible API Tester, TTFT Benchmark & MCP Server

**Live Web Workbench (Free, No Login, Zero Key Storage):** [https://apilatencytest.com](https://apilatencytest.com)

Returning `HTTP 200` does not mean an LLM gateway is ready for production. Third-party relays, reverse proxies, and self-hosted inference servers frequently pass a basic `curl` ping while buffering Server-Sent Events (`stream: true`) until completion, dropping `usage` or `finish_reason` fields that break typed SDKs, stalling for seconds before the first token, or silently routing requests to smaller fallback models.

**API Latency Test** lets you verify any official OpenAI endpoint or OpenAI-compatible gateway (`OpenRouter`, `LiteLLM`, `vLLM`, `SGLang`, `Ollama`, `Groq`, `DeepSeek`, `Gemini`, `Azure`, or custom NewAPI/OneAPI proxies) directly in your browser in under 10 seconds.

---

## Core Diagnostic Tools & Guides

- **[OpenAI API Tester & Compatibility Checker](https://apilatencytest.com/)** — One-click check for `GET /v1/models`, synchronous `POST /v1/chat/completions`, `stream: true` SSE delivery, quality score, and model-family QA consistency.
- **[OpenAI-Compatible API Checker](https://apilatencytest.com/openai-compatible-api-checker)** — Validate third-party gateway JSON schema, delta chunks, and `[DONE]` termination before switching production `base_url`.
- **[OpenAI API Latency Test](https://apilatencytest.com/openai-api-latency-test)** — Compare non-streaming completion time against live streaming responsiveness.
- **[Online TTFT & Streaming Speed Test](https://apilatencytest.com/ttft-test)** — Measure exact Time to First Token (ms) and output throughput (`Tokens/sec`).
- **[Concurrent API Load & Rate-Limit Benchmark](https://apilatencytest.com/load-test)** — Measure `P50` / `P95` / `P99` TTFT, aggregate RPS, and `429` throttling thresholds under 1–20 parallel streams.
- **[OpenAI API Key & Endpoint Validator](https://apilatencytest.com/openai-api-validator)** — Isolate `401`, `403`, `404`, and `429` failures without Postman scripts.
- **[API Relay Quality Test](https://apilatencytest.com/api-relay-test)** — Catch empty `200 OK` replies, proxy buffering, and silent model downgrades.
- **[How to Test Any OpenAI-Compatible API](https://apilatencytest.com/guides/test-openai-compatible-api)** — Step-by-step `/v1/models`, sync JSON, and SSE streaming verification checklist.
- **[OpenAI Base URL Reference List](https://apilatencytest.com/guides/openai-api-base-url)** — Copy-paste `/v1` API roots for 12+ LLM providers with one-click live connectivity testing.
- **[Fix OpenAI Streaming Not Working](https://apilatencytest.com/guides/openai-streaming-not-working)** — Nginx, Cloudflare, FastAPI, and Next.js unbuffered SSE headers (`X-Accel-Buffering: no`, `no-transform`, `proxy_read_timeout`).
- **[AI API Relay Pricing Comparison](https://apilatencytest.com/pricing)** & **[Uptime / Latency Leaderboard](https://apilatencytest.com/leaderboard)** — Stratified input/output rates per 1M tokens across GPT-6.3 Astra, GPT-6.2 Sol, Claude 5.5, Gemini 4, DeepSeek V4 Pro, Grok 4.7, and Qwen 4 Max.

---

## Verified API Directories & Agent Protocol Tools

- **[Free LLM API Providers & OpenRouter `:free` Models Directory](https://apilatencytest.com/free-llm-api)** — Filter 12 verified no-credit-card LLM API tiers (Google AI Studio, Groq, Cerebras, NVIDIA NIM, Cloudflare Workers AI, GitHub Models, Mistral, Z.ai, OpenRouter `:free`) by RPM/RPD limits, commercial rights, and zero data training, plus a live `429` probe.
- **[Online Remote MCP Inspector & Server Directory](https://apilatencytest.com/mcp-inspector)** — Test Streamable-HTTP and SSE remote MCP servers directly in your browser (zero `npx` CLI, zero login) to verify handshake latency, OAuth 2.1 headers, and `tools/list` schemas.
- **[Claude Code Router Config Generator & Anthropic `/v1/messages` Tester](https://apilatencytest.com/tools/claude-code-router)** — Generate conflict-free `.zshrc`, `.claude/settings.local.json` (`ANTHROPIC_API_KEY=""`), PowerShell, and `claude-code-router` configs, and test Anthropic `/v1/messages` SSE streaming live.
- **[Claude Code Pricing & 5-Hour Quota Calculator](https://apilatencytest.com/calculators/claude-code-pricing)** — Compare Claude Pro (`$20`), Max 5x (`$100`), Max 20x (`$200`), Direct Anthropic cached API, and hybrid open-weight subagent routing.
- **[LiteLLM Alternatives & Verified LLM Gateway Directory](https://apilatencytest.com/directory/llm-gateways)** — Filter 12 Go/Rust (`<1.5 ms` P99), Python, and managed edge AI gateways (Cloudflare AI Gateway, Bifrost, Portkey, Helicone, TensorZero, Kong, 9RouterX, LiteLLM) by proxy overhead and 0% markup.

---

## LLM Price Radar, Live Upstream Status & Cost Calculators

### Live API Status & `429` / `529` Outage Monitors
- **[Gemini API Status & `429 RESOURCE_EXHAUSTED` Checker](https://apilatencytest.com/status/gemini)** — Live Vertex AI vs Google AI Studio reachability probe, quota diagnostics, and failover `base_url` matrix.
- **[OpenAI API Status & Streaming Latency Monitor](https://apilatencytest.com/status/openai)** — Real-time `api.openai.com/v1` probe, SSE stall diagnostics, and Azure / compatible failover routes.
- **[OpenRouter Status, Upstream Provider Health & `502`/`429` Checker](https://apilatencytest.com/status/openrouter)** — Live gateway latency check plus direct 0%-fee provider bypass endpoints.

### Frontier & Open-Weight Model API Pricing Matrices
- **[Qwen 4 API Pricing & Provider Latency Matrix](https://apilatencytest.com/models/qwen-4)** — Compare landed input/output & cache rates across Alibaba Model Studio, DeepInfra, Fireworks, Together AI, and OpenRouter.
- **[GLM 6 API Pricing, Coding Benchmarks & Hosting Providers](https://apilatencytest.com/models/glm-6)** — Direct Z.ai vs zero-markup inference cloud pricing and OpenAI-compatible `base_url` setup.
- **[Fable 5.1 API Pricing, Prompt Cache Math & Throughput](https://apilatencytest.com/models/fable-5-1)** — Effective 1M-token cost breakdown across cached vs uncached agentic coding loops.

### Side-by-Side Cost Showdowns & Subscription Break-Even Calculators
- **[AI Coding Plan vs BYOK API Cost Calculator](https://apilatencytest.com/calculators/ai-coding-plan-calculator)** — Interactive monthly cost calculator across Cursor (`$8` / `$30` / `$100` / `$200` + overage), Claude Code Pro & Max (`$20` / `$100` / `$200`), Windsurf Pro, and 0%-markup BYOK API keys.
- **[0%-Fee OpenRouter Alternatives Comparison](https://apilatencytest.com/compare/openrouter-alternatives)** — Side-by-side fee audit eliminating the 5.5% credit top-up fee across Cloudflare AI Gateway, LiteLLM, DeepInfra, Fireworks, and Together AI.
- **[Claude Sonnet 5 vs Opus 4.8 API Cost & Speed Comparison](https://apilatencytest.com/compare/sonnet-5-vs-opus-4-8)** — 80/20 agent routing savings calculator and 10-step loop latency comparison.
- **[Fable 5.1 vs Claude Opus 5.5 API Pricing & Coding ROI](https://apilatencytest.com/compare/fable-5-1-vs-opus-5-5)** — `$8/$40` vs `$15/$75` frontier tier cost math under real prompt-cache hit rates.

### Machine-Readable Price Feed (JSON & Markdown)
- **JSON Feed:** [`https://apilatencytest.com/.well-known/llm-price-radar.json`](https://apilatencytest.com/.well-known/llm-price-radar.json)
- **LLM / Agent Reference Spec:** [`https://apilatencytest.com/llm-price-radar-api.md`](https://apilatencytest.com/llm-price-radar-api.md)

---

## Quick Copy-Paste `/v1` Base URL Table

| Provider / Engine | Exact `OPENAI_BASE_URL` | Path Note |
| :--- | :--- | :--- |
| **Official OpenAI** | `https://api.openai.com/v1` | Default in official Python & JS SDKs |
| **OpenRouter** | `https://openrouter.ai/api/v1` | Requires `/api/v1` prefix |
| **Google Gemini (OpenAI SDK)** | `https://generativelanguage.googleapis.com/v1beta/openai` | Official Gemini OpenAI-compatible root |
| **Groq Cloud** | `https://api.groq.com/openai/v1` | Requires `/openai/v1` subpath |
| **DeepSeek Official** | `https://api.deepseek.com/v1` | Also accepts `https://api.deepseek.com` |
| **Together AI** | `https://api.together.xyz/v1` | Uses `.xyz` domain |
| **Fireworks AI** | `https://api.fireworks.ai/inference/v1` | Requires `/inference/v1` segment |
| **Ollama (Local)** | `http://localhost:11434/v1` | Localhost unless tunneled |
| **vLLM / SGLang** | `http://<host>:8000/v1` | Standard OpenAI-compatible serving port |

---

## Connect via Remote MCP Server (`com.apilatencytest/checker`)

API Latency Test exposes a zero-install **Streamable HTTP Model Context Protocol (MCP)** endpoint at `https://apilatencytest.com/api/mcp` (published on the official MCP Registry as `com.apilatencytest/checker`):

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

**Available MCP Tools:**
1. `lookup_openai_base_url` — Fetch verified `/v1` roots and `OPENAI_BASE_URL` snippets for 13+ providers.
2. `probe_public_openai_endpoint` — Run an instant HTTPS `/models` reachability, latency (ms), and JSON vs HTML check on any public gateway.
3. `diagnose_streaming_error` — Get exact proxy/server fixes for buffered bursts, `stream disconnected before completion`, silent hangs, and `responses stream failed`.
4. `compare_llm_gateway_pricing` — Query stratified token pricing across flagship LLM families.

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

API keys entered in the live tester are used strictly in memory to execute your immediate probe and are never written to an account database, public leaderboard, or log archive. Always prefer temporary or low-quota test keys when evaluating third-party gateways.
