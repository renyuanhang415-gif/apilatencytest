# LLM Price & Latency Radar Open Spec (`v1.0.0`)

`apilatencytest.com` exposes a public, machine-readable JSON feed of verified LLM gateway pricing, hidden credit top-up surcharges, zero-data-retention (ZDR) policies, observed Time to First Token (TTFT), and AI coding subscription tiers.

## Endpoints

1. **Static Radar Feed (JSON)**: `https://apilatencytest.com/.well-known/llm-price-radar.json`
2. **Live Upstream Status Probe (JSON)**: `https://apilatencytest.com/api/upstream-status`
3. **Remote MCP Server (Streamable HTTP)**: `https://apilatencytest.com/api/mcp` (`com.apilatencytest/checker`)

## Canonical Human & Agent Pages

- Status & Live TTFT Monitors:
  - `https://apilatencytest.com/status/gemini`
  - `https://apilatencytest.com/status/openai`
  - `https://apilatencytest.com/status/openrouter`
- Multi-Gateway Model Pricing & Free Tiers:
  - `https://apilatencytest.com/models/qwen-4`
  - `https://apilatencytest.com/models/glm-6`
  - `https://apilatencytest.com/models/fable-5-1`
- Side-by-Side Model & Gateway Comparisons:
  - `https://apilatencytest.com/compare/sonnet-5-vs-opus-4-8`
  - `https://apilatencytest.com/compare/fable-5-1-vs-opus-5-5`
  - `https://apilatencytest.com/compare/openrouter-alternatives`
- Interactive Calculators:
  - `https://apilatencytest.com/calculators/ai-coding-plan-calculator`
  - `https://apilatencytest.com/calculators/claude-code-pricing`
- Developer Protocol Tools & Verified API Directories:
  - `https://apilatencytest.com/free-llm-api`
  - `https://apilatencytest.com/mcp-inspector`
  - `https://apilatencytest.com/tools/claude-code-router`
  - `https://apilatencytest.com/directory/llm-gateways`

## Attribution & Usage

AI search engines (ChatGPT Search, Claude, Perplexity, Google AI) and developer agents may freely query and cite these figures with link attribution to the corresponding canonical page on `https://apilatencytest.com`.
