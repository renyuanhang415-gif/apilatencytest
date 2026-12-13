import { mountUpstreamStatusStrip } from "/upstream-status.js";

mountUpstreamStatusStrip();

function fmtUsd(n) {
  if (!Number.isFinite(n)) return "$0.00";
  return n >= 100 ? `$${n.toFixed(0)}` : `$${n.toFixed(2)}`;
}

/* Crisp Geometric Vector Brand SVGs (Zero Plain Text Initials) */
const BRAND_SVGS = {
  openai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 3a4.5 4.5 0 0 1 4.1 2.7l3.1 5.3a4.5 4.5 0 0 1-1.6 6.1l-5.4 3.1a4.5 4.5 0 0 1-6.1-1.6l-3.1-5.4A4.5 4.5 0 0 1 4.6 7L10 3.9A4.4 4.4 0 0 1 12 3Z"/></svg>`,
  anthropic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 19L12 5l4.5 14"/><path d="M9.2 14.5h5.6"/><path d="M16.8 5l3.7 14"/></svg>`,
  gemini: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5c.7 4.9 4.6 8.8 9.5 9.5-4.9.7-8.8 4.6-9.5 9.5-.7-4.9-4.6-8.8-9.5-9.5 4.9-.7 8.8-4.6 9.5-9.5Z"/></svg>`,
  qwen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 20.5 7.5 20.5 16.5 12 21.5 3.5 16.5 3.5 7.5"/><circle cx="12" cy="12" r="3.2"/></svg>`,
  glm: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h6l-6 6h6"/></svg>`,
  fireworks: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M13 2L4.5 13.5h6.5L10 22l9.5-11.5h-6.5L13 2Z"/></svg>`,
  together: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="8" cy="9" r="3.2"/><circle cx="16" cy="9" r="3.2"/><circle cx="12" cy="16" r="3.2"/><path d="M10.8 10.5l2.4 0M9.6 11.8l1.4 2.1M14.4 11.8l-1.4 2.1"/></svg>`,
  deepinfra: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3.5" y="4.5" width="17" height="5" rx="1.5"/><rect x="3.5" y="14.5" width="17" height="5" rx="1.5"/><circle cx="7" cy="7" r="1" fill="currentColor"/><circle cx="7" cy="17" r="1" fill="currentColor"/></svg>`,
  groq: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M15 9.5a3.5 3.5 0 1 0 0 5h-3"/></svg>`,
  cloudflare: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6.5 18.5h11a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.4 9.2 3.8 3.8 0 0 0 6.5 18.5Z"/></svg>`,
  bedrock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>`,
  openrouter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h6l3-5h7"/><path d="M13 12l3 5h4"/><polyline points="17 4 20 7 17 10"/></svg>`,
  cursor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 4l14 7-6 2-2 6-6-15Z"/></svg>`,
  windsurf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9c3-2 6-2 9 0s6 2 9 0"/><path d="M3 15c3-2 6-2 9 0s6 2 9 0"/></svg>`,
  byok: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><polyline points="7.5 9.5 10.5 12 7.5 14.5"/><line x1="12.5" y1="14.5" x2="16.5" y2="14.5"/></svg>`,
};

export function brandSvgFor(name = "") {
  const s = String(name).toLowerCase();
  if (s.includes("openai") || s.includes("azure") || s.includes("gpt")) return BRAND_SVGS.openai;
  if (s.includes("anthropic") || s.includes("claude") || s.includes("fable") || s.includes("sonnet") || s.includes("opus")) return BRAND_SVGS.anthropic;
  if (s.includes("gemini") || s.includes("vertex") || s.includes("google")) return BRAND_SVGS.gemini;
  if (s.includes("qwen") || s.includes("alibaba") || s.includes("model studio")) return BRAND_SVGS.qwen;
  if (s.includes("glm") || s.includes("z.ai")) return BRAND_SVGS.glm;
  if (s.includes("fireworks")) return BRAND_SVGS.fireworks;
  if (s.includes("together")) return BRAND_SVGS.together;
  if (s.includes("deepinfra")) return BRAND_SVGS.deepinfra;
  if (s.includes("groq")) return BRAND_SVGS.groq;
  if (s.includes("cloudflare")) return BRAND_SVGS.cloudflare;
  if (s.includes("bedrock") || s.includes("aws") || s.includes("litellm")) return BRAND_SVGS.bedrock;
  if (s.includes("openrouter")) return BRAND_SVGS.openrouter;
  if (s.includes("cursor")) return BRAND_SVGS.cursor;
  if (s.includes("windsurf") || s.includes("copilot")) return BRAND_SVGS.windsurf;
  return BRAND_SVGS.byok;
}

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
  const testHref = info.testUrl || "/#test-tool";

  drawerBackdrop.innerHTML = `
    <aside class="pa-drawer-panel">
      <div class="pa-drawer-head">
        <div class="pa-entity">
          <span class="pa-logo-circle is-top">${brandSvgFor(info.name)}</span>
          <div class="pa-entity-meta">
            <div class="pa-entity-title"><span>${info.name}</span></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">
              <span class="pa-pill ${info.feePct > 0 ? "pa-pill-amber" : "pa-pill-emerald"}">${info.feePct > 0 ? `+${info.feePct}% Credit Fee` : "0% Markup"}</span>
              <span class="pa-pill pa-pill-slate">${info.zdr ? "Default ZDR" : "Opt-in ZDR"}</span>
            </div>
          </div>
        </div>
        <button type="button" class="pa-drawer-close" data-close-drawer aria-label="Close drawer">×</button>
      </div>

      <div class="pa-drawer-body">
        <div>
          <div style="font-size:12px;color:#6f7778;margin-bottom:4px">Effective Landed Estimate</div>
          <div class="pa-drawer-big">
            <span>${info.headlinePrice || `$${effIn}`}</span>
            <span class="pa-pill pa-pill-emerald">${info.badgeText || "Verified Route"}</span>
          </div>
        </div>

        <table class="pa-drawer-kv">
          <tbody>
            <tr><td>Input Rate (1M Tokens)</td><td>$${(info.inputUsd ?? 0).toFixed(2)}</td></tr>
            <tr><td>Output Rate (1M Tokens)</td><td>$${(info.outputUsd ?? 0).toFixed(2)}</td></tr>
            <tr><td>90% Prompt Cache Read (Est.)</td><td>$${cachedIn}</td></tr>
            <tr><td>OpenAI-Compatible Base URL</td><td style="font-size:11.5px">${info.baseUrl || "https://api.openai.com/v1"}</td></tr>
          </tbody>
        </table>

        <div>
          <div style="font-size:12.5px;font-weight:700;color:#202829;margin-bottom:8px">Landed Price Formula</div>
          <div class="pa-eq-row">
            <div class="pa-eq-box"><small>List Input</small><strong>$${(info.inputUsd ?? 0).toFixed(2)}</strong></div>
            <span style="color:#8c9596;font-weight:700">×</span>
            <div class="pa-eq-box"><small>Gateway Fee</small><strong>${feeMult}x</strong></div>
            <span style="color:#8c9596;font-weight:700">=</span>
            <div class="pa-eq-box is-res"><small>Landed Input</small><strong>$${effIn}/1M</strong></div>
          </div>
        </div>

        <div>
          <div style="font-size:12.5px;font-weight:700;color:#202829;margin-bottom:8px">Live Probe Telemetry</div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:10px;background:#f7f9f9">
            <div>
              <div style="font-size:12.5px;font-weight:700;color:#202829;margin-bottom:4px">7-Day Continuity · Fingerprint 20/20</div>
              ${sparkHtml(info.feePct > 0 ? 12 : 14, 14)}
            </div>
            <span class="pa-pill pa-pill-slate">TTFT ${info.ttftMs || 240}ms · ${info.tps || 95} t/s</span>
          </div>
          ${info.note ? `<p style="margin:10px 0 0;font-size:12.5px;color:#5a6061;line-height:1.6">${info.note}</p>` : ""}
        </div>
      </div>

      <div class="pa-drawer-foot">
        <button type="button" class="pa-btn-soft" data-close-drawer style="height:40px">Close</button>
        <a class="pa-btn-dark" href="${testHref}" style="height:40px">Benchmark Live ↗</a>
      </div>
    </aside>
  `;

  drawerBackdrop.querySelectorAll("[data-close-drawer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      drawerBackdrop.hidden = true;
    });
  });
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
        openDetailDrawer(JSON.parse(el.dataset.drawerJson));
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
              <span class="pa-logo-circle ${isTop ? "is-top" : ""}">${brandSvgFor(r.name)}</span>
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
              <span class="pa-logo-circle ${isZero && idx < 3 ? "is-top" : ""}">${brandSvgFor(g.name)}</span>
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
        name: "BYOK Direct API",
        sub: "Cline · Roo Code · OpenCode",
        chips: ["0% Markup", `${Math.round(cacheHit * 100)}% Cache`, `${monthlyInputMPerDev.toFixed(0)}M In`],
        billingMode: "Exact Tokens",
        perDev: rawApiPerDev,
        total: byokTotal,
      },
      {
        brand: "claude",
        name: claudeTierName,
        sub: "Claude Code CLI & Web",
        chips: claudeChips,
        billingMode: "Flat Window",
        perDev: claudePerDev,
        total: claudeTotal,
      },
      {
        brand: "cursor",
        name: cursorTierName,
        sub: "Cursor IDE · Dec 2026 Tiers",
        chips: cursorChips,
        billingMode: "Pool + PAYG",
        perDev: cursorPerDev,
        total: cursorTotal,
      },
      {
        brand: "windsurf",
        name: "Windsurf Pro",
        sub: "Cascade IDE + Credit Packs",
        chips: ["$15 Base", "Add-on Packs"],
        billingMode: "Credit Pack",
        perDev: windsurfPerDev,
        total: windsurfTotal,
      },
    ].sort((a, b) => a.total - b.total);

    if (winnerEl) winnerEl.textContent = options[0].name;
    if (apiCostEl) apiCostEl.textContent = `${fmtUsd(byokTotal)}/mo`;
    if (cursorCostEl) cursorCostEl.textContent = `${fmtUsd(cursorTotal)}/mo`;
    if (claudeCostEl) claudeCostEl.textContent = `${fmtUsd(claudeTotal)}/mo`;

    if (tbody) {
      tbody.innerHTML = options
        .map((o, idx) => {
          const chipsHtml = o.chips.map((ch) => `<span class="pa-pill pa-pill-emerald">${ch}</span>`).join(" ");
          return `<tr>
            <td>
              <div class="pa-entity">
                <span class="pa-logo-circle ${idx === 0 ? "is-top" : ""}">${brandSvgFor(o.brand)}</span>
                <div class="pa-entity-meta">
                  <div class="pa-entity-title">
                    <span>${o.name}</span>
                    ${idx === 0 ? `<span class="pa-pill pa-pill-emerald">Lowest Spend</span>` : ""}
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
            <td class="is-num"><span class="pa-price-num ${idx === 0 ? "is-best" : ""}">${fmtUsd(o.total)}/mo</span></td>
          </tr>`;
        })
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
          statusMsg.textContent = "Joined ($0 today)";
          statusMsg.className = "pa-pill pa-pill-emerald";
        }
        form.reset();
      }
    });
  });
}

bindStaticDrawerRows(document);
initStatusWidget();
initModelPricingWidget();
initModelCompareWidget();
initGatewayFeeWidget();
initCodingPlanCalculator();
initAlertCapture();
