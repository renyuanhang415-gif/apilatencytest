/**
 * Unified Relay & Official Cloud Pricing Dataset + Deterministic Static HTML Renderer
 * Shared between browser `/pricing.js` and Node `scripts/sync_llm_prices.mjs`.
 * Note: Zero "crawler/爬虫" terminology in user-facing copy.
 */
import { brandSvgFor, providerAvatarHtml } from "./brand-icons.js";
import { resolveProviderUrl } from "./affiliate-config.js";

export const FX_CNY_PER_USD = 7.0;

/* __SYNC_META_START__ */
export const PRICE_SYNC_META = {
  "updatedDate": "2026-12-16",
  "updatedAtIso": "2026-12-16T13:22:56Z",
  "verifiedStationsCount": 18,
  "verifiedGroupsCount": 162,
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
  "stationSiblingGroups": {
    "zzshu:gpt63astra": [
      {
        "group": "GPT福利",
        "inputCny": 0.32,
        "outputCny": 1.6,
        "cachedCny": 0.016
      },
      {
        "group": "GPT 特价",
        "inputCny": 0.72,
        "outputCny": 3.6,
        "cachedCny": 0.036
      },
      {
        "group": "GPT特惠",
        "inputCny": 0.72,
        "outputCny": 3.6,
        "cachedCny": 0.036
      },
      {
        "group": "Gpt-高缓专属",
        "inputCny": 0.88,
        "outputCny": 4.4,
        "cachedCny": 0.044
      },
      {
        "group": "GPT Plus",
        "inputCny": 1.04,
        "outputCny": 5.2,
        "cachedCny": 0.052
      },
      {
        "group": "GPTPRO特惠",
        "inputCny": 1.2,
        "outputCny": 6,
        "cachedCny": 0.06
      },
      {
        "group": "GPT Pro",
        "inputCny": 2,
        "outputCny": 10,
        "cachedCny": 0.1
      },
      {
        "group": "ChatGPT-特定智商",
        "inputCny": 2.4,
        "outputCny": 12,
        "cachedCny": 0.12
      }
    ],
    "zzshu:gpt62sol": [
      {
        "group": "GPT福利",
        "inputCny": 0.08,
        "outputCny": 0.4,
        "cachedCny": 0.004
      },
      {
        "group": "GPT 特价",
        "inputCny": 0.18,
        "outputCny": 0.9,
        "cachedCny": 0.009
      },
      {
        "group": "GPT特惠",
        "inputCny": 0.18,
        "outputCny": 0.9,
        "cachedCny": 0.009
      },
      {
        "group": "Gpt-高缓专属",
        "inputCny": 0.22,
        "outputCny": 1.1,
        "cachedCny": 0.011
      },
      {
        "group": "GPT Plus",
        "inputCny": 0.26,
        "outputCny": 1.3,
        "cachedCny": 0.013
      },
      {
        "group": "GPTPRO特惠",
        "inputCny": 0.3,
        "outputCny": 1.5,
        "cachedCny": 0.015
      },
      {
        "group": "GPT Pro",
        "inputCny": 0.5,
        "outputCny": 2.5,
        "cachedCny": 0.025
      },
      {
        "group": "ChatGPT-特定智商",
        "inputCny": 0.6,
        "outputCny": 3,
        "cachedCny": 0.03
      }
    ],
    "zzshu:opus55": [
      {
        "group": "Claude KIRO",
        "inputCny": 0.8,
        "outputCny": 4,
        "cachedCny": 0.04
      },
      {
        "group": "Claude KIRO正价稳定版",
        "inputCny": 1.2,
        "outputCny": 6,
        "cachedCny": 0.06
      },
      {
        "group": "Claude 某大厂逆向渠道",
        "inputCny": 1.6,
        "outputCny": 8,
        "cachedCny": 0.08
      },
      {
        "group": "Claude KIRO高智商",
        "inputCny": 2,
        "outputCny": 10,
        "cachedCny": 0.1
      },
      {
        "group": "Claude 活动",
        "inputCny": 2,
        "outputCny": 10,
        "cachedCny": 0.1
      },
      {
        "group": "Claude 优惠",
        "inputCny": 2.4,
        "outputCny": 12,
        "cachedCny": 0.12
      },
      {
        "group": "Claude 特价",
        "inputCny": 3.2,
        "outputCny": 16,
        "cachedCny": 0.16
      },
      {
        "group": "Claude 蒸馏",
        "inputCny": 3.2,
        "outputCny": 16,
        "cachedCny": 0.16
      }
    ],
    "zzshu:sonnet55": [
      {
        "group": "Claude KIRO",
        "inputCny": 0.4,
        "outputCny": 2,
        "cachedCny": 0.02
      },
      {
        "group": "Claude KIRO正价稳定版",
        "inputCny": 0.6,
        "outputCny": 3,
        "cachedCny": 0.03
      },
      {
        "group": "Claude 某大厂逆向渠道",
        "inputCny": 0.8,
        "outputCny": 4,
        "cachedCny": 0.04
      },
      {
        "group": "Claude KIRO高智商",
        "inputCny": 1,
        "outputCny": 5,
        "cachedCny": 0.05
      },
      {
        "group": "Claude 活动",
        "inputCny": 1,
        "outputCny": 5,
        "cachedCny": 0.05
      },
      {
        "group": "Claude 优惠",
        "inputCny": 1.2,
        "outputCny": 6,
        "cachedCny": 0.06
      },
      {
        "group": "Claude 特价",
        "inputCny": 1.6,
        "outputCny": 8,
        "cachedCny": 0.08
      },
      {
        "group": "Claude 蒸馏",
        "inputCny": 1.6,
        "outputCny": 8,
        "cachedCny": 0.08
      }
    ],
    "zzshu:gemini4carbon": [
      {
        "group": "Gemini-Ultra",
        "inputCny": 2.2,
        "outputCny": 11,
        "cachedCny": 0.11
      },
      {
        "group": "Gemini-官K",
        "inputCny": 3.2,
        "outputCny": 16,
        "cachedCny": 0.16
      },
      {
        "group": "Gemini-Vertex",
        "inputCny": 9.6,
        "outputCny": 48,
        "cachedCny": 0.48
      }
    ],
    "zzshu:deepseekv4pro": [
      {
        "group": "国模聚合",
        "inputCny": 2.7,
        "outputCny": 8.1,
        "cachedCny": 0.09
      },
      {
        "group": "DeepSeek官K",
        "inputCny": 3.6,
        "outputCny": 10.8,
        "cachedCny": 0.12
      }
    ],
    "zzshu:glm6": [
      {
        "group": "国模聚合",
        "inputCny": 2.4,
        "outputCny": 8.4,
        "cachedCny": 0.6
      },
      {
        "group": "Glm官K",
        "inputCny": 3.2,
        "outputCny": 11.2,
        "cachedCny": 0.8
      }
    ],
    "zzshu:grok47": [
      {
        "group": "Grok Heavy",
        "inputCny": 0.5,
        "outputCny": 1.5,
        "cachedCny": 0.125
      }
    ],
    "topapi:gpt63astra": [
      {
        "group": "Codex福利【不降智】",
        "inputCny": 0.56,
        "outputCny": 2.8,
        "cachedCny": 0.028
      },
      {
        "group": "codex特惠【不降智】",
        "inputCny": 1.12,
        "outputCny": 5.6,
        "cachedCny": 0.056
      },
      {
        "group": "GPT-Pro福利【不降智】",
        "inputCny": 1.68,
        "outputCny": 8.4,
        "cachedCny": 0.084
      },
      {
        "group": "GPT-Pro特惠【不降智】",
        "inputCny": 2.8,
        "outputCny": 14,
        "cachedCny": 0.14
      },
      {
        "group": "GPT企业级【不降智】",
        "inputCny": 3.92,
        "outputCny": 19.6,
        "cachedCny": 0.196
      }
    ],
    "topapi:gpt62sol": [
      {
        "group": "Codex福利【不降智】",
        "inputCny": 0.14,
        "outputCny": 0.7,
        "cachedCny": 0.007
      },
      {
        "group": "codex特惠【不降智】",
        "inputCny": 0.28,
        "outputCny": 1.4,
        "cachedCny": 0.014
      },
      {
        "group": "GPT-Pro福利【不降智】",
        "inputCny": 0.42,
        "outputCny": 2.1,
        "cachedCny": 0.021
      },
      {
        "group": "GPT-Pro特惠【不降智】",
        "inputCny": 0.7,
        "outputCny": 3.5,
        "cachedCny": 0.035
      },
      {
        "group": "GPT企业级【不降智】",
        "inputCny": 0.98,
        "outputCny": 4.9,
        "cachedCny": 0.049
      }
    ],
    "topapi:opus55": [
      {
        "group": "CC kiro",
        "inputCny": 0.28,
        "outputCny": 1.4,
        "cachedCny": 0.014
      },
      {
        "group": "CC福利",
        "inputCny": 1.96,
        "outputCny": 9.8,
        "cachedCny": 0.098
      },
      {
        "group": "CC Max",
        "inputCny": 4.48,
        "outputCny": 22.4,
        "cachedCny": 0.224
      },
      {
        "group": "CC满血",
        "inputCny": 5.6,
        "outputCny": 28,
        "cachedCny": 0.28
      },
      {
        "group": "CC企业级",
        "inputCny": 8.4,
        "outputCny": 42,
        "cachedCny": 0.42
      }
    ],
    "topapi:sonnet55": [
      {
        "group": "CC kiro",
        "inputCny": 0.14,
        "outputCny": 0.7,
        "cachedCny": 0.014
      },
      {
        "group": "CC福利",
        "inputCny": 0.98,
        "outputCny": 4.9,
        "cachedCny": 0.098
      },
      {
        "group": "CC Max",
        "inputCny": 2.24,
        "outputCny": 11.2,
        "cachedCny": 0.224
      },
      {
        "group": "CC满血",
        "inputCny": 2.8,
        "outputCny": 14,
        "cachedCny": 0.28
      },
      {
        "group": "CC企业级",
        "inputCny": 4.2,
        "outputCny": 21,
        "cachedCny": 0.42
      }
    ],
    "topapi:gemini4carbon": [
      {
        "group": "Gemini福利",
        "inputCny": 2.8,
        "outputCny": 14,
        "cachedCny": 0.14
      },
      {
        "group": "Gemini满血",
        "inputCny": 4.2,
        "outputCny": 21,
        "cachedCny": 0.21
      }
    ],
    "topapi:deepseekv4pro": [
      {
        "group": "特价国模",
        "inputCny": 1.8,
        "outputCny": 5.4,
        "cachedCny": 0.147
      },
      {
        "group": "国模",
        "inputCny": 3.6,
        "outputCny": 10.8,
        "cachedCny": 0.294
      }
    ],
    "topapi:glm6": [
      {
        "group": "特价国模",
        "inputCny": 1.6,
        "outputCny": 5.6,
        "cachedCny": 0.4
      },
      {
        "group": "国模",
        "inputCny": 3.2,
        "outputCny": 11.2,
        "cachedCny": 0.8
      }
    ],
    "topapi:grok47": [
      {
        "group": "Grok畅享",
        "inputCny": 0.028,
        "outputCny": 0.084,
        "cachedCny": 0.007
      },
      {
        "group": "Grok福利",
        "inputCny": 0.28,
        "outputCny": 0.84,
        "cachedCny": 0.07
      },
      {
        "group": "Grok满血",
        "inputCny": 0.7,
        "outputCny": 2.1,
        "cachedCny": 0.175
      }
    ],
    "dragon:gpt63astra": [
      {
        "group": "gpt-promax",
        "inputCny": 0.28,
        "outputCny": 1.4,
        "cachedCny": 0.014
      },
      {
        "group": "gpt-特惠",
        "inputCny": 0.48,
        "outputCny": 2.4,
        "cachedCny": 0.024
      },
      {
        "group": "gpt-pro-6.3独享",
        "inputCny": 0.64,
        "outputCny": 3.2,
        "cachedCny": 0.032
      },
      {
        "group": "gpt-plus",
        "inputCny": 0.8,
        "outputCny": 4,
        "cachedCny": 0.04
      },
      {
        "group": "gpt-promax-6.3独享",
        "inputCny": 0.8,
        "outputCny": 4,
        "cachedCny": 0.04
      },
      {
        "group": "gpt-pro",
        "inputCny": 1.84,
        "outputCny": 9.2,
        "cachedCny": 0.092
      }
    ],
    "dragon:gpt62sol": [
      {
        "group": "gpt-promax",
        "inputCny": 0.07,
        "outputCny": 0.35,
        "cachedCny": 0.0035
      },
      {
        "group": "gpt-特惠",
        "inputCny": 0.12,
        "outputCny": 0.6,
        "cachedCny": 0.006
      },
      {
        "group": "gpt-plus",
        "inputCny": 0.2,
        "outputCny": 1,
        "cachedCny": 0.01
      },
      {
        "group": "gpt-pro",
        "inputCny": 0.46,
        "outputCny": 2.3,
        "cachedCny": 0.023
      }
    ],
    "dragon:opus55": [
      {
        "group": "claude-kiro",
        "inputCny": 0.4,
        "outputCny": 2,
        "cachedCny": 0.02
      },
      {
        "group": "claude-kiro正价",
        "inputCny": 1.68,
        "outputCny": 8.4,
        "cachedCny": 0.084
      },
      {
        "group": "claude-cursor",
        "inputCny": 1.8,
        "outputCny": 9,
        "cachedCny": 0.09
      },
      {
        "group": "claude-max",
        "inputCny": 4.4,
        "outputCny": 22,
        "cachedCny": 0.22
      },
      {
        "group": "claude-max企业",
        "inputCny": 6.4,
        "outputCny": 32,
        "cachedCny": 0.32
      }
    ],
    "dragon:sonnet55": [
      {
        "group": "claude-kiro",
        "inputCny": 0.2,
        "outputCny": 1,
        "cachedCny": 0.01
      },
      {
        "group": "claude-kiro正价",
        "inputCny": 0.84,
        "outputCny": 4.2,
        "cachedCny": 0.042
      },
      {
        "group": "claude-cursor",
        "inputCny": 0.9,
        "outputCny": 4.5,
        "cachedCny": 0.045
      },
      {
        "group": "claude-max",
        "inputCny": 2.2,
        "outputCny": 11,
        "cachedCny": 0.11
      },
      {
        "group": "claude-max企业",
        "inputCny": 3.2,
        "outputCny": 16,
        "cachedCny": 0.16
      }
    ],
    "dragon:gemini4carbon": [
      {
        "group": "gemini-ultra",
        "inputCny": 4,
        "outputCny": 20,
        "cachedCny": 0.2
      }
    ],
    "dragon:deepseekv4pro": [
      {
        "group": "国模",
        "inputCny": 1.35,
        "outputCny": 4.05,
        "cachedCny": 0.045
      },
      {
        "group": "国模-原厂",
        "inputCny": 3.15,
        "outputCny": 9.45,
        "cachedCny": 0.105
      }
    ],
    "dragon:glm6": [
      {
        "group": "国模",
        "inputCny": 1.2,
        "outputCny": 4.2,
        "cachedCny": 0.3
      },
      {
        "group": "国模-原厂",
        "inputCny": 2.8,
        "outputCny": 9.8,
        "cachedCny": 0.7
      }
    ],
    "dragon:grok47": [
      {
        "group": "grok",
        "inputCny": 0.4,
        "outputCny": 1.2,
        "cachedCny": 0.1
      }
    ],
    "wcai:gpt63astra": [
      {
        "group": "【GPT 福利】",
        "inputCny": 0.48,
        "outputCny": 2.4,
        "cachedCny": 0.024
      },
      {
        "group": "【GPT 不降智】",
        "inputCny": 0.72,
        "outputCny": 3.6,
        "cachedCny": 0.036
      },
      {
        "group": "【Pro独享】",
        "inputCny": 1.6,
        "outputCny": 8,
        "cachedCny": 0.08
      }
    ],
    "wcai:gpt62sol": [
      {
        "group": "【GPT 福利】",
        "inputCny": 0.12,
        "outputCny": 0.6,
        "cachedCny": 0.006
      },
      {
        "group": "【GPT 不降智】",
        "inputCny": 0.18,
        "outputCny": 0.9,
        "cachedCny": 0.009
      },
      {
        "group": "【Pro独享】",
        "inputCny": 0.4,
        "outputCny": 2,
        "cachedCny": 0.02
      },
      {
        "group": "【GPT UltraFast】",
        "inputCny": 0.5,
        "outputCny": 2.5,
        "cachedCny": 0.025
      }
    ],
    "wcai:opus55": [
      {
        "group": "【CC-Kiro】",
        "inputCny": 1,
        "outputCny": 5,
        "cachedCny": 0.05
      },
      {
        "group": "【CC-Max专线】",
        "inputCny": 3.84,
        "outputCny": 19.2,
        "cachedCny": 0.192
      },
      {
        "group": "【CC-Max】",
        "inputCny": 4.8,
        "outputCny": 24,
        "cachedCny": 0.24
      }
    ],
    "wcai:sonnet55": [
      {
        "group": "【CC-Kiro】",
        "inputCny": 0.5,
        "outputCny": 2.5,
        "cachedCny": 0.05
      },
      {
        "group": "【CC-Max专线】",
        "inputCny": 1.92,
        "outputCny": 9.6,
        "cachedCny": 0.192
      },
      {
        "group": "【CC-Max】",
        "inputCny": 2.4,
        "outputCny": 12,
        "cachedCny": 0.24
      }
    ],
    "wcai:gemini4carbon": [
      {
        "group": "【Gemini】",
        "inputCny": 1.8,
        "outputCny": 9,
        "cachedCny": 0.09
      }
    ],
    "wcai:deepseekv4pro": [
      {
        "group": "【DeepSeek 官key】",
        "inputCny": 3.15,
        "outputCny": 9.45,
        "cachedCny": 0.105
      }
    ],
    "wcai:glm6": [
      {
        "group": "【GLM组】",
        "inputCny": 0.72,
        "outputCny": 2.52,
        "cachedCny": 0.18
      },
      {
        "group": "【GLM 5.3-flash专线组】",
        "inputCny": 1.92,
        "outputCny": 6.72,
        "cachedCny": 0.48
      }
    ],
    "wcai:grok47": [
      {
        "group": "【Grok - Heavy】",
        "inputCny": 0.28,
        "outputCny": 0.84,
        "cachedCny": 0.07
      }
    ],
    "heju:gpt63astra": [
      {
        "group": "GPT K12",
        "inputCny": 0.8,
        "outputCny": 4,
        "cachedCny": 0.04
      },
      {
        "group": "default",
        "inputCny": 1.2,
        "outputCny": 6,
        "cachedCny": 0.06
      },
      {
        "group": "GPT Pro Max",
        "inputCny": 1.6,
        "outputCny": 8,
        "cachedCny": 0.08
      },
      {
        "group": "GPT Pro Max_fast",
        "inputCny": 3.2,
        "outputCny": 16,
        "cachedCny": 0.16
      },
      {
        "group": "GPT Pro Max_Ultrafast",
        "inputCny": 12.8,
        "outputCny": 64,
        "cachedCny": 0.64
      }
    ],
    "heju:gpt62sol": [
      {
        "group": "GPT K12",
        "inputCny": 0.2,
        "outputCny": 1,
        "cachedCny": 0.01
      },
      {
        "group": "default",
        "inputCny": 0.3,
        "outputCny": 1.5,
        "cachedCny": 0.015
      },
      {
        "group": "GPT Pro Max",
        "inputCny": 0.4,
        "outputCny": 2,
        "cachedCny": 0.02
      },
      {
        "group": "GPT Pro Max_fast",
        "inputCny": 0.8,
        "outputCny": 4,
        "cachedCny": 0.04
      },
      {
        "group": "GPT Pro Max_Ultrafast",
        "inputCny": 3.2,
        "outputCny": 16,
        "cachedCny": 0.16
      }
    ],
    "heju:opus55": [
      {
        "group": "Claude Max",
        "inputCny": 5.2,
        "outputCny": 26,
        "cachedCny": 0.26
      }
    ],
    "heju:sonnet55": [
      {
        "group": "Claude Max",
        "inputCny": 2.6,
        "outputCny": 13,
        "cachedCny": 0.13
      }
    ],
    "heju:deepseekv4pro": [
      {
        "group": "DeepSeek",
        "inputCny": 6.75,
        "outputCny": 20.25,
        "cachedCny": 0.225
      }
    ],
    "wukong:gpt63astra": [
      {
        "group": "gpt-特价",
        "inputCny": 0.48,
        "outputCny": 2.4,
        "cachedCny": 0.024
      },
      {
        "group": "6.3Astra-狂欢分组",
        "inputCny": 0.8,
        "outputCny": 4,
        "cachedCny": 0.04
      },
      {
        "group": "gpt-codex",
        "inputCny": 0.8,
        "outputCny": 4,
        "cachedCny": 0.04
      },
      {
        "group": "gpt-codex-pro",
        "inputCny": 1.6,
        "outputCny": 8,
        "cachedCny": 0.08
      },
      {
        "group": "gpt-企业分组",
        "inputCny": 2.4,
        "outputCny": 12,
        "cachedCny": 0.12
      }
    ],
    "wukong:gpt62sol": [
      {
        "group": "gpt-特价",
        "inputCny": 0.12,
        "outputCny": 0.6,
        "cachedCny": 0.006
      },
      {
        "group": "gpt-codex",
        "inputCny": 0.2,
        "outputCny": 1,
        "cachedCny": 0.01
      },
      {
        "group": "gpt-codex-pro",
        "inputCny": 0.4,
        "outputCny": 2,
        "cachedCny": 0.02
      },
      {
        "group": "gpt-企业分组",
        "inputCny": 0.6,
        "outputCny": 3,
        "cachedCny": 0.03
      }
    ],
    "wukong:opus55": [
      {
        "group": "claude-满血",
        "inputCny": 3,
        "outputCny": 15,
        "cachedCny": 0.15
      },
      {
        "group": "claude-满血0注入",
        "inputCny": 4,
        "outputCny": 20,
        "cachedCny": 0.2
      },
      {
        "group": "claude-max",
        "inputCny": 5.2,
        "outputCny": 26,
        "cachedCny": 0.26
      }
    ],
    "wukong:sonnet55": [
      {
        "group": "claude-满血",
        "inputCny": 1.5,
        "outputCny": 7.5,
        "cachedCny": 0.075
      },
      {
        "group": "claude-满血0注入",
        "inputCny": 2,
        "outputCny": 10,
        "cachedCny": 0.1
      },
      {
        "group": "claude-max",
        "inputCny": 2.6,
        "outputCny": 13,
        "cachedCny": 0.13
      }
    ],
    "wukong:gemini4carbon": [
      {
        "group": "Gemini",
        "inputCny": 2,
        "outputCny": 10,
        "cachedCny": 0.1
      }
    ],
    "wukong:deepseekv4pro": [
      {
        "group": "国模之光",
        "inputCny": 1.08,
        "outputCny": 3.24,
        "cachedCny": 0.036
      },
      {
        "group": "官转-deepseek",
        "inputCny": 3.42,
        "outputCny": 10.26,
        "cachedCny": 0.114
      }
    ],
    "wukong:qwen4max": [
      {
        "group": "国模之光",
        "inputCny": 1.2,
        "outputCny": 1.2,
        "cachedCny": 0.06
      }
    ],
    "wukong:glm6": [
      {
        "group": "国模之光",
        "inputCny": 0.96,
        "outputCny": 3.36,
        "cachedCny": 0.24
      }
    ],
    "wukong:grok47": [
      {
        "group": "Grok",
        "inputCny": 0.4,
        "outputCny": 1.2,
        "cachedCny": 0.1
      }
    ],
    "rtoc:gpt63astra": [
      {
        "group": "00 GPT(随时拉闸)",
        "inputCny": 0.64,
        "outputCny": 3.2,
        "cachedCny": 0.032
      },
      {
        "group": "01 GPT",
        "inputCny": 0.8,
        "outputCny": 4,
        "cachedCny": 0.04
      },
      {
        "group": "02 GPT",
        "inputCny": 0.96,
        "outputCny": 4.8,
        "cachedCny": 0.048
      },
      {
        "group": "03 GPT",
        "inputCny": 1.2,
        "outputCny": 6,
        "cachedCny": 0.06
      },
      {
        "group": "05 GPT Pro",
        "inputCny": 1.44,
        "outputCny": 7.2,
        "cachedCny": 0.072
      },
      {
        "group": "04 GPT",
        "inputCny": 1.6,
        "outputCny": 8,
        "cachedCny": 0.08
      },
      {
        "group": "04-A GPT官key",
        "inputCny": 4,
        "outputCny": 20,
        "cachedCny": 0.2
      }
    ],
    "rtoc:gpt62sol": [
      {
        "group": "00 GPT(随时拉闸)",
        "inputCny": 0.16,
        "outputCny": 0.8,
        "cachedCny": 0.008
      },
      {
        "group": "01 GPT",
        "inputCny": 0.2,
        "outputCny": 1,
        "cachedCny": 0.01
      },
      {
        "group": "02 GPT",
        "inputCny": 0.24,
        "outputCny": 1.2,
        "cachedCny": 0.012
      },
      {
        "group": "03 GPT",
        "inputCny": 0.3,
        "outputCny": 1.5,
        "cachedCny": 0.015
      },
      {
        "group": "05 GPT Pro",
        "inputCny": 0.36,
        "outputCny": 1.8,
        "cachedCny": 0.018
      },
      {
        "group": "04 GPT",
        "inputCny": 0.4,
        "outputCny": 2,
        "cachedCny": 0.02
      },
      {
        "group": "04-A GPT官key",
        "inputCny": 1,
        "outputCny": 5,
        "cachedCny": 0.05
      }
    ],
    "rtoc:opus55": [
      {
        "group": "07-A Kiro Free",
        "inputCny": 0.32,
        "outputCny": 1.6,
        "cachedCny": 0.016
      },
      {
        "group": "17 福利claude",
        "inputCny": 0.4,
        "outputCny": 2,
        "cachedCny": 0.02
      },
      {
        "group": "07 Kiro",
        "inputCny": 0.88,
        "outputCny": 4.4,
        "cachedCny": 0.044
      },
      {
        "group": "06 claude",
        "inputCny": 4,
        "outputCny": 20,
        "cachedCny": 0.2
      }
    ],
    "rtoc:sonnet55": [
      {
        "group": "07-A Kiro Free",
        "inputCny": 0.16,
        "outputCny": 0.8,
        "cachedCny": 0.008
      },
      {
        "group": "17 福利claude",
        "inputCny": 0.2,
        "outputCny": 1,
        "cachedCny": 0.01
      },
      {
        "group": "07 Kiro",
        "inputCny": 0.44,
        "outputCny": 2.2,
        "cachedCny": 0.022
      },
      {
        "group": "06 claude",
        "inputCny": 2,
        "outputCny": 10,
        "cachedCny": 0.1
      }
    ],
    "rtoc:gemini4carbon": [
      {
        "group": "08 Gemini",
        "inputCny": 2.4,
        "outputCny": 12,
        "cachedCny": 0.12
      }
    ],
    "rtoc:deepseekv4pro": [
      {
        "group": "09 Deepseek",
        "inputCny": 5.4,
        "outputCny": 16.2,
        "cachedCny": 0.18
      }
    ],
    "rtoc:glm6": [
      {
        "group": "10 GLM",
        "inputCny": 3.2,
        "outputCny": 11.2,
        "cachedCny": 0.8
      }
    ],
    "rtoc:grok47": [
      {
        "group": "11 Grok",
        "inputCny": 0.4,
        "outputCny": 1.2,
        "cachedCny": 0.1
      }
    ]
  },
  "liveEndpointProbes": {
    "openai-batch": {
      "ok": true,
      "status": 401,
      "pingMs": 786
    },
    "openai": {
      "ok": true,
      "status": 401,
      "pingMs": 721
    },
    "azure": {
      "ok": true,
      "status": 301,
      "pingMs": 1400
    },
    "cloudflare": {
      "ok": true,
      "status": 200,
      "pingMs": 713
    },
    "portkey": {
      "ok": true,
      "status": 401,
      "pingMs": 789
    },
    "vultr": {
      "ok": true,
      "status": 403,
      "pingMs": 780
    },
    "openrouter": {
      "ok": true,
      "status": 200,
      "pingMs": 247
    },
    "anthropic-batch": {
      "ok": true,
      "status": 401,
      "pingMs": 776
    },
    "anthropic": {
      "ok": true,
      "status": 401,
      "pingMs": 781
    },
    "bedrock": {
      "ok": true,
      "status": 200,
      "pingMs": 825
    },
    "vertex": {
      "ok": true,
      "status": 200,
      "pingMs": 1909
    },
    "vertex-batch": {
      "ok": true,
      "status": 200,
      "pingMs": 1896
    },
    "aistudio": {
      "ok": true,
      "status": 403,
      "pingMs": 1396
    },
    "vast": {
      "ok": true,
      "status": 200,
      "pingMs": 773
    },
    "runpod": {
      "ok": true,
      "status": 200,
      "pingMs": 852
    },
    "deepinfra": {
      "ok": true,
      "status": 200,
      "pingMs": 950
    },
    "novita": {
      "ok": true,
      "status": 200,
      "pingMs": 1394
    },
    "deepseek": {
      "ok": true,
      "status": 401,
      "pingMs": 953
    },
    "fireworks": {
      "ok": true,
      "status": 401,
      "pingMs": 804
    },
    "together": {
      "ok": true,
      "status": 401,
      "pingMs": 844
    },
    "groq": {
      "ok": true,
      "status": 401,
      "pingMs": 955
    },
    "alibaba": {
      "ok": true,
      "status": 401,
      "pingMs": 1860
    },
    "zai-free": {
      "ok": true,
      "status": 401,
      "pingMs": 1386
    },
    "zai": {
      "ok": true,
      "status": 401,
      "pingMs": 1383
    },
    "xai": {
      "ok": true,
      "status": 401,
      "pingMs": 789
    },
    "topapi": {
      "ok": true,
      "status": 200,
      "pingMs": 420
    },
    "zzshu": {
      "ok": true,
      "status": 200,
      "pingMs": 290
    },
    "heju": {
      "ok": true,
      "status": 200,
      "pingMs": 291
    },
    "hubcore": {
      "ok": true,
      "status": 200,
      "pingMs": 1455
    },
    "sidrune": {
      "ok": true,
      "status": 200,
      "pingMs": 855
    },
    "wukong": {
      "ok": true,
      "status": 200,
      "pingMs": 289
    },
    "wcai": {
      "ok": true,
      "status": 200,
      "pingMs": 287
    },
    "relaycore": {
      "ok": true,
      "status": 200,
      "pingMs": 873
    },
    "codekey": {
      "ok": true,
      "status": 200,
      "pingMs": 797
    },
    "dragon": {
      "ok": true,
      "status": 200,
      "pingMs": 246
    },
    "packy": {
      "ok": false,
      "status": 0,
      "pingMs": null
    },
    "tokenfree": {
      "ok": true,
      "status": 200,
      "pingMs": 1388
    },
    "siliconflow": {
      "ok": true,
      "status": 401,
      "pingMs": 1889
    },
    "bailian": {
      "ok": true,
      "status": 401,
      "pingMs": 1927
    },
    "rtoc": {
      "ok": true,
      "status": 200,
      "pingMs": 1389
    },
    "wuyou": {
      "ok": true,
      "status": 200,
      "pingMs": 820
    },
    "bailian-std": {
      "ok": true,
      "status": 401,
      "pingMs": 2096
    },
    "zhipu-coding": {
      "ok": true,
      "status": 401,
      "pingMs": 1378
    },
    "zhipu-free": {
      "ok": true,
      "status": 401,
      "pingMs": 1376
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
  { id: "relay", labelEn: "Clouds & Routers", labelZh: "中转站" },
  { id: "official", labelEn: "1st-Party & GPU", labelZh: "官方 / 合规云" },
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
    relayModelNames: ["gpt-6.3-astra"],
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
    relayModelNames: ["gpt-6.2-sol"],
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
    relayModelNames: ["claude-opus-5-5", "claude-opus-5"],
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
    relayModelNames: ["claude-sonnet-5-5", "claude-sonnet-5"],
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
    relayModelNames: ["gemini-4-carbon"],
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
    relayModelNames: ["deepseek-v4-pro", "deepseek-chat"],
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
    relayModelNames: ["qwen4-max", "qwen-max"],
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
    relayModelNames: ["glm-6", "glm-5.3", "glm-5.1"],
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
    relayModelNames: ["grok-4.7", "grok-4"],
  },
];

/**
 * EN_PROVIDER_SETS: 100% English-interface, Western-trusted global LLM gateways,
 * 0%-markup inference clouds, hyperscalers, 1st-party APIs, and private VPC GPUs.
 * (Zero Chinese-only WeChat/Alipay relay stations on English pages.)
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
 * ZH_PROVIDER_SETS: PriceAI-grade single unified table combining mainstream API relay stations
 * (with recharge ratios, group multipliers, sibling group counts, and anti-spoofing links)
 * + compliant licensed domestic 9-折 / Alipay channels.
 */
export const ZH_PROVIDER_SETS = {
  gpt63astra: [
    { id: "topapi", stationKey: "topapi", name: "Top API", url: "https://topapi.io", sys: "New API", rechargeText: "7:1 (¥7=1刀)", group: "GPT-Pro特惠【不降智】", tier: "balanced", kind: "relay", inputCny: 2.8, cachedCny: 0.14, outputCny: 14.0, tags: ["个人", "95%缓存透传"], recommended: true, relaySyncKey: "topapi:gpt63astra:GPT-Pro特惠【不降智】" },
    { id: "zzshu", stationKey: "zzshu", name: "ZZShu (智树)", url: "https://zzshu.cc", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "GPT Pro稳定", tier: "enterprise", kind: "relay", inputCny: 2.4, cachedCny: 0.12, outputCny: 12.0, tags: ["多档号池", "含Azure官转"], recommended: true, relaySyncKey: "zzshu:gpt63astra:GPT Pro稳定" },
    { id: "heju", stationKey: "heju", name: "HejuAPI (合聚)", url: "https://www.hejuapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "GPT Pro Max_fast", tier: "enterprise", kind: "relay", inputCny: 3.2, cachedCny: 1.6, outputCny: 16.0, tags: ["高速专线", "高并发"], recommended: true, relaySyncKey: "heju:gpt63astra:GPT Pro Max_fast" },
    { id: "hubcore", name: "HubCore", url: "https://hubcore.cn", sys: "Sub2API", rechargeText: "1:1 (¥1=1刀)", group: "codex-pro-stable", tier: "enterprise", kind: "relay", inputCny: 2.88, cachedCny: 0.29, outputCny: 14.4, tags: ["支持发票", "高稳编码"], recommended: true },
    { id: "sidrune", name: "Sidrune AI", url: "https://cn.sidrune.ai", sys: "Sub2API", rechargeText: "1:1 (¥1=1刀)", group: "gpt-pro-stable", tier: "enterprise", kind: "relay", inputCny: 5.6, cachedCny: 0.56, outputCny: 28.0, tags: ["企业", "支持发票"], recommended: true },
    { id: "wukong", stationKey: "wukong", name: "悟空 AI", url: "https://x.aiwkapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "6.3Astra-狂欢分组", tier: "balanced", kind: "relay", inputCny: 0.8, cachedCny: 0.04, outputCny: 4.0, tags: ["企业", "支持发票"], recommended: true, relaySyncKey: "wukong:gpt63astra:6.3Astra-狂欢分组" },
    { id: "wcai", stationKey: "wcai", name: "WC AI", url: "https://wcapis.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "【GPT 不降智】", tier: "balanced", kind: "relay", inputCny: 0.72, cachedCny: 0.036, outputCny: 3.6, tags: ["均衡轮询池"], relaySyncKey: "wcai:gpt63astra:【GPT 不降智】" },
    { id: "relaycore", name: "RelayCore", url: "https://relaycore.cn", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "codex-plus", tier: "balanced", kind: "relay", inputCny: 0.64, cachedCny: 0.64, outputCny: 3.2, tags: ["常规号池"] },
    { id: "codekey", name: "CodeKey", url: "https://codekey.ai", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "codex-promo", tier: "promo", kind: "relay", inputCny: 0.32, cachedCny: 0.32, outputCny: 1.6, tags: ["特惠池 · 建议先测"], verifyWarn: true },
    { id: "dragon", stationKey: "dragon", name: "DragonAPI", url: "https://newapi.dragon3api.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "gpt-promax", tier: "promo", kind: "relay", inputCny: 0.28, cachedCny: 0.014, outputCny: 1.4, tags: ["可开票", "特惠低倍率"], verifyWarn: true, relaySyncKey: "dragon:gpt63astra:gpt-promax" },
    { id: "packy", name: "PackyCode", url: "https://www.packyapi.com", sys: "老牌官转", rechargeText: "5:1 (折合7折)", group: "azure-officially", tier: "official", kind: "relay", inputCny: 40.0, cachedCny: 4.0, outputCny: 200.0, tags: ["Azure 企业直连"] },
    { id: "vultr", name: "自建独享网关 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "独享 VPS", rechargeText: "新号送 $300 赠金", group: "New-API 零抽成反代", tier: "official", kind: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, tags: ["原生纯净 IP", "送 $300"], affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { id: "openrouter", name: "OpenRouter", url: "https://openrouter.ai", sys: "全球聚合", rechargeText: "支付宝 (+5.5%费)", group: "alipay-global", tier: "official", kind: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, feePct: 5.5, tags: ["支付宝免美卡"], officialBrand: true },
    { id: "openai", name: "OpenAI 官方直连", url: "https://platform.openai.com", sys: "官方 API", rechargeText: "1:7 美元基准", group: "official-api", tier: "official", kind: "official", inputCny: 56.0, cachedCny: 2.8, outputCny: 280.0, tags: ["95%缓存折扣"], officialBrand: true },
  ],
  gpt62sol: [
    { id: "wukong", stationKey: "wukong", name: "悟空 AI", url: "https://x.aiwkapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "gpt-企业分组", tier: "enterprise", kind: "relay", inputCny: 0.6, cachedCny: 0.03, outputCny: 3.0, tags: ["企业", "支持发票"], recommended: true, relaySyncKey: "wukong:gpt62sol:gpt-企业分组" },
    { id: "zzshu", stationKey: "zzshu", name: "ZZShu (智树)", url: "https://zzshu.cc", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "GPT Pro稳定", tier: "enterprise", kind: "relay", inputCny: 0.6, cachedCny: 0.03, outputCny: 3.0, tags: ["多档号池"], recommended: true, relaySyncKey: "zzshu:gpt62sol:GPT Pro稳定" },
    { id: "heju", stationKey: "heju", name: "HejuAPI (合聚)", url: "https://www.hejuapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "GPT Pro Max_fast", tier: "enterprise", kind: "relay", inputCny: 0.8, cachedCny: 0.4, outputCny: 4.0, tags: ["低延迟高速"], recommended: true, relaySyncKey: "heju:gpt62sol:GPT Pro Max_fast" },
    { id: "topapi", stationKey: "topapi", name: "Top API", url: "https://topapi.io", sys: "New API", rechargeText: "7:1 (¥7=1刀)", group: "codex特惠【不降智】", tier: "balanced", kind: "relay", inputCny: 0.28, cachedCny: 0.014, outputCny: 1.4, tags: ["95%缓存透传"], recommended: true, relaySyncKey: "topapi:gpt62sol:codex特惠【不降智】" },
    { id: "wcai", stationKey: "wcai", name: "WC AI", url: "https://wcapis.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "【GPT 不降智】", tier: "balanced", kind: "relay", inputCny: 0.18, cachedCny: 0.01, outputCny: 0.9, tags: ["均衡轮询池"], relaySyncKey: "wcai:gpt62sol:【GPT 不降智】" },
    { id: "sidrune", name: "Sidrune AI", url: "https://cn.sidrune.ai", sys: "Sub2API", rechargeText: "1:1 (¥1=1刀)", group: "gpt-azure-direct", tier: "official", kind: "relay", inputCny: 5.0, cachedCny: 0.5, outputCny: 25.0, tags: ["企业", "支持发票"], recommended: true },
    { id: "dragon", stationKey: "dragon", name: "DragonAPI", url: "https://newapi.dragon3api.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "gpt-promax", tier: "promo", kind: "relay", inputCny: 0.07, cachedCny: 0.004, outputCny: 0.35, tags: ["可开票", "特惠池"], verifyWarn: true, relaySyncKey: "dragon:gpt62sol:gpt-promax" },
    { id: "packy", name: "PackyCode", url: "https://www.packyapi.com", sys: "老牌官转", rechargeText: "5:1 (折合7折)", group: "azure-officially", tier: "official", kind: "relay", inputCny: 10.0, cachedCny: 1.0, outputCny: 50.0, tags: ["Azure 官转"] },
    { id: "vultr", name: "自建独享网关 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "独享 VPS", rechargeText: "新号送 $300 赠金", group: "New-API 零抽成", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, tags: ["送 $300 赠金"], affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { id: "openai", name: "OpenAI 官方直连", url: "https://platform.openai.com", sys: "官方 API", rechargeText: "1:7 美元基准", group: "official-api", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, tags: ["90%缓存折扣"], officialBrand: true },
  ],
  opus55: [
    { id: "wukong", stationKey: "wukong", name: "悟空 AI", url: "https://x.aiwkapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "claude-满血", tier: "enterprise", kind: "relay", inputCny: 3.0, cachedCny: 0.15, outputCny: 15.0, tags: ["企业", "支持发票"], recommended: true, relaySyncKey: "wukong:opus55:claude-满血" },
    { id: "heju", stationKey: "heju", name: "HejuAPI (合聚)", url: "https://www.hejuapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "Claude Max", tier: "enterprise", kind: "relay", inputCny: 5.2, cachedCny: 0.26, outputCny: 26.0, tags: ["Max 号池", "95%缓存"], recommended: true, relaySyncKey: "heju:opus55:Claude Max" },
    { id: "tokenfree", name: "TokenFree", url: "https://tokenfree.dev", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "cc-max-clean", tier: "enterprise", kind: "relay", inputCny: 5.6, cachedCny: 0.56, outputCny: 28.0, tags: ["Claude Code 常用"], recommended: true },
    { id: "topapi", stationKey: "topapi", name: "Top API", url: "https://topapi.io", sys: "New API", rechargeText: "7:1 (¥7=1刀)", group: "CC企业级", tier: "enterprise", kind: "relay", inputCny: 8.4, cachedCny: 0.42, outputCny: 42.0, tags: ["企业池", "缓存透传"], recommended: true, relaySyncKey: "topapi:opus55:CC企业级" },
    { id: "zzshu", stationKey: "zzshu", name: "ZZShu (智树)", url: "https://zzshu.cc", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "Claude-AWS Bedrock", tier: "official", kind: "relay", inputCny: 11.6, cachedCny: 0.58, outputCny: 58.0, tags: ["AWS Bedrock 线路"], recommended: true, relaySyncKey: "zzshu:opus55:Claude-AWS Bedrock" },
    { id: "wcai", stationKey: "wcai", name: "WC AI", url: "https://wcapis.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "【CC-Kiro】", tier: "balanced", kind: "relay", inputCny: 1.0, cachedCny: 0.05, outputCny: 5.0, tags: ["均衡 Kiro 池"], relaySyncKey: "wcai:opus55:【CC-Kiro】" },
    { id: "dragon", stationKey: "dragon", name: "DragonAPI", url: "https://newapi.dragon3api.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "claude-kiro", tier: "promo", kind: "relay", inputCny: 0.4, cachedCny: 0.02, outputCny: 2.0, tags: ["可开票", "特惠 Kiro"], verifyWarn: true, relaySyncKey: "dragon:opus55:claude-kiro" },
    { id: "relaycore", name: "RelayCore", url: "https://relaycore.cn", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "claude-kiro", tier: "promo", kind: "relay", inputCny: 0.24, cachedCny: 0.24, outputCny: 1.2, tags: ["特惠池 · 先验指纹"], verifyWarn: true },
    { id: "openrouter", name: "OpenRouter (支付宝)", url: "https://openrouter.ai", sys: "全球聚合", rechargeText: "支付宝 (+5.5%费)", group: "alipay-anthropic", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, feePct: 5.5, tags: ["国内免封号 · 支付宝"], officialBrand: true },
    { id: "vultr", name: "自建纯净反代 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "独享 VPS", rechargeText: "新号送 $300 赠金", group: "固定海外纯净 IP", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, tags: ["防封号 IP", "送 $300"], affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { id: "anthropic", name: "Anthropic 官方直连", url: "https://console.anthropic.com", sys: "官方 API", rechargeText: "1:7 美元基准", group: "official-api", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, tags: ["90%缓存折扣"], officialBrand: true },
  ],
  sonnet55: [
    { id: "wukong", stationKey: "wukong", name: "悟空 AI", url: "https://x.aiwkapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "claude-满血0注入", tier: "enterprise", kind: "relay", inputCny: 2.0, cachedCny: 0.1, outputCny: 10.0, tags: ["企业", "0注入透传"], recommended: true, relaySyncKey: "wukong:sonnet55:claude-满血0注入" },
    { id: "heju", stationKey: "heju", name: "HejuAPI (合聚)", url: "https://www.hejuapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "Claude Max", tier: "enterprise", kind: "relay", inputCny: 2.6, cachedCny: 0.13, outputCny: 13.0, tags: ["Max 专线"], recommended: true, relaySyncKey: "heju:sonnet55:Claude Max" },
    { id: "topapi", stationKey: "topapi", name: "Top API", url: "https://topapi.io", sys: "New API", rechargeText: "7:1 (¥7=1刀)", group: "CC满血", tier: "enterprise", kind: "relay", inputCny: 2.8, cachedCny: 0.28, outputCny: 14.0, tags: ["90%缓存透传"], recommended: true, relaySyncKey: "topapi:sonnet55:CC满血" },
    { id: "zzshu", stationKey: "zzshu", name: "ZZShu (智树)", url: "https://zzshu.cc", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "Claude-AWS Bedrock", tier: "official", kind: "relay", inputCny: 5.8, cachedCny: 0.29, outputCny: 29.0, tags: ["Bedrock 直连池"], recommended: true, relaySyncKey: "zzshu:sonnet55:Claude-AWS Bedrock" },
    { id: "wcai", stationKey: "wcai", name: "WC AI", url: "https://wcapis.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "【CC-Kiro】", tier: "balanced", kind: "relay", inputCny: 0.5, cachedCny: 0.05, outputCny: 2.5, tags: ["日常编码池"], relaySyncKey: "wcai:sonnet55:【CC-Kiro】" },
    { id: "tokenfree", name: "TokenFree", url: "https://tokenfree.dev", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "cc-kiro-stable", tier: "promo", kind: "relay", inputCny: 0.12, cachedCny: 0.12, outputCny: 0.6, tags: ["特惠池"], verifyWarn: true },
    { id: "openrouter", name: "OpenRouter (支付宝)", url: "https://openrouter.ai", sys: "全球聚合", rechargeText: "支付宝 (+5.5%费)", group: "alipay-anthropic", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, feePct: 5.5, tags: ["国内免封号"], officialBrand: true },
    { id: "vultr", name: "自建纯净反代 (Vultr)", url: "https://www.vultr.com/products/cloud-compute/", sys: "独享 VPS", rechargeText: "新号送 $300 赠金", group: "固定海外纯净 IP", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, tags: ["送 $300 赠金"], affKey: "vultr_gpu", ctaZh: "领 $300 赠金 ↗", officialBrand: true },
    { id: "anthropic", name: "Anthropic 官方直连", url: "https://console.anthropic.com", sys: "官方 API", rechargeText: "1:7 美元基准", group: "official-api", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 1.4, outputCny: 70.0, tags: ["90%缓存折扣"], officialBrand: true },
  ],
  gemini4carbon: [
    { id: "wukong", stationKey: "wukong", name: "悟空 AI", url: "https://x.aiwkapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "Gemini", tier: "enterprise", kind: "relay", inputCny: 2.0, cachedCny: 0.1, outputCny: 10.0, tags: ["企业", "支持发票"], recommended: true, relaySyncKey: "wukong:gemini4carbon:Gemini" },
    { id: "zzshu", stationKey: "zzshu", name: "ZZShu (智树)", url: "https://zzshu.cc", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "Gemini-Ultra", tier: "enterprise", kind: "relay", inputCny: 2.2, cachedCny: 0.11, outputCny: 11.0, tags: ["含 Vertex 官转"], recommended: true, relaySyncKey: "zzshu:gemini4carbon:Gemini-Ultra" },
    { id: "topapi", stationKey: "topapi", name: "Top API", url: "https://topapi.io", sys: "New API", rechargeText: "7:1 (¥7=1刀)", group: "Gemini满血", tier: "enterprise", kind: "relay", inputCny: 4.2, cachedCny: 0.21, outputCny: 21.0, tags: ["长上下文稳定"], recommended: true, relaySyncKey: "topapi:gemini4carbon:Gemini满血" },
    { id: "wcai", stationKey: "wcai", name: "WC AI", url: "https://wcapis.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "【Gemini】", tier: "balanced", kind: "relay", inputCny: 1.8, cachedCny: 0.09, outputCny: 9.0, tags: ["均衡池"], relaySyncKey: "wcai:gemini4carbon:【Gemini】" },
    { id: "dragon", stationKey: "dragon", name: "DragonAPI", url: "https://newapi.dragon3api.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "gemini", tier: "promo", kind: "relay", inputCny: 1.4, cachedCny: 0.07, outputCny: 7.0, tags: ["可开票", "特惠池"], verifyWarn: true, relaySyncKey: "dragon:gemini4carbon:gemini" },
    { id: "aistudio", name: "Google AI Studio", url: "https://aistudio.google.com", sys: "官方 API", rechargeText: "含免费开发额度", group: "official-openai-compat", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, tags: ["免费额度 + 90%缓存"], officialBrand: true },
    { id: "openrouter", name: "OpenRouter (支付宝)", url: "https://openrouter.ai", sys: "全球聚合", rechargeText: "支付宝 (+5.5%费)", group: "alipay-google", tier: "official", kind: "official", inputCny: 28.0, cachedCny: 2.8, outputCny: 140.0, feePct: 5.5, tags: ["国内直连"], officialBrand: true },
  ],
  deepseekv4pro: [
    { id: "siliconflow", name: "硅基流动 SiliconFlow", url: "https://cloud.siliconflow.cn/models", sys: "国内合规云", rechargeText: "新号送 ¥16 代金券", group: "cn-licensed-direct", tier: "official", kind: "official", inputCny: 4.0, cachedCny: 0.8, outputCny: 12.0, tags: ["企业专票", "送 ¥16"], recommended: true, affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { id: "bailian", name: "阿里云百炼 (官方 9 折)", url: "https://bailian.console.aliyun.com/", sys: "阿里云官方", rechargeText: "大使专属 9 折券", group: "official-bailian", tier: "official", kind: "official", inputCny: 4.05, cachedCny: 0.81, outputCny: 12.15, tags: ["企业专票", "百炼 9折"], recommended: true, affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { id: "wukong", stationKey: "wukong", name: "悟空 AI", url: "https://x.aiwkapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "官转-deepseek", tier: "enterprise", kind: "relay", inputCny: 1.71, cachedCny: 0.06, outputCny: 5.13, tags: ["企业", "支持发票"], recommended: true, relaySyncKey: "wukong:deepseekv4pro:官转-deepseek" },
    { id: "rtoc", stationKey: "rtoc", name: "RTOC AI", url: "https://ai.rtoc.cc", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "09 Deepseek", tier: "enterprise", kind: "relay", inputCny: 2.7, cachedCny: 0.2, outputCny: 8.1, tags: ["云赠金折扣池"], recommended: true, relaySyncKey: "rtoc:deepseekv4pro:09 Deepseek" },
    { id: "zzshu", stationKey: "zzshu", name: "ZZShu (智树)", url: "https://zzshu.cc", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "DeepSeek官K", tier: "enterprise", kind: "relay", inputCny: 3.6, cachedCny: 0.12, outputCny: 10.8, tags: ["官Key通道"], relaySyncKey: "zzshu:deepseekv4pro:DeepSeek官K" },
    { id: "dragon", stationKey: "dragon", name: "DragonAPI", url: "https://newapi.dragon3api.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "国模", tier: "balanced", kind: "relay", inputCny: 1.35, cachedCny: 0.05, outputCny: 4.05, tags: ["可开票"], relaySyncKey: "dragon:deepseekv4pro:国模" },
    { id: "wuyou", name: "Wuyou AI", url: "https://wuyouai.online", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "deepseek-value", tier: "promo", kind: "relay", inputCny: 0.264, cachedCny: 0.264, outputCny: 0.792, tags: ["特惠池 · 防蒸馏"], verifyWarn: true },
    { id: "deepseek", name: "DeepSeek 官方开放平台", url: "https://platform.deepseek.com", sys: "官方 API", rechargeText: "支付宝 / 微信直充", group: "official-api", tier: "official", kind: "official", inputCny: 4.5, cachedCny: 0.6, outputCny: 13.5, tags: ["86%硬盘缓存"], officialBrand: true },
  ],
  qwen4max: [
    { id: "bailian", name: "阿里云百炼 (官方 9 折)", url: "https://bailian.console.aliyun.com/", sys: "阿里云官方", rechargeText: "大使 9折 + 百万体验金", group: "official-dashscope", tier: "official", kind: "official", inputCny: 9.0, cachedCny: 1.8, outputCny: 27.0, tags: ["企业专票", "官方主力"], recommended: true, affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
    { id: "siliconflow", name: "硅基流动 (Qwen 4 35B)", url: "https://cloud.siliconflow.cn/models", sys: "国内合规云", rechargeText: "注册送 ¥16 代金券", group: "cn-open-weights", tier: "official", kind: "official", inputCny: 2.45, cachedCny: 0.85, outputCny: 7.7, tags: ["企业专票", "高性价比"], recommended: true, affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { id: "wukong", stationKey: "wukong", name: "悟空 AI", url: "https://x.aiwkapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "国模之光", tier: "balanced", kind: "relay", inputCny: 1.2, cachedCny: 0.06, outputCny: 3.6, tags: ["企业", "支持发票"], recommended: true, relaySyncKey: "wukong:qwen4max:国模之光" },
    { id: "packy", name: "PackyCode (百炼池)", url: "https://www.packyapi.com", sys: "老牌官转", rechargeText: "3.5:1 (折合5折)", group: "bailian", tier: "enterprise", kind: "relay", inputCny: 5.0, cachedCny: 1.0, outputCny: 15.0, tags: ["百炼折扣组"], recommended: true },
    { id: "rtoc", name: "RTOC AI", url: "https://ai.rtoc.cc", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "qwen-enterprise", tier: "enterprise", kind: "relay", inputCny: 6.0, cachedCny: 2.0, outputCny: 18.0, tags: ["企业云赠金池"] },
    { id: "relaycore", name: "RelayCore", url: "https://relaycore.cn", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "cn-stable", tier: "balanced", kind: "relay", inputCny: 3.9, cachedCny: 3.9, outputCny: 11.7, tags: ["常规均衡"] },
    { id: "bailian-std", name: "阿里云百炼 (标准原价)", url: "https://bailian.console.aliyun.com/", sys: "官方基准", rechargeText: "支付宝 / 对公直充", group: "dashscope-standard", tier: "official", kind: "official", inputCny: 10.0, cachedCny: 2.0, outputCny: 30.0, tags: ["官方原价基准"], officialBrand: true },
  ],
  glm6: [
    { id: "zhipu-coding", name: "智谱开放平台 (Coding 9折)", url: "https://www.bigmodel.cn/glm-coding", sys: "智谱官方", rechargeText: "拼好模专属立减 10%", group: "official-glm-coding", tier: "official", kind: "official", inputCny: 6.3, cachedCny: 1.26, outputCny: 18.9, tags: ["企业专票", "立减 10%"], recommended: true, affKey: "zhipu_coding", ctaZh: "9折订套餐 ↗", officialBrand: true },
    { id: "zhipu-free", name: "智谱开放平台 (Flash 免费)", url: "https://open.bigmodel.cn/", sys: "智谱官方", rechargeText: "免费 + 送 2000万", group: "glm-6-flash-free", tier: "promo", kind: "official", inputCny: 0.0, cachedCny: 0.0, outputCny: 0.0, tags: ["永久免费层", "送2000万"], recommended: true, affKey: "zhipu_bigmodel", ctaZh: "领 2000万 ↗", officialBrand: true },
    { id: "siliconflow", name: "硅基流动 (GLM-6 开源版)", url: "https://cloud.siliconflow.cn/models", sys: "国内合规云", rechargeText: "注册送 ¥16 代金券", group: "cn-licensed-direct", tier: "official", kind: "official", inputCny: 1.96, cachedCny: 0.7, outputCny: 6.16, tags: ["企业专票", "送 ¥16"], recommended: true, affKey: "siliconflow", ctaZh: "领 ¥16 额度 ↗", officialBrand: true },
    { id: "zzshu", stationKey: "zzshu", name: "ZZShu (智树)", url: "https://zzshu.cc", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "Glm官K", tier: "enterprise", kind: "relay", inputCny: 2.8, cachedCny: 0.56, outputCny: 8.4, tags: ["官Key折扣池"], recommended: true, relaySyncKey: "zzshu:glm6:Glm官K" },
    { id: "dragon", stationKey: "dragon", name: "DragonAPI", url: "https://newapi.dragon3api.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "国模", tier: "balanced", kind: "relay", inputCny: 1.05, cachedCny: 0.21, outputCny: 3.15, tags: ["可开票", "国模池"], relaySyncKey: "dragon:glm6:国模" },
    { id: "wcai", stationKey: "wcai", name: "WC AI", url: "https://wcapis.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "【GLM组】", tier: "promo", kind: "relay", inputCny: 0.63, cachedCny: 0.13, outputCny: 1.89, tags: ["特惠中转"], verifyWarn: true, relaySyncKey: "wcai:glm6:【GLM组】" },
    { id: "bailian", name: "阿里云百炼 (GLM 托管 9折)", url: "https://bailian.console.aliyun.com/", sys: "阿里云官方", rechargeText: "百炼通用 9 折", group: "bailian-glm", tier: "official", kind: "official", inputCny: 6.3, cachedCny: 1.26, outputCny: 18.9, tags: ["企业专票"], affKey: "aliyun_bailian", ctaZh: "领 9 折券 ↗", officialBrand: true },
  ],
  grok47: [
    { id: "wukong", stationKey: "wukong", name: "悟空 AI", url: "https://x.aiwkapi.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "Grok", tier: "enterprise", kind: "relay", inputCny: 0.4, cachedCny: 0.1, outputCny: 1.2, tags: ["企业", "支持发票"], recommended: true, relaySyncKey: "wukong:grok47:Grok" },
    { id: "zzshu", stationKey: "zzshu", name: "ZZShu (智树)", url: "https://zzshu.cc", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "Grok Heavy", tier: "enterprise", kind: "relay", inputCny: 0.5, cachedCny: 0.125, outputCny: 1.5, tags: ["高稳号池"], recommended: true, relaySyncKey: "zzshu:grok47:Grok Heavy" },
    { id: "topapi", stationKey: "topapi", name: "Top API", url: "https://topapi.io", sys: "New API", rechargeText: "7:1 (¥7=1刀)", group: "Grok满血", tier: "enterprise", kind: "relay", inputCny: 0.7, cachedCny: 0.175, outputCny: 2.1, tags: ["满血不截断"], recommended: true, relaySyncKey: "topapi:grok47:Grok满血" },
    { id: "wcai", stationKey: "wcai", name: "WC AI", url: "https://wcapis.com", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "【Grok - Heavy】", tier: "balanced", kind: "relay", inputCny: 0.28, cachedCny: 0.07, outputCny: 0.84, tags: ["均衡池"], relaySyncKey: "wcai:grok47:【Grok - Heavy】" },
    { id: "wuyou", name: "Wuyou AI", url: "https://wuyouai.online", sys: "New API", rechargeText: "1:1 (¥1=1刀)", group: "grok-promo", tier: "promo", kind: "relay", inputCny: 0.06, cachedCny: 0.06, outputCny: 0.18, tags: ["特惠池 · 先验真"], verifyWarn: true },
    { id: "openrouter", name: "OpenRouter (支付宝)", url: "https://openrouter.ai", sys: "全球聚合", rechargeText: "支付宝 (+5.5%费)", group: "alipay-xai", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, feePct: 5.5, tags: ["支付宝免绑卡"], officialBrand: true },
    { id: "xai", name: "xAI 官方直连", url: "https://console.x.ai", sys: "官方 API", rechargeText: "1:7 美元基准", group: "official-api", tier: "official", kind: "official", inputCny: 14.0, cachedCny: 3.5, outputCny: 42.0, tags: ["75%缓存折扣"], officialBrand: true },
  ],
};

export const PRICING_COPY = {
  en: {
    lowest: "Lowest",
    empty: "—",
    rowDetailsBtn: "Groups",
    rowTestBtn: "Verify ↗",
    testHref: (id) => `/?model=${encodeURIComponent(id)}#test-tool`,
    searchPlaceholder: "Search gateway, cloud, or perk (e.g. Bedrock, DeepInfra, 0% Markup, $300)...",
    noMatch: "No channels match this filter. Switch to 'All Channels' or clear the search input.",
    tiers: {
      promo: "Promo",
      balanced: "Balanced",
      enterprise: "Preferred",
      official: "Official",
    },
    sorts: {
      recommended: "Recommended (Verified First)",
      bill: "Lowest Monthly Bill",
      price: "Lowest Input Rate",
      official: "Official & High-Stability First",
    },
  },
  zh: {
    lowest: "最低",
    empty: "—",
    rowDetailsBtn: "分组",
    rowTestBtn: "测真伪",
    testHref: (id) => `/zh?model=${encodeURIComponent(id)}#test-tool`,
    searchPlaceholder: "搜索中转站、分组或标签（如 智树、Top API、支持发票、百炼9折、支付宝）...",
    noMatch: "当前筛选下暂无匹配渠道，切回「全部渠道」或清空搜索框即可查看。",
    tiers: {
      promo: "特惠",
      balanced: "均衡",
      enterprise: "优选",
      official: "官方",
    },
    sorts: {
      recommended: "综合推荐（实测高稳优先）",
      bill: "最低月账单优先",
      price: "最低输入单价优先",
      official: "官方与合规直连优先",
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
  const seg1 = telemetry.isReachable ? "is-ok" : "is-warn";
  const seg2 = telemetry.hasPublicApiSync ? "is-ok" : "is-neutral";
  const seg3 = telemetry.hasCacheDiscount ? "is-ok" : "is-neutral";
  const seg4 = telemetry.isDirectOrEnterprise ? "is-ok" : "is-warn";
  const pingPart = telemetry.pingMs ? ` (${telemetry.pingMs}ms)` : "";
  const tip =
    locale === "zh"
      ? `4项客观核验：①网关HTTPS握手${telemetry.isReachable ? `在线${pingPart}` : "待自测"} · ②${telemetry.hasPublicApiSync ? "公开定价接口已核验" : "页面公开报价"} · ③${telemetry.hasCacheDiscount ? "支持提示词缓存折扣" : "无额外缓存折扣"} · ④架构档位：${telemetry.archLabel}（流式吐字与模型指纹请用自有Key实测）`
      : `4-point check: 1.Live HTTPS handshake ${telemetry.isReachable ? `online${pingPart}` : "unverified"} · 2.Public pricing verified · 3.${telemetry.hasCacheDiscount ? "Prompt cache discount supported" : "Flat token billing"} · 4.Routing tier: ${telemetry.archLabel}`;
  return `<span class="hv-vcheck-strip" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}"><i class="hv-vseg ${seg1}"></i><i class="hv-vseg ${seg2}"></i><i class="hv-vseg ${seg3}"></i><i class="hv-vseg ${seg4}"></i></span>`;
}

export function getRowTelemetry(row, locale = "zh", rates = null) {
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
    Boolean(row.officialBrand) || /发票|专票|企业|SOC2|HIPAA|Enterprise/i.test(tagStr);
  const hasPublicApiSync = Boolean(row.relaySyncKey || row.kind === "official" || row.officialBrand);
  const hasCacheDiscount = rates
    ? rates.cached < rates.input * 0.98 && rates.input > 0
    : (row.cachedUsd ?? row.cachedCny ?? 0) < (row.inputUsd ?? row.inputCny ?? 1) * 0.98;

  let archLabel = "";
  let archTone = "slate";
  let isDirectOrEnterprise = false;

  if (locale === "zh") {
    if (row.kind === "official") {
      archLabel = "官方直连";
      archTone = "emerald";
      isDirectOrEnterprise = true;
    } else if (/Bedrock|Azure|Vertex|官转|官K|官key/i.test(tagStr)) {
      archLabel = "云官转池";
      archTone = "emerald";
      isDirectOrEnterprise = true;
    } else if (row.verifyWarn || row.tier === "promo") {
      archLabel = "特惠待验";
      archTone = "amber";
      isDirectOrEnterprise = false;
    } else {
      archLabel = "共享号池";
      archTone = "slate";
      isDirectOrEnterprise = false;
    }
  } else {
    const sys = row.sys || "";
    if (/Dedicated GPU|Enterprise GPU|Private VPC/i.test(sys)) {
      archLabel = "Private VPC";
      archTone = "emerald";
      isDirectOrEnterprise = true;
    } else if (/Hyperscaler/i.test(sys)) {
      archLabel = "Hyperscaler";
      archTone = "emerald";
      isDirectOrEnterprise = true;
    } else if (/0%-Fee|Serverless|LPU/i.test(sys)) {
      archLabel = "0%-Fee Cloud";
      archTone = "emerald";
      isDirectOrEnterprise = true;
    } else if (/Async/i.test(sys)) {
      archLabel = "Batch 50%";
      archTone = "emerald";
      isDirectOrEnterprise = true;
    } else if (/Router|Proxy/i.test(sys)) {
      archLabel = "Router / BYOK";
      archTone = "slate";
      isDirectOrEnterprise = true;
    } else {
      archLabel = "1st-Party SLA";
      archTone = "emerald";
      isDirectOrEnterprise = true;
    }
  }

  return {
    isReachable,
    statusLabel,
    pingMs,
    pingLabel,
    archLabel,
    archTone,
    isDirectOrEnterprise,
    hasPublicApiSync,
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

/**
 * Pure deterministic renderer for the single unified PriceAI-style table.
 */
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
  const relayOverrides = PRICE_SYNC_META.liveRelayOverridesCny || {};
  const siblingGroupsMap = PRICE_SYNC_META.stationSiblingGroups || {};

  const officialInUsd = override?.inputUsd ?? model.officialInUsd;
  const officialOutUsd = override?.outputUsd ?? model.officialOutUsd;
  const officialInVal = currency === "USD" ? officialInUsd : model.officialInCny;
  const officialOutVal = currency === "USD" ? officialOutUsd : model.officialOutCny;

  const volume = VOLUME_PRESETS.find((v) => v.id === volumeId) || VOLUME_PRESETS[1];
  const cachePreset = CACHE_PRESETS.find((p) => p.id === Number(cacheId)) || CACHE_PRESETS[1];
  const q = String(search || "").trim().toLowerCase();

  const rawRows = (dataset[model.key] || []).map((row, index) => {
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
    } else if (override && (row.group === "official-api" || row.group === "global-router")) {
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
    const siblings = adjustedRow.stationKey
      ? siblingGroupsMap[`${adjustedRow.stationKey}:${model.key}`] || []
      : [];
    const telemetry = getRowTelemetry(adjustedRow, locale, rates);
    return { row: adjustedRow, rates, monthlyBill, effMult, siblings, telemetry, index };
  });

  const kindFiltered =
    kind === "relay" || kind === "official"
      ? rawRows.filter(({ row }) => (row.kind || "relay") === kind)
      : rawRows;

  const procFiltered = invoiceOnly
    ? kindFiltered.filter(({ row, telemetry }) =>
        locale === "zh" ? telemetry.hasInvoice : row.kind === "official" || telemetry.hasInvoice
      )
    : kindFiltered;

  const filtered = q
    ? procFiltered.filter(({ row }) => {
        const hay = `${row.name} ${row.sys || ""} ${row.group} ${(row.tags || []).join(" ")} ${row.rechargeText || ""}`.toLowerCase();
        return hay.includes(q);
      })
    : procFiltered;

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "recommended") {
      // PriceAI style: curated/verified non-bait channels first, promo bait pools below
      const aRank = a.row.recommended ? 0 : a.row.verifyWarn ? 2 : 1;
      const bRank = b.row.recommended ? 0 : b.row.verifyWarn ? 2 : 1;
      if (aRank !== bRank) return aRank - bRank;
      return a.monthlyBill - b.monthlyBill || a.index - b.index;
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
  const minMult = Math.min(...baseForMin.filter((x) => x.effMult > 0).map((x) => x.effMult));

  const placement = locale === "en" ? "pricing_en_table" : "pricing_zh_table";
  const billUnit = locale === "zh" ? "/月" : "/mo";

  const rowsHtml = sorted.length
    ? sorted
        .map(({ row, rates, monthlyBill, effMult, siblings, telemetry }) => {
          const isMinIn = rates.input === minInput;
          const isMinBill = monthlyBill === minBill;
          const tierLabel = c.tiers[row.tier] || "均衡";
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
                `<span class="pt-meta-tag ${/发票|专票|9折|立减|送|Free|\$300|0%/i.test(t) ? "is-perk" : ""}">${escapeHtml(t)}</span>`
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
          let siblingLine = "";
          if (siblings.length > 1) {
            const minSib = siblings[0];
            const maxSib = siblings[siblings.length - 1];
            const minM = formatMultiplierVsOfficial(minSib.inputCny / FX_CNY_PER_USD, officialInUsd);
            const maxM = formatMultiplierVsOfficial(maxSib.inputCny / FX_CNY_PER_USD, officialInUsd);
            const cacheSuffix = hasCache ? (locale === "zh" ? ` · 缓存省${cachePct}%` : ` · -${cachePct}% cache`) : "";
            siblingLine = `<div class="pt-sub-line">${locale === "zh" ? `区间 ${minM}–${maxM} · 共 ${siblings.length} 组${cacheSuffix} >` : `Spread ${minM}–${maxM} · ${siblings.length} groups${cacheSuffix} >`}</div>`;
          } else {
            siblingLine = `<div class="pt-sub-line">${escapeHtml(row.rechargeText || "1:1")}${hasCache ? (locale === "zh" ? ` · 缓存省${cachePct}%` : ` · -${cachePct}% cache`) : ""}</div>`;
          }

          const pulseHtml = renderVerificationBarsHtml(telemetry, locale);
          const upCls = telemetry.isReachable ? "hv-up-ok" : "hv-up-warn";
          const spoofCls = `hv-spoof-tag is-${telemetry.archTone}`;

          const rateCellInner =
            rateMode === "discount"
              ? `<span><strong class="hv-disc-main">${escapeHtml(foldLabel)}</strong>${isMinIn ? `<small>${c.lowest}</small>` : ""}</span><span class="pt-out-sub">${multStr} · ${formatMoney(rates.input, currency, locale)}</span>`
              : `<span>${locale === "zh" ? "输入" : "In"} <strong>${formatMoney(rates.input, currency, locale)}</strong>${isMinIn ? `<small>${c.lowest}</small>` : ""}</span><span class="pt-out-sub">${locale === "zh" ? "输出" : "Out"} ${formatMoney(rates.output, currency, locale)}</span>`;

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
            const ctaText = locale === "zh" ? row.ctaZh || "领优惠 ↗" : row.ctaEn || "Claim ↗";
            actionHtml = `<div class="pt-actions"><a class="price-action-btn is-aff" href="${escapeHtml(providerHref)}" target="_blank" rel="sponsored nofollow noopener" data-aff-provider="${escapeHtml(row.affKey)}" data-aff-placement="${placement}">${escapeHtml(ctaText)}</a></div>`;
          } else {
            const drawerBtn = `<button type="button" class="price-action-btn is-ghost" data-open-drawer="${escapeHtml(row.id)}">${c.rowDetailsBtn}</button>`;
            const verifyCls = row.verifyWarn ? "price-action-btn is-warn" : "price-action-btn";
            actionHtml = `<div class="pt-actions">${drawerBtn}<a class="${verifyCls}" href="${escapeHtml(c.testHref(model.label))}">${escapeHtml(c.rowTestBtn)}</a></div>`;
          }

          return `<tr class="pt-row" data-row-id="${escapeHtml(row.id)}">
        <td>
          <div class="pt-station-cell">
            ${providerAvatarHtml(row.name, Boolean(row.officialBrand))}
            <div class="pt-station-info">
              <div class="pt-station-title">
                <a href="${escapeHtml(providerHref)}" target="_blank" rel="${providerRel}"${providerAffAttrs}>${escapeHtml(row.name)}</a>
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
            ${siblingLine}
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
    minMultFormatted: Number.isFinite(minMult) ? `${minMult.toFixed(minMult < 0.05 ? 3 : 2)}x` : "0.04x",
    minInputFormatted: formatMoney(minInput, currency, locale),
    minOutputFormatted: formatMoney(minOutput, currency, locale),
    minBillFormatted: formatMoney(minBill, currency, locale, true),
    officialRefFormatted: `${formatMoney(officialInVal, currency, locale)} / ${formatMoney(officialOutVal, currency, locale)}`,
    updatedDate: PRICE_SYNC_META.updatedDate,
    verifiedGroupsCount: PRICE_SYNC_META.verifiedGroupsCount || 162,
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
    zh: "Anthropic 长程编码与多步 Agent 旗舰，对提示词缓存透传与防降级敏感度最高。",
    en: "Anthropic's flagship long-horizon coding and agent model; highly sensitive to prompt-cache passthrough.",
  },
  gpt63astra: {
    zh: "OpenAI 顶级复杂推理与跨文件重构旗舰，多轮编码工作流高度依赖 95% 缓存命中。",
    en: "OpenAI's top-tier reasoning and repo refactoring flagship ($8/M list input, 95% cached-read discount).",
  },
  gpt62sol: {
    zh: "OpenAI 日常高频编码与工具调用主力，兼顾低首字响应延迟与并发吞吐。",
    en: "OpenAI's everyday coding and tool-calling workhorse balancing fast streaming TTFT and low token cost.",
  },
  sonnet55: {
    zh: "Claude Code 与 IDE 编程日常主力，建议优先挑选无系统提示词注入的纯净分组。",
    en: "Default daily coding model for Claude Code and IDE workflows; prioritize zero-injection passthrough pools.",
  },
  gemini4carbon: {
    zh: "Google 百万上下文多模态推理主力，适合整仓代码检索与超长文档解析。",
    en: "Google's 1M-context multimodal reasoning flagship built for full-repository analysis and long documents.",
  },
  deepseekv4pro: {
    zh: "国产高性价比推理与编码主力，可横向对比国内合规专票云与第三方折扣渠道。",
    en: "High-efficiency open-weight reasoning model across 0%-markup serverless clouds, private GPUs, and relays.",
  },
  qwen4max: {
    zh: "阿里通义旗舰多语言与商业模型，国内直连延迟低，企业生产可直对百炼 9 折通道。",
    en: "Alibaba's flagship multilingual model across official Model Studio, US/EU inference clouds, and relays.",
  },
  glm6: {
    zh: "智谱新一代编码与 Agent 旗舰，官方含免费 Flash 层与 Coding 包月套餐。",
    en: "Z.ai's agentic coding flagship offering an official $0 Flash tier alongside serverless and relay pools.",
  },
  grok47: {
    zh: "xAI 高速长上下文推理模型，第三方中转折扣跨度大，大额使用前建议先测流式稳定性。",
    en: "xAI's fast long-context reasoning model; wide discount spread makes live streaming TTFT verification essential.",
  },
};

function extractDomainLabel(urlStr = "") {
  try {
    return new URL(urlStr).hostname.replace(/^www\./i, "");
  } catch {
    return String(urlStr).replace(/^https?:\/\/(www\.)?/i, "").split("/")[0];
  }
}

/**
 * Deterministic renderer for HvoyAI × PriceAI Leaderboard (/zh/leaderboard & /leaderboard):
 * - selectedKey === "all": 2-column side-by-side multi-model cards with synchronized Price | % Off toggle
 * - selectedKey !== "all": full single-model benchmark table with Token/Cache drift & 1-click live test
 */
export function buildLeaderboardView({
  locale = "zh",
  selectedKey = "all",
  rateMode = "price",
  currency = locale === "en" ? "USD" : "CNY",
  search = "",
} = {}) {
  const c = PRICING_COPY[locale] || PRICING_COPY.en;
  const dataset = locale === "en" ? EN_PROVIDER_SETS : ZH_PROVIDER_SETS;
  const relayOverrides = PRICE_SYNC_META.liveRelayOverridesCny || {};
  const q = String(search || "").trim().toLowerCase();
  const placement = locale === "en" ? "leaderboard_en" : "leaderboard_zh";

  const modelsData = LEADERBOARD_MODEL_KEYS.map((key) => {
    const model = MODEL_CONFIGS.find((m) => m.key === key) || MODEL_CONFIGS[0];
    const override = PRICE_SYNC_META.upstreamPriceOverridesUsd?.[model.key] || null;
    const officialInUsd = override?.inputUsd ?? model.officialInUsd;
    const officialOutUsd = override?.outputUsd ?? model.officialOutUsd;

    const allRows = (dataset[model.key] || []).map((row, idx) => {
      let adjusted = row;
      if (row.relaySyncKey && relayOverrides[row.relaySyncKey]) {
        const lr = relayOverrides[row.relaySyncKey];
        adjusted = {
          ...row,
          inputCny: lr.inputCny,
          cachedCny: lr.cachedCny,
          outputCny: lr.outputCny,
          inputUsd: Number((lr.inputCny / FX_CNY_PER_USD).toFixed(4)),
          cachedUsd: Number((lr.cachedCny / FX_CNY_PER_USD).toFixed(4)),
          outputUsd: Number((lr.outputCny / FX_CNY_PER_USD).toFixed(4)),
        };
      } else if (override && (row.group === "official-api" || row.group === "global-router")) {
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
      const telemetry = getRowTelemetry(adjusted, locale, rates);
      const domain = extractDomainLabel(adjusted.url);
      return { row: adjusted, rates, effMult, telemetry, domain, idx };
    });

    const ranked = [...allRows].sort((a, b) => {
      const aBait = a.row.verifyWarn ? 1 : 0;
      const bBait = b.row.verifyWarn ? 1 : 0;
      if (aBait !== bBait) return aBait - bBait;
      if (locale === "zh") {
        const aBase = a.row.kind === "official" && a.effMult >= 0.99 ? 1 : 0;
        const bBase = b.row.kind === "official" && b.effMult >= 0.99 ? 1 : 0;
        if (aBase !== bBase) return aBase - bBase;
      } else {
        const aAff = a.row.affKey && a.effMult >= 0.99 ? 1 : 0;
        const bAff = b.row.affKey && b.effMult >= 0.99 ? 1 : 0;
        if (aAff !== bAff) return aAff - bAff;
      }
      const aReach = a.telemetry.isReachable ? 0 : 1;
      const bReach = b.telemetry.isReachable ? 0 : 1;
      if (aReach !== bReach) return aReach - bReach;
      const aRec = a.row.recommended ? 0 : 1;
      const bRec = b.row.recommended ? 0 : 1;
      if (aRec !== bRec) return aRec - bRec;
      return a.rates.input - b.rates.input || a.idx - b.idx;
    });

    const filtered = q
      ? ranked.filter(({ row, domain }) => {
          const hay = `${row.name} ${domain} ${row.group} ${row.sys || ""} ${(row.tags || []).join(" ")}`.toLowerCase();
          return hay.includes(q);
        })
      : ranked;

    const onlineCount = allRows.filter((x) => x.telemetry.isReachable).length;
    const positiveInputs = allRows.filter((x) => x.rates.input > 0).map((x) => x.rates.input);
    const minRate = positiveInputs.length ? Math.min(...positiveInputs) : 0;

    return {
      model,
      officialInUsd,
      officialOutUsd,
      allRows: ranked,
      filteredRows: filtered,
      onlineCount,
      minRateFormatted: formatMoney(minRate, currency, locale),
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
          .map(({ row, rates, effMult, telemetry, domain }, i) => {
            const multStr = formatMultiplierVsOfficial(rates.inUsd, active.officialInUsd);
            const foldLabel = formatFoldLabel(effMult, locale);
            const upCls = telemetry.isReachable ? "hv-up-ok" : "hv-up-warn";
            const spoofCls = `hv-spoof-tag is-${telemetry.archTone}`;
            const pulseHtml = renderVerificationBarsHtml(telemetry, locale);

            const hasCache = rates.cached < rates.input * 0.98 && rates.input > 0;
            const cachePct = hasCache ? Math.round((1 - rates.cached / rates.input) * 100) : 0;
            const driftLabel = row.verifyWarn
              ? locale === "zh"
                ? "特惠池 · 先小额测"
                : "Promo pool · test QA"
              : hasCache
                ? locale === "zh"
                  ? `标准计费 · 缓存省${cachePct}%`
                  : `Clean · -${cachePct}% cache`
                : locale === "zh"
                  ? "标准 Token 计费"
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
              rateMode === "discount"
                ? `<span><strong class="hv-disc-main">${escapeHtml(foldLabel)}</strong></span><span class="pt-out-sub">${multStr} · ${formatMoney(rates.input, currency, locale)}</span>`
                : `<span>${locale === "zh" ? "输入" : "In"} <strong>${formatMoney(rates.input, currency, locale)}</strong></span><span class="pt-out-sub">${locale === "zh" ? "输出" : "Out"} ${formatMoney(rates.output, currency, locale)}</span>`;

            const ctaHtml = row.affKey
              ? `<a class="price-action-btn is-aff" href="${escapeHtml(href)}" target="_blank" rel="sponsored nofollow noopener"${affAttrs}>${escapeHtml(locale === "zh" ? row.ctaZh || "领优惠 ↗" : row.ctaEn || "Claim ↗")}</a>`
              : `<a class="price-action-btn ${row.verifyWarn ? "is-warn" : ""}" href="${escapeHtml(testHref)}">${escapeHtml(c.rowTestBtn)}</a>`;

            return `<tr class="pt-row">
              <td class="hv-rank-num">#${i + 1}</td>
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
                  <strong class="pt-mult-num">${multStr}</strong>
                  <span class="pt-group-name">${escapeHtml(row.group)}</span>
                </div>
                <div class="pt-sub-line">${escapeHtml(row.rechargeText || "1:1")}</div>
              </td>
              <td><div class="pt-rate-cell">${rateCell}</div></td>
              <td><span class="${upCls}">${escapeHtml(telemetry.statusLabel)}</span></td>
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
            <h2>${escapeHtml(m.shortLabel)} ${locale === "zh" ? "渠道价格、网关握手与号池架构完整榜" : "Full Global Gateway & Cloud Routing Board"}</h2>
          </div>
        </div>
        <div class="hv-single-actions">
          <a class="pa-btn-soft" href="${pricingHref}">${locale === "zh" ? "按月调用量算总账单 →" : "Monthly Bill Simulator →"}</a>
          <a class="pa-btn-dark" href="${escapeHtml(testHref)}">${locale === "zh" ? `在线测 ${m.label} 真伪 ↗` : `Verify ${m.label} Live ↗`}</a>
        </div>
      </div>
      <p class="hv-single-desc">${escapeHtml(active.brief)} ${locale === "zh" ? `当前共收录 ${active.allRows.length} 个公开渠道（当日 HTTPS 握手在线 ${active.onlineCount}/${active.allRows.length}），最低输入单价 ${active.minRateFormatted}/1M。` : `Comparing ${active.allRows.length} global endpoints (${active.onlineCount}/${active.allRows.length} live HTTPS reachable today, from ${active.minRateFormatted}/1M input).`}</p>
      <section class="price-table-panel">
        <div class="price-table-wrap">
          <table class="price-table is-hv-full">
            <thead>
              <tr>
                <th>#</th>
                <th>${locale === "zh" ? "站点 / 域名" : "Gateway / Domain"}</th>
                <th>${locale === "zh" ? "代表分组与充值规则" : "Tier & Billing Rule"}</th>
                <th><div class="hv-th-wrap"><span>${locale === "zh" ? "单价 (1M)" : "Rate (1M)"}</span>${thToggleHtml}</div></th>
                <th>${locale === "zh" ? "网关状态" : "HTTPS"}</th>
                <th>${locale === "zh" ? "握手耗时" : "Handshake"}</th>
                <th>${locale === "zh" ? "号池架构 · 计费特征" : "Routing Tier & Cache"}</th>
                <th>${locale === "zh" ? "4项核验 / 测速" : "Checks / Verify"}</th>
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
      verifiedGroupsCount: PRICE_SYNC_META.verifiedGroupsCount || 162,
      modelsCount: modelsData.length,
      html,
    };
  }

  // Default 2-column side-by-side overview (HvoyAI signature multi-model board)
  const visibleCards = modelsData.filter((md) => md.filteredRows.length > 0);
  const cardsHtml = visibleCards.length
    ? visibleCards
        .map((md) => {
          const m = md.model;
          const topRows = md.filteredRows.slice(0, 5);
          const rowsHtml = topRows
            .map(({ row, rates, effMult, telemetry }) => {
              const foldLabel = formatFoldLabel(effMult, locale);
              const upCls = telemetry.isReachable ? "hv-up-ok" : "hv-up-warn";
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
                rateMode === "discount"
                  ? `<strong class="hv-disc-main">${escapeHtml(foldLabel)}</strong>`
                  : `<strong class="hv-price-main">${formatMoney(rates.input, currency, locale)}</strong>`;

              return `<tr>
                <td>
                  <div class="hv-card-station">
                    ${providerAvatarHtml(row.name, Boolean(row.officialBrand))}
                    <div class="hv-card-st-copy">
                      <a href="${escapeHtml(href)}" target="_blank" rel="${rel}"${affAttrs}>${escapeHtml(row.name)}</a>
                      <small>${locale === "zh" ? "分组" : "Tier"}: ${escapeHtml(row.group)}</small>
                    </div>
                  </div>
                </td>
                <td class="hv-num-col">${priceOrFold}</td>
                <td class="hv-num-col"><span class="${upCls}">${escapeHtml(telemetry.statusLabel)}</span></td>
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
                <strong>${escapeHtml(m.shortLabel)} ${locale === "zh" ? "渠道与号池对比" : "Global Gateways"}</strong>
                <span class="hv-card-meta">${locale === "zh" ? `官方 ${formatMoney(currency === "USD" ? md.officialInUsd : m.officialInCny, currency, locale)}/M` : `List ${formatMoney(currency === "USD" ? md.officialInUsd : m.officialInCny, currency, locale)}/M`}</span>
              </div>
              <button type="button" class="hv-full-link" data-select-model="${escapeHtml(m.key)}">${locale === "zh" ? "完整榜单 ↗" : "Full Board ↗"}</button>
            </header>
            <p class="hv-card-desc">${escapeHtml(md.brief)}</p>
            <div class="hv-card-statline">
              ${
                locale === "zh"
                  ? `收录 ${md.allRows.length} 家公开渠道 · 网关握手在线 ${md.onlineCount}/${md.allRows.length} · 最低输入 ${md.minRateFormatted}/M`
                  : `${md.allRows.length} global gateways · ${md.onlineCount}/${md.allRows.length} live HTTP reachable · From ${md.minRateFormatted}/M input`
              }
            </div>
            <div class="hv-card-table-wrap">
              <table class="hv-card-table">
                <thead>
                  <tr>
                    <th>${locale === "zh" ? "站点 / 代表分组" : "Gateway / Tier"}</th>
                    <th class="hv-num-col">${thToggleHtml}</th>
                    <th class="hv-num-col">${locale === "zh" ? "网关" : "HTTPS"}</th>
                    <th class="hv-num-col">${locale === "zh" ? "握手" : "Ping"}</th>
                    <th class="hv-num-col">${locale === "zh" ? "号池架构" : "Routing"}</th>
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

  // 10th symmetric onboarding & live-verification card when showing all 9 models without search filter
  const tenthCardHtml =
    !q && visibleCards.length % 2 === 1
      ? `<article class="hv-model-card is-onboard-card">
          <header class="hv-card-head">
            <div class="hv-card-title">
              <strong>${locale === "zh" ? "自有 Key 在线防伪测速 & 渠道免费收录" : "Live Key Anti-Spoofing & Free Gateway Listing"}</strong>
            </div>
            <span class="pa-pill pa-pill-emerald">${locale === "zh" ? "0 费用开放" : "Free Tool"}</span>
          </header>
          <p class="hv-card-desc">${
            locale === "zh"
              ? "公开榜单帮你做首轮初筛，但同一家站点不同时间段的号池负载随时变化。大额充值或写入生产环境前，建议用自有测试 Key 做一次 15 秒实测："
              : "Public snapshots narrow down your shortlist, while upstream pool load shifts throughout the day. Before buying bulk credits, run a 15-second live probe with your own test key:"
          }</p>
          <ul class="hv-onboard-list">
            <li>${locale === "zh" ? "<strong>真假流式（SSE）检测：</strong>识别整包攒完才吐字的反代假流式缓冲，实测真实首字延迟（TTFT）。" : "<strong>Unbuffered SSE TTFT Probe:</strong> Detect buffered fake-streaming proxies and measure true Time to First Token."}</li>
            <li>${locale === "zh" ? "<strong>模型知识指纹核验：</strong>排查用低价轻量模型冒充 Opus 5.5 或 GPT-6.3 Astra 的套壳降级。" : "<strong>Model Fingerprint Check:</strong> Catch silent model downgrades substituting smaller models behind flagship IDs."}</li>
            <li>${locale === "zh" ? "<strong>站长免费提交收录：</strong>提供公开价格页或标准定价接口即可免费纳入每日自动核验名录。" : "<strong>Submit a Relay or Gateway:</strong> Public pricing endpoints are benchmarked and synced daily at zero listing cost."}</li>
          </ul>
          <div class="hv-onboard-actions">
            <a class="pa-btn-dark" href="${locale === "zh" ? "/zh#test-tool" : "/#test-tool"}">${locale === "zh" ? "拿我的 Key 在线测真伪 ↗" : "Test My API Key Live ↗"}</a>
            <button type="button" class="pa-btn-emerald" data-open-submit-modal>${locale === "zh" ? "+ 免费申请收录站点" : "+ Submit Gateway"}</button>
          </div>
        </article>`
      : "";

  return {
    mode: "overview",
    updatedDate: PRICE_SYNC_META.updatedDate,
    verifiedGroupsCount: PRICE_SYNC_META.verifiedGroupsCount || 162,
    modelsCount: modelsData.length,
    html: `<div class="hv-2col-grid">${cardsHtml}${tenthCardHtml}</div>`,
  };
}
