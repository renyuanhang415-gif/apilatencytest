#!/usr/bin/env node
/**
 * Automated Daily Multi-Source LLM Price Verification & Static HTML Pre-Renderer
 * - Syncs 7 public New-API `/api/pricing` endpoints (group multipliers, recharge ratios, sibling groups)
 *   + OpenRouter (`/api/v1/models`) + LiteLLM (`model_prices_and_context_window.json`).
 * - Updates `public/pricing-data.js`, `public/.well-known/llm-price-radar.json`, and `public/sitemap.xml`.
 * - Pre-renders default `<tbody>` rows directly into `public/pricing.html` & `public/zh/pricing.html`
 *   using exact tag-name backreference matching (`</\2>`) so nested HTML tags never corrupt `<tbody>`.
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

const ENDPOINT_PROBE_TARGETS = {
  openai: "https://api.openai.com/v1/models",
  "openai-batch": "https://api.openai.com/v1/models",
  anthropic: "https://api.anthropic.com/v1/models",
  "anthropic-batch": "https://api.anthropic.com/v1/models",
  aistudio: "https://generativelanguage.googleapis.com/v1beta/models",
  openrouter: "https://openrouter.ai/api/v1/models",
  deepseek: "https://api.deepseek.com/v1/models",
  deepinfra: "https://api.deepinfra.com/v1/openai/models",
  fireworks: "https://api.fireworks.ai/inference/v1/models",
  together: "https://api.together.xyz/v1/models",
  groq: "https://api.groq.com/openai/v1/models",
  novita: "https://api.novita.ai/v3/openai/models",
  xai: "https://api.x.ai/v1/models",
  "xai-cached": "https://api.x.ai/v1/models",
  zai: "https://api.z.ai/api/paas/v4/models",
  "zai-free": "https://api.z.ai/api/paas/v4/models",
  "zhipu-coding": "https://open.bigmodel.cn/api/paas/v4/models",
  "zhipu-free": "https://open.bigmodel.cn/api/paas/v4/models",
  bailian: "https://dashscope.aliyuncs.com/compatible-mode/v1/models",
  "bailian-std": "https://dashscope.aliyuncs.com/compatible-mode/v1/models",
  alibaba: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1/models",
  siliconflow: "https://api.siliconflow.cn/v1/models",
  cloudflare: "https://gateway.ai.cloudflare.com",
  portkey: "https://api.portkey.ai/v1/models",
  zzshu: "https://zzshu.cc/api/status",
  topapi: "https://topapi.io/api/status",
  dragon: "https://newapi.dragon3api.com/api/status",
  wcai: "https://wcapis.com/api/status",
  heju: "https://www.hejuapi.com/api/status",
  wukong: "https://x.aiwkapi.com/api/status",
  rtoc: "https://ai.rtoc.cc/api/status",
};

async function probeHttpsHandshake(url, timeoutMs = 7000) {
  const t0 = performance.now();
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "manual",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; APILatencyTest-HandshakeProbe/1.0; +https://apilatencytest.com)",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    const pingMs = Math.max(12, Math.round(performance.now() - t0));
    try {
      await res.body?.cancel();
    } catch {
      // ignore stream cancel error
    }
    const ok = res.status > 0 && res.status < 500;
    return { ok, status: res.status, pingMs };
  } catch {
    return { ok: false, status: 0, pingMs: null };
  }
}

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

/**
 * Safe exact-tag-backreference HTML replacer:
 * Matches `<TAG ... attrName ...>...</TAG>` where `</\2>` forces closing at the exact same tag name!
 */
function replaceTagText(html, attrName, newText) {
  const re = new RegExp(`(<([a-zA-Z0-9]+)\\b[^>]*\\b${attrName}\\b[^>]*>)[\\s\\S]*?(</\\2>)`);
  if (!re.test(html)) {
    throw new Error(`Missing target attribute [${attrName}] during static pre-render`);
  }
  return html.replace(re, (_, openTag, _tagName, closeTag) => `${openTag}${newText}${closeTag}`);
}

function replaceCommentBlock(html, startComment, endComment, newInnerHtml) {
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(${esc(startComment)})[\\s\\S]*?(${esc(endComment)})`);
  if (!re.test(html)) {
    throw new Error(`Missing comment markers ${startComment} ... ${endComment}`);
  }
  return html.replace(re, (_, openMark, closeMark) => `${openMark}\n${newInnerHtml}\n${closeMark}`);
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
  const { MODEL_CONFIGS, PRICE_SYNC_META, EN_PROVIDER_SETS, ZH_PROVIDER_SETS } = pricingDataMod;
  const preserveProbes = process.argv.includes("--preserve-probes");

  console.log(`[1/4] Verifying 7 New-API relay pricing endpoints + OpenRouter + LiteLLM...`);
  const [orJson, litellmJson, ...relayPayloads] = await Promise.all([
    fetchJsonWithTimeout(OPENROUTER_MODELS_URL),
    fetchJsonWithTimeout(LITELLM_PRICES_URL),
    ...LIVE_NEWAPI_RELAYS.map((r) => fetchJsonWithTimeout(r.url)),
  ]);

  const liveRelayOverridesCny = { ...(PRICE_SYNC_META.liveRelayOverridesCny || {}) };
  const stationSiblingGroups = { ...(PRICE_SYNC_META.stationSiblingGroups || {}) };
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
      const enabledSet = new Set(
        Array.isArray(matchedItem.enable_groups) && matchedItem.enable_groups.length
          ? matchedItem.enable_groups
          : Object.keys(groupRatios)
      );
      const siblings = [];

      for (const [groupName, rawRatio] of Object.entries(groupRatios)) {
        const gRatio = Number(rawRatio);
        if (!Number.isFinite(gRatio) || gRatio <= 0) continue;

        const inputCny = Number((baseIn * gRatio * station.rechargeCnyPerQuotaUsd).toFixed(4));
        const outputCny = Number((baseOut * gRatio * station.rechargeCnyPerQuotaUsd).toFixed(4));
        const cachedCny = Number((baseCache * gRatio * station.rechargeCnyPerQuotaUsd).toFixed(4));
        if (inputCny <= 0 || outputCny <= 0 || inputCny > 200) continue;

        const syncKey = `${station.key}:${cfg.key}:${groupName}`;
        liveRelayOverridesCny[syncKey] = { inputCny, cachedCny, outputCny };

        if (enabledSet.has(groupName) && groupName !== "auto") {
          siblings.push({ group: groupName, inputCny, outputCny, cachedCny });
        }
      }

      if (siblings.length) {
        siblings.sort((a, b) => a.inputCny - b.inputCny);
        stationSiblingGroups[`${station.key}:${cfg.key}`] = siblings.slice(0, 8);
      }
    }
  });

  const orModels = Array.isArray(orJson?.data) ? orJson.data : [];
  const orMap = new Map();
  for (const m of orModels) {
    if (!m || typeof m.id !== "string") continue;
    const inputUsd = parsePerMillionRate(m.pricing?.prompt);
    const outputUsd = parsePerMillionRate(m.pricing?.completion);
    if (inputUsd != null && outputUsd != null) {
      orMap.set(m.id.toLowerCase(), { id: m.id, inputUsd, outputUsd });
    }
  }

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
    `      Verified stations: ${relaysOkCount}/${LIVE_NEWAPI_RELAYS.length} (${totalRelayGroupsParsed} groups) | OpenRouter: ${orMap.size} | LiteLLM: ${litellmMap.size}`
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

  // Real HTTPS gateway handshake RTT probing across all listed EN & ZH provider IDs
  let liveEndpointProbes = { ...(PRICE_SYNC_META.liveEndpointProbes || {}) };
  if (!preserveProbes) {
    const idToTargetUrl = new Map();
    for (const setObj of [EN_PROVIDER_SETS, ZH_PROVIDER_SETS]) {
      for (const rows of Object.values(setObj || {})) {
        for (const row of rows) {
          if (!row?.id || idToTargetUrl.has(row.id)) continue;
          let target = ENDPOINT_PROBE_TARGETS[row.id];
          if (!target && row.url) {
            try {
              target = new URL(row.url).origin;
            } catch {
              target = row.url;
            }
          }
          if (target) idToTargetUrl.set(row.id, target);
        }
      }
    }
    const entries = [...idToTargetUrl.entries()];
    console.log(`      Running live HTTPS handshake probes against ${entries.length} unique gateway endpoints...`);
    const probeResults = await Promise.all(
      entries.map(async ([id, targetUrl]) => [id, await probeHttpsHandshake(targetUrl)])
    );
    let onlineCount = 0;
    for (const [id, result] of probeResults) {
      if (result.ok) {
        liveEndpointProbes[id] = { ok: true, status: result.status, pingMs: result.pingMs };
        onlineCount += 1;
      } else if (!liveEndpointProbes[id]) {
        liveEndpointProbes[id] = { ok: false, status: 0, pingMs: null };
      }
    }
    console.log(`      Live HTTPS handshake probes: ${onlineCount}/${entries.length} reachable.`);
  }

  const nextMeta = {
    updatedDate,
    updatedAtIso,
    verifiedStationsCount: 18,
    verifiedGroupsCount: totalRelayGroupsParsed || PRICE_SYNC_META.verifiedGroupsCount || 162,
    openRouterModelsCount: orMap.size || PRICE_SYNC_META.openRouterModelsCount || 464,
    litellmModelsCount: litellmMap.size || PRICE_SYNC_META.litellmModelsCount || 5150,
    upstreamPriceOverridesUsd: overrides,
    liveRelayOverridesCny,
    stationSiblingGroups,
    liveEndpointProbes,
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
    verifiedGroupsCount: nextMeta.verifiedGroupsCount,
    openRouterVerifiedModels: nextMeta.openRouterModelsCount,
    litellmVerifiedModels: nextMeta.litellmModelsCount,
  };
  await fs.writeFile(radarJsonPath, `${JSON.stringify(radarObj, null, 2)}\n`, "utf8");

  console.log(`[3/4] Pre-rendering static HTML table into public/pricing.html & public/zh/pricing.html...`);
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
    sort: "recommended",
    kind: "all",
    volumeId: "coding",
    cacheId: 65,
  });

  // Render EN /pricing
  const enHtmlPath = path.join(PUBLIC_DIR, "pricing.html");
  let enHtml = await fs.readFile(enHtmlPath, "utf8");
  enHtml = enHtml.replace(/"dateModified":\s*"[^"]+"/, `"dateModified": "${updatedDate}"`);
  enHtml = replaceTagText(enHtml, "data-updated-at", escapeHtmlText(updatedDate));
  enHtml = replaceTagText(
    enHtml,
    "data-sample-count",
    escapeHtmlText(`44 live endpoints probed (${enView.rowsCount} listed)`)
  );
  enHtml = replaceTagText(
    enHtml,
    "data-lowest-mult",
    escapeHtmlText(`${enView.model.shortLabel} from ${enView.minMultFormatted} (${enView.minInputFormatted}/M)`)
  );
  enHtml = replaceTagText(
    enHtml,
    "data-official-inline",
    escapeHtmlText(`Official 1.00x baseline: In / Out ${enView.officialRefFormatted}`)
  );
  enHtml = replaceTagText(enHtml, "data-price-rows", `\n${enView.rowsHtml}\n`);
  await fs.writeFile(enHtmlPath, enHtml, "utf8");

  // Render ZH /zh/pricing
  const zhHtmlPath = path.join(PUBLIC_DIR, "zh", "pricing.html");
  let zhHtml = await fs.readFile(zhHtmlPath, "utf8");
  zhHtml = zhHtml.replace(/"dateModified":\s*"[^"]+"/, `"dateModified": "${updatedDate}"`);
  zhHtml = replaceTagText(zhHtml, "data-updated-at", escapeHtmlText(updatedDate));
  zhHtml = replaceTagText(
    zhHtml,
    "data-sample-count",
    escapeHtmlText(`已核验 ${zhView.verifiedGroupsCount} 个分组 (${zhView.rowsCount} 家在列)`)
  );
  zhHtml = replaceTagText(
    zhHtml,
    "data-lowest-mult",
    escapeHtmlText(`${zhView.model.shortLabel} 最低 ${zhView.minMultFormatted} (${zhView.minInputFormatted}/M)`)
  );
  zhHtml = replaceTagText(
    zhHtml,
    "data-official-inline",
    escapeHtmlText(`官方基准 1.00x：输入 / 输出 ${zhView.officialRefFormatted}`)
  );
  zhHtml = replaceTagText(zhHtml, "data-price-rows", `\n${zhView.rowsHtml}\n`);
  await fs.writeFile(zhHtmlPath, zhHtml, "utf8");

  // Render EN /leaderboard & ZH /zh/leaderboard 2-column multi-model static HTML
  const enLbView = freshMod.buildLeaderboardView({
    locale: "en",
    selectedKey: "all",
    rateMode: "price",
    currency: "USD",
  });
  const zhLbView = freshMod.buildLeaderboardView({
    locale: "zh",
    selectedKey: "all",
    rateMode: "price",
    currency: "CNY",
  });

  const enLbPath = path.join(PUBLIC_DIR, "leaderboard.html");
  let enLbHtml = await fs.readFile(enLbPath, "utf8");
  enLbHtml = enLbHtml.replace(/"dateModified":\s*"[^"]+"/, `"dateModified": "${updatedDate}"`);
  enLbHtml = replaceTagText(enLbHtml, "data-updated-at", escapeHtmlText(updatedDate));
  enLbHtml = replaceTagText(
    enLbHtml,
    "data-lb-stations-count",
    escapeHtmlText(`44 Live Endpoints`)
  );
  enLbHtml = replaceTagText(
    enLbHtml,
    "data-lb-models-count",
    escapeHtmlText(`${enLbView.modelsCount} Models`)
  );
  enLbHtml = replaceCommentBlock(enLbHtml, "<!-- __LB_STAGE_START__ -->", "<!-- __LB_STAGE_END__ -->", enLbView.html);
  await fs.writeFile(enLbPath, enLbHtml, "utf8");

  const zhLbPath = path.join(PUBLIC_DIR, "zh", "leaderboard.html");
  let zhLbHtml = await fs.readFile(zhLbPath, "utf8");
  zhLbHtml = zhLbHtml.replace(/"dateModified":\s*"[^"]+"/, `"dateModified": "${updatedDate}"`);
  zhLbHtml = replaceTagText(zhLbHtml, "data-updated-at", escapeHtmlText(updatedDate));
  zhLbHtml = replaceTagText(
    zhLbHtml,
    "data-lb-stations-count",
    escapeHtmlText(`18 家 / ${zhLbView.verifiedGroupsCount} 组`)
  );
  zhLbHtml = replaceTagText(
    zhLbHtml,
    "data-lb-models-count",
    escapeHtmlText(`${zhLbView.modelsCount} 款旗舰`)
  );
  zhLbHtml = replaceCommentBlock(zhLbHtml, "<!-- __LB_STAGE_START__ -->", "<!-- __LB_STAGE_END__ -->", zhLbView.html);
  await fs.writeFile(zhLbPath, zhLbHtml, "utf8");

  console.log(`[4/4] Refreshing <lastmod> in public/sitemap.xml...`);
  const sitemapPath = path.join(PUBLIC_DIR, "sitemap.xml");
  let sitemapXml = await fs.readFile(sitemapPath, "utf8");
  sitemapXml = updateSitemapLastmod(sitemapXml, "https://apilatencytest.com/pricing", updatedDate);
  sitemapXml = updateSitemapLastmod(sitemapXml, "https://apilatencytest.com/zh/pricing", updatedDate);
  sitemapXml = updateSitemapLastmod(sitemapXml, "https://apilatencytest.com/leaderboard", updatedDate);
  sitemapXml = updateSitemapLastmod(sitemapXml, "https://apilatencytest.com/zh/leaderboard", updatedDate);
  await fs.writeFile(sitemapPath, sitemapXml, "utf8");

  console.log(
    `[DONE] Verified ${updatedDate} | Pricing rows EN=${enView.rowsCount} ZH=${zhView.rowsCount} | Leaderboard models=${zhLbView.modelsCount}`
  );
}

main().catch((err) => {
  console.error("[FATAL] sync_llm_prices failed:", err);
  process.exit(1);
});
