import { mountUpstreamStatusStrip } from "./upstream-status.js";
import { compareFlash, estimate, rates } from "./seedance-cost.js";

const zh = document.documentElement.lang.startsWith("zh");
const t = (en, cn) => zh ? cn : en;
const $ = (selector) => document.querySelector(selector);
const form = $("#sd-form");
const fields = form.elements;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const formatUSD = money.format;
const display = (id, value) => { $("#sd-" + id).textContent = value; };
const versions = [
  ["2.6", fields.retries, $("#sd-v0")],
  ["2.6-flash", fields.flashRetries, $("#sd-flash")],
  ["2.5", fields.retries25, $("#sd-v1")],
];

function showComparison(settings, standard, flash) {
  $("#sd-comparison").hidden = !flash;
  if (!flash) return;
  const { runs, firstHigher, savings } = compareFlash(settings, standard, flash);
  const amount = formatUSD(Math.abs(savings));
  const summary = $("#sd-savings");
  summary.classList.toggle("higher", savings < 0);
  summary.textContent = savings > 0
    ? t(`Flash saves ${amount} vs 2.6 on this batch`, `这批用 Flash 比 2.6 省 ${amount}`)
    : savings < 0
      ? t(`Flash costs ${amount} more than 2.6 on this batch`, `这批用 Flash 比 2.6 多花 ${amount}`)
      : t("Flash and 2.6 cost the same for this batch", "这批用 Flash 和 2.6 的费用相同");
  display("threshold", t(
    `If 2.6 takes ${runs} ${runs === 1 ? "run" : "runs"}, Flash costs more at ${firstHigher} runs (${firstHigher - 1} retries).`,
    `2.6 每条生成 ${runs} 次时，Flash 从第 ${firstHigher} 次生成（重试 ${firstHigher - 1} 次）起更贵。`
  ));
}

function render() {
  const version = fields.version.value;
  const video = fields.mode.value === "video";
  const isFlash = version === "2.6-flash";
  for (const option of fields.resolution.options) {
    option.disabled = !rates[version][option.value];
  }
  if (version === "2.6" && fields.resolution.value === "480p") fields.resolution.value = "720p";
  const resolution = fields.resolution.value;
  const blocked = video || !rates["2.6-flash"][resolution];
  $('[name="version"][value="2.6-flash"]').disabled = blocked && !isFlash;
  $('[name="mode"][value="video"]').disabled = isFlash && !video;
  $("#sd-limit").hidden = !blocked && !isFlash;
  for (const [v, input] of versions) {
    input.disabled = !rates[v][resolution]?.[Number(video)];
  }
  $("#sd-reference-field").hidden = !video;
  fields.reference.disabled = !video;
  display("time", fields.duration.value + t(" s", " 秒"));
  for (const btn of form.querySelectorAll("[data-count]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.count === fields.clips.value));
  }
  const invalid = isFlash && blocked ? $("#sd-limit") :
    [...form.querySelectorAll("input[type=number]")].find(el => !el.disabled && !el.validity.valid);
  $("#sd-error").hidden = !invalid;
  $("#sd-result").hidden = !!invalid;
  $("#sd-share").disabled = !!invalid;
  for (const link of document.querySelectorAll("[data-lang]")) {
    link.hash = invalid ? "" : new URLSearchParams(new FormData(form)).toString();
  }
  if (invalid) {
    display("summary", t("Check inputs", "请检查输入"));
    display("error", invalid.dataset.error || invalid.textContent);
    return;
  }
  const settings = {
    resolution, aspect: fields.aspect.value,
    duration: Number(fields.duration.value), reference: video ? Number(fields.reference.value) : 0,
    clips: Number(fields.clips.value),
  };
  const results = versions.map(([v, input]) => estimate({ ...settings, version: v, retries: Number(input.value) }));
  const index = versions.findIndex(([v]) => v === version);
  const result = results[index];
  const { width, height, seconds, tokens, requests, run, rate } = result;
  display("summary", t("Batch", "总预算") + " " + formatUSD(result.usd.total) + " ↓");
  display("total", formatUSD(result.usd.total));
  display("calls", t(requests + (requests === 1 ? " paid run" : " paid runs"), requests + " 次付费生成"));
  display("run", formatUSD(result.usd.run));
  display("clip", formatUSD(result.usd.perClip));
  display("second", formatUSD(result.usd.second));
  display("pixels", width + " × " + height);
  display("billable", (video ? settings.reference + " + " + settings.duration + " = " : "") + seconds + t(" s", " 秒"));
  display("tokens", tokens.toLocaleString("en-US", { maximumFractionDigits: 5 }));
  display("rate", "$" + rate.toFixed(4));
  const attempts = requests / settings.clips;
  display("math", (isFlash ? "2.6 Flash" : version) + " ≈ $" + run.toFixed(6).replace(/0+$/, "").replace(/\.$/, "") +
    " × " + attempts + t(attempts > 1 ? " runs × " : " run × ", " 次 × ") +
    settings.clips + t(settings.clips === 1 ? " clip" : " clips", " 条"));
  const max = Math.max(...results.map(r => r?.total || 0));
  versions.forEach(([v, , row], i) => {
    const cost = results[i];
    row.classList.toggle("selected", v === version);
    row.querySelector("i").style.width = (100 * (cost?.total || 0) / max) + "%";
    row.querySelector(".sd-per-clip").textContent = cost ? formatUSD(cost.usd.perClip) : "—";
    row.querySelector("strong").textContent = cost ? formatUSD(cost.usd.total) : t("N/A", "不适用");
  });
  showComparison(settings, results[0], results[1]);
}

function restore() {
  for (const input of form.querySelectorAll("input:disabled")) input.disabled = false;
  form.reset();
  const params = new URLSearchParams(location.hash.slice(1));
  for (const input of form.querySelectorAll("[name]")) {
    if (!params.has(input.name)) continue;
    const value = params.get(input.name);
    if (input.type === "radio") {
      if (value === input.value) input.checked = true;
    } else if (input.tagName === "SELECT") {
      if ([...input.options].some(opt => opt.value === value)) input.value = value;
    } else if (/^\d+(\.\d+)?$/.test(value)) {
      input.value = value;
      if (!input.validity.valid) input.value = input.defaultValue;
    }
  }
  // Old links applied a single retry count to both standard versions.
  if (!params.has("retries25") && !params.has("flashRetries")) fields.retries25.value = fields.retries.value;
  render();
}

form.addEventListener("input", render);
form.addEventListener("submit", event => event.preventDefault());
for (const btn of form.querySelectorAll("[data-count]")) {
  btn.addEventListener("click", () => {
    fields.clips.value = btn.dataset.count;
    render();
  });
}
$("#sd-reset").addEventListener("click", () => {
  history.replaceState(null, "", location.pathname + location.search);
  restore();
});
let timer;
$("#sd-share").addEventListener("click", async () => {
  const url = location.origin + location.pathname + $("[data-lang]").hash;
  try {
    await navigator.clipboard.writeText(url);
    display("copy", t("Copied", "已复制"));
    clearTimeout(timer);
    timer = setTimeout(() => display("copy", t("Copy link", "复制链接")), 1800);
  } catch {
    window.prompt(t("Copy your estimate link", "复制预算链接"), url);
  }
});
window.addEventListener("hashchange", () => {
  if (location.hash.includes("=")) restore();
});
restore();
mountUpstreamStatusStrip();
