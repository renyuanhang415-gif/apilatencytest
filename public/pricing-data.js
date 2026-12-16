/**
 * Shared LLM Official + Relay Pricing Dataset & Deterministic Static HTML Pre-Renderer
 * Used by both browser `/pricing.js` and Node `scripts/sync_llm_prices.mjs`.
 */
import { providerAvatarHtml } from "./brand-icons.js";
import { resolveProviderUrl } from "./affiliate-config.js";

export const FX_CNY_PER_USD = 7.0;

/* __SYNC_META_START__ */
export const PRICE_SYNC_META = {
  "updatedDate": "2026-12-16",
  "updatedAtIso": "2026-12-16T11:33:28Z",
  "sourceSummaryEn": "Auto-synced daily from 7 live New-API relay /api/pricing feeds + OpenRouter & LiteLLM",
  "sourceSummaryZh": "每日自动抓取 7 家中转站 /api/pricing 实时分组倍率（共 162 个分组）+ OpenRouter 官方库",
  "openRouterModelsCount": 464,
  "litellmModelsCount": 5150,
  "liveRelaysSyncedCount": 7,
  "liveRelayGroupsCount": 162,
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
  "liveRelayOverridesCny": {
    "zzshu:gpt63astra:Azure-GPT": {
      "inputCny": 16,
      "cachedCny": 0.8,
      "outputCny": 80
    },
    "zzshu:gpt63astra:Azure-GPT可蒸馏": {
      "inputCny": 20.8,
      "cachedCny": 1.04,
      "outputCny": 104
    },
    "zzshu:gpt63astra:Azure-福利": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "zzshu:gpt63astra:ChatGPT-特定智商": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt63astra:Claude 0注入开透传": {
      "inputCny": 8.8,
      "cachedCny": 0.44,
      "outputCny": 44
    },
    "zzshu:gpt63astra:Claude 0注入开透传-可蒸馏": {
      "inputCny": 9.6,
      "cachedCny": 0.48,
      "outputCny": 48
    },
    "zzshu:gpt63astra:Claude Cursor": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "zzshu:gpt63astra:Claude KIRO": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gpt63astra:Claude KIRO正价稳定版": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt63astra:Claude KIRO高智商": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gpt63astra:Claude Max": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "zzshu:gpt63astra:Claude Max-2": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "zzshu:gpt63astra:Claude Max-3": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "zzshu:gpt63astra:Claude Max-特殊": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "zzshu:gpt63astra:Claude devin": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt63astra:Claude 专用1": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "zzshu:gpt63astra:Claude 优惠": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "zzshu:gpt63astra:Claude 反重力": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gpt63astra:Claude 微注入开透传-可蒸馏-现签": {
      "inputCny": 12,
      "cachedCny": 0.6,
      "outputCny": 60
    },
    "zzshu:gpt63astra:Claude 微注入开透传-现签": {
      "inputCny": 10.4,
      "cachedCny": 0.52,
      "outputCny": 52
    },
    "zzshu:gpt63astra:Claude 某大厂逆向渠道": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gpt63astra:Claude 活动": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gpt63astra:Claude 测试专属-1": {
      "inputCny": 6.8,
      "cachedCny": 0.34,
      "outputCny": 34
    },
    "zzshu:gpt63astra:Claude 特价": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "zzshu:gpt63astra:Claude 真0注入开透传": {
      "inputCny": 11.2,
      "cachedCny": 0.56,
      "outputCny": 56
    },
    "zzshu:gpt63astra:Claude 真0注入开透传-coding-现签": {
      "inputCny": 12.8,
      "cachedCny": 0.64,
      "outputCny": 64
    },
    "zzshu:gpt63astra:Claude 真0注入开透传-可蒸馏": {
      "inputCny": 12.8,
      "cachedCny": 0.64,
      "outputCny": 64
    },
    "zzshu:gpt63astra:Claude 真0注入开透传-可蒸馏-特殊": {
      "inputCny": 12,
      "cachedCny": 0.6,
      "outputCny": 60
    },
    "zzshu:gpt63astra:Claude 真0注入开透传-特殊": {
      "inputCny": 11.2,
      "cachedCny": 0.56,
      "outputCny": 56
    },
    "zzshu:gpt63astra:Claude 真0注入开透传-现签": {
      "inputCny": 15.2,
      "cachedCny": 0.76,
      "outputCny": 76
    },
    "zzshu:gpt63astra:Claude 真0注入开透传-现签-02": {
      "inputCny": 16.8,
      "cachedCny": 0.84,
      "outputCny": 84
    },
    "zzshu:gpt63astra:Claude 蒸馏": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "zzshu:gpt63astra:Claude-AWS Bedrock": {
      "inputCny": 23.2,
      "cachedCny": 1.16,
      "outputCny": 116
    },
    "zzshu:gpt63astra:Claude-AWS-Quick": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:gpt63astra:Claude-顶级华强北": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gpt63astra:DeepSeek": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gpt63astra:DeepSeek官K": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gpt63astra:GLM": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gpt63astra:GPT Plus": {
      "inputCny": 1.04,
      "cachedCny": 0.052,
      "outputCny": 5.2
    },
    "zzshu:gpt63astra:GPT Pro": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gpt63astra:GPT Pro稳定": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt63astra:GPT Pro高智商": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt63astra:GPT 官KEY": {
      "inputCny": 3.6,
      "cachedCny": 0.18,
      "outputCny": 18
    },
    "zzshu:gpt63astra:GPT 特价": {
      "inputCny": 0.72,
      "cachedCny": 0.036,
      "outputCny": 3.6
    },
    "zzshu:gpt63astra:GPTPRO特惠": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gpt63astra:GPT教学": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gpt63astra:GPT特惠": {
      "inputCny": 0.72,
      "cachedCny": 0.036,
      "outputCny": 3.6
    },
    "zzshu:gpt63astra:GPT福利": {
      "inputCny": 0.32,
      "cachedCny": 0.016,
      "outputCny": 1.6
    },
    "zzshu:gpt63astra:GPT蒸馏": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt63astra:Gemini": {
      "inputCny": 1.84,
      "cachedCny": 0.092,
      "outputCny": 9.2
    },
    "zzshu:gpt63astra:Gemini-AS 官转": {
      "inputCny": 19.2,
      "cachedCny": 0.96,
      "outputCny": 96
    },
    "zzshu:gpt63astra:Gemini-Ultra": {
      "inputCny": 4.4,
      "cachedCny": 0.22,
      "outputCny": 22
    },
    "zzshu:gpt63astra:Gemini-Ultra蒸馏": {
      "inputCny": 9.6,
      "cachedCny": 0.48,
      "outputCny": 48
    },
    "zzshu:gpt63astra:Gemini-Vertex": {
      "inputCny": 19.2,
      "cachedCny": 0.96,
      "outputCny": 96
    },
    "zzshu:gpt63astra:Gemini-官K": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "zzshu:gpt63astra:Glm官K": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gpt63astra:Gpt-UltraFast": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt63astra:Gpt-高缓专属": {
      "inputCny": 0.88,
      "cachedCny": 0.044,
      "outputCny": 4.4
    },
    "zzshu:gpt63astra:Grok Free": {
      "inputCny": 0.32,
      "cachedCny": 0.016,
      "outputCny": 1.6
    },
    "zzshu:gpt63astra:Grok Heavy": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gpt63astra:Kimi": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt63astra:Kimi官K": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gpt63astra:MiniMax 官K": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt63astra:auto": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "zzshu:gpt63astra:专属无限测试": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "zzshu:gpt63astra:国模聚合": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt63astra:模型测试分组": {
      "inputCny": 12.8,
      "cachedCny": 0.64,
      "outputCny": 64
    },
    "zzshu:gpt62sol:Azure-GPT": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gpt62sol:Azure-GPT可蒸馏": {
      "inputCny": 5.2,
      "cachedCny": 0.26,
      "outputCny": 26
    },
    "zzshu:gpt62sol:Azure-福利": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gpt62sol:ChatGPT-特定智商": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:gpt62sol:Claude 0注入开透传": {
      "inputCny": 2.2,
      "cachedCny": 0.11,
      "outputCny": 11
    },
    "zzshu:gpt62sol:Claude 0注入开透传-可蒸馏": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt62sol:Claude Cursor": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "zzshu:gpt62sol:Claude KIRO": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "zzshu:gpt62sol:Claude KIRO正价稳定版": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:gpt62sol:Claude KIRO高智商": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:gpt62sol:Claude Max": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gpt62sol:Claude Max-2": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gpt62sol:Claude Max-3": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gpt62sol:Claude Max-特殊": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gpt62sol:Claude devin": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:gpt62sol:Claude 专用1": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gpt62sol:Claude 优惠": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gpt62sol:Claude 反重力": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:gpt62sol:Claude 微注入开透传-可蒸馏-现签": {
      "inputCny": 3,
      "cachedCny": 0.15,
      "outputCny": 15
    },
    "zzshu:gpt62sol:Claude 微注入开透传-现签": {
      "inputCny": 2.6,
      "cachedCny": 0.13,
      "outputCny": 13
    },
    "zzshu:gpt62sol:Claude 某大厂逆向渠道": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:gpt62sol:Claude 活动": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:gpt62sol:Claude 测试专属-1": {
      "inputCny": 1.7,
      "cachedCny": 0.085,
      "outputCny": 8.5
    },
    "zzshu:gpt62sol:Claude 特价": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gpt62sol:Claude 真0注入开透传": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "zzshu:gpt62sol:Claude 真0注入开透传-coding-现签": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gpt62sol:Claude 真0注入开透传-可蒸馏": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gpt62sol:Claude 真0注入开透传-可蒸馏-特殊": {
      "inputCny": 3,
      "cachedCny": 0.15,
      "outputCny": 15
    },
    "zzshu:gpt62sol:Claude 真0注入开透传-特殊": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "zzshu:gpt62sol:Claude 真0注入开透传-现签": {
      "inputCny": 3.8,
      "cachedCny": 0.19,
      "outputCny": 19
    },
    "zzshu:gpt62sol:Claude 真0注入开透传-现签-02": {
      "inputCny": 4.2,
      "cachedCny": 0.21,
      "outputCny": 21
    },
    "zzshu:gpt62sol:Claude 蒸馏": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gpt62sol:Claude-AWS Bedrock": {
      "inputCny": 5.8,
      "cachedCny": 0.29,
      "outputCny": 29
    },
    "zzshu:gpt62sol:Claude-AWS-Quick": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "zzshu:gpt62sol:Claude-顶级华强北": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:gpt62sol:DeepSeek": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "zzshu:gpt62sol:DeepSeek官K": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:gpt62sol:GLM": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "zzshu:gpt62sol:GPT Plus": {
      "inputCny": 0.26,
      "cachedCny": 0.013,
      "outputCny": 1.3
    },
    "zzshu:gpt62sol:GPT Pro": {
      "inputCny": 0.5,
      "cachedCny": 0.025,
      "outputCny": 2.5
    },
    "zzshu:gpt62sol:GPT Pro稳定": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:gpt62sol:GPT Pro高智商": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:gpt62sol:GPT 官KEY": {
      "inputCny": 0.9,
      "cachedCny": 0.045,
      "outputCny": 4.5
    },
    "zzshu:gpt62sol:GPT 特价": {
      "inputCny": 0.18,
      "cachedCny": 0.009,
      "outputCny": 0.9
    },
    "zzshu:gpt62sol:GPTPRO特惠": {
      "inputCny": 0.3,
      "cachedCny": 0.015,
      "outputCny": 1.5
    },
    "zzshu:gpt62sol:GPT教学": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:gpt62sol:GPT特惠": {
      "inputCny": 0.18,
      "cachedCny": 0.009,
      "outputCny": 0.9
    },
    "zzshu:gpt62sol:GPT福利": {
      "inputCny": 0.08,
      "cachedCny": 0.004,
      "outputCny": 0.4
    },
    "zzshu:gpt62sol:GPT蒸馏": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:gpt62sol:Gemini": {
      "inputCny": 0.46,
      "cachedCny": 0.023,
      "outputCny": 2.3
    },
    "zzshu:gpt62sol:Gemini-AS 官转": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "zzshu:gpt62sol:Gemini-Ultra": {
      "inputCny": 1.1,
      "cachedCny": 0.055,
      "outputCny": 5.5
    },
    "zzshu:gpt62sol:Gemini-Ultra蒸馏": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gpt62sol:Gemini-Vertex": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "zzshu:gpt62sol:Gemini-官K": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gpt62sol:Glm官K": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:gpt62sol:Gpt-UltraFast": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:gpt62sol:Gpt-高缓专属": {
      "inputCny": 0.22,
      "cachedCny": 0.011,
      "outputCny": 1.1
    },
    "zzshu:gpt62sol:Grok Free": {
      "inputCny": 0.08,
      "cachedCny": 0.004,
      "outputCny": 0.4
    },
    "zzshu:gpt62sol:Grok Heavy": {
      "inputCny": 0.5,
      "cachedCny": 0.025,
      "outputCny": 2.5
    },
    "zzshu:gpt62sol:Kimi": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:gpt62sol:Kimi官K": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:gpt62sol:MiniMax 官K": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:gpt62sol:auto": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gpt62sol:专属无限测试": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gpt62sol:国模聚合": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:gpt62sol:模型测试分组": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:opus55:Azure-GPT": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "zzshu:opus55:Azure-GPT可蒸馏": {
      "inputCny": 10.4,
      "cachedCny": 0.52,
      "outputCny": 52
    },
    "zzshu:opus55:Azure-福利": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:opus55:ChatGPT-特定智商": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:opus55:Claude 0注入开透传": {
      "inputCny": 4.4,
      "cachedCny": 0.22,
      "outputCny": 22
    },
    "zzshu:opus55:Claude 0注入开透传-可蒸馏": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "zzshu:opus55:Claude Cursor": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "zzshu:opus55:Claude KIRO": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:opus55:Claude KIRO正价稳定版": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:opus55:Claude KIRO高智商": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:opus55:Claude Max": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:opus55:Claude Max-2": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:opus55:Claude Max-3": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:opus55:Claude Max-特殊": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:opus55:Claude devin": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:opus55:Claude 专用1": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:opus55:Claude 优惠": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:opus55:Claude 反重力": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:opus55:Claude 微注入开透传-可蒸馏-现签": {
      "inputCny": 6,
      "cachedCny": 0.3,
      "outputCny": 30
    },
    "zzshu:opus55:Claude 微注入开透传-现签": {
      "inputCny": 5.2,
      "cachedCny": 0.26,
      "outputCny": 26
    },
    "zzshu:opus55:Claude 某大厂逆向渠道": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:opus55:Claude 活动": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:opus55:Claude 测试专属-1": {
      "inputCny": 3.4,
      "cachedCny": 0.17,
      "outputCny": 17
    },
    "zzshu:opus55:Claude 特价": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:opus55:Claude 真0注入开透传": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "zzshu:opus55:Claude 真0注入开透传-coding-现签": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "zzshu:opus55:Claude 真0注入开透传-可蒸馏": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "zzshu:opus55:Claude 真0注入开透传-可蒸馏-特殊": {
      "inputCny": 6,
      "cachedCny": 0.3,
      "outputCny": 30
    },
    "zzshu:opus55:Claude 真0注入开透传-特殊": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "zzshu:opus55:Claude 真0注入开透传-现签": {
      "inputCny": 7.6,
      "cachedCny": 0.38,
      "outputCny": 38
    },
    "zzshu:opus55:Claude 真0注入开透传-现签-02": {
      "inputCny": 8.4,
      "cachedCny": 0.42,
      "outputCny": 42
    },
    "zzshu:opus55:Claude 蒸馏": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:opus55:Claude-AWS Bedrock": {
      "inputCny": 11.6,
      "cachedCny": 0.58,
      "outputCny": 58
    },
    "zzshu:opus55:Claude-AWS-Quick": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "zzshu:opus55:Claude-顶级华强北": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:opus55:DeepSeek": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:opus55:DeepSeek官K": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:opus55:GLM": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:opus55:GPT Plus": {
      "inputCny": 0.52,
      "cachedCny": 0.026,
      "outputCny": 2.6
    },
    "zzshu:opus55:GPT Pro": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:opus55:GPT Pro稳定": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:opus55:GPT Pro高智商": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:opus55:GPT 官KEY": {
      "inputCny": 1.8,
      "cachedCny": 0.09,
      "outputCny": 9
    },
    "zzshu:opus55:GPT 特价": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "zzshu:opus55:GPTPRO特惠": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:opus55:GPT教学": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:opus55:GPT特惠": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "zzshu:opus55:GPT福利": {
      "inputCny": 0.16,
      "cachedCny": 0.008,
      "outputCny": 0.8
    },
    "zzshu:opus55:GPT蒸馏": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:opus55:Gemini": {
      "inputCny": 0.92,
      "cachedCny": 0.046,
      "outputCny": 4.6
    },
    "zzshu:opus55:Gemini-AS 官转": {
      "inputCny": 9.6,
      "cachedCny": 0.48,
      "outputCny": 48
    },
    "zzshu:opus55:Gemini-Ultra": {
      "inputCny": 2.2,
      "cachedCny": 0.11,
      "outputCny": 11
    },
    "zzshu:opus55:Gemini-Ultra蒸馏": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "zzshu:opus55:Gemini-Vertex": {
      "inputCny": 9.6,
      "cachedCny": 0.48,
      "outputCny": 48
    },
    "zzshu:opus55:Gemini-官K": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:opus55:Glm官K": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:opus55:Gpt-UltraFast": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:opus55:Gpt-高缓专属": {
      "inputCny": 0.44,
      "cachedCny": 0.022,
      "outputCny": 2.2
    },
    "zzshu:opus55:Grok Free": {
      "inputCny": 0.16,
      "cachedCny": 0.008,
      "outputCny": 0.8
    },
    "zzshu:opus55:Grok Heavy": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:opus55:Kimi": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:opus55:Kimi官K": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:opus55:MiniMax 官K": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:opus55:auto": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:opus55:专属无限测试": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:opus55:国模聚合": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:opus55:模型测试分组": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "zzshu:sonnet55:Azure-GPT": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:sonnet55:Azure-GPT可蒸馏": {
      "inputCny": 5.2,
      "cachedCny": 0.26,
      "outputCny": 26
    },
    "zzshu:sonnet55:Azure-福利": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:sonnet55:ChatGPT-特定智商": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:sonnet55:Claude 0注入开透传": {
      "inputCny": 2.2,
      "cachedCny": 0.11,
      "outputCny": 11
    },
    "zzshu:sonnet55:Claude 0注入开透传-可蒸馏": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:sonnet55:Claude Cursor": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "zzshu:sonnet55:Claude KIRO": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "zzshu:sonnet55:Claude KIRO正价稳定版": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:sonnet55:Claude KIRO高智商": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:sonnet55:Claude Max": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:sonnet55:Claude Max-2": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:sonnet55:Claude Max-3": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:sonnet55:Claude Max-特殊": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:sonnet55:Claude devin": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:sonnet55:Claude 专用1": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:sonnet55:Claude 优惠": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:sonnet55:Claude 反重力": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:sonnet55:Claude 微注入开透传-可蒸馏-现签": {
      "inputCny": 3,
      "cachedCny": 0.15,
      "outputCny": 15
    },
    "zzshu:sonnet55:Claude 微注入开透传-现签": {
      "inputCny": 2.6,
      "cachedCny": 0.13,
      "outputCny": 13
    },
    "zzshu:sonnet55:Claude 某大厂逆向渠道": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:sonnet55:Claude 活动": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:sonnet55:Claude 测试专属-1": {
      "inputCny": 1.7,
      "cachedCny": 0.085,
      "outputCny": 8.5
    },
    "zzshu:sonnet55:Claude 特价": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:sonnet55:Claude 真0注入开透传": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "zzshu:sonnet55:Claude 真0注入开透传-coding-现签": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:sonnet55:Claude 真0注入开透传-可蒸馏": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:sonnet55:Claude 真0注入开透传-可蒸馏-特殊": {
      "inputCny": 3,
      "cachedCny": 0.15,
      "outputCny": 15
    },
    "zzshu:sonnet55:Claude 真0注入开透传-特殊": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "zzshu:sonnet55:Claude 真0注入开透传-现签": {
      "inputCny": 3.8,
      "cachedCny": 0.19,
      "outputCny": 19
    },
    "zzshu:sonnet55:Claude 真0注入开透传-现签-02": {
      "inputCny": 4.2,
      "cachedCny": 0.21,
      "outputCny": 21
    },
    "zzshu:sonnet55:Claude 蒸馏": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:sonnet55:Claude-AWS Bedrock": {
      "inputCny": 5.8,
      "cachedCny": 0.29,
      "outputCny": 29
    },
    "zzshu:sonnet55:Claude-AWS-Quick": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "zzshu:sonnet55:Claude-顶级华强北": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:sonnet55:DeepSeek": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "zzshu:sonnet55:DeepSeek官K": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:sonnet55:GLM": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "zzshu:sonnet55:GPT Plus": {
      "inputCny": 0.26,
      "cachedCny": 0.013,
      "outputCny": 1.3
    },
    "zzshu:sonnet55:GPT Pro": {
      "inputCny": 0.5,
      "cachedCny": 0.025,
      "outputCny": 2.5
    },
    "zzshu:sonnet55:GPT Pro稳定": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:sonnet55:GPT Pro高智商": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:sonnet55:GPT 官KEY": {
      "inputCny": 0.9,
      "cachedCny": 0.045,
      "outputCny": 4.5
    },
    "zzshu:sonnet55:GPT 特价": {
      "inputCny": 0.18,
      "cachedCny": 0.009,
      "outputCny": 0.9
    },
    "zzshu:sonnet55:GPTPRO特惠": {
      "inputCny": 0.3,
      "cachedCny": 0.015,
      "outputCny": 1.5
    },
    "zzshu:sonnet55:GPT教学": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:sonnet55:GPT特惠": {
      "inputCny": 0.18,
      "cachedCny": 0.009,
      "outputCny": 0.9
    },
    "zzshu:sonnet55:GPT福利": {
      "inputCny": 0.08,
      "cachedCny": 0.004,
      "outputCny": 0.4
    },
    "zzshu:sonnet55:GPT蒸馏": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:sonnet55:Gemini": {
      "inputCny": 0.46,
      "cachedCny": 0.023,
      "outputCny": 2.3
    },
    "zzshu:sonnet55:Gemini-AS 官转": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "zzshu:sonnet55:Gemini-Ultra": {
      "inputCny": 1.1,
      "cachedCny": 0.055,
      "outputCny": 5.5
    },
    "zzshu:sonnet55:Gemini-Ultra蒸馏": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:sonnet55:Gemini-Vertex": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "zzshu:sonnet55:Gemini-官K": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:sonnet55:Glm官K": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:sonnet55:Gpt-UltraFast": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:sonnet55:Gpt-高缓专属": {
      "inputCny": 0.22,
      "cachedCny": 0.011,
      "outputCny": 1.1
    },
    "zzshu:sonnet55:Grok Free": {
      "inputCny": 0.08,
      "cachedCny": 0.004,
      "outputCny": 0.4
    },
    "zzshu:sonnet55:Grok Heavy": {
      "inputCny": 0.5,
      "cachedCny": 0.025,
      "outputCny": 2.5
    },
    "zzshu:sonnet55:Kimi": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:sonnet55:Kimi官K": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:sonnet55:MiniMax 官K": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:sonnet55:auto": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:sonnet55:专属无限测试": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:sonnet55:国模聚合": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:sonnet55:模型测试分组": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gemini4carbon:Azure-GPT": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "zzshu:gemini4carbon:Azure-GPT可蒸馏": {
      "inputCny": 10.4,
      "cachedCny": 0.52,
      "outputCny": 52
    },
    "zzshu:gemini4carbon:Azure-福利": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gemini4carbon:ChatGPT-特定智商": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gemini4carbon:Claude 0注入开透传": {
      "inputCny": 4.4,
      "cachedCny": 0.22,
      "outputCny": 22
    },
    "zzshu:gemini4carbon:Claude 0注入开透传-可蒸馏": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "zzshu:gemini4carbon:Claude Cursor": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "zzshu:gemini4carbon:Claude KIRO": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:gemini4carbon:Claude KIRO正价稳定版": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gemini4carbon:Claude KIRO高智商": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gemini4carbon:Claude Max": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gemini4carbon:Claude Max-2": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gemini4carbon:Claude Max-3": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gemini4carbon:Claude Max-特殊": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gemini4carbon:Claude devin": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gemini4carbon:Claude 专用1": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gemini4carbon:Claude 优惠": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "zzshu:gemini4carbon:Claude 反重力": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gemini4carbon:Claude 微注入开透传-可蒸馏-现签": {
      "inputCny": 6,
      "cachedCny": 0.3,
      "outputCny": 30
    },
    "zzshu:gemini4carbon:Claude 微注入开透传-现签": {
      "inputCny": 5.2,
      "cachedCny": 0.26,
      "outputCny": 26
    },
    "zzshu:gemini4carbon:Claude 某大厂逆向渠道": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gemini4carbon:Claude 活动": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gemini4carbon:Claude 测试专属-1": {
      "inputCny": 3.4,
      "cachedCny": 0.17,
      "outputCny": 17
    },
    "zzshu:gemini4carbon:Claude 特价": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gemini4carbon:Claude 真0注入开透传": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "zzshu:gemini4carbon:Claude 真0注入开透传-coding-现签": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "zzshu:gemini4carbon:Claude 真0注入开透传-可蒸馏": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "zzshu:gemini4carbon:Claude 真0注入开透传-可蒸馏-特殊": {
      "inputCny": 6,
      "cachedCny": 0.3,
      "outputCny": 30
    },
    "zzshu:gemini4carbon:Claude 真0注入开透传-特殊": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "zzshu:gemini4carbon:Claude 真0注入开透传-现签": {
      "inputCny": 7.6,
      "cachedCny": 0.38,
      "outputCny": 38
    },
    "zzshu:gemini4carbon:Claude 真0注入开透传-现签-02": {
      "inputCny": 8.4,
      "cachedCny": 0.42,
      "outputCny": 42
    },
    "zzshu:gemini4carbon:Claude 蒸馏": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gemini4carbon:Claude-AWS Bedrock": {
      "inputCny": 11.6,
      "cachedCny": 0.58,
      "outputCny": 58
    },
    "zzshu:gemini4carbon:Claude-AWS-Quick": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "zzshu:gemini4carbon:Claude-顶级华强北": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gemini4carbon:DeepSeek": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:gemini4carbon:DeepSeek官K": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gemini4carbon:GLM": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "zzshu:gemini4carbon:GPT Plus": {
      "inputCny": 0.52,
      "cachedCny": 0.026,
      "outputCny": 2.6
    },
    "zzshu:gemini4carbon:GPT Pro": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:gemini4carbon:GPT Pro稳定": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gemini4carbon:GPT Pro高智商": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gemini4carbon:GPT 官KEY": {
      "inputCny": 1.8,
      "cachedCny": 0.09,
      "outputCny": 9
    },
    "zzshu:gemini4carbon:GPT 特价": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "zzshu:gemini4carbon:GPTPRO特惠": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "zzshu:gemini4carbon:GPT教学": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "zzshu:gemini4carbon:GPT特惠": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "zzshu:gemini4carbon:GPT福利": {
      "inputCny": 0.16,
      "cachedCny": 0.008,
      "outputCny": 0.8
    },
    "zzshu:gemini4carbon:GPT蒸馏": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gemini4carbon:Gemini": {
      "inputCny": 0.92,
      "cachedCny": 0.046,
      "outputCny": 4.6
    },
    "zzshu:gemini4carbon:Gemini-AS 官转": {
      "inputCny": 9.6,
      "cachedCny": 0.48,
      "outputCny": 48
    },
    "zzshu:gemini4carbon:Gemini-Ultra": {
      "inputCny": 2.2,
      "cachedCny": 0.11,
      "outputCny": 11
    },
    "zzshu:gemini4carbon:Gemini-Ultra蒸馏": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "zzshu:gemini4carbon:Gemini-Vertex": {
      "inputCny": 9.6,
      "cachedCny": 0.48,
      "outputCny": 48
    },
    "zzshu:gemini4carbon:Gemini-官K": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "zzshu:gemini4carbon:Glm官K": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gemini4carbon:Gpt-UltraFast": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gemini4carbon:Gpt-高缓专属": {
      "inputCny": 0.44,
      "cachedCny": 0.022,
      "outputCny": 2.2
    },
    "zzshu:gemini4carbon:Grok Free": {
      "inputCny": 0.16,
      "cachedCny": 0.008,
      "outputCny": 0.8
    },
    "zzshu:gemini4carbon:Grok Heavy": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "zzshu:gemini4carbon:Kimi": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gemini4carbon:Kimi官K": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "zzshu:gemini4carbon:MiniMax 官K": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gemini4carbon:auto": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gemini4carbon:专属无限测试": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "zzshu:gemini4carbon:国模聚合": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "zzshu:gemini4carbon:模型测试分组": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "zzshu:deepseekv4pro:Azure-GPT": {
      "inputCny": 18,
      "cachedCny": 0.6,
      "outputCny": 54
    },
    "zzshu:deepseekv4pro:Azure-GPT可蒸馏": {
      "inputCny": 23.4,
      "cachedCny": 0.78,
      "outputCny": 70.2
    },
    "zzshu:deepseekv4pro:Azure-福利": {
      "inputCny": 7.2,
      "cachedCny": 0.24,
      "outputCny": 21.6
    },
    "zzshu:deepseekv4pro:ChatGPT-特定智商": {
      "inputCny": 2.7,
      "cachedCny": 0.09,
      "outputCny": 8.1
    },
    "zzshu:deepseekv4pro:Claude 0注入开透传": {
      "inputCny": 9.9,
      "cachedCny": 0.33,
      "outputCny": 29.7
    },
    "zzshu:deepseekv4pro:Claude 0注入开透传-可蒸馏": {
      "inputCny": 10.8,
      "cachedCny": 0.36,
      "outputCny": 32.4
    },
    "zzshu:deepseekv4pro:Claude Cursor": {
      "inputCny": 6.3,
      "cachedCny": 0.21,
      "outputCny": 18.9
    },
    "zzshu:deepseekv4pro:Claude KIRO": {
      "inputCny": 1.8,
      "cachedCny": 0.06,
      "outputCny": 5.4
    },
    "zzshu:deepseekv4pro:Claude KIRO正价稳定版": {
      "inputCny": 2.7,
      "cachedCny": 0.09,
      "outputCny": 8.1
    },
    "zzshu:deepseekv4pro:Claude KIRO高智商": {
      "inputCny": 4.5,
      "cachedCny": 0.15,
      "outputCny": 13.5
    },
    "zzshu:deepseekv4pro:Claude Max": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "zzshu:deepseekv4pro:Claude Max-2": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "zzshu:deepseekv4pro:Claude Max-3": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "zzshu:deepseekv4pro:Claude Max-特殊": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "zzshu:deepseekv4pro:Claude devin": {
      "inputCny": 2.7,
      "cachedCny": 0.09,
      "outputCny": 8.1
    },
    "zzshu:deepseekv4pro:Claude 专用1": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "zzshu:deepseekv4pro:Claude 优惠": {
      "inputCny": 5.4,
      "cachedCny": 0.18,
      "outputCny": 16.2
    },
    "zzshu:deepseekv4pro:Claude 反重力": {
      "inputCny": 4.5,
      "cachedCny": 0.15,
      "outputCny": 13.5
    },
    "zzshu:deepseekv4pro:Claude 微注入开透传-可蒸馏-现签": {
      "inputCny": 13.5,
      "cachedCny": 0.45,
      "outputCny": 40.5
    },
    "zzshu:deepseekv4pro:Claude 微注入开透传-现签": {
      "inputCny": 11.7,
      "cachedCny": 0.39,
      "outputCny": 35.1
    },
    "zzshu:deepseekv4pro:Claude 某大厂逆向渠道": {
      "inputCny": 3.6,
      "cachedCny": 0.12,
      "outputCny": 10.8
    },
    "zzshu:deepseekv4pro:Claude 活动": {
      "inputCny": 4.5,
      "cachedCny": 0.15,
      "outputCny": 13.5
    },
    "zzshu:deepseekv4pro:Claude 测试专属-1": {
      "inputCny": 7.65,
      "cachedCny": 0.255,
      "outputCny": 22.95
    },
    "zzshu:deepseekv4pro:Claude 特价": {
      "inputCny": 7.2,
      "cachedCny": 0.24,
      "outputCny": 21.6
    },
    "zzshu:deepseekv4pro:Claude 真0注入开透传": {
      "inputCny": 12.6,
      "cachedCny": 0.42,
      "outputCny": 37.8
    },
    "zzshu:deepseekv4pro:Claude 真0注入开透传-coding-现签": {
      "inputCny": 14.4,
      "cachedCny": 0.48,
      "outputCny": 43.2
    },
    "zzshu:deepseekv4pro:Claude 真0注入开透传-可蒸馏": {
      "inputCny": 14.4,
      "cachedCny": 0.48,
      "outputCny": 43.2
    },
    "zzshu:deepseekv4pro:Claude 真0注入开透传-可蒸馏-特殊": {
      "inputCny": 13.5,
      "cachedCny": 0.45,
      "outputCny": 40.5
    },
    "zzshu:deepseekv4pro:Claude 真0注入开透传-特殊": {
      "inputCny": 12.6,
      "cachedCny": 0.42,
      "outputCny": 37.8
    },
    "zzshu:deepseekv4pro:Claude 真0注入开透传-现签": {
      "inputCny": 17.1,
      "cachedCny": 0.57,
      "outputCny": 51.3
    },
    "zzshu:deepseekv4pro:Claude 真0注入开透传-现签-02": {
      "inputCny": 18.9,
      "cachedCny": 0.63,
      "outputCny": 56.7
    },
    "zzshu:deepseekv4pro:Claude 蒸馏": {
      "inputCny": 7.2,
      "cachedCny": 0.24,
      "outputCny": 21.6
    },
    "zzshu:deepseekv4pro:Claude-AWS Bedrock": {
      "inputCny": 26.1,
      "cachedCny": 0.87,
      "outputCny": 78.3
    },
    "zzshu:deepseekv4pro:Claude-AWS-Quick": {
      "inputCny": 0.9,
      "cachedCny": 0.03,
      "outputCny": 2.7
    },
    "zzshu:deepseekv4pro:Claude-顶级华强北": {
      "inputCny": 3.6,
      "cachedCny": 0.12,
      "outputCny": 10.8
    },
    "zzshu:deepseekv4pro:DeepSeek": {
      "inputCny": 1.8,
      "cachedCny": 0.06,
      "outputCny": 5.4
    },
    "zzshu:deepseekv4pro:DeepSeek官K": {
      "inputCny": 3.6,
      "cachedCny": 0.12,
      "outputCny": 10.8
    },
    "zzshu:deepseekv4pro:GLM": {
      "inputCny": 1.8,
      "cachedCny": 0.06,
      "outputCny": 5.4
    },
    "zzshu:deepseekv4pro:GPT Plus": {
      "inputCny": 1.17,
      "cachedCny": 0.039,
      "outputCny": 3.51
    },
    "zzshu:deepseekv4pro:GPT Pro": {
      "inputCny": 2.25,
      "cachedCny": 0.075,
      "outputCny": 6.75
    },
    "zzshu:deepseekv4pro:GPT Pro稳定": {
      "inputCny": 2.7,
      "cachedCny": 0.09,
      "outputCny": 8.1
    },
    "zzshu:deepseekv4pro:GPT Pro高智商": {
      "inputCny": 2.7,
      "cachedCny": 0.09,
      "outputCny": 8.1
    },
    "zzshu:deepseekv4pro:GPT 官KEY": {
      "inputCny": 4.05,
      "cachedCny": 0.135,
      "outputCny": 12.15
    },
    "zzshu:deepseekv4pro:GPT 特价": {
      "inputCny": 0.81,
      "cachedCny": 0.027,
      "outputCny": 2.43
    },
    "zzshu:deepseekv4pro:GPTPRO特惠": {
      "inputCny": 1.35,
      "cachedCny": 0.045,
      "outputCny": 4.05
    },
    "zzshu:deepseekv4pro:GPT教学": {
      "inputCny": 4.5,
      "cachedCny": 0.15,
      "outputCny": 13.5
    },
    "zzshu:deepseekv4pro:GPT特惠": {
      "inputCny": 0.81,
      "cachedCny": 0.027,
      "outputCny": 2.43
    },
    "zzshu:deepseekv4pro:GPT福利": {
      "inputCny": 0.36,
      "cachedCny": 0.012,
      "outputCny": 1.08
    },
    "zzshu:deepseekv4pro:GPT蒸馏": {
      "inputCny": 2.7,
      "cachedCny": 0.09,
      "outputCny": 8.1
    },
    "zzshu:deepseekv4pro:Gemini": {
      "inputCny": 2.07,
      "cachedCny": 0.069,
      "outputCny": 6.21
    },
    "zzshu:deepseekv4pro:Gemini-AS 官转": {
      "inputCny": 21.6,
      "cachedCny": 0.72,
      "outputCny": 64.8
    },
    "zzshu:deepseekv4pro:Gemini-Ultra": {
      "inputCny": 4.95,
      "cachedCny": 0.165,
      "outputCny": 14.85
    },
    "zzshu:deepseekv4pro:Gemini-Ultra蒸馏": {
      "inputCny": 10.8,
      "cachedCny": 0.36,
      "outputCny": 32.4
    },
    "zzshu:deepseekv4pro:Gemini-Vertex": {
      "inputCny": 21.6,
      "cachedCny": 0.72,
      "outputCny": 64.8
    },
    "zzshu:deepseekv4pro:Gemini-官K": {
      "inputCny": 7.2,
      "cachedCny": 0.24,
      "outputCny": 21.6
    },
    "zzshu:deepseekv4pro:Glm官K": {
      "inputCny": 3.6,
      "cachedCny": 0.12,
      "outputCny": 10.8
    },
    "zzshu:deepseekv4pro:Gpt-UltraFast": {
      "inputCny": 2.7,
      "cachedCny": 0.09,
      "outputCny": 8.1
    },
    "zzshu:deepseekv4pro:Gpt-高缓专属": {
      "inputCny": 0.99,
      "cachedCny": 0.033,
      "outputCny": 2.97
    },
    "zzshu:deepseekv4pro:Grok Free": {
      "inputCny": 0.36,
      "cachedCny": 0.012,
      "outputCny": 1.08
    },
    "zzshu:deepseekv4pro:Grok Heavy": {
      "inputCny": 2.25,
      "cachedCny": 0.075,
      "outputCny": 6.75
    },
    "zzshu:deepseekv4pro:Kimi": {
      "inputCny": 2.7,
      "cachedCny": 0.09,
      "outputCny": 8.1
    },
    "zzshu:deepseekv4pro:Kimi官K": {
      "inputCny": 3.6,
      "cachedCny": 0.12,
      "outputCny": 10.8
    },
    "zzshu:deepseekv4pro:MiniMax 官K": {
      "inputCny": 2.7,
      "cachedCny": 0.09,
      "outputCny": 8.1
    },
    "zzshu:deepseekv4pro:auto": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "zzshu:deepseekv4pro:专属无限测试": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "zzshu:deepseekv4pro:国模聚合": {
      "inputCny": 2.7,
      "cachedCny": 0.09,
      "outputCny": 8.1
    },
    "zzshu:deepseekv4pro:模型测试分组": {
      "inputCny": 14.4,
      "cachedCny": 0.48,
      "outputCny": 43.2
    },
    "zzshu:glm6:Azure-GPT": {
      "inputCny": 16,
      "cachedCny": 4,
      "outputCny": 56
    },
    "zzshu:glm6:Azure-GPT可蒸馏": {
      "inputCny": 20.8,
      "cachedCny": 5.2,
      "outputCny": 72.8
    },
    "zzshu:glm6:Azure-福利": {
      "inputCny": 6.4,
      "cachedCny": 1.6,
      "outputCny": 22.4
    },
    "zzshu:glm6:ChatGPT-特定智商": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "zzshu:glm6:Claude 0注入开透传": {
      "inputCny": 8.8,
      "cachedCny": 2.2,
      "outputCny": 30.8
    },
    "zzshu:glm6:Claude 0注入开透传-可蒸馏": {
      "inputCny": 9.6,
      "cachedCny": 2.4,
      "outputCny": 33.6
    },
    "zzshu:glm6:Claude Cursor": {
      "inputCny": 5.6,
      "cachedCny": 1.4,
      "outputCny": 19.6
    },
    "zzshu:glm6:Claude KIRO": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 5.6
    },
    "zzshu:glm6:Claude KIRO正价稳定版": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "zzshu:glm6:Claude KIRO高智商": {
      "inputCny": 4,
      "cachedCny": 1,
      "outputCny": 14
    },
    "zzshu:glm6:Claude Max": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "zzshu:glm6:Claude Max-2": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "zzshu:glm6:Claude Max-3": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "zzshu:glm6:Claude Max-特殊": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "zzshu:glm6:Claude devin": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "zzshu:glm6:Claude 专用1": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "zzshu:glm6:Claude 优惠": {
      "inputCny": 4.8,
      "cachedCny": 1.2,
      "outputCny": 16.8
    },
    "zzshu:glm6:Claude 反重力": {
      "inputCny": 4,
      "cachedCny": 1,
      "outputCny": 14
    },
    "zzshu:glm6:Claude 微注入开透传-可蒸馏-现签": {
      "inputCny": 12,
      "cachedCny": 3,
      "outputCny": 42
    },
    "zzshu:glm6:Claude 微注入开透传-现签": {
      "inputCny": 10.4,
      "cachedCny": 2.6,
      "outputCny": 36.4
    },
    "zzshu:glm6:Claude 某大厂逆向渠道": {
      "inputCny": 3.2,
      "cachedCny": 0.8,
      "outputCny": 11.2
    },
    "zzshu:glm6:Claude 活动": {
      "inputCny": 4,
      "cachedCny": 1,
      "outputCny": 14
    },
    "zzshu:glm6:Claude 测试专属-1": {
      "inputCny": 6.8,
      "cachedCny": 1.7,
      "outputCny": 23.8
    },
    "zzshu:glm6:Claude 特价": {
      "inputCny": 6.4,
      "cachedCny": 1.6,
      "outputCny": 22.4
    },
    "zzshu:glm6:Claude 真0注入开透传": {
      "inputCny": 11.2,
      "cachedCny": 2.8,
      "outputCny": 39.2
    },
    "zzshu:glm6:Claude 真0注入开透传-coding-现签": {
      "inputCny": 12.8,
      "cachedCny": 3.2,
      "outputCny": 44.8
    },
    "zzshu:glm6:Claude 真0注入开透传-可蒸馏": {
      "inputCny": 12.8,
      "cachedCny": 3.2,
      "outputCny": 44.8
    },
    "zzshu:glm6:Claude 真0注入开透传-可蒸馏-特殊": {
      "inputCny": 12,
      "cachedCny": 3,
      "outputCny": 42
    },
    "zzshu:glm6:Claude 真0注入开透传-特殊": {
      "inputCny": 11.2,
      "cachedCny": 2.8,
      "outputCny": 39.2
    },
    "zzshu:glm6:Claude 真0注入开透传-现签": {
      "inputCny": 15.2,
      "cachedCny": 3.8,
      "outputCny": 53.2
    },
    "zzshu:glm6:Claude 真0注入开透传-现签-02": {
      "inputCny": 16.8,
      "cachedCny": 4.2,
      "outputCny": 58.8
    },
    "zzshu:glm6:Claude 蒸馏": {
      "inputCny": 6.4,
      "cachedCny": 1.6,
      "outputCny": 22.4
    },
    "zzshu:glm6:Claude-AWS Bedrock": {
      "inputCny": 23.2,
      "cachedCny": 5.8,
      "outputCny": 81.2
    },
    "zzshu:glm6:Claude-AWS-Quick": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.8
    },
    "zzshu:glm6:Claude-顶级华强北": {
      "inputCny": 3.2,
      "cachedCny": 0.8,
      "outputCny": 11.2
    },
    "zzshu:glm6:DeepSeek": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 5.6
    },
    "zzshu:glm6:DeepSeek官K": {
      "inputCny": 3.2,
      "cachedCny": 0.8,
      "outputCny": 11.2
    },
    "zzshu:glm6:GLM": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 5.6
    },
    "zzshu:glm6:GPT Plus": {
      "inputCny": 1.04,
      "cachedCny": 0.26,
      "outputCny": 3.64
    },
    "zzshu:glm6:GPT Pro": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 7
    },
    "zzshu:glm6:GPT Pro稳定": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "zzshu:glm6:GPT Pro高智商": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "zzshu:glm6:GPT 官KEY": {
      "inputCny": 3.6,
      "cachedCny": 0.9,
      "outputCny": 12.6
    },
    "zzshu:glm6:GPT 特价": {
      "inputCny": 0.72,
      "cachedCny": 0.18,
      "outputCny": 2.52
    },
    "zzshu:glm6:GPTPRO特惠": {
      "inputCny": 1.2,
      "cachedCny": 0.3,
      "outputCny": 4.2
    },
    "zzshu:glm6:GPT教学": {
      "inputCny": 4,
      "cachedCny": 1,
      "outputCny": 14
    },
    "zzshu:glm6:GPT特惠": {
      "inputCny": 0.72,
      "cachedCny": 0.18,
      "outputCny": 2.52
    },
    "zzshu:glm6:GPT福利": {
      "inputCny": 0.32,
      "cachedCny": 0.08,
      "outputCny": 1.12
    },
    "zzshu:glm6:GPT蒸馏": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "zzshu:glm6:Gemini": {
      "inputCny": 1.84,
      "cachedCny": 0.46,
      "outputCny": 6.44
    },
    "zzshu:glm6:Gemini-AS 官转": {
      "inputCny": 19.2,
      "cachedCny": 4.8,
      "outputCny": 67.2
    },
    "zzshu:glm6:Gemini-Ultra": {
      "inputCny": 4.4,
      "cachedCny": 1.1,
      "outputCny": 15.4
    },
    "zzshu:glm6:Gemini-Ultra蒸馏": {
      "inputCny": 9.6,
      "cachedCny": 2.4,
      "outputCny": 33.6
    },
    "zzshu:glm6:Gemini-Vertex": {
      "inputCny": 19.2,
      "cachedCny": 4.8,
      "outputCny": 67.2
    },
    "zzshu:glm6:Gemini-官K": {
      "inputCny": 6.4,
      "cachedCny": 1.6,
      "outputCny": 22.4
    },
    "zzshu:glm6:Glm官K": {
      "inputCny": 3.2,
      "cachedCny": 0.8,
      "outputCny": 11.2
    },
    "zzshu:glm6:Gpt-UltraFast": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "zzshu:glm6:Gpt-高缓专属": {
      "inputCny": 0.88,
      "cachedCny": 0.22,
      "outputCny": 3.08
    },
    "zzshu:glm6:Grok Free": {
      "inputCny": 0.32,
      "cachedCny": 0.08,
      "outputCny": 1.12
    },
    "zzshu:glm6:Grok Heavy": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 7
    },
    "zzshu:glm6:Kimi": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "zzshu:glm6:Kimi官K": {
      "inputCny": 3.2,
      "cachedCny": 0.8,
      "outputCny": 11.2
    },
    "zzshu:glm6:MiniMax 官K": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "zzshu:glm6:auto": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "zzshu:glm6:专属无限测试": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "zzshu:glm6:国模聚合": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "zzshu:glm6:模型测试分组": {
      "inputCny": 12.8,
      "cachedCny": 3.2,
      "outputCny": 44.8
    },
    "zzshu:grok47:Azure-GPT": {
      "inputCny": 4,
      "cachedCny": 1,
      "outputCny": 12
    },
    "zzshu:grok47:Azure-GPT可蒸馏": {
      "inputCny": 5.2,
      "cachedCny": 1.3,
      "outputCny": 15.6
    },
    "zzshu:grok47:Azure-福利": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 4.8
    },
    "zzshu:grok47:ChatGPT-特定智商": {
      "inputCny": 0.6,
      "cachedCny": 0.15,
      "outputCny": 1.8
    },
    "zzshu:grok47:Claude 0注入开透传": {
      "inputCny": 2.2,
      "cachedCny": 0.55,
      "outputCny": 6.6
    },
    "zzshu:grok47:Claude 0注入开透传-可蒸馏": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 7.2
    },
    "zzshu:grok47:Claude Cursor": {
      "inputCny": 1.4,
      "cachedCny": 0.35,
      "outputCny": 4.2
    },
    "zzshu:grok47:Claude KIRO": {
      "inputCny": 0.4,
      "cachedCny": 0.1,
      "outputCny": 1.2
    },
    "zzshu:grok47:Claude KIRO正价稳定版": {
      "inputCny": 0.6,
      "cachedCny": 0.15,
      "outputCny": 1.8
    },
    "zzshu:grok47:Claude KIRO高智商": {
      "inputCny": 1,
      "cachedCny": 0.25,
      "outputCny": 3
    },
    "zzshu:grok47:Claude Max": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "zzshu:grok47:Claude Max-2": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "zzshu:grok47:Claude Max-3": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "zzshu:grok47:Claude Max-特殊": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "zzshu:grok47:Claude devin": {
      "inputCny": 0.6,
      "cachedCny": 0.15,
      "outputCny": 1.8
    },
    "zzshu:grok47:Claude 专用1": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "zzshu:grok47:Claude 优惠": {
      "inputCny": 1.2,
      "cachedCny": 0.3,
      "outputCny": 3.6
    },
    "zzshu:grok47:Claude 反重力": {
      "inputCny": 1,
      "cachedCny": 0.25,
      "outputCny": 3
    },
    "zzshu:grok47:Claude 微注入开透传-可蒸馏-现签": {
      "inputCny": 3,
      "cachedCny": 0.75,
      "outputCny": 9
    },
    "zzshu:grok47:Claude 微注入开透传-现签": {
      "inputCny": 2.6,
      "cachedCny": 0.65,
      "outputCny": 7.8
    },
    "zzshu:grok47:Claude 某大厂逆向渠道": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.4
    },
    "zzshu:grok47:Claude 活动": {
      "inputCny": 1,
      "cachedCny": 0.25,
      "outputCny": 3
    },
    "zzshu:grok47:Claude 测试专属-1": {
      "inputCny": 1.7,
      "cachedCny": 0.425,
      "outputCny": 5.1
    },
    "zzshu:grok47:Claude 特价": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 4.8
    },
    "zzshu:grok47:Claude 真0注入开透传": {
      "inputCny": 2.8,
      "cachedCny": 0.7,
      "outputCny": 8.4
    },
    "zzshu:grok47:Claude 真0注入开透传-coding-现签": {
      "inputCny": 3.2,
      "cachedCny": 0.8,
      "outputCny": 9.6
    },
    "zzshu:grok47:Claude 真0注入开透传-可蒸馏": {
      "inputCny": 3.2,
      "cachedCny": 0.8,
      "outputCny": 9.6
    },
    "zzshu:grok47:Claude 真0注入开透传-可蒸馏-特殊": {
      "inputCny": 3,
      "cachedCny": 0.75,
      "outputCny": 9
    },
    "zzshu:grok47:Claude 真0注入开透传-特殊": {
      "inputCny": 2.8,
      "cachedCny": 0.7,
      "outputCny": 8.4
    },
    "zzshu:grok47:Claude 真0注入开透传-现签": {
      "inputCny": 3.8,
      "cachedCny": 0.95,
      "outputCny": 11.4
    },
    "zzshu:grok47:Claude 真0注入开透传-现签-02": {
      "inputCny": 4.2,
      "cachedCny": 1.05,
      "outputCny": 12.6
    },
    "zzshu:grok47:Claude 蒸馏": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 4.8
    },
    "zzshu:grok47:Claude-AWS Bedrock": {
      "inputCny": 5.8,
      "cachedCny": 1.45,
      "outputCny": 17.4
    },
    "zzshu:grok47:Claude-AWS-Quick": {
      "inputCny": 0.2,
      "cachedCny": 0.05,
      "outputCny": 0.6
    },
    "zzshu:grok47:Claude-顶级华强北": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.4
    },
    "zzshu:grok47:DeepSeek": {
      "inputCny": 0.4,
      "cachedCny": 0.1,
      "outputCny": 1.2
    },
    "zzshu:grok47:DeepSeek官K": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.4
    },
    "zzshu:grok47:GLM": {
      "inputCny": 0.4,
      "cachedCny": 0.1,
      "outputCny": 1.2
    },
    "zzshu:grok47:GPT Plus": {
      "inputCny": 0.26,
      "cachedCny": 0.065,
      "outputCny": 0.78
    },
    "zzshu:grok47:GPT Pro": {
      "inputCny": 0.5,
      "cachedCny": 0.125,
      "outputCny": 1.5
    },
    "zzshu:grok47:GPT Pro稳定": {
      "inputCny": 0.6,
      "cachedCny": 0.15,
      "outputCny": 1.8
    },
    "zzshu:grok47:GPT Pro高智商": {
      "inputCny": 0.6,
      "cachedCny": 0.15,
      "outputCny": 1.8
    },
    "zzshu:grok47:GPT 官KEY": {
      "inputCny": 0.9,
      "cachedCny": 0.225,
      "outputCny": 2.7
    },
    "zzshu:grok47:GPT 特价": {
      "inputCny": 0.18,
      "cachedCny": 0.045,
      "outputCny": 0.54
    },
    "zzshu:grok47:GPTPRO特惠": {
      "inputCny": 0.3,
      "cachedCny": 0.075,
      "outputCny": 0.9
    },
    "zzshu:grok47:GPT教学": {
      "inputCny": 1,
      "cachedCny": 0.25,
      "outputCny": 3
    },
    "zzshu:grok47:GPT特惠": {
      "inputCny": 0.18,
      "cachedCny": 0.045,
      "outputCny": 0.54
    },
    "zzshu:grok47:GPT福利": {
      "inputCny": 0.08,
      "cachedCny": 0.02,
      "outputCny": 0.24
    },
    "zzshu:grok47:GPT蒸馏": {
      "inputCny": 0.6,
      "cachedCny": 0.15,
      "outputCny": 1.8
    },
    "zzshu:grok47:Gemini": {
      "inputCny": 0.46,
      "cachedCny": 0.115,
      "outputCny": 1.38
    },
    "zzshu:grok47:Gemini-AS 官转": {
      "inputCny": 4.8,
      "cachedCny": 1.2,
      "outputCny": 14.4
    },
    "zzshu:grok47:Gemini-Ultra": {
      "inputCny": 1.1,
      "cachedCny": 0.275,
      "outputCny": 3.3
    },
    "zzshu:grok47:Gemini-Ultra蒸馏": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 7.2
    },
    "zzshu:grok47:Gemini-Vertex": {
      "inputCny": 4.8,
      "cachedCny": 1.2,
      "outputCny": 14.4
    },
    "zzshu:grok47:Gemini-官K": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 4.8
    },
    "zzshu:grok47:Glm官K": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.4
    },
    "zzshu:grok47:Gpt-UltraFast": {
      "inputCny": 0.6,
      "cachedCny": 0.15,
      "outputCny": 1.8
    },
    "zzshu:grok47:Gpt-高缓专属": {
      "inputCny": 0.22,
      "cachedCny": 0.055,
      "outputCny": 0.66
    },
    "zzshu:grok47:Grok Free": {
      "inputCny": 0.08,
      "cachedCny": 0.02,
      "outputCny": 0.24
    },
    "zzshu:grok47:Grok Heavy": {
      "inputCny": 0.5,
      "cachedCny": 0.125,
      "outputCny": 1.5
    },
    "zzshu:grok47:Kimi": {
      "inputCny": 0.6,
      "cachedCny": 0.15,
      "outputCny": 1.8
    },
    "zzshu:grok47:Kimi官K": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.4
    },
    "zzshu:grok47:MiniMax 官K": {
      "inputCny": 0.6,
      "cachedCny": 0.15,
      "outputCny": 1.8
    },
    "zzshu:grok47:auto": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "zzshu:grok47:专属无限测试": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "zzshu:grok47:国模聚合": {
      "inputCny": 0.6,
      "cachedCny": 0.15,
      "outputCny": 1.8
    },
    "zzshu:grok47:模型测试分组": {
      "inputCny": 3.2,
      "cachedCny": 0.8,
      "outputCny": 9.6
    },
    "topapi:gpt63astra:CC Max": {
      "inputCny": 8.96,
      "cachedCny": 0.448,
      "outputCny": 44.8
    },
    "topapi:gpt63astra:CC kiro": {
      "inputCny": 0.56,
      "cachedCny": 0.028,
      "outputCny": 2.8
    },
    "topapi:gpt63astra:CC企业级": {
      "inputCny": 16.8,
      "cachedCny": 0.84,
      "outputCny": 84
    },
    "topapi:gpt63astra:CC满血": {
      "inputCny": 11.2,
      "cachedCny": 0.56,
      "outputCny": 56
    },
    "topapi:gpt63astra:CC福利": {
      "inputCny": 3.92,
      "cachedCny": 0.196,
      "outputCny": 19.6
    },
    "topapi:gpt63astra:Codex福利【不降智】": {
      "inputCny": 0.56,
      "cachedCny": 0.028,
      "outputCny": 2.8
    },
    "topapi:gpt63astra:GPT-Pro特惠【不降智】": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "topapi:gpt63astra:GPT-Pro福利【不降智】": {
      "inputCny": 1.68,
      "cachedCny": 0.084,
      "outputCny": 8.4
    },
    "topapi:gpt63astra:GPT企业级【不降智】": {
      "inputCny": 3.92,
      "cachedCny": 0.196,
      "outputCny": 19.6
    },
    "topapi:gpt63astra:Gemini满血": {
      "inputCny": 8.4,
      "cachedCny": 0.42,
      "outputCny": 42
    },
    "topapi:gpt63astra:Gemini福利": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "topapi:gpt63astra:Grok满血": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "topapi:gpt63astra:Grok畅享": {
      "inputCny": 0.112,
      "cachedCny": 0.0056,
      "outputCny": 0.56
    },
    "topapi:gpt63astra:Grok福利": {
      "inputCny": 1.12,
      "cachedCny": 0.056,
      "outputCny": 5.6
    },
    "topapi:gpt63astra:auto": {
      "inputCny": 56,
      "cachedCny": 2.8,
      "outputCny": 280
    },
    "topapi:gpt63astra:codex特惠【不降智】": {
      "inputCny": 1.12,
      "cachedCny": 0.056,
      "outputCny": 5.6
    },
    "topapi:gpt63astra:国模": {
      "inputCny": 22.4,
      "cachedCny": 1.12,
      "outputCny": 112
    },
    "topapi:gpt63astra:夯爆了【图】": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "topapi:gpt63astra:特价国模": {
      "inputCny": 11.2,
      "cachedCny": 0.56,
      "outputCny": 56
    },
    "topapi:gpt62sol:CC Max": {
      "inputCny": 2.24,
      "cachedCny": 0.112,
      "outputCny": 11.2
    },
    "topapi:gpt62sol:CC kiro": {
      "inputCny": 0.14,
      "cachedCny": 0.007,
      "outputCny": 0.7
    },
    "topapi:gpt62sol:CC企业级": {
      "inputCny": 4.2,
      "cachedCny": 0.21,
      "outputCny": 21
    },
    "topapi:gpt62sol:CC满血": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "topapi:gpt62sol:CC福利": {
      "inputCny": 0.98,
      "cachedCny": 0.049,
      "outputCny": 4.9
    },
    "topapi:gpt62sol:Codex福利【不降智】": {
      "inputCny": 0.14,
      "cachedCny": 0.007,
      "outputCny": 0.7
    },
    "topapi:gpt62sol:GPT-Pro特惠【不降智】": {
      "inputCny": 0.7,
      "cachedCny": 0.035,
      "outputCny": 3.5
    },
    "topapi:gpt62sol:GPT-Pro福利【不降智】": {
      "inputCny": 0.42,
      "cachedCny": 0.021,
      "outputCny": 2.1
    },
    "topapi:gpt62sol:GPT企业级【不降智】": {
      "inputCny": 0.98,
      "cachedCny": 0.049,
      "outputCny": 4.9
    },
    "topapi:gpt62sol:Gemini满血": {
      "inputCny": 2.1,
      "cachedCny": 0.105,
      "outputCny": 10.5
    },
    "topapi:gpt62sol:Gemini福利": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "topapi:gpt62sol:Grok满血": {
      "inputCny": 0.7,
      "cachedCny": 0.035,
      "outputCny": 3.5
    },
    "topapi:gpt62sol:Grok畅享": {
      "inputCny": 0.028,
      "cachedCny": 0.0014,
      "outputCny": 0.14
    },
    "topapi:gpt62sol:Grok福利": {
      "inputCny": 0.28,
      "cachedCny": 0.014,
      "outputCny": 1.4
    },
    "topapi:gpt62sol:auto": {
      "inputCny": 14,
      "cachedCny": 0.7,
      "outputCny": 70
    },
    "topapi:gpt62sol:codex特惠【不降智】": {
      "inputCny": 0.28,
      "cachedCny": 0.014,
      "outputCny": 1.4
    },
    "topapi:gpt62sol:国模": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "topapi:gpt62sol:夯爆了【图】": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "topapi:gpt62sol:特价国模": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "topapi:opus55:CC Max": {
      "inputCny": 4.48,
      "cachedCny": 0.224,
      "outputCny": 22.4
    },
    "topapi:opus55:CC kiro": {
      "inputCny": 0.28,
      "cachedCny": 0.014,
      "outputCny": 1.4
    },
    "topapi:opus55:CC企业级": {
      "inputCny": 8.4,
      "cachedCny": 0.42,
      "outputCny": 42
    },
    "topapi:opus55:CC满血": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "topapi:opus55:CC福利": {
      "inputCny": 1.96,
      "cachedCny": 0.098,
      "outputCny": 9.8
    },
    "topapi:opus55:Codex福利【不降智】": {
      "inputCny": 0.28,
      "cachedCny": 0.014,
      "outputCny": 1.4
    },
    "topapi:opus55:GPT-Pro特惠【不降智】": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "topapi:opus55:GPT-Pro福利【不降智】": {
      "inputCny": 0.84,
      "cachedCny": 0.042,
      "outputCny": 4.2
    },
    "topapi:opus55:GPT企业级【不降智】": {
      "inputCny": 1.96,
      "cachedCny": 0.098,
      "outputCny": 9.8
    },
    "topapi:opus55:Gemini满血": {
      "inputCny": 4.2,
      "cachedCny": 0.21,
      "outputCny": 21
    },
    "topapi:opus55:Gemini福利": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "topapi:opus55:Grok满血": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "topapi:opus55:Grok畅享": {
      "inputCny": 0.056,
      "cachedCny": 0.0028,
      "outputCny": 0.28
    },
    "topapi:opus55:Grok福利": {
      "inputCny": 0.56,
      "cachedCny": 0.028,
      "outputCny": 2.8
    },
    "topapi:opus55:auto": {
      "inputCny": 28,
      "cachedCny": 1.4,
      "outputCny": 140
    },
    "topapi:opus55:codex特惠【不降智】": {
      "inputCny": 0.56,
      "cachedCny": 0.028,
      "outputCny": 2.8
    },
    "topapi:opus55:国模": {
      "inputCny": 11.2,
      "cachedCny": 0.56,
      "outputCny": 56
    },
    "topapi:opus55:夯爆了【图】": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "topapi:opus55:特价国模": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "topapi:sonnet55:CC Max": {
      "inputCny": 2.24,
      "cachedCny": 0.224,
      "outputCny": 11.2
    },
    "topapi:sonnet55:CC kiro": {
      "inputCny": 0.14,
      "cachedCny": 0.014,
      "outputCny": 0.7
    },
    "topapi:sonnet55:CC企业级": {
      "inputCny": 4.2,
      "cachedCny": 0.42,
      "outputCny": 21
    },
    "topapi:sonnet55:CC满血": {
      "inputCny": 2.8,
      "cachedCny": 0.28,
      "outputCny": 14
    },
    "topapi:sonnet55:CC福利": {
      "inputCny": 0.98,
      "cachedCny": 0.098,
      "outputCny": 4.9
    },
    "topapi:sonnet55:Codex福利【不降智】": {
      "inputCny": 0.14,
      "cachedCny": 0.014,
      "outputCny": 0.7
    },
    "topapi:sonnet55:GPT-Pro特惠【不降智】": {
      "inputCny": 0.7,
      "cachedCny": 0.07,
      "outputCny": 3.5
    },
    "topapi:sonnet55:GPT-Pro福利【不降智】": {
      "inputCny": 0.42,
      "cachedCny": 0.042,
      "outputCny": 2.1
    },
    "topapi:sonnet55:GPT企业级【不降智】": {
      "inputCny": 0.98,
      "cachedCny": 0.098,
      "outputCny": 4.9
    },
    "topapi:sonnet55:Gemini满血": {
      "inputCny": 2.1,
      "cachedCny": 0.21,
      "outputCny": 10.5
    },
    "topapi:sonnet55:Gemini福利": {
      "inputCny": 1.4,
      "cachedCny": 0.14,
      "outputCny": 7
    },
    "topapi:sonnet55:Grok满血": {
      "inputCny": 0.7,
      "cachedCny": 0.07,
      "outputCny": 3.5
    },
    "topapi:sonnet55:Grok畅享": {
      "inputCny": 0.028,
      "cachedCny": 0.0028,
      "outputCny": 0.14
    },
    "topapi:sonnet55:Grok福利": {
      "inputCny": 0.28,
      "cachedCny": 0.028,
      "outputCny": 1.4
    },
    "topapi:sonnet55:auto": {
      "inputCny": 14,
      "cachedCny": 1.4,
      "outputCny": 70
    },
    "topapi:sonnet55:codex特惠【不降智】": {
      "inputCny": 0.28,
      "cachedCny": 0.028,
      "outputCny": 1.4
    },
    "topapi:sonnet55:国模": {
      "inputCny": 5.6,
      "cachedCny": 0.56,
      "outputCny": 28
    },
    "topapi:sonnet55:夯爆了【图】": {
      "inputCny": 1.4,
      "cachedCny": 0.14,
      "outputCny": 7
    },
    "topapi:sonnet55:特价国模": {
      "inputCny": 2.8,
      "cachedCny": 0.28,
      "outputCny": 14
    },
    "topapi:gemini4carbon:CC Max": {
      "inputCny": 4.48,
      "cachedCny": 0.224,
      "outputCny": 22.4
    },
    "topapi:gemini4carbon:CC kiro": {
      "inputCny": 0.28,
      "cachedCny": 0.014,
      "outputCny": 1.4
    },
    "topapi:gemini4carbon:CC企业级": {
      "inputCny": 8.4,
      "cachedCny": 0.42,
      "outputCny": 42
    },
    "topapi:gemini4carbon:CC满血": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "topapi:gemini4carbon:CC福利": {
      "inputCny": 1.96,
      "cachedCny": 0.098,
      "outputCny": 9.8
    },
    "topapi:gemini4carbon:Codex福利【不降智】": {
      "inputCny": 0.28,
      "cachedCny": 0.014,
      "outputCny": 1.4
    },
    "topapi:gemini4carbon:GPT-Pro特惠【不降智】": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "topapi:gemini4carbon:GPT-Pro福利【不降智】": {
      "inputCny": 0.84,
      "cachedCny": 0.042,
      "outputCny": 4.2
    },
    "topapi:gemini4carbon:GPT企业级【不降智】": {
      "inputCny": 1.96,
      "cachedCny": 0.098,
      "outputCny": 9.8
    },
    "topapi:gemini4carbon:Gemini满血": {
      "inputCny": 4.2,
      "cachedCny": 0.21,
      "outputCny": 21
    },
    "topapi:gemini4carbon:Gemini福利": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "topapi:gemini4carbon:Grok满血": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "topapi:gemini4carbon:Grok畅享": {
      "inputCny": 0.056,
      "cachedCny": 0.0028,
      "outputCny": 0.28
    },
    "topapi:gemini4carbon:Grok福利": {
      "inputCny": 0.56,
      "cachedCny": 0.028,
      "outputCny": 2.8
    },
    "topapi:gemini4carbon:auto": {
      "inputCny": 28,
      "cachedCny": 1.4,
      "outputCny": 140
    },
    "topapi:gemini4carbon:codex特惠【不降智】": {
      "inputCny": 0.56,
      "cachedCny": 0.028,
      "outputCny": 2.8
    },
    "topapi:gemini4carbon:国模": {
      "inputCny": 11.2,
      "cachedCny": 0.56,
      "outputCny": 56
    },
    "topapi:gemini4carbon:夯爆了【图】": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "topapi:gemini4carbon:特价国模": {
      "inputCny": 5.6,
      "cachedCny": 0.28,
      "outputCny": 28
    },
    "topapi:deepseekv4pro:CC Max": {
      "inputCny": 1.44,
      "cachedCny": 0.1176,
      "outputCny": 4.32
    },
    "topapi:deepseekv4pro:CC kiro": {
      "inputCny": 0.09,
      "cachedCny": 0.0073,
      "outputCny": 0.27
    },
    "topapi:deepseekv4pro:CC企业级": {
      "inputCny": 2.7,
      "cachedCny": 0.2205,
      "outputCny": 8.1
    },
    "topapi:deepseekv4pro:CC满血": {
      "inputCny": 1.8,
      "cachedCny": 0.147,
      "outputCny": 5.4
    },
    "topapi:deepseekv4pro:CC福利": {
      "inputCny": 0.63,
      "cachedCny": 0.0515,
      "outputCny": 1.89
    },
    "topapi:deepseekv4pro:Codex福利【不降智】": {
      "inputCny": 0.09,
      "cachedCny": 0.0073,
      "outputCny": 0.27
    },
    "topapi:deepseekv4pro:GPT-Pro特惠【不降智】": {
      "inputCny": 0.45,
      "cachedCny": 0.0368,
      "outputCny": 1.35
    },
    "topapi:deepseekv4pro:GPT-Pro福利【不降智】": {
      "inputCny": 0.27,
      "cachedCny": 0.022,
      "outputCny": 0.81
    },
    "topapi:deepseekv4pro:GPT企业级【不降智】": {
      "inputCny": 0.63,
      "cachedCny": 0.0515,
      "outputCny": 1.89
    },
    "topapi:deepseekv4pro:Gemini满血": {
      "inputCny": 1.35,
      "cachedCny": 0.1103,
      "outputCny": 4.05
    },
    "topapi:deepseekv4pro:Gemini福利": {
      "inputCny": 0.9,
      "cachedCny": 0.0735,
      "outputCny": 2.7
    },
    "topapi:deepseekv4pro:Grok满血": {
      "inputCny": 0.45,
      "cachedCny": 0.0368,
      "outputCny": 1.35
    },
    "topapi:deepseekv4pro:Grok畅享": {
      "inputCny": 0.018,
      "cachedCny": 0.0015,
      "outputCny": 0.054
    },
    "topapi:deepseekv4pro:Grok福利": {
      "inputCny": 0.18,
      "cachedCny": 0.0147,
      "outputCny": 0.54
    },
    "topapi:deepseekv4pro:auto": {
      "inputCny": 9,
      "cachedCny": 0.735,
      "outputCny": 27
    },
    "topapi:deepseekv4pro:codex特惠【不降智】": {
      "inputCny": 0.18,
      "cachedCny": 0.0147,
      "outputCny": 0.54
    },
    "topapi:deepseekv4pro:国模": {
      "inputCny": 3.6,
      "cachedCny": 0.294,
      "outputCny": 10.8
    },
    "topapi:deepseekv4pro:夯爆了【图】": {
      "inputCny": 0.9,
      "cachedCny": 0.0735,
      "outputCny": 2.7
    },
    "topapi:deepseekv4pro:特价国模": {
      "inputCny": 1.8,
      "cachedCny": 0.147,
      "outputCny": 5.4
    },
    "topapi:glm6:CC Max": {
      "inputCny": 1.28,
      "cachedCny": 0.32,
      "outputCny": 4.48
    },
    "topapi:glm6:CC kiro": {
      "inputCny": 0.08,
      "cachedCny": 0.02,
      "outputCny": 0.28
    },
    "topapi:glm6:CC企业级": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "topapi:glm6:CC满血": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 5.6
    },
    "topapi:glm6:CC福利": {
      "inputCny": 0.56,
      "cachedCny": 0.14,
      "outputCny": 1.96
    },
    "topapi:glm6:Codex福利【不降智】": {
      "inputCny": 0.08,
      "cachedCny": 0.02,
      "outputCny": 0.28
    },
    "topapi:glm6:GPT-Pro特惠【不降智】": {
      "inputCny": 0.4,
      "cachedCny": 0.1,
      "outputCny": 1.4
    },
    "topapi:glm6:GPT-Pro福利【不降智】": {
      "inputCny": 0.24,
      "cachedCny": 0.06,
      "outputCny": 0.84
    },
    "topapi:glm6:GPT企业级【不降智】": {
      "inputCny": 0.56,
      "cachedCny": 0.14,
      "outputCny": 1.96
    },
    "topapi:glm6:Gemini满血": {
      "inputCny": 1.2,
      "cachedCny": 0.3,
      "outputCny": 4.2
    },
    "topapi:glm6:Gemini福利": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.8
    },
    "topapi:glm6:Grok满血": {
      "inputCny": 0.4,
      "cachedCny": 0.1,
      "outputCny": 1.4
    },
    "topapi:glm6:Grok畅享": {
      "inputCny": 0.016,
      "cachedCny": 0.004,
      "outputCny": 0.056
    },
    "topapi:glm6:Grok福利": {
      "inputCny": 0.16,
      "cachedCny": 0.04,
      "outputCny": 0.56
    },
    "topapi:glm6:auto": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "topapi:glm6:codex特惠【不降智】": {
      "inputCny": 0.16,
      "cachedCny": 0.04,
      "outputCny": 0.56
    },
    "topapi:glm6:国模": {
      "inputCny": 3.2,
      "cachedCny": 0.8,
      "outputCny": 11.2
    },
    "topapi:glm6:夯爆了【图】": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.8
    },
    "topapi:glm6:特价国模": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 5.6
    },
    "topapi:grok47:CC Max": {
      "inputCny": 2.24,
      "cachedCny": 0.56,
      "outputCny": 6.72
    },
    "topapi:grok47:CC kiro": {
      "inputCny": 0.14,
      "cachedCny": 0.035,
      "outputCny": 0.42
    },
    "topapi:grok47:CC企业级": {
      "inputCny": 4.2,
      "cachedCny": 1.05,
      "outputCny": 12.6
    },
    "topapi:grok47:CC满血": {
      "inputCny": 2.8,
      "cachedCny": 0.7,
      "outputCny": 8.4
    },
    "topapi:grok47:CC福利": {
      "inputCny": 0.98,
      "cachedCny": 0.245,
      "outputCny": 2.94
    },
    "topapi:grok47:Codex福利【不降智】": {
      "inputCny": 0.14,
      "cachedCny": 0.035,
      "outputCny": 0.42
    },
    "topapi:grok47:GPT-Pro特惠【不降智】": {
      "inputCny": 0.7,
      "cachedCny": 0.175,
      "outputCny": 2.1
    },
    "topapi:grok47:GPT-Pro福利【不降智】": {
      "inputCny": 0.42,
      "cachedCny": 0.105,
      "outputCny": 1.26
    },
    "topapi:grok47:GPT企业级【不降智】": {
      "inputCny": 0.98,
      "cachedCny": 0.245,
      "outputCny": 2.94
    },
    "topapi:grok47:Gemini满血": {
      "inputCny": 2.1,
      "cachedCny": 0.525,
      "outputCny": 6.3
    },
    "topapi:grok47:Gemini福利": {
      "inputCny": 1.4,
      "cachedCny": 0.35,
      "outputCny": 4.2
    },
    "topapi:grok47:Grok满血": {
      "inputCny": 0.7,
      "cachedCny": 0.175,
      "outputCny": 2.1
    },
    "topapi:grok47:Grok畅享": {
      "inputCny": 0.028,
      "cachedCny": 0.007,
      "outputCny": 0.084
    },
    "topapi:grok47:Grok福利": {
      "inputCny": 0.28,
      "cachedCny": 0.07,
      "outputCny": 0.84
    },
    "topapi:grok47:auto": {
      "inputCny": 14,
      "cachedCny": 3.5,
      "outputCny": 42
    },
    "topapi:grok47:codex特惠【不降智】": {
      "inputCny": 0.28,
      "cachedCny": 0.07,
      "outputCny": 0.84
    },
    "topapi:grok47:国模": {
      "inputCny": 5.6,
      "cachedCny": 1.4,
      "outputCny": 16.8
    },
    "topapi:grok47:夯爆了【图】": {
      "inputCny": 1.4,
      "cachedCny": 0.35,
      "outputCny": 4.2
    },
    "topapi:grok47:特价国模": {
      "inputCny": 2.8,
      "cachedCny": 0.7,
      "outputCny": 8.4
    },
    "dragon:gpt63astra:claude-cursor": {
      "inputCny": 3.6,
      "cachedCny": 0.18,
      "outputCny": 18
    },
    "dragon:gpt63astra:claude-kiro": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "dragon:gpt63astra:claude-kiro正价": {
      "inputCny": 3.36,
      "cachedCny": 0.168,
      "outputCny": 16.8
    },
    "dragon:gpt63astra:claude-max": {
      "inputCny": 8.8,
      "cachedCny": 0.44,
      "outputCny": 44
    },
    "dragon:gpt63astra:claude-max企业": {
      "inputCny": 12.8,
      "cachedCny": 0.64,
      "outputCny": 64
    },
    "dragon:gpt63astra:gemini": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "dragon:gpt63astra:gemini-ultra": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "dragon:gpt63astra:gpt-plus": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "dragon:gpt63astra:gpt-pro": {
      "inputCny": 1.84,
      "cachedCny": 0.092,
      "outputCny": 9.2
    },
    "dragon:gpt63astra:gpt-pro-6.3独享": {
      "inputCny": 0.64,
      "cachedCny": 0.032,
      "outputCny": 3.2
    },
    "dragon:gpt63astra:gpt-promax": {
      "inputCny": 0.28,
      "cachedCny": 0.014,
      "outputCny": 1.4
    },
    "dragon:gpt63astra:gpt-promax-6.3独享": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "dragon:gpt63astra:gpt-特惠": {
      "inputCny": 0.48,
      "cachedCny": 0.024,
      "outputCny": 2.4
    },
    "dragon:gpt63astra:grok": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "dragon:gpt63astra:image": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "dragon:gpt63astra:国模": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "dragon:gpt63astra:国模-原厂": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "dragon:gpt63astra:视频": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "dragon:gpt62sol:claude-cursor": {
      "inputCny": 0.9,
      "cachedCny": 0.045,
      "outputCny": 4.5
    },
    "dragon:gpt62sol:claude-kiro": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "dragon:gpt62sol:claude-kiro正价": {
      "inputCny": 0.84,
      "cachedCny": 0.042,
      "outputCny": 4.2
    },
    "dragon:gpt62sol:claude-max": {
      "inputCny": 2.2,
      "cachedCny": 0.11,
      "outputCny": 11
    },
    "dragon:gpt62sol:claude-max企业": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "dragon:gpt62sol:gemini": {
      "inputCny": 0.7,
      "cachedCny": 0.035,
      "outputCny": 3.5
    },
    "dragon:gpt62sol:gemini-ultra": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "dragon:gpt62sol:gpt-plus": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "dragon:gpt62sol:gpt-pro": {
      "inputCny": 0.46,
      "cachedCny": 0.023,
      "outputCny": 2.3
    },
    "dragon:gpt62sol:gpt-pro-6.3独享": {
      "inputCny": 0.16,
      "cachedCny": 0.008,
      "outputCny": 0.8
    },
    "dragon:gpt62sol:gpt-promax": {
      "inputCny": 0.07,
      "cachedCny": 0.0035,
      "outputCny": 0.35
    },
    "dragon:gpt62sol:gpt-promax-6.3独享": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "dragon:gpt62sol:gpt-特惠": {
      "inputCny": 0.12,
      "cachedCny": 0.006,
      "outputCny": 0.6
    },
    "dragon:gpt62sol:grok": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "dragon:gpt62sol:image": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "dragon:gpt62sol:国模": {
      "inputCny": 0.3,
      "cachedCny": 0.015,
      "outputCny": 1.5
    },
    "dragon:gpt62sol:国模-原厂": {
      "inputCny": 0.7,
      "cachedCny": 0.035,
      "outputCny": 3.5
    },
    "dragon:gpt62sol:视频": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "dragon:opus55:claude-cursor": {
      "inputCny": 1.8,
      "cachedCny": 0.09,
      "outputCny": 9
    },
    "dragon:opus55:claude-kiro": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "dragon:opus55:claude-kiro正价": {
      "inputCny": 1.68,
      "cachedCny": 0.084,
      "outputCny": 8.4
    },
    "dragon:opus55:claude-max": {
      "inputCny": 4.4,
      "cachedCny": 0.22,
      "outputCny": 22
    },
    "dragon:opus55:claude-max企业": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "dragon:opus55:gemini": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "dragon:opus55:gemini-ultra": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "dragon:opus55:gpt-plus": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "dragon:opus55:gpt-pro": {
      "inputCny": 0.92,
      "cachedCny": 0.046,
      "outputCny": 4.6
    },
    "dragon:opus55:gpt-pro-6.3独享": {
      "inputCny": 0.32,
      "cachedCny": 0.016,
      "outputCny": 1.6
    },
    "dragon:opus55:gpt-promax": {
      "inputCny": 0.14,
      "cachedCny": 0.007,
      "outputCny": 0.7
    },
    "dragon:opus55:gpt-promax-6.3独享": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "dragon:opus55:gpt-特惠": {
      "inputCny": 0.24,
      "cachedCny": 0.012,
      "outputCny": 1.2
    },
    "dragon:opus55:grok": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "dragon:opus55:image": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "dragon:opus55:国模": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "dragon:opus55:国模-原厂": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "dragon:opus55:视频": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "dragon:sonnet55:claude-cursor": {
      "inputCny": 0.9,
      "cachedCny": 0.045,
      "outputCny": 4.5
    },
    "dragon:sonnet55:claude-kiro": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "dragon:sonnet55:claude-kiro正价": {
      "inputCny": 0.84,
      "cachedCny": 0.042,
      "outputCny": 4.2
    },
    "dragon:sonnet55:claude-max": {
      "inputCny": 2.2,
      "cachedCny": 0.11,
      "outputCny": 11
    },
    "dragon:sonnet55:claude-max企业": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "dragon:sonnet55:gemini": {
      "inputCny": 0.7,
      "cachedCny": 0.035,
      "outputCny": 3.5
    },
    "dragon:sonnet55:gemini-ultra": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "dragon:sonnet55:gpt-plus": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "dragon:sonnet55:gpt-pro": {
      "inputCny": 0.46,
      "cachedCny": 0.023,
      "outputCny": 2.3
    },
    "dragon:sonnet55:gpt-pro-6.3独享": {
      "inputCny": 0.16,
      "cachedCny": 0.008,
      "outputCny": 0.8
    },
    "dragon:sonnet55:gpt-promax": {
      "inputCny": 0.07,
      "cachedCny": 0.0035,
      "outputCny": 0.35
    },
    "dragon:sonnet55:gpt-promax-6.3独享": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "dragon:sonnet55:gpt-特惠": {
      "inputCny": 0.12,
      "cachedCny": 0.006,
      "outputCny": 0.6
    },
    "dragon:sonnet55:grok": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "dragon:sonnet55:image": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "dragon:sonnet55:国模": {
      "inputCny": 0.3,
      "cachedCny": 0.015,
      "outputCny": 1.5
    },
    "dragon:sonnet55:国模-原厂": {
      "inputCny": 0.7,
      "cachedCny": 0.035,
      "outputCny": 3.5
    },
    "dragon:sonnet55:视频": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "dragon:gemini4carbon:claude-cursor": {
      "inputCny": 1.8,
      "cachedCny": 0.09,
      "outputCny": 9
    },
    "dragon:gemini4carbon:claude-kiro": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "dragon:gemini4carbon:claude-kiro正价": {
      "inputCny": 1.68,
      "cachedCny": 0.084,
      "outputCny": 8.4
    },
    "dragon:gemini4carbon:claude-max": {
      "inputCny": 4.4,
      "cachedCny": 0.22,
      "outputCny": 22
    },
    "dragon:gemini4carbon:claude-max企业": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "dragon:gemini4carbon:gemini": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "dragon:gemini4carbon:gemini-ultra": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "dragon:gemini4carbon:gpt-plus": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "dragon:gemini4carbon:gpt-pro": {
      "inputCny": 0.92,
      "cachedCny": 0.046,
      "outputCny": 4.6
    },
    "dragon:gemini4carbon:gpt-pro-6.3独享": {
      "inputCny": 0.32,
      "cachedCny": 0.016,
      "outputCny": 1.6
    },
    "dragon:gemini4carbon:gpt-promax": {
      "inputCny": 0.14,
      "cachedCny": 0.007,
      "outputCny": 0.7
    },
    "dragon:gemini4carbon:gpt-promax-6.3独享": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "dragon:gemini4carbon:gpt-特惠": {
      "inputCny": 0.24,
      "cachedCny": 0.012,
      "outputCny": 1.2
    },
    "dragon:gemini4carbon:grok": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "dragon:gemini4carbon:image": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "dragon:gemini4carbon:国模": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "dragon:gemini4carbon:国模-原厂": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "dragon:gemini4carbon:视频": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "dragon:deepseekv4pro:claude-cursor": {
      "inputCny": 4.05,
      "cachedCny": 0.135,
      "outputCny": 12.15
    },
    "dragon:deepseekv4pro:claude-kiro": {
      "inputCny": 0.9,
      "cachedCny": 0.03,
      "outputCny": 2.7
    },
    "dragon:deepseekv4pro:claude-kiro正价": {
      "inputCny": 3.78,
      "cachedCny": 0.126,
      "outputCny": 11.34
    },
    "dragon:deepseekv4pro:claude-max": {
      "inputCny": 9.9,
      "cachedCny": 0.33,
      "outputCny": 29.7
    },
    "dragon:deepseekv4pro:claude-max企业": {
      "inputCny": 14.4,
      "cachedCny": 0.48,
      "outputCny": 43.2
    },
    "dragon:deepseekv4pro:gemini": {
      "inputCny": 3.15,
      "cachedCny": 0.105,
      "outputCny": 9.45
    },
    "dragon:deepseekv4pro:gemini-ultra": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "dragon:deepseekv4pro:gpt-plus": {
      "inputCny": 0.9,
      "cachedCny": 0.03,
      "outputCny": 2.7
    },
    "dragon:deepseekv4pro:gpt-pro": {
      "inputCny": 2.07,
      "cachedCny": 0.069,
      "outputCny": 6.21
    },
    "dragon:deepseekv4pro:gpt-pro-6.3独享": {
      "inputCny": 0.72,
      "cachedCny": 0.024,
      "outputCny": 2.16
    },
    "dragon:deepseekv4pro:gpt-promax": {
      "inputCny": 0.315,
      "cachedCny": 0.0105,
      "outputCny": 0.945
    },
    "dragon:deepseekv4pro:gpt-promax-6.3独享": {
      "inputCny": 0.9,
      "cachedCny": 0.03,
      "outputCny": 2.7
    },
    "dragon:deepseekv4pro:gpt-特惠": {
      "inputCny": 0.54,
      "cachedCny": 0.018,
      "outputCny": 1.62
    },
    "dragon:deepseekv4pro:grok": {
      "inputCny": 1.8,
      "cachedCny": 0.06,
      "outputCny": 5.4
    },
    "dragon:deepseekv4pro:image": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "dragon:deepseekv4pro:国模": {
      "inputCny": 1.35,
      "cachedCny": 0.045,
      "outputCny": 4.05
    },
    "dragon:deepseekv4pro:国模-原厂": {
      "inputCny": 3.15,
      "cachedCny": 0.105,
      "outputCny": 9.45
    },
    "dragon:deepseekv4pro:视频": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "dragon:glm6:claude-cursor": {
      "inputCny": 3.6,
      "cachedCny": 0.9,
      "outputCny": 12.6
    },
    "dragon:glm6:claude-kiro": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.8
    },
    "dragon:glm6:claude-kiro正价": {
      "inputCny": 3.36,
      "cachedCny": 0.84,
      "outputCny": 11.76
    },
    "dragon:glm6:claude-max": {
      "inputCny": 8.8,
      "cachedCny": 2.2,
      "outputCny": 30.8
    },
    "dragon:glm6:claude-max企业": {
      "inputCny": 12.8,
      "cachedCny": 3.2,
      "outputCny": 44.8
    },
    "dragon:glm6:gemini": {
      "inputCny": 2.8,
      "cachedCny": 0.7,
      "outputCny": 9.8
    },
    "dragon:glm6:gemini-ultra": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "dragon:glm6:gpt-plus": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.8
    },
    "dragon:glm6:gpt-pro": {
      "inputCny": 1.84,
      "cachedCny": 0.46,
      "outputCny": 6.44
    },
    "dragon:glm6:gpt-pro-6.3独享": {
      "inputCny": 0.64,
      "cachedCny": 0.16,
      "outputCny": 2.24
    },
    "dragon:glm6:gpt-promax": {
      "inputCny": 0.28,
      "cachedCny": 0.07,
      "outputCny": 0.98
    },
    "dragon:glm6:gpt-promax-6.3独享": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.8
    },
    "dragon:glm6:gpt-特惠": {
      "inputCny": 0.48,
      "cachedCny": 0.12,
      "outputCny": 1.68
    },
    "dragon:glm6:grok": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 5.6
    },
    "dragon:glm6:image": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "dragon:glm6:国模": {
      "inputCny": 1.2,
      "cachedCny": 0.3,
      "outputCny": 4.2
    },
    "dragon:glm6:国模-原厂": {
      "inputCny": 2.8,
      "cachedCny": 0.7,
      "outputCny": 9.8
    },
    "dragon:glm6:视频": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "dragon:grok47:claude-cursor": {
      "inputCny": 0.9,
      "cachedCny": 0.225,
      "outputCny": 2.7
    },
    "dragon:grok47:claude-kiro": {
      "inputCny": 0.2,
      "cachedCny": 0.05,
      "outputCny": 0.6
    },
    "dragon:grok47:claude-kiro正价": {
      "inputCny": 0.84,
      "cachedCny": 0.21,
      "outputCny": 2.52
    },
    "dragon:grok47:claude-max": {
      "inputCny": 2.2,
      "cachedCny": 0.55,
      "outputCny": 6.6
    },
    "dragon:grok47:claude-max企业": {
      "inputCny": 3.2,
      "cachedCny": 0.8,
      "outputCny": 9.6
    },
    "dragon:grok47:gemini": {
      "inputCny": 0.7,
      "cachedCny": 0.175,
      "outputCny": 2.1
    },
    "dragon:grok47:gemini-ultra": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "dragon:grok47:gpt-plus": {
      "inputCny": 0.2,
      "cachedCny": 0.05,
      "outputCny": 0.6
    },
    "dragon:grok47:gpt-pro": {
      "inputCny": 0.46,
      "cachedCny": 0.115,
      "outputCny": 1.38
    },
    "dragon:grok47:gpt-pro-6.3独享": {
      "inputCny": 0.16,
      "cachedCny": 0.04,
      "outputCny": 0.48
    },
    "dragon:grok47:gpt-promax": {
      "inputCny": 0.07,
      "cachedCny": 0.0175,
      "outputCny": 0.21
    },
    "dragon:grok47:gpt-promax-6.3独享": {
      "inputCny": 0.2,
      "cachedCny": 0.05,
      "outputCny": 0.6
    },
    "dragon:grok47:gpt-特惠": {
      "inputCny": 0.12,
      "cachedCny": 0.03,
      "outputCny": 0.36
    },
    "dragon:grok47:grok": {
      "inputCny": 0.4,
      "cachedCny": 0.1,
      "outputCny": 1.2
    },
    "dragon:grok47:image": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "dragon:grok47:国模": {
      "inputCny": 0.3,
      "cachedCny": 0.075,
      "outputCny": 0.9
    },
    "dragon:grok47:国模-原厂": {
      "inputCny": 0.7,
      "cachedCny": 0.175,
      "outputCny": 2.1
    },
    "dragon:grok47:视频": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "wcai:gpt63astra:【CC-Kiro】": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "wcai:gpt63astra:【CC-Max】": {
      "inputCny": 9.6,
      "cachedCny": 0.48,
      "outputCny": 48
    },
    "wcai:gpt63astra:【CC-Max专线】": {
      "inputCny": 7.68,
      "cachedCny": 0.384,
      "outputCny": 38.4
    },
    "wcai:gpt63astra:【DeepSeek 官key】": {
      "inputCny": 2.8,
      "cachedCny": 0.14,
      "outputCny": 14
    },
    "wcai:gpt63astra:【Deepseek组】": {
      "inputCny": 0.72,
      "cachedCny": 0.036,
      "outputCny": 3.6
    },
    "wcai:gpt63astra:【GLM 5.3-flash专线组】": {
      "inputCny": 1.92,
      "cachedCny": 0.096,
      "outputCny": 9.6
    },
    "wcai:gpt63astra:【GLM组】": {
      "inputCny": 0.72,
      "cachedCny": 0.036,
      "outputCny": 3.6
    },
    "wcai:gpt63astra:【GPT UltraFast】": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "wcai:gpt63astra:【GPT 不降智】": {
      "inputCny": 0.72,
      "cachedCny": 0.036,
      "outputCny": 3.6
    },
    "wcai:gpt63astra:【GPT 福利】": {
      "inputCny": 0.48,
      "cachedCny": 0.024,
      "outputCny": 2.4
    },
    "wcai:gpt63astra:【Gemini】": {
      "inputCny": 3.6,
      "cachedCny": 0.18,
      "outputCny": 18
    },
    "wcai:gpt63astra:【Grok - Heavy】": {
      "inputCny": 1.12,
      "cachedCny": 0.056,
      "outputCny": 5.6
    },
    "wcai:gpt63astra:【KIMI组】": {
      "inputCny": 0.96,
      "cachedCny": 0.048,
      "outputCny": 4.8
    },
    "wcai:gpt63astra:【Pro独享】": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "wcai:gpt63astra:【生图/视频】不要聊天": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "wcai:gpt62sol:【CC-Kiro】": {
      "inputCny": 0.5,
      "cachedCny": 0.025,
      "outputCny": 2.5
    },
    "wcai:gpt62sol:【CC-Max】": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "wcai:gpt62sol:【CC-Max专线】": {
      "inputCny": 1.92,
      "cachedCny": 0.096,
      "outputCny": 9.6
    },
    "wcai:gpt62sol:【DeepSeek 官key】": {
      "inputCny": 0.7,
      "cachedCny": 0.035,
      "outputCny": 3.5
    },
    "wcai:gpt62sol:【Deepseek组】": {
      "inputCny": 0.18,
      "cachedCny": 0.009,
      "outputCny": 0.9
    },
    "wcai:gpt62sol:【GLM 5.3-flash专线组】": {
      "inputCny": 0.48,
      "cachedCny": 0.024,
      "outputCny": 2.4
    },
    "wcai:gpt62sol:【GLM组】": {
      "inputCny": 0.18,
      "cachedCny": 0.009,
      "outputCny": 0.9
    },
    "wcai:gpt62sol:【GPT UltraFast】": {
      "inputCny": 0.5,
      "cachedCny": 0.025,
      "outputCny": 2.5
    },
    "wcai:gpt62sol:【GPT 不降智】": {
      "inputCny": 0.18,
      "cachedCny": 0.009,
      "outputCny": 0.9
    },
    "wcai:gpt62sol:【GPT 福利】": {
      "inputCny": 0.12,
      "cachedCny": 0.006,
      "outputCny": 0.6
    },
    "wcai:gpt62sol:【Gemini】": {
      "inputCny": 0.9,
      "cachedCny": 0.045,
      "outputCny": 4.5
    },
    "wcai:gpt62sol:【Grok - Heavy】": {
      "inputCny": 0.28,
      "cachedCny": 0.014,
      "outputCny": 1.4
    },
    "wcai:gpt62sol:【KIMI组】": {
      "inputCny": 0.24,
      "cachedCny": 0.012,
      "outputCny": 1.2
    },
    "wcai:gpt62sol:【Pro独享】": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "wcai:gpt62sol:【生图/视频】不要聊天": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "wcai:opus55:【CC-Kiro】": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "wcai:opus55:【CC-Max】": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "wcai:opus55:【CC-Max专线】": {
      "inputCny": 3.84,
      "cachedCny": 0.192,
      "outputCny": 19.2
    },
    "wcai:opus55:【DeepSeek 官key】": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "wcai:opus55:【Deepseek组】": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "wcai:opus55:【GLM 5.3-flash专线组】": {
      "inputCny": 0.96,
      "cachedCny": 0.048,
      "outputCny": 4.8
    },
    "wcai:opus55:【GLM组】": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "wcai:opus55:【GPT UltraFast】": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "wcai:opus55:【GPT 不降智】": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "wcai:opus55:【GPT 福利】": {
      "inputCny": 0.24,
      "cachedCny": 0.012,
      "outputCny": 1.2
    },
    "wcai:opus55:【Gemini】": {
      "inputCny": 1.8,
      "cachedCny": 0.09,
      "outputCny": 9
    },
    "wcai:opus55:【Grok - Heavy】": {
      "inputCny": 0.56,
      "cachedCny": 0.028,
      "outputCny": 2.8
    },
    "wcai:opus55:【KIMI组】": {
      "inputCny": 0.48,
      "cachedCny": 0.024,
      "outputCny": 2.4
    },
    "wcai:opus55:【Pro独享】": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "wcai:opus55:【生图/视频】不要聊天": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "wcai:sonnet55:【CC-Kiro】": {
      "inputCny": 0.5,
      "cachedCny": 0.05,
      "outputCny": 2.5
    },
    "wcai:sonnet55:【CC-Max】": {
      "inputCny": 2.4,
      "cachedCny": 0.24,
      "outputCny": 12
    },
    "wcai:sonnet55:【CC-Max专线】": {
      "inputCny": 1.92,
      "cachedCny": 0.192,
      "outputCny": 9.6
    },
    "wcai:sonnet55:【DeepSeek 官key】": {
      "inputCny": 0.7,
      "cachedCny": 0.07,
      "outputCny": 3.5
    },
    "wcai:sonnet55:【Deepseek组】": {
      "inputCny": 0.18,
      "cachedCny": 0.018,
      "outputCny": 0.9
    },
    "wcai:sonnet55:【GLM 5.3-flash专线组】": {
      "inputCny": 0.48,
      "cachedCny": 0.048,
      "outputCny": 2.4
    },
    "wcai:sonnet55:【GLM组】": {
      "inputCny": 0.18,
      "cachedCny": 0.018,
      "outputCny": 0.9
    },
    "wcai:sonnet55:【GPT UltraFast】": {
      "inputCny": 0.5,
      "cachedCny": 0.05,
      "outputCny": 2.5
    },
    "wcai:sonnet55:【GPT 不降智】": {
      "inputCny": 0.18,
      "cachedCny": 0.018,
      "outputCny": 0.9
    },
    "wcai:sonnet55:【GPT 福利】": {
      "inputCny": 0.12,
      "cachedCny": 0.012,
      "outputCny": 0.6
    },
    "wcai:sonnet55:【Gemini】": {
      "inputCny": 0.9,
      "cachedCny": 0.09,
      "outputCny": 4.5
    },
    "wcai:sonnet55:【Grok - Heavy】": {
      "inputCny": 0.28,
      "cachedCny": 0.028,
      "outputCny": 1.4
    },
    "wcai:sonnet55:【KIMI组】": {
      "inputCny": 0.24,
      "cachedCny": 0.024,
      "outputCny": 1.2
    },
    "wcai:sonnet55:【Pro独享】": {
      "inputCny": 0.4,
      "cachedCny": 0.04,
      "outputCny": 2
    },
    "wcai:sonnet55:【生图/视频】不要聊天": {
      "inputCny": 2,
      "cachedCny": 0.2,
      "outputCny": 10
    },
    "wcai:gemini4carbon:【CC-Kiro】": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "wcai:gemini4carbon:【CC-Max】": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "wcai:gemini4carbon:【CC-Max专线】": {
      "inputCny": 3.84,
      "cachedCny": 0.192,
      "outputCny": 19.2
    },
    "wcai:gemini4carbon:【DeepSeek 官key】": {
      "inputCny": 1.4,
      "cachedCny": 0.07,
      "outputCny": 7
    },
    "wcai:gemini4carbon:【Deepseek组】": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "wcai:gemini4carbon:【GLM 5.3-flash专线组】": {
      "inputCny": 0.96,
      "cachedCny": 0.048,
      "outputCny": 4.8
    },
    "wcai:gemini4carbon:【GLM组】": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "wcai:gemini4carbon:【GPT UltraFast】": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "wcai:gemini4carbon:【GPT 不降智】": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "wcai:gemini4carbon:【GPT 福利】": {
      "inputCny": 0.24,
      "cachedCny": 0.012,
      "outputCny": 1.2
    },
    "wcai:gemini4carbon:【Gemini】": {
      "inputCny": 1.8,
      "cachedCny": 0.09,
      "outputCny": 9
    },
    "wcai:gemini4carbon:【Grok - Heavy】": {
      "inputCny": 0.56,
      "cachedCny": 0.028,
      "outputCny": 2.8
    },
    "wcai:gemini4carbon:【KIMI组】": {
      "inputCny": 0.48,
      "cachedCny": 0.024,
      "outputCny": 2.4
    },
    "wcai:gemini4carbon:【Pro独享】": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "wcai:gemini4carbon:【生图/视频】不要聊天": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "wcai:deepseekv4pro:【CC-Kiro】": {
      "inputCny": 2.25,
      "cachedCny": 0.075,
      "outputCny": 6.75
    },
    "wcai:deepseekv4pro:【CC-Max】": {
      "inputCny": 10.8,
      "cachedCny": 0.36,
      "outputCny": 32.4
    },
    "wcai:deepseekv4pro:【CC-Max专线】": {
      "inputCny": 8.64,
      "cachedCny": 0.288,
      "outputCny": 25.92
    },
    "wcai:deepseekv4pro:【DeepSeek 官key】": {
      "inputCny": 3.15,
      "cachedCny": 0.105,
      "outputCny": 9.45
    },
    "wcai:deepseekv4pro:【Deepseek组】": {
      "inputCny": 0.81,
      "cachedCny": 0.027,
      "outputCny": 2.43
    },
    "wcai:deepseekv4pro:【GLM 5.3-flash专线组】": {
      "inputCny": 2.16,
      "cachedCny": 0.072,
      "outputCny": 6.48
    },
    "wcai:deepseekv4pro:【GLM组】": {
      "inputCny": 0.81,
      "cachedCny": 0.027,
      "outputCny": 2.43
    },
    "wcai:deepseekv4pro:【GPT UltraFast】": {
      "inputCny": 2.25,
      "cachedCny": 0.075,
      "outputCny": 6.75
    },
    "wcai:deepseekv4pro:【GPT 不降智】": {
      "inputCny": 0.81,
      "cachedCny": 0.027,
      "outputCny": 2.43
    },
    "wcai:deepseekv4pro:【GPT 福利】": {
      "inputCny": 0.54,
      "cachedCny": 0.018,
      "outputCny": 1.62
    },
    "wcai:deepseekv4pro:【Gemini】": {
      "inputCny": 4.05,
      "cachedCny": 0.135,
      "outputCny": 12.15
    },
    "wcai:deepseekv4pro:【Grok - Heavy】": {
      "inputCny": 1.26,
      "cachedCny": 0.042,
      "outputCny": 3.78
    },
    "wcai:deepseekv4pro:【KIMI组】": {
      "inputCny": 1.08,
      "cachedCny": 0.036,
      "outputCny": 3.24
    },
    "wcai:deepseekv4pro:【Pro独享】": {
      "inputCny": 1.8,
      "cachedCny": 0.06,
      "outputCny": 5.4
    },
    "wcai:deepseekv4pro:【生图/视频】不要聊天": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "wcai:glm6:【CC-Kiro】": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 7
    },
    "wcai:glm6:【CC-Max】": {
      "inputCny": 9.6,
      "cachedCny": 2.4,
      "outputCny": 33.6
    },
    "wcai:glm6:【CC-Max专线】": {
      "inputCny": 7.68,
      "cachedCny": 1.92,
      "outputCny": 26.88
    },
    "wcai:glm6:【DeepSeek 官key】": {
      "inputCny": 2.8,
      "cachedCny": 0.7,
      "outputCny": 9.8
    },
    "wcai:glm6:【Deepseek组】": {
      "inputCny": 0.72,
      "cachedCny": 0.18,
      "outputCny": 2.52
    },
    "wcai:glm6:【GLM 5.3-flash专线组】": {
      "inputCny": 1.92,
      "cachedCny": 0.48,
      "outputCny": 6.72
    },
    "wcai:glm6:【GLM组】": {
      "inputCny": 0.72,
      "cachedCny": 0.18,
      "outputCny": 2.52
    },
    "wcai:glm6:【GPT UltraFast】": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 7
    },
    "wcai:glm6:【GPT 不降智】": {
      "inputCny": 0.72,
      "cachedCny": 0.18,
      "outputCny": 2.52
    },
    "wcai:glm6:【GPT 福利】": {
      "inputCny": 0.48,
      "cachedCny": 0.12,
      "outputCny": 1.68
    },
    "wcai:glm6:【Gemini】": {
      "inputCny": 3.6,
      "cachedCny": 0.9,
      "outputCny": 12.6
    },
    "wcai:glm6:【Grok - Heavy】": {
      "inputCny": 1.12,
      "cachedCny": 0.28,
      "outputCny": 3.92
    },
    "wcai:glm6:【KIMI组】": {
      "inputCny": 0.96,
      "cachedCny": 0.24,
      "outputCny": 3.36
    },
    "wcai:glm6:【Pro独享】": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 5.6
    },
    "wcai:glm6:【生图/视频】不要聊天": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "wcai:grok47:【CC-Kiro】": {
      "inputCny": 0.5,
      "cachedCny": 0.125,
      "outputCny": 1.5
    },
    "wcai:grok47:【CC-Max】": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 7.2
    },
    "wcai:grok47:【CC-Max专线】": {
      "inputCny": 1.92,
      "cachedCny": 0.48,
      "outputCny": 5.76
    },
    "wcai:grok47:【DeepSeek 官key】": {
      "inputCny": 0.7,
      "cachedCny": 0.175,
      "outputCny": 2.1
    },
    "wcai:grok47:【Deepseek组】": {
      "inputCny": 0.18,
      "cachedCny": 0.045,
      "outputCny": 0.54
    },
    "wcai:grok47:【GLM 5.3-flash专线组】": {
      "inputCny": 0.48,
      "cachedCny": 0.12,
      "outputCny": 1.44
    },
    "wcai:grok47:【GLM组】": {
      "inputCny": 0.18,
      "cachedCny": 0.045,
      "outputCny": 0.54
    },
    "wcai:grok47:【GPT UltraFast】": {
      "inputCny": 0.5,
      "cachedCny": 0.125,
      "outputCny": 1.5
    },
    "wcai:grok47:【GPT 不降智】": {
      "inputCny": 0.18,
      "cachedCny": 0.045,
      "outputCny": 0.54
    },
    "wcai:grok47:【GPT 福利】": {
      "inputCny": 0.12,
      "cachedCny": 0.03,
      "outputCny": 0.36
    },
    "wcai:grok47:【Gemini】": {
      "inputCny": 0.9,
      "cachedCny": 0.225,
      "outputCny": 2.7
    },
    "wcai:grok47:【Grok - Heavy】": {
      "inputCny": 0.28,
      "cachedCny": 0.07,
      "outputCny": 0.84
    },
    "wcai:grok47:【KIMI组】": {
      "inputCny": 0.24,
      "cachedCny": 0.06,
      "outputCny": 0.72
    },
    "wcai:grok47:【Pro独享】": {
      "inputCny": 0.4,
      "cachedCny": 0.1,
      "outputCny": 1.2
    },
    "wcai:grok47:【生图/视频】不要聊天": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "heju:gpt63astra:Claude Max": {
      "inputCny": 10.4,
      "cachedCny": 0.52,
      "outputCny": 52
    },
    "heju:gpt63astra:DeepSeek": {
      "inputCny": 6,
      "cachedCny": 0.3,
      "outputCny": 30
    },
    "heju:gpt63astra:GPT K12": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "heju:gpt63astra:GPT Pro Max": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "heju:gpt63astra:GPT Pro Max_Ultrafast": {
      "inputCny": 12.8,
      "cachedCny": 0.64,
      "outputCny": 64
    },
    "heju:gpt63astra:GPT Pro Max_fast": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "heju:gpt63astra:GPT 官方 API": {
      "inputCny": 56,
      "cachedCny": 2.8,
      "outputCny": 280
    },
    "heju:gpt63astra:GPT-image-2": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "heju:gpt63astra:Gemini": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "heju:gpt63astra:auto": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "heju:gpt63astra:default": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "heju:gpt63astra:seedance": {
      "inputCny": 50.4,
      "cachedCny": 2.52,
      "outputCny": 252
    },
    "heju:gpt62sol:Claude Max": {
      "inputCny": 2.6,
      "cachedCny": 0.13,
      "outputCny": 13
    },
    "heju:gpt62sol:DeepSeek": {
      "inputCny": 1.5,
      "cachedCny": 0.075,
      "outputCny": 7.5
    },
    "heju:gpt62sol:GPT K12": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "heju:gpt62sol:GPT Pro Max": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "heju:gpt62sol:GPT Pro Max_Ultrafast": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "heju:gpt62sol:GPT Pro Max_fast": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "heju:gpt62sol:GPT 官方 API": {
      "inputCny": 14,
      "cachedCny": 0.7,
      "outputCny": 70
    },
    "heju:gpt62sol:GPT-image-2": {
      "inputCny": 0.1,
      "cachedCny": 0.005,
      "outputCny": 0.5
    },
    "heju:gpt62sol:Gemini": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "heju:gpt62sol:auto": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "heju:gpt62sol:default": {
      "inputCny": 0.3,
      "cachedCny": 0.015,
      "outputCny": 1.5
    },
    "heju:gpt62sol:seedance": {
      "inputCny": 12.6,
      "cachedCny": 0.63,
      "outputCny": 63
    },
    "heju:opus55:Claude Max": {
      "inputCny": 5.2,
      "cachedCny": 0.26,
      "outputCny": 26
    },
    "heju:opus55:DeepSeek": {
      "inputCny": 3,
      "cachedCny": 0.15,
      "outputCny": 15
    },
    "heju:opus55:GPT K12": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "heju:opus55:GPT Pro Max": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "heju:opus55:GPT Pro Max_Ultrafast": {
      "inputCny": 6.4,
      "cachedCny": 0.32,
      "outputCny": 32
    },
    "heju:opus55:GPT Pro Max_fast": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "heju:opus55:GPT 官方 API": {
      "inputCny": 28,
      "cachedCny": 1.4,
      "outputCny": 140
    },
    "heju:opus55:GPT-image-2": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "heju:opus55:Gemini": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "heju:opus55:auto": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "heju:opus55:default": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "heju:opus55:seedance": {
      "inputCny": 25.2,
      "cachedCny": 1.26,
      "outputCny": 126
    },
    "heju:sonnet55:Claude Max": {
      "inputCny": 2.6,
      "cachedCny": 0.13,
      "outputCny": 13
    },
    "heju:sonnet55:DeepSeek": {
      "inputCny": 1.5,
      "cachedCny": 0.075,
      "outputCny": 7.5
    },
    "heju:sonnet55:GPT K12": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "heju:sonnet55:GPT Pro Max": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "heju:sonnet55:GPT Pro Max_Ultrafast": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "heju:sonnet55:GPT Pro Max_fast": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "heju:sonnet55:GPT 官方 API": {
      "inputCny": 14,
      "cachedCny": 0.7,
      "outputCny": 70
    },
    "heju:sonnet55:GPT-image-2": {
      "inputCny": 0.1,
      "cachedCny": 0.005,
      "outputCny": 0.5
    },
    "heju:sonnet55:Gemini": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "heju:sonnet55:auto": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "heju:sonnet55:default": {
      "inputCny": 0.3,
      "cachedCny": 0.015,
      "outputCny": 1.5
    },
    "heju:sonnet55:seedance": {
      "inputCny": 12.6,
      "cachedCny": 0.63,
      "outputCny": 63
    },
    "heju:deepseekv4pro:Claude Max": {
      "inputCny": 11.7,
      "cachedCny": 0.39,
      "outputCny": 35.1
    },
    "heju:deepseekv4pro:DeepSeek": {
      "inputCny": 6.75,
      "cachedCny": 0.225,
      "outputCny": 20.25
    },
    "heju:deepseekv4pro:GPT K12": {
      "inputCny": 0.9,
      "cachedCny": 0.03,
      "outputCny": 2.7
    },
    "heju:deepseekv4pro:GPT Pro Max": {
      "inputCny": 1.8,
      "cachedCny": 0.06,
      "outputCny": 5.4
    },
    "heju:deepseekv4pro:GPT Pro Max_Ultrafast": {
      "inputCny": 14.4,
      "cachedCny": 0.48,
      "outputCny": 43.2
    },
    "heju:deepseekv4pro:GPT Pro Max_fast": {
      "inputCny": 3.6,
      "cachedCny": 0.12,
      "outputCny": 10.8
    },
    "heju:deepseekv4pro:GPT 官方 API": {
      "inputCny": 63,
      "cachedCny": 2.1,
      "outputCny": 189
    },
    "heju:deepseekv4pro:GPT-image-2": {
      "inputCny": 0.45,
      "cachedCny": 0.015,
      "outputCny": 1.35
    },
    "heju:deepseekv4pro:Gemini": {
      "inputCny": 4.5,
      "cachedCny": 0.15,
      "outputCny": 13.5
    },
    "heju:deepseekv4pro:auto": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "heju:deepseekv4pro:default": {
      "inputCny": 1.35,
      "cachedCny": 0.045,
      "outputCny": 4.05
    },
    "heju:deepseekv4pro:seedance": {
      "inputCny": 56.7,
      "cachedCny": 1.89,
      "outputCny": 170.1
    },
    "wukong:gpt63astra:6.3Astra-狂欢分组": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "wukong:gpt63astra:Gemini": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "wukong:gpt63astra:Grok": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "wukong:gpt63astra:claude-max": {
      "inputCny": 10.4,
      "cachedCny": 0.52,
      "outputCny": 52
    },
    "wukong:gpt63astra:claude-满血": {
      "inputCny": 6,
      "cachedCny": 0.3,
      "outputCny": 30
    },
    "wukong:gpt63astra:claude-满血0注入": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "wukong:gpt63astra:gpt-codex": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "wukong:gpt63astra:gpt-codex-pro": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "wukong:gpt63astra:gpt-企业分组": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "wukong:gpt63astra:gpt-特价": {
      "inputCny": 0.48,
      "cachedCny": 0.024,
      "outputCny": 2.4
    },
    "wukong:gpt63astra:国模之光": {
      "inputCny": 0.96,
      "cachedCny": 0.048,
      "outputCny": 4.8
    },
    "wukong:gpt63astra:官转-deepseek": {
      "inputCny": 3.04,
      "cachedCny": 0.152,
      "outputCny": 15.2
    },
    "wukong:gpt63astra:生图组": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "wukong:gpt62sol:6.3Astra-狂欢分组": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "wukong:gpt62sol:Gemini": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "wukong:gpt62sol:Grok": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "wukong:gpt62sol:claude-max": {
      "inputCny": 2.6,
      "cachedCny": 0.13,
      "outputCny": 13
    },
    "wukong:gpt62sol:claude-满血": {
      "inputCny": 1.5,
      "cachedCny": 0.075,
      "outputCny": 7.5
    },
    "wukong:gpt62sol:claude-满血0注入": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "wukong:gpt62sol:gpt-codex": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "wukong:gpt62sol:gpt-codex-pro": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "wukong:gpt62sol:gpt-企业分组": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "wukong:gpt62sol:gpt-特价": {
      "inputCny": 0.12,
      "cachedCny": 0.006,
      "outputCny": 0.6
    },
    "wukong:gpt62sol:国模之光": {
      "inputCny": 0.24,
      "cachedCny": 0.012,
      "outputCny": 1.2
    },
    "wukong:gpt62sol:官转-deepseek": {
      "inputCny": 0.76,
      "cachedCny": 0.038,
      "outputCny": 3.8
    },
    "wukong:gpt62sol:生图组": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "wukong:opus55:6.3Astra-狂欢分组": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "wukong:opus55:Gemini": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "wukong:opus55:Grok": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "wukong:opus55:claude-max": {
      "inputCny": 5.2,
      "cachedCny": 0.26,
      "outputCny": 26
    },
    "wukong:opus55:claude-满血": {
      "inputCny": 3,
      "cachedCny": 0.15,
      "outputCny": 15
    },
    "wukong:opus55:claude-满血0注入": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "wukong:opus55:gpt-codex": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "wukong:opus55:gpt-codex-pro": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "wukong:opus55:gpt-企业分组": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "wukong:opus55:gpt-特价": {
      "inputCny": 0.24,
      "cachedCny": 0.012,
      "outputCny": 1.2
    },
    "wukong:opus55:国模之光": {
      "inputCny": 0.48,
      "cachedCny": 0.024,
      "outputCny": 2.4
    },
    "wukong:opus55:官转-deepseek": {
      "inputCny": 1.52,
      "cachedCny": 0.076,
      "outputCny": 7.6
    },
    "wukong:opus55:生图组": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "wukong:sonnet55:6.3Astra-狂欢分组": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "wukong:sonnet55:Gemini": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "wukong:sonnet55:Grok": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "wukong:sonnet55:claude-max": {
      "inputCny": 2.6,
      "cachedCny": 0.13,
      "outputCny": 13
    },
    "wukong:sonnet55:claude-满血": {
      "inputCny": 1.5,
      "cachedCny": 0.075,
      "outputCny": 7.5
    },
    "wukong:sonnet55:claude-满血0注入": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "wukong:sonnet55:gpt-codex": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "wukong:sonnet55:gpt-codex-pro": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "wukong:sonnet55:gpt-企业分组": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "wukong:sonnet55:gpt-特价": {
      "inputCny": 0.12,
      "cachedCny": 0.006,
      "outputCny": 0.6
    },
    "wukong:sonnet55:国模之光": {
      "inputCny": 0.24,
      "cachedCny": 0.012,
      "outputCny": 1.2
    },
    "wukong:sonnet55:官转-deepseek": {
      "inputCny": 0.76,
      "cachedCny": 0.038,
      "outputCny": 3.8
    },
    "wukong:sonnet55:生图组": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "wukong:gemini4carbon:6.3Astra-狂欢分组": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "wukong:gemini4carbon:Gemini": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "wukong:gemini4carbon:Grok": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "wukong:gemini4carbon:claude-max": {
      "inputCny": 5.2,
      "cachedCny": 0.26,
      "outputCny": 26
    },
    "wukong:gemini4carbon:claude-满血": {
      "inputCny": 3,
      "cachedCny": 0.15,
      "outputCny": 15
    },
    "wukong:gemini4carbon:claude-满血0注入": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "wukong:gemini4carbon:gpt-codex": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "wukong:gemini4carbon:gpt-codex-pro": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "wukong:gemini4carbon:gpt-企业分组": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "wukong:gemini4carbon:gpt-特价": {
      "inputCny": 0.24,
      "cachedCny": 0.012,
      "outputCny": 1.2
    },
    "wukong:gemini4carbon:国模之光": {
      "inputCny": 0.48,
      "cachedCny": 0.024,
      "outputCny": 2.4
    },
    "wukong:gemini4carbon:官转-deepseek": {
      "inputCny": 1.52,
      "cachedCny": 0.076,
      "outputCny": 7.6
    },
    "wukong:gemini4carbon:生图组": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "wukong:deepseekv4pro:6.3Astra-狂欢分组": {
      "inputCny": 0.9,
      "cachedCny": 0.03,
      "outputCny": 2.7
    },
    "wukong:deepseekv4pro:Gemini": {
      "inputCny": 4.5,
      "cachedCny": 0.15,
      "outputCny": 13.5
    },
    "wukong:deepseekv4pro:Grok": {
      "inputCny": 1.8,
      "cachedCny": 0.06,
      "outputCny": 5.4
    },
    "wukong:deepseekv4pro:claude-max": {
      "inputCny": 11.7,
      "cachedCny": 0.39,
      "outputCny": 35.1
    },
    "wukong:deepseekv4pro:claude-满血": {
      "inputCny": 6.75,
      "cachedCny": 0.225,
      "outputCny": 20.25
    },
    "wukong:deepseekv4pro:claude-满血0注入": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "wukong:deepseekv4pro:gpt-codex": {
      "inputCny": 0.9,
      "cachedCny": 0.03,
      "outputCny": 2.7
    },
    "wukong:deepseekv4pro:gpt-codex-pro": {
      "inputCny": 1.8,
      "cachedCny": 0.06,
      "outputCny": 5.4
    },
    "wukong:deepseekv4pro:gpt-企业分组": {
      "inputCny": 2.7,
      "cachedCny": 0.09,
      "outputCny": 8.1
    },
    "wukong:deepseekv4pro:gpt-特价": {
      "inputCny": 0.54,
      "cachedCny": 0.018,
      "outputCny": 1.62
    },
    "wukong:deepseekv4pro:国模之光": {
      "inputCny": 1.08,
      "cachedCny": 0.036,
      "outputCny": 3.24
    },
    "wukong:deepseekv4pro:官转-deepseek": {
      "inputCny": 3.42,
      "cachedCny": 0.114,
      "outputCny": 10.26
    },
    "wukong:deepseekv4pro:生图组": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "wukong:qwen4max:6.3Astra-狂欢分组": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 1
    },
    "wukong:qwen4max:Gemini": {
      "inputCny": 5,
      "cachedCny": 0.25,
      "outputCny": 5
    },
    "wukong:qwen4max:Grok": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 2
    },
    "wukong:qwen4max:claude-max": {
      "inputCny": 13,
      "cachedCny": 0.65,
      "outputCny": 13
    },
    "wukong:qwen4max:claude-满血": {
      "inputCny": 7.5,
      "cachedCny": 0.375,
      "outputCny": 7.5
    },
    "wukong:qwen4max:claude-满血0注入": {
      "inputCny": 10,
      "cachedCny": 0.5,
      "outputCny": 10
    },
    "wukong:qwen4max:gpt-codex": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 1
    },
    "wukong:qwen4max:gpt-codex-pro": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 2
    },
    "wukong:qwen4max:gpt-企业分组": {
      "inputCny": 3,
      "cachedCny": 0.15,
      "outputCny": 3
    },
    "wukong:qwen4max:gpt-特价": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 0.6
    },
    "wukong:qwen4max:国模之光": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 1.2
    },
    "wukong:qwen4max:官转-deepseek": {
      "inputCny": 3.8,
      "cachedCny": 0.19,
      "outputCny": 3.8
    },
    "wukong:qwen4max:生图组": {
      "inputCny": 10,
      "cachedCny": 0.5,
      "outputCny": 10
    },
    "wukong:glm6:6.3Astra-狂欢分组": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.8
    },
    "wukong:glm6:Gemini": {
      "inputCny": 4,
      "cachedCny": 1,
      "outputCny": 14
    },
    "wukong:glm6:Grok": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 5.6
    },
    "wukong:glm6:claude-max": {
      "inputCny": 10.4,
      "cachedCny": 2.6,
      "outputCny": 36.4
    },
    "wukong:glm6:claude-满血": {
      "inputCny": 6,
      "cachedCny": 1.5,
      "outputCny": 21
    },
    "wukong:glm6:claude-满血0注入": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "wukong:glm6:gpt-codex": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.8
    },
    "wukong:glm6:gpt-codex-pro": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 5.6
    },
    "wukong:glm6:gpt-企业分组": {
      "inputCny": 2.4,
      "cachedCny": 0.6,
      "outputCny": 8.4
    },
    "wukong:glm6:gpt-特价": {
      "inputCny": 0.48,
      "cachedCny": 0.12,
      "outputCny": 1.68
    },
    "wukong:glm6:国模之光": {
      "inputCny": 0.96,
      "cachedCny": 0.24,
      "outputCny": 3.36
    },
    "wukong:glm6:官转-deepseek": {
      "inputCny": 3.04,
      "cachedCny": 0.76,
      "outputCny": 10.64
    },
    "wukong:glm6:生图组": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "wukong:grok47:6.3Astra-狂欢分组": {
      "inputCny": 0.2,
      "cachedCny": 0.05,
      "outputCny": 0.6
    },
    "wukong:grok47:Gemini": {
      "inputCny": 1,
      "cachedCny": 0.25,
      "outputCny": 3
    },
    "wukong:grok47:Grok": {
      "inputCny": 0.4,
      "cachedCny": 0.1,
      "outputCny": 1.2
    },
    "wukong:grok47:claude-max": {
      "inputCny": 2.6,
      "cachedCny": 0.65,
      "outputCny": 7.8
    },
    "wukong:grok47:claude-满血": {
      "inputCny": 1.5,
      "cachedCny": 0.375,
      "outputCny": 4.5
    },
    "wukong:grok47:claude-满血0注入": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "wukong:grok47:gpt-codex": {
      "inputCny": 0.2,
      "cachedCny": 0.05,
      "outputCny": 0.6
    },
    "wukong:grok47:gpt-codex-pro": {
      "inputCny": 0.4,
      "cachedCny": 0.1,
      "outputCny": 1.2
    },
    "wukong:grok47:gpt-企业分组": {
      "inputCny": 0.6,
      "cachedCny": 0.15,
      "outputCny": 1.8
    },
    "wukong:grok47:gpt-特价": {
      "inputCny": 0.12,
      "cachedCny": 0.03,
      "outputCny": 0.36
    },
    "wukong:grok47:国模之光": {
      "inputCny": 0.24,
      "cachedCny": 0.06,
      "outputCny": 0.72
    },
    "wukong:grok47:官转-deepseek": {
      "inputCny": 0.76,
      "cachedCny": 0.19,
      "outputCny": 2.28
    },
    "wukong:grok47:生图组": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "rtoc:gpt63astra:00 GPT(随时拉闸)": {
      "inputCny": 0.64,
      "cachedCny": 0.032,
      "outputCny": 3.2
    },
    "rtoc:gpt63astra:01 GPT": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "rtoc:gpt63astra:02 GPT": {
      "inputCny": 0.96,
      "cachedCny": 0.048,
      "outputCny": 4.8
    },
    "rtoc:gpt63astra:03 GPT": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "rtoc:gpt63astra:04 GPT": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "rtoc:gpt63astra:04-A GPT官key": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "rtoc:gpt63astra:05 GPT Pro": {
      "inputCny": 1.44,
      "cachedCny": 0.072,
      "outputCny": 7.2
    },
    "rtoc:gpt63astra:06 claude": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "rtoc:gpt63astra:07 Kiro": {
      "inputCny": 1.76,
      "cachedCny": 0.088,
      "outputCny": 8.8
    },
    "rtoc:gpt63astra:07-A Kiro Free": {
      "inputCny": 0.64,
      "cachedCny": 0.032,
      "outputCny": 3.2
    },
    "rtoc:gpt63astra:08 Gemini": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "rtoc:gpt63astra:09 Deepseek": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "rtoc:gpt63astra:10 GLM": {
      "inputCny": 3.2,
      "cachedCny": 0.16,
      "outputCny": 16
    },
    "rtoc:gpt63astra:11 Grok": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "rtoc:gpt63astra:12 kimi": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "rtoc:gpt63astra:13 千问Qwen": {
      "inputCny": 4.8,
      "cachedCny": 0.24,
      "outputCny": 24
    },
    "rtoc:gpt63astra:14 生图": {
      "inputCny": 8,
      "cachedCny": 0.4,
      "outputCny": 40
    },
    "rtoc:gpt63astra:17 福利claude": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "rtoc:gpt62sol:00 GPT(随时拉闸)": {
      "inputCny": 0.16,
      "cachedCny": 0.008,
      "outputCny": 0.8
    },
    "rtoc:gpt62sol:01 GPT": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "rtoc:gpt62sol:02 GPT": {
      "inputCny": 0.24,
      "cachedCny": 0.012,
      "outputCny": 1.2
    },
    "rtoc:gpt62sol:03 GPT": {
      "inputCny": 0.3,
      "cachedCny": 0.015,
      "outputCny": 1.5
    },
    "rtoc:gpt62sol:04 GPT": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "rtoc:gpt62sol:04-A GPT官key": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "rtoc:gpt62sol:05 GPT Pro": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "rtoc:gpt62sol:06 claude": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "rtoc:gpt62sol:07 Kiro": {
      "inputCny": 0.44,
      "cachedCny": 0.022,
      "outputCny": 2.2
    },
    "rtoc:gpt62sol:07-A Kiro Free": {
      "inputCny": 0.16,
      "cachedCny": 0.008,
      "outputCny": 0.8
    },
    "rtoc:gpt62sol:08 Gemini": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "rtoc:gpt62sol:09 Deepseek": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "rtoc:gpt62sol:10 GLM": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "rtoc:gpt62sol:11 Grok": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "rtoc:gpt62sol:12 kimi": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "rtoc:gpt62sol:13 千问Qwen": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "rtoc:gpt62sol:14 生图": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "rtoc:gpt62sol:17 福利claude": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "rtoc:opus55:00 GPT(随时拉闸)": {
      "inputCny": 0.32,
      "cachedCny": 0.016,
      "outputCny": 1.6
    },
    "rtoc:opus55:01 GPT": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "rtoc:opus55:02 GPT": {
      "inputCny": 0.48,
      "cachedCny": 0.024,
      "outputCny": 2.4
    },
    "rtoc:opus55:03 GPT": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "rtoc:opus55:04 GPT": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "rtoc:opus55:04-A GPT官key": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "rtoc:opus55:05 GPT Pro": {
      "inputCny": 0.72,
      "cachedCny": 0.036,
      "outputCny": 3.6
    },
    "rtoc:opus55:06 claude": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "rtoc:opus55:07 Kiro": {
      "inputCny": 0.88,
      "cachedCny": 0.044,
      "outputCny": 4.4
    },
    "rtoc:opus55:07-A Kiro Free": {
      "inputCny": 0.32,
      "cachedCny": 0.016,
      "outputCny": 1.6
    },
    "rtoc:opus55:08 Gemini": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "rtoc:opus55:09 Deepseek": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "rtoc:opus55:10 GLM": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "rtoc:opus55:11 Grok": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "rtoc:opus55:12 kimi": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "rtoc:opus55:13 千问Qwen": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "rtoc:opus55:14 生图": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "rtoc:opus55:17 福利claude": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "rtoc:sonnet55:00 GPT(随时拉闸)": {
      "inputCny": 0.16,
      "cachedCny": 0.008,
      "outputCny": 0.8
    },
    "rtoc:sonnet55:01 GPT": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "rtoc:sonnet55:02 GPT": {
      "inputCny": 0.24,
      "cachedCny": 0.012,
      "outputCny": 1.2
    },
    "rtoc:sonnet55:03 GPT": {
      "inputCny": 0.3,
      "cachedCny": 0.015,
      "outputCny": 1.5
    },
    "rtoc:sonnet55:04 GPT": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "rtoc:sonnet55:04-A GPT官key": {
      "inputCny": 1,
      "cachedCny": 0.05,
      "outputCny": 5
    },
    "rtoc:sonnet55:05 GPT Pro": {
      "inputCny": 0.36,
      "cachedCny": 0.018,
      "outputCny": 1.8
    },
    "rtoc:sonnet55:06 claude": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "rtoc:sonnet55:07 Kiro": {
      "inputCny": 0.44,
      "cachedCny": 0.022,
      "outputCny": 2.2
    },
    "rtoc:sonnet55:07-A Kiro Free": {
      "inputCny": 0.16,
      "cachedCny": 0.008,
      "outputCny": 0.8
    },
    "rtoc:sonnet55:08 Gemini": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "rtoc:sonnet55:09 Deepseek": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "rtoc:sonnet55:10 GLM": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "rtoc:sonnet55:11 Grok": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "rtoc:sonnet55:12 kimi": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "rtoc:sonnet55:13 千问Qwen": {
      "inputCny": 1.2,
      "cachedCny": 0.06,
      "outputCny": 6
    },
    "rtoc:sonnet55:14 生图": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "rtoc:sonnet55:17 福利claude": {
      "inputCny": 0.2,
      "cachedCny": 0.01,
      "outputCny": 1
    },
    "rtoc:gemini4carbon:00 GPT(随时拉闸)": {
      "inputCny": 0.32,
      "cachedCny": 0.016,
      "outputCny": 1.6
    },
    "rtoc:gemini4carbon:01 GPT": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "rtoc:gemini4carbon:02 GPT": {
      "inputCny": 0.48,
      "cachedCny": 0.024,
      "outputCny": 2.4
    },
    "rtoc:gemini4carbon:03 GPT": {
      "inputCny": 0.6,
      "cachedCny": 0.03,
      "outputCny": 3
    },
    "rtoc:gemini4carbon:04 GPT": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "rtoc:gemini4carbon:04-A GPT官key": {
      "inputCny": 2,
      "cachedCny": 0.1,
      "outputCny": 10
    },
    "rtoc:gemini4carbon:05 GPT Pro": {
      "inputCny": 0.72,
      "cachedCny": 0.036,
      "outputCny": 3.6
    },
    "rtoc:gemini4carbon:06 claude": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "rtoc:gemini4carbon:07 Kiro": {
      "inputCny": 0.88,
      "cachedCny": 0.044,
      "outputCny": 4.4
    },
    "rtoc:gemini4carbon:07-A Kiro Free": {
      "inputCny": 0.32,
      "cachedCny": 0.016,
      "outputCny": 1.6
    },
    "rtoc:gemini4carbon:08 Gemini": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "rtoc:gemini4carbon:09 Deepseek": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "rtoc:gemini4carbon:10 GLM": {
      "inputCny": 1.6,
      "cachedCny": 0.08,
      "outputCny": 8
    },
    "rtoc:gemini4carbon:11 Grok": {
      "inputCny": 0.8,
      "cachedCny": 0.04,
      "outputCny": 4
    },
    "rtoc:gemini4carbon:12 kimi": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "rtoc:gemini4carbon:13 千问Qwen": {
      "inputCny": 2.4,
      "cachedCny": 0.12,
      "outputCny": 12
    },
    "rtoc:gemini4carbon:14 生图": {
      "inputCny": 4,
      "cachedCny": 0.2,
      "outputCny": 20
    },
    "rtoc:gemini4carbon:17 福利claude": {
      "inputCny": 0.4,
      "cachedCny": 0.02,
      "outputCny": 2
    },
    "rtoc:deepseekv4pro:00 GPT(随时拉闸)": {
      "inputCny": 0.72,
      "cachedCny": 0.024,
      "outputCny": 2.16
    },
    "rtoc:deepseekv4pro:01 GPT": {
      "inputCny": 0.9,
      "cachedCny": 0.03,
      "outputCny": 2.7
    },
    "rtoc:deepseekv4pro:02 GPT": {
      "inputCny": 1.08,
      "cachedCny": 0.036,
      "outputCny": 3.24
    },
    "rtoc:deepseekv4pro:03 GPT": {
      "inputCny": 1.35,
      "cachedCny": 0.045,
      "outputCny": 4.05
    },
    "rtoc:deepseekv4pro:04 GPT": {
      "inputCny": 1.8,
      "cachedCny": 0.06,
      "outputCny": 5.4
    },
    "rtoc:deepseekv4pro:04-A GPT官key": {
      "inputCny": 4.5,
      "cachedCny": 0.15,
      "outputCny": 13.5
    },
    "rtoc:deepseekv4pro:05 GPT Pro": {
      "inputCny": 1.62,
      "cachedCny": 0.054,
      "outputCny": 4.86
    },
    "rtoc:deepseekv4pro:06 claude": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "rtoc:deepseekv4pro:07 Kiro": {
      "inputCny": 1.98,
      "cachedCny": 0.066,
      "outputCny": 5.94
    },
    "rtoc:deepseekv4pro:07-A Kiro Free": {
      "inputCny": 0.72,
      "cachedCny": 0.024,
      "outputCny": 2.16
    },
    "rtoc:deepseekv4pro:08 Gemini": {
      "inputCny": 5.4,
      "cachedCny": 0.18,
      "outputCny": 16.2
    },
    "rtoc:deepseekv4pro:09 Deepseek": {
      "inputCny": 5.4,
      "cachedCny": 0.18,
      "outputCny": 16.2
    },
    "rtoc:deepseekv4pro:10 GLM": {
      "inputCny": 3.6,
      "cachedCny": 0.12,
      "outputCny": 10.8
    },
    "rtoc:deepseekv4pro:11 Grok": {
      "inputCny": 1.8,
      "cachedCny": 0.06,
      "outputCny": 5.4
    },
    "rtoc:deepseekv4pro:12 kimi": {
      "inputCny": 5.4,
      "cachedCny": 0.18,
      "outputCny": 16.2
    },
    "rtoc:deepseekv4pro:13 千问Qwen": {
      "inputCny": 5.4,
      "cachedCny": 0.18,
      "outputCny": 16.2
    },
    "rtoc:deepseekv4pro:14 生图": {
      "inputCny": 9,
      "cachedCny": 0.3,
      "outputCny": 27
    },
    "rtoc:deepseekv4pro:17 福利claude": {
      "inputCny": 0.9,
      "cachedCny": 0.03,
      "outputCny": 2.7
    },
    "rtoc:glm6:00 GPT(随时拉闸)": {
      "inputCny": 0.64,
      "cachedCny": 0.16,
      "outputCny": 2.24
    },
    "rtoc:glm6:01 GPT": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.8
    },
    "rtoc:glm6:02 GPT": {
      "inputCny": 0.96,
      "cachedCny": 0.24,
      "outputCny": 3.36
    },
    "rtoc:glm6:03 GPT": {
      "inputCny": 1.2,
      "cachedCny": 0.3,
      "outputCny": 4.2
    },
    "rtoc:glm6:04 GPT": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 5.6
    },
    "rtoc:glm6:04-A GPT官key": {
      "inputCny": 4,
      "cachedCny": 1,
      "outputCny": 14
    },
    "rtoc:glm6:05 GPT Pro": {
      "inputCny": 1.44,
      "cachedCny": 0.36,
      "outputCny": 5.04
    },
    "rtoc:glm6:06 claude": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "rtoc:glm6:07 Kiro": {
      "inputCny": 1.76,
      "cachedCny": 0.44,
      "outputCny": 6.16
    },
    "rtoc:glm6:07-A Kiro Free": {
      "inputCny": 0.64,
      "cachedCny": 0.16,
      "outputCny": 2.24
    },
    "rtoc:glm6:08 Gemini": {
      "inputCny": 4.8,
      "cachedCny": 1.2,
      "outputCny": 16.8
    },
    "rtoc:glm6:09 Deepseek": {
      "inputCny": 4.8,
      "cachedCny": 1.2,
      "outputCny": 16.8
    },
    "rtoc:glm6:10 GLM": {
      "inputCny": 3.2,
      "cachedCny": 0.8,
      "outputCny": 11.2
    },
    "rtoc:glm6:11 Grok": {
      "inputCny": 1.6,
      "cachedCny": 0.4,
      "outputCny": 5.6
    },
    "rtoc:glm6:12 kimi": {
      "inputCny": 4.8,
      "cachedCny": 1.2,
      "outputCny": 16.8
    },
    "rtoc:glm6:13 千问Qwen": {
      "inputCny": 4.8,
      "cachedCny": 1.2,
      "outputCny": 16.8
    },
    "rtoc:glm6:14 生图": {
      "inputCny": 8,
      "cachedCny": 2,
      "outputCny": 28
    },
    "rtoc:glm6:17 福利claude": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.8
    },
    "rtoc:grok47:00 GPT(随时拉闸)": {
      "inputCny": 0.16,
      "cachedCny": 0.04,
      "outputCny": 0.48
    },
    "rtoc:grok47:01 GPT": {
      "inputCny": 0.2,
      "cachedCny": 0.05,
      "outputCny": 0.6
    },
    "rtoc:grok47:02 GPT": {
      "inputCny": 0.24,
      "cachedCny": 0.06,
      "outputCny": 0.72
    },
    "rtoc:grok47:03 GPT": {
      "inputCny": 0.3,
      "cachedCny": 0.075,
      "outputCny": 0.9
    },
    "rtoc:grok47:04 GPT": {
      "inputCny": 0.4,
      "cachedCny": 0.1,
      "outputCny": 1.2
    },
    "rtoc:grok47:04-A GPT官key": {
      "inputCny": 1,
      "cachedCny": 0.25,
      "outputCny": 3
    },
    "rtoc:grok47:05 GPT Pro": {
      "inputCny": 0.36,
      "cachedCny": 0.09,
      "outputCny": 1.08
    },
    "rtoc:grok47:06 claude": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "rtoc:grok47:07 Kiro": {
      "inputCny": 0.44,
      "cachedCny": 0.11,
      "outputCny": 1.32
    },
    "rtoc:grok47:07-A Kiro Free": {
      "inputCny": 0.16,
      "cachedCny": 0.04,
      "outputCny": 0.48
    },
    "rtoc:grok47:08 Gemini": {
      "inputCny": 1.2,
      "cachedCny": 0.3,
      "outputCny": 3.6
    },
    "rtoc:grok47:09 Deepseek": {
      "inputCny": 1.2,
      "cachedCny": 0.3,
      "outputCny": 3.6
    },
    "rtoc:grok47:10 GLM": {
      "inputCny": 0.8,
      "cachedCny": 0.2,
      "outputCny": 2.4
    },
    "rtoc:grok47:11 Grok": {
      "inputCny": 0.4,
      "cachedCny": 0.1,
      "outputCny": 1.2
    },
    "rtoc:grok47:12 kimi": {
      "inputCny": 1.2,
      "cachedCny": 0.3,
      "outputCny": 3.6
    },
    "rtoc:grok47:13 千问Qwen": {
      "inputCny": 1.2,
      "cachedCny": 0.3,
      "outputCny": 3.6
    },
    "rtoc:grok47:14 生图": {
      "inputCny": 2,
      "cachedCny": 0.5,
      "outputCny": 6
    },
    "rtoc:grok47:17 福利claude": {
      "inputCny": 0.2,
      "cachedCny": 0.05,
      "outputCny": 0.6
    }
  },
  "liveUpstreamCatalog": [
    {
      "id": "ZZShu · gpt-6.3-astra",
      "name": "ZZShu (GPT 官KEY)",
      "source": "GPT 官KEY (0.45x)",
      "isRelay": true,
      "testModel": "gpt-6.3-astra",
      "ctxLabel": "Relay Live",
      "inUsd": 0.514,
      "outUsd": 2.571
    },
    {
      "id": "ZZShu · claude-opus-5-5",
      "name": "ZZShu (Claude 0注入开透传-可蒸馏)",
      "source": "Claude 0注入开透传-可蒸馏 (1.2x)",
      "isRelay": true,
      "testModel": "claude-opus-5-5",
      "ctxLabel": "Relay Live",
      "inUsd": 0.686,
      "outUsd": 3.429
    },
    {
      "id": "ZZShu · claude-sonnet-5-5",
      "name": "ZZShu (Claude 0注入开透传)",
      "source": "Claude 0注入开透传 (1.1x)",
      "isRelay": true,
      "testModel": "claude-sonnet-5-5",
      "ctxLabel": "Relay Live",
      "inUsd": 0.314,
      "outUsd": 1.571
    },
    {
      "id": "Top API · gpt-6.3-astra",
      "name": "Top API (GPT-Pro特惠【不降智】)",
      "source": "GPT-Pro特惠【不降智】 (0.05x)",
      "isRelay": true,
      "testModel": "gpt-6.3-astra",
      "ctxLabel": "Relay Live",
      "inUsd": 0.4,
      "outUsd": 2
    },
    {
      "id": "Top API · claude-opus-5-5",
      "name": "Top API (CC福利)",
      "source": "CC福利 (0.07x)",
      "isRelay": true,
      "testModel": "claude-opus-5-5",
      "ctxLabel": "Relay Live",
      "inUsd": 0.28,
      "outUsd": 1.4
    },
    {
      "id": "Top API · claude-sonnet-5-5",
      "name": "Top API (CC福利)",
      "source": "CC福利 (0.07x)",
      "isRelay": true,
      "testModel": "claude-sonnet-5-5",
      "ctxLabel": "Relay Live",
      "inUsd": 0.14,
      "outUsd": 0.7
    },
    {
      "id": "DragonAPI · gpt-6.3-astra",
      "name": "DragonAPI (gpt-pro-6.3独享)",
      "source": "gpt-pro-6.3独享 (0.08x)",
      "isRelay": true,
      "testModel": "gpt-6.3-astra",
      "ctxLabel": "Relay Live",
      "inUsd": 0.091,
      "outUsd": 0.457
    },
    {
      "id": "DragonAPI · claude-opus-5-5",
      "name": "DragonAPI (claude-cursor)",
      "source": "claude-cursor (0.45x)",
      "isRelay": true,
      "testModel": "claude-opus-5-5",
      "ctxLabel": "Relay Live",
      "inUsd": 0.257,
      "outUsd": 1.286
    },
    {
      "id": "DragonAPI · claude-sonnet-5-5",
      "name": "DragonAPI (claude-cursor)",
      "source": "claude-cursor (0.45x)",
      "isRelay": true,
      "testModel": "claude-sonnet-5-5",
      "ctxLabel": "Relay Live",
      "inUsd": 0.129,
      "outUsd": 0.643
    },
    {
      "id": "WC AI · gpt-6.3-astra",
      "name": "WC AI (【GPT 不降智】)",
      "source": "【GPT 不降智】 (0.09x)",
      "isRelay": true,
      "testModel": "gpt-6.3-astra",
      "ctxLabel": "Relay Live",
      "inUsd": 0.103,
      "outUsd": 0.514
    },
    {
      "id": "WC AI · claude-opus-5-5",
      "name": "WC AI (【CC-Kiro】)",
      "source": "【CC-Kiro】 (0.25x)",
      "isRelay": true,
      "testModel": "claude-opus-5-5",
      "ctxLabel": "Relay Live",
      "inUsd": 0.143,
      "outUsd": 0.714
    },
    {
      "id": "WC AI · claude-sonnet-5-5",
      "name": "WC AI (【CC-Max】)",
      "source": "【CC-Max】 (1.2x)",
      "isRelay": true,
      "testModel": "claude-sonnet-5-5",
      "ctxLabel": "Relay Live",
      "inUsd": 0.343,
      "outUsd": 1.714
    },
    {
      "id": "HejuAPI · gpt-6.3-astra",
      "name": "HejuAPI (default)",
      "source": "default (0.15x)",
      "isRelay": true,
      "testModel": "gpt-6.3-astra",
      "ctxLabel": "Relay Live",
      "inUsd": 0.171,
      "outUsd": 0.857
    },
    {
      "id": "HejuAPI · claude-opus-5-5",
      "name": "HejuAPI (Claude Max)",
      "source": "Claude Max (1.3x)",
      "isRelay": true,
      "testModel": "claude-opus-5-5",
      "ctxLabel": "Relay Live",
      "inUsd": 0.743,
      "outUsd": 3.714
    },
    {
      "id": "google/lyria-4",
      "name": "Google: Lyria 4",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "google/lyria-4",
      "ctxLabel": "1049K",
      "inUsd": 0,
      "outUsd": 0
    },
    {
      "id": "qwen/qwen3.8-flash-next",
      "name": "Qwen: Qwen3.8 Flash Next",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "qwen/qwen3.8-flash-next",
      "ctxLabel": "262K",
      "inUsd": 0.15,
      "outUsd": 0.5
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1214",
      "name": "DeepSeek: DeepSeek V4.1 Flash 1214",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "deepseek/deepseek-v4.1-flash-1214",
      "ctxLabel": "1049K",
      "inUsd": 0.15,
      "outUsd": 0.6
    },
    {
      "id": "deepseek/deepseek-v4.1-flash-1214:batch",
      "name": "DeepSeek: DeepSeek V4.1 Flash 1214 (batch)",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "deepseek/deepseek-v4.1-flash-1214:batch",
      "ctxLabel": "1049K",
      "inUsd": 0.05,
      "outUsd": 0.2
    },
    {
      "id": "openai/gpt-6.3-astra",
      "name": "OpenAI: GPT-6.3 Astra",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "openai/gpt-6.3-astra",
      "ctxLabel": "1050K",
      "inUsd": 8,
      "outUsd": 40
    },
    {
      "id": "openai/gpt-6.3-astra:batch",
      "name": "OpenAI: GPT-6.3 Astra (batch)",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "openai/gpt-6.3-astra:batch",
      "ctxLabel": "1050K",
      "inUsd": 4,
      "outUsd": 20
    },
    {
      "id": "google/gemini-nano-banana-3",
      "name": "Google: Nano Banana 3",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "google/gemini-nano-banana-3",
      "ctxLabel": "131K",
      "inUsd": 1.5,
      "outUsd": 7.5
    },
    {
      "id": "qwen/qwen4-35b-a3b",
      "name": "Qwen: Qwen4 35B A3B",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "qwen/qwen4-35b-a3b",
      "ctxLabel": "1049K",
      "inUsd": 0.024,
      "outUsd": 0.144
    },
    {
      "id": "qwen/qwen4-35b-a3b:tee",
      "name": "Qwen: Qwen4 35B A3B (TEE)",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "qwen/qwen4-35b-a3b:tee",
      "ctxLabel": "1049K",
      "inUsd": 0.029,
      "outUsd": 0.175
    },
    {
      "id": "minimax/minimax-m4",
      "name": "MiniMax: MiniMax M4",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "minimax/minimax-m4",
      "ctxLabel": "1000K",
      "inUsd": 0.8,
      "outUsd": 3.1
    },
    {
      "id": "z-ai/glm-5.4",
      "name": "Z.ai: GLM 5.4",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "z-ai/glm-5.4",
      "ctxLabel": "1049K",
      "inUsd": 1.4,
      "outUsd": 4.4
    },
    {
      "id": "mistralai/pixtral-large-2502",
      "name": "Mistral: Pixtral Large 2502",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "mistralai/pixtral-large-2502",
      "ctxLabel": "128K",
      "inUsd": 2,
      "outUsd": 6
    },
    {
      "id": "google/gemini-4-neon",
      "name": "Google: Gemini 4 Neon",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "google/gemini-4-neon",
      "ctxLabel": "1049K",
      "inUsd": 3,
      "outUsd": 15
    },
    {
      "id": "google/gemini-4-neon:batch",
      "name": "Google: Gemini 4 Neon (batch)",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "google/gemini-4-neon:batch",
      "ctxLabel": "1049K",
      "inUsd": 1.5,
      "outUsd": 7.5
    },
    {
      "id": "openai/gpt-6.2-astra-pro",
      "name": "OpenAI: GPT-6.2 Astra Pro",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "openai/gpt-6.2-astra-pro",
      "ctxLabel": "1050K",
      "inUsd": 8,
      "outUsd": 40
    },
    {
      "id": "openai/gpt-6.2-astra-pro:batch",
      "name": "OpenAI: GPT-6.2 Astra Pro (batch)",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "openai/gpt-6.2-astra-pro:batch",
      "ctxLabel": "1050K",
      "inUsd": 4,
      "outUsd": 20
    },
    {
      "id": "openai/gpt-6.2-astra",
      "name": "OpenAI: GPT-6.2 Astra",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "openai/gpt-6.2-astra",
      "ctxLabel": "1050K",
      "inUsd": 8,
      "outUsd": 40
    },
    {
      "id": "openai/gpt-6.2-astra:batch",
      "name": "OpenAI: GPT-6.2 Astra (batch)",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "openai/gpt-6.2-astra:batch",
      "ctxLabel": "1050K",
      "inUsd": 4,
      "outUsd": 20
    },
    {
      "id": "openai/gpt-6.2-sol-pro",
      "name": "OpenAI: GPT-6.2 Sol Pro",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "openai/gpt-6.2-sol-pro",
      "ctxLabel": "1050K",
      "inUsd": 2,
      "outUsd": 10
    },
    {
      "id": "openai/gpt-6.2-sol-pro:batch",
      "name": "OpenAI: GPT-6.2 Sol Pro (batch)",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "openai/gpt-6.2-sol-pro:batch",
      "ctxLabel": "1050K",
      "inUsd": 1,
      "outUsd": 5
    },
    {
      "id": "openai/gpt-6.2-sol",
      "name": "OpenAI: GPT-6.2 Sol",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "openai/gpt-6.2-sol",
      "ctxLabel": "1050K",
      "inUsd": 2,
      "outUsd": 10
    },
    {
      "id": "openai/gpt-6.2-sol:batch",
      "name": "OpenAI: GPT-6.2 Sol (batch)",
      "source": "OpenRouter Official",
      "isRelay": false,
      "testModel": "openai/gpt-6.2-sol:batch",
      "ctxLabel": "1050K",
      "inUsd": 1,
      "outUsd": 5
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

export const CHANNEL_KINDS = [
  { id: "all", labelEn: "All Channels", labelZh: "全部渠道" },
  { id: "relay", labelEn: "Relay Stations", labelZh: "第三方中转站" },
  { id: "official", labelEn: "Official & Cloud", labelZh: "官方 / 合规云" },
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
    relayModelNames: ["gpt-6.3-astra"],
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
    relayModelNames: ["gpt-6.2-sol"],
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
    relayModelNames: ["claude-opus-5-5", "claude-opus-5"],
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
    relayModelNames: ["claude-sonnet-5-5", "claude-sonnet-5"],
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
    relayModelNames: ["gemini-4-carbon"],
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
    relayModelNames: ["deepseek-v4-pro", "deepseek-chat"],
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
    relayModelNames: ["qwen4-max", "qwen-max"],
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
    relayModelNames: ["glm-6", "glm-5.3", "glm-5.1"],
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
    relayModelNames: ["grok-4.7", "grok-4"],
  },
];

/**
 * EN_PROVIDER_SETS: Combines Real Discounted API Relays (live-synced via /api/pricing)
 * + Unified Routers + Official Cloud Direct + Self-Hosted Cloud GPU Baselines.
 * Users can filter `All Channels` | `Relay Stations` | `Official & Cloud`.
 */
export const EN_PROVIDER_SETS = {
  gpt63astra: [
    { name: "DragonAPI Relay", url: "https://newapi.dragon3api.com", group: "gpt-promax", tier: "promo", kind: "relay", inputUsd: 0.04, cachedUsd: 0.002, outputUsd: 0.2, badge: "Live Synced Relay", badgeTone: "amber", verifyWarn: true, relaySyncKey: "dragon:gpt63astra:gpt-promax" },
    { name: "Top API Relay", url: "https://topapi.io", group: "GPT-Pro特惠", tier: "balanced", kind: "relay", inputUsd: 0.4, cachedUsd: 0.02, outputUsd: 2.0, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "topapi:gpt63astra:GPT-Pro特惠【不降智】" },
    { name: "Wukong AI Relay", url: "https://x.aiwkapi.com", group: "6.3Astra-pro", tier: "balanced", kind: "relay", inputUsd: 0.114, cachedUsd: 0.006, outputUsd: 0.571, badge: "Live Synced Relay", badgeTone: "amber", verifyWarn: true, relaySyncKey: "wukong:gpt63astra:6.3Astra-狂欢分组" },
    { name: "HejuAPI Relay", url: "https://www.hejuapi.com", group: "gpt-promax-fast", tier: "enterprise", kind: "relay", inputUsd: 0.457, cachedUsd: 0.229, outputUsd: 2.29, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "heju:gpt63astra:GPT Pro Max_fast" },
    { name: "ZZShu Cloud Relay", url: "https://zzshu.cc", group: "Azure-GPT", tier: "enterprise", kind: "relay", inputUsd: 2.29, cachedUsd: 0.114, outputUsd: 11.43, badge: "Azure Relay Pool", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:gpt63astra:Azure-GPT" },
    { name: "PackyAPI Relay", url: "https://www.packyapi.com", group: "azure-officially", tier: "enterprise", kind: "relay", inputUsd: 5.71, cachedUsd: 0.57, outputUsd: 28.57, badge: "Enterprise Relay", badgeTone: "neutral" },
    { name: "OpenAI Batch API (24h)", url: "https://platform.openai.com/docs/guides/batch", group: "async-batch-50%", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 4.0, outputUsd: 20.0, badge: "50% Batch Off", badgeTone: "emerald", officialBrand: true },
    { name: "OpenAI Direct API", url: "https://platform.openai.com/docs/pricing", group: "official-api", tier: "official", kind: "official", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, badge: "95% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "Azure OpenAI Service", url: "https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/", group: "azure-enterprise", tier: "official", kind: "official", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, badge: "SOC2 · ZDR", badgeTone: "neutral", officialBrand: true },
    { name: "Cloudflare AI Gateway", url: "https://developers.cloudflare.com/ai-gateway/", group: "byok-0%-fee", tier: "official", kind: "official", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, badge: "0% Markup", badgeTone: "emerald", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "official", kind: "official", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter", url: "https://openrouter.ai/models", group: "unified-router", tier: "official", kind: "relay", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "neutral", officialBrand: true },
  ],
  gpt62sol: [
    { name: "DragonAPI Relay", url: "https://newapi.dragon3api.com", group: "gpt-promax", tier: "promo", kind: "relay", inputUsd: 0.01, cachedUsd: 0.001, outputUsd: 0.05, badge: "Live Synced Relay", badgeTone: "amber", verifyWarn: true, relaySyncKey: "dragon:gpt62sol:gpt-promax" },
    { name: "Top API Relay", url: "https://topapi.io", group: "codex-value", tier: "promo", kind: "relay", inputUsd: 0.04, cachedUsd: 0.002, outputUsd: 0.2, badge: "Live Synced Relay", badgeTone: "amber", verifyWarn: true, relaySyncKey: "topapi:gpt62sol:codex特惠【不降智】" },
    { name: "WC AI Relay", url: "https://wcapis.com", group: "gpt-nofallback", tier: "balanced", kind: "relay", inputUsd: 0.026, cachedUsd: 0.002, outputUsd: 0.129, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wcai:gpt62sol:【GPT 不降智】" },
    { name: "Wukong AI Relay", url: "https://x.aiwkapi.com", group: "gpt-enterprise", tier: "enterprise", kind: "relay", inputUsd: 0.086, cachedUsd: 0.005, outputUsd: 0.429, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:gpt62sol:gpt-企业分组" },
    { name: "HejuAPI Relay", url: "https://www.hejuapi.com", group: "gpt-promax-fast", tier: "enterprise", kind: "relay", inputUsd: 0.114, cachedUsd: 0.06, outputUsd: 0.571, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "heju:gpt62sol:GPT Pro Max_fast" },
    { name: "PackyAPI Relay", url: "https://www.packyapi.com", group: "azure-officially", tier: "enterprise", kind: "relay", inputUsd: 1.43, cachedUsd: 0.143, outputUsd: 7.14, badge: "Azure Relay", badgeTone: "neutral" },
    { name: "OpenAI Direct API", url: "https://platform.openai.com/docs/pricing", group: "official-api", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "90% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "Azure OpenAI Service", url: "https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/", group: "azure-enterprise", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "Enterprise SLA", badgeTone: "neutral", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter", url: "https://openrouter.ai/models", group: "unified-router", tier: "official", kind: "relay", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "neutral", officialBrand: true },
  ],
  opus55: [
    { name: "DragonAPI Relay", url: "https://newapi.dragon3api.com", group: "claude-kiro", tier: "promo", kind: "relay", inputUsd: 0.057, cachedUsd: 0.003, outputUsd: 0.286, badge: "Live Synced Relay", badgeTone: "amber", verifyWarn: true, relaySyncKey: "dragon:opus55:claude-kiro" },
    { name: "WC AI Relay", url: "https://wcapis.com", group: "cc-kiro", tier: "balanced", kind: "relay", inputUsd: 0.143, cachedUsd: 0.014, outputUsd: 0.714, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wcai:opus55:【CC-Kiro】" },
    { name: "Wukong AI Relay", url: "https://x.aiwkapi.com", group: "claude-full", tier: "enterprise", kind: "relay", inputUsd: 0.429, cachedUsd: 0.022, outputUsd: 2.14, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:opus55:claude-满血" },
    { name: "Top API Relay", url: "https://topapi.io", group: "cc-enterprise", tier: "enterprise", kind: "relay", inputUsd: 1.2, cachedUsd: 0.06, outputUsd: 6.0, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "topapi:opus55:CC企业级" },
    { name: "ZZShu Bedrock Relay", url: "https://zzshu.cc", group: "Claude-AWS Bedrock", tier: "enterprise", kind: "relay", inputUsd: 1.66, cachedUsd: 0.083, outputUsd: 8.29, badge: "AWS Bedrock Pool", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:opus55:Claude-AWS Bedrock" },
    { name: "Anthropic Direct API", url: "https://console.anthropic.com", group: "official-api", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "90% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "AWS Bedrock (Claude)", url: "https://aws.amazon.com/bedrock/pricing/", group: "bedrock-direct", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "0% Fee · HIPAA", badgeTone: "emerald", officialBrand: true },
    { name: "Google Vertex AI", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", group: "vertex-claude", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "$300 GCP Credit", badgeTone: "slate", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter", url: "https://openrouter.ai/models", group: "unified-router", tier: "official", kind: "relay", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "neutral", officialBrand: true },
  ],
  sonnet55: [
    { name: "Top API Relay", url: "https://topapi.io", group: "cc-kiro", tier: "promo", kind: "relay", inputUsd: 0.02, cachedUsd: 0.002, outputUsd: 0.1, badge: "Live Synced Relay", badgeTone: "amber", verifyWarn: true, relaySyncKey: "topapi:sonnet55:CC kiro" },
    { name: "WC AI Relay", url: "https://wcapis.com", group: "cc-kiro", tier: "balanced", kind: "relay", inputUsd: 0.071, cachedUsd: 0.007, outputUsd: 0.357, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wcai:sonnet55:【CC-Kiro】" },
    { name: "Wukong AI Relay", url: "https://x.aiwkapi.com", group: "claude-clean", tier: "enterprise", kind: "relay", inputUsd: 0.286, cachedUsd: 0.014, outputUsd: 1.43, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:sonnet55:claude-满血0注入" },
    { name: "Top API Enterprise", url: "https://topapi.io", group: "cc-full", tier: "enterprise", kind: "relay", inputUsd: 0.4, cachedUsd: 0.04, outputUsd: 2.0, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "topapi:sonnet55:CC满血" },
    { name: "ZZShu Bedrock Relay", url: "https://zzshu.cc", group: "Claude-AWS Bedrock", tier: "enterprise", kind: "relay", inputUsd: 0.829, cachedUsd: 0.041, outputUsd: 4.14, badge: "AWS Bedrock Pool", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:sonnet55:Claude-AWS Bedrock" },
    { name: "Anthropic Direct API", url: "https://console.anthropic.com", group: "official-api", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "90% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "AWS Bedrock (Claude)", url: "https://aws.amazon.com/bedrock/pricing/", group: "bedrock-direct", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "0% Fee · SOC2", badgeTone: "emerald", officialBrand: true },
    { name: "Google Vertex AI", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", group: "vertex-claude", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "$300 GCP Credit", badgeTone: "slate", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter", url: "https://openrouter.ai/models", group: "unified-router", tier: "official", kind: "relay", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "neutral", officialBrand: true },
  ],
  gemini4carbon: [
    { name: "DragonAPI Relay", url: "https://newapi.dragon3api.com", group: "gemini", tier: "promo", kind: "relay", inputUsd: 0.2, cachedUsd: 0.01, outputUsd: 1.0, badge: "Live Synced Relay", badgeTone: "amber", verifyWarn: true, relaySyncKey: "dragon:gemini4carbon:gemini" },
    { name: "WC AI Relay", url: "https://wcapis.com", group: "gemini-standard", tier: "balanced", kind: "relay", inputUsd: 0.257, cachedUsd: 0.013, outputUsd: 1.29, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wcai:gemini4carbon:【Gemini】" },
    { name: "Wukong AI Relay", url: "https://x.aiwkapi.com", group: "gemini-pro", tier: "enterprise", kind: "relay", inputUsd: 0.286, cachedUsd: 0.014, outputUsd: 1.43, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:gemini4carbon:Gemini" },
    { name: "Top API Relay", url: "https://topapi.io", group: "gemini-full", tier: "enterprise", kind: "relay", inputUsd: 0.6, cachedUsd: 0.03, outputUsd: 3.0, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "topapi:gemini4carbon:Gemini满血" },
    { name: "ZZShu Vertex Relay", url: "https://zzshu.cc", group: "Gemini-Vertex", tier: "enterprise", kind: "relay", inputUsd: 1.37, cachedUsd: 0.069, outputUsd: 6.86, badge: "Vertex Relay Pool", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:gemini4carbon:Gemini-Vertex" },
    { name: "Google AI Studio", url: "https://aistudio.google.com", group: "official-openai-compat", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "Free Dev Tier + 90% Cache", badgeTone: "emerald", officialBrand: true },
    { name: "Google Vertex AI", url: "https://cloud.google.com/vertex-ai/generative-ai/pricing", group: "vertex-enterprise", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "Zero Training · SLA", badgeTone: "neutral", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "official", kind: "official", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter", url: "https://openrouter.ai/models", group: "unified-router", tier: "official", kind: "relay", inputUsd: 4.0, cachedUsd: 0.4, outputUsd: 20.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "neutral", officialBrand: true },
  ],
  deepseekv4pro: [
    { name: "Vast.ai Spot H100 (vLLM)", url: "https://cloud.vast.ai/", group: "dedicated-gpu-vllm", tier: "promo", kind: "official", inputUsd: 0.16, cachedUsd: 0.05, outputUsd: 0.48, badge: "Lowest High-Vol GPU", badgeTone: "emerald", affKey: "vast", ctaEn: "Rent H100 ↗", officialBrand: true },
    { name: "DragonAPI Relay", url: "https://newapi.dragon3api.com", group: "cn-pool", tier: "promo", kind: "relay", inputUsd: 0.193, cachedUsd: 0.02, outputUsd: 0.579, badge: "Live Synced Relay", badgeTone: "amber", verifyWarn: true, relaySyncKey: "dragon:deepseekv4pro:国模" },
    { name: "RunPod Cloud GPU (vLLM)", url: "https://www.runpod.io/gpu-instance/pricing", group: "private-pod-vllm", tier: "enterprise", kind: "official", inputUsd: 0.22, cachedUsd: 0.08, outputUsd: 0.68, badge: "Private VPC · ZDR", badgeTone: "emerald", affKey: "runpod", ctaEn: "Deploy vLLM ↗", officialBrand: true },
    { name: "Wukong AI Relay", url: "https://x.aiwkapi.com", group: "official-deepseek-pool", tier: "balanced", kind: "relay", inputUsd: 0.244, cachedUsd: 0.02, outputUsd: 0.733, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:deepseekv4pro:官转-deepseek" },
    { name: "Vultr Cloud GPU (SGLang)", url: "https://www.vultr.com/products/cloud-gpu/", group: "enterprise-gpu-vpc", tier: "enterprise", kind: "official", inputUsd: 0.29, cachedUsd: 0.1, outputUsd: 0.85, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "DeepInfra Serverless", url: "https://deepinfra.com/models", group: "0%-markup-serverless", tier: "official", kind: "official", inputUsd: 0.48, cachedUsd: 0.14, outputUsd: 1.45, badge: "0% Markup · ZDR", badgeTone: "emerald", officialBrand: true },
    { name: "ZZShu Official-Key Relay", url: "https://zzshu.cc", group: "DeepSeek官K", tier: "enterprise", kind: "relay", inputUsd: 0.514, cachedUsd: 0.05, outputUsd: 1.54, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:deepseekv4pro:DeepSeek官K" },
    { name: "DeepSeek Official API", url: "https://platform.deepseek.com", group: "official-api", tier: "official", kind: "official", inputUsd: 0.64, cachedUsd: 0.09, outputUsd: 1.93, badge: "86% Disk Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "Fireworks AI", url: "https://fireworks.ai/pricing", group: "us-fast-inference", tier: "official", kind: "official", inputUsd: 0.7, cachedUsd: 0.35, outputUsd: 2.1, badge: "<190ms TTFT", badgeTone: "slate", officialBrand: true },
    { name: "Together AI", url: "https://www.together.ai/pricing", group: "us-eu-dedicated", tier: "official", kind: "official", inputUsd: 0.7, cachedUsd: 0.35, outputUsd: 2.1, badge: "SOC2 · 0% Markup", badgeTone: "neutral", officialBrand: true },
    { name: "OpenRouter", url: "https://openrouter.ai/models", group: "unified-router", tier: "official", kind: "relay", inputUsd: 0.64, cachedUsd: 0.16, outputUsd: 1.93, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "neutral", officialBrand: true },
  ],
  qwen4max: [
    { name: "Vast.ai Spot GPU (Qwen 4 vLLM)", url: "https://cloud.vast.ai/", group: "dedicated-gpu-vllm", tier: "promo", kind: "official", inputUsd: 0.12, cachedUsd: 0.04, outputUsd: 0.36, badge: "Lowest GPU Cost", badgeTone: "emerald", affKey: "vast", ctaEn: "Rent GPU ↗", officialBrand: true },
    { name: "Wukong AI Relay", url: "https://x.aiwkapi.com", group: "cn-flagship", tier: "promo", kind: "relay", inputUsd: 0.171, cachedUsd: 0.02, outputUsd: 0.514, badge: "Live Synced Relay", badgeTone: "amber", verifyWarn: true, relaySyncKey: "wukong:qwen4max:国模之光" },
    { name: "RunPod Cloud GPU (Qwen 4 vLLM)", url: "https://www.runpod.io/gpu-instance/pricing", group: "private-pod-vllm", tier: "enterprise", kind: "official", inputUsd: 0.18, cachedUsd: 0.06, outputUsd: 0.54, badge: "Private Pod · ZDR", badgeTone: "emerald", affKey: "runpod", ctaEn: "Deploy vLLM ↗", officialBrand: true },
    { name: "Vultr Cloud GPU (Qwen 4 vLLM)", url: "https://www.vultr.com/products/cloud-gpu/", group: "enterprise-gpu-vpc", tier: "enterprise", kind: "official", inputUsd: 0.24, cachedUsd: 0.08, outputUsd: 0.72, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "DeepInfra (Qwen 4 35B/27B)", url: "https://deepinfra.com/models", group: "0%-markup-serverless", tier: "official", kind: "official", inputUsd: 0.35, cachedUsd: 0.12, outputUsd: 1.1, badge: "0% Markup · ZDR", badgeTone: "emerald", officialBrand: true },
    { name: "Fireworks AI (Qwen 4 Fast)", url: "https://fireworks.ai/pricing", group: "us-fast-inference", tier: "official", kind: "official", inputUsd: 0.45, cachedUsd: 0.22, outputUsd: 1.4, badge: "148 tok/s", badgeTone: "slate", officialBrand: true },
    { name: "Together AI (Qwen 4 Series)", url: "https://www.together.ai/pricing", group: "us-eu-serverless", tier: "official", kind: "official", inputUsd: 0.5, cachedUsd: 0.25, outputUsd: 1.5, badge: "SOC2 · 0% Markup", badgeTone: "neutral", officialBrand: true },
    { name: "PackyAPI Bailian Relay", url: "https://www.packyapi.com", group: "bailian-relay", tier: "enterprise", kind: "relay", inputUsd: 0.714, cachedUsd: 0.2, outputUsd: 2.14, badge: "DashScope Relay", badgeTone: "slate", verifyWarn: true },
    { name: "Alibaba Model Studio (Max)", url: "https://www.alibabacloud.com/en/product/modelstudio", group: "dashscope-intl", tier: "official", kind: "official", inputUsd: 1.4, cachedUsd: 0.28, outputUsd: 4.2, badge: "1M Free Trial Tokens", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (Qwen 4 Max)", url: "https://openrouter.ai/models", group: "unified-router", tier: "official", kind: "relay", inputUsd: 1.4, cachedUsd: 0.28, outputUsd: 4.2, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "neutral", officialBrand: true },
  ],
  glm6: [
    { name: "Z.ai Official (GLM-6 Flash)", url: "https://api.z.ai", group: "official-free-flash", tier: "promo", kind: "official", inputUsd: 0.0, cachedUsd: 0.0, outputUsd: 0.0, badge: "Free API Tier", badgeTone: "emerald", officialBrand: true },
    { name: "WC AI Relay", url: "https://wcapis.com", group: "glm-pool", tier: "promo", kind: "relay", inputUsd: 0.09, cachedUsd: 0.02, outputUsd: 0.27, badge: "Live Synced Relay", badgeTone: "amber", verifyWarn: true, relaySyncKey: "wcai:glm6:【GLM组】" },
    { name: "RunPod Cloud GPU (GLM-6 vLLM)", url: "https://www.runpod.io/gpu-instance/pricing", group: "private-pod-vllm", tier: "enterprise", kind: "official", inputUsd: 0.19, cachedUsd: 0.06, outputUsd: 0.58, badge: "Private Pod · ZDR", badgeTone: "emerald", affKey: "runpod", ctaEn: "Deploy vLLM ↗", officialBrand: true },
    { name: "ZZShu Official-Key Relay", url: "https://zzshu.cc", group: "Glm官K", tier: "balanced", kind: "relay", inputUsd: 0.229, cachedUsd: 0.05, outputUsd: 0.686, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:glm6:Glm官K" },
    { name: "Vultr Cloud GPU (GLM-6 vLLM)", url: "https://www.vultr.com/products/cloud-gpu/", group: "enterprise-gpu-vpc", tier: "enterprise", kind: "official", inputUsd: 0.25, cachedUsd: 0.08, outputUsd: 0.75, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "DeepInfra (GLM-6 Open Weights)", url: "https://deepinfra.com/models", group: "0%-markup-serverless", tier: "official", kind: "official", inputUsd: 0.28, cachedUsd: 0.1, outputUsd: 0.88, badge: "0% Markup", badgeTone: "emerald", officialBrand: true },
    { name: "Together AI (GLM-6 Serverless)", url: "https://www.together.ai/pricing", group: "us-eu-serverless", tier: "official", kind: "official", inputUsd: 0.45, cachedUsd: 0.22, outputUsd: 1.35, badge: "0% Markup · SOC2", badgeTone: "neutral", officialBrand: true },
    { name: "Z.ai Global API (GLM-6 Pro)", url: "https://api.z.ai", group: "official-global-api", tier: "official", kind: "official", inputUsd: 1.0, cachedUsd: 0.2, outputUsd: 3.0, badge: "80% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (GLM-6 Pro)", url: "https://openrouter.ai/models", group: "unified-router", tier: "official", kind: "relay", inputUsd: 1.0, cachedUsd: 0.2, outputUsd: 3.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "neutral", officialBrand: true },
  ],
  grok47: [
    { name: "Top API Relay", url: "https://topapi.io", group: "grok-promo", tier: "promo", kind: "relay", inputUsd: 0.04, cachedUsd: 0.01, outputUsd: 0.12, badge: "Live Synced Relay", badgeTone: "amber", verifyWarn: true, relaySyncKey: "topapi:grok47:Grok福利" },
    { name: "WC AI Relay", url: "https://wcapis.com", group: "grok-heavy", tier: "balanced", kind: "relay", inputUsd: 0.04, cachedUsd: 0.01, outputUsd: 0.12, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wcai:grok47:【Grok - Heavy】" },
    { name: "Wukong AI Relay", url: "https://x.aiwkapi.com", group: "grok-pool", tier: "balanced", kind: "relay", inputUsd: 0.057, cachedUsd: 0.014, outputUsd: 0.171, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:grok47:Grok" },
    { name: "ZZShu Relay", url: "https://zzshu.cc", group: "Grok Heavy", tier: "enterprise", kind: "relay", inputUsd: 0.071, cachedUsd: 0.018, outputUsd: 0.214, badge: "Live Synced Relay", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:grok47:Grok Heavy" },
    { name: "PackyAPI Relay", url: "https://www.packyapi.com", group: "grok-officially", tier: "enterprise", kind: "relay", inputUsd: 0.714, cachedUsd: 0.2, outputUsd: 2.14, badge: "Enterprise Relay", badgeTone: "neutral" },
    { name: "xAI Direct API", url: "https://console.x.ai", group: "official-api", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, badge: "75% Cache Off", badgeTone: "emerald", officialBrand: true },
    { name: "Azure AI Foundry (Grok)", url: "https://ai.azure.com", group: "azure-enterprise", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, badge: "Enterprise SLA", badgeTone: "neutral", officialBrand: true },
    { name: "Self-Hosted LiteLLM (Vultr)", url: "https://www.vultr.com/products/cloud-gpu/", group: "private-vpc-router", tier: "official", kind: "official", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, badge: "$300 Free Credit", badgeTone: "emerald", affKey: "vultr_gpu", ctaEn: "Claim $300 ↗", officialBrand: true },
    { name: "OpenRouter (xAI Grok)", url: "https://openrouter.ai/models", group: "unified-router", tier: "official", kind: "relay", inputUsd: 2.0, cachedUsd: 0.5, outputUsd: 6.0, feePct: 5.5, badge: "+5.5% Top-Up Fee", badgeTone: "neutral", officialBrand: true },
  ],
};

/**
 * ZH_PROVIDER_SETS: Full Relay Station Comparison (7 Live-Crawled New-API Relays + Classic Relays)
 * alongside Official Licensed Domestic 9-折 / Alipay Direct Channels.
 * Users can toggle `全部渠道` | `第三方中转站` | `官方 / 合规云`.
 */
export const ZH_PROVIDER_SETS = {
  gpt63astra: [
    { name: "DragonAPI", url: "https://newapi.dragon3api.com", group: "gpt-promax", tier: "promo", kind: "relay", inputCny: 0.28, cachedCny: 0.014, outputCny: 1.4, badge: "实时抓取 · 特惠池", badgeTone: "amber", verifyWarn: true, relaySyncKey: "dragon:gpt63astra:gpt-promax" },
    { name: "CodeKey", url: "https://codekey.ai", group: "codex-promo", tier: "promo", kind: "relay", inputCny: 0.32, cachedCny: 0.32, outputCny: 1.6, badge: "特惠号池 · 测降级", badgeTone: "amber", verifyWarn: true },
    { name: "RelayCore", url: "https://relaycore.cn", group: "codex-plus", tier: "balanced", kind: "relay", inputCny: 0.64, cachedCny: 0.64, outputCny: 3.2, badge: "均衡号池", badgeTone: "neutral", verifyWarn: true },
    { name: "Wukong AI (悟空)", url: "https://x.aiwkapi.com", group: "6.3Astra-狂欢分组", tier: "balanced", kind: "relay", inputCny: 0.8, cachedCny: 0.04, outputCny: 4.0, badge: "实时抓取 · 支持缓存", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:gpt63astra:6.3Astra-狂欢分组" },
    { name: "WC AI", url: "https://wcapis.com", group: "【GPT 不降智】", tier: "balanced", kind: "relay", inputCny: 0.72, cachedCny: 0.036, outputCny: 3.6, badge: "实时抓取 · 均衡池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wcai:gpt63astra:【GPT 不降智】" },
    { name: "ZZShu (智树)", url: "https://zzshu.cc", group: "GPT Pro稳定", tier: "enterprise", kind: "relay", inputCny: 2.4, cachedCny: 0.12, outputCny: 12.0, badge: "实时抓取 · 高稳组", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:gpt63astra:GPT Pro稳定" },
    { name: "Top API", url: "https://topapi.io", group: "GPT-Pro特惠【不降智】", tier: "balanced", kind: "relay", inputCny: 2.8, cachedCny: 0.14, outputCny: 14.0, badge: "实时抓取 · 编码常用", badgeTone: "slate", verifyWarn: true, relaySyncKey: "topapi:gpt63astra:GPT-Pro特惠【不降智】" },
    { name: "HubCore", url: "https://hubcore.cn", group: "codex-pro-stable", tier: "enterprise", kind: "relay", inputCny: 2.88, cachedCny: 1.44, outputCny: 14.4, badge: "高稳主力池", badgeTone: "neutral", verifyWarn: true },
    { name: "HejuAPI (合聚)", url: "https://www.hejuapi.com", group: "GPT Pro Max_fast", tier: "enterprise", kind: "relay", inputCny: 3.2, cachedCny: 1.6, outputCny: 16.0, badge: "实时抓取 · 高稳池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "heju:gpt63astra:GPT Pro Max_fast" },
    { name: "Sidrune AI", url: "https://cn.sidrune.ai", group: "gpt-pro-stable", tier: "enterprise", kind: "relay", inputCny: 5.6, cachedCny: 0.56, outputCny: 28.0, badge: "高稳主力池", badgeTone: "neutral", verifyWarn: true },
    { name: "ZZShu (Azure 官转)", url: "https://zzshu.cc", group: "Azure-GPT", tier: "official", kind: "relay", inputCny: 16.0, cachedCny: 0.8, outputCny: 80.0, badge: "实时抓取 · Azure 直连", badgeTone: "slate", relaySyncKey: "zzshu:gpt63astra:Azure-GPT" },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "azure-officially", tier: "official", kind: "relay", inputCny: 40.0, cachedCny: 4.0, outputCny: 200.0, badge: "老牌企业官转", badgeTone: "neutral" },
    { name: "自建 New-API 独享网关 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "self-hosted-vpc", tier: "official", kind: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, badge: "新号送 $300 赠金 · 零抽成", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "OpenAI 官方直连", url: "https://platform.openai.com", group: "official-api", tier: "official", kind: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, badge: "原生 95% 缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", kind: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, feePct: 5.5, badge: "支付宝免外币卡", badgeTone: "emerald", officialBrand: true },
  ],
  gpt62sol: [
    { name: "DragonAPI", url: "https://newapi.dragon3api.com", group: "gpt-promax", tier: "promo", kind: "relay", inputCny: 0.07, cachedCny: 0.004, outputCny: 0.35, badge: "实时抓取 · 特惠池", badgeTone: "amber", verifyWarn: true, relaySyncKey: "dragon:gpt62sol:gpt-promax" },
    { name: "CodeKey", url: "https://codekey.ai", group: "codex-promo", tier: "promo", kind: "relay", inputCny: 0.08, cachedCny: 0.08, outputCny: 0.4, badge: "特惠号池", badgeTone: "amber", verifyWarn: true },
    { name: "WC AI", url: "https://wcapis.com", group: "【GPT 不降智】", tier: "balanced", kind: "relay", inputCny: 0.18, cachedCny: 0.01, outputCny: 0.9, badge: "实时抓取 · 均衡组", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wcai:gpt62sol:【GPT 不降智】" },
    { name: "Top API", url: "https://topapi.io", group: "codex特惠【不降智】", tier: "balanced", kind: "relay", inputCny: 0.28, cachedCny: 0.014, outputCny: 1.4, badge: "实时抓取 · 编码池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "topapi:gpt62sol:codex特惠【不降智】" },
    { name: "Wukong AI (悟空)", url: "https://x.aiwkapi.com", group: "gpt-企业分组", tier: "enterprise", kind: "relay", inputCny: 0.6, cachedCny: 0.03, outputCny: 3.0, badge: "实时抓取 · 企业池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:gpt62sol:gpt-企业分组" },
    { name: "ZZShu (智树)", url: "https://zzshu.cc", group: "GPT Pro稳定", tier: "enterprise", kind: "relay", inputCny: 0.6, cachedCny: 0.03, outputCny: 3.0, badge: "实时抓取 · 高稳组", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:gpt62sol:GPT Pro稳定" },
    { name: "HejuAPI (合聚)", url: "https://www.hejuapi.com", group: "GPT Pro Max_fast", tier: "enterprise", kind: "relay", inputCny: 0.8, cachedCny: 0.4, outputCny: 4.0, badge: "实时抓取 · 高速池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "heju:gpt62sol:GPT Pro Max_fast" },
    { name: "Sidrune AI", url: "https://cn.sidrune.ai", group: "gpt-azure-direct", tier: "official", kind: "relay", inputCny: 5.0, cachedCny: 0.5, outputCny: 25.0, badge: "Azure 官转组", badgeTone: "neutral" },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "azure-officially", tier: "official", kind: "relay", inputCny: 10.0, cachedCny: 1.0, outputCny: 50.0, badge: "老牌官转", badgeTone: "neutral" },
    { name: "自建 New-API 独享网关 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "self-hosted-vpc", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, badge: "新号送 $300 赠金", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "OpenAI 官方直连", url: "https://platform.openai.com", group: "official-api", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, badge: "原生 90% 缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, feePct: 5.5, badge: "支付宝免外币卡", badgeTone: "emerald", officialBrand: true },
  ],
  opus55: [
    { name: "RelayCore", url: "https://relaycore.cn", group: "claude-kiro", tier: "promo", kind: "relay", inputCny: 0.24, cachedCny: 0.24, outputCny: 1.2, badge: "特惠池 · 防偷换必测", badgeTone: "amber", verifyWarn: true },
    { name: "DragonAPI", url: "https://newapi.dragon3api.com", group: "claude-kiro", tier: "promo", kind: "relay", inputCny: 0.4, cachedCny: 0.02, outputCny: 2.0, badge: "实时抓取 · Kiro 池", badgeTone: "amber", verifyWarn: true, relaySyncKey: "dragon:opus55:claude-kiro" },
    { name: "WC AI", url: "https://wcapis.com", group: "【CC-Kiro】", tier: "balanced", kind: "relay", inputCny: 1.0, cachedCny: 0.05, outputCny: 5.0, badge: "实时抓取 · 均衡组", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wcai:opus55:【CC-Kiro】" },
    { name: "Wukong AI (悟空)", url: "https://x.aiwkapi.com", group: "claude-满血", tier: "enterprise", kind: "relay", inputCny: 3.0, cachedCny: 0.15, outputCny: 15.0, badge: "实时抓取 · 满血池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:opus55:claude-满血" },
    { name: "HejuAPI (合聚)", url: "https://www.hejuapi.com", group: "Claude Max", tier: "enterprise", kind: "relay", inputCny: 5.2, cachedCny: 0.26, outputCny: 26.0, badge: "实时抓取 · Max 专线", badgeTone: "slate", verifyWarn: true, relaySyncKey: "heju:opus55:Claude Max" },
    { name: "TokenFree", url: "https://tokenfree.dev", group: "cc-max-clean", tier: "enterprise", kind: "relay", inputCny: 5.6, cachedCny: 0.56, outputCny: 28.0, badge: "Claude Code 常用", badgeTone: "neutral", verifyWarn: true },
    { name: "Top API", url: "https://topapi.io", group: "CC企业级", tier: "enterprise", kind: "relay", inputCny: 8.4, cachedCny: 0.42, outputCny: 42.0, badge: "实时抓取 · 企业池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "topapi:opus55:CC企业级" },
    { name: "ZZShu (AWS Bedrock)", url: "https://zzshu.cc", group: "Claude-AWS Bedrock", tier: "official", kind: "relay", inputCny: 11.6, cachedCny: 0.58, outputCny: 58.0, badge: "实时抓取 · Bedrock 池", badgeTone: "slate", relaySyncKey: "zzshu:opus55:Claude-AWS Bedrock" },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "claude-officially", tier: "official", kind: "relay", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, badge: "原价官转", badgeTone: "neutral" },
    { name: "自建 Claude 独享反代 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "clean-static-ip", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, badge: "原生纯净 IP · 送 $300", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "Anthropic 官方直连", url: "https://console.anthropic.com", group: "official-api", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, badge: "原生 90% 缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, feePct: 5.5, badge: "国内免封号 · 支付宝", badgeTone: "emerald", officialBrand: true },
  ],
  sonnet55: [
    { name: "TokenFree", url: "https://tokenfree.dev", group: "cc-kiro-stable", tier: "promo", kind: "relay", inputCny: 0.12, cachedCny: 0.12, outputCny: 0.6, badge: "特惠 Kiro 池", badgeTone: "amber", verifyWarn: true },
    { name: "Top API (Kiro 组)", url: "https://topapi.io", group: "CC kiro", tier: "promo", kind: "relay", inputCny: 0.14, cachedCny: 0.014, outputCny: 0.7, badge: "实时抓取 · 特惠池", badgeTone: "amber", verifyWarn: true, relaySyncKey: "topapi:sonnet55:CC kiro" },
    { name: "ZZShu (快捷组)", url: "https://zzshu.cc", group: "Claude KIRO", tier: "balanced", kind: "relay", inputCny: 0.4, cachedCny: 0.04, outputCny: 2.0, badge: "实时抓取 · 均衡池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:sonnet55:Claude KIRO" },
    { name: "WC AI", url: "https://wcapis.com", group: "【CC-Kiro】", tier: "balanced", kind: "relay", inputCny: 0.5, cachedCny: 0.05, outputCny: 2.5, badge: "实时抓取 · 均衡池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wcai:sonnet55:【CC-Kiro】" },
    { name: "Wukong AI (悟空)", url: "https://x.aiwkapi.com", group: "claude-满血0注入", tier: "enterprise", kind: "relay", inputCny: 2.0, cachedCny: 0.1, outputCny: 10.0, badge: "实时抓取 · 0注入透传", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:sonnet55:claude-满血0注入" },
    { name: "HejuAPI (合聚)", url: "https://www.hejuapi.com", group: "Claude Max", tier: "enterprise", kind: "relay", inputCny: 2.6, cachedCny: 0.13, outputCny: 13.0, badge: "实时抓取 · Max 专线", badgeTone: "slate", verifyWarn: true, relaySyncKey: "heju:sonnet55:Claude Max" },
    { name: "Top API (满血组)", url: "https://topapi.io", group: "CC满血", tier: "enterprise", kind: "relay", inputCny: 2.8, cachedCny: 0.28, outputCny: 14.0, badge: "实时抓取 · 高稳组", badgeTone: "slate", verifyWarn: true, relaySyncKey: "topapi:sonnet55:CC满血" },
    { name: "ZZShu (Bedrock 云直连)", url: "https://zzshu.cc", group: "Claude-AWS Bedrock", tier: "official", kind: "relay", inputCny: 5.8, cachedCny: 0.29, outputCny: 29.0, badge: "实时抓取 · Bedrock 池", badgeTone: "slate", relaySyncKey: "zzshu:sonnet55:Claude-AWS Bedrock" },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "claude-officially", tier: "official", kind: "relay", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, badge: "原价官转", badgeTone: "neutral" },
    { name: "自建 Claude 独享反代 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "clean-static-ip", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, badge: "原生纯净 IP · 送 $300", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "Anthropic 官方直连", url: "https://console.anthropic.com", group: "official-api", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, badge: "原生 90% 缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, feePct: 5.5, badge: "国内免封号 · 支付宝", badgeTone: "emerald", officialBrand: true },
  ],
  gemini4carbon: [
    { name: "CodeKey", url: "https://codekey.ai", group: "gemini-promo", tier: "promo", kind: "relay", inputCny: 1.2, cachedCny: 1.2, outputCny: 6.0, badge: "特惠池 · 防换 Flash", badgeTone: "amber", verifyWarn: true },
    { name: "DragonAPI", url: "https://newapi.dragon3api.com", group: "gemini", tier: "promo", kind: "relay", inputCny: 1.4, cachedCny: 0.07, outputCny: 7.0, badge: "实时抓取 · 特惠池", badgeTone: "amber", verifyWarn: true, relaySyncKey: "dragon:gemini4carbon:gemini" },
    { name: "WC AI", url: "https://wcapis.com", group: "【Gemini】", tier: "balanced", kind: "relay", inputCny: 1.8, cachedCny: 0.09, outputCny: 9.0, badge: "实时抓取 · 均衡组", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wcai:gemini4carbon:【Gemini】" },
    { name: "Wukong AI (悟空)", url: "https://x.aiwkapi.com", group: "Gemini", tier: "enterprise", kind: "relay", inputCny: 2.0, cachedCny: 0.1, outputCny: 10.0, badge: "实时抓取 · 高稳池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:gemini4carbon:Gemini" },
    { name: "ZZShu (Ultra 组)", url: "https://zzshu.cc", group: "Gemini-Ultra", tier: "enterprise", kind: "relay", inputCny: 2.2, cachedCny: 0.11, outputCny: 11.0, badge: "实时抓取 · Ultra 池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:gemini4carbon:Gemini-Ultra" },
    { name: "Top API", url: "https://topapi.io", group: "Gemini满血", tier: "enterprise", kind: "relay", inputCny: 4.2, cachedCny: 0.21, outputCny: 21.0, badge: "实时抓取 · 满血组", badgeTone: "slate", verifyWarn: true, relaySyncKey: "topapi:gemini4carbon:Gemini满血" },
    { name: "ZZShu (Vertex 云直连)", url: "https://zzshu.cc", group: "Gemini-Vertex", tier: "official", kind: "relay", inputCny: 9.6, cachedCny: 0.48, outputCny: 48.0, badge: "实时抓取 · Vertex 直连", badgeTone: "slate", relaySyncKey: "zzshu:gemini4carbon:Gemini-Vertex" },
    { name: "自建 Gemini 边缘网关 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "self-hosted-vpc", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, badge: "新号送 $300 赠金", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "Google AI Studio 官方", url: "https://aistudio.google.com", group: "official-openai-compat", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, badge: "含免费开发额度", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, feePct: 5.5, badge: "国内直连 · 支付宝", badgeTone: "emerald", officialBrand: true },
  ],
  deepseekv4pro: [
    { name: "Wuyou AI", url: "https://wuyouai.online", group: "deepseek-value", tier: "promo", kind: "relay", inputCny: 0.264, cachedCny: 0.264, outputCny: 0.792, badge: "特惠池 · 防蒸馏冒充", badgeTone: "amber", verifyWarn: true },
    { name: "RelayCore", url: "https://relaycore.cn", group: "deepseek-standard", tier: "balanced", kind: "relay", inputCny: 0.9, cachedCny: 0.9, outputCny: 2.7, badge: "常规均衡池", badgeTone: "neutral", verifyWarn: true },
    { name: "DragonAPI", url: "https://newapi.dragon3api.com", group: "国模", tier: "balanced", kind: "relay", inputCny: 1.35, cachedCny: 0.05, outputCny: 4.05, badge: "实时抓取 · 国模组", badgeTone: "slate", verifyWarn: true, relaySyncKey: "dragon:deepseekv4pro:国模" },
    { name: "Wukong AI (悟空)", url: "https://x.aiwkapi.com", group: "官转-deepseek", tier: "enterprise", kind: "relay", inputCny: 1.71, cachedCny: 0.06, outputCny: 5.13, badge: "实时抓取 · 官转池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:deepseekv4pro:官转-deepseek" },
    { name: "RTOC AI", url: "https://ai.rtoc.cc", group: "09 Deepseek", tier: "enterprise", kind: "relay", inputCny: 2.7, cachedCny: 0.2, outputCny: 8.1, badge: "实时抓取 · 云赠金池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "rtoc:deepseekv4pro:09 Deepseek" },
    { name: "ZZShu (官K组)", url: "https://zzshu.cc", group: "DeepSeek官K", tier: "enterprise", kind: "relay", inputCny: 3.6, cachedCny: 0.12, outputCny: 10.8, badge: "实时抓取 · 官Key池", badgeTone: "slate", relaySyncKey: "zzshu:deepseekv4pro:DeepSeek官K" },
    { name: "硅基流动 SiliconFlow", url: "https://cloud.siliconflow.cn/models", group: "cn-licensed-direct", tier: "official", kind: "official", inputCny: 4.0, cachedCny: 0.8, outputCny: 12.0, badge: "官方合规 · 注册送 ¥16", badgeTone: "emerald", affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { name: "阿里云百炼 (官方 9 折)", url: "https://bailian.console.aliyun.com/", group: "official-bailian", tier: "official", kind: "official", inputCny: 4.05, cachedCny: 0.81, outputCny: 12.15, badge: "大使 9折 · 企业专票", badgeTone: "emerald", affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { name: "DeepSeek 官方开放平台", url: "https://platform.deepseek.com", group: "official-api", tier: "official", kind: "official", inputCny: 4.5, cachedCny: 0.6, outputCny: 13.5, badge: "86% 硬盘缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "火山方舟 (字节跳动云)", url: "https://www.volcengine.com/product/ark", group: "volcengine-ark", tier: "official", kind: "official", inputCny: 4.5, cachedCny: 0.9, outputCny: 13.5, badge: "高并发 · 企业备案", badgeTone: "slate", officialBrand: true },
  ],
  qwen4max: [
    { name: "Wukong AI (悟空)", url: "https://x.aiwkapi.com", group: "国模之光", tier: "promo", kind: "relay", inputCny: 1.2, cachedCny: 0.06, outputCny: 3.6, badge: "实时抓取 · 国模池", badgeTone: "amber", verifyWarn: true, relaySyncKey: "wukong:qwen4max:国模之光" },
    { name: "硅基流动 (Qwen 4 35B/27B)", url: "https://cloud.siliconflow.cn/models", group: "cn-open-weights", tier: "official", kind: "official", inputCny: 2.45, cachedCny: 0.85, outputCny: 7.7, badge: "官方合规 · 注册送 ¥16", badgeTone: "emerald", affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { name: "Hajimi API", url: "https://hajimi.men", group: "cn-bundle", tier: "promo", kind: "relay", inputCny: 2.5, cachedCny: 2.5, outputCny: 7.5, badge: "特惠号池", badgeTone: "amber", verifyWarn: true },
    { name: "Tianjige", url: "https://yujianwudi.top", group: "china-max", tier: "balanced", kind: "relay", inputCny: 3.5, cachedCny: 3.5, outputCny: 10.5, badge: "常规均衡池", badgeTone: "neutral", verifyWarn: true },
    { name: "RelayCore", url: "https://relaycore.cn", group: "cn-stable", tier: "balanced", kind: "relay", inputCny: 3.9, cachedCny: 3.9, outputCny: 11.7, badge: "常规均衡池", badgeTone: "neutral", verifyWarn: true },
    { name: "PackyCode (百炼官转)", url: "https://www.packyapi.com", group: "bailian", tier: "enterprise", kind: "relay", inputCny: 5.0, cachedCny: 1.0, outputCny: 15.0, badge: "百炼折扣池", badgeTone: "slate" },
    { name: "RTOC AI", url: "https://ai.rtoc.cc", group: "qwen-enterprise", tier: "enterprise", kind: "relay", inputCny: 6.0, cachedCny: 2.0, outputCny: 18.0, badge: "企业云折扣池", badgeTone: "slate", verifyWarn: true },
    { name: "阿里云百炼 (官方 9 折)", url: "https://bailian.console.aliyun.com/", group: "official-dashscope", tier: "official", kind: "official", inputCny: 9.0, cachedCny: 1.8, outputCny: 27.0, badge: "大使 9折 + 百万免费额度", badgeTone: "emerald", affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { name: "阿里云百炼 (标准原价)", url: "https://bailian.console.aliyun.com/", group: "dashscope-standard", tier: "official", kind: "official", inputCny: 10.0, cachedCny: 2.0, outputCny: 30.0, badge: "官方基准 · 原生缓存", badgeTone: "slate", officialBrand: true },
    { name: "OpenRouter (Qwen 4 Max)", url: "https://openrouter.ai", group: "global-gateway", tier: "official", kind: "official", inputCny: 10.0, cachedCny: 2.0, outputCny: 30.0, feePct: 5.5, badge: "海外支付宝直充", badgeTone: "neutral", officialBrand: true },
  ],
  glm6: [
    { name: "智谱开放平台 (GLM-6 Flash)", url: "https://open.bigmodel.cn/", group: "official-free-flash", tier: "promo", kind: "official", inputCny: 0.0, cachedCny: 0.0, outputCny: 0.0, badge: "官方免费 Flash + 送2000万", badgeTone: "emerald", affKey: "zhipu_bigmodel", ctaZh: "领 2000万 ↗", officialBrand: true },
    { name: "WC AI", url: "https://wcapis.com", group: "【GLM组】", tier: "promo", kind: "relay", inputCny: 0.63, cachedCny: 0.13, outputCny: 1.89, badge: "实时抓取 · 特惠中转", badgeTone: "amber", verifyWarn: true, relaySyncKey: "wcai:glm6:【GLM组】" },
    { name: "DragonAPI", url: "https://newapi.dragon3api.com", group: "国模", tier: "balanced", kind: "relay", inputCny: 1.05, cachedCny: 0.21, outputCny: 3.15, badge: "实时抓取 · 国模中转", badgeTone: "slate", verifyWarn: true, relaySyncKey: "dragon:glm6:国模" },
    { name: "ZZShu (智树)", url: "https://zzshu.cc", group: "GLM", tier: "balanced", kind: "relay", inputCny: 1.4, cachedCny: 0.28, outputCny: 4.2, badge: "实时抓取 · 均衡中转", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:glm6:GLM" },
    { name: "硅基流动 (GLM-6 开源权重)", url: "https://cloud.siliconflow.cn/models", group: "cn-licensed-direct", tier: "official", kind: "official", inputCny: 1.96, cachedCny: 0.7, outputCny: 6.16, badge: "官方合规 · 注册送 ¥16", badgeTone: "emerald", affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { name: "ZZShu (官K组)", url: "https://zzshu.cc", group: "Glm官K", tier: "enterprise", kind: "relay", inputCny: 2.8, cachedCny: 0.56, outputCny: 8.4, badge: "实时抓取 · 官Key中转", badgeTone: "slate", relaySyncKey: "zzshu:glm6:Glm官K" },
    { name: "智谱开放平台 (Coding 9折)", url: "https://www.bigmodel.cn/glm-coding", group: "official-glm-coding", tier: "official", kind: "official", inputCny: 6.3, cachedCny: 1.26, outputCny: 18.9, badge: "拼好模立减 10% · 原生缓存", badgeTone: "emerald", affKey: "zhipu_coding", ctaZh: "立减 10% ↗", officialBrand: true },
    { name: "阿里云百炼 (GLM 托管 9折)", url: "https://bailian.console.aliyun.com/", group: "bailian-hosted", tier: "official", kind: "official", inputCny: 6.3, cachedCny: 1.26, outputCny: 18.9, badge: "百炼通用 9折 · 可开专票", badgeTone: "emerald", affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { name: "智谱开放平台 (标准按量)", url: "https://open.bigmodel.cn/", group: "official-standard", tier: "official", kind: "official", inputCny: 7.0, cachedCny: 1.4, outputCny: 21.0, badge: "官方基准 · 支持专票", badgeTone: "slate", officialBrand: true },
  ],
  grok47: [
    { name: "Wuyou AI", url: "https://wuyouai.online", group: "grok-promo", tier: "promo", kind: "relay", inputCny: 0.06, cachedCny: 0.06, outputCny: 0.18, badge: "特惠逆向池 · 必测", badgeTone: "amber", verifyWarn: true },
    { name: "TokenFree", url: "https://tokenfree.dev", group: "grok-ultra", tier: "balanced", kind: "relay", inputCny: 0.26, cachedCny: 0.26, outputCny: 0.78, badge: "均衡号池", badgeTone: "neutral", verifyWarn: true },
    { name: "Top API", url: "https://topapi.io", group: "Grok福利", tier: "promo", kind: "relay", inputCny: 0.28, cachedCny: 0.07, outputCny: 0.84, badge: "实时抓取 · 特惠池", badgeTone: "amber", verifyWarn: true, relaySyncKey: "topapi:grok47:Grok福利" },
    { name: "WC AI", url: "https://wcapis.com", group: "【Grok - Heavy】", tier: "balanced", kind: "relay", inputCny: 0.28, cachedCny: 0.07, outputCny: 0.84, badge: "实时抓取 · Heavy 池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wcai:grok47:【Grok - Heavy】" },
    { name: "Wukong AI (悟空)", url: "https://x.aiwkapi.com", group: "Grok", tier: "enterprise", kind: "relay", inputCny: 0.4, cachedCny: 0.1, outputCny: 1.2, badge: "实时抓取 · 主力组", badgeTone: "slate", verifyWarn: true, relaySyncKey: "wukong:grok47:Grok" },
    { name: "ZZShu (智树)", url: "https://zzshu.cc", group: "Grok Heavy", tier: "enterprise", kind: "relay", inputCny: 0.5, cachedCny: 0.125, outputCny: 1.5, badge: "实时抓取 · 高稳组", badgeTone: "slate", verifyWarn: true, relaySyncKey: "zzshu:grok47:Grok Heavy" },
    { name: "Top API (满血组)", url: "https://topapi.io", group: "Grok满血", tier: "enterprise", kind: "relay", inputCny: 0.7, cachedCny: 0.175, outputCny: 2.1, badge: "实时抓取 · 满血池", badgeTone: "slate", verifyWarn: true, relaySyncKey: "topapi:grok47:Grok满血" },
    { name: "PackyCode", url: "https://www.packyapi.com", group: "grok-officially", tier: "official", kind: "relay", inputCny: 5.0, cachedCny: 1.25, outputCny: 15.0, badge: "官转直连", badgeTone: "neutral" },
    { name: "自建 New-API 独享网关 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", group: "self-hosted-vpc", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, badge: "新号送 $300 赠金", badgeTone: "emerald", affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { name: "xAI 官方直连", url: "https://console.x.ai", group: "official-api", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, badge: "原生 75% 缓存折扣", badgeTone: "emerald", officialBrand: true },
    { name: "OpenRouter (支付宝直充)", url: "https://openrouter.ai", group: "alipay-global", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, feePct: 5.5, badge: "支付宝免绑美卡", badgeTone: "emerald", officialBrand: true },
  ],
};

export const PRICING_COPY = {
  en: {
    lowest: "Lowest",
    empty: "—",
    free: "Free ($0)",
    titleSuffix: "relay station & official cloud pricing",
    countSuffix: "channels",
    testBtn: (id) => `Test ${id} live`,
    rowTestBtn: "Test Live ↗",
    testHref: (id) => `/?model=${encodeURIComponent(id)}#test-tool`,
    unitUsd: "$ / 1M tokens",
    unitCny: "¥ / 1M tokens",
    officialNoteUsd: "Uncached In / Out list rate",
    officialNoteCny: "Converted at 1:7 CNY",
    cacheSubPrefix: "Cached:",
    searchPlaceholder: "Search relay, cloud, or perk (e.g. Top API, ZZShu, Bedrock, 0% Markup, $300)...",
    noMatch: "No matching channels for this filter. Switch Channel Type to 'All Channels' or clear the search box.",
    tiers: {
      promo: "Promo Pool",
      balanced: "Balanced Relay",
      enterprise: "High-Stability",
      official: "Official / Cloud Direct",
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
    titleSuffix: "中转站与官方渠道实时比价",
    countSuffix: "条渠道",
    testBtn: (id) => `实测 ${id} 延迟与真伪`,
    rowTestBtn: "防伪测速 ↗",
    testHref: (id) => `/zh?model=${encodeURIComponent(id)}#test-tool`,
    unitUsd: "$ / 1M tokens",
    unitCny: "¥ / 1M tokens",
    officialNoteUsd: "官方美元基准价",
    officialNoteCny: "输入 / 输出（按 1:7 折算）",
    cacheSubPrefix: "缓存命中:",
    searchPlaceholder: "搜中转站、大厂或标签（如 智树、Top API、百炼9折、支付宝、Kiro）...",
    noMatch: "当前筛选下没有匹配渠道，切回「全部渠道」或清空搜索框即可恢复。",
    tiers: {
      promo: "特惠号池",
      balanced: "常规均衡",
      enterprise: "高稳主力",
      official: "官转 / 官方直连",
    },
    sorts: {
      bill: "月账单最低",
      price: "输入最低",
      output: "输出最低",
      verified: "官方合规优先",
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
 */
export function buildPricingView({
  locale = "en",
  modelKey = "gpt63astra",
  currency = locale === "en" ? "USD" : "CNY",
  sort = "bill",
  kind = "all",
  volumeId = "coding",
  cacheId = 65,
  search = "",
} = {}) {
  const c = PRICING_COPY[locale] || PRICING_COPY.en;
  const dataset = locale === "en" ? EN_PROVIDER_SETS : ZH_PROVIDER_SETS;
  const model = MODEL_CONFIGS.find((m) => m.key === modelKey) || MODEL_CONFIGS[0];
  const override = PRICE_SYNC_META.upstreamPriceOverridesUsd?.[model.key] || null;
  const relayOverrides = PRICE_SYNC_META.liveRelayOverridesCny || {};

  const officialInUsd = override?.inputUsd ?? model.officialInUsd;
  const officialOutUsd = override?.outputUsd ?? model.officialOutUsd;
  const officialInVal = currency === "USD" ? officialInUsd : model.officialInCny;
  const officialOutVal = currency === "USD" ? officialOutUsd : model.officialOutCny;

  const volume = VOLUME_PRESETS.find((v) => v.id === volumeId) || VOLUME_PRESETS[1];
  const cachePreset = CACHE_PRESETS.find((p) => p.id === Number(cacheId)) || CACHE_PRESETS[1];
  const q = String(search || "").trim().toLowerCase();

  const rawRows = (dataset[model.key] || []).map((row) => {
    let adjustedRow = row;
    if (row.relaySyncKey && relayOverrides[row.relaySyncKey]) {
      const liveRelay = relayOverrides[row.relaySyncKey];
      adjustedRow = {
        ...row,
        inputCny: liveRelay.inputCny,
        cachedCny: liveRelay.cachedCny,
        outputCny: liveRelay.outputCny,
        inputUsd: Number((liveRelay.inputCny / FX_CNY_PER_USD).toFixed(4)),
        cachedUsd: Number((liveRelay.cachedCny / FX_CNY_PER_USD).toFixed(4)),
        outputUsd: Number((liveRelay.outputCny / FX_CNY_PER_USD).toFixed(4)),
      };
    } else if (override && (row.group === "official-api" || row.group === "unified-router")) {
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
    return { row: adjustedRow, rates, monthlyBill };
  });

  const kindFiltered =
    kind === "relay" || kind === "official"
      ? rawRows.filter(({ row }) => (row.kind || "relay") === kind)
      : rawRows;

  const filtered = q
    ? kindFiltered.filter(({ row }) => {
        const hay = `${row.name} ${row.group} ${row.badge || ""} ${c.tiers[row.tier] || ""}`.toLowerCase();
        return hay.includes(q);
      })
    : kindFiltered;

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
          const hasCacheDiscount = rates.cached < rates.input * 0.99;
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
    ? list.filter((item) => `${item.id} ${item.name} ${item.source || ""}`.toLowerCase().includes(q))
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
      const srcPill = item.source
        ? `<span class="pa-pill ${item.isRelay ? "pa-pill-amber" : "pa-pill-slate"} price-row-badge">${escapeHtml(item.source)}</span>`
        : "";
      const freePill = isFree
        ? `<span class="pa-pill pa-pill-emerald price-row-badge">${locale === "zh" ? "免费 :free" : "Free :free"}</span>`
        : "";
      return `<tr>
        <td>
          <div class="provider-cell">
            ${providerAvatarHtml(item.id, !item.isRelay)}
            <div class="provider-name-stack">
              <span class="mono" style="font-weight:700;font-size:12.5px;color:#202829">${escapeHtml(item.id)}</span>
              ${srcPill}${freePill}
            </div>
          </div>
        </td>
        <td>${escapeHtml(item.ctxLabel || `${item.ctxK || 128}K`)}</td>
        <td class="${isFree ? "is-lowest" : ""}">${formatMoney(inVal, currency, locale)}</td>
        <td class="${isFree ? "is-lowest" : ""}">${formatMoney(outVal, currency, locale)}</td>
        <td class="price-action-cell"><a class="price-action-btn" href="${escapeHtml(c.testHref(item.testModel || item.id))}">${escapeHtml(c.rowTestBtn)}</a></td>
      </tr>`;
    })
    .join("");
  return { total: filtered.length, shownCount: shown.length, html };
}
