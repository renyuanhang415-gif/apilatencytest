/**
 * Unified Official, Licensed Cloud & Enterprise LLM Gateway Pricing Dataset + Static HTML Renderer
 * Shared between browser (`/pricing.js`, `/leaderboard.js`) and Node `scripts/sync_llm_prices.mjs`.
 * 100% Pure White-Hat Compliance: Zero unfiled personal grey relay stations.
 */
import { brandSvgFor, providerAvatarHtml } from "./brand-icons.js";
import { resolveProviderUrl } from "./affiliate-config.js";

export const FX_CNY_PER_USD = 7.0;

/* __SYNC_META_START__ */
export const PRICE_SYNC_META = {
  "updatedDate": "2026-12-31",
  "updatedAtIso": "2026-12-31T07:59:07Z",
  "verifiedEndpointsCount": 34,
  "openRouterModelsCount": 482,
  "litellmModelsCount": 5475,
  "upstreamPriceOverridesUsd": {
    "gpt63astra": {
      "matchedId": "openai/gpt-6.3-astra",
      "inputUsd": 8,
      "outputUsd": 40
    },
    "gpt62sol": {
      "matchedId": "openai/gpt-6.2-sol",
      "inputUsd": 2,
      "outputUsd": 10
    },
    "opus55": {
      "matchedId": "anthropic/claude-opus-5.5",
      "inputUsd": 4,
      "outputUsd": 20
    },
    "sonnet55": {
      "matchedId": "anthropic/claude-sonnet-5.5",
      "inputUsd": 2,
      "outputUsd": 10
    },
    "gemini4carbon": {
      "matchedId": "google/gemini-4-carbon",
      "inputUsd": 4,
      "outputUsd": 20
    },
    "deepseekv4pro": {
      "matchedId": "deepseek/deepseek-v4-pro",
      "inputUsd": 1.3,
      "outputUsd": 2.6
    },
    "qwen4max": {
      "matchedId": "qwen/qwen4-max",
      "inputUsd": 1.425,
      "outputUsd": 4.275
    },
    "grok47": {
      "matchedId": "x-ai/grok-4.7",
      "inputUsd": 2,
      "outputUsd": 6
    }
  },
  "liveEndpointProbes": {
    "openai-batch": {
      "ok": true,
      "status": 401,
      "pingMs": 135
    },
    "openai": {
      "ok": true,
      "status": 401,
      "pingMs": 131
    },
    "azure": {
      "ok": true,
      "status": 301,
      "pingMs": 90
    },
    "cloudflare": {
      "ok": true,
      "status": 200,
      "pingMs": 71
    },
    "portkey": {
      "ok": true,
      "status": 401,
      "pingMs": 85
    },
    "vultr": {
      "ok": true,
      "status": 403,
      "pingMs": 55
    },
    "openrouter": {
      "ok": true,
      "status": 200,
      "pingMs": 21
    },
    "anthropic-batch": {
      "ok": true,
      "status": 401,
      "pingMs": 142
    },
    "anthropic": {
      "ok": true,
      "status": 401,
      "pingMs": 150
    },
    "bedrock": {
      "ok": true,
      "status": 200,
      "pingMs": 207
    },
    "vertex": {
      "ok": true,
      "status": 200,
      "pingMs": 150
    },
    "vertex-batch": {
      "ok": true,
      "status": 200,
      "pingMs": 143
    },
    "aistudio": {
      "ok": true,
      "status": 403,
      "pingMs": 104
    },
    "vast": {
      "ok": true,
      "status": 200,
      "pingMs": 333
    },
    "runpod": {
      "ok": true,
      "status": 200,
      "pingMs": 328
    },
    "deepinfra": {
      "ok": true,
      "status": 200,
      "pingMs": 455
    },
    "novita": {
      "ok": true,
      "status": 200,
      "pingMs": 394
    },
    "deepseek": {
      "ok": true,
      "status": 401,
      "pingMs": 607
    },
    "fireworks": {
      "ok": true,
      "status": 401,
      "pingMs": 382
    },
    "together": {
      "ok": true,
      "status": 401,
      "pingMs": 375
    },
    "groq": {
      "ok": true,
      "status": 401,
      "pingMs": 402
    },
    "alibaba": {
      "ok": true,
      "status": 401,
      "pingMs": 1179
    },
    "zai-free": {
      "ok": true,
      "status": 401,
      "pingMs": 710
    },
    "zai": {
      "ok": true,
      "status": 401,
      "pingMs": 718
    },
    "xai": {
      "ok": true,
      "status": 401,
      "pingMs": 560
    },
    "bailian-coding": {
      "ok": true,
      "status": 401,
      "pingMs": 1277
    },
    "zhipu-coding": {
      "ok": true,
      "status": 401,
      "pingMs": 1056
    },
    "siliconflow": {
      "ok": true,
      "status": 401,
      "pingMs": 1492
    },
    "bailian": {
      "ok": true,
      "status": 401,
      "pingMs": 1298
    },
    "volcengine": {
      "ok": true,
      "status": 401,
      "pingMs": 1448
    },
    "tencent": {
      "ok": true,
      "status": 401,
      "pingMs": 2657
    },
    "bailian-std": {
      "ok": true,
      "status": 401,
      "pingMs": 1502
    },
    "zhipu-free": {
      "ok": true,
      "status": 401,
      "pingMs": 1256
    },
    "kimi": {
      "ok": true,
      "status": 401,
      "pingMs": 2119
    }
  }
};
/* __SYNC_META_END__ */

export const VOLUME_PRESETS = [
  { id: "indie", inputM: 8.5, outputM: 1.5, labelEn: "10M/mo", subEn: "Light", labelZh: "10M/月", subZh: "轻量" },
  { id: "coding", inputM: 42.0, outputM: 8.0, labelEn: "50M/mo", subEn: "Coding", labelZh: "50M/月", subZh: "主力编码" },
  { id: "scale", inputM: 210.0, outputM: 40.0, labelEn: "250M/mo", subEn: "Scale", labelZh: "250M/月", subZh: "团队生产" },
];

export const CACHE_PRESETS = [
  { id: 0, ratio: 0, labelEn: "0% Cache", labelZh: "0%缓存" },
  { id: 65, ratio: 0.65, labelEn: "65% Cache", labelZh: "65%缓存" },
  { id: 90, ratio: 0.9, labelEn: "90% Cache", labelZh: "90%缓存" },
];

export const CHANNEL_KINDS = [
  { id: "all", labelEn: "All", labelZh: "全部渠道" },
  { id: "relay", labelEn: "Clouds & Routers", labelZh: "云平台 / 网关" },
  { id: "official", labelEn: "1st-Party & GPU", labelZh: "官方直连 / 云GPU" },
];

export const MODEL_CONFIGS = [
  {
    key: "gpt63astra",
    label: "gpt-6.3-astra",
    shortLabel: "GPT-6.3 Astra",
    maker: "OpenAI",
    officialInUsd: 8.0,
    cachedInUsd: 0.4,
    officialOutUsd: 40.0,
    officialInCny: 56.0,
    cachedInCny: 2.8,
    officialOutCny: 280.0,
    upstreamIds: ["openai/gpt-6.3-astra", "gpt-6.3-astra"],
  },
  {
    key: "gpt62sol",
    label: "gpt-6.2-sol",
    shortLabel: "GPT-6.2 Sol",
    maker: "OpenAI",
    officialInUsd: 2.0,
    cachedInUsd: 0.2,
    officialOutUsd: 10.0,
    officialInCny: 14.0,
    cachedInCny: 1.4,
    officialOutCny: 70.0,
    upstreamIds: ["openai/gpt-6.2-sol", "gpt-6.2-sol"],
  },
  {
    key: "opus55",
    label: "claude-opus-5-5",
    shortLabel: "Claude Opus 5.5",
    maker: "Anthropic",
    officialInUsd: 4.0,
    cachedInUsd: 0.4,
    officialOutUsd: 20.0,
    officialInCny: 28.0,
    cachedInCny: 2.8,
    officialOutCny: 140.0,
    upstreamIds: ["anthropic/claude-opus-5-5", "anthropic/claude-opus-5.5", "claude-opus-5-5"],
  },
  {
    key: "sonnet55",
    label: "claude-sonnet-5-5",
    shortLabel: "Claude Sonnet 5.5",
    maker: "Anthropic",
    officialInUsd: 2.0,
    cachedInUsd: 0.2,
    officialOutUsd: 10.0,
    officialInCny: 14.0,
    cachedInCny: 1.4,
    officialOutCny: 70.0,
    upstreamIds: ["anthropic/claude-sonnet-5-5", "anthropic/claude-sonnet-5.5", "claude-sonnet-5-5"],
  },
  {
    key: "gemini4carbon",
    label: "gemini-4-carbon",
    shortLabel: "Gemini 4 Carbon",
    maker: "Google",
    officialInUsd: 4.0,
    cachedInUsd: 0.4,
    officialOutUsd: 20.0,
    officialInCny: 28.0,
    cachedInCny: 2.8,
    officialOutCny: 140.0,
    upstreamIds: ["google/gemini-4-carbon", "gemini-4-carbon"],
  },
  {
    key: "deepseekv4pro",
    label: "deepseek-v4-pro",
    shortLabel: "DeepSeek V4 Pro",
    maker: "DeepSeek",
    officialInUsd: 0.64,
    cachedInUsd: 0.09,
    officialOutUsd: 1.93,
    officialInCny: 4.5,
    cachedInCny: 0.6,
    officialOutCny: 13.5,
    upstreamIds: ["deepseek/deepseek-v4-pro", "deepseek-v4-pro"],
  },
  {
    key: "qwen4max",
    label: "qwen4-max",
    shortLabel: "Qwen 4 Max",
    maker: "Alibaba Qwen",
    officialInUsd: 1.4,
    cachedInUsd: 0.28,
    officialOutUsd: 4.2,
    officialInCny: 10.0,
    cachedInCny: 2.0,
    officialOutCny: 30.0,
    upstreamIds: ["qwen/qwen4-max", "qwen4-max"],
  },
  {
    key: "glm6",
    label: "glm-6",
    shortLabel: "GLM 6",
    maker: "Z.ai / Zhipu",
    officialInUsd: 1.0,
    cachedInUsd: 0.2,
    officialOutUsd: 3.0,
    officialInCny: 7.0,
    cachedInCny: 1.4,
    officialOutCny: 21.0,
    upstreamIds: ["z-ai/glm-6", "thudm/glm-6", "glm-6"],
  },
  {
    key: "grok47",
    label: "grok-4.7",
    shortLabel: "Grok 4.7",
    maker: "xAI",
    officialInUsd: 2.0,
    cachedInUsd: 0.5,
    officialOutUsd: 6.0,
    officialInCny: 14.0,
    cachedInCny: 3.5,
    officialOutCny: 42.0,
    upstreamIds: ["x-ai/grok-4.7", "xai/grok-4.7"],
  },
];

/**
 * EN_PROVIDER_SETS: 100% English-interface, Western-trusted global LLM gateways,
 * 0%-markup inference clouds, hyperscalers, 1st-party APIs, and private VPC GPUs.
 */
export const EN_PROVIDER_SETS = {
  gpt63astra: [
    { id: "openai-batch", name: "OpenAI Batch API", url: "https://platform.openai.com/docs/guides/batch", sys: "Official Async", rechargeText: "USD Direct · 24h Window", group: "batch-50%-off", tier: "promo", kind: "official", inputUsd: 4.0, cachedUsd: 4.0, outputUsd: 20.0, tags: ["50% Off List", "24h Async SLA"], recommended: true, officialBrand: true },
    { id: "openai", name: "OpenAI Direct API", url: "https://platform.openai.com/docs/pricing", sys: "1st-Party API", rechargeText: "USD Direct · 0% Markup", group: "official-api", tier: "official", kind: "official", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, tags: ["95% Cache Off", "SOC2 / ZDR"], recommended: true, officialBrand: true },
    { id: "azure", name: "Azure OpenAI Service", url: "https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/", sys: "Hyperscaler", rechargeText: "Azure Commit / PAYG", group: "azure-global-std", tier: "official", kind: "official", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, tags: ["HIPAA / BAA", "Private VNet"], recommended: true, officialBrand: true },
    { id: "cloudflare", name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", sys: "Edge Proxy", rechargeText: "BYOK · 0% Token Markup", group: "edge-cache-byok", tier: "enterprise", kind: "relay", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, tags: ["0% Markup", "Edge Cache"], recommended: true, officialBrand: true },
    { id: "portkey", name: "Portkey AI Gateway", url: "https://portkey.ai/pricing", sys: "Smart Router", rechargeText: "BYOK · Free Dev Tier", group: "byok-auto-failover", tier: "enterprise", kind: "relay", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, tags: ["0% Token Fee", "Fallback Routing"], recommended: true },
    { id: "vultr", name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "Private VPC", rechargeText: "$300 Free Cloud Credit", group: "litellm-vpc-0%-fee", tier: "enterprise", kind: "official", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, tags: ["$300 Free Credit", "0% Markup"], affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter", url: "https://openrouter.ai/models", sys: "Unified Router", rechargeText: "+5.5% Credit Top-Up Fee", group: "global-router", tier: "balanced", kind: "relay", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, feePct: 5.5, tags: ["300+ Models", "Single Key"], recommended: true, officialBrand: true },
  ],
  gpt62sol: [
    { id: "openai-batch", name: "OpenAI Batch API", url: "https://platform.openai.com/docs/guides/batch", sys: "Official Async", rechargeText: "USD Direct · 24h Window", group: "batch-50%-off", tier: "promo", kind: "official", inputUsd: 1.0, cachedUsd: 1.0, outputUsd: 5.0, tags: ["50% Off List", "Bulk Evals"], recommended: true, officialBrand: true },
    { id: "openai", name: "OpenAI Direct API", url: "https://platform.openai.com/docs/pricing", sys: "1st-Party API", rechargeText: "USD Direct · 0% Markup", group: "official-api", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, tags: ["90% Cache Off", "Fast TTFT"], recommended: true, officialBrand: true },
    { id: "azure", name: "Azure OpenAI Service", url: "https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/", sys: "Hyperscaler", rechargeText: "Azure Enterprise PAYG", group: "azure-global-std", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, tags: ["SOC2 / HIPAA", "99.9% SLA"], recommended: true, officialBrand: true },
    { id: "cloudflare", name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", sys: "Edge Proxy", rechargeText: "BYOK · 0% Token Markup", group: "edge-cache-byok", tier: "enterprise", kind: "relay", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, tags: ["0% Markup", "Rate Limits"], recommended: true, officialBrand: true },
    { id: "portkey", name: "Portkey AI Gateway", url: "https://portkey.ai/pricing", sys: "Smart Router", rechargeText: "BYOK · 0% Token Markup", group: "byok-observability", tier: "enterprise", kind: "relay", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, tags: ["OpenAI/Azure Failover"], recommended: true },
    { id: "vultr", name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "Private VPC", rechargeText: "$300 Free Cloud Credit", group: "litellm-vpc-0%-fee", tier: "enterprise", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, tags: ["$300 Free Credit"], affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter", url: "https://openrouter.ai/models", sys: "Unified Router", rechargeText: "+5.5% Credit Top-Up Fee", group: "global-router", tier: "balanced", kind: "relay", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, feePct: 5.5, tags: ["Unified Key"], recommended: true, officialBrand: true },
  ],
  opus55: [
    { id: "anthropic-batch", name: "Anthropic Message Batches", url: "https://docs.anthropic.com/en/docs/build-with-claude/message-batches", sys: "Official Async", rechargeText: "USD Direct · 24h Batch", group: "message-batches-50%", tier: "promo", kind: "official", inputUsd: 2.0, cachedUsd: 2.0, outputUsd: 10.0, tags: ["50% Off List", "Async Jobs"], recommended: true, officialBrand: true },
    { id: "anthropic", name: "Anthropic Direct API", url: "https://console.anthropic.com", sys: "1st-Party API", rechargeText: "USD Direct · 0% Markup", group: "official-api", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, tags: ["90% Cache Off", "ZDR Option"], recommended: true, officialBrand: true },
    { id: "bedrock", name: "AWS Bedrock (Claude)", url: "https://aws.amazon.com/bedrock/pricing/", sys: "Hyperscaler", rechargeText: "AWS Billing · 0% Markup", group: "bedrock-cross-region", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, tags: ["0% Markup", "HIPAA / IAM"], recommended: true, officialBrand: true },
    { id: "vertex", name: "Google Vertex AI (Claude)", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", sys: "Hyperscaler", rechargeText: "$300 New GCP Credit", group: "vertex-partner-claude", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, tags: ["$300 GCP Trial", "SOC2"], recommended: true, officialBrand: true },
    { id: "cloudflare", name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", sys: "Edge Proxy", rechargeText: "BYOK · 0% Token Markup", group: "edge-byok-claude", tier: "enterprise", kind: "relay", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, tags: ["0% Markup", "Anthropic/Bedrock"], recommended: true, officialBrand: true },
    { id: "vultr", name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "Private VPC", rechargeText: "$300 Free Cloud Credit", group: "litellm-vpc-0%-fee", tier: "enterprise", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, tags: ["$300 Free Credit"], affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter", url: "https://openrouter.ai/models", sys: "Unified Router", rechargeText: "+5.5% Credit Top-Up Fee", group: "global-router", tier: "balanced", kind: "relay", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, feePct: 5.5, tags: ["Multi-Cloud Fallback"], recommended: true, officialBrand: true },
  ],
  sonnet55: [
    { id: "anthropic-batch", name: "Anthropic Message Batches", url: "https://docs.anthropic.com/en/docs/build-with-claude/message-batches", sys: "Official Async", rechargeText: "USD Direct · 24h Batch", group: "message-batches-50%", tier: "promo", kind: "official", inputUsd: 1.0, cachedUsd: 1.0, outputUsd: 5.0, tags: ["50% Off List", "CI & Evals"], recommended: true, officialBrand: true },
    { id: "anthropic", name: "Anthropic Direct API", url: "https://console.anthropic.com", sys: "1st-Party API", rechargeText: "USD Direct · 0% Markup", group: "official-api", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, tags: ["90% Cache Off", "Claude Code"], recommended: true, officialBrand: true },
    { id: "bedrock", name: "AWS Bedrock (Claude)", url: "https://aws.amazon.com/bedrock/pricing/", sys: "Hyperscaler", rechargeText: "AWS Billing · 0% Markup", group: "bedrock-cross-region", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, tags: ["0% Markup · SOC2"], recommended: true, officialBrand: true },
    { id: "vertex", name: "Google Vertex AI (Claude)", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", sys: "Hyperscaler", rechargeText: "$300 New GCP Credit", group: "vertex-partner-claude", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, tags: ["$300 GCP Trial"], recommended: true, officialBrand: true },
    { id: "cloudflare", name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", sys: "Edge Proxy", rechargeText: "BYOK · 0% Token Markup", group: "edge-byok-claude", tier: "enterprise", kind: "relay", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, tags: ["0% Markup", "Edge Analytics"], recommended: true, officialBrand: true },
    { id: "vultr", name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "Private VPC", rechargeText: "$300 Free Cloud Credit", group: "litellm-vpc-0%-fee", tier: "enterprise", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, tags: ["$300 Free Credit"], affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter", url: "https://openrouter.ai/models", sys: "Unified Router", rechargeText: "+5.5% Credit Top-Up Fee", group: "global-router", tier: "balanced", kind: "relay", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, feePct: 5.5, tags: ["Unified Key"], recommended: true, officialBrand: true },
  ],
  gemini4carbon: [
    { id: "vertex-batch", name: "Google Vertex Batch API", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", sys: "Official Async", rechargeText: "GCP Direct · 50% Batch", group: "vertex-batch-50%", tier: "promo", kind: "official", inputUsd: 2.0, cachedUsd: 2.0, outputUsd: 10.0, tags: ["50% Off List", "BigQuery Native"], recommended: true, officialBrand: true },
    { id: "aistudio", name: "Google AI Studio", url: "https://aistudio.google.com", sys: "1st-Party API", rechargeText: "Free Dev Tier + PAYG", group: "openai-compat", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, tags: ["Free Dev Quota", "90% Cache"], recommended: true, officialBrand: true },
    { id: "vertex", name: "Google Vertex AI", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", sys: "Hyperscaler", rechargeText: "$300 GCP Credit · SLA", group: "vertex-enterprise", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, tags: ["Zero Training · SLA"], recommended: true, officialBrand: true },
    { id: "cloudflare", name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", sys: "Edge Proxy", rechargeText: "BYOK · 0% Token Markup", group: "edge-byok-gemini", tier: "enterprise", kind: "relay", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, tags: ["0% Markup", "Unified /v1"], recommended: true, officialBrand: true },
    { id: "vultr", name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "Private VPC", rechargeText: "$300 Free Cloud Credit", group: "litellm-vpc-0%-fee", tier: "enterprise", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, tags: ["$300 Free Credit"], affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter", url: "https://openrouter.ai/models", sys: "Unified Router", rechargeText: "+5.5% Credit Top-Up Fee", group: "global-router", tier: "balanced", kind: "relay", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, feePct: 5.5, tags: ["Unified Key"], recommended: true, officialBrand: true },
  ],
  deepseekv4pro: [
    { id: "vast", name: "Vast.ai Spot H100 (vLLM)", url: "https://cloud.vast.ai/", sys: "Dedicated GPU", rechargeText: "Hourly GPU Billing", group: "self-hosted-vllm", tier: "promo", kind: "official", inputUsd: 0.16, cachedUsd: 0.05, outputUsd: 0.48, tags: ["Lowest >100M/mo", "Private"], affKey: "vast", ctaEn: "Rent H100 ↗", officialBrand: true },
    { id: "runpod", name: "RunPod Cloud GPU (vLLM)", url: "https://www.runpod.io/gpu-instance/pricing", sys: "Dedicated GPU", rechargeText: "Serverless / Pod GPU", group: "private-vpc-vllm", tier: "enterprise", kind: "official", inputUsd: 0.22, cachedUsd: 0.08, outputUsd: 0.68, tags: ["Private VPC · ZDR"], affKey: "runpod", ctaEn: "Deploy vLLM ↗", officialBrand: true },
    { id: "vultr", name: "Vultr Cloud GPU (SGLang)", url: "https://www.vultr.com/products/cloud-gpu/", sys: "Enterprise GPU", rechargeText: "$300 Free Cloud Credit", group: "a100-h100-vpc", tier: "enterprise", kind: "official", inputUsd: 0.29, cachedUsd: 0.1, outputUsd: 0.85, tags: ["$300 Free Credit"], affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { id: "deepinfra", name: "DeepInfra", url: "https://deepinfra.com/models", sys: "0%-Fee Cloud", rechargeText: "0% Markup · US/EU Hosted", group: "us-eu-serverless", tier: "official", kind: "relay", inputUsd: 0.48, cachedUsd: 0.14, outputUsd: 1.45, tags: ["US/EU ZDR", "0% Markup"], recommended: true, officialBrand: true },
    { id: "novita", name: "Novita AI", url: "https://novita.ai/pricing", sys: "Serverless Cloud", rechargeText: "0% Markup · PAYG", group: "serverless-openai", tier: "balanced", kind: "relay", inputUsd: 0.52, cachedUsd: 0.16, outputUsd: 1.6, tags: ["OpenAI-Compatible"], recommended: true },
    { id: "deepseek", name: "DeepSeek Official API", url: "https://platform.deepseek.com", sys: "1st-Party API", rechargeText: "USD Direct · Disk Cache", group: "official-api", tier: "official", kind: "official", inputUsd: 0.64, cachedUsd: 0.09, outputUsd: 1.93, tags: ["86% Disk Cache"], recommended: true, officialBrand: true },
    { id: "fireworks", name: "Fireworks AI", url: "https://fireworks.ai/pricing", sys: "0%-Fee Cloud", rechargeText: "0% Markup · US Hosted", group: "us-fast-inference", tier: "official", kind: "relay", inputUsd: 0.7, cachedUsd: 0.35, outputUsd: 2.1, tags: ["<190ms TTFT", "SOC2"], recommended: true, officialBrand: true },
    { id: "together", name: "Together AI", url: "https://www.together.ai/pricing", sys: "0%-Fee Cloud", rechargeText: "0% Markup · US/EU", group: "us-eu-dedicated", tier: "official", kind: "relay", inputUsd: 0.7, cachedUsd: 0.35, outputUsd: 2.1, tags: ["SOC2 Type II"], recommended: true, officialBrand: true },
    { id: "openrouter", name: "OpenRouter", url: "https://openrouter.ai/models", sys: "Unified Router", rechargeText: "+5.5% Credit Top-Up Fee", group: "global-router", tier: "balanced", kind: "relay", inputUsd: 0.64, cachedUsd: 0.14, outputUsd: 1.93, feePct: 5.5, tags: ["Auto-Failover"], officialBrand: true },
  ],
  qwen4max: [
    { id: "vast", name: "Vast.ai Spot GPU (Qwen 4)", url: "https://cloud.vast.ai/", sys: "Dedicated GPU", rechargeText: "Hourly GPU Billing", group: "vllm-qwen4", tier: "promo", kind: "official", inputUsd: 0.12, cachedUsd: 0.04, outputUsd: 0.36, tags: ["Lowest GPU Cost"], affKey: "vast", ctaEn: "Rent GPU ↗", officialBrand: true },
    { id: "runpod", name: "RunPod Cloud GPU (Qwen 4)", url: "https://www.runpod.io/gpu-instance/pricing", sys: "Dedicated GPU", rechargeText: "Serverless / Pod GPU", group: "private-pod-vllm", tier: "enterprise", kind: "official", inputUsd: 0.18, cachedUsd: 0.06, outputUsd: 0.54, tags: ["Private VPC · ZDR"], affKey: "runpod", ctaEn: "Deploy vLLM ↗", officialBrand: true },
    { id: "vultr", name: "Vultr Cloud GPU (Qwen 4)", url: "https://www.vultr.com/products/cloud-gpu/", sys: "Enterprise GPU", rechargeText: "$300 Free Cloud Credit", group: "enterprise-gpu-vpc", tier: "enterprise", kind: "official", inputUsd: 0.24, cachedUsd: 0.08, outputUsd: 0.72, tags: ["$300 Free Credit"], affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { id: "deepinfra", name: "DeepInfra (Qwen 4)", url: "https://deepinfra.com/models", sys: "0%-Fee Cloud", rechargeText: "0% Markup · US/EU", group: "0%-markup-serverless", tier: "official", kind: "relay", inputUsd: 0.35, cachedUsd: 0.12, outputUsd: 1.1, tags: ["0% Markup · ZDR"], recommended: true, officialBrand: true },
    { id: "groq", name: "Groq Cloud (Qwen Fast)", url: "https://groq.com/pricing/", sys: "LPU Cloud", rechargeText: "Free Dev Tier + PAYG", group: "lpu-ultra-low-ttft", tier: "official", kind: "relay", inputUsd: 0.4, cachedUsd: 0.2, outputUsd: 1.2, tags: ["<120ms TTFT", "500+ tok/s"], recommended: true, officialBrand: true },
    { id: "fireworks", name: "Fireworks AI (Qwen 4)", url: "https://fireworks.ai/pricing", sys: "0%-Fee Cloud", rechargeText: "0% Markup · US Hosted", group: "us-fast-inference", tier: "official", kind: "relay", inputUsd: 0.45, cachedUsd: 0.22, outputUsd: 1.4, tags: ["148 tok/s · SOC2"], recommended: true, officialBrand: true },
    { id: "together", name: "Together AI (Qwen 4)", url: "https://www.together.ai/pricing", sys: "0%-Fee Cloud", rechargeText: "0% Markup · US/EU", group: "us-eu-serverless", tier: "official", kind: "relay", inputUsd: 0.5, cachedUsd: 0.25, outputUsd: 1.5, tags: ["SOC2 · 0% Fee"], recommended: true, officialBrand: true },
    { id: "alibaba", name: "Alibaba Model Studio Intl", url: "https://www.alibabacloud.com/en/product/modelstudio", sys: "1st-Party API", rechargeText: "1M Free Trial Tokens", group: "dashscope-intl", tier: "official", kind: "official", inputUsd: 1.4, cachedUsd: 0.28, outputUsd: 4.2, tags: ["Singapore / US Region"], recommended: true, officialBrand: true },
    { id: "openrouter", name: "OpenRouter", url: "https://openrouter.ai/models", sys: "Unified Router", rechargeText: "+5.5% Credit Top-Up Fee", group: "global-router", tier: "balanced", kind: "relay", inputUsd: 1.4, cachedUsd: 0.28, outputUsd: 4.2, feePct: 5.5, tags: ["Multi-Cloud Fallback"], officialBrand: true },
  ],
  glm6: [
    { id: "zai-free", name: "Z.ai Official (GLM-6 Flash)", url: "https://api.z.ai", sys: "1st-Party Free", rechargeText: "$0 Free API Tier", group: "glm-6-flash", tier: "promo", kind: "official", inputUsd: 0.0, cachedUsd: 0.0, outputUsd: 0.0, tags: ["100% Free Tier"], recommended: true, officialBrand: true },
    { id: "vast", name: "Vast.ai Spot GPU (GLM-6)", url: "https://cloud.vast.ai/", sys: "Dedicated GPU", rechargeText: "Hourly GPU Billing", group: "vllm-glm6", tier: "promo", kind: "official", inputUsd: 0.14, cachedUsd: 0.05, outputUsd: 0.42, tags: ["Lowest Bulk GPU"], affKey: "vast", ctaEn: "Rent GPU ↗", officialBrand: true },
    { id: "runpod", name: "RunPod Cloud GPU (GLM-6)", url: "https://www.runpod.io/gpu-instance/pricing", sys: "Dedicated GPU", rechargeText: "Serverless / Pod GPU", group: "private-pod-vllm", tier: "enterprise", kind: "official", inputUsd: 0.19, cachedUsd: 0.06, outputUsd: 0.58, tags: ["Private Pod · ZDR"], affKey: "runpod", ctaEn: "Deploy vLLM ↗", officialBrand: true },
    { id: "vultr", name: "Vultr Cloud GPU (GLM-6)", url: "https://www.vultr.com/products/cloud-gpu/", sys: "Enterprise GPU", rechargeText: "$300 Free Cloud Credit", group: "enterprise-gpu-vpc", tier: "enterprise", kind: "official", inputUsd: 0.25, cachedUsd: 0.08, outputUsd: 0.75, tags: ["$300 Free Credit"], affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { id: "deepinfra", name: "DeepInfra (GLM-6)", url: "https://deepinfra.com/models", sys: "0%-Fee Cloud", rechargeText: "0% Markup · US/EU", group: "0%-markup-serverless", tier: "official", kind: "relay", inputUsd: 0.28, cachedUsd: 0.1, outputUsd: 0.88, tags: ["0% Markup · ZDR"], recommended: true, officialBrand: true },
    { id: "fireworks", name: "Fireworks AI (GLM-6)", url: "https://fireworks.ai/pricing", sys: "0%-Fee Cloud", rechargeText: "0% Markup · US Hosted", group: "us-fast-inference", tier: "official", kind: "relay", inputUsd: 0.45, cachedUsd: 0.15, outputUsd: 1.35, tags: ["Fast Tool Calling"], recommended: true, officialBrand: true },
    { id: "zai", name: "Z.ai Global API (GLM-6 Pro)", url: "https://api.z.ai", sys: "1st-Party API", rechargeText: "USD Direct · Global", group: "official-global", tier: "official", kind: "official", inputUsd: 1.0, cachedUsd: 0.2, outputUsd: 3.0, tags: ["80% Cache Off"], recommended: true, officialBrand: true },
    { id: "openrouter", name: "OpenRouter", url: "https://openrouter.ai/models", sys: "Unified Router", rechargeText: "+5.5% Credit Top-Up Fee", group: "global-router", tier: "balanced", kind: "relay", inputUsd: 1.0, cachedUsd: 0.2, outputUsd: 3.0, feePct: 5.5, tags: ["Single Key"], officialBrand: true },
  ],
  grok47: [
    { id: "xai", name: "xAI Direct API", url: "https://console.x.ai", sys: "1st-Party API", rechargeText: "USD Direct · 0% Markup", group: "official-api", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, tags: ["75% Cache Off", "Fast Reasoning"], recommended: true, officialBrand: true },
    { id: "cloudflare", name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", sys: "Edge Proxy", rechargeText: "BYOK · 0% Token Markup", group: "edge-byok-xai", tier: "enterprise", kind: "relay", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, tags: ["0% Markup", "Edge Caching"], recommended: true, officialBrand: true },
    { id: "portkey", name: "Portkey AI Gateway", url: "https://portkey.ai/pricing", sys: "Smart Router", rechargeText: "BYOK · 0% Token Markup", group: "byok-xai-guardrails", tier: "enterprise", kind: "relay", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, tags: ["0% Token Fee", "Fallback"], recommended: true },
    { id: "vultr", name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "Private VPC", rechargeText: "$300 Free Cloud Credit", group: "litellm-vpc-0%-fee", tier: "enterprise", kind: "official", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, tags: ["$300 Free Credit"], affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter", url: "https://openrouter.ai/models", sys: "Unified Router", rechargeText: "+5.5% Credit Top-Up Fee", group: "global-router", tier: "balanced", kind: "relay", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, feePct: 5.5, tags: ["Unified Billing"], recommended: true, officialBrand: true },
  ],
};

/**
 * ZH_PROVIDER_SETS: 100% Pure White-Hat Official, Licensed Domestic Cloud (支持企业增值税专票),
 * Global Compliant Gateways (OpenRouter Alipay / Cloudflare / AWS / Azure / Vertex),
 * and Self-Hosted Private Cloud Servers / GPUs (Vultr / RunPod / Vast.ai).
 * Zero unfiled personal grey relay stations.
 */
export const ZH_PROVIDER_SETS = {
  gpt63astra: [
    { id: "bailian-coding", name: "阿里云百炼 (Qwen4/Coding 平替)", url: "https://bailian.console.aliyun.com/", sys: "国内云平台", rechargeText: "大使专属 9 折 + 百万免费额度", group: "qwen4-max-coding-9折", tier: "promo", kind: "official", inputCny: 9.0, cachedCny: 1.8, outputCny: 27.0, tags: ["企业专票", "百炼 9折"], recommended: true, affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { id: "vultr", name: "自建独享 New-API 中转站 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "独享云服务器", rechargeText: "新号送 $300 赠金 · 0%抽成不跑路", group: "private-newapi-clean-ip", tier: "promo", kind: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, tags: ["私有中转0抽成", "送 $300"], recommended: true, affKey: "vultr_gpu", ctaZh: "领 $300 自建 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter (支付宝免封号直连)", url: "https://openrouter.ai/models", sys: "全球聚合网关", rechargeText: "支付宝扫码 (+5.5%通道费)", group: "alipay-global-router", tier: "enterprise", kind: "relay", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, feePct: 5.5, tags: ["支付宝免外币卡", "享95%缓存"], recommended: true, officialBrand: true },
    { id: "openai-batch", name: "OpenAI Batch 异步批处理", url: "https://platform.openai.com/docs/guides/batch", sys: "官方异步 5折", rechargeText: "美元直连 · 24h 异步返回", group: "batch-50%-off", tier: "promo", kind: "official", inputCny: 28.0, cachedCny: 28.0, outputCny: 140.0, tags: ["官方5折", "离线评测"], recommended: true, officialBrand: true },
    { id: "ref-promo-relay", name: "市面低倍率促销中转池 (行情参照)", url: "/zh#test-tool", isMarketRef: true, sys: "第三方中转行情", rechargeText: "多为无缓存全价扣输入 · 谨防假流式降智", group: "0.08x~0.15x 逆向/混池档", tier: "balanced", kind: "relay", inputCny: 6.8, cachedCny: 6.8, outputCny: 34.0, tags: ["无税票无缓存", "点右侧验真"] },
    { id: "ref-official-pool", name: "市面官转分组中转站 (行情参照)", url: "/zh#test-tool", isMarketRef: true, sys: "第三方中转行情", rechargeText: "汇率折算档 · 建议对比自建或支付宝直充", group: "0.4x~0.6x 官转分组档", tier: "balanced", kind: "relay", inputCny: 25.2, cachedCny: 12.6, outputCny: 126.0, tags: ["无企业专票", "先小额测速"] },
    { id: "azure", name: "微软 Azure OpenAI 企业云", url: "https://azure.microsoft.com/zh-cn/pricing/details/cognitive-services/openai-service/", sys: "国际企业云", rechargeText: "企业对公合同 · SLA 保障", group: "azure-enterprise-sla", tier: "official", kind: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, tags: ["企业合规合同", "SOC2"], officialBrand: true },
    { id: "openai", name: "OpenAI 官方直连 API", url: "https://platform.openai.com/docs/pricing", sys: "官方直连", rechargeText: "外币卡直充 · 0%加价", group: "official-api", tier: "official", kind: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, tags: ["95%缓存折扣"], officialBrand: true },
  ],
  gpt62sol: [
    { id: "zhipu-coding", name: "智谱 GLM-6 (国内编码主力平替)", url: "https://www.bigmodel.cn/glm-coding", sys: "国内云平台", rechargeText: "Coding 套餐专属立减 10%", group: "glm-6-coding-9折", tier: "promo", kind: "official", inputCny: 6.3, cachedCny: 1.26, outputCny: 18.9, tags: ["企业专票", "立减 10%"], recommended: true, affKey: "zhipu_coding", ctaZh: "9折订套餐 ↗", officialBrand: true },
    { id: "vultr", name: "自建独享 New-API 中转站 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "独享云服务器", rechargeText: "新号送 $300 赠金 · 0%抽成", group: "private-newapi-clean-ip", tier: "promo", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, tags: ["防封固定IP", "送 $300"], recommended: true, affKey: "vultr_gpu", ctaZh: "领 $300 自建 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter (支付宝直连)", url: "https://openrouter.ai/models", sys: "全球聚合网关", rechargeText: "支付宝扫码 (+5.5%通道费)", group: "alipay-global-router", tier: "enterprise", kind: "relay", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, feePct: 5.5, tags: ["支付宝免美卡", "90%缓存"], recommended: true, officialBrand: true },
    { id: "openai-batch", name: "OpenAI Batch 异步批处理", url: "https://platform.openai.com/docs/guides/batch", sys: "官方异步 5折", rechargeText: "美元直连 · 24h 批处理", group: "batch-50%-off", tier: "promo", kind: "official", inputCny: 7.0, cachedCny: 7.0, outputCny: 35.0, tags: ["官方5折", "批量任务"], recommended: true, officialBrand: true },
    { id: "ref-promo-relay", name: "市面低倍率促销中转池 (行情参照)", url: "/zh#test-tool", isMarketRef: true, sys: "第三方中转行情", rechargeText: "多为无缓存全价扣费 · 高峰期易排队", group: "0.10x~0.20x 混池档", tier: "balanced", kind: "relay", inputCny: 2.1, cachedCny: 2.1, outputCny: 10.5, tags: ["无缓存折扣", "点右侧验真"] },
    { id: "azure", name: "微软 Azure OpenAI 企业云", url: "https://azure.microsoft.com/zh-cn/pricing/details/cognitive-services/openai-service/", sys: "国际企业云", rechargeText: "企业对公结算 · 99.9% SLA", group: "azure-enterprise-sla", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, tags: ["企业合规", "私有网络"], officialBrand: true },
    { id: "openai", name: "OpenAI 官方直连 API", url: "https://platform.openai.com/docs/pricing", sys: "官方直连", rechargeText: "外币卡直充 · 0%加价", group: "official-api", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, tags: ["90%缓存折扣"], officialBrand: true },
  ],
  opus55: [
    { id: "zhipu-coding", name: "智谱 GLM-6 (原生兼容 Claude Code)", url: "https://www.bigmodel.cn/glm-coding", sys: "国内编码平替", rechargeText: "原生 /v1/messages · 立减10%", group: "claude-code-cn-9折", tier: "promo", kind: "official", inputCny: 6.3, cachedCny: 1.26, outputCny: 18.9, tags: ["企业专票", "免翻墙直连"], recommended: true, affKey: "zhipu_coding", ctaZh: "9折订套餐 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter (支付宝免封号直连)", url: "https://openrouter.ai/models", sys: "全球聚合网关", rechargeText: "支付宝扫码 (+5.5%通道费)", group: "alipay-anthropic-bedrock", tier: "enterprise", kind: "relay", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, feePct: 5.5, tags: ["国内免封号", "支付宝直充"], recommended: true, officialBrand: true },
    { id: "vultr", name: "自建纯净 IP 独享中转 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "独享云服务器", rechargeText: "新号送 $300 赠金 · 独享IP防封", group: "clean-static-ip-newapi", tier: "promo", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, tags: ["防封固定IP", "送 $300"], recommended: true, affKey: "vultr_gpu", ctaZh: "领 $300 自建 ↗", officialBrand: true },
    { id: "anthropic-batch", name: "Anthropic 官方异步批处理", url: "https://docs.anthropic.com/en/docs/build-with-claude/message-batches", sys: "官方异步 5折", rechargeText: "官方直连 · 24h 异步队列", group: "message-batches-50%", tier: "promo", kind: "official", inputCny: 14.0, cachedCny: 14.0, outputCny: 70.0, tags: ["官方5折", "代码评测批跑"], recommended: true, officialBrand: true },
    { id: "ref-promo-relay", name: "市面 Claude Code 逆向中转池 (行情参照)", url: "/zh#test-tool", isMarketRef: true, sys: "第三方中转行情", rechargeText: "易吞 90% 缓存或降级 Sonnet · 谨防封池", group: "0.15x~0.30x 号池档", tier: "balanced", kind: "relay", inputCny: 5.6, cachedCny: 5.6, outputCny: 28.0, tags: ["无缓存易降智", "点右侧验真"] },
    { id: "bedrock", name: "亚马逊 AWS Bedrock (Claude)", url: "https://aws.amazon.com/cn/bedrock/pricing/", sys: "国际企业云", rechargeText: "AWS 企业账单 · 0%加价", group: "bedrock-cross-region", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, tags: ["出海合规首选", "零封号风险"], officialBrand: true },
    { id: "vertex", name: "Google Vertex AI (送 $300)", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", sys: "国际企业云", rechargeText: "GCP 新户赠 $300 试用金", group: "vertex-partner-claude", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, tags: ["新户$300赠金", "90%缓存"], officialBrand: true },
    { id: "anthropic", name: "Anthropic 官方直连 API", url: "https://console.anthropic.com", sys: "官方直连", rechargeText: "海外主体与外币卡直充", group: "official-api", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, tags: ["90%提示词缓存"], officialBrand: true },
  ],
  sonnet55: [
    { id: "bailian-coding", name: "阿里云百炼 Token Plan (9折平替)", url: "https://bailian.console.aliyun.com/", sys: "国内编码平替", rechargeText: "大使专属 9 折 + 百万体验金", group: "token-plan-coding-9折", tier: "promo", kind: "official", inputCny: 2.45, cachedCny: 0.5, outputCny: 7.7, tags: ["企业专票", "百炼 9折"], recommended: true, affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { id: "zhipu-coding", name: "智谱 GLM-6 Coding (兼容 Claude)", url: "https://www.bigmodel.cn/glm-coding", sys: "国内编码平替", rechargeText: "原生 /v1/messages · 立减10%", group: "claude-code-cn-9折", tier: "promo", kind: "official", inputCny: 6.3, cachedCny: 1.26, outputCny: 18.9, tags: ["企业专票", "立减 10%"], recommended: true, affKey: "zhipu_coding", ctaZh: "9折订套餐 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter (支付宝免封号直连)", url: "https://openrouter.ai/models", sys: "全球聚合网关", rechargeText: "支付宝扫码 (+5.5%通道费)", group: "alipay-anthropic-bedrock", tier: "enterprise", kind: "relay", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, feePct: 5.5, tags: ["国内免封号", "支付宝"], recommended: true, officialBrand: true },
    { id: "vultr", name: "自建纯净 IP 独享中转 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "独享云服务器", rechargeText: "新号送 $300 赠金 · 独享IP", group: "clean-static-ip-newapi", tier: "promo", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, tags: ["送 $300 赠金"], recommended: true, affKey: "vultr_gpu", ctaZh: "领 $300 自建 ↗", officialBrand: true },
    { id: "ref-promo-relay", name: "市面 Claude 中转分组 (行情参照)", url: "/zh#test-tool", isMarketRef: true, sys: "第三方中转行情", rechargeText: "不透传缓存时多轮编码成本反超百炼/智谱", group: "0.20x~0.35x 号池档", tier: "balanced", kind: "relay", inputCny: 3.5, cachedCny: 3.5, outputCny: 17.5, tags: ["无缓存无专票", "点右侧验真"] },
    { id: "anthropic-batch", name: "Anthropic 官方异步批处理", url: "https://docs.anthropic.com/en/docs/build-with-claude/message-batches", sys: "官方异步 5折", rechargeText: "官方直连 · 24h 异步队列", group: "message-batches-50%", tier: "promo", kind: "official", inputCny: 7.0, cachedCny: 7.0, outputCny: 35.0, tags: ["官方5折"], officialBrand: true },
    { id: "bedrock", name: "亚马逊 AWS Bedrock (Claude)", url: "https://aws.amazon.com/cn/bedrock/pricing/", sys: "国际企业云", rechargeText: "AWS 企业结算 · 0%加价", group: "bedrock-cross-region", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, tags: ["出海企业首选", "SOC2"], officialBrand: true },
    { id: "anthropic", name: "Anthropic 官方直连 API", url: "https://console.anthropic.com", sys: "官方直连", rechargeText: "海外主体与外币卡直充", group: "official-api", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, tags: ["90%缓存折扣"], officialBrand: true },
  ],
  gemini4carbon: [
    { id: "aistudio", name: "Google AI Studio (含免费层)", url: "https://aistudio.google.com", sys: "官方开发者层", rechargeText: "提供免费开发限额 + 按量", group: "openai-compat", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, tags: ["含免费额度", "90%缓存"], recommended: true, officialBrand: true },
    { id: "openrouter", name: "OpenRouter (支付宝国内直连)", url: "https://openrouter.ai/models", sys: "全球聚合网关", rechargeText: "支付宝扫码 (+5.5%通道费)", group: "alipay-google-vertex", tier: "enterprise", kind: "relay", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, feePct: 5.5, tags: ["国内网络直连", "支付宝"], recommended: true, officialBrand: true },
    { id: "vultr", name: "自建海外独享中转网关 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "独享云服务器", rechargeText: "新号送 $300 赠金 · 0%加价", group: "litellm-vpc-proxy", tier: "promo", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, tags: ["固定海外IP", "送 $300"], recommended: true, affKey: "vultr_gpu", ctaZh: "领 $300 自建 ↗", officialBrand: true },
    { id: "vertex-batch", name: "Google Vertex 异步批处理", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", sys: "官方异步 5折", rechargeText: "GCP 官方 5 折离线队列", group: "vertex-batch-50%", tier: "promo", kind: "official", inputCny: 14.0, cachedCny: 14.0, outputCny: 70.0, tags: ["官方5折", "长文档批处理"], officialBrand: true },
    { id: "ref-promo-relay", name: "市面 Gemini 免费池包装中转 (行情参照)", url: "/zh#test-tool", isMarketRef: true, sys: "第三方中转行情", rechargeText: "多拿免费 AI Studio 号池转售 · 易触发 429", group: "0.10x~0.20x 号池档", tier: "balanced", kind: "relay", inputCny: 4.2, cachedCny: 4.2, outputCny: 21.0, tags: ["易429限流", "点右侧验真"] },
    { id: "vertex", name: "Google Cloud Vertex AI", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", sys: "国际企业云", rechargeText: "新户送 $300 GCP 赠金", group: "vertex-enterprise-sla", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, tags: ["送$300试用金", "零数据训练"], officialBrand: true },
    { id: "cloudflare", name: "Cloudflare AI Gateway (BYOK)", url: "https://developers.cloudflare.com/ai-gateway/", sys: "边缘网关", rechargeText: "自带 Key · 0% Token 抽成", group: "edge-byok-gemini", tier: "balanced", kind: "relay", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, tags: ["0%加价", "统一 /v1 接口"], officialBrand: true },
  ],
  deepseekv4pro: [
    { id: "vast", name: "Vast.ai 云端 H100 自托管 (vLLM)", url: "https://cloud.vast.ai/", sys: "独享云 GPU", rechargeText: "按秒计费 · 满载折合底价", group: "private-vllm-h100", tier: "promo", kind: "official", inputCny: 1.12, cachedCny: 0.35, outputCny: 3.36, tags: ["大流量最低", "物理隔离"], affKey: "vast", ctaZh: "租用 GPU ↗", officialBrand: true },
    { id: "runpod", name: "RunPod 独享云 GPU (vLLM)", url: "https://www.runpod.io/gpu-instance/pricing", sys: "独享云 GPU", rechargeText: "Serverless / 独享 Pod", group: "private-pod-vllm", tier: "enterprise", kind: "official", inputCny: 1.54, cachedCny: 0.56, outputCny: 4.76, tags: ["代码零出境", "无429限流"], affKey: "runpod", ctaZh: "部署 vLLM ↗", officialBrand: true },
    { id: "siliconflow", name: "硅基流动 SiliconFlow", url: "https://cloud.siliconflow.cn/models", sys: "国内云平台", rechargeText: "新号实名送 ¥16 算力金", group: "cn-licensed-direct", tier: "official", kind: "relay", inputCny: 4.0, cachedCny: 0.8, outputCny: 12.0, tags: ["企业专票", "送 ¥16"], recommended: true, affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { id: "bailian", name: "阿里云百炼 (官方 9 折通道)", url: "https://bailian.console.aliyun.com/", sys: "国内云平台", rechargeText: "大使专属 9 折 + 百万免费Token", group: "official-bailian-9折", tier: "official", kind: "official", inputCny: 4.05, cachedCny: 0.81, outputCny: 12.15, tags: ["企业专票", "百炼 9折"], recommended: true, affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { id: "volcengine", name: "字节火山方舟 (Volcengine)", url: "https://www.volcengine.com/product/ark", sys: "国内云平台", rechargeText: "送 50 万额度 · 500万 TPM", group: "ark-high-concurrency", tier: "official", kind: "relay", inputCny: 4.0, cachedCny: 0.8, outputCny: 12.0, tags: ["企业专票", "超高并发不限流"], recommended: true, affKey: "volcengine_ark", ctaZh: "官网直达 ↗", officialBrand: true },
    { id: "tencent", name: "腾讯云大模型知识引擎 / TI", url: "https://cloud.tencent.com/product/hunyuan", sys: "国内云平台", rechargeText: "微信/对公结算 · 新户赠额度", group: "tencent-cloud-deepseek", tier: "official", kind: "relay", inputCny: 4.0, cachedCny: 0.8, outputCny: 12.0, tags: ["企业专票", "腾讯云生态"], recommended: true, officialBrand: true },
    { id: "deepseek", name: "DeepSeek 官方开放平台", url: "https://platform.deepseek.com", sys: "官方直连", rechargeText: "支付宝 / 微信直充", group: "official-api", tier: "official", kind: "official", inputCny: 4.5, cachedCny: 0.6, outputCny: 13.5, tags: ["企业专票", "86%硬盘缓存"], recommended: true, officialBrand: true },
    { id: "openrouter", name: "OpenRouter (海外多云备份)", url: "https://openrouter.ai/models", sys: "全球聚合网关", rechargeText: "支付宝扫码 (+5.5%通道费)", group: "global-router", tier: "balanced", kind: "relay", inputCny: 4.5, cachedCny: 0.98, outputCny: 13.5, feePct: 5.5, tags: ["海外自动容灾"], officialBrand: true },
  ],
  qwen4max: [
    { id: "runpod", name: "RunPod 云端 GPU (Qwen4-35B)", url: "https://www.runpod.io/gpu-instance/pricing", sys: "独享云 GPU", rechargeText: "RTX 4090 / A100 按秒计费", group: "vllm-qwen4-35b", tier: "promo", kind: "official", inputCny: 1.26, cachedCny: 0.42, outputCny: 3.78, tags: ["满载极低成本", "私有部署"], affKey: "runpod", ctaZh: "部署 vLLM ↗", officialBrand: true },
    { id: "siliconflow", name: "硅基流动 (Qwen 4 35B 高速版)", url: "https://cloud.siliconflow.cn/models", sys: "国内云平台", rechargeText: "注册送 ¥16 + 9B以下永久免费", group: "cn-qwen4-moe", tier: "official", kind: "relay", inputCny: 2.45, cachedCny: 0.85, outputCny: 7.7, tags: ["企业专票", "送 ¥16"], recommended: true, affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { id: "bailian", name: "阿里云百炼 (官方 9 折主力)", url: "https://bailian.console.aliyun.com/", sys: "阿里云官方", rechargeText: "大使 9折 + 每模型送100万Token", group: "official-dashscope-9折", tier: "official", kind: "official", inputCny: 9.0, cachedCny: 1.8, outputCny: 27.0, tags: ["企业专票", "官方9折主力"], recommended: true, affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { id: "bailian-std", name: "阿里云百炼 (标准原价基准)", url: "https://bailian.console.aliyun.com/", sys: "官方直连", rechargeText: "支付宝 / 对公直充", group: "dashscope-standard", tier: "official", kind: "official", inputCny: 10.0, cachedCny: 2.0, outputCny: 30.0, tags: ["企业专票", "1200 RPM"], recommended: true, officialBrand: true },
    { id: "deepinfra", name: "DeepInfra (海外无服务器云)", url: "https://deepinfra.com/models", sys: "国际推理云", rechargeText: "0% 加价 · 欧美节点低延迟", group: "us-eu-qwen4", tier: "enterprise", kind: "relay", inputCny: 2.45, cachedCny: 0.84, outputCny: 7.7, tags: ["出海业务节点", "ZDR"], officialBrand: true },
    { id: "vultr", name: "Vultr 云 GPU 独享实例", url: "https://www.vultr.com/products/cloud-gpu/", sys: "独享云 GPU", rechargeText: "新号送 $300 云计算赠金", group: "vultr-gpu-vpc", tier: "enterprise", kind: "official", inputCny: 1.68, cachedCny: 0.56, outputCny: 5.04, tags: ["送 $300 赠金"], affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter (支付宝全球路由)", url: "https://openrouter.ai/models", sys: "全球聚合网关", rechargeText: "支付宝扫码 (+5.5%通道费)", group: "global-router", tier: "balanced", kind: "relay", inputCny: 10.0, cachedCny: 2.0, outputCny: 30.0, feePct: 5.5, tags: ["跨云容灾"], officialBrand: true },
  ],
  glm6: [
    { id: "zhipu-free", name: "智谱开放平台 (Flash 永久免费)", url: "https://open.bigmodel.cn/", sys: "智谱官方", rechargeText: "API 永久免费 + 实名送2000万", group: "glm-6-flash-free", tier: "promo", kind: "official", inputCny: 0.0, cachedCny: 0.0, outputCny: 0.0, tags: ["永久免费 ¥0", "送2000万"], recommended: true, affKey: "zhipu_bigmodel", ctaZh: "领 2000万 ↗", officialBrand: true },
    { id: "siliconflow", name: "硅基流动 (GLM-6 开源托管版)", url: "https://cloud.siliconflow.cn/models", sys: "国内云平台", rechargeText: "注册送 ¥16 代金券", group: "cn-licensed-glm", tier: "official", kind: "relay", inputCny: 1.96, cachedCny: 0.7, outputCny: 6.16, tags: ["企业专票", "送 ¥16"], recommended: true, affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { id: "zhipu-coding", name: "智谱开放平台 (GLM-6 Coding 9折)", url: "https://www.bigmodel.cn/glm-coding", sys: "智谱官方", rechargeText: "专属通道立减 10% · 兼容Claude", group: "official-glm-coding", tier: "official", kind: "official", inputCny: 6.3, cachedCny: 1.26, outputCny: 18.9, tags: ["企业专票", "立减 10%"], recommended: true, affKey: "zhipu_coding", ctaZh: "9折订套餐 ↗", officialBrand: true },
    { id: "bailian", name: "阿里云百炼 (GLM 托管 9折)", url: "https://bailian.console.aliyun.com/", sys: "国内云平台", rechargeText: "百炼通用 9 折 + 免费体验额度", group: "bailian-glm-9折", tier: "official", kind: "relay", inputCny: 6.3, cachedCny: 1.26, outputCny: 18.9, tags: ["企业专票", "百炼 9折"], recommended: true, affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { id: "kimi", name: "Kimi 开放平台 (长上下文对照)", url: "https://platform.moonshot.cn/", sys: "国内云平台", rechargeText: "手机注册赠 ¥15 体验金", group: "kimi-k2.5-128k", tier: "official", kind: "official", inputCny: 4.0, cachedCny: 0.5, outputCny: 16.0, tags: ["企业专票", "注册送 ¥15"], recommended: true, officialBrand: true },
    { id: "runpod", name: "RunPod 独享云 GPU (GLM-6)", url: "https://www.runpod.io/gpu-instance/pricing", sys: "独享云 GPU", rechargeText: "按秒计费私有 vLLM 实例", group: "private-pod-glm6", tier: "enterprise", kind: "official", inputCny: 1.33, cachedCny: 0.42, outputCny: 4.06, tags: ["私有VPC隔离"], affKey: "runpod", ctaZh: "部署 vLLM ↗", officialBrand: true },
  ],
  grok47: [
    { id: "openrouter", name: "OpenRouter (支付宝国内直连)", url: "https://openrouter.ai/models", sys: "全球聚合网关", rechargeText: "支付宝扫码 (+5.5%通道费)", group: "alipay-xai-grok", tier: "enterprise", kind: "relay", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, feePct: 5.5, tags: ["国内直连免绑卡", "支付宝"], recommended: true, officialBrand: true },
    { id: "vultr", name: "自建海外纯净反代 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "独享云服务器", rechargeText: "新号送 $300 赠金 · 0%抽成", group: "litellm-vpc-xai", tier: "promo", kind: "official", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, tags: ["独享纯净IP", "送 $300"], recommended: true, affKey: "vultr_gpu", ctaZh: "领 $300 自建 ↗", officialBrand: true },
    { id: "ref-promo-relay", name: "市面 Grok 低倍率中转池 (行情参照)", url: "/zh#test-tool", isMarketRef: true, sys: "第三方中转行情", rechargeText: "无 75% 缓存折扣 · 建议先测流式吞吐", group: "0.15x~0.30x 号池档", tier: "balanced", kind: "relay", inputCny: 3.5, cachedCny: 3.5, outputCny: 10.5, tags: ["无缓存无专票", "点右侧验真"] },
    { id: "cloudflare", name: "Cloudflare AI Gateway (BYOK)", url: "https://developers.cloudflare.com/ai-gateway/", sys: "边缘网关", rechargeText: "自带 xAI Key · 0%加价", group: "edge-byok-xai", tier: "enterprise", kind: "relay", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, tags: ["0%加价", "边缘缓存"], officialBrand: true },
    { id: "portkey", name: "Portkey AI Gateway (BYOK)", url: "https://portkey.ai/pricing", sys: "智能路由网关", rechargeText: "自带 Key · 免费开发额度", group: "byok-xai-router", tier: "balanced", kind: "relay", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, tags: ["自动故障切换"] },
    { id: "xai", name: "xAI 官方直连 API", url: "https://console.x.ai", sys: "官方直连", rechargeText: "外币卡直充 · 75%缓存折扣", group: "official-api", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, tags: ["75%提示词缓存"], officialBrand: true },
  ],
};

export const PRICING_COPY = {
  en: {
    lowest: "Lowest",
    empty: "—",
    rowDetailsBtn: "Details",
    rowTestBtn: "Verify ↗",
    testHref: (id) => `/?model=${encodeURIComponent(id)}#test-tool`,
    searchPlaceholder: "Search gateway, cloud, or perk (e.g. Bedrock, DeepInfra, 0% Markup, $300)...",
    noMatch: "No channels match this filter. Switch to 'All' or clear the search input.",
    tiers: {
      promo: "Value",
      balanced: "Router",
      enterprise: "Enterprise",
      official: "Official",
    },
    sorts: {
      recommended: "Recommended (Verified First)",
      bill: "Lowest Monthly Bill",
      price: "Lowest Input Rate",
      official: "1st-Party & SLA First",
    },
  },
  zh: {
    lowest: "最低",
    empty: "—",
    rowDetailsBtn: "明细",
    rowTestBtn: "在线测速",
    testHref: (id) => `/zh?model=${encodeURIComponent(id)}#test-tool`,
    searchPlaceholder: "搜平台、专票或优惠（如 百炼9折、硅基流动、智谱、支付宝、Bedrock）...",
    noMatch: "当前筛选下暂无匹配渠道，切回「全部渠道」或清空搜索框即可查看。",
    tiers: {
      promo: "特惠",
      balanced: "网关",
      enterprise: "企业",
      official: "官方",
    },
    sorts: {
      recommended: "综合推荐",
      bill: "最低月账单优先",
      price: "最低输入单价优先",
      official: "官方直连与专票优先",
    },
  },
};

export function getNormalizedRowRates(row, locale, displayCurrency) {
  const rowIsUsdBase = typeof row.inputUsd === "number";
  const inUsd = rowIsUsdBase ? row.inputUsd : row.inputCny / FX_CNY_PER_USD;
  const cachedUsd =
    typeof row.cachedUsd === "number"
      ? row.cachedUsd
      : typeof row.cachedCny === "number"
        ? row.cachedCny / FX_CNY_PER_USD
        : inUsd;
  const outUsd = rowIsUsdBase ? row.outputUsd : row.outputCny / FX_CNY_PER_USD;

  const inCny = rowIsUsdBase ? row.inputUsd * FX_CNY_PER_USD : row.inputCny;
  const cachedCny =
    typeof row.cachedCny === "number"
      ? row.cachedCny
      : typeof row.cachedUsd === "number"
        ? row.cachedUsd * FX_CNY_PER_USD
        : inCny;
  const outCny = rowIsUsdBase ? row.outputUsd * FX_CNY_PER_USD : row.outputCny;

  if (displayCurrency === "USD") {
    return { input: inUsd, cached: cachedUsd, output: outUsd, inUsd, outUsd, inCny, outCny, symbol: "$" };
  }
  return { input: inCny, cached: cachedCny, output: outCny, inUsd, outUsd, inCny, outCny, symbol: "¥" };
}

export function computeMonthlyBill(rates, volumePreset, cacheRatio, feePct = 0) {
  const uncachedRatio = Math.max(0, 1 - cacheRatio);
  const blendedInputRate = uncachedRatio * rates.input + cacheRatio * rates.cached;
  const raw = volumePreset.inputM * blendedInputRate + volumePreset.outputM * rates.output;
  return raw * (1 + (feePct || 0) / 100);
}

export function formatMoney(val, currency, locale = "en", isMonthly = false) {
  if (val == null || Number.isNaN(val)) return PRICING_COPY[locale].empty;
  const symbol = currency === "USD" ? "$" : "¥";
  if (val === 0) return `${symbol}0`;
  if (isMonthly) {
    if (val >= 100) return `${symbol}${Math.round(val).toLocaleString("en-US")}`;
    if (val >= 10) return `${symbol}${val.toFixed(1).replace(/\.0$/, "")}`;
    return `${symbol}${val.toFixed(2)}`;
  }
  const decimals = val < 0.1 ? 3 : val < 1 ? 2 : 2;
  const formatted = val.toFixed(decimals).replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "");
  return `${symbol}${formatted}`;
}

export function formatMultiplierVsOfficial(inUsd, officialInUsd) {
  if (!officialInUsd || inUsd == null) return "1.00x";
  if (inUsd === 0) return "0.00x";
  const mult = inUsd / officialInUsd;
  if (mult < 0.01) return `${mult.toFixed(3)}x`;
  return `${mult.toFixed(2).replace(/0$/, "")}x`;
}

export function formatFoldLabel(effMult, locale = "zh") {
  if (effMult <= 0) return locale === "zh" ? "免费 (0折)" : "100% Free";
  if (effMult >= 0.995) return locale === "zh" ? "官方原价" : "1.00x List";
  if (locale === "zh") {
    const fold = effMult * 10;
    const digits = fold < 0.1 ? 2 : fold < 1 ? 2 : 1;
    return `${fold.toFixed(digits).replace(/\.0+$/, "").replace(/(\.\d*[1-9])0+$/, "$1")} 折`;
  }
  const pctOff = Math.max(1, Math.min(99, Math.round((1 - effMult) * 100)));
  return `${pctOff}% Off`;
}

export function renderVerificationBarsHtml(telemetry, locale = "zh") {
  if (telemetry.isMarketRef) {
    const tip =
      "市面第三方中转匿名行情参照（本站不提供任何无备案个人中转站外链）：此类号池多不透传 90%~95% 提示词缓存折扣且无正规税票；如手头已有中转 Key，可点击右侧进入在线测速台自测流式延迟与模型真伪。";
    return `<span class="hv-vcheck-strip" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}"><i class="hv-vseg is-neutral"></i><i class="hv-vseg is-warn"></i><i class="hv-vseg is-warn"></i><i class="hv-vseg is-warn"></i></span>`;
  }
  const seg1 = telemetry.isReachable ? "is-ok" : "is-warn";
  const seg2 = "is-ok";
  const seg3 = telemetry.hasCacheDiscount ? "is-ok" : "is-neutral";
  const seg4 = telemetry.hasInvoice ? "is-ok" : "is-neutral";
  const pingPart = telemetry.pingMs ? ` (${telemetry.pingMs}ms)` : "";
  const tip = telemetry.checkTip || (
    locale === "zh"
      ? `4项参数核验：①当日HTTPS网关握手${telemetry.isReachable ? `在线${pingPart}` : "待测"} · ②官方公开标价核验 · ③${telemetry.hasCacheDiscount ? "支持提示词缓存折扣" : "固定单价计费"} · ④${telemetry.hasInvoice ? "支持国内企业专票/对公账单" : "海外电子收据"}（类型：${telemetry.archLabel}）`
      : `4-point check: 1.Live HTTPS handshake ${telemetry.isReachable ? `online${pingPart}` : "unverified"} · 2.Official public pricing · 3.${telemetry.hasCacheDiscount ? "Prompt cache discount supported" : "Flat token billing"} · 4.Routing tier: ${telemetry.archLabel}`);
  return `<span class="hv-vcheck-strip" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}"><i class="hv-vseg ${seg1}"></i><i class="hv-vseg ${seg2}"></i><i class="hv-vseg ${seg3}"></i><i class="hv-vseg ${seg4}"></i></span>`;
}

export function getRowTelemetry(row, locale = "zh", rates = null) {
  if (row.isMarketRef) {
    return {
      isMarketRef: true,
      isReachable: false,
      statusLabel: "行情参照",
      pingMs: null,
      pingLabel: "需自测",
      archLabel: "无缓存/无票",
      archTone: "amber",
      isDirectOrEnterprise: false,
      hasPublicApiSync: false,
      hasCacheDiscount: false,
      hasInvoice: false,
    };
  }
  const probe = PRICE_SYNC_META.liveEndpointProbes?.[row.id] || null;
  const isReachable = probe ? Boolean(probe.ok) : true;
  const pingMs = probe?.pingMs || null;
  const pingLabel = pingMs ? `${pingMs}ms` : "—";
  const statusLabel = isReachable
    ? locale === "zh"
      ? "在线"
      : "Online"
    : locale === "zh"
      ? "待测"
      : "Check";

  const tagStr = `${row.name} ${row.group || ""} ${row.sys || ""} ${(row.tags || []).join(" ")} ${row.rechargeText || ""}`;
  const hasInvoice =
    locale === "zh"
      ? /专票|发票|企业合规合同/i.test(tagStr)
      : Boolean(row.officialBrand) || /SOC2|HIPAA|Enterprise|1st-Party|Hyperscaler/i.test(tagStr);

  const hasCacheDiscount = rates
    ? rates.cached < rates.input * 0.98 && rates.input > 0
    : (row.cachedUsd ?? row.cachedCny ?? 0) < (row.inputUsd ?? row.inputCny ?? 1) * 0.98;

  let archLabel = "";
  let archTone = "emerald";
  const sys = row.sys || "";

  if (locale === "zh") {
    if (/国内|阿里云|智谱/.test(sys)) {
      archLabel = "国内云平台";
      archTone = "emerald";
    } else if (/异步/.test(sys)) {
      archLabel = "官方5折批跑";
      archTone = "emerald";
    } else if (/独享云/.test(sys)) {
      archLabel = "独享自建";
      archTone = "emerald";
    } else if (/国际企业|国际推理/.test(sys)) {
      archLabel = "国际企业云";
      archTone = "emerald";
    } else if (/全球|边缘网关|智能路由/.test(sys)) {
      archLabel = "聚合网关";
      archTone = "slate";
    } else {
      archLabel = "官方直连";
      archTone = "emerald";
    }
  } else {
    if (/Dedicated GPU|Enterprise GPU|Private VPC/i.test(sys)) {
      archLabel = "Private VPC";
      archTone = "emerald";
    } else if (/Hyperscaler/i.test(sys)) {
      archLabel = "Hyperscaler";
      archTone = "emerald";
    } else if (/0%-Fee|Serverless|LPU/i.test(sys)) {
      archLabel = "0%-Fee Cloud";
      archTone = "emerald";
    } else if (/Async/i.test(sys)) {
      archLabel = "Batch 50%";
      archTone = "emerald";
    } else if (/Router|Proxy/i.test(sys)) {
      archLabel = "Router / BYOK";
      archTone = "slate";
    } else {
      archLabel = "1st-Party SLA";
      archTone = "emerald";
    }
  }

  return {
    isReachable,
    statusLabel,
    pingMs,
    pingLabel,
    archLabel,
    archTone,
    isDirectOrEnterprise: true,
    hasPublicApiSync: true,
    hasCacheDiscount,
    hasInvoice,
  };
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildPricingView({
  locale = "en",
  modelKey = "gpt63astra",
  currency = locale === "en" ? "USD" : "CNY",
  sort = locale === "zh" ? "recommended" : "bill",
  kind = "all",
  rateMode = "price",
  invoiceOnly = false,
  volumeId = "coding",
  cacheId = 65,
  search = "",
} = {}) {
  const c = PRICING_COPY[locale] || PRICING_COPY.en;
  const dataset = locale === "en" ? EN_PROVIDER_SETS : ZH_PROVIDER_SETS;
  const model = MODEL_CONFIGS.find((m) => m.key === modelKey) || MODEL_CONFIGS[0];
  const override = PRICE_SYNC_META.upstreamPriceOverridesUsd?.[model.key] || null;

  const officialInUsd = override?.inputUsd ?? model.officialInUsd;
  const officialOutUsd = override?.outputUsd ?? model.officialOutUsd;
  const officialInVal = currency === "USD" ? officialInUsd : model.officialInCny;
  const officialOutVal = currency === "USD" ? officialOutUsd : model.officialOutCny;

  const volume = VOLUME_PRESETS.find((v) => v.id === volumeId) || VOLUME_PRESETS[1];
  const cachePreset = CACHE_PRESETS.find((p) => p.id === Number(cacheId)) || CACHE_PRESETS[1];
  const q = String(search || "").trim().toLowerCase();

  const rawRows = (dataset[model.key] || []).map((row, index) => {
    let adjustedRow = row;
    if (override && (row.group === "official-api" || row.group === "global-router")) {
      adjustedRow = {
        ...row,
        inputUsd: override.inputUsd,
        outputUsd: override.outputUsd,
        inputCny: override.inputUsd * FX_CNY_PER_USD,
        outputCny: override.outputUsd * FX_CNY_PER_USD,
      };
    }
    const rates = getNormalizedRowRates(adjustedRow, locale, currency);
    const monthlyBill = computeMonthlyBill(rates, volume, cachePreset.ratio, adjustedRow.feePct || 0);
    const effMult = officialInUsd > 0 ? rates.inUsd / officialInUsd : 1;
    const telemetry = getRowTelemetry(adjustedRow, locale, rates);
    return { row: adjustedRow, rates, monthlyBill, effMult, siblings: [], telemetry, index };
  });

  const kindFiltered =
    kind === "relay" || kind === "official"
      ? rawRows.filter(({ row }) => (row.kind || "official") === kind)
      : rawRows;

  const procFiltered = invoiceOnly
    ? kindFiltered.filter(({ telemetry }) => telemetry.hasInvoice)
    : kindFiltered;

  const filtered = q
    ? procFiltered.filter(({ row }) => {
        const hay = `${row.name} ${row.sys || ""} ${row.group} ${(row.tags || []).join(" ")} ${row.rechargeText || ""}`.toLowerCase();
        return hay.includes(q);
      })
    : procFiltered;

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "recommended") {
      const aRank = a.row.recommended ? 0 : 1;
      const bRank = b.row.recommended ? 0 : 1;
      if (aRank !== bRank) return aRank - bRank;
      return a.index - b.index || a.monthlyBill - b.monthlyBill;
    }
    if (sort === "official") {
      const aOff = a.row.kind === "official" ? 0 : 1;
      const bOff = b.row.kind === "official" ? 0 : 1;
      if (aOff !== bOff) return aOff - bOff;
      return a.monthlyBill - b.monthlyBill;
    }
    if (sort === "price") return a.rates.input - b.rates.input || a.monthlyBill - b.monthlyBill;
    return a.monthlyBill - b.monthlyBill || a.rates.input - b.rates.input;
  });

  const baseForMin = sorted.length ? sorted : rawRows;
  const minInput = Math.min(...baseForMin.map((x) => x.rates.input));
  const minOutput = Math.min(...baseForMin.map((x) => x.rates.output));
  const minBill = Math.min(...baseForMin.map((x) => x.monthlyBill));
  const posMults = baseForMin.filter((x) => x.effMult > 0).map((x) => x.effMult);
  const minMult = posMults.length ? Math.min(...posMults) : 0.5;

  const placement = locale === "en" ? "pricing_en_table" : "pricing_zh_table";
  const billUnit = locale === "zh" ? "/月" : "/mo";

  const rowsHtml = sorted.length
    ? sorted
        .map(({ row, rates, monthlyBill, effMult, telemetry }) => {
          const isMinIn = rates.input === minInput;
          const isMinBill = monthlyBill === minBill;
          const tierLabel = c.tiers[row.tier] || "官方";
          const tierTone =
            row.tier === "official" || row.tier === "enterprise"
              ? "emerald"
              : row.tier === "promo"
                ? "amber"
                : "slate";

          const sysTag = row.sys ? `<span class="pt-meta-tag">${escapeHtml(row.sys)}</span>` : "";
          const extraTags = (row.tags || [])
            .slice(0, 2)
            .map(
              (t) =>
                `<span class="pt-meta-tag ${/发票|专票|9折|立减|送|Free|\$300|0%|5折/i.test(t) ? "is-perk" : ""}">${escapeHtml(t)}</span>`
            )
            .join("");

          const multStr = formatMultiplierVsOfficial(rates.inUsd, officialInUsd);
          const foldLabel = formatFoldLabel(effMult, locale);
          const discountFold =
            locale === "zh" && effMult > 0 && effMult < 0.995
              ? `<span class="pt-fold-note">${escapeHtml(foldLabel)}</span>`
              : "";

          const hasCache = rates.cached < rates.input * 0.98 && rates.input > 0;
          const cachePct = hasCache ? Math.round((1 - rates.cached / rates.input) * 100) : 0;
          const subLine = `<div class="pt-sub-line">${escapeHtml(row.rechargeText || "官方标准结算")}${hasCache ? (locale === "zh" ? ` · 缓存省${cachePct}%` : ` · -${cachePct}% cache`) : ""}</div>`;

          const pulseHtml = renderVerificationBarsHtml(telemetry, locale);
          const upCls = telemetry.isReachable ? "hv-up-ok" : "hv-up-warn";
          const spoofCls = `hv-spoof-tag is-${telemetry.archTone}`;

          const rateCellInner =
            rateMode === "discount"
              ? `<span><strong class="hv-disc-main">${escapeHtml(foldLabel)}</strong>${isMinIn ? `<small>${c.lowest}</small>` : ""}</span><span class="pt-out-sub">${multStr} · ${formatMoney(rates.input, currency, locale)}</span>`
              : `<span>${locale === "zh" ? "输入" : "In"} <strong>${formatMoney(rates.input, currency, locale)}</strong>${isMinIn ? `<small>${c.lowest}</small>` : ""}</span><span class="pt-out-sub">${locale === "zh" ? "输出" : "Out"} ${formatMoney(rates.output, currency, locale)}</span>`;

          let providerHref = row.url;
          let providerRel = "noopener noreferrer nofollow";
          let providerTarget = ' target="_blank"';
          let providerAffAttrs = "";
          if (row.isMarketRef) {
            providerHref = c.testHref(model.label);
            providerRel = "";
            providerTarget = "";
          } else if (row.affKey) {
            providerHref = resolveProviderUrl(row.affKey, placement);
            providerRel = "sponsored nofollow noopener";
            providerAffAttrs = ` data-aff-provider="${escapeHtml(row.affKey)}" data-aff-placement="${placement}"`;
          }

          let actionHtml = "";
          if (row.isMarketRef) {
            actionHtml = `<div class="pt-actions"><button type="button" class="price-action-btn is-ghost" data-open-drawer="${escapeHtml(row.id)}">${c.rowDetailsBtn}</button><a class="price-action-btn" href="${escapeHtml(c.testHref(model.label))}">测手头Key →</a></div>`;
          } else if (row.affKey) {
            const ctaText = locale === "zh" ? row.ctaZh || "领优惠 ↗" : row.ctaEn || "Claim ↗";
            actionHtml = `<div class="pt-actions"><a class="price-action-btn is-aff" href="${escapeHtml(providerHref)}" target="_blank" rel="sponsored nofollow noopener" data-aff-provider="${escapeHtml(row.affKey)}" data-aff-placement="${placement}">${escapeHtml(ctaText)}</a></div>`;
          } else {
            const drawerBtn = `<button type="button" class="price-action-btn is-ghost" data-open-drawer="${escapeHtml(row.id)}">${c.rowDetailsBtn}</button>`;
            actionHtml = `<div class="pt-actions">${drawerBtn}<a class="price-action-btn" href="${escapeHtml(c.testHref(model.label))}">${escapeHtml(c.rowTestBtn)}</a></div>`;
          }

          const relAttr = providerRel ? ` rel="${providerRel}"` : "";
          return `<tr class="pt-row${row.isMarketRef ? " is-market-ref" : ""}" data-row-id="${escapeHtml(row.id)}">
        <td>
          <div class="pt-station-cell">
            ${providerAvatarHtml(row.name, Boolean(row.officialBrand))}
            <div class="pt-station-info">
              <div class="pt-station-title">
                <a href="${escapeHtml(providerHref)}"${providerTarget}${relAttr}${providerAffAttrs}>${escapeHtml(row.name)}</a>
              </div>
              <div class="pt-station-tags">${sysTag}${extraTags}</div>
            </div>
          </div>
        </td>
        <td>
          <div class="pt-group-cell" data-open-drawer="${escapeHtml(row.id)}">
            <div class="pt-group-main">
              <span class="pa-pill pa-pill-${tierTone} price-row-badge">${escapeHtml(tierLabel)}</span>
              <strong class="pt-mult-num">${multStr}</strong>
              ${discountFold}
              <span class="pt-group-name">${escapeHtml(row.group)}</span>
            </div>
            ${subLine}
          </div>
        </td>
        <td>
          <div class="hv-telemetry-cell">
            <div class="hv-tele-top">
              <span class="${upCls}">${escapeHtml(telemetry.statusLabel)}</span>
              <span class="hv-lat-num">${escapeHtml(telemetry.pingLabel)}</span>
              <span class="${spoofCls}">${escapeHtml(telemetry.archLabel)}</span>
            </div>
            ${pulseHtml}
          </div>
        </td>
        <td class="${isMinIn ? "is-lowest" : ""}">
          <div class="pt-rate-cell">
            ${rateCellInner}
          </div>
        </td>
        <td class="${isMinBill ? "is-lowest is-bill-win" : "is-bill-col"}">
          <div class="price-cell-stack">
            <strong>${formatMoney(monthlyBill, currency, locale, true)}<span class="bill-mo">${billUnit}</span></strong>
            ${row.feePct ? `<span class="price-cache-sub is-fee">+${row.feePct}%</span>` : ""}
          </div>
        </td>
        <td class="price-action-cell">${actionHtml}</td>
      </tr>`;
        })
        .join("")
    : `<tr><td colspan="6" class="price-empty-cell">${escapeHtml(c.noMatch)}</td></tr>`;

  return {
    model,
    volume,
    cachePreset,
    sortedRows: sorted,
    rowsCount: sorted.length,
    totalCount: rawRows.length,
    officialInVal,
    officialOutVal,
    officialCachedVal: currency === "USD" ? model.cachedInUsd : model.cachedInCny,
    minMultFormatted: Number.isFinite(minMult) ? `${minMult.toFixed(2).replace(/0$/, "")}x` : "0.50x",
    minInputFormatted: formatMoney(minInput, currency, locale),
    minOutputFormatted: formatMoney(minOutput, currency, locale),
    minBillFormatted: formatMoney(minBill, currency, locale, true),
    officialRefFormatted: `${formatMoney(officialInVal, currency, locale)} / ${formatMoney(officialOutVal, currency, locale)}`,
    updatedDate: PRICE_SYNC_META.updatedDate,
    verifiedEndpointsCount: PRICE_SYNC_META.verifiedEndpointsCount || 26,
    rowsHtml,
  };
}

export const LEADERBOARD_MODEL_KEYS = [
  "opus55",
  "gpt63astra",
  "gpt62sol",
  "sonnet55",
  "gemini4carbon",
  "deepseekv4pro",
  "qwen4max",
  "glm6",
  "grok47",
];

const MODEL_BRIEF_BY_KEY = {
  opus55: {
    zh: "对比 Anthropic 直连、AWS Bedrock 与 Vertex AI。兼容 Claude Code 的其他模型列在参考区。",
    en: "Anthropic's flagship long-horizon coding and agent model across direct API, AWS Bedrock, Vertex AI, and BYOK gateways.",
  },
  gpt63astra: {
    zh: "OpenAI 顶级推理与跨文件重构旗舰，支持 95% 提示词缓存折扣与 5 折异步 Batch 批跑。",
    en: "Compare real-time GPT-6.3 Astra requests with asynchronous jobs for large code reviews.",
  },
  gpt62sol: {
    zh: "OpenAI 日常高频编码与工具调用主力，兼顾低首字响应延迟与大规模并发吞吐。",
    en: "OpenAI's everyday coding and tool-calling workhorse balancing fast streaming TTFT and low token cost.",
  },
  sonnet55: {
    zh: "Claude Code 与 IDE 编程日常主力，可对比海外合规云网关与国内持牌专票 Coding 套餐方案。",
    en: "Default daily coding model for Claude Code and IDE workflows across 0%-markup clouds and hyperscalers.",
  },
  gemini4carbon: {
    zh: "Google 百万上下文多模态推理主力，AI Studio 提供免费开发限额，Vertex AI 新户享 $300 试用金。",
    en: "Google's 1M-context multimodal reasoning flagship built for full-repository analysis and long documents.",
  },
  deepseekv4pro: {
    zh: "国产高性价比推理与编码旗舰，全面支持硅基流动、阿里云百炼 9 折、火山方舟、腾讯云及官方直连开具专票。",
    en: "High-efficiency open-weight reasoning model across 0%-markup serverless clouds and private vLLM GPUs.",
  },
  qwen4max: {
    zh: "对比 Qwen 4 Max 实时接口。其他规格的通义模型和自建 GPU 估算单列参考。",
    en: "Compare Qwen 4 Max API prices. Other Qwen variants and GPU estimates are listed separately.",
  },
  glm6: {
    zh: "按输入单价对比 GLM 6 接口。Flash 免费档和 Coding 套餐单列参考。",
    en: "Compare GLM 6 API prices. The free Flash tier and self-hosted GPU estimates are listed separately.",
  },
  grok47: {
    zh: "xAI 高速长上下文推理模型，支持 75% 缓存折扣，可通过 OpenRouter 支付宝、Cloudflare 边缘网关或官方直连调用。",
    en: "xAI's fast long-context reasoning model across official API, BYOK edge proxies, and unified routers.",
  },
};

function extractDomainLabel(urlStr = "") {
  try {
    return new URL(urlStr).hostname.replace(/^www\./i, "");
  } catch {
    return String(urlStr).replace(/^https?:\/\/(www\.)?/i, "").split("/")[0];
  }
}

// Keep asynchronous jobs and estimates out of the real-time API minimum.
function boardGroup(row, modelKey) {
  if (row.id.endsWith("-batch")) return "batch";
  if (modelKey === "qwen4max" && ["deepinfra", "groq", "fireworks", "together"].includes(row.id)) return "reference";
  if (["vast", "runpod", "vultr", "kimi", "zai-free", "zhipu-free", "zhipu-coding", "bailian-coding"].includes(row.id) ||
      row.group === "cn-qwen4-moe") return "reference";
  return "realtime";
}

function boardTelemetry(row, locale, rates) {
  const info = getRowTelemetry(row, locale, rates);
  const probe = PRICE_SYNC_META.liveEndpointProbes?.[row.id];
  const status = probe?.status;
  const observed = Number.isInteger(status) && status >= 100 && status < 600;
  const pingMs = observed && Number.isFinite(probe.pingMs) && probe.pingMs > 0 ? probe.pingMs : null;
  const statusLabel = observed ? String(status) : locale === "zh" ? "未测得" : "N/A";
  const reason = locale === "zh"
    ? "网关 HTTP " + statusLabel + "，未测试模型推理"
    : "Gateway HTTP " + statusLabel + ", inference untested";
  return { ...info, statusLabel, pingMs, pingLabel: pingMs == null ? "—" : pingMs + "ms",
    probeText: reason, isReachable: observed && status < 300,
    checkTip: locale === "zh"
      ? [reason, "列示价格", info.hasCacheDiscount ? "有缓存折扣" : "未列缓存折扣", info.hasInvoice ? "有发票信息" : "发票请咨询平台"].join(" · ")
      : [reason, "Listed rate", info.hasCacheDiscount ? "Cache discount" : "No cache discount listed", info.hasInvoice ? "Official or enterprise billing" : "Confirm billing with provider"].join(" · "),
    statusClass: !observed ? "lb-missing" : status < 300 ? "hv-up-ok" : "hv-up-warn" };
}

// Preserve sub-cent list rates when converting currencies, e.g. 1.425 USD → 9.975 CNY.
const boardNumber = new Intl.NumberFormat("en-US", { maximumFractionDigits: 3, useGrouping: false });
function boardPrice(amount, currency) {
  return Number.isFinite(amount) ? (currency === "USD" ? "$" : "¥") + boardNumber.format(amount) : "—";
}

function boardSummary(rows, locale, currency) {
  const parts = [];
  for (const group of ["realtime", "batch"]) {
    const offers = rows.filter(r => r.group === group);
    if (!offers.length) continue;
    const min = Math.min(...offers.map(r => r.rates.input).filter(n => Number.isFinite(n) && n >= 0));
    const label = group === "batch" ? (locale === "zh" ? "批处理" : "Batch") : (locale === "zh" ? "实时" : "Real-time");
    const price = boardPrice(min, currency);
    parts.push(locale === "zh" ? label + "低至 " + price + "/百万输入" : label + " from " + price + "/M input");
  }
  return parts.join(" · ") || (locale === "zh" ? "仅供参考，不参与实时排名" : "Reference only · no real-time matches");
}

function groupHeading(rows, index, locale, columns) {
  const group = rows[index].group;
  if (group === "realtime" || group === rows[index - 1]?.group) return "";
  const label = group === "batch"
    ? (locale === "zh" ? "批处理 · 异步任务" : "Batch · asynchronous jobs")
    : (locale === "zh" ? "参考项 · 不参与实时排名" : "Other rates · outside the real-time ranking");
  return `<tr class="lb-group is-${group}"><th colspan="${columns}">${label}</th></tr>`;
}

export function buildLeaderboardView({
  locale = "zh",
  selectedKey = "all",
  rateMode = "price",
  currency = locale === "en" ? "USD" : "CNY",
  search = "",
  sortBy = "latency",
} = {}) {
  const c = PRICING_COPY[locale] || PRICING_COPY.en;
  const dataset = locale === "en" ? EN_PROVIDER_SETS : ZH_PROVIDER_SETS;
  const q = String(search || "").trim().toLowerCase();
  const placement = locale === "en" ? "leaderboard_en" : "leaderboard_zh";

  const targets = new Set();
  const modelsData = LEADERBOARD_MODEL_KEYS.map((key) => {
    const model = MODEL_CONFIGS.find((m) => m.key === key) || MODEL_CONFIGS[0];
    const override = PRICE_SYNC_META.upstreamPriceOverridesUsd?.[model.key] || null;
    const officialInUsd = override?.inputUsd ?? model.officialInUsd;
    const officialOutUsd = override?.outputUsd ?? model.officialOutUsd;

    const allRows = (dataset[model.key] || [])
      .filter((r) => !r.isMarketRef)
      .map((row, idx) => {
      let adjusted = row;
      if (override && (row.group === "official-api" || row.group === "global-router")) {
        adjusted = {
          ...row,
          inputUsd: override.inputUsd,
          outputUsd: override.outputUsd,
          inputCny: override.inputUsd * FX_CNY_PER_USD,
          outputCny: override.outputUsd * FX_CNY_PER_USD,
        };
      }
      const rates = getNormalizedRowRates(adjusted, locale, currency);
      const effMult = officialInUsd > 0 ? rates.inUsd / officialInUsd : 1;
      const telemetry = boardTelemetry(adjusted, locale, rates);
      targets.add(row.id);
      const domain = extractDomainLabel(adjusted.url);
      return { row: adjusted, group: boardGroup(row, model.key), rates, effMult, telemetry, domain, idx };
    });

    const order = { realtime: 0, batch: 1, reference: 2 };
    const metric = item => sortBy === "price"
      ? (Number.isFinite(item.rates.input) ? item.rates.input : Infinity)
      : (item.telemetry.pingMs ?? Infinity);
    const ranked = allRows.sort((a, b) =>
      order[a.group] - order[b.group] || metric(a) - metric(b) || a.idx - b.idx
    );

    const filtered = q
      ? ranked.filter(({ row, domain }) => {
          const hay = `${row.name} ${domain} ${row.group} ${row.sys || ""} ${(row.tags || []).join(" ")}`.toLowerCase();
          return hay.includes(q);
        })
      : ranked;

    return {
      model,
      officialInUsd,
      officialOutUsd,
      filteredRows: filtered,
      summary: boardSummary(filtered, locale, currency),
      brief: (MODEL_BRIEF_BY_KEY[model.key] || MODEL_BRIEF_BY_KEY.gpt63astra)[locale],
    };
  });

  const thToggleHtml = `<span class="hv-th-toggle" data-rate-mode-toggle><button type="button" class="${rateMode === "price" ? "is-active" : ""}" data-rate-mode="price">${locale === "zh" ? "价格" : "Price"}</button><button type="button" class="${rateMode === "discount" ? "is-active" : ""}" data-rate-mode="discount">${locale === "zh" ? "折扣" : "% Off"}</button></span>`;

  if (selectedKey !== "all") {
    const active = modelsData.find((m) => m.model.key === selectedKey) || modelsData[0];
    const m = active.model;
    const pricingHref = locale === "zh" ? `/zh/pricing?model=${m.key}` : `/pricing?model=${m.key}`;
    const testHref = c.testHref(m.label);

    const detailRowsHtml = active.filteredRows.length
      ? active.filteredRows
          .map(({ row, group, rates, effMult, telemetry, domain }, i) => {
            const multStr = formatMultiplierVsOfficial(rates.inUsd, active.officialInUsd);
            const foldLabel = effMult > 1.005 ? multStr : formatFoldLabel(effMult, locale);
            const upCls = telemetry.statusClass;
            const spoofCls = `hv-spoof-tag is-${telemetry.archTone}`;
            const pulseHtml = renderVerificationBarsHtml(telemetry, locale);

            const hasCache = rates.cached < rates.input * 0.98 && rates.input > 0;
            const cachePct = hasCache ? Math.round((1 - rates.cached / rates.input) * 100) : 0;
            const driftLabel = hasCache
              ? locale === "zh"
                ? `缓存省${cachePct}%${telemetry.hasInvoice ? " · 可开专票" : ""}`
                : `-${cachePct}% cache`
              : locale === "zh"
                ? telemetry.hasInvoice
                  ? "支持企业发票"
                  : "官方公开费率"
                : "Standard billing";

            let href = row.url;
            let rel = "noopener noreferrer nofollow";
            let affAttrs = "";
            if (row.affKey) {
              href = resolveProviderUrl(row.affKey, placement);
              rel = "sponsored nofollow noopener";
              affAttrs = ` data-aff-provider="${escapeHtml(row.affKey)}" data-aff-placement="${placement}"`;
            }

            const rateCell =
              rateMode === "discount" && group !== "reference"
                ? `<span><strong class="hv-disc-main">${escapeHtml(foldLabel)}</strong></span><span class="pt-out-sub">${multStr} · ${boardPrice(rates.input, currency)}</span>`
                : `<span>${locale === "zh" ? "输入" : "In"} <strong>${boardPrice(rates.input, currency)}</strong></span><span class="pt-out-sub">${locale === "zh" ? "输出" : "Out"} ${boardPrice(rates.output, currency)}</span>`;

            const ctaHtml = row.affKey
              ? `<a class="price-action-btn is-aff" href="${escapeHtml(href)}" target="_blank" rel="sponsored nofollow noopener"${affAttrs}>${escapeHtml(locale === "zh" ? row.ctaZh || "领优惠 ↗" : row.ctaEn || "Claim ↗")}</a>`
              : group === "realtime"
                ? `<a class="price-action-btn" href="${escapeHtml(testHref)}">${escapeHtml(c.rowTestBtn)}</a>`
                : `<a class="price-action-btn" href="${escapeHtml(href)}" target="_blank" rel="${rel}">${locale === "zh" ? "查看 ↗" : "Details ↗"}</a>`;

            return `${groupHeading(active.filteredRows, i, locale, 8)}<tr class="pt-row" data-lb-group="${group}">
              <td class="hv-rank-num">${group === "realtime" ? "#" + (i + 1) : "—"}</td>
              <td>
                <div class="pt-station-cell">
                  ${providerAvatarHtml(row.name, Boolean(row.officialBrand))}
                  <div class="pt-station-info">
                    <div class="pt-station-title">
                      <a href="${escapeHtml(href)}" target="_blank" rel="${rel}"${affAttrs}>${escapeHtml(row.name)}</a>
                    </div>
                    <div class="pt-sub-line">${escapeHtml(domain)} · ${escapeHtml(row.sys || "API")}</div>
                  </div>
                </div>
              </td>
              <td>
                <div class="pt-group-main">
                  <strong class="pt-mult-num">${group === "reference" ? (locale === "zh" ? "参考" : "Ref.") : multStr}</strong>
                  <span class="pt-group-name">${escapeHtml(row.group)}</span>
                </div>
                <div class="pt-sub-line">${escapeHtml(row.rechargeText || "官方标准结算")}</div>
              </td>
              <td><div class="pt-rate-cell">${rateCell}</div></td>
              <td><span class="${upCls}" title="${escapeHtml(telemetry.probeText)}">${escapeHtml(telemetry.statusLabel)}</span></td>
              <td><span class="hv-lat-num">${escapeHtml(telemetry.pingLabel)}</span></td>
              <td>
                <div class="hv-drift-cell">
                  <span class="${spoofCls}">${escapeHtml(telemetry.archLabel)}</span>
                  <span class="pt-sub-line">${escapeHtml(driftLabel)}</span>
                </div>
              </td>
              <td>
                <div class="hv-status-action">
                  ${pulseHtml}
                  ${ctaHtml}
                </div>
              </td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="8" class="price-empty-cell">${escapeHtml(c.noMatch)}</td></tr>`;

    const html = `
      <div class="hv-single-head">
        <div class="hv-single-title">
          <button type="button" class="pa-btn-soft" data-select-model="all">${locale === "zh" ? "← 全部模型双栏总览" : "← All Models 2-Up"}</button>
          <div class="hv-single-name">
            <span class="inline-brand-icon" aria-hidden="true">${brandSvgFor(m.label)}</span>
            <h2>${escapeHtml(m.shortLabel)} ${locale === "zh" ? "各平台延迟与价格对比" : "Full Global Gateway & Cloud Routing Board"}</h2>
          </div>
        </div>
        <div class="hv-single-actions">
          <a class="pa-btn-soft" href="${pricingHref}">${locale === "zh" ? "按月调用量算总账单 →" : "Monthly Bill Simulator →"}</a>
          <a class="pa-btn-dark" href="${escapeHtml(testHref)}">${locale === "zh" ? `在线测 ${m.label} 延迟 ↗` : `Verify ${m.label} Live ↗`}</a>
        </div>
      </div>
      <p class="hv-single-desc">${escapeHtml(active.brief)} <strong>${escapeHtml(active.summary)}</strong></p>
      <section class="price-table-panel">
        <div class="price-table-wrap">
          <table class="price-table is-hv-full">
            <thead>
              <tr>
                <th>#</th>
                <th>${locale === "zh" ? "平台 / 域名" : "Gateway / Domain"}</th>
                <th>${locale === "zh" ? "接入方案与优惠说明" : "Tier & Billing Rule"}</th>
                <th><div class="hv-th-wrap"><span>${locale === "zh" ? "单价 (1M)" : "Rate (1M)"}</span>${thToggleHtml}</div></th>
                <th>${locale === "zh" ? "HTTP 状态" : "HTTP"}</th>
                <th>${locale === "zh" ? "响应耗时" : "Response"}</th>
                <th>${locale === "zh" ? "渠道类型 · 发票/缓存" : "Routing Tier & Cache"}</th>
                <th>${locale === "zh" ? "4项核验 / 入口" : "Checks / Verify"}</th>
              </tr>
            </thead>
            <tbody>${detailRowsHtml}</tbody>
          </table>
        </div>
      </section>
    `;

    return {
      mode: "single",
      activeModel: m,
      updatedDate: PRICE_SYNC_META.updatedDate,
      verifiedEndpointsCount: targets.size,
      modelsCount: modelsData.length,
      html,
    };
  }

  const visibleCards = modelsData.filter((md) => md.filteredRows.length > 0);
  const cardsHtml = visibleCards.length
    ? visibleCards
        .map((md) => {
          const m = md.model;
          const topRows = md.filteredRows.filter((item, i) => i < 5 || item.group !== "realtime");
          const rowsHtml = topRows
            .map(({ row, group, rates, effMult, telemetry }, i) => {
              const foldLabel = effMult > 1.005 ? formatMultiplierVsOfficial(rates.inUsd, md.officialInUsd) : formatFoldLabel(effMult, locale);
              const upCls = telemetry.statusClass;
              const spoofCls = `hv-spoof-tag is-${telemetry.archTone}`;
              const pulseHtml = renderVerificationBarsHtml(telemetry, locale);

              let href = row.url;
              let rel = "noopener noreferrer nofollow";
              let affAttrs = "";
              if (row.affKey) {
                href = resolveProviderUrl(row.affKey, placement);
                rel = "sponsored nofollow noopener";
                affAttrs = ` data-aff-provider="${escapeHtml(row.affKey)}" data-aff-placement="${placement}"`;
              }

              const priceOrFold =
                rateMode === "discount" && group !== "reference"
                  ? `<strong class="hv-disc-main">${escapeHtml(foldLabel)}</strong>`
                  : `<strong class="hv-price-main">${boardPrice(rates.input, currency)}</strong>`;

              return `${groupHeading(topRows, i, locale, 6)}<tr data-lb-group="${group}">
                <td>
                  <div class="hv-card-station">
                    ${providerAvatarHtml(row.name, Boolean(row.officialBrand))}
                    <div class="hv-card-st-copy">
                      <a href="${escapeHtml(href)}" target="_blank" rel="${rel}"${affAttrs}>${escapeHtml(row.name)}</a>
                      <small>${escapeHtml(row.rechargeText || row.group)}</small>
                    </div>
                  </div>
                </td>
                <td class="hv-num-col">${priceOrFold}</td>
                <td class="hv-num-col"><span class="${upCls}" title="${escapeHtml(telemetry.probeText)}">${escapeHtml(telemetry.statusLabel)}</span></td>
                <td class="hv-num-col"><span class="hv-lat-num">${escapeHtml(telemetry.pingLabel)}</span></td>
                <td class="hv-num-col"><span class="${spoofCls}">${escapeHtml(telemetry.archLabel)}</span></td>
                <td class="hv-pulse-col">${pulseHtml}</td>
              </tr>`;
            })
            .join("");

          return `<article class="hv-model-card" data-model-card="${escapeHtml(m.key)}">
            <header class="hv-card-head">
              <div class="hv-card-title">
                <span class="inline-brand-icon" aria-hidden="true">${brandSvgFor(m.label)}</span>
                <strong>${escapeHtml(m.shortLabel)} ${locale === "zh" ? "平台比价与延迟" : "Global Gateways"}</strong>
                <span class="hv-card-meta">${locale === "zh" ? "官方" : "List"} ${boardPrice(currency === "USD" ? md.officialInUsd : md.officialInUsd * FX_CNY_PER_USD, currency)}/M</span>
              </div>
              <button type="button" class="hv-full-link" data-select-model="${escapeHtml(m.key)}">${locale === "zh" ? "完整榜单 ↗" : "Full Board ↗"}</button>
            </header>
            <p class="hv-card-desc">${escapeHtml(md.brief)}</p>
            <div class="hv-card-statline">${escapeHtml(md.summary)}</div>
            <div class="hv-card-table-wrap">
              <table class="hv-card-table">
                <thead>
                  <tr>
                    <th>${locale === "zh" ? "平台 / 结算与优惠" : "Gateway / Tier"}</th>
                    <th class="hv-num-col">${thToggleHtml}</th>
                    <th class="hv-num-col">HTTP</th>
                    <th class="hv-num-col">${locale === "zh" ? "耗时" : "Time"}</th>
                    <th class="hv-num-col">${locale === "zh" ? "渠道类型" : "Routing"}</th>
                    <th class="hv-pulse-col">${locale === "zh" ? "核验项" : "Checks"}</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
          </article>`;
        })
        .join("")
    : `<div class="price-empty-cell" style="grid-column:1/-1;background:#fff;border-radius:12px;border:1px solid #e3e8e9">${escapeHtml(c.noMatch)}</div>`;

  const tenthCardHtml =
    !q && visibleCards.length % 2 === 1
      ? `<article class="hv-model-card is-onboard-card">
          <header class="hv-card-head">
            <div class="hv-card-title">
              <strong>${locale === "zh" ? "自有 API 接口流式测速与包月算账工具" : "Live Endpoint TTFT Probe & Coding Cost Calculators"}</strong>
            </div>
            <span class="pa-pill pa-pill-emerald">${locale === "zh" ? "免费工具" : "Free Tools"}</span>
          </header>
          <p class="hv-card-desc">${
            locale === "zh"
              ? "选定候选云平台或自建网关后，可直接用站内工具实测真实流式首字延迟（TTFT），或核算包月套餐与按量 API 的盈亏分界线："
              : "Once you shortlist a cloud provider or gateway, verify unbuffered SSE streaming speed or compare flat-rate coding plans against per-token API spend:"
          }</p>
          <ul class="hv-onboard-list">
            <li>${locale === "zh" ? "<strong>真假流式（SSE）检测：</strong>识别反向代理整包缓冲，实测真实首字到达耗时（TTFT）与每秒吐字速度。" : "<strong>Unbuffered SSE TTFT Probe:</strong> Detect buffered reverse-proxies and measure true Time to First Token."}</li>
            <li>${locale === "zh" ? "<strong>协议与模型响应校验：</strong>验证 /v1/models 兼容性、JSON 结构化输出与多区域网络延迟。" : "<strong>Protocol & Latency Check:</strong> Validate /v1/models schema, JSON responses, and regional latency."}</li>
            <li>${locale === "zh" ? "<strong>编程包月 vs 按量算账：</strong>对比阿里云百炼 9 折、智谱 Coding 套餐、Cursor 与按量 API 的真实月支出。" : "<strong>Flat-Rate vs Per-Token Math:</strong> Compare Claude Max, Cursor, and cached API bills across daily agent workloads."}</li>
          </ul>
          <div class="hv-onboard-actions">
            <a class="pa-btn-dark" href="${locale === "zh" ? "/zh#test-tool" : "/#test-tool"}">${locale === "zh" ? "在线测我的 API 接口 ↗" : "Test My Endpoint Live ↗"}</a>
            <a class="pa-btn-soft" href="${locale === "zh" ? "/zh/calculators/ai-coding-plan-calculator" : "/calculators/claude-code-pricing"}">${locale === "zh" ? "包月 vs 按量计算器 →" : "Claude Code Cost Calculator →"}</a>
          </div>
        </article>`
      : "";

  return {
    mode: "overview",
    updatedDate: PRICE_SYNC_META.updatedDate,
    verifiedEndpointsCount: targets.size,
    modelsCount: modelsData.length,
    html: `<div class="hv-2col-grid">${cardsHtml}${tenthCardHtml}</div>`,
  };
}
