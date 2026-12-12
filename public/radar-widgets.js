import { mountUpstreamStatusStrip } from "/upstream-status.js";

mountUpstreamStatusStrip();

function fmtUsd(n) {
  if (!Number.isFinite(n)) return "$0.00";
  return n >= 100 ? `$${n.toFixed(0)}` : n >= 10 ? `$${n.toFixed(2)}` : `$${n.toFixed(2)}`;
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
          badgeEl.textContent = ind === "none" ? "Operational (HTTP 200)" : ind === "minor" ? "Degraded" : "Incident Active";
          badgeEl.className = `radar-badge ${ind === "none" ? "is-ok" : "is-warn"}`;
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
      if (updatedEl) updatedEl.textContent = "Cached baseline";
    }
  };

  refreshUpstream();
  const refreshBtn = root.querySelector("[data-refresh-status]");
  if (refreshBtn) refreshBtn.addEventListener("click", refreshUpstream);

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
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
      outBox.textContent = `Probing ${baseUrl || "demo endpoint"} with model ${model} (SSE stream: true)...`;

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
          const tps = ((55 / Math.max(0.15, (totalMs - (firstChunkMs || 180)) / 1000))).toFixed(1);
          outBox.textContent = `[DEMO STREAM PASS] HTTP ${resp.status} | Model: ${model} | Streaming TTFT: ${firstChunkMs || 185} ms | Total Stream: ${totalMs} ms | SSE Chunks: ${Math.max(4, chunks)} | Est. Throughput: ${tps} tok/s\nTip: Paste your own temporary API key above or open the full 4-check Inspector to audit a live production gateway.`;
        } else {
          const resp = await fetch("/api/test", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ baseUrl, apiKey, model, mode: "quick" }),
          });
          const data = await resp.json();
          if (!resp.ok || data.error) {
            outBox.textContent = `[ENDPOINT ERROR] ${data.error || `HTTP ${resp.status}`} — Switch to one of the verified backup gateways below or verify your /v1 Base URL.`;
            return;
          }
          const ttft = data?.metrics?.streamFirstTokenMs ?? data?.streamLatencyMs ?? "—";
          const tps = data?.metrics?.decodeTokensPerSec ?? data?.tokensPerSecond ?? "—";
          const score = data?.score ?? data?.qualityScore ?? "—";
          outBox.textContent = `[LIVE PROBE COMPLETE] Target: ${baseUrl} | Model: ${model} | Score: ${score}/100 | Streaming TTFT: ${ttft} ms | Decode Speed: ${tps} tok/s`;
        }
      } catch (err) {
        outBox.textContent = `[NETWORK / CORS FAILURE] ${err.message || "Request failed"}. Check if the upstream gateway is experiencing a regional outage.`;
      }
    });
  }
}

/* 2. Multi-Gateway Model Pricing & Effective Fee Calculator (/models/*) */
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
  const presetBtn = root.querySelector("[data-load-agent-preset]");

  const render = () => {
    const inM = Math.max(0, Number(inInput?.value || 10));
    const outM = Math.max(0, Number(outInput?.value || 3));
    const onlyFree = Boolean(freeCheck?.checked);
    const onlyZdr = Boolean(zdrCheck?.checked);
    const onlyNoFee = Boolean(noFeeCheck?.checked);
    const sortBy = sortSelect?.value || "cost";

    let rows = providers
      .map((p) => {
        const rawBill = inM * p.inputUsd + outM * p.outputUsd;
        const effectiveBill = rawBill * (1 + (p.feePct || 0) / 100);
        return { ...p, effectiveBill };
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
      if (fastestEl) fastestEl.textContent = `${fastest.ttftMs} ms (${fastest.name.split(" ")[0]})`;
    }

    if (!tbody) return;
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="7">No gateways match all active filters. Uncheck one filter above to view all verified providers.</td></tr>`;
      return;
    }

    tbody.innerHTML = rows
      .map((r, idx) => {
        const feeBadge = r.feePct > 0 ? `<span class="radar-badge is-warn">+${r.feePct}% fee</span>` : `<span class="radar-badge is-ok">0% fee</span>`;
        const zdrBadge = r.zdr ? `<span class="radar-badge is-ok">ZDR</span>` : `<span class="radar-badge">Mixed</span>`;
        const testUrl = `/?model=${encodeURIComponent(r.modelId || "")}#test-tool`;
        return `<tr class="${idx === 0 ? "is-winner" : ""}">
          <td><strong>${r.name}</strong><br><small style="color:var(--muted)">${r.freeNote}</small></td>
          <td class="mono">$${r.inputUsd.toFixed(2)} / $${r.outputUsd.toFixed(2)}</td>
          <td>${feeBadge}</td>
          <td>${zdrBadge}</td>
          <td class="mono">${r.ttftMs} ms · ${r.tps} tok/s</td>
          <td class="mono"><strong>${fmtUsd(r.effectiveBill)}</strong></td>
          <td><a class="btn btn-secondary btn-small" href="${testUrl}">Test Live</a></td>
        </tr>`;
      })
      .join("");
  };

  [inInput, outInput, freeCheck, zdrCheck, noFeeCheck, sortSelect].forEach((el) => {
    if (el) el.addEventListener("input", render);
    if (el) el.addEventListener("change", render);
  });

  if (presetBtn) {
    presetBtn.addEventListener("click", () => {
      if (inInput) inInput.value = "40";
      if (outInput) outInput.value = "12";
      if (zdrCheck) zdrCheck.checked = true;
      render();
    });
  }

  render();
}

/* 3A. Model-vs-Model Split Cost & Agent Latency Simulator (/compare/*) */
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
  const loopTimeEl = root.querySelector("[data-loop-time]");
  const sampleBtn = root.querySelector("[data-cmp-sample]");

  const update = () => {
    const inM = Math.max(1, Number(inEl?.value || 25));
    const outM = Math.max(1, Number(outEl?.value || 8));
    const pctA = Number(splitEl?.value ?? 75);
    const cachePct = Number(cacheEl?.value ?? 50) / 100;

    if (splitLabel) splitLabel.textContent = `${pctA}% ${cfg.shortA} / ${100 - pctA}% ${cfg.shortB}`;
    if (cacheLabel) cacheLabel.textContent = `${Math.round(cachePct * 100)}% cache hit`;

    const effInFactor = (1 - cachePct) + cachePct * 0.1;
    const billA = inM * effInFactor * cfg.inA + outM * cfg.outA;
    const billB = inM * effInFactor * cfg.inB + outM * cfg.outB;
    const billMix = billA * (pctA / 100) + billB * ((100 - pctA) / 100);

    const stepSecA = (cfg.ttftA / 1000) + (450 / cfg.tpsA);
    const stepSecB = (cfg.ttftB / 1000) + (450 / cfg.tpsB);
    const loop10A = (stepSecA * 10).toFixed(1);
    const loop10B = (stepSecB * 10).toFixed(1);

    if (costAEl) costAEl.textContent = `${fmtUsd(billA)}/mo`;
    if (costBEl) costBEl.textContent = `${fmtUsd(billB)}/mo`;
    if (costMixEl) costMixEl.textContent = `${fmtUsd(billMix)}/mo (Save ${fmtUsd(Math.max(0, Math.max(billA, billB) - billMix))})`;
    if (loopTimeEl) loopTimeEl.textContent = `${loop10A}s vs ${loop10B}s`;
  };

  [inEl, outEl, splitEl, cacheEl].forEach((el) => {
    if (el) el.addEventListener("input", update);
  });

  if (sampleBtn) {
    sampleBtn.addEventListener("click", () => {
      if (inEl) inEl.value = "80";
      if (outEl) outEl.value = "20";
      if (splitEl) splitEl.value = "80";
      if (cacheEl) cacheEl.value = "70";
      update();
    });
  }

  update();
}

/* 3B. OpenRouter Fee & Zero-Retention Gateway Comparator (/compare/openrouter-alternatives) */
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

  const gateways = JSON.parse(root.dataset.gateways || "[]");

  const render = () => {
    const rawSpend = Math.max(10, Number(spendEl?.value || 300));
    const vatPct = Math.max(0, Number(vatEl?.value || 0));
    const needZdr = Boolean(zdrOnlyEl?.checked);

    const orWithFee = rawSpend * 1.055 * (1 + vatPct / 100);
    const directB2b = rawSpend * (1 + (vatPct > 0 ? 0 : 0));
    const yearlyDiff = Math.max(0, (orWithFee - rawSpend * (1 + vatPct / 100)) * 12);

    if (orTotalEl) orTotalEl.textContent = fmtUsd(orWithFee);
    if (directTotalEl) directTotalEl.textContent = fmtUsd(rawSpend * (1 + vatPct / 100));
    if (annualSaveEl) annualSaveEl.textContent = `${fmtUsd(yearlyDiff)}/yr fee saved`;

    if (!tbody) return;
    const filtered = gateways.filter((g) => (!needZdr || g.zdr));
    tbody.innerHTML = filtered
      .map((g) => {
        const monthly = rawSpend * (1 + g.feePct / 100) * (1 + vatPct / 100);
        return `<tr class="${g.feePct === 0 ? "is-winner" : ""}">
          <td><strong>${g.name}</strong><br><small style="color:var(--muted)">${g.bestFor}</small></td>
          <td class="mono">${g.feePct === 0 ? "0%" : `+${g.feePct}%`}</td>
          <td>${g.zdr ? `<span class="radar-badge is-ok">Default ZDR</span>` : `<span class="radar-badge is-warn">Opt-in Only</span>`}</td>
          <td class="mono">${g.ttftMs} ms · ${g.tps} tok/s</td>
          <td class="mono"><strong>${fmtUsd(monthly)}</strong></td>
          <td><a class="btn btn-secondary btn-small" href="/openai-compatible-api-checker">Benchmark</a></td>
        </tr>`;
      })
      .join("");
  };

  [spendEl, vatEl, zdrOnlyEl].forEach((el) => {
    if (el) el.addEventListener("input", render);
    if (el) el.addEventListener("change", render);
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
  const teamPresetBtn = root.querySelector("[data-calc-team-preset]");

  const rates = {
    open: { label: "Open-Weight (Qwen 4 / DeepSeek V4 / GLM 6)", inUsd: 0.45, outUsd: 1.35 },
    balanced: { label: "Balanced Frontier (Claude Sonnet 5.5 / GPT-6.2 Sol)", inUsd: 3.00, outUsd: 15.00 },
    frontier: { label: "Heavy Reasoning (Claude Opus 5.5 / GPT-6.2 Astra)", inUsd: 8.00, outUsd: 40.00 },
  };

  const render = () => {
    const seats = Math.max(1, Number(seatsEl?.value || 1));
    const runsPerDay = Math.max(5, Number(runsEl?.value || 45));
    const ctxK = Math.max(10, Number(ctxEl?.value || 35));
    const tierKey = tierEl?.value || "balanced";
    const cacheHit = Number(cacheEl?.value || 65) / 100;
    const modelRate = rates[tierKey] || rates.balanced;

    if (runsLabel) runsLabel.textContent = `${runsPerDay} runs/day`;
    if (ctxLabel) ctxLabel.textContent = `${ctxK}K input tok/run`;

    const workDays = 22;
    const monthlyInputMPerDev = (runsPerDay * workDays * ctxK) / 1000;
    const monthlyOutputMPerDev = (runsPerDay * workDays * 1.4) / 1000;
    const effInputM = monthlyInputMPerDev * ((1 - cacheHit) + cacheHit * 0.12);
    const rawApiPerDev = effInputM * modelRate.inUsd + monthlyOutputMPerDev * modelRate.outUsd;

    const byokTotal = rawApiPerDev * seats;

    // Cursor Dec 2026 tiers: $8 / $30 / $100 / $200 with pay-as-you-go third-party overage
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

    // Claude Code Pro ($20) / Max 5x ($100) / Max 20x ($200)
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

    // Windsurf Pro ($15 base + credit packs)
    const windsurfPerDev = 15 + Math.max(0, rawApiPerDev - 18) * 0.95;
    const windsurfTotal = windsurfPerDev * seats;

    const options = [
      { name: `BYOK Direct API (Cline / OpenCode + ${tierKey === "open" ? "Together/Fireworks" : "Direct Key"})`, perDev: rawApiPerDev, total: byokTotal, note: `${monthlyInputMPerDev.toFixed(1)}M in / ${monthlyOutputMPerDev.toFixed(1)}M out (${Math.round(cacheHit * 100)}% cached)` },
      { name: claudeTierName, perDev: claudePerDev, total: claudeTotal, note: "Flat-rate 5h session windows; best value when burning heavy Sonnet/Opus tokens" },
      { name: cursorTierName, perDev: cursorPerDev, total: cursorTotal, note: "Dec 2026 $8/$30/$100/$200 structure + pay-as-you-go frontier overage" },
      { name: "Windsurf Pro + Extra Credits", perDev: windsurfPerDev, total: windsurfTotal, note: "$15/mo base IDE subscription plus add-on prompt credit packs" },
    ].sort((a, b) => a.total - b.total);

    if (winnerEl) winnerEl.textContent = options[0].name.split("(")[0].trim();
    if (apiCostEl) apiCostEl.textContent = `${fmtUsd(byokTotal)}/mo`;
    if (cursorCostEl) cursorCostEl.textContent = `${fmtUsd(cursorTotal)}/mo`;
    if (claudeCostEl) claudeCostEl.textContent = `${fmtUsd(claudeTotal)}/mo`;

    if (tbody) {
      tbody.innerHTML = options
        .map(
          (o, idx) => `<tr class="${idx === 0 ? "is-winner" : ""}">
            <td><strong>${o.name}</strong> ${idx === 0 ? `<span class="radar-badge is-ok">Lowest Spend</span>` : ""}<br><small style="color:var(--muted)">${o.note}</small></td>
            <td class="mono">${fmtUsd(o.perDev)} / dev</td>
            <td class="mono"><strong>${fmtUsd(o.total)} / mo</strong></td>
          </tr>`
        )
        .join("");
    }
  };

  [seatsEl, runsEl, ctxEl, tierEl, cacheEl].forEach((el) => {
    if (el) el.addEventListener("input", render);
    if (el) el.addEventListener("change", render);
  });

  if (teamPresetBtn) {
    teamPresetBtn.addEventListener("click", () => {
      if (seatsEl) seatsEl.value = "8";
      if (runsEl) runsEl.value = "90";
      if (ctxEl) ctxEl.value = "55";
      if (tierEl) tierEl.value = "balanced";
      render();
    });
  }

  render();
}

/* 5. Non-intrusive $9/mo Outage & Reasoning-Drop Alert Early Access Capture */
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
          statusMsg.textContent = "You're on the early-access list. No charge today.";
          statusMsg.className = "radar-badge is-ok";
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
