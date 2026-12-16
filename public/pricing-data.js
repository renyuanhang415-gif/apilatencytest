/**
 * Shared LLM Pricing Dataset & Deterministic Static HTML Pre-Renderer
 * Used by both browser `/pricing.js` and Node `scripts/sync_llm_prices.mjs`.
 */
import { providerAvatarHtml } from "./brand-icons.js";
import { resolveProviderUrl } from "./affiliate-config.js";

export const FX_CNY_PER_USD = 7.0;

/* __SYNC_META_START__ */
export const PRICE_SYNC_META = {
  "updatedDate": "2026-12-16",
  "updatedAtIso": "2026-12-16T11:04:55Z",
  "sourceSummaryEn": "Auto-synced daily via OpenRouter & LiteLLM official public pricing feeds",
  "sourceSummaryZh": "每日自动同步 OpenRouter 与 LiteLLM 官方公开价格库 + 分层渠道实测校准",
  "openRouterModelsCount": 464,
  "litellmModelsCount": 5150,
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
      "inputUsd": 0.8882,
      "outputUsd": 1.5082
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
  "liveUpstreamCatalog": [
    {
      "id": "google/lyria-4",
      "name": "Google: Lyria 4",
      "ctxK": 1049,
      "inUsd": 0,
      "outUsd": 0
    },
    {
      "id": "qwen/qwen3.8-flash-next",
      "name": "Qwen: Qwen3.8 Flash Next",
      "ctxK": 262,
      "inUsd": 0.15,
      "outUsd": 0.5
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "DeepSeek: DeepSeek V4.1 Flash 1214",
      "ctxK": 1049,
      "inUsd": 0.15,
      "outUsd": 0.6
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1214:batch",
      "name": "DeepSeek: DeepSeek V4.1 Flash 1214 (batch)",
      "ctxK": 1049,
      "inUsd": 0.05,
      "outUsd": 0.2
    },
    {
      "id": "openai/gpt-6.3-astra",
      "name": "OpenAI: GPT-6.3 Astra",
      "ctxK": 1050,
      "inUsd": 8,
      "outUsd": 40
    },
    {
      "id": "openai/gpt-6.3-astra:batch",
      "name": "OpenAI: GPT-6.3 Astra (batch)",
      "ctxK": 1050,
      "inUsd": 4,
      "outUsd": 20
    },
    {
      "id": "google/gemini-nano-banana-3",
      "name": "Google: Nano Banana 3",
      "ctxK": 131,
      "inUsd": 1.5,
      "outUsd": 7.5
    },
    {
      "id": "qwen/qwen4-35b-a3b",
      "name": "Qwen: Qwen4 35B A3B",
      "ctxK": 1049,
      "inUsd": 0.024,
      "outUsd": 0.144
    },
    {
      "id": "qwen/qwen4-35b-a3b:tee",
      "name": "Qwen: Qwen4 35B A3B (TEE)",
      "ctxK": 1049,
      "inUsd": 0.029,
      "outUsd": 0.175
    },
    {
      "id": "minimax/minimax-m4",
      "name": "MiniMax: MiniMax M4",
      "ctxK": 1000,
      "inUsd": 0.8,
      "outUsd": 3.1
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "Z.ai: GLM 5.4",
      "ctxK": 1049,
      "inUsd": 1.4,
      "outUsd": 4.4
    },
    {
      "id": "amazon/ergo-1.0",
      "name": "Amazon Ergo",
      "ctxK": 1049,
      "inUsd": 1,
      "outUsd": 3
    },
    {
      "id": "amazon/ergo-1.0:tee",
      "name": "Amazon Ergo (TEE)",
      "ctxK": 1049,
      "inUsd": 0.637,
      "outUsd": 1.988
    },
    {
      "id": "mistralai/pixtral-large-2502",
      "name": "Mistral: Pixtral Large 2502",
      "ctxK": 128,
      "inUsd": 2,
      "outUsd": 6
    },
    {
      "id": "google/gemini-4-neon",
      "name": "Google: Gemini 4 Neon",
      "ctxK": 1049,
      "inUsd": 3,
      "outUsd": 15
    },
    {
      "id": "google/gemini-4-neon:batch",
      "name": "Google: Gemini 4 Neon (batch)",
      "ctxK": 1049,
      "inUsd": 1.5,
      "outUsd": 7.5
    },
    {
      "id": "openai/gpt-6.2-astra-pro",
      "name": "OpenAI: GPT-6.2 Astra Pro",
      "ctxK": 1050,
      "inUsd": 8,
      "outUsd": 40
    },
    {
      "id": "openai/gpt-6.2-astra-pro:batch",
      "name": "OpenAI: GPT-6.2 Astra Pro (batch)",
      "ctxK": 1050,
      "inUsd": 4,
      "outUsd": 20
    },
    {
      "id": "openai/gpt-6.2-astra",
      "name": "OpenAI: GPT-6.2 Astra",
      "ctxK": 1050,
      "inUsd": 8,
      "outUsd": 40
    },
    {
      "id": "openai/gpt-6.2-astra:batch",
      "name": "OpenAI: GPT-6.2 Astra (batch)",
      "ctxK": 1050,
      "inUsd": 4,
      "outUsd": 20
    },
    {
      "id": "openai/gpt-6.2-sol-pro",
      "name": "OpenAI: GPT-6.2 Sol Pro",
      "ctxK": 1050,
      "inUsd": 2,
      "outUsd": 10
    },
    {
      "id": "openai/gpt-6.2-sol-pro:batch",
      "name": "OpenAI: GPT-6.2 Sol Pro (batch)",
      "ctxK": 1050,
      "inUsd": 1,
      "outUsd": 5
    },
    {
      "id": "openai/gpt-6.2-sol",
      "name": "OpenAI: GPT-6.2 Sol",
      "ctxK": 1050,
      "inUsd": 2,
      "outUsd": 10
    },
    {
      "id": "openai/gpt-6.2-sol:batch",
      "name": "OpenAI: GPT-6.2 Sol (batch)",
      "ctxK": 1050,
      "inUsd": 1,
      "outUsd": 5
    },
    {
      "id": "qwen/qwen4-max",
      "name": "Qwen: Qwen4 Max",
      "ctxK": 1000,
      "inUsd": 1.425,
      "outUsd": 4.275
    },
    {
      "id": "google/gemini-4-hydrogen",
      "name": "Google: Gemini 4 Hydrogen",
      "ctxK": 1049,
      "inUsd": 1.5,
      "outUsd": 7.5
    },
    {
      "id": "google/gemini-4-hydrogen:batch",
      "name": "Google: Gemini 4 Hydrogen (batch)",
      "ctxK": 1049,
      "inUsd": 0.75,
      "outUsd": 3.75
    },
    {
      "id": "google/gemini-4-carbon",
      "name": "Google: Gemini 4 Carbon",
      "ctxK": 1049,
      "inUsd": 4,
      "outUsd": 20
    },
    {
      "id": "google/gemini-4-carbon:batch",
      "name": "Google: Gemini 4 Carbon (batch)",
      "ctxK": 1049,
      "inUsd": 2,
      "outUsd": 10
    },
    {
      "id": "anthropic/claude-fable-5.2",
      "name": "Anthropic: Claude Fable 5.2",
      "ctxK": 1000,
      "inUsd": 8,
      "outUsd": 40
    },
    {
      "id": "anthropic/claude-fable-5.2:batch",
      "name": "Anthropic: Claude Fable 5.2 (batch)",
      "ctxK": 1000,
      "inUsd": 4,
      "outUsd": 20
    },
    {
      "id": "anthropic/claude-mythos-5.2",
      "name": "Anthropic: Claude Mythos 5.2",
      "ctxK": 1000,
      "inUsd": 8,
      "outUsd": 40
    },
    {
      "id": "google/gemini-omni-1.2-flash",
      "name": "Google: Gemini Omni 1.2 Flash",
      "ctxK": 131,
      "inUsd": 1.5,
      "outUsd": 9
    },
    {
      "id": "google/gemini-omni-1.1-flash",
      "name": "Google: Gemini Omni 1.1 Flash",
      "ctxK": 131,
      "inUsd": 1.5,
      "outUsd": 9
    },
    {
      "id": "z-ai/glm-5.3-flashx-legal",
      "name": "Z.ai: GLM 5.3 FlashX Legal",
      "ctxK": 1049,
      "inUsd": 0.37,
      "outUsd": 1.25
    },
    {
      "id": "openai/gpt-5.6-cyber",
      "name": "OpenAI: GPT-5.6 Cyber",
      "ctxK": 400,
      "inUsd": 12.5,
      "outUsd": 75
    }
  ]
};
/* __SYNC_META_END__ */

export const VOLUME_PRESETS = [
  { id: "indie", inputM: 8.5, outputM: 1.5, labelEn: "10M / mo", subEn: "Solo / Light", labelZh: "10M / 月", subZh: "轻量日常" },
  { id: "coding", inputM: 42.0, outputM: 8.0, labelEn: "50M / mo", subEn: "Daily Coding", labelZh: "50M / 月", subZh: "主力写代码" },
  { id: "scale", inputM: 210.0, outputM: 40.0, labelEn: "250M / mo", subEn: "Team / Prod", labelZh: "250M / 月", subZh: "团队生产" },
];

export const CACHE_PRESETS = [
  { id: 0, ratio: 0, labelEn: "0% Cache", labelZh: "0% 缓存" },
  { id: 65, ratio: 0.65, labelEn: "65% Cache", labelZh: "65% 缓存" },
  { id: 90, ratio: 0.9, labelEn: "90% Cache", labelZh: "90% 缓存" },
];

export const MODEL_CONFIGS = [
  {
    key: "gpt63astra",
    label: "gpt-6.3-astra",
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
 * EN_PROVIDER_SETS: 100% Globally Recognized First-Party APIs, Enterprise Clouds,
 * 0%-Markup Inference Routers, and Dedicated Self-Hosted Cloud GPU Baselines.
 * Base unit: USD ($ / 1M tokens).
 */
export const EN_PROVIDER_SETS = {
  gpt63astra: [
    { name: "OpenAI Direct API", url: "https://platform.openai.com/docs/pricing", group: "official-api", tier: "official", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, badge: "95% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "OpenAI Batch API (24h)", url: "https://platform.openai.com/docs/guides/batch", group: "async-batch-50%", tier: "promo", inputUsd: 4.0, cachedUsd: 4.0, outputUsd: 20.0, badge: "50% Batch Off", badgeTone: "slate", officialBrand: true },
    { name: "Azure OpenAI Service", url: "https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/", group: "azure-enterprise", tier: "official", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, badge: "SOC2 · ZDR", badgeTone: "neutral", officialBrand: true },
    { name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", group: "byok-edge-proxy", tier: "official", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, badge: "0% Markup", badgeTone: "emerald", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "enterprise", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter (Unified API)", url: "https://openrouter.ai/models", group: "managed-router", tier: "balanced", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "amber", officialBrand: true },
  ],
  gpt62sol: [
    { name: "OpenAI Direct API", url: "https://platform.openai.com/docs/pricing", group: "official-api", tier: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "90% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "OpenAI Batch API (24h)", url: "https://platform.openai.com/docs/guides/batch", group: "async-batch-50%", tier: "promo", inputUsd: 1.0, cachedUsd: 1.0, outputUsd: 5.0, badge: "50% Batch Off", badgeTone: "slate", officialBrand: true },
    { name: "Azure OpenAI Service", url: "https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/", group: "azure-enterprise", tier: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "Enterprise SLA", badgeTone: "neutral", officialBrand: true },
    { name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", group: "byok-edge-proxy", tier: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "0% Markup", badgeTone: "emerald", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "enterprise", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter (Unified API)", url: "https://openrouter.ai/models", group: "managed-router", tier: "balanced", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "amber", officialBrand: true },
  ],
  opus55: [
    { name: "Anthropic Direct API", url: "https://console.anthropic.com", group: "official-api", tier: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "90% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "Anthropic Message Batches", url: "https://docs.anthropic.com", group: "async-batch-50%", tier: "promo", inputUsd: 2.0, cachedUsd: 2.0, outputUsd: 10.0, badge: "50% Batch Off", badgeTone: "slate", officialBrand: true },
    { name: "AWS Bedrock (Claude)", url: "https://aws.amazon.com/bedrock/pricing/", group: "bedrock-direct", tier: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "0% Fee · HIPAA", badgeTone: "emerald", officialBrand: true },
    { name: "Google Vertex AI", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", group: "vertex-claude", tier: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "$300 GCP Credit", badgeTone: "slate", officialBrand: true },
    { name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", group: "byok-edge-proxy", tier: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "0% Markup", badgeTone: "emerald", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "enterprise", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter (Anthropic)", url: "https://openrouter.ai/models", group: "managed-router", tier: "balanced", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "amber", officialBrand: true },
  ],
  sonnet55: [
    { name: "Anthropic Direct API", url: "https://console.anthropic.com", group: "official-api", tier: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "90% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "Anthropic Message Batches", url: "https://docs.anthropic.com", group: "async-batch-50%", tier: "promo", inputUsd: 1.0, cachedUsd: 1.0, outputUsd: 5.0, badge: "50% Batch Off", badgeTone: "slate", officialBrand: true },
    { name: "AWS Bedrock (Claude)", url: "https://aws.amazon.com/bedrock/pricing/", group: "bedrock-direct", tier: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "0% Fee · SOC2", badgeTone: "emerald", officialBrand: true },
    { name: "Google Vertex AI", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", group: "vertex-claude", tier: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "$300 GCP Credit", badgeTone: "slate", officialBrand: true },
    { name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", group: "byok-edge-proxy", tier: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "0% Markup", badgeTone: "emerald", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "enterprise", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter (Anthropic)", url: "https://openrouter.ai/models", group: "managed-router", tier: "balanced", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "amber", officialBrand: true },
  ],
  gemini4carbon: [
    { name: "Google AI Studio", url: "https://aistudio.google.com", group: "official-openai-compat", tier: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "Free Dev Tier + 90% Cache", badgeTone: "emerald", officialBrand: true },
    { name: "Vertex Batch Prediction", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", group: "async-batch-50%", tier: "promo", inputUsd: 2.0, cachedUsd: 2.0, outputUsd: 10.0, badge: "50% Batch Off", badgeTone: "slate", officialBrand: true },
    { name: "Google Vertex AI", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", group: "vertex-enterprise", tier: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "Zero Training · SLA", badgeTone: "neutral", officialBrand: true },
    { name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", group: "byok-edge-proxy", tier: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "0% Markup", badgeTone: "emerald", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "enterprise", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter (Google)", url: "https://openrouter.ai/models", group: "managed-router", tier: "balanced", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "amber", officialBrand: true },
  ],
  deepseekv4pro: [
    { name: "Vast.ai Spot H100 (vLLM)", url: "https://cloud.vast.ai/", group: "dedicated-gpu-vllm", tier: "promo", inputUsd: 0.16, cachedUsd: 0.05, outputUsd: 0.48, badge: "Lowest High-Vol", badgeTone: "emerald", affKey: "vast", ctaEn: "Rent H100 ↗", officialBrand: true },
    { name: "RunPod Cloud GPU (vLLM)", url: "https://www.runpod.io/gpu-instance/pricing", group: "private-pod-vllm", tier: "enterprise", inputUsd: 0.22, cachedUsd: 0.08, outputUsd: 0.68, badge: "Private VPC · ZDR", badgeTone: "emerald", affKey: "runpod", ctaEn: "Deploy vLLM ↗", officialBrand: true },
    { name: "Vultr Cloud GPU (SGLang)", url: "https://www.vultr.com/products/cloud-gpu/", group: "enterprise-gpu-vpc", tier: "enterprise", inputUsd: 0.29, cachedUsd: 0.1, outputUsd: 0.85, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "DeepInfra Serverless", url: "https://deepinfra.com/models", group: "0%-markup-serverless", tier: "official", inputUsd: 0.48, cachedUsd: 0.14, outputUsd: 1.45, badge: "0% Markup · Price Drop ↓", badgeTone: "emerald", officialBrand: true },
    { name: "DeepSeek Official API", url: "https://platform.deepseek.com", group: "official-api", tier: "official", inputUsd: 0.64, cachedUsd: 0.09, outputUsd: 1.93, badge: "86% Disk Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "Fireworks AI", url: "https://fireworks.ai/pricing", group: "us-fast-inference", tier: "official", inputUsd: 0.7, cachedUsd: 0.35, outputUsd: 2.1, badge: "<190ms TTFT", badgeTone: "slate", officialBrand: true },
    { name: "Together AI", url: "https://www.together.ai/pricing", group: "us-eu-dedicated", tier: "official", inputUsd: 0.7, cachedUsd: 0.35, outputUsd: 2.1, badge: "SOC2 · 0% Markup", badgeTone: "neutral", officialBrand: true },
    { name: "OpenRouter (DeepSeek)", url: "https://openrouter.ai/models", group: "managed-router", tier: "balanced", inputUsd: 0.64, cachedUsd: 0.16, outputUsd: 1.93, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "amber", officialBrand: true },
  ],
  qwen4max: [
    { name: "Vast.ai Spot GPU (Qwen 4 vLLM)", url: "https://cloud.vast.ai/", group: "dedicated-gpu-vllm", tier: "promo", inputUsd: 0.12, cachedUsd: 0.04, outputUsd: 0.36, badge: "Lowest GPU Cost", badgeTone: "emerald", affKey: "vast", ctaEn: "Rent GPU ↗", officialBrand: true },
    { name: "RunPod Cloud GPU (Qwen 4 vLLM)", url: "https://www.runpod.io/gpu-instance/pricing", group: "private-pod-vllm", tier: "enterprise", inputUsd: 0.18, cachedUsd: 0.06, outputUsd: 0.54, badge: "Private Pod · ZDR", badgeTone: "emerald", affKey: "runpod", ctaEn: "Deploy vLLM ↗", officialBrand: true },
    { name: "Vultr Cloud GPU (Qwen 4 vLLM)", url: "https://www.vultr.com/products/cloud-gpu/", group: "enterprise-gpu-vpc", tier: "enterprise", inputUsd: 0.24, cachedUsd: 0.08, outputUsd: 0.72, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "DeepInfra (Qwen 4 35B / 27B)", url: "https://deepinfra.com/models", group: "0%-markup-serverless", tier: "official", inputUsd: 0.35, cachedUsd: 0.12, outputUsd: 1.1, badge: "0% Markup · Price Drop ↓", badgeTone: "emerald", officialBrand: true },
    { name: "Fireworks AI (Qwen 4 Fast)", url: "https://fireworks.ai/pricing", group: "us-fast-inference", tier: "official", inputUsd: 0.45, cachedUsd: 0.22, outputUsd: 1.4, badge: "148 tok/s", badgeTone: "slate", officialBrand: true },
    { name: "Together AI (Qwen 4 Series)", url: "https://www.together.ai/pricing", group: "us-eu-serverless", tier: "official", inputUsd: 0.5, cachedUsd: 0.25, outputUsd: 1.5, badge: "SOC2 · 0% Markup", badgeTone: "neutral", officialBrand: true },
    { name: "Alibaba Model Studio (Max)", url: "https://www.alibabacloud.com/en/product/modelstudio", group: "dashscope-intl", tier: "official", inputUsd: 1.4, cachedUsd: 0.28, outputUsd: 4.2, badge: "1M Free Trial Tokens", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (Qwen 4 Max)", url: "https://openrouter.ai/models", group: "managed-router", tier: "balanced", inputUsd: 1.4, cachedUsd: 0.28, outputUsd: 4.2, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "amber", officialBrand: true },
  ],
  glm6: [
    { name: "Z.ai Official (GLM-6 Flash)", url: "https://api.z.ai", group: "official-free-flash", tier: "promo", inputUsd: 0.0, cachedUsd: 0.0, outputUsd: 0.0, badge: "Free API Tier", badgeTone: "emerald", officialBrand: true },
    { name: "RunPod Cloud GPU (GLM-6 vLLM)", url: "https://www.runpod.io/gpu-instance/pricing", group: "private-pod-vllm", tier: "enterprise", inputUsd: 0.19, cachedUsd: 0.06, outputUsd: 0.58, badge: "Private Pod · ZDR", badgeTone: "emerald", affKey: "runpod", ctaEn: "Deploy vLLM ↗", officialBrand: true },
    { name: "Vultr Cloud GPU (GLM-6 vLLM)", url: "https://www.vultr.com/products/cloud-gpu/", group: "enterprise-gpu-vpc", tier: "enterprise", inputUsd: 0.25, cachedUsd: 0.08, outputUsd: 0.75, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "DeepInfra (GLM-6 Open Weights)", url: "https://deepinfra.com/models", group: "0%-markup-serverless", tier: "official", inputUsd: 0.28, cachedUsd: 0.1, outputUsd: 0.88, badge: "0% Markup", badgeTone: "emerald", officialBrand: true },
    { name: "Together AI (GLM-6 Serverless)", url: "https://www.together.ai/pricing", group: "us-eu-serverless", tier: "official", inputUsd: 0.45, cachedUsd: 0.22, outputUsd: 1.35, badge: "0% Markup · SOC2", badgeTone: "neutral", officialBrand: true },
    { name: "Z.ai Global API (GLM-6 Pro)", url: "https://api.z.ai", group: "official-global-api", tier: "official", inputUsd: 1.0, cachedUsd: 0.2, outputUsd: 3.0, badge: "80% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (GLM-6 Pro)", url: "https://openrouter.ai/models", group: "managed-router", tier: "balanced", inputUsd: 1.0, cachedUsd: 0.2, outputUsd: 3.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "amber", officialBrand: true },
  ],
  grok47: [
    { name: "xAI Direct API", url: "https://console.x.ai", group: "official-api", tier: "official", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, badge: "75% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "Azure AI Foundry (Grok)", url: "https://ai.azure.com", group: "azure-enterprise", tier: "official", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, badge: "Enterprise SLA", badgeTone: "neutral", officialBrand: true },
    { name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", group: "byok-edge-proxy", tier: "official", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, badge: "0% Markup", badgeTone: "emerald", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "enterprise", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter (xAI Grok)", url: "https://openrouter.ai/models", group: "managed-router", tier: "balanced", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "amber", officialBrand: true },
  ],
};

/**
 * ZH_PROVIDER_SETS: Top-Pinned Licensed Domestic / Alipay-Friendly Channels
 * + Stratified Public Relay Market Samples (with live anti-spoofing test warnings).
 * Base unit: CNY (¥ / 1M tokens).
 */
export const ZH_PROVIDER_SETS = {
  gpt63astra: [
    { name: "OpenAI 官方直连", url: "https://platform.openai.com", group: "official-api", tier: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, badge: "原生 95% 缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, feePct: 5.5, badge: "支付宝免外币卡", badgeTone: "emerald", officialBrand: true },
    { name: "自建 New-API 独享网关 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "self-hosted-vpc", tier: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, badge: "新号送 $300 赠金 · 零抽成", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "PackyCode (Azure 官转)", url: "https://www.packyapi.com", group: "azure-officially", tier: "official", inputCny: 40.0, cachedCny: 4.0, outputCny: 200.0, badge: "企业官转抽样", badgeTone: "slate" },
    { name: "Sidrune AI (Azure 直连组)", url: "https://cn.sidrune.ai", group: "gpt-azure-direct", tier: "official", inputCny: 20.0, cachedCny: 2.0, outputCny: 100.0, badge: "支持 Cache Read", badgeTone: "slate" },
    { name: "HubCore (高稳主力池)", url: "https://hubcore.cn", group: "codex-pro-stable", tier: "enterprise", inputCny: 2.88, cachedCny: 1.44, outputCny: 14.4, badge: "高稳抽样 · 建议复测", badgeTone: "neutral", verifyWarn: true },
    { name: "Top API (均衡编码池)", url: "https://topapi.io", group: "gpt-pro-value", tier: "balanced", inputCny: 2.8, cachedCny: 1.4, outputCny: 14.0, badge: "均衡池 · 测 TTFT", badgeTone: "neutral", verifyWarn: true },
    { name: "RelayCore (常规号池)", url: "https://relaycore.cn", group: "codex-plus", tier: "balanced", inputCny: 0.64, cachedCny: 0.64, outputCny: 3.2, badge: "⚠ 防高峰限流", badgeTone: "amber", verifyWarn: true },
    { name: "CodeKey / 特惠池样本", url: "https://codekey.ai", group: "codex-promo", tier: "promo", inputCny: 0.32, cachedCny: 0.32, outputCny: 1.6, badge: "⚠ 防静默降级必测", badgeTone: "amber", verifyWarn: true },
  ],
  gpt62sol: [
    { name: "OpenAI 官方直连", url: "https://platform.openai.com", group: "official-api", tier: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, badge: "原生 90% 缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, feePct: 5.5, badge: "支付宝免外币卡", badgeTone: "emerald", officialBrand: true },
    { name: "自建 New-API 独享网关 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "self-hosted-vpc", tier: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, badge: "新号送 $300 赠金", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "PackyCode (官转直连)", url: "https://www.packyapi.com", group: "azure-officially", tier: "official", inputCny: 10.0, cachedCny: 1.0, outputCny: 50.0, badge: "官转抽样", badgeTone: "slate" },
    { name: "Sidrune AI (高稳组)", url: "https://cn.sidrune.ai", group: "gpt-pro-stable", tier: "enterprise", inputCny: 1.4, cachedCny: 0.7, outputCny: 7.0, badge: "高稳抽样", badgeTone: "neutral", verifyWarn: true },
    { name: "HubCore (主力编码组)", url: "https://hubcore.cn", group: "codex-pro-stable", tier: "enterprise", inputCny: 0.72, cachedCny: 0.36, outputCny: 3.6, badge: "建议测缓存命中", badgeTone: "neutral", verifyWarn: true },
    { name: "Top API (均衡号池)", url: "https://topapi.io", group: "codex-value", tier: "balanced", inputCny: 0.14, cachedCny: 0.14, outputCny: 0.7, badge: "⚠ 防高峰 429", badgeTone: "amber", verifyWarn: true },
    { name: "CodeKey / 特惠池样本", url: "https://codekey.ai", group: "codex-promo", tier: "promo", inputCny: 0.08, cachedCny: 0.08, outputCny: 0.4, badge: "⚠ 防掺水必测", badgeTone: "amber", verifyWarn: true },
  ],
  opus55: [
    { name: "Anthropic 官方直连", url: "https://console.anthropic.com", group: "official-api", tier: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, badge: "原生 90% 缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, feePct: 5.5, badge: "国内免封号 · 支付宝", badgeTone: "emerald", officialBrand: true },
    { name: "自建 Claude 独享反代 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "clean-static-ip", tier: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, badge: "原生纯净 IP · 送 $300", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "PackyCode (Claude 官转)", url: "https://www.packyapi.com", group: "claude-officially", tier: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, badge: "原价官转抽样", badgeTone: "slate" },
    { name: "ZZShu (AWS Bedrock 直连)", url: "https://zzshu.cc", group: "aws-bedrock", tier: "official", inputCny: 11.6, cachedCny: 1.5, outputCny: 58.0, badge: "Bedrock 云折扣池", badgeTone: "slate", verifyWarn: true },
    { name: "TokenFree (Max 高稳池)", url: "https://tokenfree.dev", group: "cc-max-clean", tier: "enterprise", inputCny: 5.6, cachedCny: 1.2, outputCny: 28.0, badge: "Claude Code 常用", badgeTone: "neutral", verifyWarn: true },
    { name: "Sidrune AI (均衡池)", url: "https://cn.sidrune.ai", group: "claude-kiro", tier: "balanced", inputCny: 1.0, cachedCny: 1.0, outputCny: 5.0, badge: "⚠ 逆向池防丢缓存", badgeTone: "amber", verifyWarn: true },
    { name: "RelayCore / 特惠逆向池", url: "https://relaycore.cn", group: "claude-kiro-promo", tier: "promo", inputCny: 0.24, cachedCny: 0.24, outputCny: 1.2, badge: "⚠ 严防偷换 Sonnet", badgeTone: "amber", verifyWarn: true },
  ],
  sonnet55: [
    { name: "Anthropic 官方直连", url: "https://console.anthropic.com", group: "official-api", tier: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, badge: "原生 90% 缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, feePct: 5.5, badge: "国内免封号 · 支付宝", badgeTone: "emerald", officialBrand: true },
    { name: "自建 Claude 独享反代 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "clean-static-ip", tier: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, badge: "原生纯净 IP · 送 $300", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "ZZShu (Bedrock 云直连)", url: "https://zzshu.cc", group: "aws-bedrock", tier: "official", inputCny: 5.8, cachedCny: 0.8, outputCny: 29.0, badge: "Bedrock 折扣池", badgeTone: "slate", verifyWarn: true },
    { name: "Top API (高稳透传组)", url: "https://topapi.io", group: "cc-full", tier: "enterprise", inputCny: 2.8, cachedCny: 0.6, outputCny: 14.0, badge: "高稳抽样 · 测流式", badgeTone: "neutral", verifyWarn: true },
    { name: "WC AI (常规均衡池)", url: "https://wcapis.com", group: "cc-kiro", tier: "balanced", inputCny: 0.5, cachedCny: 0.5, outputCny: 2.5, badge: "⚠ 测隐藏 Token 倍率", badgeTone: "amber", verifyWarn: true },
    { name: "TokenFree / 特惠池参考", url: "https://tokenfree.dev", group: "cc-kiro-promo", tier: "promo", inputCny: 0.12, cachedCny: 0.12, outputCny: 0.6, badge: "⚠ 晚高峰易 429", badgeTone: "amber", verifyWarn: true },
  ],
  gemini4carbon: [
    { name: "Google AI Studio 官方", url: "https://aistudio.google.com", group: "official-openai-compat", tier: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, badge: "含免费开发额度", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, feePct: 5.5, badge: "国内直连 · 支付宝", badgeTone: "emerald", officialBrand: true },
    { name: "自建 Gemini 边缘网关 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "self-hosted-vpc", tier: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, badge: "新号送 $300 赠金", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "ZZShu (Vertex 云直连)", url: "https://zzshu.cc", group: "gemini-vertex", tier: "official", inputCny: 9.6, cachedCny: 1.2, outputCny: 48.0, badge: "GCP 赠金池抽样", badgeTone: "slate", verifyWarn: true },
    { name: "Top API (高稳主力组)", url: "https://topapi.io", group: "gemini-full", tier: "enterprise", inputCny: 4.2, cachedCny: 1.0, outputCny: 21.0, badge: "高稳抽样", badgeTone: "neutral", verifyWarn: true },
    { name: "TokenFree (常规均衡组)", url: "https://tokenfree.dev", group: "gemini-ultra", tier: "balanced", inputCny: 1.52, cachedCny: 1.52, outputCny: 7.6, badge: "⚠ 建议实测首字延迟", badgeTone: "amber", verifyWarn: true },
    { name: "CodeKey / 特惠池样本", url: "https://codekey.ai", group: "gemini-promo", tier: "promo", inputCny: 1.2, cachedCny: 1.2, outputCny: 6.0, badge: "⚠ 防偷换 Flash 模型", badgeTone: "amber", verifyWarn: true },
  ],
  deepseekv4pro: [
    { name: "硅基流动 SiliconFlow (直连)", url: "https://cloud.siliconflow.cn/models", group: "cn-licensed-direct", tier: "official", inputCny: 4.0, cachedCny: 0.8, outputCny: 12.0, badge: "注册送 ¥16 代金券 · 专票", badgeTone: "emerald", affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { name: "阿里云百炼 (官方 9 折)", url: "https://bailian.console.aliyun.com/", group: "official-bailian", tier: "official", inputCny: 4.05, cachedCny: 0.81, outputCny: 12.15, badge: "大使专属 9折 · 企业专票", badgeTone: "emerald", affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { name: "DeepSeek 官方开放平台", url: "https://platform.deepseek.com", group: "official-api", tier: "official", inputCny: 4.5, cachedCny: 0.6, outputCny: 13.5, badge: "86% 硬盘缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "火山方舟 (字节跳动云)", url: "https://www.volcengine.com/product/ark", group: "volcengine-ark", tier: "official", inputCny: 4.5, cachedCny: 0.9, outputCny: 13.5, badge: "高并发 · 企业备案", badgeTone: "slate", officialBrand: true },
    { name: "OpenRouter (海外节点)", url: "https://openrouter.ai", group: "global-gateway", tier: "official", inputCny: 4.5, cachedCny: 1.1, outputCny: 13.5, feePct: 5.5, badge: "出海业务适用", badgeTone: "neutral", officialBrand: true },
    { name: "RTOC / 高稳折扣池抽样", url: "https://ai.rtoc.cc", group: "deepseek-pro", tier: "enterprise", inputCny: 2.7, cachedCny: 1.35, outputCny: 8.1, badge: "云赠金池 · 建议验真", badgeTone: "neutral", verifyWarn: true },
    { name: "RelayCore / 特惠池样本", url: "https://relaycore.cn", group: "deepseek-value", tier: "promo", inputCny: 0.9, cachedCny: 0.9, outputCny: 2.7, badge: "⚠ 严防蒸馏小模型冒充", badgeTone: "amber", verifyWarn: true },
  ],
  qwen4max: [
    { name: "阿里云百炼 (官方 9 折)", url: "https://bailian.console.aliyun.com/", group: "official-dashscope", tier: "official", inputCny: 9.0, cachedCny: 1.8, outputCny: 27.0, badge: "大使 9折 + 送百万体验额度", badgeTone: "emerald", affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { name: "硅基流动 (Qwen 4 35B/27B)", url: "https://cloud.siliconflow.cn/models", group: "cn-open-weights", tier: "official", inputCny: 2.45, cachedCny: 0.85, outputCny: 7.7, badge: "注册送 ¥16 代金券 · 高性价比", badgeTone: "emerald", affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { name: "阿里云百炼 (标准原价)", url: "https://bailian.console.aliyun.com/", group: "dashscope-standard", tier: "official", inputCny: 10.0, cachedCny: 2.0, outputCny: 30.0, badge: "官方基准 · 原生缓存", badgeTone: "slate", officialBrand: true },
    { name: "OpenRouter (Qwen 4 Max)", url: "https://openrouter.ai", group: "global-gateway", tier: "official", inputCny: 10.0, cachedCny: 2.0, outputCny: 30.0, feePct: 5.5, badge: "海外支付宝直充", badgeTone: "neutral", officialBrand: true },
    { name: "RTOC AI (企业云折扣池)", url: "https://ai.rtoc.cc", group: "qwen-enterprise", tier: "enterprise", inputCny: 6.0, cachedCny: 3.0, outputCny: 18.0, badge: "折扣抽样 · 测 TTFT", badgeTone: "neutral", verifyWarn: true },
    { name: "RelayCore (均衡池抽样)", url: "https://relaycore.cn", group: "cn-stable", tier: "balanced", inputCny: 3.9, cachedCny: 3.9, outputCny: 11.7, badge: "⚠ 建议核对账单倍率", badgeTone: "amber", verifyWarn: true },
  ],
  glm6: [
    { name: "智谱开放平台 (GLM-6 Flash)", url: "https://open.bigmodel.cn/", group: "official-free-flash", tier: "promo", inputCny: 0.0, cachedCny: 0.0, outputCny: 0.0, badge: "官方永久免费 Flash + 送2000万", badgeTone: "emerald", affKey: "zhipu_bigmodel", ctaZh: "领 2000万 ↗", officialBrand: true },
    { name: "智谱开放平台 (Coding 9折)", url: "https://www.bigmodel.cn/glm-coding", group: "official-glm-coding", tier: "official", inputCny: 6.3, cachedCny: 1.26, outputCny: 18.9, badge: "拼好模立减 10% · 原生缓存", badgeTone: "emerald", affKey: "zhipu_coding", ctaZh: "立减 10% ↗", officialBrand: true },
    { name: "硅基流动 (GLM-6 开源权重)", url: "https://cloud.siliconflow.cn/models", group: "cn-licensed-direct", tier: "official", inputCny: 1.96, cachedCny: 0.7, outputCny: 6.16, badge: "注册送 ¥16 代金券", badgeTone: "emerald", affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { name: "阿里云百炼 (GLM 托管 9折)", url: "https://bailian.console.aliyun.com/", group: "bailian-hosted", tier: "official", inputCny: 6.3, cachedCny: 1.26, outputCny: 18.9, badge: "百炼 Token Plan 通用 9折", badgeTone: "emerald", affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { name: "智谱开放平台 (标准按量)", url: "https://open.bigmodel.cn/", group: "official-standard", tier: "official", inputCny: 7.0, cachedCny: 1.4, outputCny: 21.0, badge: "官方基准 · 支持专票", badgeTone: "slate", officialBrand: true },
    { name: "OpenRouter (GLM-6 国际)", url: "https://openrouter.ai", group: "global-gateway", tier: "balanced", inputCny: 7.0, cachedCny: 1.4, outputCny: 21.0, feePct: 5.5, badge: "海外节点路由", badgeTone: "neutral", officialBrand: true },
  ],
  grok47: [
    { name: "xAI 官方直连", url: "https://console.x.ai", group: "official-api", tier: "official", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, badge: "原生 75% 缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, feePct: 5.5, badge: "支付宝免绑美卡", badgeTone: "emerald", officialBrand: true },
    { name: "自建 New-API 独享网关 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "self-hosted-vpc", tier: "official", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, badge: "新号送 $300 赠金", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "PackyCode (官转组)", url: "https://www.packyapi.com", group: "grok-officially", tier: "official", inputCny: 5.0, cachedCny: 1.5, outputCny: 15.0, badge: "官转折扣抽样", badgeTone: "slate", verifyWarn: true },
    { name: "Top API (高稳主力池)", url: "https://topapi.io", group: "grok-full", tier: "enterprise", inputCny: 0.7, cachedCny: 0.7, outputCny: 2.1, badge: "建议实测问答指纹", badgeTone: "neutral", verifyWarn: true },
    { name: "TokenFree / 特惠池样本", url: "https://tokenfree.dev", group: "grok-ultra", tier: "promo", inputCny: 0.26, cachedCny: 0.26, outputCny: 0.78, badge: "⚠ 防逆向会话截断", badgeTone: "amber", verifyWarn: true },
  ],
};

export const PRICING_COPY = {
  en: {
    lowest: "Lowest",
    empty: "—",
    free: "Free ($0)",
    titleSuffix: "verified channel & cloud GPU pricing",
    countSuffix: "verified channels",
    testBtn: (id) => `Test ${id} live`,
    rowTestBtn: "Test Live ↗",
    testHref: (id) => `/?model=${encodeURIComponent(id)}#test-tool`,
    unitUsd: "$ / 1M tokens",
    unitCny: "¥ / 1M tokens",
    officialNoteUsd: "Uncached In / Out list rate",
    officialNoteCny: "Converted at 1:7 CNY",
    cacheSubPrefix: "Cached:",
    searchPlaceholder: "Filter provider, cloud, or perk (e.g. Bedrock, 0% Markup, $300, vLLM)...",
    noMatch: "No matching channels for this filter. Clear the search box to view all verified providers.",
    tiers: {
      promo: "Batch / Spot",
      balanced: "Managed Router",
      enterprise: "Dedicated VPC / GPU",
      official: "Official / 0%-Fee Cloud",
    },
    sorts: {
      bill: "Lowest monthly bill",
      price: "Lowest input",
      output: "Lowest output",
      name: "Provider A–Z",
    },
  },
  zh: {
    lowest: "最低",
    empty: "—",
    free: "免费 (¥0)",
    titleSuffix: "合规直连与分层渠道比价",
    countSuffix: "条实测渠道",
    testBtn: (id) => `实测 ${id} 延迟与真伪`,
    rowTestBtn: "防伪测速 ↗",
    testHref: (id) => `/zh?model=${encodeURIComponent(id)}#test-tool`,
    unitUsd: "$ / 1M tokens",
    unitCny: "¥ / 1M tokens",
    officialNoteUsd: "官方美元基准价",
    officialNoteCny: "输入 / 输出（按 1:7 折算）",
    cacheSubPrefix: "缓存命中:",
    searchPlaceholder: "搜索服务商、标签或福利（如 百炼、9折、支付宝、硅基流动、官转）...",
    noMatch: "当前筛选下暂无匹配渠道，清空搜索框可查看全部样本。",
    tiers: {
      promo: "特惠 / 免费档",
      balanced: "常规均衡池",
      enterprise: "高稳主力池",
      official: "官方 / 合规直连",
    },
    sorts: {
      verified: "合规直连优先",
      bill: "月账单最低",
      price: "输入最低",
      output: "输出最低",
      name: "按名称",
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
    return { input: inUsd, cached: cachedUsd, output: outUsd, symbol: "$" };
  }
  return { input: inCny, cached: cachedCny, output: outCny, symbol: "¥" };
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

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Pure deterministic renderer for both browser DOM updates and Node static HTML pre-rendering.
 * Note: Never emits `data-aff-bound="1"` so client-side `bindAffiliateLinks()` binds GA4 click events cleanly!
 */
export function buildPricingView({
  locale = "en",
  modelKey = "gpt63astra",
  currency = locale === "en" ? "USD" : "CNY",
  sort = locale === "zh" ? "verified" : "bill",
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

  const rawRows = (dataset[model.key] || []).map((row) => {
    const isOfficialSyncedRow =
      override && (row.group === "official-api" || row.group === "managed-router");
    const adjustedRow = isOfficialSyncedRow
      ? {
          ...row,
          inputUsd: override.inputUsd,
          outputUsd: override.outputUsd,
          inputCny: override.inputUsd * FX_CNY_PER_USD,
          outputCny: override.outputUsd * FX_CNY_PER_USD,
        }
      : row;
    const rates = getNormalizedRowRates(adjustedRow, locale, currency);
    const monthlyBill = computeMonthlyBill(rates, volume, cachePreset.ratio, adjustedRow.feePct || 0);
    return { row: adjustedRow, rates, monthlyBill };
  });

  const filtered = q
    ? rawRows.filter(({ row }) => {
        const hay = `${row.name} ${row.group} ${row.badge || ""} ${c.tiers[row.tier] || ""}`.toLowerCase();
        return hay.includes(q);
      })
    : rawRows;

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "verified") {
      const aPin = a.row.officialBrand ? 0 : 1;
      const bPin = b.row.officialBrand ? 0 : 1;
      if (aPin !== bPin) return aPin - bPin;
      const aAff = a.row.affKey ? 0 : 1;
      const bAff = b.row.affKey ? 0 : 1;
      if (aPin === 0 && aAff !== bAff) return aAff - bAff;
      return a.monthlyBill - b.monthlyBill || a.rates.input - b.rates.input;
    }
    if (sort === "output") return a.rates.output - b.rates.output || a.monthlyBill - b.monthlyBill;
    if (sort === "price") return a.rates.input - b.rates.input || a.monthlyBill - b.monthlyBill;
    if (sort === "name") return a.row.name.localeCompare(b.row.name, locale === "zh" ? "zh-Hans-CN" : "en");
    return a.monthlyBill - b.monthlyBill || a.rates.input - b.rates.input;
  });

  const baseForMin = sorted.length ? sorted : rawRows;
  const minInput = Math.min(...baseForMin.map((x) => x.rates.input));
  const minOutput = Math.min(...baseForMin.map((x) => x.rates.output));
  const minBill = Math.min(...baseForMin.map((x) => x.monthlyBill));
  const officialBill = computeMonthlyBill(
    {
      input: officialInVal,
      cached: currency === "USD" ? model.cachedInUsd : model.cachedInCny,
      output: officialOutVal,
    },
    volume,
    cachePreset.ratio,
    0
  );

  const placement = locale === "en" ? "pricing_en_table" : "pricing_zh_table";

  const rowsHtml = sorted.length
    ? sorted
        .map(({ row, rates, monthlyBill }) => {
          const isMinIn = rates.input === minInput;
          const isMinOut = rates.output === minOutput;
          const isMinBill = monthlyBill === minBill;
          const tierLabel = c.tiers[row.tier] || row.group;
          const tierClass = `tier-pill tier-${row.tier || "balanced"}`;
          const badgeTone = row.badgeTone || "neutral";
          const badgeHtml = row.badge
            ? `<span class="pa-pill pa-pill-${escapeHtml(badgeTone)} price-row-badge">${escapeHtml(row.badge)}</span>`
            : "";
          const hasCacheDiscount = rates.cached < rates.input;
          const cacheNoteHtml = hasCacheDiscount
            ? `<span class="price-cache-sub">${c.cacheSubPrefix} ${formatMoney(rates.cached, currency, locale)}</span>`
            : "";
          const feeNoteHtml = row.feePct
            ? `<span class="price-cache-sub is-fee">${locale === "zh" ? `含 +${row.feePct}% 充值费` : `+${row.feePct}% fee incl.`}</span>`
            : "";
          const billUnit = locale === "zh" ? "/月" : "/mo";

          let providerHref = row.url;
          let providerRel = "noopener noreferrer nofollow";
          let providerAffAttrs = "";
          if (row.affKey) {
            providerHref = resolveProviderUrl(row.affKey, placement);
            providerRel = "sponsored nofollow noopener";
            providerAffAttrs = ` data-aff-provider="${escapeHtml(row.affKey)}" data-aff-placement="${placement}"`;
          }

          let actionHtml = "";
          if (row.affKey) {
            const ctaText = locale === "zh" ? row.ctaZh || "领优惠 ↗" : row.ctaEn || "Claim Offer ↗";
            actionHtml = `<a class="price-action-btn is-aff" href="${escapeHtml(providerHref)}" target="_blank" rel="sponsored nofollow noopener" data-aff-provider="${escapeHtml(row.affKey)}" data-aff-placement="${placement}">${escapeHtml(ctaText)}</a>`;
          } else {
            const verifyCls = row.verifyWarn ? "price-action-btn is-warn" : "price-action-btn";
            actionHtml = `<a class="${verifyCls}" href="${escapeHtml(c.testHref(model.label))}">${escapeHtml(c.rowTestBtn)}</a>`;
          }

          return `<tr>
        <td>
          <div class="provider-cell">
            ${providerAvatarHtml(row.name, Boolean(row.officialBrand))}
            <div class="provider-name-stack">
              <a href="${escapeHtml(providerHref)}" target="_blank" rel="${providerRel}"${providerAffAttrs}>${escapeHtml(row.name)}</a>
              ${badgeHtml}
            </div>
          </div>
        </td>
        <td><span class="mono price-group-code">${escapeHtml(row.group)}</span><span class="${tierClass}">${escapeHtml(tierLabel)}</span></td>
        <td class="${isMinIn ? "is-lowest" : ""}"><div class="price-cell-stack"><span>${formatMoney(rates.input, currency, locale)}${isMinIn ? `<small>${c.lowest}</small>` : ""}</span>${cacheNoteHtml}</div></td>
        <td class="${isMinOut ? "is-lowest" : ""}">${formatMoney(rates.output, currency, locale)}${isMinOut ? `<small>${c.lowest}</small>` : ""}</td>
        <td class="${isMinBill ? "is-lowest is-bill-win" : "is-bill-col"}"><div class="price-cell-stack"><strong>${formatMoney(monthlyBill, currency, locale, true)}<span class="bill-mo">${billUnit}</span></strong>${feeNoteHtml}</div></td>
        <td class="price-action-cell">${actionHtml}</td>
      </tr>`;
        })
        .join("")
    : `<tr><td colspan="6" class="price-empty-cell">${escapeHtml(c.noMatch)}</td></tr>`;

  return {
    model,
    volume,
    cachePreset,
    rowsCount: sorted.length,
    totalCount: rawRows.length,
    minInputFormatted: formatMoney(minInput, currency, locale),
    minOutputFormatted: formatMoney(minOutput, currency, locale),
    minBillFormatted: formatMoney(minBill, currency, locale, true),
    officialBillFormatted: formatMoney(officialBill, currency, locale, true),
    officialRefFormatted: `${formatMoney(officialInVal, currency, locale)} / ${formatMoney(officialOutVal, currency, locale)}`,
    updatedDate: PRICE_SYNC_META.updatedDate,
    rowsHtml,
  };
}

export function buildLiveFeedRowsHtml({
  locale = "en",
  currency = locale === "en" ? "USD" : "CNY",
  query = "",
  showAll = false,
} = {}) {
  const c = PRICING_COPY[locale] || PRICING_COPY.en;
  const list = Array.isArray(PRICE_SYNC_META.liveUpstreamCatalog)
    ? PRICE_SYNC_META.liveUpstreamCatalog
    : [];
  const q = String(query || "").trim().toLowerCase();
  const filtered = q
    ? list.filter((item) => `${item.id} ${item.name}`.toLowerCase().includes(q))
    : list;
  const shown = showAll || q ? filtered : filtered.slice(0, 8);
  if (!shown.length) {
    return {
      total: filtered.length,
      shownCount: 0,
      html: `<tr><td colspan="5" class="price-empty-cell">${escapeHtml(c.noMatch)}</td></tr>`,
    };
  }
  const html = shown
    .map((item) => {
      const inVal = currency === "USD" ? item.inUsd : item.inUsd * FX_CNY_PER_USD;
      const outVal = currency === "USD" ? item.outUsd : item.outUsd * FX_CNY_PER_USD;
      const isFree = item.inUsd === 0 && item.outUsd === 0;
      const freePill = isFree
        ? `<span class="pa-pill pa-pill-emerald price-row-badge">${locale === "zh" ? "免费 :free" : "Free :free"}</span>`
        : "";
      return `<tr>
        <td>
          <div class="provider-cell">
            ${providerAvatarHtml(item.id, true)}
            <div class="provider-name-stack">
              <span class="mono" style="font-weight:700;font-size:12.5px;color:#202829">${escapeHtml(item.id)}</span>
              ${freePill}
            </div>
          </div>
        </td>
        <td>${escapeHtml(item.ctxK)}K</td>
        <td class="${isFree ? "is-lowest" : ""}">${formatMoney(inVal, currency, locale)}</td>
        <td class="${isFree ? "is-lowest" : ""}">${formatMoney(outVal, currency, locale)}</td>
        <td class="price-action-cell"><a class="price-action-btn" href="${escapeHtml(c.testHref(item.id))}">${escapeHtml(c.rowTestBtn)}</a></td>
      </tr>`;
    })
    .join("");
  return { total: filtered.length, shownCount: shown.length, html };
}
