import { mountUpstreamStatusStrip } from "./upstream-status.js";
import { estimate, rates } from "./seedance-cost.js";

const zh = document.documentElement.lang.startsWith("zh");
const t = (en, cn) => zh ? cn : en;
const $ = (selector) => document.querySelector(selector);
const form = $("#sd-form");
const fields = form.elements;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const usd = (cost) => money.format(Number(cost.toPrecision(15)));
const display = (id, value) => { $("#sd-" + id).textContent = value; };
const versions = ["2.6", "2.5"];

function render() {
  const version = fields.version.value;
  const video = fields.mode.value === "video";
  const low = fields.resolution.querySelector('[value="480p"]');
  low.disabled = version === "2.6";
  if (low.disabled && low.selected) fields.resolution.value = "720p";
  $("#sd-reference-field").hidden = !video;
  fields.reference.disabled = !video;
  display("time", fields.duration.value + t(" s", " 秒"));
  for (const btn of form.querySelectorAll("[data-count]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.count === fields.clips.value));
  }
  const invalid = [...form.querySelectorAll("input[type=number]")].find(el => !el.disabled && !el.validity.valid);
  $("#sd-error").hidden = !invalid;
  $("#sd-result").hidden = !!invalid;
  $("#sd-share").disabled = !!invalid;
  for (const link of document.querySelectorAll("[data-lang]")) {
    link.hash = invalid ? "" : new URLSearchParams(new FormData(form)).toString();
  }
  if (invalid) {
    display("summary", t("Check inputs", "请检查输入"));
    display("error", invalid.dataset.error);
    return;
  }
  const settings = {
    version, resolution: fields.resolution.value, aspect: fields.aspect.value,
    duration: Number(fields.duration.value), reference: video ? Number(fields.reference.value) : 0,
    clips: Number(fields.clips.value), retries: Number(fields.retries.value),
  };
  const result = estimate(settings);
  const { width, height, seconds, tokens, requests, run, perClip, total, rate } = result;
  display("summary", t("Batch", "总预算") + " " + usd(total) + " ↓");
  display("total", usd(total));
  display("calls", t(requests + (requests === 1 ? " paid run" : " paid runs"), requests + " 次付费生成"));
  display("run", usd(run));
  display("clip", usd(perClip));
  display("second", usd(run / settings.duration));
  display("pixels", width + " × " + height);
  display("billable", (video ? settings.reference + " + " + settings.duration + " = " : "") + seconds + t(" s", " 秒"));
  display("tokens", tokens.toLocaleString("en-US", { maximumFractionDigits: 5 }));
  display("rate", "$" + rate.toFixed(4));
  display("math", t("Batch", "总预算") + " ≈ $" + run.toFixed(6).replace(/0+$/, "").replace(/\.$/, "") +
    " × " + (settings.retries + 1) + t(settings.retries ? " runs × " : " run × ", " 次 × ") +
    settings.clips + t(settings.clips === 1 ? " clip" : " clips", " 条"));
  const costs = versions.map(v => rates[v][settings.resolution] ? estimate({ ...settings, version: v }).total : 0);
  versions.forEach((v, i) => {
    const row = $("#sd-v" + i);
    row.classList.toggle("selected", v === version);
    row.querySelector("i").style.width = (100 * costs[i] / Math.max(...costs)) + "%";
    row.querySelector("strong").textContent = costs[i] ? usd(costs[i]) : t("No 480p", "无 480p");
  });
}

function restore() {
  fields.reference.disabled = false;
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
