import { bindAffiliateLinks, trackToolAction } from "./affiliate-config.js";
import { glmPlans, aliPlans, introEnd, monthlyCost, glmQuota, aliQuota, roundMoney } from "./coding-plan-math.js";

const $ = id => document.getElementById(id);
const number = id => $(id).value === "" ? null : $(id).valueAsNumber;
const fmt = n => n.toLocaleString("zh-CN", { maximumFractionDigits: 3 });
const yuan = n => "¥" + roundMoney(n).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const track = (action, extra) => trackToolAction("zh_coding_plan_calc", action, extra);
const warn = message => '<p class="cp-warn">' + message + '</p>';
const selected = id => $(id).selectedOptions[0].textContent;
const isGLM = () => $("model").value === "glm";
const toolReady = () => $("tool").value !== "windsurf" && ($("tool").value !== "cursor" || $("cursor-ok").checked);
const modelId = () => isGLM() ? "glm-5.4" : "deepseek-flash";
const aliId = () => isGLM() ? "glm-5.4" : "deepseek-v4.1-flash-1214";
const prices = { ds: "DeepSeek 按量", glm: "智谱按量" };
let bill = false;
let recorded = false;

function promotion(key, placement, label) {
  return '<a class="pa-btn-dark" href="#" data-aff-provider="' + key + '" data-aff-placement="zh_plan_' +
    placement + '" rel="sponsored nofollow noopener">' + label + ' · 推广 ↗</a>';
}

function fieldsValid(root) {
  return [...root.querySelectorAll("input")].every(input => input.closest("[hidden]") || input.validity.valid);
}

function usage() {
  const days = number("days");
  const sampleDays = bill ? number("sample") : days;
  const count = number("calls") * number("runs") * days;
  const input = bill ? number("total") : number("ctx") * 1000 * count;
  const cached = bill ? number("cached") : input * number("hit") / 100;
  const output = bill ? number("generated") : number("out") * count;
  if (!fieldsValid($("quick").parentElement)) return "请填完整用量，天数为 1–31，百分比为 0–100。";
  if (sampleDays > days) return "统计天数不能超过每月计划使用日。";
  if (input < cached) return "缓存命中量不能超过总输入。";
  if (!input && !output) return "请输入非零的账单用量。";
  return monthlyCost({ model: $("model").value, input, cached, output, days, sampleDays, peak: number("peak") });
}

function meter(label, used, limit) {
  if (used == null) return '<p>' + label + '用量待确认</p>';
  const gap = limit - used;
  const exceeded = gap < -1e-9;
  return '<div class="cp-line ' + (exceeded ? "cp-warn" : "") + '"><div class="cp-row"><b>' + label +
    '</b><span>' + fmt(used) + ' / ' + fmt(limit) + ' 分 · ' + (exceeded ? "差 " : "余 ") +
    fmt(Math.abs(gap)) + '</span></div><progress aria-label="' + label + '" value="' +
    Math.min(used, limit) + '" max="' + limit + '"></progress></div>';
}

function glmOption(valid) {
  const box = $("meters");
  if (!valid && !bill) {
    box.innerHTML = warn("先补全每次请求的用量。");
    return;
  }
  const input = number("ctx") * 1000;
  const q = glmQuota(bill ? { points5: number("g5"), points7: number("g7") } : {
    input, cached: input * number("hit") / 100, output: number("out"),
    requests5: number("r5"), requests7: number("r7"), peak5: number("p5"), peak7: number("p7"),
  });
  if (!fieldsValid($("glm")) || (q.window != null && q.week != null &&
    (q.window > q.week + 1e-9 || (!bill && number("r5") > number("r7"))))) {
    box.innerHTML = warn("请检查用量与月价。同一订阅周的请求数和积分都应至少覆盖这 5 小时。");
    return;
  }
  const check = glmPlans[$("tier").selectedIndex];
  const missing = q.window == null || q.week == null;
  const tight = q.window / check.window >= q.week / check.week ? "5 小时" : "每周";
  box.innerHTML = '<strong>' + check.name + (missing ? " · 还缺用量" :
    q.window > check.window + 1e-9 || q.week > check.week + 1e-9 ? " · 额度不足" : " · 两项均可覆盖") +
    '</strong>' + meter("5 小时", q.window, check.window) + meter("每周", q.week, check.week) +
    '<p>' + (bill ? "按实扣积分。" : "每次高峰 " + fmt(q.perRequest) + " 分，闲时 " + fmt(q.perRequest / 2) + " 分，未计 MCP。") +
    (missing ? "请补齐两项再选档。" : tight + "额度占用比例较高。") + '</p>';
  if (missing) return;
  // A month can overlap at most six subscription weeks. A week fits in 34 consecutive 5h blocks.
  if (!q.week || !q.window || (!bill && (number("r7") * 6 < number("runs") * number("calls") * number("days") ||
    number("r5") * 34 < number("r7")))) {
    box.innerHTML += warn("这组窗口数据不足以覆盖输入的用量。请填最忙的 5 小时和订阅周，暂不参与月费排序。");
    return;
  }
  const tiers = glmPlans.map((plan, index) => ({ ...plan, price: number("price" + index) }))
    .filter((_, index) => q.tier >= 0 && index >= q.tier).sort((a, b) => a.price - b.price);
  if (!tiers.length) {
    box.innerHTML += warn("Max 也无法覆盖两项用量，暂不建议单买套餐。");
    return;
  }
  const best = tiers[0];
  box.innerHTML += '<p>按当前月价，足额档位中最低的是 ' + best.name + '，' + yuan(best.price) + ' / 月。</p>';
  return { key: "glm", name: "智谱 " + best.name, price: best.price, first: best.price,
    detail: "5 小时余 " + fmt(Math.max(0, best.window - q.window)) + " 分，周余 " +
      fmt(Math.max(0, best.week - q.week)) + " 分。" + (bill ? "" : "按下方独立窗口估算，请核对。") };
}

function packName(plan) {
  return plan.name + (plan.packs ? " + " + plan.packs + " 包" : "");
}

function aliOption() {
  const box = $("forecast");
  const current = $("current").selectedIndex;
  const days = number("ali-days");
  const q = aliQuota({ current, days, spent: number("spent"), elapsed: number("elapsed"), eligible: $("intro").checked });
  if (!fieldsValid($("ali")) || (number("spent") != null && !q)) {
    box.innerHTML = warn("请核对实扣和使用天数，已用天数不能超过计划使用日。");
    return;
  }
  if (!q) {
    box.innerHTML = '<strong>用实际扣费预测，不猜积分倍率</strong><p>在百炼控制台找到本周期已扣 Credits 和实际使用天数。填写后可查看哪档够用、缺多少、加购还是升级更省。没有账单也可以先试算示例。</p>';
    return;
  }
  const gap = q.projected - aliPlans[current].limit;
  const best = q.best;
  box.innerHTML = '<strong>预计 ' + fmt(q.projected) + ' Credits / 月' +
    (gap > 0 ? ' · 缺 ' + fmt(gap) : ' · 可覆盖') + '</strong><p>' + selected("current") + ' 套餐内剩余 ' +
    fmt(q.left) + (q.remainingDays == null ? '，暂无消耗速度。' : '，约可再用 ' + fmt(q.remainingDays) + ' 个使用日。') +
    '</p>' + q.options.map(option =>
      '<div class="cp-row cp-line"><span>' + (option.enough ? packName(option) : option.name + ' + 5 包') +
      '</span><b>' + (option.enough ? (option.first < option.price ? '首月 ' + yuan(option.first) + ' · 续费 ' : '') +
      yuan(option.price) : '仍缺 ' + fmt(q.projected - option.capacity)) + '</b></div>').join("") +
    '<p>' + (best ? '整月最低为 ' + packName(best) + '，' + yuan(best.price) + '。' : '单次备齐五包仍不足，可核实分批加购。') +
    '按整月从头购买估算，不含已有用量包余额。中途升级以订单补差和补发额度为准。</p>';
  if (!$("same").checked || !best || !q.projected) return;
  if (days !== number("days")) {
    box.innerHTML += warn("请先将两个区域的每月使用日设为相同天数。");
    return;
  }
  return { key: "ali", name: "百炼 " + packName(best), first: best.first, price: best.price,
    detail: "预计余 " + fmt(best.capacity - q.projected) + " Credits。按实扣速度外推。" };
}

function compare(price, reference, label) {
  const diff = roundMoney(reference - price);
  return diff === 0 ? "与" + label + "持平" : "比" + label + (diff > 0 ? "省 " : "多 ") + yuan(Math.abs(diff));
}

function card(row, api) {
  const affiliate = row.key === "ali" ? promotion("aliyun_bailian", "result", "查看百炼") :
    row.key === "glm" ? promotion("zhipu_coding", "result", "查看智谱") : "";
  const months = '首月 ' + yuan(row.first) + ' · 同用量三个月 ' + yuan(row.first + 2 * row.price);
  return '<div class="cp-option"><div class="cp-row"><h3>' + row.name + '</h3><b>' + yuan(row.price) +
    '<small> / 月</small></b></div><p>' + (row.key === "api" ? "" : compare(row.price, api.price, "按量") + '。') +
    row.detail + '</p><p>' + months + '</p><div class="cp-actions">' + affiliate +
    '<button type="button" class="pa-btn-soft" data-config="' + row.key + '">查看配置 ↓</button></div></div>';
}

// Configure only confirmed client / plan pairs. A metered tester must never use subscription credentials.
function showConfig(key) {
  $("provider").value = key;
  const client = $("tool").value;
  const claude = client === "claudecode";
  const openCode = client === "opencode";
  const glm = isGLM();
  const docs = {
    api: glm ? "https://docs.bigmodel.cn/cn/guide/start/pricing" : "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/",
    ali: "https://help.aliyun.com/zh/model-studio/" + (claude ? "claude-code/" : client),
    glm: "https://docs.bigmodel.cn/cn/coding-plan/tool/" + (claude ? "claude" : "others"),
    ark: "https://docs.volcengine.com/docs/ark/coding-plan-personal-ai-other-tools?lang=zh",
    kimi: "https://www.kimi.com/code/docs/third-party-tools/claude-code.html",
    silicon: "https://cloud.siliconflow.cn/models",
    baidu: "https://cloud.baidu.com/product/wenxinworkshop",
    tencent: "https://cloud.tencent.com/act/pro/tokenplan",
  };
  if (client === "windsurf") docs.ali = "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview";
  const root = glm ? "https://open.bigmodel.cn/api/paas/v4" : "https://api.deepseek.com";
  const token = "https://token-plan.cn-beijing.maas.aliyuncs.com";
  const bigmodel = "https://open.bigmodel.cn/api";
  let endpoint, model, auth = "ANTHROPIC_AUTH_TOKEN", note, action = "";
  if (toolReady()) {
    if (key === "api") {
      model = modelId();
      if (!glm || !claude) endpoint = claude ? root + "/anthropic" : root;
      auth = "ANTHROPIC_API_KEY";
      note = "使用原厂按量密钥。首页检测走 OpenAI 兼容接口，发起推理可能计费。";
      if (!endpoint) note = "智谱的 Claude Code 订阅与标准 API 计费不同。请先核实账户扣费方式，不提供可能混用的模板。";
      action = '<a class="pa-btn-dark" href="/zh?baseUrl=' + encodeURIComponent(root) + '&amp;model=' + model + '">检测按量接口 ↗</a>';
    } else if (key === "ali") {
      model = aliId();
      endpoint = token + (claude ? "/apps/anthropic" : openCode ? "/apps/anthropic/v1" : "/compatible-mode/v1");
      note = "只用个人版 sk-sp- 专属密钥，在客户端内验证，再核对实扣 Credits。普通按量密钥不能抵扣此套餐。";
      action = promotion("aliyun_bailian", "setup", "查看百炼");
    } else if (key === "glm") {
      endpoint = bigmodel + (claude ? "/anthropic" : "/coding/paas/v4");
      model = "glm-5.4";
      note = "此模板使用 GLM-5.4，仅限智谱支持的客户端。使用后请核对两项积分。本站通用测试器不作为套餐验证工具。";
      action = promotion("zhipu_coding", "setup", "查看智谱");
    } else if (key === "ark") {
      endpoint = "https://ark.cn-beijing.volces.com/api/coding" + (claude ? "" : "/v3");
      model = "YOUR_ARK_MODEL_ID";
      note = "使用方舟 Coding Plan 专属密钥，把模型占位符换成套餐已开通的模型 ID。";
    } else if (key === "kimi" && claude) {
      endpoint = "https://api.kimi.com/coding/";
      auth = "ANTHROPIC_API_KEY";
      note = "使用 Kimi Code 专属凭证，在 Claude Code 中运行 /status 核对地址。";
    } else if (key === "silicon" && !claude) {
      endpoint = "https://api.siliconflow.cn/v1";
      model = "YOUR_MODEL_ID";
      note = "按量计费。请在模型列表复制完整模型 ID。";
      action = promotion("siliconflow", "setup", "查看模型");
    }
  }
  if (key === "kimi" && !claude) docs.kimi = "https://www.kimi.com/code/docs/";
  const protocol = claude || (openCode && key === "ali") ? "Anthropic" : "OpenAI 兼容";
  const name = key === "api" ? prices[$("model").value] : selected("provider");
  $("config-label").textContent = name + " · " + selected("tool") + (endpoint ? " · " + protocol : "");
  $("snippet").hidden = !endpoint;
  $("code").textContent = "";
  $("copy").textContent = "复制配置";
  if (endpoint) {
    if (claude) {
      const env = { ANTHROPIC_BASE_URL: endpoint, [auth]: "YOUR_API_KEY" };
      if (model) {
        env.ANTHROPIC_MODEL = model;
        for (const alias of ["HAIKU", "SONNET", "OPUS"]) env["ANTHROPIC_DEFAULT_" + alias + "_MODEL"] = model;
      }
      $("code").textContent = JSON.stringify({ env }, null, 2);
      note += " 合并到 ~/.claude/settings.json，清除冲突的环境变量。";
    } else if (openCode) {
      const provider = { npm: key === "ali" ? "@ai-sdk/anthropic" : "@ai-sdk/openai-compatible",
        options: { baseURL: endpoint, apiKey: "YOUR_API_KEY" }, models: { [model]: { name: model } } };
      $("code").textContent = JSON.stringify({ provider: { ["custom-" + key]: provider } }, null, 2);
      note += " 合并到 opencode.json，选择对应的自定义模型。";
    } else {
      $("code").textContent = "Base URL: " + endpoint + "\nAPI Key: YOUR_API_KEY\nModel: " + model;
      note += " 在客户端的 OpenAI 兼容设置中逐项填写。";
    }
    note += " 仅在本机替换占位符，勿提交含密钥的文件。";
  }
  $("config-note").textContent = note || "当前客户端与此产品的接入权限或配置尚未确认。请查阅该服务商说明。";
  $("actions").innerHTML = action + '<a href="' + docs[key] + '">官方说明 ↗</a>';
  bindAffiliateLinks($("actions"));
}

function refresh(userAction = false) {
  const glm = isGLM();
  const client = $("tool").value;
  $("quick").hidden = $("hit-label").hidden = $("windows").hidden = bill;
  $("bill").hidden = $("points").hidden = !bill;
  $("share").hidden = bill;
  $("cursor-note").hidden = client !== "cursor";
  $("glm").hidden = !glm;
  $("ds-peak").hidden = glm;
  $("offer").hidden = Date.now() >= introEnd;
  $("jump").href = glm ? "#glm" : "#ali";
  $("jump").textContent = glm ? "查智谱双限额 ↓" : "查百炼额度 ↓";
  $("rates").textContent = glm ?
    "每百万 Token 未命中输入、命中输入、输出分别为 ¥8、¥2、¥28。按量价不套用套餐积分折扣。" :
    "每百万 Token 高峰未命中输入、命中输入、输出分别为 ¥2、¥0.04、¥8。北京时间周一至周五 9–12、14–18 点为高峰，节假日和其他时间半价。按各时段用量结构相同估算。";
  document.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === (bill ? "bill" : "quick")));
  document.querySelectorAll("[data-runs]").forEach(b =>
    b.setAttribute("aria-pressed", b.dataset.runs === $("runs").value && b.dataset.ctx === $("ctx").value));
  const cost = usage();
  const valid = typeof cost !== "string";
  const ali = aliOption();
  const plan = glm && glmOption(valid);
  const api = { key: "api", name: prices[$("model").value], price: cost.price, first: cost.price,
    detail: valid ? "月输入 " + fmt(cost.input / 1e6) + "M，输出 " + fmt(cost.output / 1e6) + "M Token。" : "" };
  const options = [api, ali, plan].filter(Boolean).sort((a, b) => a.price - b.price);
  const best = options[0];
  const ready = valid && toolReady();
  const error = !valid ? cost : client === "cursor" ? "请先确认客户端已开通自定义 API 权限。" : "暂未核实该客户端的套餐支持范围，费用仅供参考。";
  const paid = number("paid");
  const headline = ready ? (options.length === 1 ? "按量估算 " : best.name + " 最低 ") + yuan(best.price) + " / 月" :
    valid ? "按量参考 " + yuan(api.price) + " / 月" : "请检查输入";
  $("mobile-result").textContent = headline + " ↓";
  let hint = "";
  if (!ready) hint = warn(error);
  else {
    if (paid != null) hint += "<p>" + compare(best.price, paid, "实际月费") + "。</p>";
    if (!ali) hint += '<p>百炼未计入。<a href="#ali">核对实扣和同模型用量 ↓</a></p>';
    if (glm && !plan) hint += '<p>智谱套餐未计入。<a href="#glm">查看双限额 ↓</a></p>';
  }
  $("summary").innerHTML = "<strong>" + headline + "</strong>" + hint;
  $("options").innerHTML = ready ? options.map(r => card(r, api)).join("") : "";
  if (ready && !ali && number("spent") == null) {
    const candidates = aliPlans.filter(plan => plan.price < best.price);
    const limit = candidates.at(-1);
    const condition = limit ?
      "若一个月不超过 " + fmt(limit.limit) + " Credits，" + limit.name + "（" + yuan(limit.price) + " / 月）可能更省。" :
      "当前最低月费不高于 Lite 的续费价 ¥39。";
    $("options").innerHTML += '<div class="cp-option"><h3>百炼 Token Plan · 待核对</h3><p>' + condition +
      '需用同模型账单验证。</p><div class="cp-actions">' +
      (limit ? promotion("aliyun_bailian", "reference_plan", "查看套餐") : "") + '<a href="#ali">填实扣算余量 ↓</a>' +
      '<button type="button" class="pa-btn-soft" data-config="ali">查看配置 ↓</button></div></div>';
  }
  bindAffiliateLinks($("options"));
  showConfig(ready ? best.key : "api");
  if (userAction && ready && !recorded) {
    recorded = true;
    track("result_view", { provider: best.key });
  }
}

function changeScope() {
  const scope = $("scope").value;
  document.querySelectorAll("[data-region]").forEach(tr => {
    tr.hidden = scope !== "all" && tr.dataset.region !== (scope === "cn_invoice" ? "cn" : "global");
  });
}

function openSetup(key, action) {
  showConfig(key);
  track(action, { provider: key });
  $("setup").focus({ preventScroll: true });
  $("setup").scrollIntoView({ block: "start" });
}

async function copy(button, value, action) {
  const label = button === $("copy") ? "复制配置" : "分享估算参数 ↗";
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = "已复制";
    track(action, { provider: $("provider").value });
  } catch {
    track(action + "_failed");
    if (button === $("copy")) {
      const range = document.createRange();
      range.selectNodeContents($("code"));
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      button.textContent = "请手动复制选中内容";
    } else {
      button.textContent = "请复制地址栏链接";
    }
  }
  setTimeout(() => { button.textContent = label; }, 2400);
}

const shared = ["runs", "ctx", "tool", "scope", "model", "days", "calls", "out", "hit", "peak", "r5", "p5", "r7", "p7", "tier"];
const query = new URLSearchParams(location.search);
for (const id of shared) {
  if (!query.has(id)) continue;
  const field = $(id);
  const old = field.value;
  field.value = query.get(id);
  if ((!field.value && field.id !== "r5" && field.id !== "r7") || !field.validity.valid) field.value = old;
}
if (query.has("runs") && !query.has("r5") && !query.has("r7")) {
  $("r5").value = "";
  $("r7").value = "";
}
$("ali-days").value = $("days").value;
$("share").addEventListener("click", () => {
  const url = new URL(location.pathname, location.origin);
  for (const id of shared) {
    if ($(id).validity.valid) url.searchParams.set(id, $(id).value);
  }
  history.replaceState(null, "", url);
  copy($("share"), url.toString(), "share_config");
});
$("copy").addEventListener("click", () => copy($("copy"), $("code").textContent, "copy_config"));
$("scope").addEventListener("change", changeScope);
$("provider").addEventListener("change", () => openSetup($("provider").value, "switch_config_tab"));
$("options").addEventListener("click", event => {
  const button = event.target.closest("[data-config]");
  if (button) openSetup(button.dataset.config, "view_config");
});

$("cp-form").addEventListener("submit", e => e.preventDefault());
$("cp-form").addEventListener("click", event => {
  const { mode, runs, ctx } = event.target.dataset;
  if (mode) {
    bill = mode === "bill";
    track("input_mode");
  } else if (runs) {
    $("runs").value = runs;
    $("ctx").value = ctx;
    $("calls").value = 1;
    $("r5").value = { 25: 15, 85: 60, 195: 150 }[runs];
    $("r7").value = Number(runs) * 5;
    track("preset_click");
  } else if (event.target.id === "example") {
    $("current").value = "Standard";
    $("elapsed").value = 10;
    $("spent").value = 40000;
    $("ali-days").value = 22;
    track("quota_example");
  } else return;
  $("same").checked = false;
  refresh(true);
});
$("cp-form").addEventListener("input", event => {
  const field = event.target.id;
  if (field === "model") {
    for (const id of ["paid", "total", "generated", "g5", "g7", "spent"]) $(id).value = "";
    $("cached").value = 0;
  }
  if (field === "days" && !$("spent").value) $("ali-days").value = $("days").value;
  if (!bill && ["runs", "calls"].includes(field)) {
    $("r5").value = "";
    $("r7").value = "";
  }
  if (!["same", "intro", "tier", "current", "paid", "tool", "cursor-ok", "price0", "price1", "price2"].includes(field)) {
    $("same").checked = false;
  }
  refresh(true);
});
$("cp-form").addEventListener("change", () => track("param_change"));
$("probe").addEventListener("click", async () => {
  track("live_ping");
  $("probe").disabled = true;
  $("latency").textContent = "测速中…";
  const origins = { 百炼: "token-plan.cn-beijing.maas.aliyuncs.com", 智谱: "open.bigmodel.cn", DeepSeek: "api.deepseek.com",
    硅基流动: "api.siliconflow.cn", Kimi: "api.kimi.com", OpenAI: "api.openai.com", Anthropic: "api.anthropic.com" };
  const results = await Promise.all(Object.entries(origins).map(async ([name, host]) => {
    const start = performance.now();
    try {
      await fetch("https://" + host + "/", { mode: "no-cors", cache: "no-store", credentials: "omit",
        referrerPolicy: "no-referrer", signal: AbortSignal.timeout(4000) });
      return name + " " + Math.round(performance.now() - start) + " ms";
    } catch {
      return name + " 未测得";
    }
  }));
  $("latency").textContent = "仅域名往返，不验证鉴权或推理。 " + results.join(" · ");
  $("probe").disabled = false;
});
bindAffiliateLinks(document);
changeScope();
refresh();
