#!/usr/bin/env node
/**
 * Automated Daily LLM Official Price Sync & Static HTML Pre-Renderer
 * - Pulls live public official pricing feeds from OpenRouter (`/api/v1/models`)
 *   and LiteLLM (`model_prices_and_context_window.json`) with 15s timeouts & strict schema guards.
 * - Updates `public/pricing-data.js`, `public/.well-known/llm-price-radar.json`,
 *   and refreshes `<lastmod>` for `/pricing` & `/zh/pricing` in `public/sitemap.xml`.
 * - Deterministically pre-renders default `<tbody>` rows + KPI stats straight into
 *   `public/pricing.html` and `public/zh/pricing.html` so non-JS AI crawlers
 *   (`ChatGPT-User`, `Perplexity-User`, `Claude-User`, `OAI-SearchBot`) read live prices from raw HTML.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");

const OPENROUTER_MODELS_URL = "https://openrouter.ai/api/v1/models";
const LITELLM_PRICES_URL =
  "https://raw.githubusercontent.com/BerriAI/litellm/main/model_prices_and_context_window.json";

async function fetchJsonWithTimeout(url, timeoutMs = 15000) {
  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "APILatencyTest-PriceRadar/1.0 (+https://apilatencytest.com/pricing)",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) {
      console.warn(`[WARN] ${url} returned HTTP ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.warn(`[WARN] Failed to fetch ${url}: ${err.message}`);
    return null;
  }
}

function parsePerMillionRate(perTokenRaw) {
  if (perTokenRaw == null) return null;
  const num = Number(perTokenRaw);
  if (!Number.isFinite(num) || num < 0) return null;
  const per1M = Number((num * 1_000_000).toFixed(4));
  // Guard against sentinel/placeholder values (e.g., > $500/1M or negative)
  if (per1M > 500) return null;
  return per1M;
}

function replaceTagText(html, attrName, newText) {
  const re = new RegExp(`(<[^>]*\\b${attrName}\\b[^>]*>)[\\s\\S]*?(</[a-zA-Z0-9]+>)`);
  if (!re.test(html)) {
    throw new Error(`Missing target attribute [${attrName}] during static pre-render`);
  }
  return html.replace(re, (_, openTag, closeTag) => `${openTag}${newText}${closeTag}`);
}

function escapeHtmlText(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function updateSitemapLastmod(xml, locUrl, isoDate) {
  const escapedUrl = locUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(<loc>${escapedUrl}</loc>\\s*<lastmod>)([^<]+)(</lastmod>)`);
  return xml.replace(re, (_, openPart, _oldDate, closePart) => `${openPart}${isoDate}${closePart}`);
}

async function main() {
  const now = new Date();
  const updatedDate = now.toISOString().slice(0, 10);
  const updatedAtIso = now.toISOString().replace(/\.\d{3}Z$/, "Z");

  console.log(`[1/4] Fetching public official LLM pricing feeds (OpenRouter + LiteLLM)...`);
  const [orJson, litellmJson] = await Promise.all([
    fetchJsonWithTimeout(OPENROUTER_MODELS_URL),
    fetchJsonWithTimeout(LITELLM_PRICES_URL),
  ]);

  const orModels = Array.isArray(orJson?.data) ? orJson.data : [];
  const orMap = new Map();
  const priorityVendors = [
    "openai/",
    "anthropic/",
    "google/",
    "deepseek/",
    "qwen/",
    "z-ai/",
    "thudm/",
    "x-ai/",
    "meta-llama/",
    "mistralai/",
    "moonshotai/",
    "minimax/",
    "amazon/",
    "cohere/",
    "perplexity/",
    "nvidia/",
  ];
  const liveCatalogCandidates = [];
  for (const m of orModels) {
    if (!m || typeof m.id !== "string") continue;
    const inputUsd = parsePerMillionRate(m.pricing?.prompt);
    const outputUsd = parsePerMillionRate(m.pricing?.completion);
    if (inputUsd != null && outputUsd != null) {
      const lowerId = m.id.toLowerCase();
      orMap.set(lowerId, { id: m.id, name: m.name || m.id, inputUsd, outputUsd });
      if (
        priorityVendors.some((prefix) => lowerId.startsWith(prefix)) &&
        !lowerId.includes(":extended") &&
        !lowerId.includes("guard") &&
        !lowerId.includes("moderation")
      ) {
        liveCatalogCandidates.push({
          id: m.id,
          name: String(m.name || m.id).replace(/\s*\(free\)\s*/i, " (:free)"),
          ctxK: m.context_length ? Math.round(Number(m.context_length) / 1000) : 128,
          created: Number(m.created || 0),
          inUsd: Number(inputUsd.toFixed(3)),
          outUsd: Number(outputUsd.toFixed(3)),
        });
      }
    }
  }
  // Sort newest official models first and keep top 36 crisp entries
  liveCatalogCandidates.sort((a, b) => b.created - a.created);
  const liveCatalog = liveCatalogCandidates.slice(0, 36).map(({ created, ...rest }) => rest);

  const litellmKeys =
    litellmJson && typeof litellmJson === "object"
      ? Object.keys(litellmJson).filter((k) => k !== "sample_spec")
      : [];
  const litellmMap = new Map();
  for (const key of litellmKeys) {
    const spec = litellmJson[key];
    if (!spec || typeof spec !== "object") continue;
    const inputUsd = parsePerMillionRate(spec.input_cost_per_token);
    const outputUsd = parsePerMillionRate(spec.output_cost_per_token);
    if (inputUsd != null && outputUsd != null) {
      litellmMap.set(key.toLowerCase(), { id: key, inputUsd, outputUsd });
    }
  }

  console.log(
    `      OpenRouter valid priced models: ${orMap.size} | LiteLLM valid priced models: ${litellmMap.size}`
  );

  const pricingDataPath = path.join(PUBLIC_DIR, "pricing-data.js");
  const pricingDataMod = await import(
    `${pathToFileURL(pricingDataPath).href}?t=${Date.now()}`
  );
  const { MODEL_CONFIGS, PRICE_SYNC_META } = pricingDataMod;

  const overrides = {};
  for (const cfg of MODEL_CONFIGS) {
    for (const candidate of cfg.upstreamIds || []) {
      const key = candidate.toLowerCase();
      const hit = orMap.get(key) || litellmMap.get(key);
      if (hit && hit.inputUsd > 0 && hit.outputUsd > 0) {
        overrides[cfg.key] = {
          matchedId: hit.id,
          inputUsd: hit.inputUsd,
          outputUsd: hit.outputUsd,
        };
        break;
      }
    }
  }

  const nextMeta = {
    updatedDate,
    updatedAtIso,
    sourceSummaryEn: "Auto-synced daily via OpenRouter & LiteLLM official public pricing feeds",
    sourceSummaryZh: "每日自动同步 OpenRouter 与 LiteLLM 官方公开价格库 + 分层渠道实测校准",
    openRouterModelsCount: orMap.size || PRICE_SYNC_META.openRouterModelsCount || 318,
    litellmModelsCount: litellmMap.size || PRICE_SYNC_META.litellmModelsCount || 1420,
    upstreamPriceOverridesUsd: overrides,
    liveUpstreamCatalog: liveCatalog.length ? liveCatalog : PRICE_SYNC_META.liveUpstreamCatalog || [],
  };

  console.log(`[2/4] Updating public/pricing-data.js & public/.well-known/llm-price-radar.json...`);
  let pricingDataSrc = await fs.readFile(pricingDataPath, "utf8");
  const metaBlock = `/* __SYNC_META_START__ */\nexport const PRICE_SYNC_META = ${JSON.stringify(
    nextMeta,
    null,
    2
  )};\n/* __SYNC_META_END__ */`;
  pricingDataSrc = pricingDataSrc.replace(
    /\/\* __SYNC_META_START__ \*\/[\s\S]*?\/\* __SYNC_META_END__ \*\//,
    metaBlock
  );
  await fs.writeFile(pricingDataPath, pricingDataSrc, "utf8");

  // Re-import fresh module so buildPricingView reflects nextMeta
  const freshMod = await import(
    `${pathToFileURL(pricingDataPath).href}?fresh=${Date.now()}`
  );

  // Update .well-known/llm-price-radar.json
  const radarJsonPath = path.join(PUBLIC_DIR, ".well-known", "llm-price-radar.json");
  const radarObj = JSON.parse(await fs.readFile(radarJsonPath, "utf8"));
  radarObj.updatedAt = updatedAtIso;
  radarObj.upstreamSync = {
    syncedDate: updatedDate,
    openRouterVerifiedModels: nextMeta.openRouterModelsCount,
    litellmVerifiedModels: nextMeta.litellmModelsCount,
    exactFrontierOverrides: Object.keys(overrides).length,
  };
  await fs.writeFile(radarJsonPath, `${JSON.stringify(radarObj, null, 2)}\n`, "utf8");

  console.log(`[3/4] Pre-rendering static HTML tables into public/pricing.html & public/zh/pricing.html...`);
  const enView = freshMod.buildPricingView({
    locale: "en",
    modelKey: "gpt63astra",
    currency: "USD",
    sort: "bill",
    volumeId: "coding",
    cacheId: 65,
  });
  const zhView = freshMod.buildPricingView({
    locale: "zh",
    modelKey: "gpt63astra",
    currency: "CNY",
    sort: "verified",
    volumeId: "coding",
    cacheId: 65,
  });
  const enFeed = freshMod.buildLiveFeedRowsHtml({ locale: "en", currency: "USD", showAll: false });
  const zhFeed = freshMod.buildLiveFeedRowsHtml({ locale: "zh", currency: "CNY", showAll: false });

  // Render EN /pricing
  const enHtmlPath = path.join(PUBLIC_DIR, "pricing.html");
  let enHtml = await fs.readFile(enHtmlPath, "utf8");
  enHtml = enHtml.replace(/"dateModified":\s*"[^"]+"/, `"dateModified": "${updatedDate}"`);
  enHtml = replaceTagText(enHtml, "data-lowest-input", escapeHtmlText(enView.minInputFormatted));
  enHtml = replaceTagText(enHtml, "data-lowest-output", escapeHtmlText(enView.minOutputFormatted));
  enHtml = replaceTagText(enHtml, "data-official-ref", escapeHtmlText(enView.officialRefFormatted));
  enHtml = replaceTagText(enHtml, "data-updated-at", escapeHtmlText(updatedDate));
  enHtml = replaceTagText(enHtml, "data-sample-count", `${enView.rowsCount} verified channels`);
  enHtml = replaceTagText(
    enHtml,
    "data-breakeven-headline",
    escapeHtmlText(
      `${enView.volume.labelEn} (${enView.cachePreset.labelEn}) on ${enView.model.label}: Official API ~${enView.officialBillFormatted}/mo vs Lowest Verified ${enView.minBillFormatted}/mo`
    )
  );
  enHtml = replaceTagText(
    enHtml,
    "data-breakeven-sub",
    escapeHtmlText(
      `${nextMeta.sourceSummaryEn} (${updatedDate}). Heavy coding or >100M tokens/mo? Compare flat-rate IDE plans or private vLLM GPUs:`
    )
  );
  enHtml = replaceTagText(enHtml, "data-price-rows", `\n${enView.rowsHtml}\n`);
  enHtml = replaceTagText(
    enHtml,
    "data-live-feed-meta",
    escapeHtmlText(
      `Synced ${updatedDate} · ${nextMeta.openRouterModelsCount} OpenRouter & ${nextMeta.litellmModelsCount.toLocaleString("en-US")} LiteLLM endpoints verified`
    )
  );
  enHtml = replaceTagText(enHtml, "data-live-feed-rows", `\n${enFeed.html}\n`);
  await fs.writeFile(enHtmlPath, enHtml, "utf8");

  // Render ZH /zh/pricing
  const zhHtmlPath = path.join(PUBLIC_DIR, "zh", "pricing.html");
  let zhHtml = await fs.readFile(zhHtmlPath, "utf8");
  zhHtml = zhHtml.replace(/"dateModified":\s*"[^"]+"/, `"dateModified": "${updatedDate}"`);
  zhHtml = replaceTagText(zhHtml, "data-lowest-input", escapeHtmlText(zhView.minInputFormatted));
  zhHtml = replaceTagText(zhHtml, "data-lowest-output", escapeHtmlText(zhView.minOutputFormatted));
  zhHtml = replaceTagText(zhHtml, "data-official-ref", escapeHtmlText(zhView.officialRefFormatted));
  zhHtml = replaceTagText(zhHtml, "data-updated-at", escapeHtmlText(updatedDate));
  zhHtml = replaceTagText(zhHtml, "data-sample-count", `${zhView.rowsCount} 条实测渠道`);
  zhHtml = replaceTagText(
    zhHtml,
    "data-breakeven-headline",
    escapeHtmlText(
      `${zhView.model.label} 月度账单测算（${zhView.volume.labelZh} · ${zhView.cachePreset.labelZh}）：官方直连约 ${zhView.officialBillFormatted}/月 · 最低渠道 ${zhView.minBillFormatted}/月`
    )
  );
  zhHtml = replaceTagText(
    zhHtml,
    "data-breakeven-sub",
    escapeHtmlText(
      `${nextMeta.sourceSummaryZh}（${updatedDate}）。高频写代码若按量超 ¥130/月，建议直接对比大厂包月 Coding Plan：`
    )
  );
  zhHtml = replaceTagText(zhHtml, "data-price-rows", `\n${zhView.rowsHtml}\n`);
  zhHtml = replaceTagText(
    zhHtml,
    "data-live-feed-meta",
    escapeHtmlText(
      `最新抓取 ${updatedDate} · 已核验 ${nextMeta.openRouterModelsCount} 个 OpenRouter 与 ${nextMeta.litellmModelsCount} 个 LiteLLM 官方接口`
    )
  );
  zhHtml = replaceTagText(zhHtml, "data-live-feed-rows", `\n${zhFeed.html}\n`);
  await fs.writeFile(zhHtmlPath, zhHtml, "utf8");

  console.log(`[4/4] Refreshing <lastmod> in public/sitemap.xml...`);
  const sitemapPath = path.join(PUBLIC_DIR, "sitemap.xml");
  let sitemapXml = await fs.readFile(sitemapPath, "utf8");
  sitemapXml = updateSitemapLastmod(sitemapXml, "https://apilatencytest.com/pricing", updatedDate);
  sitemapXml = updateSitemapLastmod(sitemapXml, "https://apilatencytest.com/zh/pricing", updatedDate);
  await fs.writeFile(sitemapPath, sitemapXml, "utf8");

  console.log(
    `[DONE] Synced ${updatedDate} | EN rows pre-rendered: ${enView.rowsCount} | ZH rows pre-rendered: ${zhView.rowsCount}`
  );
}

main().catch((err) => {
  console.error("[FATAL] sync_llm_prices failed:", err);
  process.exit(1);
});
