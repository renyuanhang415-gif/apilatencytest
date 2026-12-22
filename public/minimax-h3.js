import { budget } from "./minimax-h3-budget.js";
import { mountUpstreamStatusStrip } from "./upstream-status.js";
import { trackToolAction } from "./affiliate-config.js";

const zh = document.documentElement.lang.startsWith("zh");
const t = (en, cn) => zh ? cn : en;
const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const gpus = all("[data-gpu]");
const presets = all("[data-profile]");
const controls = all("[data-h3] select");
const defaults = { gpu: "24", profile: "pruned", ram: "64", size: "864x480", frames: "124", reserve: "1" };
const sample = { ...defaults, size: "832x480", frames: "362", ram: "32" };
const fmt = (v) => v.toFixed(2);
const log = (action) => trackToolAction("minimax_h3_vram", action);
let state;
let shareTimer;

function status(result, capacity) {
  if (result.work + Number(state.reserve) >= capacity) return "reduce";
  if (result.low > capacity) return "over";
  if (result.high > capacity) return "tight";
  return "ok";
}

const labels = {
  reduce: t("Resize", "降规格"),
  over: t("Offload", "需卸载"),
  tight: t("Tight", "偏紧"),
  ok: t("In budget", "预算内")
};

function render() {
  const gpu = Number(state.gpu);
  const reserve = Number(state.reserve);
  const calc = (profile) => budget({ ...state, profile, reserve });
  const result = calc(state.profile);
  const level = status(result, gpu);
  const lowRam = result.host > Number(state.ram);
  const verdict = {
    reduce: t("Reduce clip size", "降低视频规格"),
    over: t("Plan for offload", "需卸载权重"),
    tight: t("Little headroom", "显存余量偏紧"),
    ok: t("Within GPU budget", "显存预算内")
  }[level];
  for (const btn of [...gpus, ...presets]) {
    const active = btn.dataset.gpu ? btn.dataset.gpu === state.gpu : btn.dataset.profile === state.profile;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
    if (btn.dataset.gpu) {
      const badge = btn.querySelector(".v3-hw-fit-dot");
      const fit = status(result, Number(btn.dataset.gpu));
      badge.dataset.fit = fit;
      badge.textContent = labels[fit];
    }
  }
  const hash = "#" + new URLSearchParams(state);
  for (const a of all("[data-lang]")) a.hash = hash;
  const bar = $("[data-h3]");
  bar.dataset.fit = level;
  $(".v3-rig-status").dataset.warn = String(lowRam || level !== "ok");
  $("#h3-summary").textContent = fmt(result.low) + "–" + fmt(result.high) + " GiB · " + verdict + (lowRam ? t(" · Check RAM", " · 注意内存") : "");
  $("#h3-range").textContent = fmt(result.low) + " – " + fmt(result.high) + " GiB";
  $("#h3-balance").textContent = (level === "over" || level === "reduce")
    ? t("Short by ≥ ", "至少差 ") + fmt(result.low - gpu) + " GiB"
    : level === "tight" ? t("Tight at ", "余量偏紧 · ") + gpu + " GiB"
    : fmt(gpu - result.high) + t(" GiB spare", " GiB 余量");
  const scale = Math.max(result.high, gpu);
  const parts = [result.weights, result.work, result.work, reserve];
  parts.forEach((n, i) => {
    $("#part-" + i).style.width = (n / scale * 100) + "%";
    $("#value-" + i).textContent = fmt(n);
  });
  $("#h3-limit").style.left = (gpu / scale * 100) + "%";
  $("#h3-limit").title = gpu + " GiB";
  $("#h3-host").textContent = fmt(result.host) + " / " + state.ram + " GiB";
  $("#h3-host").classList.toggle("h3-alert", lowRam);
  $("#h3-clip").textContent = result.count + t(" frames · ", " 帧 · ") + (result.count / 24).toFixed(2) + " s";
  $("#h3-download").textContent = fmt(result.bytes / 1e9) + " GB";
  $("#h3-ram-note").textContent = lowRam
    ? t("A full host copy exceeds this RAM budget. Use a lighter set or check paging and pinned memory before a long run.", "按完整缓存一套文件计算，系统内存预算不足。先试更轻的组合，或检查分页和锁页内存设置。")
    : t("The RAM budget includes one copy of all four files plus 6 GiB for the system and app.", "系统内存预算包含四个文件各一份，另给系统和应用预留 6 GiB。");
  $("#h3-advice").textContent = {
    reduce: t("Even the smaller sampler allowance and reserve use up the card. Try a shorter clip or smaller frame first.", "仅较小的采样工作区和预留就已占满显存。先缩短片长或降低分辨率。"),
    over: t("The smaller estimate exceeds VRAM. Stream part of the model from RAM, then check the host memory trace.", "较低档估算也超出显存。可让部分权重留在系统内存，按需调入，同时观察内存峰值。"),
    tight: t("The smaller sampler budget fits. Allow for offload if ComfyUI requests the larger one.", "较小的工作区可以放下。若 ComfyUI 申请较大的工作区，可能需要卸载部分权重。"),
    ok: t("Both sampling budgets fit on paper. Check the first run through video decode before queuing more clips.", "两档采样预算都在显存范围内。先让一条视频完成解码，确认峰值后再排队生成。")
  }[level];
  const lighter = presets.slice(0, presets.findIndex(b => b.dataset.profile === state.profile)).reverse().find(btn => {
    const alt = calc(btn.dataset.profile);
    return alt.high <= gpu && alt.host <= Number(state.ram);
  });
  const smallest = presets[0];
  const alternative = lighter || (level === "over" && state.profile !== smallest.dataset.profile ? smallest : null);
  const suggest = $("#h3-suggest");
  suggest.hidden = !alternative || (level === "ok" && !lowRam);
  if (!suggest.hidden) {
    suggest.textContent = (lighter ? t("Try ", "改试 ") : t("Compare ", "对比 ")) + alternative.dataset.label;
    suggest.onclick = () => alternative.click();
  }
  const files = all(".h3-files a");
  result.files.forEach((f, i) => {
    files[i].href = f.url;
    files[i].querySelector("code").textContent = f.name;
    files[i].querySelector("span").textContent = fmt(f.bytes / 1e9) + " GB ↗";
  });
  $("#h3-loader").hidden = !result.gguf;
  $("#h3-native").hidden = result.gguf;
  for (const ref of all("[data-test]")) {
    ref.hidden = !(state.profile === "pruned" && ref.dataset.test === state.size + "-" + state.frames);
  }
  $("#h3-no-test").hidden = Boolean($("[data-test]:not([hidden])"));
  clearTimeout(shareTimer);
  $("#h3-share span").textContent = t("Share setup", "分享配置");
}

function restore(input) {
  state = { ...defaults };
  if (gpus.some(b => b.dataset.gpu === input.gpu)) state.gpu = input.gpu;
  if (presets.some(b => b.dataset.profile === input.profile)) state.profile = input.profile;
  for (const select of controls) {
    const key = select.name;
    if ([...select.options].some(o => o.value === input[key])) state[key] = input[key];
    select.value = state[key];
  }
  render();
}

for (const btn of [...gpus, ...presets]) {
  btn.addEventListener("click", () => {
    if (btn.dataset.gpu) state.gpu = btn.dataset.gpu;
    else state.profile = btn.dataset.profile;
    render();
    log(btn.dataset.gpu ? "select_gpu" : "select_profile");
  });
}
for (const control of controls) {
  control.addEventListener("change", () => {
    state[control.name] = control.value;
    render();
    log("change_" + control.name);
  });
}
$("#h3-demo").addEventListener("click", () => { restore(sample); log("load_sample"); });
$("#h3-reset").addEventListener("click", () => restore(defaults));
$("#h3-share").addEventListener("click", async () => {
  const url = location.origin + location.pathname + $("[data-lang]").hash;
  try {
    await navigator.clipboard.writeText(url);
    $("#h3-share span").textContent = t("Link copied", "链接已复制");
    clearTimeout(shareTimer);
    shareTimer = setTimeout(() => { $("#h3-share span").textContent = t("Share setup", "分享配置"); }, 1800);
  } catch {
    window.prompt(t("Copy this link", "请复制链接"), url);
  }
  log("share_config");
});
const fromHash = () => restore(Object.fromEntries(new URLSearchParams(location.hash.slice(1))));
window.addEventListener("hashchange", () => {
  if (location.hash.includes("=")) fromHash();
});
fromHash();
mountUpstreamStatusStrip();
