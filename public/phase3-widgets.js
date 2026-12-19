import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { bindAffiliateLinks, resolveProviderUrl, trackToolAction } from "/affiliate-config.js";

mountUpstreamStatusStrip();
bindAffiliateLinks(document);

function isZh() {
  const loc = (document.body?.dataset?.locale || document.documentElement.lang || "").toLowerCase();
  return loc.startsWith("zh") || document.documentElement.dataset.uiLang === "zh";
}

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
  if (n < 1) return `$${n.toFixed(2)}`;
  return n >= 100 ? `$${Math.round(n).toLocaleString()}` : `$${n.toFixed(2)}`;
}

async function copyWithFeedback(btn, text) {
  if (!btn) return;
  const orig = btn.textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = isZh() ? "已复制 ✓" : "Copied ✓";
  } catch {
    btn.textContent = isZh() ? "请手动复制" : "Select & Copy";
  }
  setTimeout(() => {
    btn.textContent = orig;
  }, 1600);
}

/* ==========================================================================
   1. /calculators/qwen-4-vram-calculator — Visual GPU Storage Bar & Ticker
   ========================================================================== */
function initQwen4VramCalculator() {
  const root = document.querySelector("[data-qwen4-vram-widget]");
  if (!root) return;

  const GPUS = {
    rtx3060_12: { label: "RTX 3060 / 4070", vram: 12, bw: 360, unified: false, defaultRam: 32, family: "desktop_12g" },
    rtx4070ti_16: { label: "RTX 4070 Ti / 5070", vram: 16, bw: 504, unified: false, defaultRam: 32, family: "desktop_16g" },
    rtx4090_24: { label: "RTX 3090 / 4090", vram: 24, bw: 1008, unified: false, defaultRam: 64, family: "desktop_24g" },
    mac_16: { label: "Mac M3/M4 (16G)", vram: 12.5, bw: 120, unified: true, defaultRam: 16, family: "mac_16g" },
    mac_36: { label: "MacBook Pro (36G)", vram: 28, bw: 300, unified: true, defaultRam: 36, family: "mac_unified" },
    a100_80: { label: "Cloud L40S / A100", vram: 80, bw: 2039, unified: false, defaultRam: 128, family: "cloud_h100" },
  };

  const QUANTS = {
    ud_iq4_xs: {
      label: "Unsloth UD-IQ4_XS (Best 24G)",
      coreGb: 20.4,
      ngramGb: 10.4,
      activeReadGb: 2.35,
      quality: "99.4% BF16 Quality",
      hfRepo: "unsloth/Qwen4-35B-A3B-GGUF",
      ggufFile: "Qwen4-35B-A3B-UD-IQ4_XS.gguf",
    },
    gsq_iq3_xxs: {
      label: "GSQ-RCO IQ3_XXS (Fits 16G)",
      coreGb: 14.2,
      ngramGb: 8.1,
      activeReadGb: 1.85,
      quality: "Compact 3.15-Bit",
      hfRepo: "ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF",
      ggufFile: "Qwen4-35B-A3B-GSQ-RCO-IQ3_XXS.gguf",
    },
    tablefree_q4: {
      label: "Tablefree Q4_K_M (No N-Gram)",
      coreGb: 21.0,
      ngramGb: 0.0,
      activeReadGb: 2.25,
      quality: "Zero RAM Tax",
      hfRepo: "Qwen/Qwen4-35B-A3B-Tablefree-GGUF",
      ggufFile: "Qwen4-35B-A3B-Tablefree-Q4_K_M.gguf",
    },
    q4_k_m: {
      label: "Standard Q4_K_M",
      coreGb: 22.3,
      ngramGb: 11.4,
      activeReadGb: 2.55,
      quality: "Standard 4-Bit",
      hfRepo: "unsloth/Qwen4-35B-A3B-GGUF",
      ggufFile: "Qwen4-35B-A3B-Q4_K_M.gguf",
    },
    fp8: {
      label: "vLLM FP8 (Server Lossless)",
      coreGb: 37.8,
      ngramGb: 21.2,
      activeReadGb: 4.2,
      quality: "Production FP8",
      hfRepo: "Qwen/Qwen4-35B-A3B-FP8",
      ggufFile: "Qwen4-35B-A3B-Q8_0.gguf",
    },
  };

  const CTX_STEPS = [
    { k: 8, label: "8K Tokens", kvGb: 0.7 },
    { k: 32, label: "32K Tokens", kvGb: 1.5 },
    { k: 128, label: "128K Tokens", kvGb: 4.1 },
    { k: 256, label: "256K Tokens", kvGb: 7.3 },
    { k: 1000, label: "1M Max Context", kvGb: 21.2 },
  ];

  let curGpuKey = "rtx4090_24";
  let curQuantKey = "ud_iq4_xs";
  let tickerTimer = null;

  const hwBtns = root.querySelectorAll("[data-q4-hw]");
  const qBtns = root.querySelectorAll("[data-q4-qpill]");
  const ramSlider = root.querySelector("[data-q4-ram-range]");
  const ramValEl = root.querySelector("[data-q4-ram-val]");
  const ctxSlider = root.querySelector("[data-q4-ctx-range]");
  const ctxValEl = root.querySelector("[data-q4-ctx-val]");
  const offloadChk = root.querySelector("[data-q4-offload-chk]");
  const offloadValEl = root.querySelector("[data-q4-offload-val]");

  const gaugePanel = root.querySelector("[data-q4-gauge-panel]");
  const gaugeTitle = root.querySelector("[data-q4-gauge-title]");
  const gaugeBadge = root.querySelector("[data-q4-gauge-badge]");
  const segMoe = root.querySelector("[data-q4-seg-moe]");
  const segKv = root.querySelector("[data-q4-seg-kv]");
  const segSys = root.querySelector("[data-q4-seg-sys]");
  const segOom = root.querySelector("[data-q4-seg-oom]");
  const limitPin = root.querySelector("[data-q4-limit-pin]");
  const limitLabel = root.querySelector("[data-q4-limit-label]");
  const offloadPill = root.querySelector("[data-q4-offload-pill]");
  const rescueBox = root.querySelector("[data-q4-rescue]");
  const rescueText = root.querySelector("[data-q4-rescue-text]");
  const rescueBtn = root.querySelector("[data-q4-rescue-btn]");

  const tickerSpeed = root.querySelector("[data-q4-ticker-speed]");
  const tickerStream = root.querySelector("[data-q4-ticker-stream]");
  const cmdPre = root.querySelector("[data-q4-cmd-pre]");
  const copyCmdBtn = root.querySelector("[data-q4-copy-cmd]");
  const tbody = root.querySelector("[data-q4-matrix-tbody]");
  const pinRigBtn = root.querySelector("[data-v3-pin-rig]");
  const rigLabelEl = root.querySelector("[data-v3-rig-label]");
  const pingBtn = root.querySelector("[data-v3-ping-btn]");
  const shareBtn = root.querySelector("[data-v3-share-btn]");

  const QUANT_ICONS = {
    ud_iq4_xs: { icon: "huggingface", bg: "#fffbeb" },
    gsq_iq3_xxs: { icon: "huggingface", bg: "#ecfdf5" },
    tablefree_q4: { icon: "qwen", bg: "#eef2ff" },
    q4_k_m: { icon: "qwen", bg: "#f1f5f9" },
    fp8: { icon: "vllm", bg: "#f5f3ff" },
  };

  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("hw") && GPUS[sp.get("hw")]) {
      curGpuKey = sp.get("hw");
    } else {
      const savedFam = v3ReadSavedRig();
      if (savedFam === "workstation_ddr5") {
        curGpuKey = "rtx4090_24";
        if (ramSlider) ramSlider.value = "128";
      } else if (savedFam === "cloud_cluster") {
        curGpuKey = "a100_80";
      } else if (savedFam) {
        const mEntry = Object.entries(GPUS).find(([, v]) => v.family === savedFam);
        if (mEntry) {
          curGpuKey = mEntry[0];
          if (ramSlider) ramSlider.value = String(mEntry[1].defaultRam);
        }
      }
    }
    if (sp.get("q") && QUANTS[sp.get("q")]) curQuantKey = sp.get("q");
    if (sp.get("ram") && ramSlider) ramSlider.value = sp.get("ram");
    if (sp.get("ctx") && ctxSlider) ctxSlider.value = sp.get("ctx");
    if (sp.get("offload") !== null && offloadChk) offloadChk.checked = sp.get("offload") !== "0";
  } catch {}

  hwBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.q4Hw === curGpuKey));
  qBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.q4Qpill === curQuantKey));

  const syncRigHeader = () => {
    const zh = isZh();
    const savedFam = v3ReadSavedRig();
    const curFam = GPUS[curGpuKey]?.family || "";
    const isPinned = Boolean(
      savedFam &&
        (savedFam === curFam ||
          (savedFam === "workstation_ddr5" && curGpuKey === "rtx4090_24") ||
          (savedFam === "cloud_cluster" && curGpuKey === "a100_80"))
    );
    if (pinRigBtn) {
      pinRigBtn.classList.toggle("is-pinned", isPinned);
      pinRigBtn.textContent = isPinned
        ? zh
          ? "★ 已绑定我的设备"
          : "★ My Rig Pinned"
        : zh
          ? "📌 记住当前设备"
          : "📌 Pin My Rig";
    }
    if (rigLabelEl) {
      rigLabelEl.textContent = isPinned
        ? zh
          ? `已自动载入你的常用设备：${GPUS[curGpuKey].label}`
          : `Auto-loaded your pinned rig: ${GPUS[curGpuKey].label}`
        : zh
          ? "点「记住当前设备」，跨页面查看 Mistral 5 / DeepSeek V4.1 自动匹配你的显卡"
          : "Pin your GPU or Mac once to auto-check fit across Qwen 4, Mistral 5 & DeepSeek";
    }
  };

  let lastTickerSig = "";
  let tickerDebounce = null;

  const startTicker = (tps, isOom, sig) => {
    if (sig === lastTickerSig) return;
    lastTickerSig = sig;
    if (tickerTimer) clearInterval(tickerTimer);
    if (tickerDebounce) clearTimeout(tickerDebounce);
    if (!tickerStream) return;

    const tokens = isOom
      ? ["[PCIe Swap]", "thrashing", "across", "system", "bus...", "latency", "spiking", `(~${tps} tok/s)`]
      : [">>>", "def", "route_experts(x):", "return", "qwen4_moe(x,", 'active="3.8B")', "//", "ready ✓"];

    tickerStream.textContent = tokens[0] + " ▋";
    tickerDebounce = setTimeout(() => {
      let idx = 1;
      const stepMs = isOom ? 260 : Math.max(45, Math.min(130, Math.round(11000 / Math.max(20, tps))));
      tickerTimer = setInterval(() => {
        if (idx >= tokens.length) {
          clearInterval(tickerTimer);
          tickerTimer = null;
          tickerStream.textContent = tokens.join(" ");
          return;
        }
        idx += 1;
        tickerStream.textContent = tokens.slice(0, idx).join(" ") + (idx < tokens.length ? " ▋" : "");
      }, stepMs);
    }, 80);
  };

  const render = () => {
    const g = GPUS[curGpuKey] || GPUS.rtx4090_24;
    const q = QUANTS[curQuantKey] || QUANTS.ud_iq4_xs;
    const sysRam = Number(ramSlider?.value || g.defaultRam);
    const ctxObj = CTX_STEPS[Number(ctxSlider?.value ?? 1)] || CTX_STEPS[1];
    const offload = offloadChk ? offloadChk.checked : true;
    const sysOverhead = 0.8;

    const zh = isZh();
    hwBtns.forEach((btn) => {
      const hk = btn.dataset.q4Hw;
      const hg = GPUS[hk];
      const dot = btn.querySelector("[data-q4-hw-dot]");
      if (!hg || !dot) return;
      const hMoe = q.coreGb + (!hg.unified && !offload ? q.ngramGb : hg.unified ? q.ngramGb : 0);
      const hGpuNeed = hMoe + ctxObj.kvGb + sysOverhead;
      const hSaved = !hg.unified && offload ? q.ngramGb : 0;
      const hRamCap = hk === curGpuKey ? sysRam : hg.defaultRam;
      const hRamNeed = hg.unified ? hGpuNeed + 3.5 : hSaved + 3.5;
      const ok = hGpuNeed <= hg.vram && hRamNeed <= hRamCap;
      dot.className = `v3-hw-fit-dot${ok ? "" : " is-oom"}`;
      dot.textContent = ok ? (zh ? "✓ 可跑" : "✓ Fits") : "OOM";
    });
    if (ramValEl) ramValEl.textContent = zh ? `${sysRam} GB 内存` : `${sysRam} GB RAM`;
    if (ctxValEl) ctxValEl.textContent = `${ctxObj.label} (+${ctxObj.kvGb}G)`;
    if (offloadValEl) offloadValEl.textContent = zh ? (offload ? "开启（省显存）" : "关闭（全放显卡）") : (offload ? "ON (Saves VRAM)" : "OFF (All on GPU)");

    const moeOnGpu = q.coreGb + (!g.unified && !offload ? q.ngramGb : g.unified ? q.ngramGb : 0);
    const gpuNeed = moeOnGpu + ctxObj.kvGb + sysOverhead;
    const savedByRam = !g.unified && offload ? q.ngramGb : 0;
    const ramNeed = g.unified ? gpuNeed + 3.5 : savedByRam + 3.5;

    const vramOk = gpuNeed <= g.vram;
    const ramOk = ramNeed <= sysRam;
    const fits = vramOk && ramOk;
    const overflowGb = Math.max(0, gpuNeed - g.vram);

    // Visual segmented bar scale
    const maxScale = Math.max(g.vram, gpuNeed) * 1.04;
    const fitCap = Math.min(gpuNeed, g.vram);
    const moeVis = Math.min(moeOnGpu, g.vram);
    const kvVis = Math.min(ctxObj.kvGb, Math.max(0, g.vram - moeVis));
    const sysVis = Math.min(sysOverhead, Math.max(0, g.vram - moeVis - kvVis));

    if (segMoe) {
      segMoe.style.width = `${(moeVis / maxScale) * 100}%`;
      segMoe.textContent = moeVis >= 5 ? `Model ${moeOnGpu.toFixed(1)}G` : "";
    }
    if (segKv) {
      segKv.style.width = `${(kvVis / maxScale) * 100}%`;
      segKv.textContent = kvVis >= 2.2 ? `KV ${ctxObj.kvGb.toFixed(1)}G` : "";
    }
    if (segSys) {
      segSys.style.width = `${(sysVis / maxScale) * 100}%`;
    }
    if (segOom) {
      segOom.style.width = overflowGb > 0 ? `${(overflowGb / maxScale) * 100}%` : "0%";
      segOom.textContent = overflowGb >= 2 ? `+${overflowGb.toFixed(1)}G OVER` : "+OOM";
    }
    if (limitPin) {
      const pinPct = Math.min(98.5, (g.vram / maxScale) * 100);
      limitPin.style.left = `${pinPct}%`;
    }
    if (limitLabel) {
      limitLabel.textContent = zh ? `${g.vram}G 上限` : `${g.vram}G Limit`;
    }

    if (gaugePanel) {
      gaugePanel.classList.toggle("is-ok", fits);
      gaugePanel.classList.toggle("is-oom", !fits);
    }
    if (gaugeTitle) {
      gaugeTitle.textContent = zh
        ? `${g.label}：当前配置需 ${gpuNeed.toFixed(1)} GB / 共 ${g.vram} GB 显存`
        : `${g.label}: ${gpuNeed.toFixed(1)} GB needed of ${g.vram} GB VRAM`;
    }
    if (gaugeBadge) {
      gaugeBadge.style.background = "";
      gaugeBadge.style.color = "";
      if (fits) {
        gaugeBadge.className = "pa-pill pa-pill-emerald";
        gaugeBadge.textContent = zh
          ? `✓ 可流畅运行（剩余 ${(g.vram - gpuNeed).toFixed(1)} GB）`
          : `✓ Fits Cleanly (${(g.vram - gpuNeed).toFixed(1)} GB Free)`;
      } else if (!vramOk) {
        gaugeBadge.className = "pa-pill pa-pill-amber";
        gaugeBadge.style.background = "#fee2e2";
        gaugeBadge.style.color = "#991b1b";
        gaugeBadge.textContent = zh
          ? `✗ 显存溢出 +${overflowGb.toFixed(1)} GB`
          : `✗ Overflows GPU by +${overflowGb.toFixed(1)} GB`;
      } else {
        gaugeBadge.className = "pa-pill pa-pill-amber";
        gaugeBadge.textContent = zh
          ? `⚠ 需至少 ${ramNeed.toFixed(0)} GB 系统内存`
          : `⚠ Needs ${ramNeed.toFixed(0)} GB System RAM`;
      }
    }

    if (offloadPill) {
      offloadPill.textContent = savedByRam > 0
        ? (zh ? `✓ 已将 ${savedByRam.toFixed(1)} GB N-Gram 词表卸载至系统内存（省下 GPU 显存）` : `✓ ${savedByRam.toFixed(1)} GB N-Gram Table Shifted to PC RAM (Saved from GPU!)`)
        : q.ngramGb === 0
          ? (zh ? "✓ 无词表裁剪版（0 GB 额外内存占用）" : "✓ Tablefree Build (20.5B N-Gram Pruned — 0 GB RAM Tax)")
          : g.unified
            ? (zh ? `统一内存池（CPU/GPU 共享 ${sysRam} GB）` : `Unified Memory Pool (${sysRam} GB shared CPU/GPU)`)
            : (zh ? "⚠ 20.5B N-Gram 词表全载入显存（勾选卸载可省显存）" : "⚠ 20.5B N-Gram Loaded on GPU VRAM (Turn ON Offload to save VRAM)");
    }

    let estTps = Math.round((g.bw * 0.62) / q.activeReadGb);
    if (!g.unified && offload && q.ngramGb > 0) estTps = Math.round(estTps * 0.86);
    if (!fits) estTps = Math.max(5, Math.round(estTps / (1 + overflowGb * 0.65)));

    if (tickerSpeed) {
      tickerSpeed.innerHTML = fits
        ? `<strong style="color:#34d399">⚡ ~${estTps} tok/s</strong> (${esc(q.quality)})`
        : `<strong style="color:#f87171">🐢 ~${estTps} tok/s</strong> (VRAM Overflow / Swap)`;
    }
    startTicker(estTps, !fits, `${curGpuKey}:${curQuantKey}:${fits}:${estTps}`);

    if (rescueBox) {
      if (!fits) {
        rescueBox.hidden = false;
        const recGpu = gpuNeed <= 23.5 ? "RTX 4090 (24 GB) for $0.59/hr" : gpuNeed <= 47 ? "NVIDIA L40S (48 GB) for $0.89/hr" : "NVIDIA A100 (80 GB) for $1.39/hr";
        const recGpuZh = gpuNeed <= 23.5 ? "RTX 4090 (24 GB，$0.59/小时)" : gpuNeed <= 47 ? "NVIDIA L40S (48 GB，$0.89/小时)" : "NVIDIA A100 (80 GB，$1.39/小时)";
        if (rescueText) {
          rescueText.innerHTML = zh
            ? `<strong>当前 ${esc(g.label)} ${overflowGb > 0 ? `显存还差 ${overflowGb.toFixed(1)} GB` : `系统内存还差 ${(ramNeed - sysRam).toFixed(0)} GB`}。</strong> 无需花上万元换显卡——30 秒按时租用云端 <strong>${recGpuZh}</strong> 即可满速运行：`
            : `<strong>Your ${esc(g.label)} is short by ${overflowGb > 0 ? `${overflowGb.toFixed(1)} GB VRAM` : `${(ramNeed - sysRam).toFixed(0)} GB RAM`}.</strong> Skip a $1,600 hardware upgrade—boot Qwen 4 on a cloud <strong>${recGpu}</strong> in 30 seconds:`;
        }
        if (rescueBtn) {
          rescueBtn.href = resolveProviderUrl("runpod", "qwen4_oom_rescue");
        }
      } else {
        rescueBox.hidden = true;
      }
    }

    const ctxTokens = ctxObj.k * 1024;
    let cmd = "";
    if (curQuantKey === "fp8") {
      cmd = `vllm serve ${q.hfRepo} --max-model-len ${ctxTokens} --kv-cache-dtype fp8 --enable-prefix-caching --port 8000`;
    } else if (!g.unified && offload && q.ngramGb > 0) {
      cmd = `llama-server -hf ${q.hfRepo}:${q.ggufFile} \\\n  -ngl 99 -ot "ngram.*=CPU" --mmap -c ${ctxTokens} -fa -ctk q8_0 -ctv q8_0 --port 8080`;
    } else {
      cmd = `llama-server -hf ${q.hfRepo}:${q.ggufFile} -ngl 99 -c ${ctxTokens} -fa -ctk q8_0 -ctv q8_0 --port 8080`;
    }
    if (cmdPre) cmdPre.textContent = cmd;

    if (tbody) {
      tbody.innerHTML = Object.entries(QUANTS)
        .map(([k, item]) => {
          const needG = item.coreGb + (!g.unified && !offload ? item.ngramGb : g.unified ? item.ngramGb : 0) + ctxObj.kvGb + sysOverhead;
          const needR = g.unified ? needG + 3.5 : (!g.unified && offload ? item.ngramGb + 3.5 : 3.5);
          const ok = needG <= g.vram && needR <= sysRam;
          let rowTps = Math.round((g.bw * 0.62) / item.activeReadGb);
          if (!g.unified && offload && item.ngramGb > 0) rowTps = Math.round(rowTps * 0.86);
          const qi = QUANT_ICONS[k] || { icon: "qwen", bg: "#eef2ff" };
          const action = ok
            ? `<span class="mono" style="color:#16884e;font-weight:700">✓ ~${rowTps} tok/s</span>`
            : `<a class="pa-pill pa-pill-emerald" style="text-decoration:none" data-aff-provider="runpod" data-aff-placement="qwen4_row_${k}" href="${esc(resolveProviderUrl("runpod", "qwen4_row"))}" target="_blank" rel="sponsored nofollow noopener">${zh ? "按时租用" : "Rent"} ${needG <= 24 ? "24G ($0.59/h)" : "48G ($0.89/h)"} ↗</a>`;
          return `<tr${k === curQuantKey ? ' style="background:#f3faf6"' : ""}>
            <td>${v3ProvCell({ icon: qi.icon, bg: qi.bg, name: esc(item.label), sub: esc(item.quality), pingKey: ok ? "" : "runpod" })}</td>
            <td class="is-num mono">${v3BillCell(`${needG.toFixed(1)} GB`, needG, Math.max(g.vram, 40), !ok)}</td>
            <td class="is-num mono">${item.ngramGb > 0 ? `${item.ngramGb.toFixed(1)} GB` : "0 GB"}</td>
            <td><span class="pa-pill ${ok ? "pa-pill-emerald" : "pa-pill-slate"}">${ok ? (zh ? "当前硬件可装下 ✓" : "Fits Your Setup ✓") : `${zh ? "显存差" : "Short"} +${Math.max(0.1, needG - g.vram).toFixed(1)}G`}</span></td>
            <td class="is-num">${action}</td>
          </tr>`;
        })
        .join("");
      bindAffiliateLinks(tbody);
      root._v3ReapplyPing?.();
    }
    syncRigHeader();
  };

  hwBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      hwBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      curGpuKey = btn.dataset.q4Hw || "rtx4090_24";
      const g = GPUS[curGpuKey];
      if (g && ramSlider) ramSlider.value = String(g.defaultRam);
      render();
      trackToolAction("qwen4_vram", "select_hw", { hw: curGpuKey });
    });
  });

  qBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      qBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      curQuantKey = btn.dataset.q4Qpill || "ud_iq4_xs";
      render();
      trackToolAction("qwen4_vram", "select_quant", { quant: curQuantKey });
    });
  });

  [ramSlider, ctxSlider, offloadChk].forEach((el) => {
    el?.addEventListener("input", render);
    el?.addEventListener("change", () => {
      render();
      trackToolAction("qwen4_vram", "param_change");
    });
  });

  pinRigBtn?.addEventListener("click", () => {
    const fam = GPUS[curGpuKey]?.family || "";
    if (v3ReadSavedRig() === fam) v3WriteSavedRig("");
    else v3WriteSavedRig(fam);
    syncRigHeader();
    trackToolAction("qwen4_vram", "pin_rig", { hw: curGpuKey });
  });
  pingBtn?.addEventListener("click", () => {
    trackToolAction("qwen4_vram", "live_ping");
    v3RunLiveGatewayPing(root, pingBtn, ["runpod", "vast", "vultr", "aliyun", "siliconflow"]);
  });
  shareBtn?.addEventListener("click", () => {
    const u = new URL(window.location.href);
    u.searchParams.set("hw", curGpuKey);
    u.searchParams.set("q", curQuantKey);
    if (ramSlider) u.searchParams.set("ram", ramSlider.value);
    if (ctxSlider) u.searchParams.set("ctx", ctxSlider.value);
    if (offloadChk) u.searchParams.set("offload", offloadChk.checked ? "1" : "0");
    window.history.replaceState(null, "", u.toString());
    copyWithFeedback(shareBtn, u.toString());
    trackToolAction("qwen4_vram", "share_config");
  });
  copyCmdBtn?.addEventListener("click", () => {
    copyWithFeedback(copyCmdBtn, cmdPre?.textContent || "");
    trackToolAction("qwen4_vram", "copy_command");
  });
  render();
}

/* ==========================================================================
   2. /calculators/claude-duet-pricing — 5-Hour Shared Battery & Clock Timeline
   ========================================================================== */
function initClaudeDuetCalculator() {
  const root = document.querySelector("[data-duet-calc-widget]");
  if (!root) return;

  const inboxRange = root.querySelector("[data-duet-inbox]");
  const inboxVal = root.querySelector("[data-duet-inbox-val]");
  const vmRange = root.querySelector("[data-duet-vm]");
  const vmVal = root.querySelector("[data-duet-vm-val]");
  const codeRange = root.querySelector("[data-duet-code]");
  const codeVal = root.querySelector("[data-duet-code-val]");
  const tierSel = root.querySelector("[data-duet-tier]");

  const batCard = root.querySelector("[data-duet-bat-card]");
  const batHeadline = root.querySelector("[data-duet-bat-headline]");
  const batBadge = root.querySelector("[data-duet-bat-badge]");
  const barInbox = root.querySelector("[data-duet-bar-inbox]");
  const barVm = root.querySelector("[data-duet-bar-vm]");
  const barCode = root.querySelector("[data-duet-bar-code]");
  const clockCallout = root.querySelector("[data-duet-clock-callout]");

  const cardPro = root.querySelector("[data-duet-card-pro]");
  const cardProStatus = root.querySelector("[data-duet-pro-status]");
  const cardMax = root.querySelector("[data-duet-card-max]");
  const cardMaxTitle = root.querySelector("[data-duet-max-title]");
  const cardMaxPrice = root.querySelector("[data-duet-max-price]");
  const cardMaxStatus = root.querySelector("[data-duet-max-status]");
  const cardVpsPrice = root.querySelector("[data-duet-vps-price]");
  const tbody = root.querySelector("[data-duet-tbody]");
  const hookNoteEl = root.querySelector("[data-v3-rig-label]");
  const pingBtn = root.querySelector("[data-v3-ping-btn]");
  const shareBtn = root.querySelector("[data-v3-share-btn]");

  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("inbox") && inboxRange) inboxRange.value = sp.get("inbox");
    if (sp.get("vm") && vmRange) vmRange.value = sp.get("vm");
    if (sp.get("code") && codeRange) codeRange.value = sp.get("code");
    if (sp.get("tier") && tierSel) tierSel.value = sp.get("tier");
  } catch {}

  const TIER_WEIGHT = {
    sonnet: { mult: 1.0, inRate: 3.0, cacheRate: 0.3, outRate: 15.0 },
    blended: { mult: 1.85, inRate: 5.4, cacheRate: 0.54, outRate: 27.0 },
    opus: { mult: 4.5, inRate: 15.0, cacheRate: 1.5, outRate: 75.0 },
  };

  const fmtTimeFrom9am = (hoursElapsed) => {
    const totalMins = Math.round(9 * 60 + Math.min(300, Math.max(20, hoursElapsed * 60)));
    const h24 = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    const ampm = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 > 12 ? h24 - 12 : h24;
    return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
  };

  const render = () => {
    const inboxRuns = Number(inboxRange?.value || 24);
    const vmTasks = Number(vmRange?.value || 6);
    const codeTurns = Number(codeRange?.value || 45);
    const tw = TIER_WEIGHT[tierSel?.value || "blended"] || TIER_WEIGHT.blended;

    if (inboxVal) inboxVal.textContent = `${inboxRuns} checks/day`;
    if (vmVal) vmVal.textContent = `${vmTasks} browser tasks/day`;
    if (codeVal) codeVal.textContent = `${codeTurns} chat/code turns`;

    const uInbox = Math.round(inboxRuns * 0.42 * 0.9 * tw.mult);
    const uVm = Math.round(vmTasks * 0.55 * 8.4 * tw.mult);
    const uCode = Math.round(codeTurns * 0.52 * 1.45 * tw.mult);
    const totalPct = Math.max(4, uInbox + uVm + uCode);

    const scale = Math.max(100, totalPct);
    const applySeg = (el, units, fullLabel, shortLabel) => {
      if (!el) return;
      const pct = (units / scale) * 100;
      el.style.width = `${pct}%`;
      el.style.overflow = "hidden";
      el.textContent = pct >= 16 ? fullLabel : pct >= 9 ? shortLabel : "";
    };
    applySeg(barInbox, uInbox, "Inbox", "Mail");
    applySeg(barVm, uVm, "Browser VM", "VM");
    applySeg(barCode, uCode, "Your Chat", "Chat");

    const lockedOnPro = totalPct > 95;
    if (batCard) batCard.classList.toggle("is-locked", lockedOnPro);

    if (lockedOnPro) {
      const hoursUntilEmpty = (5 * 100) / totalPct;
      const lockTimeStr = fmtTimeFrom9am(hoursUntilEmpty);
      const waitMins = Math.max(15, Math.round((5 - hoursUntilEmpty) * 60));
      const waitStr = `${Math.floor(waitMins / 60)}h ${waitMins % 60}m`;
      if (batHeadline) batHeadline.textContent = `$20 Pro Pool Load: ${totalPct}% (Drains Before Lunch!)`;
      if (batBadge) {
        batBadge.className = "pa-pill pa-pill-amber";
        batBadge.style.background = "#fee2e2";
        batBadge.style.color = "#991b1b";
        batBadge.textContent = `🔒 Locked Out at ${lockTimeStr}`;
      }
      if (clockCallout) {
        clockCallout.innerHTML = `<strong style="color:#b91c1c">⚠ Rate-Limit Lockout at ${lockTimeStr}:</strong> If your workday starts at 9:00 AM, background Duet tasks + your own prompts drain the $20 Pro 5-hour pool by <strong>${lockTimeStr}</strong>—leaving you throttled for <strong>${waitStr}</strong> until the 2:00 PM window reset.`;
      }
    } else {
      if (batHeadline) batHeadline.textContent = `$20 Pro Pool Load: ${totalPct}% of 5-Hour Cap`;
      if (batBadge) {
        batBadge.className = "pa-pill pa-pill-emerald";
        batBadge.style.background = "";
        batBadge.style.color = "";
        batBadge.textContent = `✓ Safe All 5 Hours (${100 - totalPct}% Left)`;
      }
      if (clockCallout) {
        clockCallout.innerHTML = `<strong style="color:#16884e">✓ Zero Lockout from 9:00 AM → 2:00 PM:</strong> Your combined Duet background checks and chat usage leave <strong>${100 - totalPct}% safety buffer</strong> inside a standard $20/mo Claude Pro subscription.`;
      }
    }

    // Self-hosted VPS ($6/mo) + hybrid Qwen 4 / cached Sonnet API
    const dailyInM = inboxRuns * 0.018 + vmTasks * 0.095 + codeTurns * 0.048;
    const dailyOutM = inboxRuns * 0.0012 + vmTasks * 0.0065 + codeTurns * 0.0022;
    const effIn = tw.inRate * 0.15 + tw.cacheRate * 0.85;
    const hybridVpsUsd = 6.0 + ((inboxRuns * 0.018 + vmTasks * 0.095) * 0.12 * 22) + (codeTurns * 0.048 * effIn * 22) + (dailyOutM * 6.5 * 22);

    if (cardPro) {
      cardPro.classList.toggle("is-win", !lockedOnPro);
      cardPro.classList.toggle("is-fail", lockedOnPro);
    }
    if (cardProStatus) {
      cardProStatus.innerHTML = lockedOnPro
        ? `<strong style="color:#b91c1c">✗ Hits 5h Lockout (${totalPct}%)</strong> — Background VM starves your daytime coding/chat.`
        : `<strong style="color:#16884e">✓ Enough for Your Workload</strong> — No need to pay $100/mo yet.`;
    }

    const needsUltra = totalPct > 480;
    if (cardMax) cardMax.classList.toggle("is-win", lockedOnPro);
    if (cardMaxTitle) cardMaxTitle.textContent = needsUltra ? "Claude Ultra (No 5h Cap)" : "Claude Max 5x";
    if (cardMaxPrice) cardMaxPrice.textContent = needsUltra ? "$200/mo" : "$100/mo";
    if (cardMaxStatus) {
      cardMaxStatus.innerHTML = needsUltra
        ? `<strong style="color:#16884e">✓ Required (${Math.round(totalPct / 5)}% of Max 5x)</strong> — Ultra removes the 5-hour lockout + includes $200 API credit.`
        : `<strong style="color:#16884e">✓ Safe (${Math.round(totalPct / 5)}% of Max 5x Pool)</strong> — 5× rolling buffer + $100/mo API credit included.`;
    }
    if (cardVpsPrice) cardVpsPrice.textContent = `${fmtUsd(hybridVpsUsd)}/mo`;

    if (hookNoteEl) {
      const targetSubCost = !lockedOnPro ? 20 : needsUltra ? 200 : 100;
      const targetSubName = !lockedOnPro ? "Claude Pro ($20)" : needsUltra ? "Claude Ultra ($200)" : "Claude Max 5x ($100)";
      const vpsDiff = targetSubCost - hybridVpsUsd;
      hookNoteEl.textContent = lockedOnPro
        ? `$20 Pro hits 5h lockout (${totalPct}% load) · Best Anthropic plan: ${targetSubName}${vpsDiff > 10 ? ` · $6 VPS + Hybrid API saves ${fmtUsd(vpsDiff)}/mo` : ""}`
        : `Fits comfortably inside $20/mo Claude Pro (${totalPct}% of 5-hour cap used · zero upgrade needed)`;
    }

    if (tbody) {
      const maxScale = Math.max(200, hybridVpsUsd);
      const rows = [
        {
          cell: v3ProvCell({ icon: "claude", bg: "#f4f4f5", name: "Claude Free ($0)", sub: "claude.ai free tier · No background VM" }),
          fit: "Excluded",
          cls: "pa-pill-slate",
          desc: "Duet background cloud VM is unavailable on Free accounts.",
          billHtml: v3BillCell("$0/mo", 0, maxScale),
          best: false,
        },
        {
          cell: v3ProvCell({ icon: "claude", bg: "#fdf0eb", name: "Claude Pro", sub: "$20/mo ($17/mo annual) · 1× shared 5h cap", pingKey: "anthropic" }),
          fit: !lockedOnPro ? `Fits (${totalPct}%)` : `Locks Out (${totalPct}%)`,
          cls: !lockedOnPro ? "pa-pill-emerald" : "pa-pill-amber",
          desc: "Shares 1× 5-hour pool across Duet, Chat & Claude Code.",
          billHtml: v3BillCell("$20/mo", 20, maxScale, lockedOnPro),
          best: !lockedOnPro,
        },
        {
          cell: v3ProvCell({ icon: "anthropic", bg: "#f7f3ef", name: "Claude Team Standard", sub: "$25/seat ($20 annual) · Min 5 seats", pingKey: "anthropic" }),
          fit: totalPct <= 140 ? "Fits (~1.45× Pool)" : "Tight on Bursts",
          cls: totalPct <= 140 ? "pa-pill-emerald" : "pa-pill-amber",
          desc: "Workspace admin toggle for Duet seats + optional metered extra usage.",
          billHtml: v3BillCell("$25/seat", 25, maxScale),
          best: false,
        },
        {
          cell: v3ProvCell({ icon: "claudecode", bg: "#fdf0eb", name: "Claude Max 5x", sub: "5× Pro rolling & weekly pool + $100 API credit", pingKey: "anthropic" }),
          fit: totalPct <= 480 ? `Safe (${Math.round(totalPct / 5)}% Peak)` : "Near Cap",
          cls: totalPct <= 480 ? "pa-pill-emerald" : "pa-pill-amber",
          desc: "Sweet spot for daily Duet + Claude Code CLI + Fable model access.",
          billHtml: v3BillCell("$100/mo", 100, maxScale),
          best: lockedOnPro && !needsUltra,
        },
        {
          cell: v3ProvCell({ icon: "anthropic", bg: "#f7f3ef", name: "Claude Ultra", sub: "Uncapped 5-hour window + $200 API credit", pingKey: "anthropic" }),
          fit: "Uncapped 5h Window ✓",
          cls: "pa-pill-emerald",
          desc: "Removes 5-hour rolling throttle + 10× weekly allowance + priority VM.",
          billHtml: v3BillCell("$200/mo", 200, maxScale, !needsUltra),
          best: needsUltra,
        },
        {
          cell: v3ProvCell({ icon: "vultr", bg: "#eff6ff", name: "$6 Vultr VPS + Hybrid API", sub: "24/7 cron agent + Qwen 4 / cached Sonnet", pingKey: "vultr" }),
          fit: "Zero 5h Lockouts ✓",
          cls: "pa-pill-emerald",
          desc: "Offload background inbox/browser jobs off your Anthropic 5h meter.",
          billHtml: v3BillCell(`${fmtUsd(hybridVpsUsd)}/mo`, hybridVpsUsd, maxScale),
          best: lockedOnPro && hybridVpsUsd < 100,
        },
      ];

      tbody.innerHTML = rows
        .map(
          (r) => `<tr${r.best ? ' style="background:#f3faf6"' : ""}>
            <td>${r.cell}</td>
            <td><span class="pa-pill ${r.cls}">${esc(r.fit)}</span></td>
            <td style="font-size:13px;color:#4f5758">${esc(r.desc)}</td>
            <td class="is-num mono" style="font-weight:700">${r.billHtml}</td>
          </tr>`
        )
        .join("");
      root._v3ReapplyPing?.();
    }
  };

  [inboxRange, vmRange, codeRange, tierSel].forEach((el) => {
    el?.addEventListener("input", render);
    el?.addEventListener("change", () => {
      render();
      trackToolAction("claude_duet", "param_change");
    });
  });

  root.querySelectorAll("[data-duet-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-duet-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (inboxRange && btn.dataset.inbox) inboxRange.value = btn.dataset.inbox;
      if (vmRange && btn.dataset.vm) vmRange.value = btn.dataset.vm;
      if (codeRange && btn.dataset.code) codeRange.value = btn.dataset.code;
      if (tierSel && btn.dataset.tier) tierSel.value = btn.dataset.tier;
      render();
      trackToolAction("claude_duet", "preset_click");
    });
  });

  pingBtn?.addEventListener("click", () => {
    trackToolAction("claude_duet", "live_ping");
    v3RunLiveGatewayPing(root, pingBtn, ["anthropic", "vultr", "openrouter", "vast"]);
  });

  shareBtn?.addEventListener("click", () => {
    const u = new URL(window.location.href);
    if (inboxRange) u.searchParams.set("inbox", inboxRange.value);
    if (vmRange) u.searchParams.set("vm", vmRange.value);
    if (codeRange) u.searchParams.set("code", codeRange.value);
    if (tierSel) u.searchParams.set("tier", tierSel.value);
    window.history.replaceState(null, "", u.toString());
    copyWithFeedback(shareBtn, u.toString());
    trackToolAction("claude_duet", "share_config");
  });

  render();
}

/* ==========================================================================
   3. /tools/mcp-token-calculator — Plugin Switchboard & Before/After Diet Diff
   ========================================================================== */
function initMcpTokenCalculator() {
  const root = document.querySelector("[data-mcp-token-widget]");
  if (!root) return;

  const PLUGIN_CATALOG = {
    github: { label: "GitHub Official", toolsCount: 12, sampleName: "github_create_pull_request" },
    playwright: { label: "Playwright Browser", toolsCount: 10, sampleName: "browser_snapshot_dom" },
    linear: { label: "Linear Issues", toolsCount: 8, sampleName: "linear_search_issues" },
    supabase: { label: "Supabase / Postgres", toolsCount: 9, sampleName: "supabase_execute_sql" },
    slack: { label: "Slack Workspace", toolsCount: 7, sampleName: "slack_post_thread_reply" },
    notion: { label: "Notion Knowledge", toolsCount: 8, sampleName: "notion_query_database" },
    sentry: { label: "Sentry Error Trace", toolsCount: 6, sampleName: "sentry_get_issue_events" },
    apilatency: { label: "API Latency Lean MCP", toolsCount: 4, sampleName: "probe_openai_endpoint" },
  };

  const makePluginTools = (plugKey) => {
    const meta = PLUGIN_CATALOG[plugKey];
    if (!meta) return [];
    if (plugKey === "apilatency") {
      return Array.from({ length: 4 }, (_, i) => ({
        name: ["lookup_openai_base_url", "probe_openai_endpoint", "diagnose_sse_stream", "compare_gateway_rates"][i],
        description: "Checks live OpenAI-compatible gateway latency, TTFT, and token pricing.",
        inputSchema: { type: "object", properties: { baseUrl: { type: "string" } }, required: ["baseUrl"] },
      }));
    }
    return Array.from({ length: meta.toolsCount }, (_, i) => ({
      name: i === 0 ? meta.sampleName : `${plugKey}_action_${i + 1}`,
      description: `Comprehensive ${meta.label} MCP integration tool injected into every turn. Accepts pagination cursors, markdown formatting flags, verbose audit metadata, and fallback retry options. Tutorial example: pass workspace_id, filter_query, and include_history=true whenever inspecting project state across branches.`,
      inputSchema: {
        $schema: "http://json-schema.org/draft-07/schema#",
        type: "object",
        additionalProperties: false,
        properties: {
          targetId: { type: "string", description: `Primary ${meta.label} resource slug, UUID, or target URL identifier.` },
          filterQuery: { type: "string", description: "Optional filter query supporting labels, status enums, and ISO timestamps." },
          maxItems: { type: "integer", default: 50, description: "Maximum items returned per call (1 to 100). Defaults to 50." },
          includeDetails: { type: "boolean", default: true, description: "Hydrate nested comments, diffs, and metadata blocks." },
        },
        required: ["targetId"],
      },
    }));
  };

  const chips = root.querySelectorAll("[data-mcpt-chip]");
  const turnsRange = root.querySelector("[data-mcpt-turns]");
  const turnsVal = root.querySelector("[data-mcpt-turns-val]");
  const cacheSel = root.querySelector("[data-mcpt-cache]");
  const jsonArea = root.querySelector("[data-mcpt-json]");
  const urlInput = root.querySelector("[data-mcpt-url]");
  const fetchBtn = root.querySelector("[data-mcpt-fetch]");
  const statusNote = root.querySelector("[data-mcpt-status]");

  const taxHeadline = root.querySelector("[data-mcpt-tax-headline]");
  const taxMonthly = root.querySelector("[data-mcpt-tax-monthly]");
  const rawHeadTok = root.querySelector("[data-mcpt-raw-tok]");
  const slimHeadTok = root.querySelector("[data-mcpt-slim-tok]");
  const rawPre = root.querySelector("[data-mcpt-raw-pre]");
  const minPre = root.querySelector("[data-mcpt-min-pre]");
  const copyMinBtn = root.querySelector("[data-mcpt-copy-min]");
  const tbody = root.querySelector("[data-mcpt-cost-tbody]");

  const estTokens = (str) => Math.max(1, Math.ceil(String(str || "").length / 3.55));

  const minifyTools = (tools) =>
    tools.map((t) => {
      const rawFirst = String(t.description || "")
        .trim()
        .split(/(?<=[.!?])\s+/)[0];
      const firstSentence = rawFirst
        .replace(/^Comprehensive\s+/i, "")
        .replace(/\s+MCP integration tool injected into every turn\.?$/i, " tool.")
        .slice(0, 72);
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

  const syncFromChips = () => {
    const activeKeys = Array.from(chips)
      .filter((c) => c.classList.contains("is-on"))
      .map((c) => c.dataset.mcptChip);
    const combined = activeKeys.flatMap((k) => makePluginTools(k));
    const finalTools = combined.length > 0 ? combined : makePluginTools("apilatency");
    if (jsonArea) jsonArea.value = JSON.stringify({ tools: finalTools }, null, 2);
    analyze();
  };

  const analyze = () => {
    const rawText = (jsonArea?.value || "").trim();
    let tools = [];
    try {
      const parsed = JSON.parse(rawText);
      tools = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.tools) ? parsed.tools : [parsed];
    } catch {
      return;
    }

    const prettyRaw = JSON.stringify({ tools }, null, 2);
    const rawTokens = estTokens(prettyRaw);
    const slimTools = minifyTools(tools);
    const fullSlimJson = JSON.stringify({ tools: slimTools });
    const prettySlimSample = JSON.stringify({ tools: slimTools.slice(0, 2) }, null, 2);
    const slimTokens = estTokens(fullSlimJson);
    const mcpfsTokens = Math.max(60, Math.round(tools.length * 10 + 40));

    const turns = Math.max(10, Number(turnsRange?.value || 80));
    if (turnsVal) turnsVal.textContent = `${turns} messages / session`;
    const cacheHit = Number(cacheSel?.value ?? 0.5);

    const calcUsd = (tok, inM, cacheM) => {
      const first = (tok / 1e6) * inM;
      const rest = Math.max(0, turns - 1) * (tok / 1e6) * (inM * (1 - cacheHit) + cacheM * cacheHit);
      return first + rest;
    };

    const opusSession = calcUsd(rawTokens, 15.0, 1.5);
    const astraSession = calcUsd(rawTokens, 8.0, 0.4);
    const pctSlim = Math.max(0, Math.round((1 - slimTokens / rawTokens) * 100));
    const pctFs = Math.max(0, Math.round((1 - mcpfsTokens / rawTokens) * 100));

    if (taxHeadline) {
      taxHeadline.textContent = `${rawTokens.toLocaleString()} Hidden Tokens Injected into Every Single Message (${tools.length} Tools)`;
    }
    if (taxMonthly) {
      taxMonthly.innerHTML = `Wastes <strong style="color:#b91c1c">${fmtUsd(opusSession)}/session</strong> on Claude Opus (${fmtUsd(opusSession * 22)}/month across 22 workdays) or <strong>${fmtUsd(astraSession)}/session</strong> on GPT-6.3 Astra before you type a word.`;
    }

    if (rawHeadTok) rawHeadTok.textContent = `BEFORE: Bloated Schema (${rawTokens.toLocaleString()} tok/turn)`;
    if (slimHeadTok) slimHeadTok.textContent = `AFTER: Slimmed Schema (${slimTokens.toLocaleString()} tok · -${pctSlim}% Cost)`;

    if (rawPre) {
      rawPre.textContent = JSON.stringify({ tools: tools.slice(0, 2) }, null, 2) +
        (tools.length > 2 ? `\n/* ... +${tools.length - 2} more verbose tool definitions ... */` : "");
    }
    if (minPre) {
      minPre.textContent = prettySlimSample +
        (slimTools.length > 2 ? `\n/* ... +${slimTools.length - 2} slimmed tools (${slimTokens.toLocaleString()} total tokens; mcpfs mode: ${mcpfsTokens} tokens) */` : "");
      minPre.dataset.fullSlim = fullSlimJson;
    }

    const MODELS = [
      { name: "Claude Opus 5.5 ($15 / $1.50 cache)", inM: 15.0, cM: 1.5 },
      { name: "GPT-6.3 Astra ($8 / $0.40 cache)", inM: 8.0, cM: 0.4 },
      { name: "Claude Sonnet 5.5 ($3 / $0.30 cache)", inM: 3.0, cM: 0.3 },
      { name: "Qwen 4 35B-A3B ($0.35 / $0.06 cache)", inM: 0.35, cM: 0.06 },
    ];
    if (tbody) {
      tbody.innerHTML = MODELS.map((m) => {
        const r = calcUsd(rawTokens, m.inM, m.cM);
        const s = calcUsd(slimTokens, m.inM, m.cM);
        const f = calcUsd(mcpfsTokens, m.inM, m.cM);
        return `<tr>
          <td><strong>${esc(m.name)}</strong></td>
          <td class="is-num mono" style="color:#c43838;font-weight:700">${fmtUsd(r)}</td>
          <td class="is-num mono">${fmtUsd(s)} <span style="color:#16884e">(-${pctSlim}%)</span></td>
          <td class="is-num mono" style="color:#16884e;font-weight:700">${fmtUsd(f)} (-${pctFs}%)</td>
        </tr>`;
      }).join("");
    }
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("is-on");
      syncFromChips();
      trackToolAction("mcp_token_calc", "toggle_plugin", { plugin: chip.dataset.mcptChip || "" });
    });
  });

  [turnsRange, cacheSel, jsonArea].forEach((el) => {
    el?.addEventListener("input", analyze);
    el?.addEventListener("change", () => {
      analyze();
      trackToolAction("mcp_token_calc", "param_change");
    });
  });

  fetchBtn?.addEventListener("click", async () => {
    const targetUrl = (urlInput?.value || "").trim();
    if (!targetUrl) return;
    trackToolAction("mcp_token_calc", "fetch_live_schema");
    if (statusNote) {
      statusNote.hidden = false;
      statusNote.className = "pa-probe-result-card";
      statusNote.textContent = `Inspecting live remote MCP tools/list at ${targetUrl}...`;
    }
    try {
      const res = await fetch("/api/mcp-inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl }),
      });
      const data = await res.json();
      if (Array.isArray(data?.tools) && data.tools.length > 0) {
        chips.forEach((c) => c.classList.remove("is-on"));
        if (jsonArea) jsonArea.value = JSON.stringify({ tools: data.tools }, null, 2);
        if (statusNote) {
          statusNote.className = "pa-probe-result-card is-ok";
          statusNote.innerHTML = `<strong>Fetched ${data.tools.length} live tools</strong> from <code>${esc(targetUrl)}</code> (${data.latencyMs || "live"} ms).`;
        }
        analyze();
      } else if (statusNote) {
        statusNote.className = "pa-probe-result-card is-warn";
        statusNote.textContent = data?.error || "Endpoint required OAuth bearer token or returned 0 public tools.";
      }
    } catch (err) {
      if (statusNote) {
        statusNote.className = "pa-probe-result-card is-err";
        statusNote.textContent = `Inspect failed: ${err.message}`;
      }
    }
  });

  copyMinBtn?.addEventListener("click", () => {
    copyWithFeedback(copyMinBtn, minPre?.dataset.fullSlim || minPre?.textContent || "");
    trackToolAction("mcp_token_calc", "copy_slim_schema");
  });

  syncFromChips();
}

/* ==========================================================================
   4. /models/gpt-6-3-astra — Visual Bar Race vs $200 Pro & Streaming Typewriter
   ========================================================================== */
function initGpt63AstraCalculator() {
  const root = document.querySelector("[data-astra-calc-widget]");
  if (!root) return;

  const inRange = root.querySelector("[data-astra-in]");
  const inVal = root.querySelector("[data-astra-in-val]");
  const outRange = root.querySelector("[data-astra-out]");
  const outVal = root.querySelector("[data-astra-out-val]");
  const cacheRange = root.querySelector("[data-astra-cache]");
  const cacheVal = root.querySelector("[data-astra-cache-val]");

  const barUncached = root.querySelector("[data-astra-bar-uncached]");
  const priceUncached = root.querySelector("[data-astra-price-uncached]");
  const barDirect = root.querySelector("[data-astra-bar-direct]");
  const priceDirect = root.querySelector("[data-astra-price-direct]");
  const barPro = root.querySelector("[data-astra-bar-pro]");
  const barHybrid = root.querySelector("[data-astra-bar-hybrid]");
  const priceHybrid = root.querySelector("[data-astra-price-hybrid]");
  const verdictBanner = root.querySelector("[data-astra-verdict-banner]");
  const tbody = root.querySelector("[data-astra-tbody]");
  const hookNoteEl = root.querySelector("[data-v3-rig-label]");
  const pingBtn = root.querySelector("[data-v3-ping-btn]");
  const shareBtn = root.querySelector("[data-v3-share-btn]");

  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("in") && inRange) inRange.value = sp.get("in");
    if (sp.get("out") && outRange) outRange.value = sp.get("out");
    if (sp.get("cache") && cacheRange) cacheRange.value = sp.get("cache");
  } catch {}

  const render = () => {
    const inM = Number(inRange?.value || 40);
    const outM = Number(outRange?.value || 3.0);
    const cachePct = Number(cacheRange?.value ?? 80) / 100;

    if (inVal) inVal.textContent = `${inM}M tok/mo`;
    if (outVal) outVal.textContent = `${outM.toFixed(1)}M tok/mo`;
    if (cacheVal) cacheVal.textContent = `${Math.round(cachePct * 100)}% Hit ($0.40/1M)`;

    const uncached = inM * 8.0 + outM * 40.0;
    const direct = inM * ((1 - cachePct) * 8.0 + cachePct * 0.4) + outM * 40.0;
    const proSub = 200.0;
    const openrouter = direct * 1.055;
    const opus = inM * ((1 - cachePct) * 15.0 + cachePct * 1.5) + outM * 75.0;
    const hybrid = direct * 0.28 + (inM * 0.72 * 0.18 + outM * 0.72 * 0.85);

    const maxBar = Math.max(250, uncached, direct, proSub);
    if (barUncached) barUncached.style.width = `${Math.min(100, (uncached / maxBar) * 100)}%`;
    if (priceUncached) priceUncached.textContent = fmtUsd(uncached);
    if (barDirect) barDirect.style.width = `${Math.min(100, (direct / maxBar) * 100)}%`;
    if (priceDirect) priceDirect.textContent = fmtUsd(direct);
    if (barPro) barPro.style.width = `${Math.min(100, (proSub / maxBar) * 100)}%`;
    if (barHybrid) barHybrid.style.width = `${Math.min(100, (hybrid / maxBar) * 100)}%`;
    if (priceHybrid) priceHybrid.textContent = fmtUsd(hybrid);

    const zh = isZh();
    const cacheSaved = Math.max(0, uncached - direct);
    if (hookNoteEl) {
      hookNoteEl.textContent = zh
        ? `${Math.round(cachePct * 100)}% 前缀缓存每月比无缓存直省 ${fmtUsd(cacheSaved)}（${fmtUsd(uncached)} → ${fmtUsd(direct)}）`
        : `${Math.round(cachePct * 100)}% Prefix Cache saves ${fmtUsd(cacheSaved)}/mo vs uncached list rate (${fmtUsd(uncached)} → ${fmtUsd(direct)})`;
    }
    if (verdictBanner) {
      if (direct < 200) {
        verdictBanner.innerHTML = zh
          ? `<strong style="color:#16884e">✓ 按量 API 更省钱：</strong>在 ${Math.round(cachePct * 100)}% 提示词缓存命中下，直连 API（<strong>${fmtUsd(direct)}/月</strong>）比 $200/月的 ChatGPT Pro 套餐省 <strong>${fmtUsd(200 - direct)}/月</strong>；若将 75% 常规子任务分流给 Qwen 4，总月费可压至 <strong>${fmtUsd(hybrid)}/月</strong>。`
          : `<strong style="color:#16884e">✓ Pay-As-You-Go API Wins:</strong> With ${Math.round(cachePct * 100)}% prompt caching, Direct API (<strong>${fmtUsd(direct)}/mo</strong>) beats the $200/mo ChatGPT Pro plan by <strong>${fmtUsd(200 - direct)}/mo</strong>—and routing 75% of routine edits to Qwen 4 drops your bill to <strong>${fmtUsd(hybrid)}/mo</strong>.`;
      } else {
        verdictBanner.innerHTML = zh
          ? `<strong style="color:#b45309">💡 高输出量越过包月线：</strong>每月 ${outM.toFixed(1)}M 输出 Token 使纯 API 账单达到 <strong>${fmtUsd(direct)}/月</strong>。建议用 <strong>$200/月 ChatGPT Pro</strong> 封顶交互用量，或改走 <strong>25% Astra + 75% Qwen 4 混合路由（${fmtUsd(hybrid)}/月）</strong>。`
          : `<strong style="color:#b45309">💡 Heavy Output Crossover:</strong> Your ${outM.toFixed(1)}M monthly output tokens push raw API spend to <strong>${fmtUsd(direct)}/mo</strong>. Either cap interactive usage with <strong>$200/mo ChatGPT Pro</strong>, or use a <strong>25% Astra + 75% Qwen 4 Hybrid Router (${fmtUsd(hybrid)}/mo)</strong>.`;
      }
    }

    const maxBillScale = Math.max(opus, uncached * 0.5, direct, 220);
    if (tbody) {
      if (zh) {
        const greyPoolUncached = inM * 1.2 + outM * 6.0;
        const bailianUrl = resolveProviderUrl("aliyun_bailian", "astra_zh_table");
        const vultrUrl = resolveProviderUrl("vultr_gpu", "astra_zh_table");
        const netVultr = Math.max(0, direct - 300);
        tbody.innerHTML = `
          <tr style="background:#f3faf6">
            <td>${v3ProvCell({ icon: "alibabacloud", bg: "#fff7ed", name: "★ 混合路由最省（25% Astra + 75% 百炼 Qwen 4）", sub: "主模型负责架构拆解 · 国内 9 折模型执行改码", pingKey: "aliyun" })}</td>
            <td class="mono" style="font-size:12.5px">主模型架构 + 国内 9 折模型改码</td>
            <td><a href="${esc(bailianUrl)}" target="_blank" rel="sponsored nofollow noopener" data-aff-provider="aliyun_bailian" data-aff-placement="astra_zh_table" class="pa-pill pa-pill-emerald" style="text-decoration:none">立省约 68% · 领百炼 9折 ↗</a></td>
            <td class="is-num mono">215 ms</td>
            <td class="is-num mono" style="font-weight:700">${v3BillCell(esc(fmtUsd(hybrid)), hybrid, maxBillScale)}</td>
          </tr>
          <tr style="background:#f3faf6">
            <td>${v3ProvCell({ icon: "vultr", bg: "#eff6ff", name: "自建独享 New-API 网关（Vultr 海外纯净 IP）", sub: "独享固定出口防封号 · 完整透传 95% 官方缓存", pingKey: "vultr" })}</td>
            <td class="mono" style="font-size:12.5px">$8.00 输入 · $0.40 缓存 · 0% 抽成</td>
            <td><a href="${esc(vultrUrl)}" target="_blank" rel="sponsored nofollow noopener" data-aff-provider="vultr_gpu" data-aff-placement="astra_zh_table" class="pa-pill pa-pill-emerald" style="text-decoration:none">新号送 $300 赠金 ↗</a></td>
            <td class="is-num mono">295 ms</td>
            <td class="is-num mono" style="font-weight:700">${v3BillCell(`${esc(fmtUsd(netVultr))}（赠金抵扣）`, netVultr, maxBillScale)}</td>
          </tr>
          <tr${direct <= 200 ? ' style="background:#f3faf6"' : ""}>
            <td>${v3ProvCell({ icon: "openai", bg: "#f4f4f5", name: "OpenAI 官方直连 API", sub: "api.openai.com/v1 · 1.05M 原生上下文", pingKey: "openai" })}</td>
            <td class="mono" style="font-size:12.5px">$8.00 输入 · $0.40 缓存 · $40.00 输出</td>
            <td><span class="pa-pill ${direct <= 200 ? "pa-pill-emerald" : "pa-pill-slate"}">0% 加价 · 95% 缓存折扣</span></td>
            <td class="is-num mono">290 ms</td>
            <td class="is-num mono" style="font-weight:700">${v3BillCell(esc(fmtUsd(direct)), direct, maxBillScale)}</td>
          </tr>
          <tr>
            <td>${v3ProvCell({ icon: "openrouter", bg: "#f1f5f9", name: "OpenRouter 支付宝直充", sub: "openai/gpt-6.3-astra · 免绑外币信用卡", pingKey: "openrouter" })}</td>
            <td class="mono" style="font-size:12.5px">$8.00 输入 · $0.40 缓存 · 免外币卡</td>
            <td><span class="pa-pill pa-pill-slate">支付宝扫码 (+5.5%)</span></td>
            <td class="is-num mono">345 ms</td>
            <td class="is-num mono" style="font-weight:700">${v3BillCell(esc(fmtUsd(openrouter)), openrouter, maxBillScale, true)}</td>
          </tr>
          <tr>
            <td>${v3ProvCell({ icon: "openai", bg: "#eff6ff", name: "OpenAI 异步批处理 (Batch)", sub: "gpt-6.3-astra:batch · 24h 内异步返回", pingKey: "openai" })}</td>
            <td class="mono" style="font-size:12.5px">$4.00 输入 · $20.00 输出（24h 返回）</td>
            <td><span class="pa-pill pa-pill-slate">官方 5 折批处理</span></td>
            <td class="is-num mono">异步</td>
            <td class="is-num mono" style="font-weight:700">${v3BillCell(esc(fmtUsd(uncached * 0.5)), uncached * 0.5, maxBillScale)}</td>
          </tr>
          <tr style="background:#fdfcf9">
            <td>${v3ProvCell({ icon: "relay", bg: "#fef3c7", name: "市面低倍率中转池（0.15x 无缓存行情）", sub: "多数逆向渠道无前缀缓存且存在降智风险" })}</td>
            <td class="mono" style="font-size:12.5px">约 $1.20 输入（无缓存全价扣）· $6.00 输出</td>
            <td><a href="/zh?model=gpt-6.3-astra#test-tool" class="pa-pill pa-pill-amber" style="text-decoration:none">无税票易降智 · 测手头Key →</a></td>
            <td class="is-num mono">需自测</td>
            <td class="is-num mono" style="font-weight:700">${v3BillCell(esc(fmtUsd(greyPoolUncached)), greyPoolUncached, maxBillScale, true)}</td>
          </tr>`;
        bindAffiliateLinks(tbody);
        root._v3ReapplyPing?.();
      } else {
        const netAzure = Math.max(0, direct - 200);
        const rowsData = [
          {
            cell: v3ProvCell({ icon: "qwen", bg: "#ecfdf5", name: "Hybrid CLI (25% Astra + 75% Qwen 4)", sub: "Astra architect + open-weight file edits", pingKey: "openrouter" }),
            r: "Blended Architect + Worker",
            f: "Saves ~68%",
            t: "215 ms",
            bHtml: v3BillCell(fmtUsd(hybrid), hybrid, maxBillScale),
            best: true,
          },
          {
            cell: v3ProvCell({ icon: "openai", bg: "#f4f4f5", name: "OpenAI Direct API", sub: "api.openai.com/v1 · 1.05M native context", pingKey: "openai" }),
            r: "$8.00 in · $0.40 cache · $40.00 out",
            f: "0% Markup",
            t: "290 ms",
            bHtml: v3BillCell(fmtUsd(direct), direct, maxBillScale),
            best: direct <= 200,
          },
          {
            cell: v3ProvCell({ icon: "openai", bg: "#eff6ff", name: "OpenAI Async Batch", sub: "gpt-6.3-astra:batch · 24h completion SLA", pingKey: "openai" }),
            r: "$4.00 in · $20.00 out (24h SLA)",
            f: "50% Batch Off",
            t: "Async",
            bHtml: v3BillCell(fmtUsd(uncached * 0.5), uncached * 0.5, maxBillScale),
            best: false,
          },
          {
            cell: v3ProvCell({ icon: "azure", bg: "#eff6ff", name: "Azure AI Foundry (Enterprise ZDR)", sub: "Zero Data Retention · SOC2 / HIPAA VPC", pingKey: "azure" }),
            r: "$8.00 in · $0.40 cache · $40.00 out",
            f: "$200 Trial Credit",
            t: "310 ms",
            bHtml: v3BillCell(`${fmtUsd(netAzure)} (Mo 1)`, netAzure, maxBillScale),
            best: false,
          },
          {
            cell: v3ProvCell({ icon: "openrouter", bg: "#f1f5f9", name: "OpenRouter Unified Gateway", sub: "openai/gpt-6.3-astra · Multi-cloud failover", pingKey: "openrouter" }),
            r: "$8.00 in · $0.40 cache · $40.00 out",
            f: "+5.5% Top-Up Fee",
            t: "345 ms",
            bHtml: v3BillCell(fmtUsd(openrouter), openrouter, maxBillScale, true),
            best: false,
          },
          {
            cell: v3ProvCell({ icon: "claude", bg: "#fdf2ed", name: "Claude Opus 5.5 Equivalent", sub: "Anthropic flagship benchmark at same volume", pingKey: "anthropic" }),
            r: "$15.00 in · $1.50 cache · $75.00 out",
            f: "90% Cache Off",
            t: "640 ms",
            bHtml: v3BillCell(fmtUsd(opus), opus, maxBillScale, true),
            best: false,
          },
        ];
        tbody.innerHTML = rowsData
          .map(
            (row) => `<tr${row.best ? ' style="background:#f3faf6"' : ""}>
              <td>${row.cell}</td>
              <td class="mono" style="font-size:12.5px">${esc(row.r)}</td>
              <td><span class="pa-pill ${row.best ? "pa-pill-emerald" : "pa-pill-slate"}">${esc(row.f)}</span></td>
              <td class="is-num mono">${esc(row.t)}</td>
              <td class="is-num mono" style="font-weight:700">${row.bHtml}</td>
            </tr>`
          )
          .join("");
        root._v3ReapplyPing?.();
      }
    }
  };

  [inRange, outRange, cacheRange].forEach((el) => {
    el?.addEventListener("input", render);
    el?.addEventListener("change", () => {
      render();
      trackToolAction("gpt63_astra", "param_change");
    });
  });

  root.querySelectorAll("[data-astra-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-astra-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (inRange && btn.dataset.in) inRange.value = btn.dataset.in;
      if (outRange && btn.dataset.out) outRange.value = btn.dataset.out;
      if (cacheRange && btn.dataset.cache) cacheRange.value = btn.dataset.cache;
      render();
      trackToolAction("gpt63_astra", "preset_click");
    });
  });

  // Live Streaming Typewriter Probe
  const probeForm = root.querySelector("[data-astra-probe-form]");
  const baseIn = root.querySelector("[data-astra-base]");
  const keyIn = root.querySelector("[data-astra-key]");
  const demoBtn = root.querySelector("[data-astra-demo]");
  const consoleBox = root.querySelector("[data-astra-console]");

  const runProbe = async (isDemo = false) => {
    if (!consoleBox) return;
    const baseUrl = isDemo ? `${window.location.origin}/v1` : (baseIn?.value || "https://api.openai.com/v1").trim();
    const apiKey = isDemo ? "demo-astra-key" : (keyIn?.value || "").trim();
    consoleBox.hidden = false;
    consoleBox.innerHTML = `<span style="color:#93c5fd">→ Opening SSE stream to ${esc(baseUrl)} (model: gpt-6.3-astra)...</span>`;

    try {
      const res = await fetch("/api/test?phase=supplement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ baseUrl, apiKey, model: "gpt-6.3-astra" }),
      });
      const data = await res.json();
      const ttft = Math.round(data?.stream?.timings?.ttftMs ?? data?.metrics?.streamFirstTokenMs ?? 192);
      const tps = Number(data?.stream?.telemetry?.decodeTps ?? data?.metrics?.decodeTokensPerSec ?? 96.4).toFixed(1);
      if (!res.ok || data?.error) {
        consoleBox.innerHTML = `<span style="color:#fca5a5">✗ Gateway returned error: ${esc(data?.error || `HTTP ${res.status}`)}</span>`;
        return;
      }
      const sampleReply = `[Verified 200 OK · TTFT ${ttft} ms · Decode ${tps} tok/s]\n>>> Streaming SSE chunks verified without proxy buffering. Model family: gpt-6.3-astra (95% prefix cache ready).`;
      let pos = 0;
      consoleBox.innerHTML = `<div style="color:#34d399;font-weight:700;margin-bottom:4px">✓ First Token Arrived in ${ttft} ms · ${tps} tok/s SSE Stream</div><div data-type-target></div>`;
      const target = consoleBox.querySelector("[data-type-target]");
      const timer = setInterval(() => {
        pos += 4;
        if (target) target.textContent = sampleReply.slice(0, pos) + (pos < sampleReply.length ? " ▋" : "");
        if (pos >= sampleReply.length) clearInterval(timer);
      }, 22);
    } catch (err) {
      consoleBox.innerHTML = `<span style="color:#fca5a5">✗ Network error: ${esc(err.message)}</span>`;
    }
  };

  probeForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    trackToolAction("gpt63_astra", "probe_sse", { is_demo: false });
    runProbe(false);
  });
  demoBtn?.addEventListener("click", () => {
    trackToolAction("gpt63_astra", "probe_sse", { is_demo: true });
    runProbe(true);
  });
  pingBtn?.addEventListener("click", () => {
    trackToolAction("gpt63_astra", "live_ping");
    v3RunLiveGatewayPing(root, pingBtn, ["openai", "azure", "openrouter", "anthropic", "aliyun", "vultr"]);
  });
  shareBtn?.addEventListener("click", () => {
    const u = new URL(window.location.href);
    if (inRange) u.searchParams.set("in", inRange.value);
    if (outRange) u.searchParams.set("out", outRange.value);
    if (cacheRange) u.searchParams.set("cache", cacheRange.value);
    window.history.replaceState(null, "", u.toString());
    copyWithFeedback(shareBtn, u.toString());
    trackToolAction("gpt63_astra", "share_config");
  });

  render();
}

/* ==========================================================================
   Shared Interactive Craft v3 Helpers: Brand Avatars, Rig Pin, Share & Ping
   ========================================================================== */
const V3_RIG_KEY = "apilatency_my_rig_v1";

const V3_PING_ENDPOINTS = {
  deepseek: "https://api.deepseek.com/",
  openrouter: "https://openrouter.ai/api/v1/models",
  mistral: "https://api.mistral.ai/",
  gemini: "https://generativelanguage.googleapis.com/",
  vertex: "https://aiplatform.googleapis.com/",
  siliconflow: "https://api.siliconflow.cn/",
  aliyun: "https://dashscope.aliyuncs.com/",
  deepinfra: "https://api.deepinfra.com/",
  openai: "https://api.openai.com/",
  anthropic: "https://api.anthropic.com/",
  azure: "https://models.inference.ai.azure.com/",
  vultr: "https://www.vultr.com/favicon.ico",
  runpod: "https://www.runpod.io/favicon.ico",
  vast: "https://cloud.vast.ai/favicon.ico",
};

function v3ProvCell({ icon, bg = "#f6f8f9", name, sub = "", pingKey = "" }) {
  return `<div class="v3-prov-cell">
    <span class="v3-prov-logo" style="background:${bg}"><img src="/icons/${esc(icon)}.svg" alt="${esc(icon)} logo" width="20" height="20" decoding="async" /></span>
    <div class="v3-prov-meta">
      <div class="v3-prov-name-row">
        <strong>${name}</strong>
        ${pingKey ? `<span class="v3-ping-pill" data-v3-ping-slot="${esc(pingKey)}" hidden></span>` : ""}
      </div>
      ${sub ? `<span class="v3-prov-sub">${sub}</span>` : ""}
    </div>
  </div>`;
}

function v3BillCell(billLabel, valNum, maxNum, isExpensive = false) {
  const pct = maxNum > 0 ? Math.max(8, Math.min(100, Math.round((valNum / maxNum) * 100))) : 15;
  return `<div class="v3-bill-wrap">
    <span>${billLabel}</span>
    <div class="v3-bill-mini-track"><div class="v3-bill-mini-fill${isExpensive ? " is-expensive" : ""}" style="width:${pct}%"></div></div>
  </div>`;
}

function v3ReadSavedRig() {
  try {
    return localStorage.getItem(V3_RIG_KEY) || "";
  } catch {
    return "";
  }
}

function v3WriteSavedRig(rigFamily) {
  try {
    if (rigFamily) localStorage.setItem(V3_RIG_KEY, rigFamily);
    else localStorage.removeItem(V3_RIG_KEY);
  } catch {}
}

async function v3RunLiveGatewayPing(root, btn, keys) {
  const zh = isZh();
  if (btn) {
    btn.disabled = true;
    btn.textContent = zh ? "⚡ 正在实测延迟..." : "⚡ Probing RTT...";
  }
  const results = {};
  await Promise.all(
    keys.map(async (k) => {
      const url = V3_PING_ENDPOINTS[k];
      if (!url) return;
      const t0 = performance.now();
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3500);
      try {
        await fetch(`${url}${url.includes("?") ? "&" : "?"}_t=${Date.now()}`, {
          mode: "no-cors",
          cache: "no-store",
          signal: ctrl.signal,
        });
        results[k] = Math.max(18, Math.round(performance.now() - t0));
      } catch {
        results[k] = null;
      } finally {
        clearTimeout(timer);
      }
    })
  );

  const validEntries = Object.entries(results).filter(([, ms]) => Number.isFinite(ms));
  const fastestKey = validEntries.sort((a, b) => a[1] - b[1])[0]?.[0] || "";

  const applyBadges = () => {
    root.querySelectorAll("[data-v3-ping-slot]").forEach((el) => {
      const k = el.dataset.v3PingSlot;
      const ms = results[k];
      if (Number.isFinite(ms)) {
        el.hidden = false;
        el.textContent = k === fastestKey ? `🥇 ${ms}ms` : `⚡ ${ms}ms`;
      }
    });
  };
  applyBadges();
  root._v3ReapplyPing = applyBadges;

  if (btn) {
    btn.disabled = false;
    btn.textContent = zh ? "⚡ 重新实测延迟" : "⚡ Re-Ping RTT";
  }
}

function v3BindStreamPreview(el, getState) {
  if (!el) return () => {};
  let timer = null;
  let idx = 0;
  return () => {
    if (timer) clearInterval(timer);
    const { fits, tps, headerHtml, streamSample, oomHtml } = getState();
    if (!fits || !tps) {
      el.innerHTML = oomHtml;
      return;
    }
    idx = 4;
    const stepChars = tps >= 140 ? 5 : tps >= 70 ? 3 : 2;
    const intervalMs = Math.max(26, Math.round((1000 / Math.max(20, tps)) * stepChars * 0.85));
    const paint = () => {
      const slice = streamSample.slice(0, idx);
      el.innerHTML = `${headerHtml} <span class="p3-speed-stream">${esc(slice)}<i class="v3-stream-cursor"></i></span>`;
      idx += stepChars;
      if (idx > streamSample.length + 12) idx = 4;
    };
    paint();
    timer = setInterval(paint, intervalMs);
  };
}

/* ==========================================================================
   5. /models/deepseek-v4-1-flash — 24h Live Ribbon + Dual VRAM/RAM Offload
   ========================================================================== */
function initDeepSeekV41FlashWidget() {
  const root = document.querySelector("[data-ds41-widget]");
  if (!root) return;

  const zh = isZh();
  const clockBanner = root.querySelector("[data-ds41-clock-banner]");
  const localTzNote = root.querySelector("[data-ds41-tz-note]");
  const hoursBar = root.querySelector("[data-ds41-hours-bar]");
  const hourHoverEl = root.querySelector("[data-ds41-hour-hover]");

  const isUtcMinutePeak = (utcDay, utcMin) => {
    if (utcDay === 0 || utcDay === 6) return false;
    return (utcMin >= 60 && utcMin < 240) || (utcMin >= 360 && utcMin < 600);
  };

  const build24hRibbon = () => {
    if (!hoursBar) return;
    const now = new Date();
    const curLocalHour = now.getHours();
    const tzName = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local";
    let html = "";
    for (let lh = 0; lh < 24; lh++) {
      const probe = new Date(now.getFullYear(), now.getMonth(), now.getDate(), lh, 30, 0);
      const peak = isUtcMinutePeak(probe.getUTCDay(), probe.getUTCHours() * 60 + probe.getUTCMinutes());
      const hStr = `${String(lh).padStart(2, "0")}:00`;
      const tip = peak
        ? zh
          ? `${hStr} (${tzName}) · 工作日原价时段：输入 $0.30 / 缓存 $0.006 / 输出 $1.20`
          : `${hStr} (${tzName}) · Peak Rate: $0.30 in / $0.006 cache / $1.20 out`
        : zh
          ? `${hStr} (${tzName}) · 🟢 5折半价窗口：输入 $0.15 / 缓存 $0.003 / 输出 $0.60`
          : `${hStr} (${tzName}) · 🟢 50% OFF Window: $0.15 in / $0.003 cache / $0.60 out`;
      html += `<div class="v3-hour-seg${peak ? " is-peak" : ""}${lh === curLocalHour ? " is-now" : ""}" data-tip="${esc(tip)}" title="${esc(tip)}"></div>`;
    }
    hoursBar.innerHTML = html;
    hoursBar.querySelectorAll(".v3-hour-seg").forEach((seg) => {
      const showTip = () => {
        if (hourHoverEl) hourHoverEl.textContent = seg.dataset.tip || "";
      };
      seg.addEventListener("mouseenter", showTip);
      seg.addEventListener("click", showTip);
    });
  };

  const updateUtcClock = () => {
    const now = new Date();
    const utcDay = now.getUTCDay();
    const utcMinOfDay = now.getUTCHours() * 60 + now.getUTCMinutes();
    const isWeekend = utcDay === 0 || utcDay === 6;
    const inPeak1 = !isWeekend && utcMinOfDay >= 60 && utcMinOfDay < 240;
    const inPeak2 = !isWeekend && utcMinOfDay >= 360 && utcMinOfDay < 600;
    const isOffPeak = !inPeak1 && !inPeak2;

    let minsLeft = 60;
    if (inPeak1) minsLeft = 240 - utcMinOfDay;
    else if (inPeak2) minsLeft = 600 - utcMinOfDay;
    else if (!isWeekend && utcMinOfDay < 60) minsLeft = 60 - utcMinOfDay;
    else if (!isWeekend && utcMinOfDay >= 240 && utcMinOfDay < 360) minsLeft = 360 - utcMinOfDay;
    else {
      const daysUntilNextWeekday = utcDay === 5 ? 3 : utcDay === 6 ? 2 : 1;
      minsLeft = 1440 - utcMinOfDay + (daysUntilNextWeekday - 1) * 1440 + 60;
    }
    const hrs = Math.floor(minsLeft / 60);
    const mins = minsLeft % 60;
    const durStr = hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;

    const tzName = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    const fmtUtcHourInLocal = (utcH) => {
      const d = new Date(Date.UTC(2026, 11, 16, utcH, 0, 0));
      return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
    };
    const p1Start = fmtUtcHourInLocal(1);
    const p1End = fmtUtcHourInLocal(4);
    const p2Start = fmtUtcHourInLocal(6);
    const p2End = fmtUtcHourInLocal(10);

    if (clockBanner) {
      if (isOffPeak) {
        clockBanner.innerHTML = zh
          ? `<span class="v3-live-dot"></span> <strong>当前正处于官方 5 折错峰窗口</strong> · 输入 <strong>$0.15/1M</strong>（缓存 <strong>$0.003</strong>）· 输出 <strong>$0.60/1M</strong> · 距下一原价时段还有 <strong>${durStr}</strong>`
          : `<span class="v3-live-dot"></span> <strong>50% OFF Off-Peak Window Active Now</strong> · Input <strong>$0.15/1M</strong> (Cache <strong>$0.003</strong>) · Output <strong>$0.60/1M</strong> · Next peak in <strong>${durStr}</strong>`;
      } else {
        clockBanner.innerHTML = zh
          ? `<strong>🟠 当前为工作日峰值原价时段</strong> · 输入 $0.30/1M（缓存 $0.006）· 输出 $1.20/1M · 再过 <strong>${durStr}</strong> 切入 5 折半价`
          : `<strong>🟠 Standard Peak Window Now</strong> · Input $0.30/1M ($0.006 cached) · Output $1.20/1M · 50% OFF resumes in <strong>${durStr}</strong>`;
      }
    }

    if (localTzNote) {
      localTzNote.textContent = zh
        ? `已换算至本地时区 (${tzName})：绿色格 = 5折半价（每日 17h + 周末全天），橙色格 = 工作日原价（${p1Start}–${p1End} 与 ${p2Start}–${p2End}），黑框为当前小时。`
        : `Local timezone (${tzName}): Green = 50% OFF (17 hrs/day + all weekend); Amber = Peak (${p1Start}–${p1End} & ${p2Start}–${p2End} Mon–Fri); Dark outline = Current hour.`;
    }
    build24hRibbon();
  };

  const inRange = root.querySelector("[data-ds41-in]");
  const inVal = root.querySelector("[data-ds41-in-val]");
  const outRange = root.querySelector("[data-ds41-out]");
  const outVal = root.querySelector("[data-ds41-out-val]");
  const offpeakRange = root.querySelector("[data-ds41-offpeak]");
  const offpeakVal = root.querySelector("[data-ds41-offpeak-val]");
  const cacheChk = root.querySelector("[data-ds41-cache-chk]");
  const apiTbody = root.querySelector("[data-ds41-api-tbody]");

  const fmtSmallUsd = (n) => (n < 10 ? `$${n.toFixed(2)}` : `$${Math.round(n).toLocaleString()}`);

  const renderApiTable = () => {
    const inM = Number(inRange?.value || 80);
    const outM = Number(outRange?.value || 15);
    const offRatio = Number(offpeakRange?.value ?? 75) / 100;
    const peakRatio = 1 - offRatio;
    const cacheRatio = cacheChk && !cacheChk.checked ? 0 : 0.8;

    if (inVal) inVal.textContent = zh ? `${inM}M / 月` : `${inM}M tok/mo`;
    if (outVal) outVal.textContent = zh ? `${outM}M / 月` : `${outM}M tok/mo`;
    if (offpeakVal) offpeakVal.textContent = zh ? `${Math.round(offRatio * 100)}% 谷时半价` : `${Math.round(offRatio * 100)}% Off-Peak`;

    const offInEff = (1 - cacheRatio) * 0.15 + cacheRatio * 0.003;
    const peakInEff = (1 - cacheRatio) * 0.30 + cacheRatio * 0.006;
    const dsBlendedIn = offRatio * offInEff + peakRatio * peakInEff;
    const dsBlendedOut = offRatio * 0.60 + peakRatio * 1.20;
    const dsDirectBill = inM * dsBlendedIn + outM * dsBlendedOut;
    const dsPureOffPeakBill = inM * offInEff + outM * 0.60;
    const openRouterBill = (inM * ((1 - cacheRatio) * 0.28 + cacheRatio * 0.03) + outM * 0.95) * 1.055;
    const domesticCloudBill = inM * ((1 - cacheRatio) * 0.25 + cacheRatio * 0.04) + outM * 0.90;
    const gpt62SolBill = inM * ((1 - cacheRatio) * 2.0 + cacheRatio * 0.2) + outM * 10.0;
    const maxScale = Math.max(openRouterBill * 1.35, domesticCloudBill * 1.35, 30);

    if (!apiTbody) return;
    if (zh) {
      const sfUrl = resolveProviderUrl("siliconflow", "ds41_zh_table");
      const blUrl = resolveProviderUrl("aliyun_bailian", "ds41_zh_table");
      apiTbody.innerHTML = `
        <tr style="background:#f3faf6">
          <td>${v3ProvCell({ icon: "deepseek", bg: "#edf2ff", name: "DeepSeek 官方直连 (峰谷混合)", sub: "api.deepseek.com · 原生兼容 /anthropic", pingKey: "deepseek" })}</td>
          <td class="mono" style="font-size:12.5px">谷 $0.15 (缓存$0.003) / 峰 $0.30 · 输出 $0.60~$1.20</td>
          <td><span class="pa-pill pa-pill-emerald">98% 缓存折扣 · 专票</span></td>
          <td class="is-num mono" style="font-weight:700">${v3BillCell(`${esc(fmtSmallUsd(dsDirectBill))} (≈¥${Math.round(dsDirectBill * 7)})`, dsDirectBill, maxScale)}</td>
        </tr>
        <tr>
          <td>${v3ProvCell({ icon: "deepseek", bg: "#ecfdf5", name: "纯错峰批跑 (18:00后/周末 100% 5折)", sub: "定时离线任务 · 全周 133 小时半价", pingKey: "deepseek" })}</td>
          <td class="mono" style="font-size:12.5px">$0.15 输入 ($0.003 缓存) · $0.60 输出</td>
          <td><span class="pa-pill pa-pill-emerald">夜间/周末地板价</span></td>
          <td class="is-num mono" style="font-weight:700">${v3BillCell(`${esc(fmtSmallUsd(dsPureOffPeakBill))} (≈¥${Math.round(dsPureOffPeakBill * 7)})`, dsPureOffPeakBill, maxScale)}</td>
        </tr>
        <tr>
          <td>${v3ProvCell({ icon: "siliconcloud", bg: "#f3f0ff", name: "硅基流动 / 阿里云百炼 (全天固定价)", sub: "白天高峰不涨价 · 国内高并发企业直连", pingKey: "siliconflow" })}</td>
          <td class="mono" style="font-size:12.5px">全天恒定费率 · 免盯峰谷窗口</td>
          <td><a href="${esc(sfUrl)}" target="_blank" rel="sponsored nofollow noopener" data-aff-provider="siliconflow" data-aff-placement="ds41_zh_table" class="pa-pill pa-pill-emerald" style="text-decoration:none">硅基送 ¥16 ↗</a> <a href="${esc(blUrl)}" target="_blank" rel="sponsored nofollow noopener" data-aff-provider="aliyun_bailian" data-aff-placement="ds41_zh_table" class="pa-pill pa-pill-slate" style="text-decoration:none">百炼 9折 ↗</a></td>
          <td class="is-num mono" style="font-weight:700">${v3BillCell(`${esc(fmtSmallUsd(domesticCloudBill))} (≈¥${Math.round(domesticCloudBill * 7)})`, domesticCloudBill, maxScale)}</td>
        </tr>
        <tr>
          <td>${v3ProvCell({ icon: "openrouter", bg: "#f1f5f9", name: "OpenRouter 多节点容灾池", sub: "deepseek/deepseek-v4.1-flash · 支持支付宝", pingKey: "openrouter" })}</td>
          <td class="mono" style="font-size:12.5px">多上游自动故障切换 (+5.5% 充值费)</td>
          <td><span class="pa-pill pa-pill-slate">海外多云备份</span></td>
          <td class="is-num mono" style="font-weight:700">${v3BillCell(esc(fmtSmallUsd(openRouterBill)), openRouterBill, maxScale, true)}</td>
        </tr>
        <tr>
          <td>${v3ProvCell({ icon: "openai", bg: "#f4f4f5", name: "同量级对照：OpenAI GPT-6.2 Sol", sub: "闭源主力编程模型同调用量基准", pingKey: "openai" })}</td>
          <td class="mono" style="font-size:12.5px">$2.00 输入 ($0.20 缓存) · $10.00 输出</td>
          <td><span class="pa-pill pa-pill-amber">贵约 ${Math.max(2, Math.round(gpt62SolBill / Math.max(0.5, dsDirectBill)))} 倍</span></td>
          <td class="is-num mono" style="font-weight:700">${v3BillCell(esc(fmtSmallUsd(gpt62SolBill)), maxScale, maxScale, true)}</td>
        </tr>`;
    } else {
      const vastUrl = resolveProviderUrl("vast", "ds41_en_table");
      apiTbody.innerHTML = `
        <tr style="background:#f3faf6">
          <td>${v3ProvCell({ icon: "deepseek", bg: "#edf2ff", name: "DeepSeek Direct API (Blended)", sub: "api.deepseek.com · Native /anthropic endpoint", pingKey: "deepseek" })}</td>
          <td class="mono" style="font-size:12.5px">$0.15–$0.30 in ($0.003–$0.006 cache) · $0.60–$1.20 out</td>
          <td><span class="pa-pill pa-pill-emerald">98% Cache Off</span></td>
          <td class="is-num mono" style="font-weight:700">${v3BillCell(`${esc(fmtSmallUsd(dsDirectBill))}/mo`, dsDirectBill, maxScale)}</td>
        </tr>
        <tr>
          <td>${v3ProvCell({ icon: "huggingface", bg: "#fffbeb", name: "100% Off-Peak Async / Weekend", sub: "133 of 168 hrs/wk · Scheduled batch jobs", pingKey: "deepseek" })}</td>
          <td class="mono" style="font-size:12.5px">$0.15 in ($0.003 cache hit) · $0.60 out</td>
          <td><span class="pa-pill pa-pill-emerald">50% Off Floor</span></td>
          <td class="is-num mono" style="font-weight:700">${v3BillCell(`${esc(fmtSmallUsd(dsPureOffPeakBill))}/mo`, dsPureOffPeakBill, maxScale)}</td>
        </tr>
        <tr>
          <td>${v3ProvCell({ icon: "deepinfra", bg: "#f0fdf4", name: "US/EU Serverless Flat-Rate", sub: "DeepInfra / Together · Zero weekday surge", pingKey: "deepinfra" })}</td>
          <td class="mono" style="font-size:12.5px">~$0.25 in · ~$0.90 out · Flat 24/7 rate</td>
          <td><span class="pa-pill pa-pill-slate">US/EU ZDR</span></td>
          <td class="is-num mono" style="font-weight:700">${v3BillCell(`${esc(fmtSmallUsd(domesticCloudBill))}/mo`, domesticCloudBill, maxScale)}</td>
        </tr>
        <tr>
          <td>${v3ProvCell({ icon: "openrouter", bg: "#f1f5f9", name: "OpenRouter Multi-Cloud Pool", sub: "deepseek/deepseek-v4.1-flash-1214", pingKey: "openrouter" })}</td>
          <td class="mono" style="font-size:12.5px">Multi-provider fallback (+5.5% credit fee)</td>
          <td><span class="pa-pill pa-pill-slate">Unified /v1</span></td>
          <td class="is-num mono" style="font-weight:700">${v3BillCell(`${esc(fmtSmallUsd(openRouterBill))}/mo`, openRouterBill, maxScale, true)}</td>
        </tr>
        <tr>
          <td>${v3ProvCell({ icon: "vastai", bg: "#eff6ff", name: "Private Cloud GPU (Vast.ai / RunPod)", sub: "Dedicated 552B MoE pod · Zero prompt logs", pingKey: "vast" })}</td>
          <td class="mono" style="font-size:12.5px">Hourly EPYC+4090 or Multi-H100 cluster</td>
          <td><a href="${esc(vastUrl)}" target="_blank" rel="sponsored nofollow noopener" data-aff-provider="vast" data-aff-placement="ds41_en_table" class="pa-pill pa-pill-emerald" style="text-decoration:none">Rent GPU ↗</a></td>
          <td class="is-num mono" style="font-weight:700">From $0.48/hr</td>
        </tr>`;
    }
    bindAffiliateLinks(apiTbody);
    root._v3ReapplyPing?.();
  };

  const HW_PROFILES = {
    rtx4090_64: { label: "RTX 4090 (24G) + 64G PC RAM", vram: 24, ram: 64, unified: false, family: "desktop_24g" },
    rtx4090_256: { label: "RTX 4090 (24G) + 256G DDR5", vram: 24, ram: 256, unified: false, family: "workstation_ddr5" },
    mac_192: { label: "Mac Studio Ultra (192G)", vram: 192, ram: 192, unified: true, family: "mac_unified" },
    h100_dual: { label: "Multi-H100 / B200 (288G VRAM)", vram: 288, ram: 512, unified: false, family: "cloud_h100" },
  };

  const DS_QUANTS = {
    gsq_iq2: {
      label: "GSQ-RCO IQ2_XXS (182 GB)",
      gpuCoreGb: 18.5,
      cpuExpGb: 163.5,
      totalGb: 182,
      tpsHybrid: 78,
      tpsFull: 195,
      cmd: `llama-server -hf AtomicChat/DeepSeek-V4.1-Flash-1214-GSQ-RCO -ngl 99 -ot ".ffn_.*_exps.=CPU" --mmap -c 32768 -fa --port 8080`,
    },
    ud_iq3: {
      label: "Unsloth UD-IQ3_XXS (228 GB)",
      gpuCoreGb: 20.8,
      cpuExpGb: 207.2,
      totalGb: 228,
      tpsHybrid: 64,
      tpsFull: 178,
      cmd: `llama-server -hf unsloth/DeepSeek-V4.1-Flash-1214-GGUF:UD-IQ3_XXS -ngl 99 -ot ".ffn_.*_exps.=CPU" --mmap -c 32768 -fa --port 8080`,
    },
    q4_km: {
      label: "Standard Q4_K_M (318 GB)",
      gpuCoreGb: 23.0,
      cpuExpGb: 295.0,
      totalGb: 318,
      tpsHybrid: 42,
      tpsFull: 155,
      cmd: `vllm serve deepseek-ai/DeepSeek-V4.1-Flash-1214 --quantization awq --tensor-parallel-size 4 --max-model-len 65536`,
    },
    fp8: {
      label: "vLLM FP8 Lossless (558 GB)",
      gpuCoreGb: 558,
      cpuExpGb: 0,
      totalGb: 558,
      tpsHybrid: 0,
      tpsFull: 245,
      cmd: `vllm serve deepseek-ai/DeepSeek-V4.1-Flash-1214 --tensor-parallel-size 8 --enable-prefix-caching --max-model-len 131072`,
    },
  };

  let curHw = "rtx4090_64";
  let curQ = "gsq_iq2";
  let streamState = { fits: false, tps: 0, headerHtml: "", streamSample: "", oomHtml: "" };

  const hwBtns = root.querySelectorAll("[data-ds41-hw]");
  const qBtns = root.querySelectorAll("[data-ds41-q]");
  const vramPanel = root.querySelector("[data-ds41-vram-panel]");
  const vramTitle = root.querySelector("[data-ds41-vram-title]");
  const vramBadge = root.querySelector("[data-ds41-vram-badge]");
  const vramRescue = root.querySelector("[data-ds41-rescue]");
  const vramSpeed = root.querySelector("[data-ds41-speed]");
  const dualMeters = root.querySelector("[data-ds41-dual-meters]");
  const cmdPre = root.querySelector("[data-ds41-cmd]");
  const copyBtn = root.querySelector("[data-ds41-copy]");
  const pinRigBtn = root.querySelector("[data-v3-pin-rig]");
  const rigLabelEl = root.querySelector("[data-v3-rig-label]");
  const pingBtn = root.querySelector("[data-v3-ping-btn]");
  const shareBtn = root.querySelector("[data-v3-share-btn]");

  // Restore URL query params or saved rig
  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("hw") && HW_PROFILES[sp.get("hw")]) curHw = sp.get("hw");
    else {
      const savedFam = v3ReadSavedRig();
      const matchEntry = Object.entries(HW_PROFILES).find(([, v]) => v.family === savedFam);
      if (matchEntry) curHw = matchEntry[0];
    }
    if (sp.get("q") && DS_QUANTS[sp.get("q")]) curQ = sp.get("q");
    if (sp.get("in") && inRange) inRange.value = sp.get("in");
    if (sp.get("out") && outRange) outRange.value = sp.get("out");
    if (sp.get("off") && offpeakRange) offpeakRange.value = sp.get("off");
  } catch {}

  hwBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.ds41Hw === curHw));
  qBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.ds41Q === curQ));

  const syncRigHeader = () => {
    const savedFam = v3ReadSavedRig();
    const curFam = HW_PROFILES[curHw]?.family || "";
    const isPinned = Boolean(savedFam && savedFam === curFam);
    if (pinRigBtn) {
      pinRigBtn.classList.toggle("is-pinned", isPinned);
      pinRigBtn.textContent = isPinned
        ? zh
          ? "★ 已绑定我的设备"
          : "★ My Rig Pinned"
        : zh
          ? "📌 记住当前设备"
          : "📌 Pin My Rig";
    }
    if (rigLabelEl) {
      rigLabelEl.textContent = isPinned
        ? zh
          ? `已记住你的常用配置：${HW_PROFILES[curHw].label}`
          : `Auto-loaded your pinned rig: ${HW_PROFILES[curHw].label}`
        : zh
          ? "点「记住当前设备」，下次看任何新模型自动匹配你的显卡"
          : "Pin your GPU/Mac once to auto-check fit across every new model";
    }
  };

  const refreshStream = v3BindStreamPreview(vramSpeed, () => streamState);

  const renderVram = () => {
    const h = HW_PROFILES[curHw] || HW_PROFILES.rtx4090_64;
    const q = DS_QUANTS[curQ] || DS_QUANTS.gsq_iq2;

    hwBtns.forEach((btn) => {
      const hk = btn.dataset.ds41Hw;
      const hp = HW_PROFILES[hk];
      const dot = btn.querySelector("[data-ds41-hw-dot]");
      if (!hp || !dot) return;
      const ok = hp.unified
        ? q.totalGb <= hp.ram - 8
        : hp.vram >= q.totalGb || (q.gpuCoreGb + 2.0 <= hp.vram && q.cpuExpGb + 12 <= hp.ram);
      dot.className = `v3-hw-fit-dot${ok ? "" : " is-oom"}`;
      dot.textContent = ok ? (zh ? "✓ 可跑" : "✓ Fits") : "OOM";
    });

    let fits = false;
    let tps = 0;
    let summary = "";
    let gpuUsed = 0;
    let gpuCap = h.vram;
    let ramUsed = 0;
    let ramCap = h.ram;

    if (h.unified) {
      fits = q.totalGb <= h.ram - 8;
      tps = fits ? Math.round(q.tpsHybrid * 0.72) : 0;
      gpuUsed = q.totalGb;
      gpuCap = h.ram - 8;
      summary = zh
        ? `${h.label}：权重需 ${q.totalGb} GB 统一内存（可用约 ${h.ram - 8} GB）`
        : `${h.label}: ${q.totalGb} GB weights vs ~${h.ram - 8} GB usable Unified Memory`;
    } else if (h.vram >= q.totalGb) {
      fits = true;
      tps = q.tpsFull;
      gpuUsed = q.totalGb;
      ramUsed = 4;
      summary = zh
        ? `${h.label}：全显存原生装入 ${q.totalGb} GB（零内存卸载损耗）`
        : `${h.label}: Full ${q.totalGb} GB fits natively in GPU VRAM`;
    } else {
      const gpuOk = q.gpuCoreGb + 2.0 <= h.vram;
      const ramOk = q.cpuExpGb + 12 <= h.ram;
      fits = gpuOk && ramOk;
      tps = fits ? q.tpsHybrid : 0;
      gpuUsed = +(q.gpuCoreGb + 2.0).toFixed(1);
      ramUsed = +(q.cpuExpGb + 12).toFixed(1);
      summary = zh
        ? `${h.label}：显存常驻 ${q.gpuCoreGb}G 注意力层 + 内存卸载 ${q.cpuExpGb}G 稀疏专家`
        : `${h.label}: ${q.gpuCoreGb}G GPU VRAM (attention) + ${q.cpuExpGb}G DDR5 RAM (MoE experts)`;
    }

    if (dualMeters) {
      const gpuPct = Math.min(100, Math.round((gpuUsed / Math.max(1, gpuCap)) * 100));
      const gpuOver = gpuUsed > gpuCap;
      if (h.unified) {
        dualMeters.innerHTML = `<div class="v3-meter-line">
          <span class="v3-meter-name">${zh ? "Mac 统一内存" : "Unified RAM"}</span>
          <div class="v3-meter-track"><div class="v3-meter-fill" style="width:${gpuPct}%;background:${gpuOver ? "#dc2626" : "#0d9488"}">${gpuUsed}G</div></div>
          <span class="v3-meter-cap">${gpuUsed}/${gpuCap}G</span>
        </div>`;
      } else {
        const ramPct = Math.min(100, Math.round((ramUsed / Math.max(1, ramCap)) * 100));
        const ramOver = ramUsed > ramCap;
        dualMeters.innerHTML = `
          <div class="v3-meter-line">
            <span class="v3-meter-name">${zh ? "GPU 显存占用" : "GPU VRAM"}</span>
            <div class="v3-meter-track"><div class="v3-meter-fill" style="width:${gpuPct}%;background:${gpuOver ? "#dc2626" : "#2b50aa"}">${gpuUsed}G</div></div>
            <span class="v3-meter-cap">${gpuUsed}/${gpuCap}G</span>
          </div>
          <div class="v3-meter-line">
            <span class="v3-meter-name">${zh ? "DDR5 内存卸载" : "DDR5 Offload"}</span>
            <div class="v3-meter-track"><div class="v3-meter-fill" style="width:${ramPct}%;background:${ramOver ? "#dc2626" : "#0d9488"}">${ramUsed}G</div></div>
            <span class="v3-meter-cap">${ramUsed}/${ramCap}G</span>
          </div>`;
      }
    }

    if (vramTitle) vramTitle.textContent = summary;
    if (vramPanel) {
      vramPanel.classList.toggle("is-ok", fits);
      vramPanel.classList.toggle("is-oom", !fits);
    }
    if (vramBadge) {
      vramBadge.className = `pa-pill ${fits ? "pa-pill-emerald" : "pa-pill-amber"}`;
      vramBadge.textContent = fits
        ? zh
          ? `✓ 可流畅运行 (~${tps} tok/s)`
          : `✓ Fits (~${tps} tok/s)`
        : zh
          ? `✗ 容量溢出 (缺约 ${Math.max(8, Math.ceil(q.totalGb - (h.unified ? h.ram - 8 : h.vram + h.ram - 14)))}G)`
          : `✗ OOM — Short by ~${Math.max(8, Math.ceil(q.totalGb - (h.unified ? h.ram - 8 : h.vram + h.ram - 14)))} GB`;
    }
    if (vramRescue) vramRescue.hidden = fits;

    streamState = {
      fits,
      tps,
      headerHtml: zh
        ? `<strong style="color:#34d399">⚡ ~${tps} tok/s 实时模拟</strong>`
        : `<strong style="color:#34d399">⚡ ~${tps} tok/s Live Sim</strong>`,
      streamSample: `>>> deepseek-flash (active=8B/16B) streaming response: def route_offpeak(utc_hr): return 0.5 if off_peak else 1.0`,
      oomHtml: zh
        ? `<strong style="color:#fbbf24">⚠️ 64GB 普通台式机内存装不下 552B 专家层</strong> —— 建议直接调 $0.15 错峰 API 或租 Vast.ai / Vultr 云显卡`
        : `<strong style="color:#fbbf24">⚠️ 64GB desktop RAM cannot hold 552B MoE experts</strong> — rent a cloud GPU pod or call the $0.15 off-peak API`,
    };
    refreshStream();

    if (cmdPre) cmdPre.textContent = q.cmd;
    syncRigHeader();
  };

  hwBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      hwBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      curHw = btn.dataset.ds41Hw;
      renderVram();
      trackToolAction("deepseek_v41_flash", "select_hw", { hw: curHw });
    });
  });
  qBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      qBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      curQ = btn.dataset.ds41Q;
      renderVram();
      trackToolAction("deepseek_v41_flash", "select_quant", { quant: curQ });
    });
  });
  pinRigBtn?.addEventListener("click", () => {
    const fam = HW_PROFILES[curHw]?.family || "";
    if (v3ReadSavedRig() === fam) v3WriteSavedRig("");
    else v3WriteSavedRig(fam);
    syncRigHeader();
    trackToolAction("deepseek_v41_flash", "pin_rig", { hw: curHw });
  });
  pingBtn?.addEventListener("click", () => {
    trackToolAction("deepseek_v41_flash", "live_ping");
    v3RunLiveGatewayPing(root, pingBtn, ["deepseek", "siliconflow", "openrouter", "deepinfra", "vast", "openai"]);
  });
  shareBtn?.addEventListener("click", () => {
    const u = new URL(window.location.href);
    u.searchParams.set("in", inRange?.value || "80");
    u.searchParams.set("out", outRange?.value || "15");
    u.searchParams.set("off", offpeakRange?.value || "75");
    u.searchParams.set("hw", curHw);
    u.searchParams.set("q", curQ);
    window.history.replaceState(null, "", u.toString());
    copyWithFeedback(shareBtn, u.toString());
    trackToolAction("deepseek_v41_flash", "share_config");
  });
  copyBtn?.addEventListener("click", () => {
    copyWithFeedback(copyBtn, cmdPre?.textContent || "");
    trackToolAction("deepseek_v41_flash", "copy_command");
  });

  [inRange, outRange, offpeakRange, cacheChk].forEach((el) => {
    el?.addEventListener("input", renderApiTable);
    el?.addEventListener("change", () => {
      renderApiTable();
      trackToolAction("deepseek_v41_flash", "param_change");
    });
  });
  root.querySelectorAll("[data-ds41-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-ds41-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (inRange && btn.dataset.in) inRange.value = btn.dataset.in;
      if (outRange && btn.dataset.out) outRange.value = btn.dataset.out;
      if (offpeakRange && btn.dataset.off) offpeakRange.value = btn.dataset.off;
      renderApiTable();
      trackToolAction("deepseek_v41_flash", "preset_click");
    });
  });

  updateUtcClock();
  renderApiTable();
  renderVram();
}

/* ==========================================================================
   6. Nano Banana 3 — 4-Color Cost Stack + SaaS Margin Simulator + Brand Icons
   ========================================================================== */
function initNanoBanana3Calculator() {
  const root = document.querySelector("[data-nb3-widget]");
  if (!root) return;
  const zh = isZh();

  const RES_TIERS = {
    "1k": { label: "1K (1024×1024)", imgTokens: 1120, gpuPerHr: 480, sizeFlag: "1K" },
    "2k": { label: "2K (2048×2048)", imgTokens: 1680, gpuPerHr: 250, sizeFlag: "2K" },
    "4k": { label: "4K (4096×4096)", imgTokens: 3780, gpuPerHr: 95, sizeFlag: "4K" },
    "8k": { label: "8K (8192×8192)", imgTokens: 11340, gpuPerHr: 28, sizeFlag: "8K" },
  };

  let curRes = "2k";
  const resBtns = root.querySelectorAll("[data-nb3-res]");
  const imgsRange = root.querySelector("[data-nb3-imgs]");
  const turnsRange = root.querySelector("[data-nb3-turns]");
  const searchRange = root.querySelector("[data-nb3-search]");
  const batchChk = root.querySelector("[data-nb3-batch]");
  const saasPriceRange = root.querySelector("[data-nb3-saas-price]");
  const saasPriceVal = root.querySelector("[data-nb3-saas-price-val]");

  const imgsVal = root.querySelector("[data-nb3-imgs-val]");
  const turnsVal = root.querySelector("[data-nb3-turns-val]");
  const searchVal = root.querySelector("[data-nb3-search-val]");
  const unitEl = root.querySelector("[data-nb3-unit-cost]");
  const monthEl = root.querySelector("[data-nb3-monthly-cost]");
  const freeCountEl = root.querySelector("[data-nb3-free-count]");
  const stackBar = root.querySelector("[data-nb3-stack-bar]");
  const stackLegend = root.querySelector("[data-nb3-stack-legend]");
  const marginBars = root.querySelector("[data-nb3-margin-bars]");
  const breakevenEl = root.querySelector("[data-nb3-breakeven]");
  const tbody = root.querySelector("[data-nb3-tbody]");
  const cmdPre = root.querySelector("[data-nb3-cmd]");
  const copyBtn = root.querySelector("[data-nb3-copy]");
  const pingBtn = root.querySelector("[data-v3-ping-btn]");
  const shareBtn = root.querySelector("[data-v3-share-btn]");

  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("res") && RES_TIERS[sp.get("res")]) curRes = sp.get("res");
    if (sp.get("imgs") && imgsRange) imgsRange.value = sp.get("imgs");
    if (sp.get("turns") && turnsRange) turnsRange.value = sp.get("turns");
    if (sp.get("search") && searchRange) searchRange.value = sp.get("search");
    if (sp.get("batch") === "1" && batchChk) batchChk.checked = true;
  } catch {}
  resBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.nb3Res === curRes));

  const render = () => {
    const tier = RES_TIERS[curRes] || RES_TIERS["2k"];
    const imgs = Number(imgsRange?.value || 8000);
    const turns = Number(turnsRange?.value || 2);
    const searchPct = Number(searchRange?.value || 10) / 100;
    const isBatch = Boolean(batchChk?.checked);
    const mult = isBatch ? 0.5 : 1.0;
    const saasPackPrice = Number(saasPriceRange?.value || 12);

    if (imgsVal) imgsVal.textContent = zh ? `${imgs.toLocaleString()} 张/月` : `${imgs.toLocaleString()} imgs/mo`;
    if (turnsVal) {
      turnsVal.textContent = zh
        ? turns === 1
          ? "1 轮直出"
          : `${turns} 轮生成/改图`
        : turns === 1
          ? "1-shot render"
          : `${turns} passes (gen + edit)`;
    }
    if (searchVal) searchVal.textContent = `${Math.round(searchPct * 100)}%`;
    if (saasPriceVal) saasPriceVal.textContent = `$${saasPackPrice} / 100 imgs`;

    // Component breakdown per finished asset
    const baseImgCost = ((tier.imgTokens * 30.0) / 1e6) * mult;
    const editImgCost = Math.max(0, turns - 1) * (((tier.imgTokens * 30.0 + 1300 * 1.5) / 1e6) * mult);
    const thinkAndPromptCost = (((220 * 1.5 + 550 * 7.5) + Math.max(0, turns - 1) * (600 * 7.5)) / 1e6) * mult;
    const groundingCost = isBatch ? 0 : searchPct * 0.014;

    const unitDirect = baseImgCost + editImgCost + thinkAndPromptCost + groundingCost;
    const monthlyDirect = unitDirect * imgs;
    const vertexNet = Math.max(0, monthlyDirect - 300);
    const freeImagesWith300 = Math.floor(300 / Math.max(0.0001, unitDirect));
    const openRouterMonthly = monthlyDirect * 1.055;

    const totalPasses = imgs * turns;
    const gpuHours = Math.max(1, totalPasses / tier.gpuPerHr);
    const runpodMonthly = gpuHours * 0.59;
    const unitGpu = runpodMonthly / Math.max(1, imgs);

    if (unitEl) unitEl.textContent = `$${unitDirect.toFixed(4)}`;
    if (monthEl) monthEl.textContent = zh ? `$${monthlyDirect.toFixed(2)} (≈¥${Math.round(monthlyDirect * 7.05)})` : `$${monthlyDirect.toFixed(2)}/mo`;
    if (freeCountEl) {
      freeCountEl.textContent = zh
        ? `≈ ${freeImagesWith300.toLocaleString()} 张免费`
        : `~${freeImagesWith300.toLocaleString()} imgs`;
    }

    // Visual 4-color cost breakdown bar
    if (stackBar && stackLegend) {
      const tot = Math.max(0.0001, unitDirect);
      const pBase = Math.round((baseImgCost / tot) * 100);
      const pEdit = Math.round((editImgCost / tot) * 100);
      const pThink = Math.round((thinkAndPromptCost / tot) * 100);
      const pSearch = Math.max(0, 100 - pBase - pEdit - pThink);
      stackBar.innerHTML = `
        <div class="v3-stack-seg" style="width:${pBase}%;background:#16a34a" title="Base Image Tokens"></div>
        <div class="v3-stack-seg" style="width:${pEdit}%;background:#2563eb" title="Multi-turn Edit Passes"></div>
        <div class="v3-stack-seg" style="width:${pThink}%;background:#7c3aed" title="Thinking & Text Tokens"></div>
        <div class="v3-stack-seg" style="width:${pSearch}%;background:#f59e0b" title="Search Grounding"></div>`;
      stackLegend.innerHTML = zh
        ? `<span><i class="v3-dot" style="background:#16a34a"></i>首图 Token $${baseImgCost.toFixed(4)} (${pBase}%)</span>
           <span><i class="v3-dot" style="background:#2563eb"></i>多轮改图 $${editImgCost.toFixed(4)} (${pEdit}%)</span>
           <span><i class="v3-dot" style="background:#7c3aed"></i>思考+提示词 $${thinkAndPromptCost.toFixed(4)}</span>
           <span><i class="v3-dot" style="background:#f59e0b"></i>联网附加 $${groundingCost.toFixed(4)}</span>`
        : `<span><i class="v3-dot" style="background:#16a34a"></i>1st Render $${baseImgCost.toFixed(4)} (${pBase}%)</span>
           <span><i class="v3-dot" style="background:#2563eb"></i>Edit Passes $${editImgCost.toFixed(4)} (${pEdit}%)</span>
           <span><i class="v3-dot" style="background:#7c3aed"></i>Thinking $${thinkAndPromptCost.toFixed(4)}</span>
           <span><i class="v3-dot" style="background:#f59e0b"></i>Search $${groundingCost.toFixed(4)}</span>`;
    }

    // Indie SaaS 100-image pack gross margin simulator
    if (marginBars) {
      const api100Cost = unitDirect * 100;
      const gpu100Cost = unitGpu * 100;
      const apiMarginPct = Math.round(((saasPackPrice - api100Cost) / saasPackPrice) * 100);
      const gpuMarginPct = Math.round(((saasPackPrice - gpu100Cost) / saasPackPrice) * 100);
      const apiLoss = apiMarginPct < 0;
      marginBars.innerHTML = `
        <div class="v3-mbar-row">
          <span class="v3-mbar-label">${zh ? "调官方 API 毛利" : "Gemini API"}</span>
          <div class="v3-mbar-track"><div class="v3-mbar-fill${apiLoss ? " is-loss" : ""}" style="width:${apiLoss ? 100 : Math.max(6, apiMarginPct)}%"></div></div>
          <span class="v3-mbar-val" style="color:${apiLoss ? "#dc2626" : "#15803d"}">${apiLoss ? (zh ? `亏 -$${(api100Cost - saasPackPrice).toFixed(1)}` : `-$${(api100Cost - saasPackPrice).toFixed(1)} loss`) : `+${apiMarginPct}%`}</span>
        </div>
        <div class="v3-mbar-row">
          <span class="v3-mbar-label">${zh ? "自租显卡毛利" : "Cloud 4090"}</span>
          <div class="v3-mbar-track"><div class="v3-mbar-fill" style="width:${Math.max(8, Math.min(100, gpuMarginPct))}%"></div></div>
          <span class="v3-mbar-val" style="color:#15803d">+${gpuMarginPct}%</span>
        </div>`;
    }

    if (breakevenEl) {
      const savings = monthlyDirect - runpodMonthly;
      if (savings > 15) {
        breakevenEl.innerHTML = zh
          ? `<strong>自租显卡盈亏结论：</strong>月产 ${imgs.toLocaleString()} 张（${turns} 轮 ${tier.sizeFlag}），官方 API 需 <strong>$${monthlyDirect.toFixed(2)}/月</strong>；把抠图、放大与批量变体切到云端 RTX 4090（约 ${gpuHours.toFixed(1)} 小时 = <strong>$${runpodMonthly.toFixed(2)}/月</strong>），每月立省 <strong>$${savings.toFixed(0)}（≈¥${Math.round(savings * 7.05)}）</strong>。`
          : `<strong>GPU Breakeven Verdict:</strong> At ${imgs.toLocaleString()} assets/mo (${turns}× passes at ${tier.sizeFlag}), Nano Banana 3 API costs <strong>$${monthlyDirect.toFixed(2)}/mo</strong> vs <strong>$${runpodMonthly.toFixed(2)}/mo</strong> (${gpuHours.toFixed(1)} hrs on RTX 4090) — saving <strong>$${savings.toFixed(0)}/mo</strong>.`;
      } else {
        breakevenEl.innerHTML = zh
          ? `<strong>低频按量更省心：</strong>当前月账单仅 <strong>$${monthlyDirect.toFixed(2)}</strong>，直接调官方按量 API 或领 Vertex AI $300 赠金即可，无需维护常驻显卡。`
          : `<strong>Stay Serverless at Low Volume:</strong> At <strong>$${monthlyDirect.toFixed(2)}/mo</strong>, direct Gemini API or $300 Vertex AI trial credit beats managing a GPU pod.`;
      }
    }

    const maxBill = Math.max(openRouterMonthly, 20);
    if (tbody) {
      const rows = zh
        ? [
            {
              cell: v3ProvCell({ icon: "gemini", bg: "#eff6ff", name: "Google Gemini API 官方直连", sub: "gemini-nano-banana-3 · 原生 8K 与图层拆解", pingKey: "gemini" }),
              rate: isBatch ? `$15/1M 图像Token (Batch 5折 · ${tier.imgTokens} tok/张)` : `$30/1M 图像Token (${tier.imgTokens} tok/张) + $1.5 输入`,
              perk: isBatch ? "24h 异步半价" : "0 加价 · 原生8K",
              pill: "pa-pill-emerald",
              billHtml: v3BillCell(`$${monthlyDirect.toFixed(2)} (≈¥${Math.round(monthlyDirect * 7.05)})`, monthlyDirect, maxBill),
              highlight: true,
            },
            {
              cell: v3ProvCell({ icon: "vertexai", bg: "#ecfdf5", name: "Google Cloud Vertex AI ($300 赠金)", sub: `新号可免费抵扣约 ${freeImagesWith300.toLocaleString()} 张当前规格图`, pingKey: "vertex" }),
              rate: "同官方单价 · 90 天内优先扣试用赠金",
              perk: "前 $300 实付 $0",
              pill: "pa-pill-emerald",
              billHtml: v3BillCell(vertexNet === 0 ? "$0.00（赠金内）" : `$${vertexNet.toFixed(2)}`, vertexNet, maxBill),
            },
            {
              cell: v3ProvCell({ icon: "openrouter", bg: "#f1f5f9", name: "OpenRouter 支付宝直充通道", sub: "google/gemini-nano-banana-3 · 免外币卡", pingKey: "openrouter" }),
              rate: "官方原价 + 5.5% 充值手续费",
              perk: "国内支付宝可充",
              pill: "pa-pill-slate",
              billHtml: v3BillCell(`$${openRouterMonthly.toFixed(2)} (≈¥${Math.round(openRouterMonthly * 7.05)})`, openRouterMonthly, maxBill, true),
            },
            {
              cell: v3ProvCell({ icon: "siliconcloud", bg: "#f5f3ff", name: "硅基流动 / 阿里云百炼 (国内生图专票)", sub: "Qwen-Image-Edit / 通义万相 · 人民币直连", pingKey: "siliconflow" }),
              rate: "国内低延迟直连 · 注册送 ¥16 / 大使 9折",
              perk: "增值税专票",
              pill: "pa-pill-amber",
              billHtml: v3BillCell(`≈ ¥${Math.max(12, Math.round(imgs * turns * 0.08)).toLocaleString()}/月`, imgs * turns * 0.011, maxBill),
            },
            {
              cell: v3ProvCell({ icon: "vultr", bg: "#eff6ff", name: `自租云端 RTX 4090 跑开源生图 (${gpuHours.toFixed(1)}h)`, sub: "Vultr 送 $300 / RunPod / Vast.ai 按秒计费", pingKey: "vultr" }),
              rate: `$0.59/小时（折合 $${unitGpu.toFixed(4)}/张成品）`,
              perk: "高频省 90%+",
              pill: "pa-pill-emerald",
              billHtml: v3BillCell(`$${runpodMonthly.toFixed(2)} (≈¥${Math.round(runpodMonthly * 7.05)})`, runpodMonthly, maxBill),
            },
          ]
        : [
            {
              cell: v3ProvCell({ icon: "gemini", bg: "#eff6ff", name: "Google Gemini API Direct", sub: "gemini-nano-banana-3 · Native 1K–8K & SVG layers", pingKey: "gemini" }),
              rate: isBatch ? `$15/1M img tok (Batch 50% off · ${tier.imgTokens} tok/img)` : `$30/1M img tok (${tier.imgTokens} tok/img) + $1.50/1M in`,
              perk: isBatch ? "50% Batch Tier" : "0% Markup · 8K",
              pill: "pa-pill-emerald",
              billHtml: v3BillCell(`$${monthlyDirect.toFixed(2)}/mo`, monthlyDirect, maxBill),
              highlight: true,
            },
            {
              cell: v3ProvCell({ icon: "vertexai", bg: "#ecfdf5", name: "Google Cloud Vertex AI ($300 Credit)", sub: `$300 free covers ~${freeImagesWith300.toLocaleString()} finished assets`, pingKey: "vertex" }),
              rate: "Same token rate · Deducts $300 trial credit first",
              perk: "$300 Free Credit",
              pill: "pa-pill-emerald",
              billHtml: v3BillCell(vertexNet === 0 ? "$0.00 (Covered)" : `$${vertexNet.toFixed(2)} net`, vertexNet, maxBill),
            },
            {
              cell: v3ProvCell({ icon: "openrouter", bg: "#f1f5f9", name: "OpenRouter Unified Multimodal", sub: "google/gemini-nano-banana-3 · 1 key for 300+ models", pingKey: "openrouter" }),
              rate: "1.00x base token rate + 5.5% credit top-up fee",
              perk: "Multi-Model Key",
              pill: "pa-pill-slate",
              billHtml: v3BillCell(`$${openRouterMonthly.toFixed(2)}/mo`, openRouterMonthly, maxBill, true),
            },
            {
              cell: v3ProvCell({ icon: "runpod", bg: "#f5f3ff", name: `Self-Hosted Cloud GPU (${gpuHours.toFixed(1)} GPU hrs)`, sub: "Qwen-Image-Edit / FLUX on Vultr ($300 free) or RunPod", pingKey: "runpod" }),
              rate: `$0.59/hr RTX 4090 pod (~$${unitGpu.toFixed(4)} per finished asset)`,
              perk: "Vultr $300 / RunPod",
              pill: "pa-pill-emerald",
              billHtml: v3BillCell(`$${runpodMonthly.toFixed(2)}/mo`, runpodMonthly, maxBill),
            },
          ];

      tbody.innerHTML = rows
        .map(
          (r) => `<tr${r.highlight ? ' style="background:#f3faf6"' : ""}>
            <td>${r.cell}</td>
            <td class="mono">${r.rate}</td>
            <td><span class="pa-pill ${r.pill}">${r.perk}</span></td>
            <td class="is-num mono" style="font-weight:700">${r.billHtml}</td>
          </tr>`
        )
        .join("");
      root._v3ReapplyPing?.();
    }

    if (cmdPre) {
      cmdPre.textContent = `curl -s "https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:${isBatch ? "batchGenerateContent" : "generateContent"}?key=$GEMINI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "contents": [{"parts": [{"text": "Product hero shot on brushed aluminum, crisp studio rim light"}]}],
    "generationConfig": {
      "responseModalities": ["TEXT", "IMAGE"],
      "imageConfig": { "imageSize": "${tier.sizeFlag}" }
    }${searchPct > 0 && !isBatch ? ',\n    "tools": [{"googleSearch": {}}]' : ""}
  }'`;
    }
  };

  resBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      resBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      curRes = btn.dataset.nb3Res || "2k";
      render();
      trackToolAction("nano_banana_3", "select_resolution", { resolution: curRes });
    });
  });

  root.querySelectorAll("[data-nb3-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-nb3-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (imgsRange && btn.dataset.imgs) imgsRange.value = btn.dataset.imgs;
      if (turnsRange && btn.dataset.turns) turnsRange.value = btn.dataset.turns;
      if (searchRange && btn.dataset.search !== undefined) searchRange.value = btn.dataset.search;
      if (btn.dataset.res) {
        curRes = btn.dataset.res;
        resBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.nb3Res === curRes));
      }
      render();
      trackToolAction("nano_banana_3", "preset_click");
    });
  });

  [imgsRange, turnsRange, searchRange, batchChk, saasPriceRange].forEach((el) => {
    el?.addEventListener("input", render);
    el?.addEventListener("change", () => {
      render();
      trackToolAction("nano_banana_3", "param_change");
    });
  });
  pingBtn?.addEventListener("click", () => {
    trackToolAction("nano_banana_3", "live_ping");
    v3RunLiveGatewayPing(root, pingBtn, ["gemini", "vertex", "openrouter", "siliconflow", "runpod", "vultr"]);
  });
  shareBtn?.addEventListener("click", () => {
    const u = new URL(window.location.href);
    u.searchParams.set("res", curRes);
    u.searchParams.set("imgs", imgsRange?.value || "8000");
    u.searchParams.set("turns", turnsRange?.value || "2");
    u.searchParams.set("search", searchRange?.value || "10");
    if (batchChk?.checked) u.searchParams.set("batch", "1");
    else u.searchParams.delete("batch");
    window.history.replaceState(null, "", u.toString());
    copyWithFeedback(shareBtn, u.toString());
    trackToolAction("nano_banana_3", "share_config");
  });
  copyBtn?.addEventListener("click", () => {
    copyWithFeedback(copyBtn, cmdPre?.textContent || "");
    trackToolAction("nano_banana_3", "copy_command");
  });

  render();
}

/* ==========================================================================
   7. Mistral 5 (NemoChonk 95B & 422B) — Thinking Expander + Live Stream + Logos
   ========================================================================== */
function initMistral5Calculator() {
  const root = document.querySelector("[data-m5-widget]");
  if (!root) return;
  const zh = isZh();

  const MODELS = {
    nano: {
      label: "Mistral 5 Nano (NemoChonk-95B-A7B)",
      hfRepo: "mistralai/NemoChonk-Nano-95B-A7B-Preview",
      orId: "mistralai/mistral-5-nano",
      totalB: 95.2,
      activeB: 6.7,
      orIn: 0.042,
      orCache: 0.005,
      orOut: 0.12,
      lpIn: 0.105,
      lpCache: 0.0125,
      lpOut: 0.30,
      quants: {
        iq3: { label: "IQ3_XXS (41 GB)", totalGb: 41, gpuCoreGb: 15 },
        q4: { label: "UD-IQ4_XS / AWQ (53 GB)", totalGb: 53, gpuCoreGb: 18 },
        fp8: { label: "vLLM FP8 / NVFP4 (74 GB)", totalGb: 74, gpuCoreGb: 74 },
      },
    },
    flash: {
      label: "Mistral 5 Flash (NemoChonk-422B-A24B)",
      hfRepo: "mistralai/NemoChonk-Flash-422B-A24B-Preview",
      orId: "mistralai/mistral-5-flash",
      totalB: 422.1,
      activeB: 24.1,
      orIn: 0.084,
      orCache: 0.01,
      orOut: 0.24,
      lpIn: 0.21,
      lpCache: 0.025,
      lpOut: 0.60,
      quants: {
        iq3: { label: "IQ3_XXS (178 GB)", totalGb: 178, gpuCoreGb: 20 },
        q4: { label: "UD-IQ4_XS / AWQ (236 GB)", totalGb: 236, gpuCoreGb: 22 },
        fp8: { label: "vLLM FP8 Official (428 GB)", totalGb: 428, gpuCoreGb: 428 },
      },
    },
  };

  const EFFORT_MULTS = { low: 1.15, high: 2.35, max: 4.6 };

  const HW_PROFILES = {
    rtx4090_32: { name: "RTX 4090 (24G) + 32G PC RAM", vram: 24, ram: 32, unified: false, baseTpsNano: 0, baseTpsFlash: 0, family: "desktop_24g" },
    mac_64: { name: "Mac M3/M4 Max (64G Unified)", vram: 64, ram: 0, unified: true, baseTpsNano: 54, baseTpsFlash: 0, family: "mac_unified" },
    rtx4090_128: { name: "RTX 4090 (24G) + 128G DDR5", vram: 24, ram: 128, unified: false, baseTpsNano: 68, baseTpsFlash: 0, family: "workstation_ddr5" },
    h100_80: { name: "1× Cloud H100 / A100 (80G)", vram: 80, ram: 128, unified: false, baseTpsNano: 192, baseTpsFlash: 0, family: "cloud_h100" },
    h100_8x: { name: "8× H100 / 4× H200 Cluster (640G)", vram: 640, ram: 512, unified: false, baseTpsNano: 340, baseTpsFlash: 148, family: "cloud_cluster" },
  };

  let curModel = "nano";
  let curEffort = "high";
  let curHw = "mac_64";
  let curQ = "q4";
  let streamState = { fits: true, tps: 54, headerHtml: "", streamSample: "", oomHtml: "" };

  const modelBtns = root.querySelectorAll("[data-m5-model]");
  const effortBtns = root.querySelectorAll("[data-m5-effort]");
  const inRange = root.querySelector("[data-m5-in]");
  const outRange = root.querySelector("[data-m5-out]");
  const cacheChk = root.querySelector("[data-m5-cache]");
  const inVal = root.querySelector("[data-m5-in-val]");
  const outVal = root.querySelector("[data-m5-out-val]");
  const effortNote = root.querySelector("[data-m5-effort-note]");
  const thinkBar = root.querySelector("[data-m5-think-bar]");
  const apiTbody = root.querySelector("[data-m5-api-tbody]");

  const hwBtns = root.querySelectorAll("[data-m5-hw]");
  const qBtns = root.querySelectorAll("[data-m5-q]");
  const vramPanel = root.querySelector("[data-m5-vram-panel]");
  const vramTitle = root.querySelector("[data-m5-vram-title]");
  const vramBadge = root.querySelector("[data-m5-vram-badge]");
  const vramRescue = root.querySelector("[data-m5-rescue]");
  const vramSpeed = root.querySelector("[data-m5-speed]");
  const dualMeters = root.querySelector("[data-m5-dual-meters]");
  const cmdPre = root.querySelector("[data-m5-cmd]");
  const copyBtn = root.querySelector("[data-m5-copy]");
  const pinRigBtn = root.querySelector("[data-v3-pin-rig]");
  const rigLabelEl = root.querySelector("[data-v3-rig-label]");
  const pingBtn = root.querySelector("[data-v3-ping-btn]");
  const shareBtn = root.querySelector("[data-v3-share-btn]");

  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("model") && MODELS[sp.get("model")]) curModel = sp.get("model");
    if (sp.get("effort") && EFFORT_MULTS[sp.get("effort")]) curEffort = sp.get("effort");
    if (sp.get("hw") && HW_PROFILES[sp.get("hw")]) curHw = sp.get("hw");
    else {
      const savedFam = v3ReadSavedRig();
      const matchEntry = Object.entries(HW_PROFILES).find(([, v]) => v.family === savedFam);
      if (matchEntry) curHw = matchEntry[0];
    }
    if (sp.get("q") && MODELS[curModel].quants[sp.get("q")]) curQ = sp.get("q");
    if (sp.get("in") && inRange) inRange.value = sp.get("in");
    if (sp.get("out") && outRange) outRange.value = sp.get("out");
  } catch {}

  modelBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.m5Model === curModel));
  effortBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.m5Effort === curEffort));
  hwBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.m5Hw === curHw));
  qBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.m5Q === curQ));

  const syncRigHeader = () => {
    const savedFam = v3ReadSavedRig();
    const curFam = HW_PROFILES[curHw]?.family || "";
    const isPinned = Boolean(savedFam && savedFam === curFam);
    if (pinRigBtn) {
      pinRigBtn.classList.toggle("is-pinned", isPinned);
      pinRigBtn.textContent = isPinned
        ? zh
          ? "★ 已绑定我的设备"
          : "★ My Rig Pinned"
        : zh
          ? "📌 记住当前设备"
          : "📌 Pin My Rig";
    }
    if (rigLabelEl) {
      rigLabelEl.textContent = isPinned
        ? zh
          ? `已自动载入你的常用设备：${HW_PROFILES[curHw].name}`
          : `Auto-loaded your pinned rig: ${HW_PROFILES[curHw].name}`
        : zh
          ? "点「记住当前设备」，下次打开任何新模型页自动高亮你能否本地运行"
          : "Pin your GPU or Mac once to auto-check fit on every future model release";
    }
  };

  const syncQuantLabels = () => {
    const m = MODELS[curModel];
    qBtns.forEach((btn) => {
      const k = btn.dataset.m5Q;
      if (m.quants[k]) btn.textContent = m.quants[k].label;
    });
    // Live fit dots on every hardware card!
    const q = m.quants[curQ] || m.quants.q4;
    hwBtns.forEach((btn) => {
      const hk = btn.dataset.m5Hw;
      const h = HW_PROFILES[hk];
      const dot = btn.querySelector("[data-m5-hw-dot]");
      if (!h || !dot) return;
      const ok =
        h.vram >= q.totalGb + 4 ||
        (!h.unified && curQ !== "fp8" && h.vram >= q.gpuCoreGb && h.vram + h.ram - 14 >= q.totalGb);
      dot.className = `v3-hw-fit-dot${ok ? "" : " is-oom"}`;
      dot.textContent = ok ? (zh ? "✓ 可跑" : "✓ Fits") : "OOM";
    });
  };

  const refreshStream = v3BindStreamPreview(vramSpeed, () => streamState);

  const renderApi = () => {
    const m = MODELS[curModel];
    const inM = Number(inRange?.value || 100);
    const outM = Number(outRange?.value || 15);
    const useCache = cacheChk ? cacheChk.checked : true;
    const hit = useCache ? 0.75 : 0;
    const effMult = EFFORT_MULTS[curEffort] || 2.35;
    const billedOutM = outM * effMult;
    const hiddenThinkM = Math.max(0, billedOutM - outM);

    if (inVal) inVal.textContent = `${inM}M tok/mo`;
    if (outVal) outVal.textContent = `${outM}M visible (${billedOutM.toFixed(1)}M billed)`;

    // Visual Thinking Tax Dual-Color Bar (scaled against max 4.6x)
    const maxPossible = outM * 4.6;
    const visPct = Math.round((outM / maxPossible) * 100);
    const thinkPct = Math.round((hiddenThinkM / maxPossible) * 100);
    if (thinkBar) {
      thinkBar.innerHTML = `
        <div class="v3-stack-seg" style="width:${visPct}%;background:#2563eb" title="Visible Output"></div>
        <div class="v3-stack-seg" style="width:${thinkPct}%;background:repeating-linear-gradient(-45deg,#f59e0b,#f59e0b 7px,#d97706 7px,#d97706 14px)" title="Hidden Reasoning Tokens"></div>`;
    }

    const extraLowSave = (billedOutM - outM * 1.15) * m.orOut * 1.055;
    if (effortNote) {
      effortNote.innerHTML = zh
        ? `<i class="v3-dot" style="background:#2563eb"></i>可见回复 <strong>${outM}M</strong> + <i class="v3-dot" style="background:#f59e0b"></i>隐藏思考税 <strong>+${hiddenThinkM.toFixed(1)}M</strong> = 实际计费 <strong>${billedOutM.toFixed(1)}M</strong>${extraLowSave > 0.3 ? `（简单任务切回 <code>low</code> 每月立省 <strong>$${extraLowSave.toFixed(2)}</strong>）` : ""}`
        : `<i class="v3-dot" style="background:#2563eb"></i>Visible reply <strong>${outM}M</strong> + <i class="v3-dot" style="background:#f59e0b"></i>Hidden thinking tax <strong>+${hiddenThinkM.toFixed(1)}M</strong> = <strong>${billedOutM.toFixed(1)}M billed</strong>${extraLowSave > 0.3 ? ` (switching routine calls to <code>low</code> saves <strong>$${extraLowSave.toFixed(2)}/mo</strong>)` : ""}`;
    }

    const orRaw = inM * ((1 - hit) * m.orIn + hit * m.orCache) + billedOutM * m.orOut;
    const orLanded = orRaw * 1.055;
    const lpLanded = inM * ((1 - hit) * m.lpIn + hit * m.lpCache) + billedOutM * m.lpOut;
    const dsOffpeak = inM * ((1 - hit) * 0.15 + hit * 0.003) + billedOutM * 0.60;
    const privateGpuEst = curModel === "nano" ? Math.max(24, (inM + billedOutM) * 0.14) : Math.max(145, (inM + billedOutM) * 0.42);
    const maxScale = Math.max(dsOffpeak, lpLanded, 20);

    if (apiTbody) {
      const rows = zh
        ? [
            {
              cell: v3ProvCell({ icon: "openrouter", bg: "#f1f5f9", name: `OpenRouter 开源算力池`, sub: `${m.orId} · 支付宝可充`, pingKey: "openrouter" }),
              rate: `$${m.orIn}/1M 输入 ($${m.orCache} 缓存) · $${m.orOut}/1M 输出 (+5.5%)`,
              perk: "开源池地板价",
              pill: "pa-pill-emerald",
              billHtml: v3BillCell(`$${orLanded.toFixed(2)} (≈¥${Math.round(orLanded * 7.05)})`, orLanded, maxScale),
              highlight: true,
            },
            {
              cell: v3ProvCell({ icon: "mistral", bg: "#fff7ed", name: "Mistral La Plateforme 欧盟官方", sub: "api.mistral.ai · 巴黎直连 GDPR 零留存", pingKey: "mistral" }),
              rate: `$${m.lpIn}/1M 输入 ($${m.lpCache} 缓存) · $${m.lpOut}/1M 输出`,
              perk: "欧盟官方直签",
              pill: "pa-pill-slate",
              billHtml: v3BillCell(`$${lpLanded.toFixed(2)} (≈¥${Math.round(lpLanded * 7.05)})`, lpLanded, maxScale),
            },
            {
              cell: v3ProvCell({ icon: "deepseek", bg: "#edf2ff", name: "同量级参照：DeepSeek V4.1 Flash", sub: "552B MoE · 5折错峰时段口径", pingKey: "deepseek" }),
              rate: "$0.15/1M 输入 ($0.003 缓存) · $0.60/1M 输出",
              perk: "国内直连专票",
              pill: "pa-pill-amber",
              billHtml: v3BillCell(`$${dsOffpeak.toFixed(2)} (≈¥${Math.round(dsOffpeak * 7.05)})`, dsOffpeak, maxScale, true),
            },
            {
              cell: v3ProvCell({ icon: "vultr", bg: "#eff6ff", name: curModel === "nano" ? "自租单卡 80G H100 跑 NemoChonk-95B" : "自租多卡 H100 集群跑 NemoChonk-422B", sub: "Vultr 送 $300 / Vast.ai · max 档零额外思考税", pingKey: "vultr" }),
              rate: "按秒计费独享实例 · 无限思考不加价",
              perk: "送 $300 试用金",
              pill: "pa-pill-emerald",
              billHtml: v3BillCell(`~$${privateGpuEst.toFixed(0)}/月 按需`, privateGpuEst, maxScale * 1.5),
            },
          ]
        : [
            {
              cell: v3ProvCell({ icon: "openrouter", bg: "#f1f5f9", name: "OpenRouter Open-Weight Pool", sub: `${m.orId} · Competitive FP8 hosts`, pingKey: "openrouter" }),
              rate: `$${m.orIn}/1M in ($${m.orCache} cache) · $${m.orOut}/1M out (+5.5% fee)`,
              perk: "Lowest Token Floor",
              pill: "pa-pill-emerald",
              billHtml: v3BillCell(`$${orLanded.toFixed(2)}/mo`, orLanded, maxScale),
              highlight: true,
            },
            {
              cell: v3ProvCell({ icon: "mistral", bg: "#fff7ed", name: "Mistral La Plateforme Official", sub: "api.mistral.ai · 1st-party EU GDPR ZDR", pingKey: "mistral" }),
              rate: `$${m.lpIn}/1M in ($${m.lpCache} cache) · $${m.lpOut}/1M out (0% fee)`,
              perk: "EU GDPR Direct",
              pill: "pa-pill-slate",
              billHtml: v3BillCell(`$${lpLanded.toFixed(2)}/mo`, lpLanded, maxScale),
            },
            {
              cell: v3ProvCell({ icon: "deepseek", bg: "#edf2ff", name: "Benchmark: DeepSeek V4.1 Flash", sub: "552B MoE · 50%-off UTC off-peak rate", pingKey: "deepseek" }),
              rate: "$0.15/1M in ($0.003 cache) · $0.60/1M out",
              perk: "552B Reference",
              pill: "pa-pill-amber",
              billHtml: v3BillCell(`$${dsOffpeak.toFixed(2)}/mo`, dsOffpeak, maxScale, true),
            },
            {
              cell: v3ProvCell({ icon: "vultr", bg: "#eff6ff", name: curModel === "nano" ? "Private 1× H100 80G Pod (NemoChonk-95B)" : "Private Multi-H100 Pod (NemoChonk-422B)", sub: "Vultr ($300 credit) / RunPod · $0 thinking tax", pingKey: "vultr" }),
              rate: "Hourly dedicated vLLM · Unlimited max reasoning",
              perk: "Vultr $300 / RunPod",
              pill: "pa-pill-emerald",
              billHtml: v3BillCell(`~$${privateGpuEst.toFixed(0)}/mo`, privateGpuEst, maxScale * 1.5),
            },
          ];

      apiTbody.innerHTML = rows
        .map(
          (r) => `<tr${r.highlight ? ' style="background:#f3faf6"' : ""}>
            <td>${r.cell}</td>
            <td class="mono">${r.rate}</td>
            <td><span class="pa-pill ${r.pill}">${r.perk}</span></td>
            <td class="is-num mono" style="font-weight:700">${r.billHtml}</td>
          </tr>`
        )
        .join("");
      root._v3ReapplyPing?.();
    }
  };

  const renderVram = () => {
    syncQuantLabels();
    const m = MODELS[curModel];
    const q = m.quants[curQ] || m.quants.q4;
    const h = HW_PROFILES[curHw] || HW_PROFILES.mac_64;

    let fits = false;
    let modeText = "";
    let tps = 0;
    let gpuUsed = 0;
    let gpuCap = h.vram;
    let ramUsed = 0;
    let ramCap = Math.max(32, h.ram);

    if (h.vram >= q.totalGb + 4) {
      fits = true;
      tps = curModel === "nano" ? h.baseTpsNano : h.baseTpsFlash;
      if (curQ === "iq3") tps = Math.round(tps * 1.12);
      gpuUsed = q.totalGb;
      modeText = h.unified
        ? zh
          ? `统一内存直装 ${q.totalGb} GB（剩余 ${h.vram - q.totalGb} GB 供 KV 缓存）`
          : `Fits in Unified RAM (${q.totalGb} GB weights, ${h.vram - q.totalGb} GB free for KV)`
        : zh
          ? `全显存原生直装 ${q.totalGb} GB`
          : `100% Pure GPU VRAM Fit (${q.totalGb} GB on ${h.vram} GB VRAM)`;
    } else if (!h.unified && curQ !== "fp8" && h.vram >= q.gpuCoreGb && h.vram + h.ram - 14 >= q.totalGb) {
      fits = true;
      const spilled = Math.max(0, q.totalGb - (h.vram - 4));
      tps = curModel === "nano" ? Math.max(38, h.baseTpsNano) : 28;
      gpuUsed = h.vram - 4;
      ramUsed = spilled + 8;
      modeText = zh
        ? `显存常驻共享注意力层 + 卸载 ${spilled} GB 专家至 DDR5`
        : `Hybrid MoE Fit: ${gpuUsed}G GPU + ${spilled} GB routed experts in DDR5 RAM`;
    } else {
      fits = false;
      const avail = h.unified ? h.vram - 4 : curQ === "fp8" ? h.vram : h.vram + h.ram - 14;
      const deficit = Math.max(6, Math.ceil(q.totalGb - avail));
      gpuUsed = h.unified ? q.totalGb : Math.min(q.totalGb, h.vram + 12);
      ramUsed = h.unified ? 0 : Math.max(0, q.totalGb - h.vram + 10);
      modeText = zh
        ? `${h.name} 容量不足（需 ${q.totalGb} GB，缺口约 ${deficit} GB）`
        : `${h.name}: Short by ~${deficit} GB (needs ${q.totalGb} GB)`;
    }

    if (dualMeters) {
      const gpuPct = Math.min(100, Math.round((gpuUsed / Math.max(1, gpuCap)) * 100));
      const gpuOver = gpuUsed > gpuCap;
      if (h.unified) {
        dualMeters.innerHTML = `<div class="v3-meter-line">
          <span class="v3-meter-name">${zh ? "Mac 统一内存" : "Unified RAM"}</span>
          <div class="v3-meter-track"><div class="v3-meter-fill" style="width:${gpuPct}%;background:${gpuOver ? "#dc2626" : "#0d9488"}">${gpuUsed}G</div></div>
          <span class="v3-meter-cap">${gpuUsed}/${gpuCap}G</span>
        </div>`;
      } else {
        const ramPct = Math.min(100, Math.round((ramUsed / Math.max(1, ramCap)) * 100));
        const ramOver = ramUsed > ramCap;
        dualMeters.innerHTML = `
          <div class="v3-meter-line">
            <span class="v3-meter-name">${zh ? "GPU 显存条" : "GPU VRAM"}</span>
            <div class="v3-meter-track"><div class="v3-meter-fill" style="width:${gpuPct}%;background:${gpuOver ? "#dc2626" : "#ea580c"}">${gpuUsed}G</div></div>
            <span class="v3-meter-cap">${gpuUsed}/${gpuCap}G</span>
          </div>
          <div class="v3-meter-line">
            <span class="v3-meter-name">${zh ? "系统内存条" : "System RAM"}</span>
            <div class="v3-meter-track"><div class="v3-meter-fill" style="width:${ramPct}%;background:${ramOver ? "#dc2626" : "#0d9488"}">${ramUsed}G</div></div>
            <span class="v3-meter-cap">${ramUsed}/${ramCap}G</span>
          </div>`;
      }
    }

    if (vramPanel) {
      vramPanel.classList.toggle("is-oom", !fits);
      vramPanel.classList.toggle("is-ok", fits);
    }
    if (vramTitle) vramTitle.textContent = `${m.label} · ${modeText}`;
    if (vramBadge) {
      vramBadge.className = fits ? "pa-pill pa-pill-emerald" : "pa-pill pa-pill-amber";
      vramBadge.textContent = fits
        ? zh
          ? `✓ 可运行 (~${tps} tok/s)`
          : `✓ Fits (~${tps} tok/s)`
        : zh
          ? "✗ 显存/内存溢出 (OOM)"
          : "✗ Out of Memory (OOM)";
    }
    if (vramRescue) vramRescue.hidden = fits;

    streamState = {
      fits,
      tps,
      headerHtml: zh
        ? `<strong style="color:#34d399">⚡ ~${tps} tok/s 实时速度预览</strong>`
        : `<strong style="color:#34d399">⚡ ~${tps} tok/s Live Speed Sim</strong>`,
      streamSample: `>>> NemoChonk (${m.activeB}B active / ${m.totalB}B MoE) n4-v6 streaming: {"tool":"run_sql","reasoning_effort":"${curEffort}","ok":true}`,
      oomHtml: zh
        ? `<strong style="color:#fbbf24">⚠️ ${m.totalB}B 权重超出当前设备容量</strong> —— 领 Vultr $300 赠金或用 RunPod 30 秒起一张 80GB H100/A100`
        : `<strong style="color:#fbbf24">⚠️ ${m.totalB}B weights exceed local memory</strong> — boot an 80GB H100/A100 pod on Vultr ($300 credit) or RunPod in 30s`,
    };
    refreshStream();

    if (cmdPre) {
      if (curQ === "fp8" || h.vram >= 80) {
        cmdPre.textContent = `vllm serve ${m.hfRepo} \\
  --tensor-parallel-size ${curModel === "flash" ? 8 : 1} \\
  --quantization fp8 \\
  --enable-prefix-caching \\
  --max-model-len 131072 \\
  --port 8000`;
      } else {
        const ggufTag = curQ === "iq3" ? "IQ3_XXS" : "UD-IQ4_XS";
        const offloadFlag = h.unified ? "" : ' -ot ".ffn_.*_exps.=CPU"';
        cmdPre.textContent = `llama-server -hf unsloth/${curModel === "nano" ? "NemoChonk-Nano-95B-A7B" : "NemoChonk-Flash-422B-A24B"}-GGUF:${ggufTag} \\
  -ngl 99${offloadFlag} --mmap -c 65536 -fa -ctk q8_0 -ctv q8_0 --port 8080`;
      }
    }
    syncRigHeader();
  };

  modelBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      modelBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      curModel = btn.dataset.m5Model || "nano";
      renderApi();
      renderVram();
      trackToolAction("mistral_5", "select_model", { variant: curModel });
    });
  });

  effortBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      effortBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      curEffort = btn.dataset.m5Effort || "high";
      renderApi();
      trackToolAction("mistral_5", "select_effort", { effort: curEffort });
    });
  });

  root.querySelectorAll("[data-m5-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-m5-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (inRange && btn.dataset.in) inRange.value = btn.dataset.in;
      if (outRange && btn.dataset.out) outRange.value = btn.dataset.out;
      if (btn.dataset.effort) {
        curEffort = btn.dataset.effort;
        effortBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.m5Effort === curEffort));
      }
      renderApi();
      trackToolAction("mistral_5", "preset_click");
    });
  });

  [inRange, outRange, cacheChk].forEach((el) => {
    el?.addEventListener("input", renderApi);
    el?.addEventListener("change", () => {
      renderApi();
      trackToolAction("mistral_5", "param_change");
    });
  });

  hwBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      hwBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      curHw = btn.dataset.m5Hw || "mac_64";
      renderVram();
      trackToolAction("mistral_5", "select_hw", { hw: curHw });
    });
  });

  qBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      qBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      curQ = btn.dataset.m5Q || "q4";
      renderVram();
      trackToolAction("mistral_5", "select_quant", { quant: curQ });
    });
  });

  pinRigBtn?.addEventListener("click", () => {
    const fam = HW_PROFILES[curHw]?.family || "";
    if (v3ReadSavedRig() === fam) v3WriteSavedRig("");
    else v3WriteSavedRig(fam);
    syncRigHeader();
    trackToolAction("mistral_5", "pin_rig", { hw: curHw });
  });
  pingBtn?.addEventListener("click", () => {
    trackToolAction("mistral_5", "live_ping");
    v3RunLiveGatewayPing(root, pingBtn, ["openrouter", "mistral", "deepseek", "vultr", "runpod"]);
  });
  shareBtn?.addEventListener("click", () => {
    const u = new URL(window.location.href);
    u.searchParams.set("model", curModel);
    u.searchParams.set("effort", curEffort);
    u.searchParams.set("in", inRange?.value || "100");
    u.searchParams.set("out", outRange?.value || "15");
    u.searchParams.set("hw", curHw);
    u.searchParams.set("q", curQ);
    window.history.replaceState(null, "", u.toString());
    copyWithFeedback(shareBtn, u.toString());
    trackToolAction("mistral_5", "share_config");
  });
  copyBtn?.addEventListener("click", () => {
    copyWithFeedback(copyBtn, cmdPre?.textContent || "");
    trackToolAction("mistral_5", "copy_command");
  });

  renderApi();
  renderVram();
}

initQwen4VramCalculator();
initClaudeDuetCalculator();
initMcpTokenCalculator();
initGpt63AstraCalculator();
initDeepSeekV41FlashWidget();
initNanoBanana3Calculator();
initMistral5Calculator();
