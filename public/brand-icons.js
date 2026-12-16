/* ==========================================================================
   Unified 1:1 Official AI Brand & Editorial UI Vector Icon System
   Self-hosted local static SVGs (/icons/*.svg from @lobehub/icons-static-svg)
   Zero external CDN calls · Zero duplicate gradient/clipPath ID collisions
   ========================================================================== */

export const BRAND_THEMES = {
  all: { label: "All Models", bg: "#eef1f2", border: "rgba(32, 40, 41, 0.14)" },
  openai: { label: "OpenAI", bg: "#f2f4f5", border: "rgba(24, 24, 27, 0.16)" },
  anthropic: { label: "Anthropic", bg: "#f7f3ef", border: "rgba(24, 24, 27, 0.16)" },
  claude: { label: "Claude", bg: "#fdf0eb", border: "rgba(217, 119, 87, 0.26)" },
  claudecode: { label: "Claude Code", bg: "#fdf0eb", border: "rgba(217, 119, 87, 0.26)" },
  gemini: { label: "Google Gemini", bg: "#edf3ff", border: "rgba(59, 130, 246, 0.22)" },
  vertexai: { label: "Google Vertex AI", bg: "#edf4ff", border: "rgba(66, 133, 244, 0.24)" },
  deepseek: { label: "DeepSeek", bg: "#edf1ff", border: "rgba(77, 107, 254, 0.24)" },
  qwen: { label: "Qwen", bg: "#f1f0ff", border: "rgba(97, 92, 237, 0.24)" },
  alibabacloud: { label: "Alibaba Cloud", bg: "#fff3eb", border: "rgba(255, 106, 0, 0.24)" },
  glm: { label: "GLM", bg: "#ecf3ff", border: "rgba(37, 99, 235, 0.22)" },
  zai: { label: "Z.ai", bg: "#f1f3f5", border: "rgba(24, 24, 27, 0.16)" },
  grok: { label: "Grok", bg: "#f1f3f5", border: "rgba(24, 24, 27, 0.18)" },
  xai: { label: "xAI", bg: "#f1f3f5", border: "rgba(24, 24, 27, 0.18)" },
  kimi: { label: "Kimi", bg: "#eef2f6", border: "rgba(30, 41, 59, 0.18)" },
  openrouter: { label: "OpenRouter", bg: "#eef0ff", border: "rgba(100, 103, 242, 0.24)" },
  fireworks: { label: "Fireworks AI", bg: "#fff2e8", border: "rgba(234, 88, 12, 0.24)" },
  together: { label: "Together AI", bg: "#e8f3ff", border: "rgba(15, 111, 255, 0.22)" },
  deepinfra: { label: "DeepInfra", bg: "#eaf5f8", border: "rgba(13, 148, 136, 0.22)" },
  groq: { label: "Groq", bg: "#fff0ed", border: "rgba(245, 80, 54, 0.24)" },
  cloudflare: { label: "Cloudflare", bg: "#fff4ea", border: "rgba(243, 128, 32, 0.25)" },
  bedrock: { label: "AWS Bedrock", bg: "#eef6ff", border: "rgba(37, 99, 235, 0.22)" },
  aws: { label: "AWS", bg: "#fef6e7", border: "rgba(217, 119, 6, 0.24)" },
  azure: { label: "Azure OpenAI", bg: "#e8f3fc", border: "rgba(0, 120, 212, 0.24)" },
  cursor: { label: "Cursor", bg: "#f1f3f5", border: "rgba(24, 24, 27, 0.18)" },
  windsurf: { label: "Windsurf", bg: "#e6f8f5", border: "rgba(9, 182, 162, 0.25)" },
  copilot: { label: "GitHub Copilot", bg: "#f1f3f5", border: "rgba(24, 24, 27, 0.18)" },
  cline: { label: "Cline", bg: "#f1f3f5", border: "rgba(24, 24, 27, 0.18)" },
  opencode: { label: "OpenCode", bg: "#f1f3f5", border: "rgba(24, 24, 27, 0.18)" },
  siliconcloud: { label: "SiliconFlow", bg: "#f1efff", border: "rgba(109, 90, 255, 0.24)" },
  cometapi: { label: "CometAPI", bg: "#edf4ff", border: "rgba(59, 130, 246, 0.22)" },
  ollama: { label: "Ollama", bg: "#f3f4f6", border: "rgba(24, 24, 27, 0.16)" },
  vllm: { label: "vLLM", bg: "#eef6ff", border: "rgba(59, 130, 246, 0.22)" },
  mcp: { label: "MCP", bg: "#f2f4f5", border: "rgba(24, 24, 27, 0.18)" },
  nvidia: { label: "NVIDIA NIM", bg: "#eef8e8", border: "rgba(118, 185, 0, 0.28)" },
  mistral: { label: "Mistral AI", bg: "#fff3e8", border: "rgba(249, 115, 22, 0.25)" },
  cohere: { label: "Cohere", bg: "#eef6f3", border: "rgba(57, 89, 77, 0.24)" },
  github: { label: "GitHub", bg: "#f1f3f5", border: "rgba(24, 24, 27, 0.18)" },
  cerebras: { label: "Cerebras", bg: "#fff1ec", border: "rgba(234, 88, 12, 0.24)" },
  byok: { label: "BYOK Direct API", bg: "#e8f5ed", border: "rgba(47, 122, 75, 0.24)" },
  relay: { label: "API Gateway", bg: "#eef2f6", border: "rgba(71, 85, 105, 0.2)" },
};

export function resolveBrandKey(name = "") {
  const s = String(name || "").toLowerCase();
  if (!s || s === "all") return "all";
  // 1. Specific Cloud Gateways, Routers & IDEs first (so "DeepInfra (Qwen 4)" -> DeepInfra)
  if (s.includes("deepinfra")) return "deepinfra";
  if (s.includes("fireworks")) return "fireworks";
  if (s.includes("together")) return "together";
  if (s.includes("groq")) return "groq";
  if (s.includes("cloudflare")) return "cloudflare";
  if (s.includes("openrouter") || s.includes("meta-proxy")) return "openrouter";
  if (s.includes("vertex")) return "vertexai";
  if (s.includes("bedrock") || s.includes("hyperscaler")) return "bedrock";
  if (s.includes("aws")) return "aws";
  if (s.includes("azure")) return "azure";
  if (s.includes("alibaba") || s.includes("bailian") || s.includes("model studio") || s.includes("dashscope") || s.includes("百炼") || s.includes("阿里云")) return "alibabacloud";
  if (s.includes("silicon") || s.includes("硅基")) return "siliconcloud";
  if (s.includes("comet")) return "cometapi";
  if (s.includes("ollama")) return "ollama";
  if (s.includes("vllm") || s.includes("sglang") || s.includes("runpod") || s.includes("vast.ai") || s.includes("vultr")) return "vllm";
  if (s.includes("nvidia") || s.includes("nim")) return "nvidia";
  if (s.includes("cerebras")) return "cerebras";
  if (s.includes("mistral") || s.includes("codestral")) return "mistral";
  if (s.includes("cohere")) return "cohere";
  if (s.includes("github") && !s.includes("copilot")) return "github";
  if (s.includes("mcp")) return "mcp";
  if (s.includes("cursor")) return "cursor";
  if (s.includes("windsurf") || s.includes("codeium")) return "windsurf";
  if (s.includes("copilot")) return "copilot";
  if (s.includes("claude code") || s.includes("claudecode")) return "claudecode";
  if (s.includes("cline") && !s.includes("byok")) return "cline";
  if (s.includes("opencode") && !s.includes("byok")) return "opencode";
  if (s.includes("byok") || s.includes("litellm") || s.includes("local") || s.includes("lm studio")) return "byok";
  if (s.includes("z.ai") || s === "zai") return "zai";
  // 2. Model Families & First-Party Labs
  if (s.includes("claude") || s.includes("fable") || s.includes("sonnet") || s.includes("opus")) return "claude";
  if (s.includes("anthropic")) return "anthropic";
  if (s.includes("gemini") || s.includes("ai studio") || s.includes("google")) return "gemini";
  if (s.includes("deepseek")) return "deepseek";
  if (s.includes("qwen")) return "qwen";
  if (s.includes("glm") || s.includes("zhipu") || s.includes("bigmodel") || s.includes("智谱")) return "glm";
  if (s.includes("xai") || s.includes("x.ai")) return "xai";
  if (s.includes("grok")) return "grok";
  if (s.includes("kimi") || s.includes("moonshot")) return "kimi";
  if (s.includes("openai") || s.includes("gpt") || s.includes("codex")) return "openai";
  return "relay";
}

export function brandImgHtml(name = "", size = 18) {
  const key = resolveBrandKey(name);
  const meta = BRAND_THEMES[key] || BRAND_THEMES.relay;
  return `<img class="brand-icon-img" src="/icons/${key}.svg" alt="${meta.label} icon" width="${size}" height="${size}" decoding="async" />`;
}

export function brandThemeFor(name = "") {
  const key = resolveBrandKey(name);
  const meta = BRAND_THEMES[key] || BRAND_THEMES.relay;
  return { ...meta, key, svg: brandImgHtml(name, 18) };
}

export function brandSvgFor(name = "") {
  return brandImgHtml(name, 16);
}

export function brandCircleHtml(name = "", extraClass = "") {
  const key = resolveBrandKey(name);
  const t = BRAND_THEMES[key] || BRAND_THEMES.relay;
  const cls = ["pa-logo-circle", extraClass].filter(Boolean).join(" ");
  return `<span class="${cls}" style="background:${t.bg};border-color:${t.border}" aria-hidden="true">${brandImgHtml(name, 20)}</span>`;
}

export function providerAvatarHtml(name = "", isOfficial = false) {
  const key = resolveBrandKey(name);
  const t = BRAND_THEMES[key] || BRAND_THEMES.relay;
  return `<span class="provider-avatar ${isOfficial ? "is-brand" : ""}" style="background:${t.bg};border-color:${t.border}" aria-hidden="true">${brandImgHtml(name, 18)}</span>`;
}

/* Crisp 15px Editorial UI Micro-Icons */
export const UI_ICONS = {
  pulse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
  gauge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`,
  history: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>`,
  wrench: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  braces: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/></svg>`,
  zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
};

export function uiIconSvg(kind = "zap") {
  return UI_ICONS[kind] || UI_ICONS.zap;
}

/* Automatically decorate static legacy tables, filter chips, and tool-map cards */
export function decorateLegacyPageIcons() {
  if (document.body.dataset.iconsDecorated === "1") return;
  document.body.dataset.iconsDecorated = "1";

  document.querySelectorAll("[data-model-filter]").forEach((btn) => {
    if (btn.querySelector("svg, img")) return;
    const key = btn.dataset.modelFilter || "all";
    const span = document.createElement("span");
    span.className = "inline-brand-icon";
    span.innerHTML = brandSvgFor(key);
    btn.prepend(span);
  });

  document.querySelectorAll(".guide-table").forEach((tbl) => {
    const firstTh = (tbl.querySelector("thead th")?.textContent || "").toLowerCase();
    if (!firstTh.includes("provider") && !firstTh.includes("平台") && !firstTh.includes("服务商")) return;
    tbl.querySelectorAll("tbody tr").forEach((tr) => {
      const td = tr.querySelector("td:first-child");
      if (!td || td.querySelector(".provider-cell")) return;
      const label = td.textContent.trim();
      if (!label) return;
      td.innerHTML = `<div class="provider-cell">${providerAvatarHtml(label, true)}<strong>${td.innerHTML}</strong></div>`;
    });
  });

  document.querySelectorAll(".tool-map-item").forEach((card) => {
    const strong = card.querySelector("strong");
    if (!strong || strong.querySelector("svg, img")) return;
    const href = (card.getAttribute("href") || "").toLowerCase();
    const label = strong.textContent.toLowerCase();
    let iconHtml = UI_ICONS.compass;
    if (href.includes("qwen") || label.includes("qwen")) iconHtml = brandSvgFor("qwen");
    else if (href.includes("glm") || label.includes("glm")) iconHtml = brandSvgFor("glm");
    else if (href.includes("fable") || href.includes("sonnet") || href.includes("opus") || label.includes("claude")) iconHtml = brandSvgFor("claude");
    else if (href.includes("gemini") || label.includes("gemini")) iconHtml = brandSvgFor("gemini");
    else if (href.includes("openrouter") || label.includes("openrouter")) iconHtml = brandSvgFor("openrouter");
    else if (href.includes("coding") || label.includes("coding")) iconHtml = brandSvgFor("cursor");
    else if (href.includes("ttft") || href.includes("latency")) iconHtml = UI_ICONS.gauge;
    else if (href.includes("pricing") || label.includes("price") || label.includes("比价")) iconHtml = UI_ICONS.tag;
    else if (href.includes("compatible") || href.includes("base-url")) iconHtml = UI_ICONS.braces;
    else if (href.includes("relay") || href.includes("leaderboard")) iconHtml = UI_ICONS.pulse;

    const badge = document.createElement("span");
    badge.className = "inline-brand-icon";
    badge.innerHTML = iconHtml;
    strong.prepend(badge);
  });

  const demoBtn = document.querySelector("[data-demo-test]");
  if (demoBtn && !demoBtn.querySelector("svg, img")) {
    demoBtn.insertAdjacentHTML("afterbegin", `<span class="inline-btn-icon">${UI_ICONS.zap}</span>`);
  }
  const fetchBtn = document.querySelector("[data-fetch-models]");
  if (fetchBtn && !fetchBtn.querySelector("svg, img")) {
    fetchBtn.insertAdjacentHTML("afterbegin", `<span class="inline-btn-icon">${UI_ICONS.layers}</span>`);
  }
  const runBtn = document.querySelector("[data-run-test]");
  if (runBtn && !runBtn.querySelector("svg, img")) {
    runBtn.insertAdjacentHTML("afterbegin", `<span class="inline-btn-icon">${UI_ICONS.play}</span>`);
  }
}
