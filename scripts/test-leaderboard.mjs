import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { buildLeaderboardView, LEADERBOARD_MODEL_KEYS, PRICE_SYNC_META } from "../public/pricing-data.js";

function rows(html) {
  return Array.from(html.matchAll(/<tr[^>]*data-lb-group="(\w+)">([\s\S]*?)<\/tr>/g), ([, group, body]) => ({
    group, body,
    time: parseFloat(body.match(/class="hv-lat-num">([^<]+)/)[1]) || Infinity,
    price: Number(body.match(/(?:class="hv-price-main">|(?:In|输入) <strong>)[$¥]([\d.]+)/)?.[1]),
  }));
}

for (const locale of ["en", "zh"]) {
  test(locale + " static overview matches the default interactive view", () => {
    const file = locale === "en" ? "../public/leaderboard.html" : "../public/zh/leaderboard.html";
    const html = readFileSync(new URL(file, import.meta.url), "utf8").replaceAll("\r\n", "\n");
    const view = buildLeaderboardView({ locale });
    const stage = html.split("<!-- __LB_STAGE_START__ -->")[1].split("<!-- __LB_STAGE_END__ -->")[0];
    assert.ok(stage.trim() === view.html.trim());
    assert.equal(stage.match(/data-model-card=/g).length, LEADERBOARD_MODEL_KEYS.length);
    assert.equal((stage.match(/data-lb-group="batch"/g) || []).length, 5);
    assert.ok(html.includes("data-lb-stations-count>" + view.verifiedEndpointsCount + " "));
    for (const link of stage.match(/<a [^>]*data-aff-provider=[^>]*>/g) || []) {
      assert.match(link, /rel="sponsored nofollow/);
    }
  });

  test(locale + " overview and full rankings sort independently of batch and reference rows", () => {
    for (const currency of ["USD", "CNY"]) for (const sortBy of ["price", "latency"]) {
      const opts = { locale, currency, sortBy };
      const overview = buildLeaderboardView(opts).html;
      for (const selectedKey of LEADERBOARD_MODEL_KEYS) {
        const card = overview.split('data-model-card="' + selectedKey + '"')[1].split("</article>")[0];
        const all = rows(buildLeaderboardView({ ...opts, selectedKey }).html);
        const live = all.filter(r => r.group === "realtime");
        const top = rows(card).filter(r => r.group === "realtime");
        assert.ok(live.length);
        assert.ok(all.every(r => Number.isFinite(r.price)));
        assert.deepEqual(all.slice(0, live.length), live);
        assert.deepEqual(top.map(r => [r.price, r.time]), live.slice(0, 5).map(r => [r.price, r.time]));
        const values = live.map(r => sortBy === "price" ? r.price : r.time);
        assert.deepEqual(values, [...values].sort((a, b) => a - b));
        const minimum = card.match(/(?:Real-time from |实时低至 )[$¥]([\d.]+)/);
        assert.equal(Number(minimum[1]), Math.min(...live.map(r => r.price)));
        assert.ok(all.slice(live.length).every(r => r.body.includes('class="hv-rank-num">—')));
        assert.ok(all.filter(r => r.group === "batch").every(r => !r.body.includes("#test-tool")));
      }
    }
  });
}

test("search and discount display respect billing groups", () => {
  const view = search => buildLeaderboardView({ locale: "en", search }).html;
  const batch = view("batch");
  assert.ok(rows(batch).length && rows(batch).every(r => r.group === "batch"));
  assert.ok(!batch.includes("Real-time from"));
  assert.equal(rows(view("no-matching-provider-123")).length, 0);
  const glm = buildLeaderboardView({ locale: "zh", selectedKey: "glm6", rateMode: "discount" });
  assert.ok(rows(glm.html).some(r => r.group === "reference" && r.price === 0));
  assert.ok(!glm.html.includes("实时低至 ¥0/"));
});

test("sub-cent rates survive currency conversion", () => {
  const rates = PRICE_SYNC_META.upstreamPriceOverridesUsd;
  const saved = rates.qwen4max;
  try {
    rates.qwen4max = { inputUsd: 1.425, outputUsd: 4.275 };
    const opts = { locale: "en", selectedKey: "qwen4max", search: "openrouter" };
    assert.equal(rows(buildLeaderboardView(opts).html)[0].price, 1.425);
    assert.equal(rows(buildLeaderboardView({ ...opts, currency: "CNY" }).html)[0].price, 9.975);
  } finally {
    rates.qwen4max = saved;
  }
});

test("HTTP status codes remain visible, missing probes go last, ties keep input order", () => {
  const original = PRICE_SYNC_META.liveEndpointProbes;
  try {
    PRICE_SYNC_META.liveEndpointProbes = {
      anthropic: { status: 401, pingMs: 120 }, bedrock: { status: 403, pingMs: 120 },
      vertex: { status: 301, pingMs: 55 }, cloudflare: { status: 200, pingMs: 40 },
      openrouter: { status: 0, pingMs: 1 },
    };
    const html = buildLeaderboardView({ locale: "en", selectedKey: "opus55" }).html;
    const live = rows(html).filter(r => r.group === "realtime");
    assert.deepEqual(live.map(r => r.time), [40, 55, 120, 120, Infinity]);
    assert.deepEqual(live.map(r => r.body.match(/title="Gateway HTTP ([^,]+)/)[1]), ["200", "301", "401", "403", "N/A"]);
    assert.ok(!html.includes(">Online<"));
  } finally {
    PRICE_SYNC_META.liveEndpointProbes = original;
  }
});
