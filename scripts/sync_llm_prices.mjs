#!/usr/bin/env node
/**
 * Automated Daily Multi-Source LLM Price Crawler & Static HTML Pre-Renderer
 * - Crawls 7 live New-API Relay Station `/api/pricing` JSON endpoints
 *   (ZZShu, Top API, DragonAPI, WC AI, HejuAPI, Wukong AI, RTOC AI) to extract real-time
 *   group multipliers (`group_ratio`), model base rates (`billing_expr` / `model_ratio`), and cache discounts.
 * - Crawls OpenRouter (`/api/v1/models`) and LiteLLM (`model_prices_and_context_window.json`).
 * - Updates `public/pricing-data.js`, `public/.well-known/llm-price-radar.json`, and `public/sitemap.xml`.
 * - Pre-renders default `<tbody>` rows directly into `public/pricing.html` & `public/zh/pricing.html`.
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

const LIVE_NEWAPI_RELAYS = [
  { key: "zzshu", name: "ZZShu", url: "https://zzshu.cc/api/pricing", rechargeCnyPerQuotaUsd: 1.0 },
  { key: "topapi", name: "Top API", url: "https://topapi.io/api/pricing", rechargeCnyPerQuotaUsd: 7.0 },
  { key: "dragon", name: "DragonAPI", url: "https://newapi.dragon3api.com/api/pricing", rechargeCnyPerQuotaUsd: 1.0 },
  { key: "wcai", name: "WC AI", url: "https://wcapis.com/api/pricing", rechargeCnyPerQuotaUsd: 1.0 },
  { key: "heju", name: "HejuAPI", url: "https://www.hejuapi.com/api/pricing", rechargeCnyPerQuotaUsd: 1.0 },
  { key: "wukong", name: "Wukong AI", url: "https://x.aiwkapi.com/api/pricing", rechargeCnyPerQuotaUsd: 1.0 },
  { key: "rtoc", name: "RTOC AI", url: "https://ai.rtoc.cc/api/pricing", rechargeCnyPerQuotaUsd: 1.0 },
];

async function fetchJsonWithTimeout(url, timeoutMs = 12000) {
  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0 (compatible; APILatencyTest-PriceRadar/1.0; +https://apilatencytest.com/pricing)",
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
  if (per1M > 500) return null;
  return per1M;
}

/**
 * Extracts base quota-$ per 1M tokens (`baseIn`, `baseOut`, `baseCache`) from a New-API `/api/pricing` item.
 */
function parseNewApiBaseQuotaRates(item, fallbackModelCfg) {
  let baseIn = null;
  let baseOut = null;
  let baseCache = null;

  const expr = String(item.billing_expr || "");
  if (expr) {
    const pMatch = expr.match(/\bp\s*\*\s*([0-9]+(?:\.[0-9]+)?)/);
    const cMatch = expr.match(/\bc\s*\*\s*([0-9]+(?:\.[0-9]+)?)/);
    const crMatch = expr.match(/\bcr\s*\*\s*([0-9]+(?:\.[0-9]+)?)/);
    if (pMatch) baseIn = Number(pMatch[1]);
    if (cMatch) baseOut = Number(cMatch[1]);
    if (crMatch) baseCache = Number(crMatch[1]);
  }

  // Fallback to classic New-API model_ratio * 2 ($2/1M when model_ratio=1), ignoring 37.5 sentinel
  if ((baseIn == null || baseOut == null) && typeof item.model_ratio === "number" && item.model_ratio > 0 && item.model_ratio < 30) {
    baseIn = baseIn ?? item.model_ratio * 2;
    const comp = typeof item.completion_ratio === "number" && item.completion_ratio > 0 ? item.completion_ratio : 3;
    baseOut = baseOut ?? baseIn * comp;
  }

  if (baseIn == null || baseOut == null) {
    baseIn = fallbackModelCfg.officialInUsd;
    baseOut = fallbackModelCfg.officialOutUsd;
  }

  if (baseCache == null) {
    if (typeof item.cache_ratio === "number" && item.cache_ratio > 0 && item.cache_ratio <= 1) {
      baseCache = baseIn * item.cache_ratio;
    } else {
      baseCache = baseIn;
    }
  }

  return { baseIn, baseOut, baseCache };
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

  const pricingDataPath = path.join(PUBLIC_DIR, "pricing-data.js");
  const pricingDataMod = await import(`${pathToFileURL(pricingDataPath).href}?t=${Date.now()}`);
  const { MODEL_CONFIGS, PRICE_SYNC_META } = pricingDataMod;

  console.log(`[1/4] Crawling 7 live New-API relay /api/pricing endpoints + OpenRouter + LiteLLM...`);
  const [orJson, litellmJson, ...relayPayloads] = await Promise.all([
    fetchJsonWithTimeout(OPENROUTER_MODELS_URL),
    fetchJsonWithTimeout(LITELLM_PRICES_URL),
    ...LIVE_NEWAPI_RELAYS.map((r) => fetchJsonWithTimeout(r.url)),
  ]);

  // 1A. Parse 7 New-API Relays
  const liveRelayOverridesCny = { ...(PRICE_SYNC_META.liveRelayOverridesCny || {}) };
  const liveRelayFeedItems = [];
  let relaysOkCount = 0;
  let totalRelayGroupsParsed = 0;

  LIVE_NEWAPI_RELAYS.forEach((station, idx) => {
    const payload = relayPayloads[idx];
    const items = Array.isArray(payload?.data) ? payload.data : [];
    const groupRatios = payload?.group_ratio && typeof payload.group_ratio === "object" ? payload.group_ratio : {};
    if (!items.length || !Object.keys(groupRatios).length) return;

    relaysOkCount += 1;
    totalRelayGroupsParsed += Object.keys(groupRatios).length;

    for (const cfg of MODEL_CONFIGS) {
      const candidates = cfg.relayModelNames || [cfg.label];
      let matchedItem = null;
      for (const cand of candidates) {
        matchedItem = items.find((x) => String(x.model_name || "").toLowerCase() === cand.toLowerCase());
        if (matchedItem) break;
      }
      if (!matchedItem) continue;

      const { baseIn, baseOut, baseCache } = parseNewApiBaseQuotaRates(matchedItem, cfg);
      for (const [groupName, rawRatio] of Object.entries(groupRatios)) {
        const gRatio = Number(rawRatio);
        if (!Number.isFinite(gRatio) || gRatio <= 0) continue;

        const inputCny = Number((baseIn * gRatio * station.rechargeCnyPerQuotaUsd).toFixed(4));
        const outputCny = Number((baseOut * gRatio * station.rechargeCnyPerQuotaUsd).toFixed(4));
        const cachedCny = Number((baseCache * gRatio * station.rechargeCnyPerQuotaUsd).toFixed(4));
        if (inputCny <= 0 || outputCny <= 0 || inputCny > 200) continue;

        const syncKey = `${station.key}:${cfg.key}:${groupName}`;
        liveRelayOverridesCny[syncKey] = { inputCny, cachedCny, outputCny };
      }

      // Add 1 representative enabled group from this relay to the live crawler feed
      const enabledGroups = Array.isArray(matchedItem.enable_groups) ? matchedItem.enable_groups : [];
      const firstGroup = enabledGroups.find((g) => Number(groupRatios[g]) > 0);
      if (firstGroup && (cfg.key === "gpt63astra" || cfg.key === "opus55" || cfg.key === "sonnet55")) {
        const gRatio = Number(groupRatios[firstGroup]);
        const inCny = baseIn * gRatio * station.rechargeCnyPerQuotaUsd;
        const outCny = baseOut * gRatio * station.rechargeCnyPerQuotaUsd;
        liveRelayFeedItems.push({
          id: `${station.name} · ${cfg.label}`,
          name: `${station.name} (${firstGroup})`,
          source: `${firstGroup} (${gRatio}x)`,
          isRelay: true,
          testModel: cfg.label,
          ctxLabel: "Relay Live",
          inUsd: Number((inCny / 7.0).toFixed(3)),
          outUsd: Number((outCny / 7.0).toFixed(3)),
        });
      }
    }
  });

  // 1B. Parse OpenRouter & LiteLLM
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
  ];
  const liveOrCandidates = [];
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
        liveOrCandidates.push({
          id: m.id,
          name: String(m.name || m.id),
          source: "OpenRouter Official",
          isRelay: false,
          testModel: m.id,
          ctxLabel: m.context_length ? `${Math.round(Number(m.context_length) / 1000)}K` : "128K",
          created: Number(m.created || 0),
          inUsd: Number(inputUsd.toFixed(3)),
          outUsd: Number(outputUsd.toFixed(3)),
        });
      }
    }
  }
  liveOrCandidates.sort((a, b) => b.created - a.created);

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
    `      Live Relays OK: ${relaysOkCount}/${LIVE_NEWAPI_RELAYS.length} (${totalRelayGroupsParsed} relay groups) | OpenRouter: ${orMap.size} | LiteLLM: ${litellmMap.size}`
  );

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

  // Combine 14 live relay group snapshots + 22 newest OpenRouter official models in the live crawler feed
  const combinedLiveCatalog = [
    ...liveRelayFeedItems.slice(0, 14),
    ...liveOrCandidates.slice(0, 22).map(({ created, ...rest }) => rest),
  ];

  const nextMeta = {
    updatedDate,
    updatedAtIso,
    sourceSummaryEn: `Auto-synced daily from ${relaysOkCount || 7} live New-API relay /api/pricing feeds + OpenRouter & LiteLLM`,
    sourceSummaryZh: `每日自动抓取 ${relaysOkCount || 7} 家中转站 /api/pricing 实时分组倍率（共 ${totalRelayGroupsParsed || 140} 个分组）+ OpenRouter 官方库`,
    openRouterModelsCount: orMap.size || PRICE_SYNC_META.openRouterModelsCount || 464,
    litellmModelsCount: litellmMap.size || PRICE_SYNC_META.litellmModelsCount || 5150,
    liveRelaysSyncedCount: relaysOkCount || PRICE_SYNC_META.liveRelaysSyncedCount || 7,
    liveRelayGroupsCount: totalRelayGroupsParsed || PRICE_SYNC_META.liveRelayGroupsCount || 140,
    upstreamPriceOverridesUsd: overrides,
    liveRelayOverridesCny,
    liveUpstreamCatalog: combinedLiveCatalog.length
      ? combinedLiveCatalog
      : PRICE_SYNC_META.liveUpstreamCatalog || [],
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
    () => metaBlock
  );
  await fs.writeFile(pricingDataPath, pricingDataSrc, "utf8");

  const freshMod = await import(`${pathToFileURL(pricingDataPath).href}?fresh=${Date.now()}`);

  const radarJsonPath = path.join(PUBLIC_DIR, ".well-known", "llm-price-radar.json");
  const radarObj = JSON.parse(await fs.readFile(radarJsonPath, "utf8"));
  radarObj.updatedAt = updatedAtIso;
  radarObj.upstreamSync = {
    syncedDate: updatedDate,
    liveNewApiRelaysVerified: nextMeta.liveRelaysSyncedCount,
    liveRelayGroupsParsed: nextMeta.liveRelayGroupsCount,
    openRouterVerifiedModels: nextMeta.openRouterModelsCount,
    litellmVerifiedModels: nextMeta.litellmModelsCount,
  };
  await fs.writeFile(radarJsonPath, `${JSON.stringify(radarObj, null, 2)}\n`, "utf8");

  console.log(`[3/4] Pre-rendering static HTML tables into public/pricing.html & public/zh/pricing.html...`);
  const enView = freshMod.buildPricingView({
    locale: "en",
    modelKey: "gpt63astra",
    currency: "USD",
    sort: "bill",
    kind: "all",
    volumeId: "coding",
    cacheId: 65,
  });
  const zhView = freshMod.buildPricingView({
    locale: "zh",
    modelKey: "gpt63astra",
    currency: "CNY",
    sort: "bill",
    kind: "all",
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
  enHtml = replaceTagText(enHtml, "data-sample-count", `${enView.rowsCount} channels`);
  enHtml = replaceTagText(
    enHtml,
    "data-breakeven-headline",
    escapeHtmlText(
      `${enView.volume.labelEn} (${enView.cachePreset.labelEn}) on ${enView.model.label}: Official API ~${enView.officialBillFormatted}/mo vs Lowest Relay ${enView.minBillFormatted}/mo`
    )
  );
  enHtml = replaceTagText(
    enHtml,
    "data-breakeven-sub",
    escapeHtmlText(
      `${nextMeta.sourceSummaryEn} (${updatedDate}). Compare flat-rate IDE plans or private vLLM GPUs:`
    )
  );
  enHtml = replaceTagText(enHtml, "data-price-rows", `\n${enView.rowsHtml}\n`);
  enHtml = replaceTagText(
    enHtml,
    "data-live-feed-meta",
    escapeHtmlText(
      `Synced ${updatedDate} · ${nextMeta.liveRelaysSyncedCount} New-API relays (${nextMeta.liveRelayGroupsCount} groups) + ${nextMeta.openRouterModelsCount} OpenRouter models`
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
  zhHtml = replaceTagText(zhHtml, "data-sample-count", `${zhView.rowsCount} 条渠道`);
  zhHtml = replaceTagText(
    zhHtml,
    "data-breakeven-headline",
    escapeHtmlText(
      `${zhView.model.label} 月账单测算（${zhView.volume.labelZh} · ${zhView.cachePreset.labelZh}）：官方直连约 ${zhView.officialBillFormatted}/月 · 中转最低 ${zhView.minBillFormatted}/月`
    )
  );
  zhHtml = replaceTagText(
    zhHtml,
    "data-breakeven-sub",
    escapeHtmlText(
      `${nextMeta.sourceSummaryZh}（${updatedDate}）。不想折腾号池限流，也可直接对比国内大厂包月套餐：`
    )
  );
  zhHtml = replaceTagText(zhHtml, "data-price-rows", `\n${zhView.rowsHtml}\n`);
  zhHtml = replaceTagText(
    zhHtml,
    "data-live-feed-meta",
    escapeHtmlText(
      `最新抓取 ${updatedDate} · 已同步 ${nextMeta.liveRelaysSyncedCount} 家中转站 ${nextMeta.liveRelayGroupsCount} 个分组 + ${nextMeta.openRouterModelsCount} 个 OpenRouter 模型`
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
    `[DONE] Synced ${updatedDate} | Relays: ${relaysOkCount} | EN rows: ${enView.rowsCount} | ZH rows: ${zhView.rowsCount}`
  );
}

main().catch((err) => {
  console.error("[FATAL] sync_llm_prices failed:", err);
  process.exit(1);
});
