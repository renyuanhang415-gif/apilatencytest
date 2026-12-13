import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { bindAffiliateLinks, resolveProviderUrl } from "/affiliate-config.js";

mountUpstreamStatusStrip();
bindAffiliateLinks(document);

function esc(val = "") {
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtUsd(n) {
  if (!Number.isFinite(n)) return "$0.00";
  if (n === 0) return "$0.00";
  if (n < 1) return `$${n.toFixed(3)}`;
  return n >= 100 ? `$${Math.round(n).toLocaleString()}` : `$${n.toFixed(2)}`;
}

async function copyWithFeedback(btn, text) {
  if (!btn) return;
  const orig = btn.textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = "Copied ✓";
  } catch {
    btn.textContent = "Select & Copy";
  }
  setTimeout(() => {
    btn.textContent = orig;
  }, 1600);
}

/* ==========================================================================
   1. /calculators/qwen-4-vram-calculator — Qwen4-35B-A3B VRAM & N-Gram Offload
   ========================================================================== */
function initQwen4VramCalculator() {
  const root = document.querySelector("[data-qwen4-vram-widget]");
  if (!root) return;

  const GPUS = {
    rtx3060_12: { label: "NVIDIA RTX 3060 / 4070 (12 GB)", vram: 12, bw: 360, unified: false, defaultRam: 32 },
    rtx4070ti_16: { label: "NVIDIA RTX 4070 Ti / 5070 Ti (16 GB)", vram: 16, bw: 504, unified: false, defaultRam: 32 },
    rtx3090_24: { label: "NVIDIA RTX 3090 (24 GB)", vram: 24, bw: 936, unified: false, defaultRam: 64 },
    rtx4090_24: { label: "NVIDIA RTX 4090 (24 GB)", vram: 24, bw: 1008, unified: false, defaultRam: 64 },
    rtx5090_32: { label: "NVIDIA RTX 5090 (32 GB)", vram: 32, bw: 1792, unified: false, defaultRam: 64 },
    mac_16: { label: "Apple Silicon M2/M3/M4 (16 GB Unified)", vram: 12.5, bw: 120, unified: true, defaultRam: 16 },
    mac_36: { label: "Apple M3/M4 Pro/Max (36 GB Unified)", vram: 28, bw: 300, unified: true, defaultRam: 36 },
    mac_64: { label: "Apple M2/M3/M4 Max (64 GB Unified)", vram: 52, bw: 410, unified: true, defaultRam: 64 },
    dual3090_48: { label: "Dual RTX 3090 / L40S (48 GB)", vram: 48, bw: 936, unified: false, defaultRam: 128 },
    a100_80: { label: "Cloud A100 / H100 SXM (80 GB)", vram: 80, bw: 2039, unified: false, defaultRam: 128 },
  };

  const QUANTS = {
    ud_iq4_xs: {
      label: "Unsloth UD-IQ4_XS (4.25 bpw Dynamic)",
      coreGb: 20.4,
      ngramGb: 10.4,
      activeReadGb: 2.35,
      quality: "99.4% BF16 Parity",
      hfRepo: "unsloth/Qwen4-35B-A3B-GGUF",
      ggufFile: "Qwen4-35B-A3B-UD-IQ4_XS.gguf",
    },
    gsq_iq3_xxs: {
      label: "GSQ-RCO IQ3_XXS (3.15 bpw Low-VRAM)",
      coreGb: 14.8,
      ngramGb: 8.1,
      activeReadGb: 1.85,
      quality: "97.8% Retention · Fits 16–24GB",
      hfRepo: "ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF",
      ggufFile: "Qwen4-35B-A3B-GSQ-RCO-IQ3_XXS.gguf",
    },
    tablefree_q4: {
      label: "Tablefree Pruned Q4_K_M (No 20.5B N-Gram)",
      coreGb: 21.0,
      ngramGb: 0.0,
      activeReadGb: 2.25,
      quality: "Fast Coding · Zero Host RAM Tax",
      hfRepo: "Qwen/Qwen4-35B-A3B-Tablefree-GGUF",
      ggufFile: "Qwen4-35B-A3B-Tablefree-Q4_K_M.gguf",
    },
    q4_k_m: {
      label: "Standard GGUF Q4_K_M (4.8 bpw)",
      coreGb: 22.3,
      ngramGb: 11.4,
      activeReadGb: 2.55,
      quality: "Balanced 4-Bit Default",
      hfRepo: "unsloth/Qwen4-35B-A3B-GGUF",
      ggufFile: "Qwen4-35B-A3B-Q4_K_M.gguf",
    },
    fp8: {
      label: "vLLM FP8 / GGUF Q8_0 (8-Bit Server)",
      coreGb: 37.8,
      ngramGb: 21.2,
      activeReadGb: 4.2,
      quality: "Production Lossless FP8",
      hfRepo: "Qwen/Qwen4-35B-A3B-FP8",
      ggufFile: "Qwen4-35B-A3B-Q8_0.gguf",
    },
    bf16: {
      label: "Full BF16 Safetensors (16-Bit Reference)",
      coreGb: 72.8,
      ngramGb: 41.2,
      activeReadGb: 8.1,
      quality: "100% Full Precision (114 GB)",
      hfRepo: "Qwen/Qwen4-35B-A3B",
      ggufFile: "Qwen4-35B-A3B-BF16.safetensors",
    },
  };

  // Hybrid Gated DeltaNet linear attention + sparse KV cache overhead in GB
  const KV_GB = { "8": 0.7, "32": 1.5, "128": 4.1, "256": 7.3, "1000": 21.2 };

  const gpuSel = root.querySelector("[data-q4-gpu]");
  const ramInput = root.querySelector("[data-q4-ram]");
  const quantSel = root.querySelector("[data-q4-quant]");
  const ctxSel = root.querySelector("[data-q4-ctx]");
  const offloadSel = root.querySelector("[data-q4-offload]");

  const kpiFit = root.querySelector("[data-q4-kpi-fit]");
  const kpiFitSub = root.querySelector("[data-q4-kpi-fit-sub]");
  const kpiVram = root.querySelector("[data-q4-kpi-vram]");
  const kpiVramSub = root.querySelector("[data-q4-kpi-vram-sub]");
  const kpiTps = root.querySelector("[data-q4-kpi-tps]");
  const kpiTpsSub = root.querySelector("[data-q4-kpi-tps-sub]");
  const kpiCloud = root.querySelector("[data-q4-kpi-cloud]");
  const kpiCloudSub = root.querySelector("[data-q4-kpi-cloud-sub]");
  const cmdPre = root.querySelector("[data-q4-cmd-pre]");
  const copyCmdBtn = root.querySelector("[data-q4-copy-cmd]");
  const tbody = root.querySelector("[data-q4-matrix-tbody]");

  const render = () => {
    const g = GPUS[gpuSel?.value] || GPUS.rtx4090_24;
    const qKey = quantSel?.value || "ud_iq4_xs";
    const q = QUANTS[qKey] || QUANTS.ud_iq4_xs;
    const ctxK = ctxSel?.value || "32";
    const kv = KV_GB[ctxK] || 1.5;
    const offload = (offloadSel?.value || "ram") === "ram";
    const sysRam = Math.max(8, Number(ramInput?.value || g.defaultRam));
    const runtimeOverhead = 0.8;

    const gpuNeed = g.unified
      ? q.coreGb + q.ngramGb + kv + runtimeOverhead
      : q.coreGb + (offload ? 0 : q.ngramGb) + kv + runtimeOverhead;
    const hostRamNeed = g.unified ? gpuNeed + 3.5 : (offload ? q.ngramGb + 3.5 : 3.5);

    const vramOk = gpuNeed <= g.vram;
    const ramOk = hostRamNeed <= sysRam;

    // Estimate tok/s from memory bandwidth over ~3.8B active MoE bytes
    let estTps = Math.round((g.bw * 0.62) / q.activeReadGb);
    if (!g.unified && offload && q.ngramGb > 0) {
      estTps = Math.round(estTps * 0.86); // tiny PCIe N-gram lookup tax
    }
    if (!vramOk) {
      const spillGb = gpuNeed - g.vram;
      estTps = Math.max(4, Math.round(estTps / (1 + spillGb * 0.55)));
    }

    if (kpiVram) kpiVram.textContent = `${gpuNeed.toFixed(1)} GB`;
    if (kpiVramSub) {
      kpiVramSub.textContent = g.unified
        ? `Unified pool (${g.vram} GB usable of ${sysRam} GB)`
        : `${q.coreGb.toFixed(1)}G MoE + ${kv.toFixed(1)}G KV${offload && q.ngramGb > 0 ? ` (+${q.ngramGb.toFixed(1)}G RAM N-gram)` : ""}`;
    }

    if (vramOk && ramOk) {
      if (kpiFit) {
        kpiFit.textContent = offload && q.ngramGb > 0 && !g.unified ? "Fits via RAM Offload ✓" : "Fits 100% in GPU ✓";
        kpiFit.style.color = "#16884e";
      }
      if (kpiFitSub) kpiFitSub.textContent = `${(g.vram - gpuNeed).toFixed(1)} GB VRAM headroom left`;
    } else if (!vramOk && gpuNeed - g.vram <= 6 && sysRam >= gpuNeed + 6) {
      if (kpiFit) {
        kpiFit.textContent = "Partial CPU Spill ⚠";
        kpiFit.style.color = "#b45309";
      }
      if (kpiFitSub) kpiFitSub.textContent = `Short by ${(gpuNeed - g.vram).toFixed(1)} GB VRAM · Slows to ~${estTps} tok/s`;
    } else {
      if (kpiFit) {
        kpiFit.textContent = "OOM — Rent Cloud GPU ✗";
        kpiFit.style.color = "#c43838";
      }
      if (kpiFitSub) kpiFitSub.textContent = `Needs ${gpuNeed.toFixed(1)} GB VRAM (you have ${g.vram} GB)`;
    }

    if (kpiTps) kpiTps.textContent = `~${estTps} tok/s`;
    if (kpiTpsSub) kpiTpsSub.textContent = `${q.quality} · ${ctxK}K ctx`;

    const cloudGpuName = gpuNeed <= 23.5 ? "RunPod RTX 4090 (24GB)" : gpuNeed <= 47 ? "RunPod L40S (48GB)" : "RunPod A100 (80GB)";
    const cloudGpuPrice = gpuNeed <= 23.5 ? "$0.59/hr" : gpuNeed <= 47 ? "$0.89/hr" : "$1.39/hr";
    if (kpiCloud) kpiCloud.textContent = cloudGpuPrice;
    if (kpiCloudSub) kpiCloudSub.textContent = `${cloudGpuName} · or $0.06/1M API`;

    // Generate exact CLI launch command
    let cmd = "";
    const ctxTokens = Number(ctxK) * 1024;
    if (qKey === "fp8" || qKey === "bf16") {
      cmd = `vllm serve ${q.hfRepo} \\\n  --max-model-len ${ctxTokens} \\\n  --kv-cache-dtype fp8 \\\n  --enable-prefix-caching \\\n  --port 8000`;
    } else if (g.unified) {
      cmd = `llama-server -hf ${q.hfRepo}:${q.ggufFile} \\\n  -c ${ctxTokens} -ngl 99 -fa \\\n  -ctk q8_0 -ctv q8_0 --port 8080`;
    } else if (offload && q.ngramGb > 0) {
      cmd = `# Offloads 20.5B N-gram lookup table to System RAM while keeping all 35B MoE layers on GPU:\nllama-server -hf ${q.hfRepo}:${q.ggufFile} \\\n  -ngl 99 -ot "ngram.*=CPU" --mmap \\\n  -c ${ctxTokens} -fa -ctk q8_0 -ctv q8_0 --port 8080`;
    } else {
      cmd = `llama-server -hf ${q.hfRepo}:${q.ggufFile} \\\n  -ngl 99 -c ${ctxTokens} -fa \\\n  -ctk q8_0 -ctv q8_0 --port 8080`;
    }
    if (cmdPre) cmdPre.textContent = cmd;

    // Render all quantizations comparison matrix for selected GPU
    if (tbody) {
      tbody.innerHTML = Object.entries(QUANTS)
        .map(([k, item]) => {
          const needG = g.unified
            ? item.coreGb + item.ngramGb + kv + runtimeOverhead
            : item.coreGb + (offload ? 0 : item.ngramGb) + kv + runtimeOverhead;
          const needR = g.unified ? needG + 3.5 : (offload ? item.ngramGb + 3.5 : 3.5);
          const fits = needG <= g.vram && needR <= sysRam;
          const spill = !fits && needG - g.vram <= 6 && sysRam >= needG + 6;
          const badge = fits
            ? `<span class="pa-pill pa-pill-emerald">Fits Your GPU ✓</span>`
            : spill
              ? `<span class="pa-pill pa-pill-amber">CPU Spill (-${(needG - g.vram).toFixed(1)}G)</span>`
              : `<span class="pa-pill pa-pill-slate">Cloud GPU (${needG.toFixed(0)}G+)</span>`;
          let rowTps = Math.round((g.bw * 0.62) / item.activeReadGb);
          if (!g.unified && offload && item.ngramGb > 0) rowTps = Math.round(rowTps * 0.86);
          if (!fits) rowTps = Math.max(4, Math.round(rowTps / (1 + Math.max(0, needG - g.vram) * 0.55)));

          const actionHtml = fits
            ? `<span class="mono" style="color:#16884e;font-weight:700">~${rowTps} tok/s local</span>`
            : `<a class="pa-pill pa-pill-emerald" style="text-decoration:none" data-aff-provider="runpod" data-aff-placement="qwen4_matrix_${k}" href="${esc(resolveProviderUrl("runpod", "qwen4_matrix"))}">Rent ${needG <= 24 ? "24G" : needG <= 48 ? "48G" : "80G"} GPU ↗</a>`;

          return `<tr${k === qKey ? ' style="background:#f4faf6"' : ""}>
            <td><strong>${esc(item.label)}</strong><br><span style="font-size:12px;color:#5f6768">${esc(item.quality)}</span></td>
            <td class="is-num mono">${needG.toFixed(1)} GB</td>
            <td class="is-num mono">${item.ngramGb > 0 ? `${item.ngramGb.toFixed(1)} GB` : "0 GB (Pruned)"}</td>
            <td>${badge}</td>
            <td class="is-num">${actionHtml}</td>
          </tr>`;
        })
        .join("");
      bindAffiliateLinks(tbody);
    }
  };

  gpuSel?.addEventListener("change", () => {
    const g = GPUS[gpuSel.value];
    if (g && ramInput) ramInput.value = String(g.defaultRam);
    render();
  });
  [ramInput, quantSel, ctxSel, offloadSel].forEach((el) => {
    el?.addEventListener("input", render);
    el?.addEventListener("change", render);
  });

  root.querySelectorAll("[data-q4-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-q4-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (gpuSel && btn.dataset.gpu) gpuSel.value = btn.dataset.gpu;
      if (ramInput && btn.dataset.ram) ramInput.value = btn.dataset.ram;
      if (quantSel && btn.dataset.quant) quantSel.value = btn.dataset.quant;
      if (ctxSel && btn.dataset.ctx) ctxSel.value = btn.dataset.ctx;
      if (offloadSel && btn.dataset.offload) offloadSel.value = btn.dataset.offload;
      render();
    });
  });

  copyCmdBtn?.addEventListener("click", () => copyWithFeedback(copyCmdBtn, cmdPre?.textContent || ""));
  render();
}

/* ==========================================================================
   2. /calculators/claude-duet-pricing — Claude Duet 5h Quota & Plan Fit
   ========================================================================== */
function initClaudeDuetCalculator() {
  const root = document.querySelector("[data-duet-calc-widget]");
  if (!root) return;

  const inboxIn = root.querySelector("[data-duet-inbox]");
  const vmIn = root.querySelector("[data-duet-vm]");
  const codeIn = root.querySelector("[data-duet-code]");
  const tierSel = root.querySelector("[data-duet-tier]");

  const kpiWinner = root.querySelector("[data-duet-kpi-winner]");
  const kpiWinnerSub = root.querySelector("[data-duet-kpi-winner-sub]");
  const kpiPro5h = root.querySelector("[data-duet-kpi-pro5h]");
  const kpiPro5hSub = root.querySelector("[data-duet-kpi-pro5h-sub]");
  const kpiByok = root.querySelector("[data-duet-kpi-byok]");
  const kpiByokSub = root.querySelector("[data-duet-kpi-byok-sub]");
  const kpiUltra = root.querySelector("[data-duet-kpi-ultra]");
  const tbody = root.querySelector("[data-duet-tbody]");

  const TIER_WEIGHT = {
    sonnet: { mult: 1.0, inRate: 3.0, cacheRate: 0.3, outRate: 15.0, label: "Sonnet 5.5 Default" },
    blended: { mult: 1.85, inRate: 5.4, cacheRate: 0.54, outRate: 27.0, label: "80% Sonnet + 20% Opus/Fable" },
    opus: { mult: 4.6, inRate: 15.0, cacheRate: 1.5, outRate: 75.0, label: "Opus 5.5 / Fable Heavy" },
  };

  const render = () => {
    const inboxRuns = Math.max(0, Number(inboxIn?.value || 24));
    const vmTasks = Math.max(0, Number(vmIn?.value || 6));
    const codeTurns = Math.max(0, Number(codeIn?.value || 45));
    const tw = TIER_WEIGHT[tierSel?.value || "blended"] || TIER_WEIGHT.blended;

    // Normalized compute units per active 5-hour workday block (Pro cap = 100 units)
    const peak5hInbox = (inboxRuns * 0.42) * 0.9 * tw.mult;
    const peak5hVm = (vmTasks * 0.55) * 8.4 * tw.mult;
    const peak5hCode = (codeTurns * 0.52) * 1.45 * tw.mult;
    const pro5hPct = Math.round(peak5hInbox + peak5hVm + peak5hCode);

    // Self-hosted VPS ($6/mo) + BYOK API cost (22 active days/mo, 85% prompt cache on routine loops)
    const dailyInputM = (inboxRuns * 0.018) + (vmTasks * 0.095) + (codeTurns * 0.048);
    const dailyOutputM = (inboxRuns * 0.0012) + (vmTasks * 0.0065) + (codeTurns * 0.0022);
    const effInRate = tw.inRate * 0.15 + tw.cacheRate * 0.85;
    const monthlyAnthropicApi = (dailyInputM * effInRate + dailyOutputM * tw.outRate) * 22;
    const hybridVpsQwenCost = 6.0 + ((inboxRuns * 0.018 + vmTasks * 0.095) * 0.12 * 22) + (codeTurns * 0.048 * effInRate * 22) + (dailyOutputM * 6.5 * 22);

    let winnerName = "Claude Pro ($20/mo)";
    let winnerPrice = "$20/mo";
    if (pro5hPct > 480) {
      winnerName = "Claude Ultra ($200/mo · No 5h Cap)";
      winnerPrice = "$200/mo";
    } else if (pro5hPct > 92) {
      winnerName = "Claude Max 5x ($100/mo)";
      winnerPrice = "$100/mo";
    }

    if (kpiWinner) kpiWinner.textContent = winnerPrice;
    if (kpiWinnerSub) kpiWinnerSub.textContent = winnerName;

    if (kpiPro5h) {
      kpiPro5h.textContent = `${pro5hPct}% of Pro`;
      kpiPro5h.style.color = pro5hPct > 95 ? "#c43838" : "#16884e";
    }
    if (kpiPro5hSub) {
      kpiPro5hSub.textContent = pro5hPct > 95
        ? `Locks out after ~${Math.max(0.6, (5 * 100) / pro5hPct).toFixed(1)}h of overlap`
        : "Safe inside Pro 5-hour window";
    }

    if (kpiByok) kpiByok.textContent = fmtUsd(hybridVpsQwenCost) + "/mo";
    if (kpiByokSub) kpiByokSub.textContent = `$6 Cloud VPS + Qwen 4 / Claude API`;
    if (kpiUltra) kpiUltra.textContent = pro5hPct > 480 ? "Required ✓" : "Optional ($200 API inc.)";

    const rows = [
      {
        name: "Claude Free ($0)",
        fit: "Not Supported",
        fitCls: "pa-pill-slate",
        verdict: "Claude Duet background VM is excluded from Free accounts.",
        cost: "$0/mo",
      },
      {
        name: "Claude Pro ($20/mo)",
        fit: pro5hPct <= 92 ? `Fits (${pro5hPct}% Peak)` : `Throttles (${pro5hPct}% Load)`,
        fitCls: pro5hPct <= 92 ? "pa-pill-emerald" : "pa-pill-amber",
        verdict: pro5hPct <= 92
          ? "Best value for light Duet inbox checks without heavy Claude Code."
          : "Background Duet VM + chat collides with the shared 5-hour cap.",
        cost: "$20/mo",
      },
      {
        name: "Claude Team Standard ($25/seat)",
        fit: pro5hPct <= 140 ? `Fits (${Math.round(pro5hPct / 1.45)}% Load)` : `Tight (${Math.round(pro5hPct / 1.45)}% Load)`,
        fitCls: pro5hPct <= 140 ? "pa-pill-emerald" : "pa-pill-amber",
        verdict: "Adds org admin Duet toggle & ~1.45× Pro buffer (min 5 seats).",
        cost: "$25/seat",
      },
      {
        name: "Claude Max 5x ($100/mo)",
        fit: pro5hPct <= 480 ? `Comfortable (${Math.round(pro5hPct / 5)}% Peak)` : `Near Ceiling (${Math.round(pro5hPct / 5)}%)`,
        fitCls: pro5hPct <= 480 ? "pa-pill-emerald" : "pa-pill-amber",
        verdict: "5× Pro rolling pool + $100/mo API credit & Fable model access.",
        cost: "$100/mo",
      },
      {
        name: "Claude Ultra ($200/mo · ex-Max 20x)",
        fit: "Uncapped 5-Hour Window ✓",
        fitCls: "pa-pill-emerald",
        verdict: "Removes 5-hour rolling lockout + 10× weekly pool + $200 API credit.",
        cost: "$200/mo",
      },
      {
        name: "Self-Hosted 24/7 Agent VPS + Hybrid API",
        fit: "Zero Rate Lockouts ✓",
        fitCls: "pa-pill-emerald",
        verdict: `Run cron/inbox triage on Qwen 4 ($0.06/1M) + Sonnet API (${fmtUsd(monthlyAnthropicApi)} pure Anthropic). <a data-aff-provider="digitalocean" data-aff-placement="duet_table_vps" href="${esc(resolveProviderUrl("digitalocean", "duet_table_vps"))}">Claim $200 VPS Credit ↗</a>`,
        cost: `${fmtUsd(hybridVpsQwenCost)}/mo`,
      },
    ];

    if (tbody) {
      tbody.innerHTML = rows
        .map(
          (r) => `<tr>
            <td><strong>${esc(r.name)}</strong></td>
            <td><span class="pa-pill ${r.fitCls}">${esc(r.fit)}</span></td>
            <td style="font-size:13px;color:#4f5758">${r.verdict}</td>
            <td class="is-num mono" style="font-weight:700">${esc(r.cost)}</td>
          </tr>`
        )
        .join("");
      bindAffiliateLinks(tbody);
    }
  };

  [inboxIn, vmIn, codeIn, tierSel].forEach((el) => {
    el?.addEventListener("input", render);
    el?.addEventListener("change", render);
  });

  root.querySelectorAll("[data-duet-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-duet-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (inboxIn && btn.dataset.inbox) inboxIn.value = btn.dataset.inbox;
      if (vmIn && btn.dataset.vm) vmIn.value = btn.dataset.vm;
      if (codeIn && btn.dataset.code) codeIn.value = btn.dataset.code;
      if (tierSel && btn.dataset.tier) tierSel.value = btn.dataset.tier;
      render();
    });
  });

  render();
}

/* ==========================================================================
   3. /tools/mcp-token-calculator — MCP Schema Bloat & MCPFS Savings Auditor
   ========================================================================== */
function initMcpTokenCalculator() {
  const root = document.querySelector("[data-mcp-token-widget]");
  if (!root) return;

  const PRESET_PAYLOADS = {
    lean4: Array.from({ length: 4 }, (_, i) => ({
      name: ["lookup_openai_base_url", "probe_openai_endpoint", "diagnose_sse_stream", "compare_gateway_rates"][i],
      description: "Checks live OpenAI-compatible gateway latency, TTFT, and token pricing with zero API key persistence.",
      inputSchema: {
        type: "object",
        properties: { baseUrl: { type: "string", description: "Target /v1 endpoint URL" }, model: { type: "string" } },
        required: ["baseUrl"],
      },
    })),
    dev38: Array.from({ length: 38 }, (_, i) => ({
      name: `workspace_mcp_tool_${i + 1}`,
      description:
        " Comprehensive enterprise connector tool for GitHub pull requests, Linear ticket triage, and Postgres schema inspection. Accepts pagination cursors, markdown formatting flags, assignee filters, and verbose audit metadata across repositories. Example usage: pass owner, repo, state='open', and include_reviews=true whenever auditing sprint velocity.",
      inputSchema: {
        $schema: "http://json-schema.org/draft-07/schema#",
        type: "object",
        additionalProperties: false,
        properties: {
          repository: { type: "string", description: "Full owner/repo slug in GitHub or project UUID in Linear workspace." },
          queryFilter: { type: "string", description: "Optional search filter string supporting labels, milestones, and ISO dates." },
          limit: { type: "integer", default: 50, description: "Maximum records returned per page (1 to 100). Defaults to 50." },
          includeMetadata: { type: "boolean", default: true, description: "Whether to hydrate nested comments and timeline events." },
        },
        required: ["repository"],
      },
    })),
    bloat88: Array.from({ length: 88 }, (_, i) => ({
      name: `full_stack_server_tool_${i + 1}`,
      description:
        "Full-featured MCP tool definition injected into every turn by multi-server IDE clients (Playwright DOM automation + GitHub + Slack + Supabase + Sentry + Notion). Includes long tutorial instructions, fallback notes, rate-limit disclaimers, and multi-line parameter documentation that balloons uncached prompt prefixes even when the agent never invokes this server.",
      inputSchema: {
        $schema: "http://json-schema.org/draft-07/schema#",
        type: "object",
        properties: {
          targetId: { type: "string", description: "Primary resource identifier, URL, CSS selector, or database table name." },
          payload: { type: "object", description: "Arbitrary nested JSON arguments forwarded to the upstream SaaS REST endpoint." },
          timeoutMs: { type: "integer", default: 30000, description: "Execution timeout in milliseconds before aborting the RPC call." },
          dryRun: { type: "boolean", default: false, description: "Validate permissions without mutating remote production state." },
          format: { type: "string", enum: ["json", "markdown", "compact"], description: "Preferred serialization format for LLM consumption." },
        },
        required: ["targetId"],
      },
    })),
  };

  const urlInput = root.querySelector("[data-mcpt-url]");
  const fetchBtn = root.querySelector("[data-mcpt-fetch]");
  const jsonArea = root.querySelector("[data-mcpt-json]");
  const turnsIn = root.querySelector("[data-mcpt-turns]");
  const cacheSel = root.querySelector("[data-mcpt-cache]");
  const statusNote = root.querySelector("[data-mcpt-status]");

  const kpiTok = root.querySelector("[data-mcpt-kpi-tokens]");
  const kpiTokSub = root.querySelector("[data-mcpt-kpi-tokens-sub]");
  const kpiAstra = root.querySelector("[data-mcpt-kpi-astra]");
  const kpiOpus = root.querySelector("[data-mcpt-kpi-opus]");
  const kpiSaved = root.querySelector("[data-mcpt-kpi-saved]");
  const kpiSavedSub = root.querySelector("[data-mcpt-kpi-saved-sub]");

  const tbody = root.querySelector("[data-mcpt-cost-tbody]");
  const minPre = root.querySelector("[data-mcpt-min-pre]");
  const copyMinBtn = root.querySelector("[data-mcpt-copy-min]");

  const estTokens = (str) => Math.max(1, Math.ceil(String(str || "").length / 3.65));

  const minifyTools = (tools) =>
    tools.map((t) => {
      const firstSentence = String(t.description || "")
        .trim()
        .split(/(?<=[.!?])\s+/)[0]
        .slice(0, 95);
      const cleanProps = {};
      const rawProps = (t.inputSchema && t.inputSchema.properties) || {};
      for (const [pk, pv] of Object.entries(rawProps)) {
        const entry = { type: pv?.type || "string" };
        if (Array.isArray(pv?.enum)) entry.enum = pv.enum;
        cleanProps[pk] = entry;
      }
      return {
        name: t.name || "tool",
        description: firstSentence,
        inputSchema: {
          type: "object",
          properties: cleanProps,
          ...(Array.isArray(t.inputSchema?.required) ? { required: t.inputSchema.required } : {}),
        },
      };
    });

  const analyze = () => {
    let tools = [];
    const rawText = (jsonArea?.value || "").trim();
    try {
      const parsed = JSON.parse(rawText);
      tools = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.tools) ? parsed.tools : [parsed];
    } catch {
      const fallbackTok = estTokens(rawText);
      if (kpiTok) kpiTok.textContent = `${fallbackTok.toLocaleString()} tok`;
      return;
    }

    const canonicalRaw = JSON.stringify({ tools }, null, 2);
    const rawTokens = estTokens(canonicalRaw);
    const slimTools = minifyTools(tools);
    const slimJson = JSON.stringify({ tools: slimTools });
    const slimTokens = estTokens(slimJson);
    const mcpfsTokens = Math.max(65, Math.round(tools.length * 11 + 45)); // Unix directory listing (`ls /mcp`)

    const turns = Math.max(1, Number(turnsIn?.value || 80));
    const cacheHit = Number(cacheSel?.value ?? 0.75);

    if (kpiTok) kpiTok.textContent = `${rawTokens.toLocaleString()} tok`;
    if (kpiTokSub) kpiTokSub.textContent = `${tools.length} tools injected every turn`;

    const calcSessionUsd = (tokPerTurn, inPerM, cachePerM) => {
      const firstTurn = (tokPerTurn / 1e6) * inPerM;
      const restTurns = Math.max(0, turns - 1) * (tokPerTurn / 1e6) * (inPerM * (1 - cacheHit) + cachePerM * cacheHit);
      return firstTurn + restTurns;
    };

    const MODELS = [
      { name: "GPT-6.3 Astra ($8.00 / $0.40 cache)", inM: 8.0, cacheM: 0.4 },
      { name: "Claude Opus 5.5 ($15.00 / $1.50 cache)", inM: 15.0, cacheM: 1.5 },
      { name: "Claude Sonnet 5.5 ($3.00 / $0.30 cache)", inM: 3.0, cacheM: 0.3 },
      { name: "Gemini 4 Carbon ($2.50 / $0.25 cache)", inM: 2.5, cacheM: 0.25 },
      { name: "Qwen 4 35B-A3B ($0.35 / $0.06 cache)", inM: 0.35, cacheM: 0.06 },
    ];

    const astraRaw = calcSessionUsd(rawTokens, 8.0, 0.4);
    const opusRaw = calcSessionUsd(rawTokens, 15.0, 1.5);
    const pctSlim = Math.max(0, Math.round((1 - slimTokens / rawTokens) * 100));
    const pctMcpfs = Math.max(0, Math.round((1 - mcpfsTokens / rawTokens) * 100));

    if (kpiAstra) kpiAstra.textContent = fmtUsd(astraRaw);
    if (kpiOpus) kpiOpus.textContent = fmtUsd(opusRaw);
    if (kpiSaved) kpiSaved.textContent = `-${pctSlim}% / -${pctMcpfs}%`;
    if (kpiSavedSub) kpiSavedSub.textContent = `Minified (${slimTokens.toLocaleString()}t) vs MCPFS (${mcpfsTokens}t)`;

    if (tbody) {
      tbody.innerHTML = MODELS.map((m) => {
        const rawCost = calcSessionUsd(rawTokens, m.inM, m.cacheM);
        const slimCost = calcSessionUsd(slimTokens, m.inM, m.cacheM);
        const fsCost = calcSessionUsd(mcpfsTokens, m.inM, m.cacheM);
        return `<tr>
          <td><strong>${esc(m.name)}</strong></td>
          <td class="is-num mono" style="color:#c43838;font-weight:700">${fmtUsd(rawCost)}</td>
          <td class="is-num mono">${fmtUsd(slimCost)} <span style="color:#16884e;font-size:11.5px">(-${pctSlim}%)</span></td>
          <td class="is-num mono" style="color:#16884e;font-weight:700">${fmtUsd(fsCost)} (-${pctMcpfs}%)</td>
        </tr>`;
      }).join("");
    }

    if (minPre) {
      minPre.textContent = JSON.stringify({ tools: slimTools.slice(0, 6) }, null, 2) +
        (slimTools.length > 6 ? `\n/* ... +${slimTools.length - 6} additional minified tool schemas (${slimTokens} total tokens) */` : "");
      minPre.dataset.fullSlim = slimJson;
    }
  };

  const loadPreset = (key) => {
    const tools = PRESET_PAYLOADS[key] || PRESET_PAYLOADS.dev38;
    if (jsonArea) jsonArea.value = JSON.stringify({ tools }, null, 2);
    analyze();
  };

  root.querySelectorAll("[data-mcpt-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-mcpt-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      loadPreset(btn.dataset.mcptPreset);
    });
  });

  fetchBtn?.addEventListener("click", async () => {
    const targetUrl = (urlInput?.value || "").trim();
    if (!targetUrl) return;
    if (statusNote) {
      statusNote.hidden = false;
      statusNote.className = "pa-probe-result-card";
      statusNote.textContent = `Fetching live JSON-RPC tools/list from ${targetUrl}...`;
    }
    try {
      const res = await fetch("/api/mcp-inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl }),
      });
      const data = await res.json();
      if (Array.isArray(data?.tools) && data.tools.length > 0) {
        if (jsonArea) jsonArea.value = JSON.stringify({ tools: data.tools }, null, 2);
        if (statusNote) {
          statusNote.className = "pa-probe-result-card is-ok";
          statusNote.innerHTML = `<strong>Loaded ${data.tools.length} live tools</strong> from <code>${esc(targetUrl)}</code> (${data.latencyMs || "live"} ms handshake).`;
        }
        analyze();
      } else {
        if (statusNote) {
          statusNote.className = "pa-probe-result-card is-warn";
          statusNote.textContent = data?.error || "Connected, but server required OAuth bearer auth or returned 0 public tools.";
        }
      }
    } catch (err) {
      if (statusNote) {
        statusNote.className = "pa-probe-result-card is-err";
        statusNote.textContent = `Remote inspect error: ${err.message}`;
      }
    }
  });

  [jsonArea, turnsIn, cacheSel].forEach((el) => {
    el?.addEventListener("input", analyze);
    el?.addEventListener("change", analyze);
  });

  copyMinBtn?.addEventListener("click", () =>
    copyWithFeedback(copyMinBtn, minPre?.dataset.fullSlim || minPre?.textContent || "")
  );

  loadPreset("dev38");
}

/* ==========================================================================
   4. /models/gpt-6-3-astra — GPT-6.3 Astra 95% Cache & Gateway Cost Calculator
   ========================================================================== */
function initGpt63AstraCalculator() {
  const root = document.querySelector("[data-astra-calc-widget]");
  if (!root) return;

  const inMInput = root.querySelector("[data-astra-in]");
  const outMInput = root.querySelector("[data-astra-out]");
  const cacheIn = root.querySelector("[data-astra-cache]");
  const batchIn = root.querySelector("[data-astra-batch]");

  const kpiDirect = root.querySelector("[data-astra-kpi-direct]");
  const kpiUncached = root.querySelector("[data-astra-kpi-uncached]");
  const kpiHybrid = root.querySelector("[data-astra-kpi-hybrid]");
  const kpiVerdict = root.querySelector("[data-astra-kpi-verdict]");
  const tbody = root.querySelector("[data-astra-tbody]");

  const render = () => {
    const inM = Math.max(0.5, Number(inMInput?.value || 40));
    const outM = Math.max(0.1, Number(outMInput?.value || 4));
    const cachePct = Math.min(98, Math.max(0, Number(cacheIn?.value ?? 80))) / 100;
    const batchPct = Math.min(100, Math.max(0, Number(batchIn?.value ?? 0))) / 100;

    // GPT-6.3 Astra official rates: $8.00/1M input, $0.40/1M cached input (95% off), $40.00/1M output
    const uncachedBill = inM * 8.0 + outM * 40.0;
    const syncInM = inM * (1 - batchPct);
    const syncOutM = outM * (1 - batchPct);
    const batchInM = inM * batchPct;
    const batchOutM = outM * batchPct;

    const directSyncCost = syncInM * ((1 - cachePct) * 8.0 + cachePct * 0.4) + syncOutM * 40.0;
    const directBatchCost = batchInM * 4.0 + batchOutM * 20.0;
    const directTotal = directSyncCost + directBatchCost;

    const openrouterTotal = directTotal * 1.055; // 5.5% credit top-up fee
    const opusTotal = inM * ((1 - cachePct) * 15.0 + cachePct * 1.5) + outM * 75.0;
    // Hybrid router: 75% routine file/tool turns on Qwen 4 ($0.35/$1.10) + 25% hard architecture on GPT-6.3 Astra
    const hybridTotal = directTotal * 0.28 + (inM * 0.72 * 0.18 + outM * 0.72 * 0.85);

    if (kpiDirect) kpiDirect.textContent = fmtUsd(directTotal) + "/mo";
    if (kpiUncached) kpiUncached.textContent = fmtUsd(uncachedBill) + "/mo";
    if (kpiHybrid) kpiHybrid.textContent = fmtUsd(hybridTotal) + "/mo";
    if (kpiVerdict) {
      kpiVerdict.textContent = directTotal > 200 ? "ChatGPT Pro ($200) Cheaper" : "Direct API Cheaper ✓";
    }

    const rows = [
      {
        provider: "OpenAI Direct API (api.openai.com/v1)",
        rates: "$8.00 in · $0.40 cache · $40.00 out",
        fee: "0% Markup · 1.05M Ctx",
        ttft: "290 ms",
        bill: fmtUsd(directTotal),
        best: directTotal <= 200,
      },
      {
        provider: "Azure AI Foundry (Enterprise ZDR)",
        rates: "$8.00 in · $0.40 cache · $40.00 out",
        fee: "$200–$300 New Cloud Credit",
        ttft: "310 ms",
        bill: `${fmtUsd(Math.max(0, directTotal - 200))} (Mo 1)`,
        best: false,
      },
      {
        provider: "OpenRouter (openai/gpt-6.3-astra)",
        rates: "$8.00 in · $0.40 cache · $40.00 out",
        fee: "+5.5% Top-Up Fee",
        ttft: "345 ms",
        bill: fmtUsd(openrouterTotal),
        best: false,
      },
      {
        provider: "GitHub Models (Azure Prototyping)",
        rates: "$0 Free Tier (15 RPM / 150 RPD)",
        fee: "Prototyping Only",
        ttft: "360 ms",
        bill: "$0.00 (Capped)",
        best: false,
      },
      {
        provider: "Claude Opus 5.5 Comparison",
        rates: "$15.00 in · $1.50 cache · $75.00 out",
        fee: "90% Cache Discount",
        ttft: "640 ms",
        bill: fmtUsd(opusTotal),
        best: false,
      },
      {
        provider: "Hybrid Router (25% Astra + 75% Qwen 4)",
        rates: "Blended Multi-Model CLI",
        fee: "Saves ~68% via Router",
        ttft: "215 ms",
        bill: fmtUsd(hybridTotal),
        best: true,
      },
    ];

    if (tbody) {
      tbody.innerHTML = rows
        .map(
          (r) => `<tr${r.best ? ' style="background:#f4faf6"' : ""}>
            <td><strong>${esc(r.provider)}</strong></td>
            <td class="mono" style="font-size:12.5px">${esc(r.rates)}</td>
            <td><span class="pa-pill ${r.best ? "pa-pill-emerald" : "pa-pill-slate"}">${esc(r.fee)}</span></td>
            <td class="is-num mono">${esc(r.ttft)}</td>
            <td class="is-num mono" style="font-weight:700">${esc(r.bill)}</td>
          </tr>`
        )
        .join("");
    }
  };

  [inMInput, outMInput, cacheIn, batchIn].forEach((el) => {
    el?.addEventListener("input", render);
    el?.addEventListener("change", render);
  });

  root.querySelectorAll("[data-astra-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-astra-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (inMInput && btn.dataset.in) inMInput.value = btn.dataset.in;
      if (outMInput && btn.dataset.out) outMInput.value = btn.dataset.out;
      if (cacheIn && btn.dataset.cache) cacheIn.value = btn.dataset.cache;
      if (batchIn && btn.dataset.batch) batchIn.value = btn.dataset.batch;
      render();
    });
  });

  // Live GPT-6.3 Astra Endpoint TTFT Probe
  const probeForm = root.querySelector("[data-astra-probe-form]");
  const baseIn = root.querySelector("[data-astra-base]");
  const keyIn = root.querySelector("[data-astra-key]");
  const demoBtn = root.querySelector("[data-astra-demo]");
  const probeOut = root.querySelector("[data-astra-probe-out]");

  const runProbe = async (isDemo = false) => {
    if (!probeOut) return;
    const baseUrl = isDemo ? `${window.location.origin}/v1` : (baseIn?.value || "https://api.openai.com/v1").trim();
    const apiKey = isDemo ? "demo-astra-key" : (keyIn?.value || "").trim();
    const model = isDemo ? "gpt-6.3-astra" : "gpt-6.3-astra";
    probeOut.hidden = false;
    probeOut.className = "pa-probe-result-card";
    probeOut.textContent = `Testing ${baseUrl} (${model}) streaming TTFT and /v1/responses compatibility...`;
    try {
      const res = await fetch("/api/test?phase=supplement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ baseUrl, apiKey, model }),
      });
      const data = await res.json();
      const ttft = data?.stream?.timings?.ttftMs ?? data?.metrics?.streamFirstTokenMs ?? null;
      const tps = data?.stream?.telemetry?.decodeTps ?? data?.metrics?.decodeTokensPerSec ?? null;
      if (res.ok && !data?.error) {
        probeOut.className = "pa-probe-result-card is-ok";
        probeOut.innerHTML = `<strong>Endpoint Verified</strong> — <code>${esc(baseUrl)}</code> streamed first token in <strong>${ttft ? `${Math.round(ttft)} ms` : "live SSE"}</strong>${tps ? ` at <strong>${Number(tps).toFixed(1)} tok/s</strong>` : ""}.`;
      } else {
        probeOut.className = "pa-probe-result-card is-warn";
        probeOut.textContent = data?.error || `HTTP ${res.status} returned from upstream gateway.`;
      }
    } catch (err) {
      probeOut.className = "pa-probe-result-card is-err";
      probeOut.textContent = `Probe failed: ${err.message}`;
    }
  };

  probeForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    runProbe(false);
  });
  demoBtn?.addEventListener("click", () => runProbe(true));

  render();
}

initQwen4VramCalculator();
initClaudeDuetCalculator();
initMcpTokenCalculator();
initGpt63AstraCalculator();
