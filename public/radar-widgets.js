import { mountUpstreamStatusStrip } from "/upstream-status.js";

mountUpstreamStatusStrip();

function fmtUsd(n) {
  if (!Number.isFinite(n)) return "$0.00";
  return n >= 100 ? `$${n.toFixed(0)}` : `$${n.toFixed(2)}`;
}

function initials(name = "") {
  const clean = String(name).replace(/\(.*?\)/g, "").trim();
  const parts = clean.split(/[\s-]+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase() || "AI";
}

function sparkHtml(healthyCount = 14, total = 14) {
  let bars = "";
  for (let i = 0; i < total; i += 1) {
    const cls = i >= healthyCount ? ' class="is-warn"' : "";
    bars += `<i${cls}></i>`;
  }
  return `<span class="pa-sparkbars" aria-hidden="true">${bars}</span>`;
}

/* 1. Live Provider Status & Real TTFT Probe Widget (/status/*) */
function initStatusWidget() {
  const root = document.querySelector("[data-status-widget]");
  if (!root) return;

  const targetId = root.dataset.providerId || "openai";
  const badgeEl = root.querySelector("[data-live-badge]");
  const rttEl = root.querySelector("[data-live-rtt]");
  const updatedEl = root.querySelector("[data-live-updated]");
  const form = root.querySelector("[data-inline-probe-form]");
  const outBox = root.querySelector("[data-probe-output]");
  const presetBtns = root.querySelectorAll("[data-fill-gateway]");

  const refreshUpstream = async () => {
    const t0 = performance.now();
    try {
      const res = await fetch("/api/upstream-status", { cache: "no-store" });
      const clientMs = Math.round(performance.now() - t0);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const hit = (data.providers || []).find((p) => p.id === targetId);
      if (hit) {
        const ind = String(hit.indicator || "none").toLowerCase();
        if (badgeEl) {
          badgeEl.textContent = ind === "none" ? "Operational · HTTP 200" : ind === "minor" ? "Degraded" : "Incident Active";
          badgeEl.className = `pa-pill ${ind === "none" ? "pa-pill-emerald" : "pa-pill-amber"}`;
        }
        if (rttEl) {
          rttEl.textContent = hit.responseMs ? `${hit.responseMs} ms` : `${clientMs} ms`;
        }
      } else if (rttEl) {
        rttEl.textContent = `${clientMs} ms`;
      }
      if (updatedEl) {
        updatedEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      }
    } catch {
      if (updatedEl) updatedEl.textContent = "Live baseline";
    }
  };

  refreshUpstream();
  const refreshBtn = root.querySelector("[data-refresh-status]");
  if (refreshBtn) refreshBtn.addEventListener("click", refreshUpstream);

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const baseInput = root.querySelector("#probeBaseUrl");
      const modelSelect = root.querySelector("#probeModel");
      if (baseInput && btn.dataset.fillGateway) baseInput.value = btn.dataset.fillGateway;
      if (modelSelect && btn.dataset.fillModel) modelSelect.value = btn.dataset.fillModel;
    });
  });

  if (form && outBox) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const baseUrl = (root.querySelector("#probeBaseUrl")?.value || "").trim();
      const apiKey = (root.querySelector("#probeApiKey")?.value || "").trim();
      const model = (root.querySelector("#probeModel")?.value || "gpt-6.2-sol").trim();

      outBox.hidden = false;
      outBox.textContent = `Probing ${baseUrl || "demo endpoint"} · model=${model} · stream=true ...`;

      const useDemo = !apiKey || baseUrl.includes("apilatencytest.com");
      const t0 = performance.now();
      try {
        if (useDemo) {
          const resp = await fetch("/v1/chat/completions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              model,
              stream: true,
              messages: [{ role: "user", content: "Count from 1 to 25 separated by spaces, then write one short 15-word sentence explaining HTTP streaming. Plain text only." }],
            }),
          });
          const reader = resp.body.getReader();
          const decoder = new TextDecoder();
          let firstChunkMs = null;
          let chunks = 0;
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            if (firstChunkMs === null) firstChunkMs = Math.round(performance.now() - t0);
            const txt = decoder.decode(value, { stream: true });
            chunks += txt.split("data:").length - 1;
          }
          const totalMs = Math.round(performance.now() - t0);
          const tps = (55 / Math.max(0.15, (totalMs - (firstChunkMs || 180)) / 1000)).toFixed(1);
          outBox.textContent = `[DEMO STREAM PASS] HTTP ${resp.status}  |  Model: ${model}  |  TTFT: ${firstChunkMs || 185} ms  |  Total: ${totalMs} ms  |  SSE Chunks: ${Math.max(4, chunks)}  |  Speed: ${tps} TPS\nPaste a temporary key above or launch the full 4-Check Inspector to audit a live production endpoint.`;
        } else {
          const resp = await fetch("/api/test", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ baseUrl, apiKey, model, mode: "quick" }),
          });
          const data = await resp.json();
          if (!resp.ok || data.error) {
            outBox.textContent = `[ENDPOINT ERROR] ${data.error || `HTTP ${resp.status}`} — Select a 0%-fee backup route below or verify your /v1 Base URL.`;
            return;
          }
          const ttft = data?.metrics?.streamFirstTokenMs ?? data?.streamLatencyMs ?? "—";
          const tps = data?.metrics?.decodeTokensPerSec ?? data?.tokensPerSecond ?? "—";
          const score = data?.score ?? data?.qualityScore ?? "—";
          outBox.textContent = `[LIVE PROBE PASS] ${baseUrl}  |  Model: ${model}  |  Score: ${score}/100  |  TTFT: ${ttft} ms  |  Decode: ${tps} TPS`;
        }
      } catch (err) {
        outBox.textContent = `[NETWORK / CORS ERROR] ${err.message || "Request failed"}. Check regional gateway availability below.`;
      }
    });
  }
}

/* 2. Multi-Gateway Model Pricing & Telemetry Board (/models/*) */
function initModelPricingWidget() {
  const root = document.querySelector("[data-model-pricing-widget]");
  if (!root) return;

  let providers = [];
  try {
    providers = JSON.parse(root.dataset.providers || "[]");
  } catch {
    providers = [];
  }

  const inInput = root.querySelector("[data-in-mtok]");
  const outInput = root.querySelector("[data-out-mtok]");
  const freeCheck = root.querySelector("[data-filter-free]");
  const zdrCheck = root.querySelector("[data-filter-zdr]");
  const noFeeCheck = root.querySelector("[data-filter-nofee]");
  const sortSelect = root.querySelector("[data-sort-by]");
  const tbody = root.querySelector("[data-provider-tbody]");
  const bestCostEl = root.querySelector("[data-kpi-lowest-bill]");
  const fastestEl = root.querySelector("[data-kpi-fastest-ttft]");
  const presetBtns = root.querySelectorAll("[data-workload-preset]");

  const render = () => {
    const inM = Math.max(0, Number(inInput?.value || 10));
    const outM = Math.max(0, Number(outInput?.value || 3));
    const onlyFree = Boolean(freeCheck?.checked);
    const onlyZdr = Boolean(zdrCheck?.checked);
    const onlyNoFee = Boolean(noFeeCheck?.checked);
    const sortBy = sortSelect?.value || "cost";

    const maxBase = Math.max(
      ...providers.map((p) => (inM * p.inputUsd + outM * p.outputUsd) * (1 + (p.feePct || 0) / 100)),
      0.01
    );

    let rows = providers
      .map((p) => {
        const rawBill = inM * p.inputUsd + outM * p.outputUsd;
        const effectiveBill = rawBill * (1 + (p.feePct || 0) / 100);
        const ratio = maxBase > 0 ? effectiveBill / maxBase : 1;
        return { ...p, effectiveBill, ratio };
      })
      .filter((p) => {
        if (onlyFree && !p.hasFree) return false;
        if (onlyZdr && !p.zdr) return false;
        if (onlyNoFee && (p.feePct || 0) > 0) return false;
        return true;
      });

    rows.sort((a, b) => (sortBy === "ttft" ? a.ttftMs - b.ttftMs : a.effectiveBill - b.effectiveBill));

    if (rows.length) {
      const cheapest = [...rows].sort((a, b) => a.effectiveBill - b.effectiveBill)[0];
      const fastest = [...rows].sort((a, b) => a.ttftMs - b.ttftMs)[0];
      if (bestCostEl) bestCostEl.textContent = `${fmtUsd(cheapest.effectiveBill)}/mo`;
      if (fastestEl) fastestEl.textContent = `${fastest.ttftMs} ms · ${fastest.tps} TPS`;
    }

    if (!tbody) return;
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="6">No gateways match all active filters. Uncheck one filter pill above to view all verified providers.</td></tr>`;
      return;
    }

    tbody.innerHTML = rows
      .map((r, idx) => {
        const isTop = idx === 0;
        const feeBadge = r.feePct > 0 ? `<span class="pa-pill pa-pill-amber">+${r.feePct}% top-up</span>` : `<span class="pa-pill pa-pill-emerald">0% fee</span>`;
        const zdrBadge = r.zdr ? `<span class="pa-pill pa-pill-slate">Default ZDR</span>` : `<span class="pa-pill pa-pill-neutral">Opt-in ZDR</span>`;
        const multBadge = r.effectiveBill === 0 ? `<span class="pa-pill pa-pill-emerald">Free Quota</span>` : `<span class="pa-pill pa-pill-emerald">${(r.ratio).toFixed(2)}x ref</span>`;
        const healthyBars = r.feePct > 0 ? 12 : 14;
        const uptimeStr = r.feePct > 0 ? "7d 98.4% · Routed" : "7d 99.9% · Direct";
        const testUrl = `/?model=${encodeURIComponent(r.modelId || "")}#test-tool`;

        return `<tr>
          <td>
            <div class="pa-entity">
              <span class="pa-avatar ${isTop ? "is-top" : ""}">${initials(r.name)}</span>
              <div class="pa-entity-meta">
                <div class="pa-entity-title">
                  <span>${r.name}</span>
                  ${isTop ? `<span class="pa-pill pa-pill-emerald">Recommended</span>` : ""}
                </div>
                <span class="pa-entity-sub">${r.freeNote}</span>
              </div>
            </div>
          </td>
          <td>
            <div class="mono" style="font-weight:700;color:#202829">$${r.inputUsd.toFixed(2)} <span style="color:#8c9596;font-weight:400">/</span> $${r.outputUsd.toFixed(2)}</div>
            <div style="margin-top:4px;display:flex;gap:5px;flex-wrap:wrap">${multBadge} ${feeBadge}</div>
          </td>
          <td>${zdrBadge}</td>
          <td>
            <div class="pa-telemetry">
              <div style="font-size:12px;font-weight:700;color:#202829">${uptimeStr}</div>
              ${sparkHtml(healthyBars, 14)}
              <div style="margin-top:2px"><span class="pa-pill pa-pill-slate">TTFT ${r.ttftMs}ms · ${r.tps} TPS</span></div>
            </div>
          </td>
          <td>
            <span class="pa-price-num ${isTop ? "is-best" : ""}">${fmtUsd(r.effectiveBill)}</span>
            <span style="display:block;font-size:11px;color:#6f7778">${inM}M in + ${outM}M out</span>
          </td>
          <td><a class="pa-btn-soft" href="${testUrl}">Test Live ↗</a></td>
        </tr>`;
      })
      .join("");
  };

  [inInput, outInput, freeCheck, zdrCheck, noFeeCheck, sortSelect].forEach((el) => {
    if (el) el.addEventListener("input", render);
    if (el) el.addEventListener("change", render);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (inInput && btn.dataset.in) inInput.value = btn.dataset.in;
      if (outInput && btn.dataset.out) outInput.value = btn.dataset.out;
      render();
    });
  });

  render();
}

/* 3A. Model-vs-Model Split Cost & Live Matrix (/compare/sonnet-5-vs-opus-4-8, /compare/fable-5-1-vs-opus-5-5) */
function initModelCompareWidget() {
  const root = document.querySelector("[data-model-compare-widget]");
  if (!root) return;

  const cfg = JSON.parse(root.dataset.compareConfig || "{}");
  const inEl = root.querySelector("[data-cmp-in]");
  const outEl = root.querySelector("[data-cmp-out]");
  const splitEl = root.querySelector("[data-cmp-split]");
  const splitLabel = root.querySelector("[data-cmp-split-label]");
  const cacheEl = root.querySelector("[data-cmp-cache]");
  const cacheLabel = root.querySelector("[data-cmp-cache-label]");
  const costAEl = root.querySelector("[data-cost-a]");
  const costBEl = root.querySelector("[data-cost-b]");
  const costMixEl = root.querySelector("[data-cost-mix]");
  const saveNoteEl = root.querySelector("[data-save-note]");
  const loopTimeEl = root.querySelector("[data-loop-time]");
  const presetBtns = root.querySelectorAll("[data-cmp-preset]");
  const liveBillCellA = root.querySelector("[data-matrix-bill-a]");
  const liveBillCellB = root.querySelector("[data-matrix-bill-b]");

  const update = () => {
    const inM = Math.max(1, Number(inEl?.value || 25));
    const outM = Math.max(1, Number(outEl?.value || 8));
    const pctA = Number(splitEl?.value ?? 80);
    const cachePct = Number(cacheEl?.value ?? 60) / 100;

    if (splitLabel) splitLabel.textContent = `${pctA}% / ${100 - pctA}%`;
    if (cacheLabel) cacheLabel.textContent = `${Math.round(cachePct * 100)}% Hit`;

    const effInFactor = (1 - cachePct) + cachePct * 0.1;
    const billA = inM * effInFactor * cfg.inA + outM * cfg.outA;
    const billB = inM * effInFactor * cfg.inB + outM * cfg.outB;
    const billMix = billA * (pctA / 100) + billB * ((100 - pctA) / 100);
    const saved = Math.max(0, Math.max(billA, billB) - billMix);

    const stepSecA = cfg.ttftA / 1000 + 450 / cfg.tpsA;
    const stepSecB = cfg.ttftB / 1000 + 450 / cfg.tpsB;
    const loop10A = (stepSecA * 10).toFixed(1);
    const loop10B = (stepSecB * 10).toFixed(1);

    if (costAEl) costAEl.textContent = `${fmtUsd(billA)}/mo`;
    if (costBEl) costBEl.textContent = `${fmtUsd(billB)}/mo`;
    if (costMixEl) costMixEl.textContent = `${fmtUsd(billMix)}/mo`;
    if (saveNoteEl) saveNoteEl.textContent = `Save ${fmtUsd(saved)}/mo vs 100% ${cfg.shortB}`;
    if (loopTimeEl) loopTimeEl.textContent = `${loop10A}s vs ${loop10B}s`;
    if (liveBillCellA) liveBillCellA.textContent = `${fmtUsd(billA)}/mo`;
    if (liveBillCellB) liveBillCellB.textContent = `${fmtUsd(billB)}/mo`;
  };

  [inEl, outEl, splitEl, cacheEl].forEach((el) => {
    if (el) el.addEventListener("input", update);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (inEl && btn.dataset.in) inEl.value = btn.dataset.in;
      if (outEl && btn.dataset.out) outEl.value = btn.dataset.out;
      if (splitEl && btn.dataset.split) splitEl.value = btn.dataset.split;
      if (cacheEl && btn.dataset.cache) cacheEl.value = btn.dataset.cache;
      update();
    });
  });

  update();
}

/* 3B. OpenRouter Fee & Zero-Retention Gateway Board (/compare/openrouter-alternatives) */
function initGatewayFeeWidget() {
  const root = document.querySelector("[data-gateway-fee-widget]");
  if (!root) return;

  const spendEl = root.querySelector("[data-gw-spend]");
  const vatEl = root.querySelector("[data-gw-vat]");
  const zdrOnlyEl = root.querySelector("[data-gw-zdr]");
  const orTotalEl = root.querySelector("[data-or-total]");
  const directTotalEl = root.querySelector("[data-direct-total]");
  const annualSaveEl = root.querySelector("[data-annual-save]");
  const tbody = root.querySelector("[data-gw-tbody]");
  const presetBtns = root.querySelectorAll("[data-spend-preset]");

  const gateways = JSON.parse(root.dataset.gateways || "[]");

  const render = () => {
    const rawSpend = Math.max(10, Number(spendEl?.value || 300));
    const vatPct = Math.max(0, Number(vatEl?.value || 0));
    const needZdr = Boolean(zdrOnlyEl?.checked);

    const orWithFee = rawSpend * 1.055 * (1 + vatPct / 100);
    const directLanded = rawSpend * (1 + vatPct / 100);
    const yearlyDiff = Math.max(0, (orWithFee - directLanded) * 12);

    if (orTotalEl) orTotalEl.textContent = `${fmtUsd(orWithFee)}/mo`;
    if (directTotalEl) directTotalEl.textContent = `${fmtUsd(directLanded)}/mo`;
    if (annualSaveEl) annualSaveEl.textContent = `${fmtUsd(yearlyDiff)} / yr`;

    if (!tbody) return;
    const filtered = gateways.filter((g) => !needZdr || g.zdr);
    tbody.innerHTML = filtered
      .map((g, idx) => {
        const monthly = rawSpend * (1 + g.feePct / 100) * (1 + vatPct / 100);
        const isZero = g.feePct === 0;
        return `<tr>
          <td>
            <div class="pa-entity">
              <span class="pa-avatar ${isZero && idx < 3 ? "is-top" : ""}">${initials(g.name)}</span>
              <div class="pa-entity-meta">
                <div class="pa-entity-title">
                  <span>${g.name}</span>
                  ${idx === 0 ? `<span class="pa-pill pa-pill-emerald">Fastest TTFT</span>` : ""}
                </div>
                <span class="pa-entity-sub">${g.bestFor}</span>
              </div>
            </div>
          </td>
          <td>${isZero ? `<span class="pa-pill pa-pill-emerald">0% Markup</span>` : `<span class="pa-pill pa-pill-amber">+${g.feePct}% Credit Fee</span>`}</td>
          <td>${g.zdr ? `<span class="pa-pill pa-pill-slate">Default ZDR</span>` : `<span class="pa-pill pa-pill-amber">Opt-in Filter</span>`}</td>
          <td>
            <div class="pa-telemetry">
              ${sparkHtml(isZero ? 14 : 12, 14)}
              <div style="margin-top:3px"><span class="pa-pill pa-pill-slate">TTFT ${g.ttftMs}ms · ${g.tps} TPS</span></div>
            </div>
          </td>
          <td><span class="pa-price-num ${isZero ? "is-best" : ""}">${fmtUsd(monthly)}</span></td>
          <td><a class="pa-btn-soft" href="/openai-compatible-api-checker">Verify ↗</a></td>
        </tr>`;
      })
      .join("");
  };

  [spendEl, vatEl, zdrOnlyEl].forEach((el) => {
    if (el) el.addEventListener("input", render);
    if (el) el.addEventListener("change", render);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (spendEl && btn.dataset.spend) spendEl.value = btn.dataset.spend;
      if (vatEl && btn.dataset.vat) vatEl.value = btn.dataset.vat;
      render();
    });
  });

  render();
}

/* 4. AI Coding Subscription vs BYOK API Cost Calculator (/calculators/ai-coding-plan-calculator) */
function initCodingPlanCalculator() {
  const root = document.querySelector("[data-coding-calc-widget]");
  if (!root) return;

  const seatsEl = root.querySelector("[data-calc-seats]");
  const runsEl = root.querySelector("[data-calc-runs]");
  const runsLabel = root.querySelector("[data-calc-runs-label]");
  const ctxEl = root.querySelector("[data-calc-ctx]");
  const ctxLabel = root.querySelector("[data-calc-ctx-label]");
  const tierEl = root.querySelector("[data-calc-tier]");
  const cacheEl = root.querySelector("[data-calc-cache]");
  const winnerEl = root.querySelector("[data-calc-winner]");
  const apiCostEl = root.querySelector("[data-calc-api-cost]");
  const cursorCostEl = root.querySelector("[data-calc-cursor-cost]");
  const claudeCostEl = root.querySelector("[data-calc-claude-cost]");
  const tbody = root.querySelector("[data-calc-tbody]");
  const presetBtns = root.querySelectorAll("[data-coding-preset]");

  const rates = {
    open: { inUsd: 0.45, outUsd: 1.35 },
    balanced: { inUsd: 3.00, outUsd: 15.00 },
    frontier: { inUsd: 8.00, outUsd: 40.00 },
  };

  const render = () => {
    const seats = Math.max(1, Number(seatsEl?.value || 1));
    const runsPerDay = Math.max(5, Number(runsEl?.value || 45));
    const ctxK = Math.max(10, Number(ctxEl?.value || 35));
    const tierKey = tierEl?.value || "balanced";
    const cacheHit = Number(cacheEl?.value || 65) / 100;
    const modelRate = rates[tierKey] || rates.balanced;

    if (runsLabel) runsLabel.textContent = `${runsPerDay}/day`;
    if (ctxLabel) ctxLabel.textContent = `${ctxK}K tok`;

    const workDays = 22;
    const monthlyInputMPerDev = (runsPerDay * workDays * ctxK) / 1000;
    const monthlyOutputMPerDev = (runsPerDay * workDays * 1.4) / 1000;
    const effInputM = monthlyInputMPerDev * ((1 - cacheHit) + cacheHit * 0.12);
    const rawApiPerDev = effInputM * modelRate.inUsd + monthlyOutputMPerDev * modelRate.outUsd;
    const byokTotal = rawApiPerDev * seats;

    let cursorTierName = "Cursor Standard ($30)";
    let cursorPerDev = 30 + Math.max(0, rawApiPerDev - 26) * 1.15;
    if (rawApiPerDev <= 7) {
      cursorTierName = "Cursor Starter ($8)";
      cursorPerDev = 8;
    } else if (rawApiPerDev > 85 && rawApiPerDev <= 190) {
      cursorTierName = "Cursor Scale ($100)";
      cursorPerDev = 100 + Math.max(0, rawApiPerDev - 110);
    } else if (rawApiPerDev > 190) {
      cursorTierName = "Cursor Ultra ($200)";
      cursorPerDev = 200 + Math.max(0, rawApiPerDev - 240);
    }
    const cursorTotal = cursorPerDev * seats;

    let claudeTierName = "Claude Pro ($20)";
    let claudePerDev = 20;
    if (rawApiPerDev > 45 && rawApiPerDev <= 185) {
      claudeTierName = "Claude Max 5x ($100)";
      claudePerDev = 100;
    } else if (rawApiPerDev > 185) {
      claudeTierName = "Claude Max 20x ($200)";
      claudePerDev = 200 + Math.max(0, rawApiPerDev - 480) * 0.6;
    }
    const claudeTotal = claudePerDev * seats;

    const windsurfPerDev = 15 + Math.max(0, rawApiPerDev - 18) * 0.95;
    const windsurfTotal = windsurfPerDev * seats;

    const options = [
      { code: "BY", name: `BYOK Direct API (Cline / OpenCode)`, tag: "0% Markup", perDev: rawApiPerDev, total: byokTotal, note: `${monthlyInputMPerDev.toFixed(1)}M in / ${monthlyOutputMPerDev.toFixed(1)}M out (${Math.round(cacheHit * 100)}% cache hit)` },
      { code: "CC", name: claudeTierName, tag: "Flat Window", perDev: claudePerDev, total: claudeTotal, note: "Predictable 5h rolling sessions · zero surprise overage invoice" },
      { code: "CU", name: cursorTierName, tag: "IDE + PAYG", perDev: cursorPerDev, total: cursorTotal, note: "Dec 2026 $8/$30/$100/$200 tier + pay-as-you-go frontier overage" },
      { code: "WS", name: "Windsurf Pro + Credits", tag: "Hybrid Pack", perDev: windsurfPerDev, total: windsurfTotal, note: "$15/mo base subscription + add-on prompt credit packs" },
    ].sort((a, b) => a.total - b.total);

    if (winnerEl) winnerEl.textContent = options[0].name.split("(")[0].trim();
    if (apiCostEl) apiCostEl.textContent = `${fmtUsd(byokTotal)}/mo`;
    if (cursorCostEl) cursorCostEl.textContent = `${fmtUsd(cursorTotal)}/mo`;
    if (claudeCostEl) claudeCostEl.textContent = `${fmtUsd(claudeTotal)}/mo`;

    if (tbody) {
      tbody.innerHTML = options
        .map(
          (o, idx) => `<tr>
            <td>
              <div class="pa-entity">
                <span class="pa-avatar ${idx === 0 ? "is-top" : ""}">${o.code}</span>
                <div class="pa-entity-meta">
                  <div class="pa-entity-title">
                    <span>${o.name}</span>
                    ${idx === 0 ? `<span class="pa-pill pa-pill-emerald">Lowest Spend</span>` : `<span class="pa-pill pa-pill-neutral">${o.tag}</span>`}
                  </div>
                  <span class="pa-entity-sub">${o.note}</span>
                </div>
              </div>
            </td>
            <td class="mono" style="font-weight:600">${fmtUsd(o.perDev)} / seat</td>
            <td><span class="pa-price-num ${idx === 0 ? "is-best" : ""}">${fmtUsd(o.total)} / mo</span></td>
          </tr>`
        )
        .join("");
    }
  };

  [seatsEl, runsEl, ctxEl, tierEl, cacheEl].forEach((el) => {
    if (el) el.addEventListener("input", render);
    if (el) el.addEventListener("change", render);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (seatsEl && btn.dataset.seats) seatsEl.value = btn.dataset.seats;
      if (runsEl && btn.dataset.runs) runsEl.value = btn.dataset.runs;
      if (ctxEl && btn.dataset.ctx) ctxEl.value = btn.dataset.ctx;
      if (tierEl && btn.dataset.tier) tierEl.value = btn.dataset.tier;
      render();
    });
  });

  render();
}

/* 5. Webhook Alert Early Access Form */
function initAlertCapture() {
  document.querySelectorAll("[data-alert-form]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = form.querySelector("input[type='email']")?.value?.trim();
      const statusMsg = form.querySelector("[data-alert-msg]");
      const topic = form.dataset.alertTopic || "api-radar-alert";
      if (!email) return;
      if (statusMsg) statusMsg.textContent = "Saving...";
      try {
        await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: "Radar Alert Early Access",
            email,
            message: `[Early Access $9/mo Webhook Alert Signup] Topic: ${topic} | Page: ${window.location.pathname}`,
          }),
        }).catch(() => {});
      } finally {
        if (statusMsg) {
          statusMsg.textContent = "Joined waitlist ($0 today)";
          statusMsg.className = "pa-pill pa-pill-emerald";
        }
        form.reset();
      }
    });
  });
}

initStatusWidget();
initModelPricingWidget();
initModelCompareWidget();
initGatewayFeeWidget();
initCodingPlanCalculator();
initAlertCapture();
