import { trackToolAction } from "/affiliate-config.js";
import { mountUpstreamStatusStrip } from "/upstream-status.js";

const root = document.querySelector("[data-glimmer]");
const zh = document.documentElement.lang.startsWith("zh");
const t = (en, cn) => zh ? cn : en;
const el = (selector) => document.querySelector(selector);
const cards = [...root.querySelectorAll("[data-device]")];
const modes = [...root.querySelectorAll("[data-mode]")];
const memory = el("#memory");
const reserve = el("#reserve");
const context = el("#context");
const files = [...root.querySelectorAll("[data-file]")];
const gb = 1e9;
const gib = 2 ** 30;
const levels = [4, 8, 16, 32, 64, 128, 256, 512, 1024];
const fmt = (n) => n.toFixed(2);
const ctxLabel = (k) => k === 1024 ? "1M" : k + "K";
const log = (action) => trackToolAction("muse_glimmer_15", action);
let mac = false;
let mode = "text";

// FP16 K and V, 2 heads of width 128. The local layers stop growing at 2,048 tokens.
function cacheGiB(k) {
  const tokens = k * 1024;
  return (13 * tokens + 39 * Math.min(tokens, 2048)) * 2 * 2 * 128 * 2 / gib;
}

function render() {
  const capacity = Number(memory.value);
  const overhead = Number(reserve.value);
  const k = levels[Number(context.value)];
  const vision = mode === "vision" || mode === "both";
  const draft = mode === "draft" || mode === "both";
  const enabled = [true, vision, draft];
  const sizes = files.map((row, i) => {
    row.hidden = !enabled[i];
    return enabled[i] ? Number(row.dataset.bytes) : 0;
  });
  const bytes = sizes.reduce((sum, n) => sum + n, 0);
  const weights = bytes / gib;
  const kv = cacheGiB(k);
  const total = weights + overhead + kv;
  const free = capacity - total;
  const fit = free >= 0;
  const tight = fit && free < 0.5;
  const maxIdx = levels.findLastIndex((n) => weights + overhead + cacheGiB(n) <= capacity);
  const need = t("Over", "不足");
  const ok = t("Fits", "可用");
  for (const btn of cards) {
    const isMac = btn.dataset.device === "mac";
    const limit = Number(btn.dataset.capacity);
    const active = capacity === limit && mac === isMac;
    const available = limit - weights - kv - (isMac === mac ? overhead : isMac ? 4 : 1);
    const tag = btn.querySelector(".v3-hw-fit-dot");
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active);
    tag.classList.toggle("is-oom", available < 0);
    tag.classList.toggle("mg-tight", available >= 0 && available < 0.5);
    tag.textContent = available < 0 ? need : available < 0.5 ? t("Tight", "紧张") : ok;
  }
  for (const btn of modes) {
    btn.classList.toggle("is-active", btn.dataset.mode === mode);
    btn.setAttribute("aria-pressed", btn.dataset.mode === mode);
  }
  el("[data-cap-label]").textContent = mac ? t("Unified memory", "统一内存") : t("Graphics memory", "显存容量");
  el("[data-memory]").textContent = capacity + " GiB";
  el("[data-reserve]").textContent = overhead + " GiB";
  el("[data-context]").textContent = ctxLabel(k);
  context.setAttribute("aria-valuetext", k * 1024 + " tokens");
  const status = !fit ? t("Over budget", "容量不足") : tight ? t("Tight fit", "余量较小") : t("Fits", "预计可用");
  el("[data-summary]").parentElement.dataset.status = !fit ? "over" : tight ? "tight" : "ok";
  el("[data-summary]").textContent = (mac ? "Mac" : "GPU") + " · " + capacity + " GiB · " + ctxLabel(k) + " · " + status;
  el("[data-gauge]").className = "p3-gauge-panel " + (!fit ? "is-oom" : tight ? "mg-tight" : "is-ok");
  el("[data-total]").textContent = t("Estimated memory", "预计占用") + " " + fmt(total) + "\u00a0/\u00a0" + capacity + "\u00a0GiB";
  el("[data-balance]").textContent = (fit ? t("Free ", "剩余 ") : t("Short by ", "还差 ")) + fmt(Math.abs(free)) + " GiB";
  const parts = [sizes[0] / gib, weights - sizes[0] / gib, kv, overhead];
  let left = capacity;
  root.querySelectorAll("[data-part]").forEach((node, i) => {
    const size = parts[i];
    const width = Math.min(left, size);
    node.style.width = (100 * width / Math.max(total, capacity)) + "%";
    left -= width;
    el('[data-size="' + i + '"]').textContent = fmt(size);
  });
  el("[data-excess]").style.width = (100 * Math.max(0, -free) / total) + "%";
  el("[data-max]").textContent = maxIdx < 0 ? t("None", "无可用档位") : ctxLabel(levels[maxIdx]);
  el("[data-kv]").textContent = fmt(kv) + " GiB";
  el("[data-download]").textContent = (bytes / gb).toFixed(2) + " GB";
  const advice = maxIdx < 0
    ? (mode !== "text" && sizes[0] / gib + overhead + cacheGiB(4) <= capacity
        ? t("Turn off the extras and try a shorter context.", "关闭附加组件，再试较短的上下文。")
        : mac ? t("Even 4K exceeds this Mac’s memory budget. Try a smaller model or more unified memory.", "4K 也超出这台 Mac 的统一内存预算。建议换用更小的模型或更大内存的设备。")
        : t("Even 4K exceeds this budget. Offload layers to system RAM or use a larger device.", "4K 也超出预算。可将部分模型层放入系统内存，或换用更大容量的设备。"))
    : !fit ? t("Reduce the context to fit this budget.", "缩短上下文可以降低显存占用。")
    : tight ? t("Less than 0.5 GiB left. Allow more headroom before loading.", "余量低于 0.5 GiB，建议为运行时多留一些空间。")
    : t("Single session, FP16 cache. Actual use varies with the runtime.", "单会话、FP16 缓存估算，实际占用随运行环境变化。");
  el("[data-advice]").textContent = advice;
  el("[data-auto]").hidden = maxIdx < 0 || maxIdx === Number(context.value);
  el("[data-auto]").value = maxIdx;
  el("[data-auto]").textContent = t("Set ", "切换到 ") + (maxIdx >= 0 ? ctxLabel(levels[maxIdx]) : "");
  el("[data-vision-note]").hidden = !vision;
  el("[data-draft-note]").hidden = !draft;
  el("[data-over-note]").hidden = fit;
  const [model, image, assistant] = files.map((row) => row.dataset.file);
  el("[data-command]").textContent = [
    "llama-server -m " + model,
    vision && "--mmproj " + image,
    draft && "-md " + assistant + " --spec-type draft-dflash2 --spec-draft-n-max 15",
    "--jinja -np 1 -ctk f16 -ctv f16 -c " + (k * 1024) + " --port 8080",
  ].filter(Boolean).join(" ");
  const hash = new URLSearchParams({ device: mac ? "mac" : "gpu", mem: capacity, mode, ctx: k, reserve: overhead });
  document.querySelectorAll("[data-lang]").forEach((link) => { link.hash = hash.toString(); });
}

function selectDevice(isMac, size) {
  if (mac !== isMac) reserve.value = isMac ? 4 : 1;
  mac = isMac;
  memory.value = size;
}

cards.forEach((btn) => btn.addEventListener("click", () => {
  selectDevice(btn.dataset.device === "mac", btn.dataset.capacity);
  render();
  log("select_hw");
}));
modes.forEach((btn) => btn.addEventListener("click", () => {
  mode = btn.dataset.mode;
  render();
  log("select_mode");
}));
for (const input of [memory, reserve, context]) {
  input.addEventListener("input", render);
  input.addEventListener("change", () => log("param_change"));
}
el("[data-auto]").addEventListener("click", (e) => {
  context.value = e.currentTarget.value;
  render();
  log("set_max_context");
});
el("[data-demo]").addEventListener("click", () => {
  selectDevice(false, 24);
  reserve.value = 1;
  mode = "both";
  context.value = 5;
  render();
  log("sample");
});
files.forEach((row) => row.addEventListener("click", () => log("open_file")));

function copy(button, getValue, action) {
  const original = button.textContent;
  let timer;
  button.addEventListener("click", async () => {
    const value = getValue();
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = t("Copied", "已复制");
      clearTimeout(timer);
      timer = setTimeout(() => { button.textContent = original; }, 1800);
      log(action);
    } catch {
      window.prompt(t("Copy this text", "请复制以下内容"), value);
    }
  });
}
copy(el("[data-copy]"), () => el("[data-command]").textContent, "copy_command");
copy(el("[data-share]"), () => location.origin + location.pathname + el("[data-lang]").hash, "share_config");

function restore() {
  const hash = new URLSearchParams(location.hash.slice(1));
  const isMac = hash.get("device") === "mac";
  selectDevice(isMac, hash.get("mem") || 24);
  reserve.value = hash.get("reserve") || (isMac ? 4 : 1);
  mode = modes.find((btn) => btn.dataset.mode === hash.get("mode"))?.dataset.mode || "text";
  const idx = levels.indexOf(Number(hash.get("ctx")));
  context.value = idx < 0 ? 3 : idx;
  render();
}
restore();
window.addEventListener("hashchange", restore);
mountUpstreamStatusStrip();
