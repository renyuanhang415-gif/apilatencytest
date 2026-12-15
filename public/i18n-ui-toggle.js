/* ==========================================================================
   Zero-URL-Bloat In-Page Chinese UI Localization for English Long-Tail Pages
   - Preserves 100% pure English HTML for Googlebot (zero crawl-budget dilution)
   - Activates automatically when a user navigates from /zh/* or clicks "中文"
   - Reversibly translates nav, brand strip, H1, H2, table headers, KPIs & buttons
   ========================================================================== */

const EN_TO_ZH_NAV_HREF = {
  "/": "/zh",
  "/load-test": "/zh/load-test",
  "/pricing": "/zh/pricing",
  "/leaderboard": "/zh/leaderboard",
  "/contact": "/zh/contact",
  "/mcp-inspector": "/zh/mcp-inspector",
  "/tools/claude-code-router": "/zh/tools/claude-code-router",
  "/calculators/claude-code-pricing": "/zh/calculators/claude-code-pricing",
  "/calculators/ai-coding-plan-calculator": "/zh/calculators/ai-coding-plan-calculator",
  "/free-llm-api": "/zh/free-llm-api",
  "/directory/llm-gateways": "/zh/directory/llm-gateways",
  "/calculators/qwen-4-vram-calculator": "/zh/calculators/qwen-4-vram-calculator",
  "/guides/openai-api-base-url": "/zh/guides/openai-api-base-url",
  "/models/gpt-6-3-astra": "/zh/models/gpt-6-3-astra",
};

const EXACT_PHRASE_MAP = {
  // Brand & Topbar
  "Developer Benchmark & Price Radar": "大模型接口测速与渠道比价台",
  "API Tester": "接口测速",
  "MCP Inspector": "MCP 检测",
  "Claude Code": "Claude Code",
  "Free APIs": "免费 API",
  "Gateways": "API 网关",
  "Model Pricing": "模型比价",
  "Calculators": "成本/显存计算",
  "Contact": "联系我们",

  // Brand Substrip Chips
  "Load Benchmark": "并发压测",
  "Compatible Checker": "兼容性检测",
  "Base URL List": "Base URL 速查",
  "SSE Stream Fix": "流式卡顿排障",
  "5-Step Test Guide": "5 步验收指南",
  "TTFT Stream Test": "TTFT 首字测速",
  "Free LLM APIs": "免费 API 导航",
  "Claude Code Router": "Claude Code 路由",
  "Claude Code Pricing": "Claude Code 算账",
  "Claude Code Cost": "Claude Code 算账",
  "LLM Gateways": "API 网关选型",
  "Qwen 4 VRAM": "Qwen 4 显存计算",
  "Qwen 4 API": "Qwen 4 比价",
  "OpenAI Status": "OpenAI 状态",
  "Gemini Status": "Gemini 状态",
  "Coding Plans": "编程套餐对比",

  // Upstream Status Bar
  "Upstream Status": "官方上游状态",
  "Operational": "正常",
  "Degraded": "波动",
  "Major Outage": "故障",
  "Updated live": "实时探测",

  // 19 Long-Tail Page H1s
  "OpenAI Compatible API Test and Live Endpoint Checker": "OpenAI 兼容 API 接口协议与流式连通在线检测",
  "OpenAI API Latency Test and Streaming Speed Benchmark": "OpenAI API 响应延迟与 SSE 流式吐字速度基准测试",
  "OpenAI API Validator and Key Connector Test": "OpenAI API Key 连通性校验与 HTTP 报错诊断工具",
  "TTFT Test for OpenAI and Streaming LLM APIs": "大模型 API 首字延迟（TTFT）与流式响应在线测试",
  "API Relay Test and LLM Gateway Quality Checker": "大模型 API 中转网关质量检测与降级防坑审计台",
  "How to Test OpenAI Compatible API Endpoints Before Production": "上线前如何完整测试 OpenAI 兼容 API 接口（5 层协议工作台）",
  "OpenAI Streaming Not Working: Debug SSE Buffering and TTFT": "OpenAI 流式输出卡住或不工作：SSE 反代缓冲与 TTFT 排障工作台",
  "Gemini API Status and Live Latency Check": "Google Gemini API 实时服务状态与首字延迟监控",
  "OpenAI API Status and Real-Time TTFT Monitor": "OpenAI API 实时服务状态与 /v1 流式 TTFT 监控",
  "OpenRouter Status and Upstream Provider Error Checker": "OpenRouter 实时状态监控与上游子渠道 429/502 故障排查",
  "Qwen 4 API Pricing, Benchmarks, and Cheapest Providers": "Qwen 4 API 多渠道价格对比、性能基准与低成本接入指南",
  "GLM 6 API Pricing, Free Tiers, and Gateway Benchmarks": "智谱 GLM 6 API 价格对比、免费额度与全球网关延迟实测",
  "Claude Fable 5.1 Free Tiers, API Pricing, and Cloud Gateways": "Claude Fable 5.1 免费试用金渠道、API 价格与云网关对比",
  "Claude Sonnet 5 vs Opus 4.8 API Pricing and Coding Benchmark": "Claude Sonnet 5 vs Opus 4.8 API 成本测算与编程速度对比",
  "Fable 5.1 vs Opus 5.5 Benchmark, Latency, and API Cost": "Claude Fable 5.1 vs Opus 5.5 编程基准、延迟与 Token 账单对比",
  "OpenRouter Alternatives Compared: Fees, Zero Retention & TTFT": "OpenRouter 替代方案横评：0% 充值手续费、零数据留存与 TTFT 对比",
  "AI Coding Cost Comparison: Cursor vs Claude Code vs API Keys": "AI 编程工具成本对比计算器：Cursor vs Claude Code vs 按量 API",
  "Claude Duet Pricing Calculator: 5-Hour Limits, Max vs Ultra Fit": "Claude Duet 额度与价格计算器：5 小时共享限额与 Max / Ultra 选型",
  "MCP Token Calculator: Audit Tool Schema Bloat & MCPFS Savings": "MCP 工具 Token 消耗计算器：Schema 上下文膨胀审计与精简工具",

  // Common H2 Headings Across Long-Tail Pages
  "FAQ": "常见问题解答",
  "Frequently Asked Questions": "常见问题解答",
  "OpenAI-Compatible Endpoint Testing FAQ": "OpenAI 兼容接口测试常见问题",
  "OpenAI Streaming & SSE Troubleshooting FAQ": "SSE 流式传输排障常见问题",
  "Pass vs Fail Criteria for OpenAI-Compatible Endpoints": "OpenAI 兼容接口 5 层协议通过与失败判定标准",
  "Six-Step Checklist to Test OpenAI Compatible API Gateways": "切换大模型网关前的 6 步上线核查清单",
  'Why "OpenAI-Compatible" Claims Need Verification': "为什么标称「兼容 OpenAI」的接口仍需逐层实测？",
  "Symptom-to-Fix Reference Table for OpenAI Streaming Bugs": "OpenAI 流式故障现象与服务端修复配置对照表",
  "How to Tell Upstream Failures Apart from Proxy Buffering": "10 秒区分「上游网关故障」与「自有反向代理缓冲」",
  "Six-Step Workflow to Debug Streaming End to End": "端到端排查流式输出卡顿的 6 个步骤",
  "What an OpenAI Compatible API Test Verifies": "OpenAI 兼容接口测试具体校验哪些指标？",
  "OpenAI Compatibility Protocol Matrix": "OpenAI 协议兼容矩阵对照表",
  "When to Test OpenAI-Compatible Gateways": "哪些场景下必须重测兼容网关？",
  "Related API Testing Tools": "相关 API 专项检测工具",
  "What This OpenAI API Latency Test Measures": "本项延迟测试拆解了哪些核心耗时？",
  "Production LLM Latency and Throughput Benchmarks": "生产环境大模型 TTFT 与吐字速度合格基准",
  "Why Is My OpenAI API Slow? Four Common Bottlenecks": "为什么 API 响应慢？四类常见性能瓶颈定位",
  "What This OpenAI API Validator Checks": "API 连通性校验器检查哪些项目？",
  "HTTP Error Code Troubleshooting Reference": "常见 HTTP 状态码报错速查与修复方案",
  "OpenAI API Validator vs Latency Benchmark": "连通性快速校验 vs 完整流式延迟基准",
  "What Does TTFT Mean and How Is It Measured?": "什么是首字延迟（TTFT）？如何准确测量？",
  "TTFT vs TPOT vs Total Latency vs Tokens per Second": "TTFT、TPOT、总耗时与每秒 Token 数指标区分",
  "How to Lower OpenAI TTFT in Production": "生产环境降低首字延迟（TTFT）的实用方法",
  "Why Run an API Relay Test Before Topping Up Credits": "为什么充值中转站前必须先跑一轮网关质量审计？",
  "Common LLM Gateway Risk Signals Caught by This Test": "本工具可识别的典型中转网关暗病与降级信号",
  "How to Evaluate Gateways Alongside Pricing and Leaderboards": "如何结合价格表与延迟榜单综合评估网关？",
  "Outage Isolation & Failover Playbook": "故障隔离与多云自动容灾切换手册",
  "Related Live Monitors & Cost Benchmarks": "相关实时状态监控与成本计算工具",
  "Variant & Access Tier Reference": "模型版本规格与正规接入渠道对照",
  "Token Economics & Legitimate Free Access": "Token 计费拆解与正规免费试用额度获取",
  "Explore More Model Pricing & Gateway Comparisons": "更多模型价格对比与网关评测",
  "Agent Velocity, Prompt Caching & Cloud Routing": "Agent 循环耗时、提示词缓存折扣与云路由",
  "More Model Showdowns & Cost Calculators": "更多模型横评与成本计算器",
  "Zero Data Retention (ZDR) & Enterprise Billing Comparison": "零数据留存（ZDR）与企业计费合规对比",
  "Hidden Meta-Proxy Costs & 10-Minute Cutover Steps": "聚合代理隐藏溢价拆解与 10 分钟平滑迁移步骤",
  "Related Status Monitors, Base URLs & Cost Calculators": "相关状态监控、Base URL 速查与计算器",
  "Late-2026 AI Coding Subscription vs BYOK Reference Matrix": "2026 主流 AI 编程订阅套餐 vs BYOK 按量 API 对照表",
  "Subscription Arbitrage & Overage Guardrails": "套餐额度套利空间与防超支护栏",
  "Related Model Showdowns & Live Latency Benchmarks": "相关模型对比与实时测速工具",

  // Common Table Column Headers (<th>)
  "Protocol Check": "协议检查项",
  "Expected OpenAI Behavior": "标准 OpenAI 期望表现",
  "Common Gateway Failure": "第三方网关常见翻车表现",
  "Workload Type": "业务场景类型",
  "Target Streaming TTFT": "目标首字延迟 (TTFT)",
  "Target Output Speed": "目标吐字速度",
  "User Experience Impact": "实际用户体验体感",
  "Status Code": "HTTP 状态码",
  "Typical Meaning": "典型故障含义",
  "Fastest Fix": "最快排查修复办法",
  "Metric": "性能指标",
  "Definition": "计算定义",
  "Primary Bottleneck": "主要受限瓶颈",
  "Healthy Chat Range": "流畅交互参考区间",
  "Risk Signal": "异常风险信号",
  "What Happens Under the Hood": "网关底层真实情况",
  "How This Relay Test Catches It": "本工具如何识别拦截",
  "Protocol Test Layer": "协议测试层级",
  "Status": "达标要求",
  "Healthy Passing Signal": "正常通过信号",
  "Red-Flag Failure Mode": "高危异常特征",
  "Observed Failure Symptom": "报错或卡顿现象",
  "Layer": "故障位置",
  "Underlying Root Cause": "底层根因",
  "Exact Engineering Fix": "工程修复配置",
  "Endpoint & Base URL": "接入节点与 Base URL",
  "Markup / Credits": "平台加价 / 赠金",
  "Privacy / ZDR": "隐私与零留存 (ZDR)",
  "7-Day Continuity": "7 日连通稳定性",
  "TTFT · Speed": "首字延迟 · 速度",
  "Detail": "详情",
  "Gateway & Free Quota": "网关渠道与免费额度",
  "Input / 1M": "输入 / 百万 Token",
  "Output / 1M": "输出 / 百万 Token",
  "Fee & ZDR": "手续费与零留存",
  "Landed Bill": "预估落地月费",
  "Variant / Access Path": "模型版本 / 接入路径",
  "License / Credit": "开源协议 / 赠金",
  "Context": "上下文窗口",
  "List Rate (1M)": "官方单价 (1M)",
  "Recommended Host": "推荐托管平台",
  "Benchmark Dimension": "对比维度",
  "Gateway / Cloud": "网关 / 云平台",
  "Top-Up Fee": "充值手续费",
  "Zero Retention": "零数据留存",
  "Coding Plan / BYOK Stack": "编程订阅 / BYOK 组合",
  "Tier Quota & Billing Structure": "配额上限与计费模式",
  "Seats": "席位数",
  "Monthly Total": "预估月总价",
  "Routing Pattern": "路由接入模式",
  "Representative Gateways": "代表网关 / 云平台",
  "Prompt Retention": "提示词数据留存",
  "Billing & Tax": "计费与税务发票",
  "SLA Resilience": "SLA 容灾韧性",
  "Sonnet 5 Delta": "Sonnet 5 差值优势",
  "Opus 4.8 Baseline": "Opus 4.8 基准表现",
  "Fable 5.1 Delta": "Fable 5.1 差值优势",
  "Opus 5.5 Baseline": "Opus 5.5 基准表现",
  "Plan / Stack": "订阅套餐 / 方案",
  "Primary Environment": "主要使用环境",
  "Monthly Sticker": "官方月标价",
  "Monthly Price": "每月标价",
  "Monthly Cost": "每月成本",
  "Included Quota & Tiers": "包含额度与档位",
  "Included API Credits": "附赠 API 额度",
  "Overage Policy": "超额计费规则",
  "Plan Tier": "套餐档位",
  "Duet Access": "Duet 后台权限",
  "5-Hour Rolling Cap": "5 小时滚动限额",
  "5-Hour Shared Quota Fit": "5 小时共享额度适配度",
  "Anthropic Plan / Self-Hosted Alternative": "官方订阅套餐 / 自建替代方案",
  "Background Agent Capability & Included Credits": "后台 Agent 权限与包含额度",
  "MCP Server / Bundle": "MCP 服务 / 工具包",
  "Exposed Tools": "暴露工具数",
  "Raw Schema Tokens": "原始 Schema Token",
  "Slimmed Tokens": "精简后 Token",
  "100-Turn Uncached Opus Tax": "100 轮无缓存 Opus 隐形税",
  "Model Billed for Idle Tool Schemas": "承担工具 Schema 消耗的模型",
  "Raw Schema Session Tax": "原始 Schema 单会话税",
  "After 1-Click Slimmer": "一键精简后成本",
  "With OpenAI mcpfs FUSE": "采用 mcpfs 懒加载成本",

  // Buttons, Workbench Controls, KPI Titles & Calculator Labels
  "Open Live Checker ↗": "打开在线检测台 ↗",
  "Test Streaming & TTFT Live ↗": "在线实测流式与 TTFT ↗",
  "Verify /v1 Endpoint ↗": "在线校验 /v1 端点 ↗",
  "Inspect ›": "详情 ›",
  "Details ›": "详情 ›",
  "OpenRouter Landed Cost": "OpenRouter 实际落地月费",
  "0%-Fee Direct Cloud": "0% 手续费直连算力云",
  "Annual Surcharge Saved": "每年省下充值手续费",
  "Direct Edge Speed Gain": "直连减少中转延迟",
  "Monthly Raw Token Spend": "每月原始 Token 消耗额",
  "VAT / Top-Up Fee": "税费 / 充值附加费率",
  "Indie · $100/mo": "独立开发 · $100/月",
  "Startup · $300/mo": "初创团队 · $300/月",
  "EU Team · $1,500 + 20% VAT": "企业团队 · $1,500 + 20% 税",
  "Catalog Discovery": "模型目录发现",
  "Interactive TTFT": "交互首字延迟",
  "Decode Throughput": "流式吐字速度",
  "SDK Schema Match": "SDK 结构合规率",
  "Healthy Ratio": "健康流式占比",
  "Buffered Red Flag": "反代缓冲警告",
  "Mandatory Header": "必配防缓冲头",
  "Reasoning Timeout": "推理模型超时上限",
  "▶ Run Live Sandbox Probe": "▶ 运行免 Key 在线协议探针",
  "Test With Your Key ↗": "带入你的 Key 实测 ↗",
  "▶ Measure Live Unbuffered SSE Demo": "▶ 实测无缓冲 SSE 流式示例",
  "Probe Your Endpoint ↗": "测试你的自有接口 ↗",
  "Copy Snippet": "复制代码",
  "Copy Fix Config": "复制修复配置",
  "Copy Config": "复制配置",
  "Copy": "复制",
  "Try demo": "试跑示例",
  "Fetch models": "获取模型",
  "Start test": "开始检测",
  "Change endpoint": "更换接口",
  "Show": "显示",
  "API Base URL": "API 接口地址 (Base URL)",
  "Compatible API Base URL": "兼容 API 接口地址 (Base URL)",
  "API Key": "API 密钥 (仅单次内存请求)",
  "Target model": "目标测试模型",
  "Interactive /v1 Endpoint Script Builder & Live Sandbox Probe": "交互式 /v1 验证脚本生成器与免 Key 在线协议探针",
  "Interactive SSE Symptom Doctor — Click Your Failure Mode & Server Stack": "交互式 SSE 流式故障自诊器 — 点击报错现象与你的服务端架构",
  "Keyless Sandbox Ready": "免 Key 沙盒就绪",
};

const trackedNodes = [];
const trackedLinks = [];
let initialized = false;

function collectTranslatableNodes() {
  if (trackedNodes.length > 0) return;

  const selectors = [
    ".pa-brand-text small",
    ".pa-nav-dock a",
    ".pa-right-pills a",
    ".pa-brand-substrip .pa-brand-chip span",
    ".upstream-label",
    ".upstream-status-text",
    ".upstream-updated",
    "h1",
    "h2",
    "th",
    "th span.th-dashed",
    ".pa-kpi-top span:first-child",
    ".pa-input-head label",
    ".pa-seg-btn",
    "td button.pa-btn-dark",
    "td button.pa-btn-soft",
    ".gw-wb-title span:last-child",
    ".gw-btn-primary",
    ".gw-btn-ghost",
    ".gw-copy-btn",
    ".pa-btn-dark",
    ".pa-btn-soft",
    ".field > label",
    ".model-step > label",
    ".action-row .btn",
    ".icon-btn",
  ];

  const seen = new Set();
  document.querySelectorAll(selectors.join(",")).forEach((el) => {
    if (seen.has(el) || el.hasAttribute("data-ui-lang-toggle") || el.hasAttribute("data-zh-hub-link")) return;
    if (el.children.length === 0) {
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (txt && EXACT_PHRASE_MAP[txt]) {
        seen.add(el);
        trackedNodes.push({ el, en: el.textContent, zh: EXACT_PHRASE_MAP[txt] });
      }
    }
  });

  document.querySelectorAll(".pa-nav-dock a, .pa-right-pills a, .pa-brand-substrip a, .pa-brand").forEach((a) => {
    if (a.hasAttribute("data-ui-lang-toggle") || a.hasAttribute("data-zh-hub-link")) return;
    const href = a.getAttribute("href") || "";
    if (EN_TO_ZH_HREF(href)) {
      trackedLinks.push({ el: a, enHref: href, zhHref: EN_TO_ZH_HREF(href) });
    }
  });
}

function EN_TO_ZH_HREF(href) {
  return EN_TO_ZH_NAV_HREF[href] || "";
}

function applyUiLang(lang, toggleBtn, hubLink) {
  collectTranslatableNodes();
  const useZh = lang === "zh";
  document.documentElement.dataset.uiLang = useZh ? "zh" : "en";

  for (const item of trackedNodes) {
    item.el.textContent = useZh ? item.zh : item.en;
  }
  for (const link of trackedLinks) {
    link.el.setAttribute("href", useZh ? link.zhHref : link.enHref);
  }

  if (toggleBtn) {
    toggleBtn.textContent = useZh ? "EN" : "中文";
    toggleBtn.title = useZh ? "Switch interface back to English" : "切换当前页为中文界面";
    toggleBtn.style.background = useZh ? "#202829" : "";
    toggleBtn.style.color = useZh ? "#ffffff" : "";
    toggleBtn.style.borderColor = useZh ? "#202829" : "";
  }
  if (hubLink) {
    hubLink.hidden = !useZh;
  }

  // Trigger calculator re-render so dynamic JS tables/verdicts also localize
  document
    .querySelectorAll(
      "[data-ccp-prompts], [data-q4-ram-range], [data-astra-in], [data-free-search], [data-gw-search]"
    )
    .forEach((inp) => inp.dispatchEvent(new Event("input")));
}

export function initInPageZhToggle() {
  if (initialized) return;
  initialized = true;

  const isNativeZhPage =
    (document.body?.dataset?.locale || document.documentElement.lang || "").toLowerCase().startsWith("zh");

  if (isNativeZhPage) {
    try {
      sessionStorage.setItem("apilatency_prefer_zh", "1");
    } catch {}
    // Clicking "EN" on a native /zh/* page clears the auto-zh preference so the user gets English
    document.querySelectorAll('.pa-right-pills a').forEach((a) => {
      if ((a.textContent || "").trim() === "EN") {
        a.addEventListener("click", () => {
          try {
            sessionStorage.removeItem("apilatency_prefer_zh");
          } catch {}
        });
      }
    });
    return;
  }

  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  // Paired English pages already have dedicated physical /zh/* counterparts — let their link navigate directly!
  if (EN_TO_ZH_NAV_HREF[path]) return;

  const pillsWrap = document.querySelector(".pa-right-pills");
  const zhLink = pillsWrap?.querySelector('a[href="/zh"]');
  if (!pillsWrap || !zhLink) return;

  zhLink.setAttribute("data-ui-lang-toggle", "1");

  const hubLink = document.createElement("a");
  hubLink.className = "pa-icon-pill";
  hubLink.href = "/zh";
  hubLink.textContent = "中文首页";
  hubLink.setAttribute("data-zh-hub-link", "1");
  hubLink.hidden = true;
  pillsWrap.insertBefore(hubLink, zhLink);

  zhLink.addEventListener("click", (e) => {
    e.preventDefault();
    const nextLang = document.documentElement.dataset.uiLang === "zh" ? "en" : "zh";
    try {
      if (nextLang === "zh") sessionStorage.setItem("apilatency_prefer_zh", "1");
      else sessionStorage.removeItem("apilatency_prefer_zh");
    } catch {}
    applyUiLang(nextLang, zhLink, hubLink);
  });

  // Only auto-apply Chinese on English long-tail URLs when explicitly requested via ?lang=zh
  let forceZhParam = false;
  try {
    forceZhParam = new URLSearchParams(window.location.search).get("lang") === "zh";
  } catch {}
  if (forceZhParam) {
    window.requestAnimationFrame(() => applyUiLang("zh", zhLink, hubLink));
  }
}
