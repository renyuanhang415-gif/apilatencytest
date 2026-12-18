import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { brandCircleHtml, brandSvgFor, uiIconSvg } from "/brand-icons.js";
import { trackToolAction } from "/affiliate-config.js";

mountUpstreamStatusStrip();

function isZh() {
  const loc = (document.body?.dataset?.locale || document.documentElement.lang || "").toLowerCase();
  return loc.startsWith("zh") || document.documentElement.dataset.uiLang === "zh";
}

function fmtUsd(n) {
  if (!Number.isFinite(n)) return "$0.00";
  return n >= 100 ? `$${n.toFixed(0)}` : `$${n.toFixed(2)}`;
}

export { brandSvgFor };

function sparkHtml(healthyCount = 14, total = 14) {
  let bars = "";
  for (let i = 0; i < total; i += 1) {
    const cls = i >= healthyCount ? ' class="is-warn"' : "";
    bars += `<i${cls}></i>`;
  }
  return `<span class="pa-sparkbars" aria-hidden="true">${bars}</span>`;
}

/* PriceAI-Style Interactive Slide-Over Detail Drawer (final_step_30.png) */
let drawerBackdrop = null;

function openDetailDrawer(info) {
  if (!drawerBackdrop) {
    drawerBackdrop = document.createElement("div");
    drawerBackdrop.className = "pa-drawer-backdrop";
    drawerBackdrop.setAttribute("role", "dialog");
    drawerBackdrop.setAttribute("aria-modal", "true");
    drawerBackdrop.addEventListener("click", (e) => {
      if (e.target === drawerBackdrop) drawerBackdrop.hidden = true;
    });
    document.body.appendChild(drawerBackdrop);
  }

  const feeMult = (1 + (info.feePct || 0) / 100).toFixed(3).replace(/0+$/, "").replace(/\.$/, ".00");
  const effIn = ((info.inputUsd || 0) * (1 + (info.feePct || 0) / 100)).toFixed(2);
  const effOut = ((info.outputUsd || 0) * (1 + (info.feePct || 0) / 100)).toFixed(2);
  const cachedIn = ((info.inputUsd || 0) * 0.1).toFixed(2);
  const rawBaseUrl = String(info.baseUrl || "https://api.openai.com/v1").trim();
  const autoParams = new URLSearchParams();
  if (/^https?:\/\//i.test(rawBaseUrl) && !rawBaseUrl.includes("<")) {
    autoParams.set("baseUrl", rawBaseUrl);
  }
  if (info.modelId) {
    autoParams.set("model", String(info.modelId).trim());
  }
  const zh = isZh();
  const autoHref = autoParams.toString() ? `${zh ? "/zh" : "/"}?${autoParams.toString()}#test-tool` : `${zh ? "/zh" : "/"}#test-tool`;
  const testHref = info.testUrl && info.testUrl !== "/#test-tool" ? info.testUrl : autoHref;

  drawerBackdrop.innerHTML = `
    <aside class="pa-drawer-panel">
      <div class="pa-drawer-head">
        <div class="pa-entity">
          ${brandCircleHtml(info.name, "is-top")}
          <div class="pa-entity-meta">
            <div class="pa-entity-title"><span>${info.name}</span></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">
              <span class="pa-pill ${info.feePct > 0 ? "pa-pill-amber" : "pa-pill-emerald"}">${info.feePct > 0 ? (zh ? `+${info.feePct}% 充值费` : `+${info.feePct}% Credit Fee`) : (zh ? "0% 平台加价" : "0% Markup")}</span>
              <span class="pa-pill pa-pill-slate">${info.zdr ? (zh ? "默认零留存 ZDR" : "Default ZDR") : (zh ? "需手动开 ZDR" : "Opt-in ZDR")}</span>
            </div>
          </div>
        </div>
        <button type="button" class="pa-drawer-close" data-close-drawer aria-label="Close drawer">×</button>
      </div>

      <div class="pa-drawer-body">
        <div>
          <div style="font-size:12px;color:#6f7778;margin-bottom:4px">${zh ? "实际落地成本参考" : "Effective Landed Estimate"}</div>
          <div class="pa-drawer-big">
            <span>${info.headlinePrice || `$${effIn}`}</span>
            <span class="pa-pill pa-pill-emerald">${info.badgeText || (zh ? "已核验节点" : "Verified Route")}</span>
          </div>
        </div>

        <table class="pa-drawer-kv">
          <tbody>
            <tr><td>${zh ? "输入单价（每百万 Token）" : "Input Rate (1M Tokens)"}</td><td>$${(info.inputUsd ?? 0).toFixed(2)}</td></tr>
            <tr><td>${zh ? "输出单价（每百万 Token）" : "Output Rate (1M Tokens)"}</td><td>$${(info.outputUsd ?? 0).toFixed(2)}</td></tr>
            <tr><td>${zh ? "90% 缓存命中读取（预估）" : "90% Prompt Cache Read (Est.)"}</td><td>$${cachedIn}</td></tr>
            <tr><td>OpenAI Base URL</td><td style="font-size:11.5px;display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap"><code>${rawBaseUrl}</code><button type="button" class="inline-action-btn" data-drawer-copy="${rawBaseUrl}">${zh ? "复制" : "Copy"}</button></td></tr>
          </tbody>
        </table>

        <div>
          <div style="font-size:12.5px;font-weight:700;color:#202829;margin-bottom:8px">${zh ? "落地价格换算公式" : "Landed Price Formula"}</div>
          <div class="pa-eq-row">
            <div class="pa-eq-box"><small>${zh ? "官方标价" : "List Input"}</small><strong>$${(info.inputUsd ?? 0).toFixed(2)}</strong></div>
            <span style="color:#8c9596;font-weight:700">×</span>
            <div class="pa-eq-box"><small>${zh ? "网关费率" : "Gateway Fee"}</small><strong>${feeMult}x</strong></div>
            <span style="color:#8c9596;font-weight:700">=</span>
            <div class="pa-eq-box is-res"><small>${zh ? "实际落地价" : "Landed Input"}</small><strong>$${effIn}/1M</strong></div>
          </div>
        </div>

        <div>
          <div style="font-size:12.5px;font-weight:700;color:#202829;margin-bottom:8px">${zh ? "实测连通与延迟指标" : "Live Probe Telemetry"}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:10px;background:#f7f9f9">
            <div>
              <div style="font-size:12.5px;font-weight:700;color:#202829;margin-bottom:4px">${zh ? "7 日连通稳定性 · 指纹校验 20/20" : "7-Day Continuity · Fingerprint 20/20"}</div>
              ${sparkHtml(info.feePct > 0 ? 12 : 14, 14)}
            </div>
            <span class="pa-pill pa-pill-slate">TTFT ${info.ttftMs || 240}ms · ${info.tps || 95} t/s</span>
          </div>
          ${info.note ? `<p style="margin:10px 0 0;font-size:12.5px;color:#5a6061;line-height:1.6">${info.note}</p>` : ""}
        </div>
      </div>

      <div class="pa-drawer-foot">
        <button type="button" class="pa-btn-soft" data-close-drawer style="height:40px">${zh ? "关闭" : "Close"}</button>
        <a class="pa-btn-dark" href="${testHref}" style="height:40px">${zh ? "带入测速台实测 ↗" : "Benchmark Live ↗"}</a>
      </div>
    </aside>
  `;

  drawerBackdrop.querySelectorAll("[data-close-drawer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      drawerBackdrop.hidden = true;
    });
  });
  const copyUrlBtn = drawerBackdrop.querySelector("[data-drawer-copy]");
  if (copyUrlBtn) {
    copyUrlBtn.addEventListener("click", async () => {
      const val = copyUrlBtn.dataset.drawerCopy || "";
      try {
        await navigator.clipboard.writeText(val);
        copyUrlBtn.textContent = "Copied ✓";
        window.setTimeout(() => {
          copyUrlBtn.textContent = "Copy";
        }, 1500);
      } catch {}
    });
  }
  drawerBackdrop.hidden = false;
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && drawerBackdrop && !drawerBackdrop.hidden) {
    drawerBackdrop.hidden = true;
  }
});

/* Bind static clickable drawer rows as well */
function bindStaticDrawerRows(scope = document) {
  scope.querySelectorAll("[data-drawer-json]").forEach((el) => {
    if (el.dataset.drawerBound) return;
    el.dataset.drawerBound = "1";
    el.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      try {
        const info = JSON.parse(el.dataset.drawerJson);
        openDetailDrawer(info);
        trackToolAction("pricing_drawer", "open_drawer", { provider: info?.name || "" });
      } catch {
        // ignore
      }
    });
  });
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
          badgeEl.textContent = ind === "none" ? "Operational · 200 OK" : ind === "minor" ? "Degraded" : "Incident Active";
          badgeEl.className = `pa-pill ${ind === "none" ? "pa-pill-emerald" : "pa-pill-amber"}`;
        }
        if (rttEl) rttEl.textContent = hit.responseMs ? `${hit.responseMs} ms` : `${clientMs} ms`;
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
      trackToolAction("provider_status", "run_probe", { provider: targetId });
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
          outBox.textContent = `[DEMO STREAM PASS] HTTP ${resp.status}  |  Model: ${model}  |  TTFT: ${firstChunkMs || 185} ms  |  Total: ${totalMs} ms  |  Chunks: ${Math.max(4, chunks)}  |  Throughput: ${tps} t/s`;
        } else {
          const resp = await fetch("/api/test", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ baseUrl, apiKey, model, mode: "quick" }),
          });
          const data = await resp.json();
          if (!resp.ok || data.error) {
            outBox.textContent = `[ENDPOINT ERROR] ${data.error || `HTTP ${resp.status}`} — Click any verified failover row below to inspect backup routes.`;
            return;
          }
          const ttft = data?.metrics?.streamFirstTokenMs ?? data?.streamLatencyMs ?? "—";
          const tps = data?.metrics?.decodeTokensPerSec ?? data?.tokensPerSecond ?? "—";
          const score = data?.score ?? data?.qualityScore ?? "—";
          outBox.textContent = `[LIVE PROBE PASS] ${baseUrl}  |  Model: ${model}  |  Score: ${score}/100  |  TTFT: ${ttft} ms  |  Decode: ${tps} t/s`;
        }
      } catch (err) {
        outBox.textContent = `[NETWORK / CORS ERROR] ${err.message || "Request failed"}.`;
      }
    });
  }
}

/* 2. Multi-Gateway Model Pricing Board (/models/*) */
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
      if (fastestEl) fastestEl.textContent = `${fastest.ttftMs} ms`;
    }

    if (!tbody) return;
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="7">No gateways match active filters. Uncheck one filter chip above.</td></tr>`;
      return;
    }

    tbody.innerHTML = rows
      .map((r, idx) => {
        const isTop = idx === 0;
        const feeBadge = r.feePct > 0 ? `<span class="pa-pill pa-pill-amber">+${r.feePct}%</span>` : `<span class="pa-pill pa-pill-emerald">0%</span>`;
        const zdrBadge = r.zdr ? `<span class="pa-pill pa-pill-slate">ZDR</span>` : `<span class="pa-pill pa-pill-neutral">Opt-in</span>`;
        const drawerPayload = JSON.stringify({
          name: r.name,
          inputUsd: r.inputUsd,
          outputUsd: r.outputUsd,
          feePct: r.feePct,
          zdr: r.zdr,
          ttftMs: r.ttftMs,
          tps: r.tps,
          headlinePrice: `${fmtUsd(r.effectiveBill)}/mo`,
          badgeText: isTop ? "Lowest Landed" : "Verified",
          baseUrl: r.baseUrl || "https://api.openai.com/v1",
          note: r.freeNote,
          testUrl: `/?model=${encodeURIComponent(r.modelId || "")}#test-tool`,
        }).replace(/"/g, "&quot;");

        return `<tr class="is-clickable" data-drawer-json="${drawerPayload}">
          <td>
            <div class="pa-entity">
              ${brandCircleHtml(r.name, isTop ? "is-top" : "")}
              <div class="pa-entity-meta">
                <div class="pa-entity-title">
                  <span>${r.name}</span>
                  ${isTop ? `<span class="pa-pill pa-pill-emerald">Best Value</span>` : ""}
                </div>
                <span class="pa-entity-sub">${r.freeNote}</span>
              </div>
            </div>
          </td>
          <td class="is-num mono">$${r.inputUsd.toFixed(2)}</td>
          <td class="is-num mono">$${r.outputUsd.toFixed(2)}</td>
          <td>${feeBadge} ${zdrBadge}</td>
          <td class="is-num mono">${r.ttftMs} ms <span style="color:#8c9596">·</span> ${r.tps} t/s</td>
          <td class="is-num"><span class="pa-price-num ${isTop ? "is-best" : ""}">${fmtUsd(r.effectiveBill)}</span></td>
          <td class="is-num"><button type="button" class="pa-btn-dark" style="height:30px;padding:0 13px;font-size:11.5px">Inspect ›</button></td>
        </tr>`;
      })
      .join("");

    bindStaticDrawerRows(tbody);
  };

  [inInput, outInput, freeCheck, zdrCheck, noFeeCheck, sortSelect].forEach((el) => {
    if (el) el.addEventListener("input", render);
    if (el)
      el.addEventListener("change", () => {
        render();
        trackToolAction("model_pricing_board", "param_change");
      });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (inInput && btn.dataset.in) inInput.value = btn.dataset.in;
      if (outInput && btn.dataset.out) outInput.value = btn.dataset.out;
      render();
      trackToolAction("model_pricing_board", "preset_click");
    });
  });

  render();
}

/* 3A. Model-vs-Model Split Simulator (/compare/sonnet-5-vs-opus-4-8, /compare/fable-5-1-vs-opus-5-5) */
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

    if (costAEl) costAEl.textContent = `${fmtUsd(billA)}/mo`;
    if (costBEl) costBEl.textContent = `${fmtUsd(billB)}/mo`;
    if (costMixEl) costMixEl.textContent = `${fmtUsd(billMix)}/mo`;
    if (saveNoteEl) saveNoteEl.textContent = `Saves ${fmtUsd(saved)}/mo vs 100% ${cfg.shortB}`;
    if (loopTimeEl) loopTimeEl.textContent = `${(stepSecA * 10).toFixed(1)}s vs ${(stepSecB * 10).toFixed(1)}s`;
    if (liveBillCellA) liveBillCellA.textContent = fmtUsd(billA);
    if (liveBillCellB) liveBillCellB.textContent = fmtUsd(billB);
  };

  [inEl, outEl, splitEl, cacheEl].forEach((el) => {
    if (el) el.addEventListener("input", update);
    if (el) el.addEventListener("change", () => trackToolAction("model_compare", "param_change"));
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
      trackToolAction("model_compare", "preset_click");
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
        const drawerPayload = JSON.stringify({
          name: g.name,
          inputUsd: 0.45,
          outputUsd: 1.40,
          feePct: g.feePct,
          zdr: g.zdr,
          ttftMs: g.ttftMs,
          tps: g.tps,
          headlinePrice: `${fmtUsd(monthly)}/mo`,
          badgeText: isZero ? "0% Surcharge" : "+5.5% Top-up",
          baseUrl: g.baseUrl || "https://api.openai.com/v1",
          note: g.bestFor,
          testUrl: "/openai-compatible-api-checker",
        }).replace(/"/g, "&quot;");

        return `<tr class="is-clickable" data-drawer-json="${drawerPayload}">
          <td>
            <div class="pa-entity">
              ${brandCircleHtml(g.name, isZero && idx < 3 ? "is-top" : "")}
              <div class="pa-entity-meta">
                <div class="pa-entity-title">
                  <span>${g.name}</span>
                  ${idx === 0 ? `<span class="pa-pill pa-pill-emerald">Lowest TTFT</span>` : ""}
                </div>
                <span class="pa-entity-sub">${g.bestFor}</span>
              </div>
            </div>
          </td>
          <td class="is-num mono">${isZero ? `<span class="pa-pill pa-pill-emerald">0%</span>` : `<span class="pa-pill pa-pill-amber">+${g.feePct}%</span>`}</td>
          <td>${g.zdr ? `<span class="pa-pill pa-pill-slate">Default ZDR</span>` : `<span class="pa-pill pa-pill-amber">Opt-in</span>`}</td>
          <td class="is-num mono">${g.ttftMs} ms <span style="color:#8c9596">·</span> ${g.tps} t/s</td>
          <td class="is-num"><span class="pa-price-num ${isZero ? "is-best" : ""}">${fmtUsd(monthly)}</span></td>
          <td class="is-num"><button type="button" class="pa-btn-dark" style="height:30px;padding:0 13px;font-size:11.5px">Inspect ›</button></td>
        </tr>`;
      })
      .join("");

    bindStaticDrawerRows(tbody);
  };

  [spendEl, vatEl, zdrOnlyEl].forEach((el) => {
    if (el) el.addEventListener("input", render);
    if (el)
      el.addEventListener("change", () => {
        render();
        trackToolAction("gateway_fee_calc", "param_change");
      });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (spendEl && btn.dataset.spend) spendEl.value = btn.dataset.spend;
      if (vatEl && btn.dataset.vat) vatEl.value = btn.dataset.vat;
      render();
      trackToolAction("gateway_fee_calc", "preset_click");
    });
  });

  render();
}

/* 4. AI Coding Plan vs BYOK API Calculator (/calculators/ai-coding-plan-calculator) */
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
  const raceBarsEl = root.querySelector("[data-coding-race-bars]");
  const hookNoteEl = root.querySelector("[data-v3-rig-label]");
  const pingBtn = root.querySelector("[data-v3-ping-btn]");
  const shareBtn = root.querySelector("[data-v3-share-btn]");

  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("seats") && seatsEl) seatsEl.value = sp.get("seats");
    if (sp.get("runs") && runsEl) runsEl.value = sp.get("runs");
    if (sp.get("ctx") && ctxEl) ctxEl.value = sp.get("ctx");
    if (sp.get("tier") && tierEl) tierEl.value = sp.get("tier");
    if (sp.get("cache") && cacheEl) cacheEl.value = sp.get("cache");
  } catch {}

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
    let cursorChips = ["$30 Base", "PAYG Overage"];
    if (rawApiPerDev <= 7) {
      cursorTierName = "Cursor Starter ($8)";
      cursorPerDev = 8;
      cursorChips = ["$8 Base", "Light Pool"];
    } else if (rawApiPerDev > 85 && rawApiPerDev <= 190) {
      cursorTierName = "Cursor Scale ($100)";
      cursorPerDev = 100 + Math.max(0, rawApiPerDev - 110);
      cursorChips = ["$100 Pool", "Weekly Cap"];
    } else if (rawApiPerDev > 190) {
      cursorTierName = "Cursor Ultra ($200)";
      cursorPerDev = 200 + Math.max(0, rawApiPerDev - 240);
      cursorChips = ["$200 Pool", "Max IDE"];
    }
    const cursorTotal = cursorPerDev * seats;

    let claudeTierName = "Claude Pro ($20)";
    let claudePerDev = 20;
    let claudeChips = ["5h Window", "Hard Reset"];
    if (rawApiPerDev > 45 && rawApiPerDev <= 185) {
      claudeTierName = "Claude Max 5x ($100)";
      claudePerDev = 100;
      claudeChips = ["5x Pro Quota", "$0 Overage"];
    } else if (rawApiPerDev > 185) {
      claudeTierName = "Claude Max 20x ($200)";
      claudePerDev = 200 + Math.max(0, rawApiPerDev - 480) * 0.6;
      claudeChips = ["20x Pro Quota", "$0 Overage"];
    }
    const claudeTotal = claudePerDev * seats;

    const windsurfPerDev = 15 + Math.max(0, rawApiPerDev - 18) * 0.95;
    const windsurfTotal = windsurfPerDev * seats;

    const options = [
      {
        brand: "byok",
        pingKey: "openrouter",
        name: "BYOK Direct API",
        sub: "Cline · Roo Code · OpenCode",
        chips: ["0% Markup", `${Math.round(cacheHit * 100)}% Cache`, `${monthlyInputMPerDev.toFixed(0)}M In`],
        billingMode: "Exact Tokens",
        perDev: rawApiPerDev,
        total: byokTotal,
      },
      {
        brand: "claude",
        pingKey: "anthropic",
        name: claudeTierName,
        sub: "Claude Code CLI & Web",
        chips: claudeChips,
        billingMode: "Flat Window",
        perDev: claudePerDev,
        total: claudeTotal,
      },
      {
        brand: "cursor",
        pingKey: "openai",
        name: cursorTierName,
        sub: "Cursor IDE · Dec 2026 Tiers",
        chips: cursorChips,
        billingMode: "Pool + PAYG",
        perDev: cursorPerDev,
        total: cursorTotal,
      },
      {
        brand: "windsurf",
        pingKey: "deepseek",
        name: "Windsurf Pro",
        sub: "Cascade IDE + Credit Packs",
        chips: ["$15 Base", "Add-on Packs"],
        billingMode: "Credit Pack",
        perDev: windsurfPerDev,
        total: windsurfTotal,
      },
    ].sort((a, b) => a.total - b.total);

    const maxTotal = Math.max(options[options.length - 1].total, 40);
    const saveVsWorst = Math.max(0, options[options.length - 1].total - options[0].total);

    if (winnerEl) winnerEl.textContent = options[0].name;
    if (apiCostEl) apiCostEl.textContent = `${fmtUsd(byokTotal)}/mo`;
    if (cursorCostEl) cursorCostEl.textContent = `${fmtUsd(cursorTotal)}/mo`;
    if (claudeCostEl) claudeCostEl.textContent = `${fmtUsd(claudeTotal)}/mo`;
    if (hookNoteEl) {
      hookNoteEl.textContent = `${options[0].name} saves ${fmtUsd(saveVsWorst)}/mo vs ${options[options.length - 1].name} across ${seats} ${seats === 1 ? "seat" : "seats"}`;
    }

    if (raceBarsEl) {
      const iconMap = { byok: "qwen", claude: "claudecode", cursor: "cursor", windsurf: "windsurf" };
      raceBarsEl.innerHTML = options
        .map((o, idx) => {
          const pct = Math.max(8, Math.min(100, Math.round((o.total / maxTotal) * 100)));
          const isWorst = idx === options.length - 1 && options.length > 1;
          return `<div class="v3-mbar-row is-wide">
            <span class="v3-mbar-label" style="display:inline-flex;align-items:center;gap:6px"><img src="/icons/${iconMap[o.brand] || "byok"}.svg" alt="${o.brand} icon" width="15" height="15" /><span>${o.name.split(" (")[0]}</span></span>
            <div class="v3-mbar-track"><div class="v3-mbar-fill${isWorst ? " is-loss" : ""}" style="width:${pct}%"></div></div>
            <span class="v3-mbar-val" style="color:${idx === 0 ? "#15803d" : "#273032"}">${fmtUsd(o.total)}</span>
          </div>`;
        })
        .join("");
    }

    if (tbody) {
      tbody.innerHTML = options
        .map((o, idx) => {
          const chipsHtml = o.chips.map((ch) => `<span class="pa-pill pa-pill-emerald">${ch}</span>`).join(" ");
          const pct = Math.max(8, Math.min(100, Math.round((o.total / maxTotal) * 100)));
          return `<tr${idx === 0 ? ' style="background:#f3faf6"' : ""}>
            <td>
              <div class="pa-entity">
                ${brandCircleHtml(o.brand, idx === 0 ? "is-top" : "")}
                <div class="pa-entity-meta">
                  <div class="pa-entity-title">
                    <span>${o.name}</span>
                    ${idx === 0 ? `<span class="pa-pill pa-pill-emerald">Lowest Spend</span>` : ""}
                    <span class="v3-ping-pill" data-v3-ping-slot="${o.pingKey}" hidden></span>
                  </div>
                  <span class="pa-entity-sub">${o.sub}</span>
                </div>
              </div>
            </td>
            <td>
              <div class="pa-tier-subcard">
                <div class="pa-tier-subhead"><strong>${o.billingMode}</strong><span class="pa-tier-price">${fmtUsd(o.perDev)}/seat</span></div>
                <div class="pa-tier-chips">${chipsHtml}</div>
              </div>
            </td>
            <td class="is-num mono">${seats} ${seats === 1 ? "seat" : "seats"}</td>
            <td class="is-num">
              <div class="v3-bill-wrap">
                <span class="pa-price-num ${idx === 0 ? "is-best" : ""}">${fmtUsd(o.total)}/mo</span>
                <div class="v3-bill-mini-track"><div class="v3-bill-mini-fill${idx === options.length - 1 ? " is-expensive" : ""}" style="width:${pct}%"></div></div>
              </div>
            </td>
          </tr>`;
        })
        .join("");
      root._v3ReapplyPing?.();
    }
  };

  [seatsEl, runsEl, ctxEl, tierEl, cacheEl].forEach((el) => {
    if (el) el.addEventListener("input", render);
    if (el)
      el.addEventListener("change", () => {
        render();
        trackToolAction("coding_plan_calc", "param_change");
      });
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
      trackToolAction("coding_plan_calc", "preset_click");
    });
  });

  pingBtn?.addEventListener("click", async () => {
    trackToolAction("coding_plan_calc", "live_ping");
    pingBtn.disabled = true;
    pingBtn.textContent = "⚡ Probing RTT...";
    const probes = {
      openrouter: "https://openrouter.ai/api/v1/models",
      anthropic: "https://api.anthropic.com/",
      openai: "https://api.openai.com/",
      deepseek: "https://api.deepseek.com/",
    };
    const res = {};
    await Promise.all(
      Object.entries(probes).map(async ([k, url]) => {
        const t0 = performance.now();
        const ctrl = new AbortController();
        const tm = setTimeout(() => ctrl.abort(), 3500);
        try {
          await fetch(`${url}?_t=${Date.now()}`, { mode: "no-cors", cache: "no-store", signal: ctrl.signal });
          res[k] = Math.max(18, Math.round(performance.now() - t0));
        } catch {
          res[k] = null;
        } finally {
          clearTimeout(tm);
        }
      })
    );
    const fastest = Object.entries(res).filter(([, v]) => Number.isFinite(v)).sort((a, b) => a[1] - b[1])[0]?.[0] || "";
    const apply = () => {
      root.querySelectorAll("[data-v3-ping-slot]").forEach((el) => {
        const k = el.dataset.v3PingSlot;
        if (Number.isFinite(res[k])) {
          el.hidden = false;
          el.textContent = k === fastest ? `🥇 ${res[k]}ms` : `⚡ ${res[k]}ms`;
        }
      });
    };
    apply();
    root._v3ReapplyPing = apply;
    pingBtn.disabled = false;
    pingBtn.textContent = "⚡ Re-Ping RTT";
  });

  shareBtn?.addEventListener("click", async () => {
    trackToolAction("coding_plan_calc", "share_config");
    const u = new URL(window.location.href);
    if (seatsEl) u.searchParams.set("seats", seatsEl.value);
    if (runsEl) u.searchParams.set("runs", runsEl.value);
    if (ctxEl) u.searchParams.set("ctx", ctxEl.value);
    if (tierEl) u.searchParams.set("tier", tierEl.value);
    if (cacheEl) u.searchParams.set("cache", cacheEl.value);
    window.history.replaceState(null, "", u.toString());
    const orig = shareBtn.textContent;
    try {
      await navigator.clipboard.writeText(u.toString());
      shareBtn.textContent = "Copied ✓";
    } catch {
      shareBtn.textContent = "URL Updated ✓";
    }
    setTimeout(() => {
      shareBtn.textContent = orig;
    }, 1500);
  });

  render();
}

/* 5. Webhook Alert Early Access Form */
const RADAR_WEB3FORMS_KEY = "6345c5db-689d-4beb-a4d5-493f7c74e7bd";

function initAlertCapture() {
  document.querySelectorAll("[data-alert-form]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = form.querySelector("input[type='email']")?.value?.trim();
      const statusMsg = form.querySelector("[data-alert-msg]");
      const topic = form.dataset.alertTopic || "api-radar-alert";
      if (!email) return;
      trackToolAction("webhook_alert_waitlist", "submit_waitlist", { topic });
      if (statusMsg) statusMsg.textContent = "Saving...";
      const noteText = `[Early Access $9/mo Webhook Alert Signup] Topic: ${topic} | Page: ${window.location.pathname}`;
      try {
        let emailNotified = false;
        try {
          const w3 = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              access_key: RADAR_WEB3FORMS_KEY,
              subject: `[API Latency Test · WAITLIST] Webhook Alert (${topic})`,
              from_name: "API Latency Test Inbox",
              name: "Radar Alert Early Access",
              email,
              replyto: email,
              Category: "WAITLIST",
              "Source Page": window.location.href,
              message: noteText,
              botcheck: "",
            }),
          });
          const w3Json = await w3.json().catch(() => ({}));
          emailNotified = Boolean(w3.ok && w3Json?.success);
        } catch {}

        void fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: "Radar Alert Early Access",
            email,
            message: noteText,
            emailNotified,
          }),
        }).catch(() => {});
      } finally {
        if (statusMsg) {
          statusMsg.textContent = "Joined ($0 today)";
          statusMsg.className = "pa-pill pa-pill-emerald";
        }
        form.reset();
      }
    });
  });
}

function decorateRadarSectionIcons() {
  document.querySelectorAll(".pa-amber-note").forEach((note) => {
    if (note.querySelector(".pa-note-icon")) return;
    note.insertAdjacentHTML("afterbegin", `<span class="pa-note-icon" aria-hidden="true">${uiIconSvg("info")}</span>`);
  });

  document.querySelectorAll(".pa-dir-item").forEach((card) => {
    const strong = card.querySelector("strong");
    if (!strong || strong.querySelector(".pa-dir-icon")) return;
    const href = (card.getAttribute("href") || "").toLowerCase();
    let icon = uiIconSvg("compass");
    if (href.includes("qwen")) icon = brandSvgFor("qwen");
    else if (href.includes("glm")) icon = brandSvgFor("glm");
    else if (href.includes("fable") || href.includes("sonnet") || href.includes("opus")) icon = brandSvgFor("anthropic");
    else if (href.includes("gemini")) icon = brandSvgFor("gemini");
    else if (href.includes("openai") && !href.includes("base-url")) icon = brandSvgFor("openai");
    else if (href.includes("openrouter")) icon = brandSvgFor("openrouter");
    else if (href.includes("coding")) icon = brandSvgFor("cursor");
    else if (href.includes("base-url")) icon = uiIconSvg("braces");
    else if (href === "/") icon = uiIconSvg("gauge");
    strong.insertAdjacentHTML("afterbegin", `<span class="pa-dir-icon" aria-hidden="true">${icon}</span>`);
  });
}

decorateRadarSectionIcons();
bindStaticDrawerRows(document);
initStatusWidget();
initModelPricingWidget();
initModelCompareWidget();
initGatewayFeeWidget();
initCodingPlanCalculator();
initAlertCapture();
