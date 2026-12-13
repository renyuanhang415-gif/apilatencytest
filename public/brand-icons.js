/* ==========================================================================
   Unified Color-Accented AI Brand & Editorial UI Vector Icon System
   Zero external network requests · Crisp at 13px, 20px, 32px, and 40px
   ========================================================================== */

export const BRAND_THEMES = {
  all: {
    fg: "#202829",
    bg: "#eef1f2",
    border: "rgba(32, 40, 41, 0.14)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#202829" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/></svg>`,
  },
  openai: {
    fg: "#0f8a6b",
    bg: "#e7f7f2",
    border: "rgba(16, 163, 127, 0.24)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#10a37f" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2a4.3 4.3 0 0 1 3.8 2.3l3.1 5.4a4.3 4.3 0 0 1-1.5 5.9l-5.4 3.1a4.3 4.3 0 0 1-5.9-1.5L3 13a4.3 4.3 0 0 1 1.5-5.9l5.4-3.1A4.2 4.2 0 0 1 12 3.2Z"/><polygon points="12 7.4 16 9.7 16 14.3 12 16.6 8 14.3 8 9.7"/></svg>`,
  },
  anthropic: {
    fg: "#c6613f",
    bg: "#fdf0eb",
    border: "rgba(217, 119, 87, 0.28)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#d97757" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v17"/><path d="M4.6 7.8l14.8 8.4"/><path d="M19.4 7.8L4.6 16.2"/><path d="M7.7 4.6l8.6 14.8"/><path d="M16.3 4.6L7.7 19.4"/></svg>`,
  },
  gemini: {
    fg: "#3b6ef5",
    bg: "#edf3ff",
    border: "rgba(59, 130, 246, 0.24)",
    svg: `<svg viewBox="0 0 24 24" fill="none"><path fill="#4f6ef7" d="M12 2.3c.72 5.02 4.68 8.98 9.7 9.7-5.02.72-8.98 4.68-9.7 9.7-.72-5.02-4.68-8.98-9.7-9.7 5.02-.72 8.98-4.68 9.7-9.7Z"/><path fill="#a855f7" fill-opacity="0.55" d="M12 2.3c.72 5.02 4.68 8.98 9.7 9.7-5.02.72-8.98 4.68-9.7 9.7V2.3Z"/></svg>`,
  },
  deepseek: {
    fg: "#3b5bfd",
    bg: "#edf1ff",
    border: "rgba(77, 107, 254, 0.24)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#4d6bfe" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13.5c0-4.4 3.6-7.8 8.2-7.8 3.9 0 7.1 2.4 7.8 5.8-1.6-.6-3.1-.4-4.5.5-1.4.9-2.5 2.7-4.5 3.8-2.4 1.3-5.3.7-7-2.3Z"/><path d="M16.5 5.8c1.1-1.3 2.6-1.8 4-1.5-.3 1.4-.9 2.6-2.1 3.3"/><circle cx="10.2" cy="10.8" r="1" fill="#4d6bfe" stroke="none"/></svg>`,
  },
  qwen: {
    fg: "#5b54e8",
    bg: "#f1f0ff",
    border: "rgba(97, 92, 237, 0.25)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#615ced" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2.8 19.8 7.3 19.8 16.7 12 21.2 4.2 16.7 4.2 7.3"/><circle cx="12" cy="12" r="3.4"/><path d="M14.6 14.6L18 18"/></svg>`,
  },
  glm: {
    fg: "#1d5fe0",
    bg: "#ecf3ff",
    border: "rgba(37, 99, 235, 0.24)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3.8" y="3.8" width="16.4" height="16.4" rx="4.4"/><path d="M8.5 8.8h7l-7 6.4h7"/></svg>`,
  },
  grok: {
    fg: "#18181b",
    bg: "#eceff1",
    border: "rgba(24, 24, 27, 0.2)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#18181b" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="7.2"/><path d="M5 19L19 5"/></svg>`,
  },
  kimi: {
    fg: "#1e293b",
    bg: "#eef2f6",
    border: "rgba(30, 41, 59, 0.2)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 4.2a8 8 0 1 0 4.3 12.6A6.5 6.5 0 0 1 15.5 4.2Z"/><circle cx="16.8" cy="7.5" r="1.4" fill="#2563eb" stroke="none"/></svg>`,
  },
  openrouter: {
    fg: "#5457e5",
    bg: "#eef0ff",
    border: "rgba(99, 102, 241, 0.25)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12h6l3.2-5h7.3"/><path d="M12.7 12l3.2 5H20"/><polyline points="17.2 4.2 20.2 7 17.2 9.8"/><polyline points="17.2 14.2 20.2 17 17.2 19.8"/></svg>`,
  },
  fireworks: {
    fg: "#d9550a",
    bg: "#fff2e8",
    border: "rgba(234, 88, 12, 0.25)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#ea580c" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"><path d="M13.2 2.5L5 13.4h6.2L10.2 21.5 19 10.6h-6.2l.4-8.1Z"/></svg>`,
  },
  together: {
    fg: "#0277b5",
    bg: "#e7f5fe",
    border: "rgba(2, 132, 199, 0.24)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2"><circle cx="8" cy="9" r="3.1"/><circle cx="16" cy="9" r="3.1"/><circle cx="12" cy="16.2" r="3.1"/><path d="M10.8 10.2h2.4M9.5 11.7l1.3 2.1M14.5 11.7l-1.3 2.1"/></svg>`,
  },
  deepinfra: {
    fg: "#0d8a7e",
    bg: "#e6f7f5",
    border: "rgba(13, 148, 136, 0.25)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><rect x="3.5" y="4.5" width="17" height="5.5" rx="1.6"/><rect x="3.5" y="14" width="17" height="5.5" rx="1.6"/><circle cx="7.2" cy="7.25" r="1.1" fill="#0d9488" stroke="none"/><circle cx="7.2" cy="16.75" r="1.1" fill="#0d9488" stroke="none"/></svg>`,
  },
  groq: {
    fg: "#e04329",
    bg: "#fff0ed",
    border: "rgba(245, 80, 54, 0.25)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#f55036" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M15.6 9.6a4.2 4.2 0 1 0 0 4.8H12"/><circle cx="12" cy="12" r="8.4"/></svg>`,
  },
  cloudflare: {
    fg: "#d96c10",
    bg: "#fff4ea",
    border: "rgba(243, 128, 32, 0.26)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#f38020" stroke-width="2" stroke-linejoin="round"><path d="M6.4 18.2h11.1a3.9 3.9 0 0 0 .6-7.75 5.4 5.4 0 0 0-10.5-1.3 3.7 3.7 0 0 0-1.2 9.05Z"/></svg>`,
  },
  bedrock: {
    fg: "#c46d04",
    bg: "#fef6e7",
    border: "rgba(217, 119, 6, 0.26)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#d97706" stroke-width="1.95" stroke-linejoin="round"><path d="M12 3l7.8 4.4v9.2L12 21l-7.8-4.4V7.4L12 3Z"/><path d="M12 12l7.8-4.6M12 12v9M12 12L4.2 7.4"/></svg>`,
  },
  azure: {
    fg: "#006cbe",
    bg: "#e8f3fc",
    border: "rgba(0, 120, 212, 0.24)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#0078d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.4 3.5L5.2 18.5h5.3l3.9-7.2 2.4 7.2h4L13.4 3.5Z"/><path d="M9.8 18.5h9"/></svg>`,
  },
  cursor: {
    fg: "#18181b",
    bg: "#eceff1",
    border: "rgba(24, 24, 27, 0.22)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#18181b" stroke-width="2" stroke-linejoin="round"><path d="M12 2.8l7.6 4.4v9.6L12 21.2l-7.6-4.4V7.2L12 2.8Z"/><path fill="#18181b" d="M8.8 8.5l8 3.5-3.6 1.2-1.2 3.6-3.2-8.3Z"/></svg>`,
  },
  windsurf: {
    fg: "#079685",
    bg: "#e6f8f5",
    border: "rgba(9, 182, 162, 0.26)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#09b6a2" stroke-width="2.15" stroke-linecap="round"><path d="M3.5 9.4c2.8-2.2 5.7-2.2 8.5 0s5.7 2.2 8.5 0"/><path d="M3.5 14.8c2.8-2.2 5.7-2.2 8.5 0s5.7 2.2 8.5 0"/></svg>`,
  },
  byok: {
    fg: "#246b3f",
    bg: "#e8f5ed",
    border: "rgba(47, 122, 75, 0.25)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#2f7a4b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.2" y="4.2" width="17.6" height="15.6" rx="3.2"/><polyline points="7.6 9.6 10.6 12 7.6 14.4"/><line x1="12.6" y1="14.4" x2="16.4" y2="14.4"/></svg>`,
  },
  relay: {
    fg: "#435366",
    bg: "#eef2f6",
    border: "rgba(71, 85, 105, 0.22)",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="6.5" r="2.4"/><circle cx="18" cy="17.5" r="2.4"/><path d="M8.2 11l7.6-3.5M8.2 13l7.6 3.5"/></svg>`,
  },
};

export function resolveBrandKey(name = "") {
  const s = String(name || "").toLowerCase();
  if (!s || s === "all") return "all";
  if (s.includes("azure")) return "azure";
  if (s.includes("anthropic") || s.includes("claude") || s.includes("fable") || s.includes("sonnet") || s.includes("opus")) return "anthropic";
  if (s.includes("gemini") || s.includes("vertex") || s.includes("google")) return "gemini";
  if (s.includes("deepseek")) return "deepseek";
  if (s.includes("qwen") || s.includes("alibaba") || s.includes("bailian") || s.includes("dashscope") || s.includes("model studio")) return "qwen";
  if (s.includes("glm") || s.includes("z.ai") || s.includes("zhipu")) return "glm";
  if (s.includes("grok") || s.includes("xai") || s.includes("x.ai")) return "grok";
  if (s.includes("kimi") || s.includes("moonshot")) return "kimi";
  if (s.includes("openrouter") || s.includes("meta-proxy")) return "openrouter";
  if (s.includes("fireworks")) return "fireworks";
  if (s.includes("together")) return "together";
  if (s.includes("deepinfra")) return "deepinfra";
  if (s.includes("groq")) return "groq";
  if (s.includes("cloudflare")) return "cloudflare";
  if (s.includes("bedrock") || s.includes("aws") || s.includes("hyperscaler")) return "bedrock";
  if (s.includes("cursor")) return "cursor";
  if (s.includes("windsurf") || s.includes("copilot") || s.includes("codeium")) return "windsurf";
  if (s.includes("byok") || s.includes("ollama") || s.includes("vllm") || s.includes("litellm") || s.includes("local") || s.includes("lm studio")) return "byok";
  if (s.includes("openai") || s.includes("gpt") || s.includes("codex")) return "openai";
  return "relay";
}

export function brandThemeFor(name = "") {
  return BRAND_THEMES[resolveBrandKey(name)] || BRAND_THEMES.relay;
}

export function brandSvgFor(name = "") {
  return brandThemeFor(name).svg;
}

export function brandCircleHtml(name = "", extraClass = "") {
  const t = brandThemeFor(name);
  const cls = ["pa-logo-circle", extraClass].filter(Boolean).join(" ");
  return `<span class="${cls}" style="background:${t.bg};border-color:${t.border};color:${t.fg}" aria-hidden="true">${t.svg}</span>`;
}

export function providerAvatarHtml(name = "", isOfficial = false) {
  const t = brandThemeFor(name);
  return `<span class="provider-avatar ${isOfficial ? "is-brand" : ""}" style="background:${t.bg};border-color:${t.border};color:${t.fg}" aria-hidden="true">${t.svg}</span>`;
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

  // 1. Model family filter chips on tester pages ([data-model-filter])
  document.querySelectorAll("[data-model-filter]").forEach((btn) => {
    if (btn.querySelector("svg")) return;
    const key = btn.dataset.modelFilter || "all";
    const span = document.createElement("span");
    span.className = "inline-brand-icon";
    span.innerHTML = brandSvgFor(key);
    btn.prepend(span);
  });

  // 2. Guide tables with Provider / Engine first column (e.g., /guides/openai-api-base-url)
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

  // 3. Tool-map directory cards on legacy pages (.tool-map-item strong)
  document.querySelectorAll(".tool-map-item").forEach((card) => {
    const strong = card.querySelector("strong");
    if (!strong || strong.querySelector("svg")) return;
    const href = (card.getAttribute("href") || "").toLowerCase();
    const label = strong.textContent.toLowerCase();
    let iconHtml = UI_ICONS.compass;
    if (href.includes("qwen") || label.includes("qwen")) iconHtml = brandSvgFor("qwen");
    else if (href.includes("glm") || label.includes("glm")) iconHtml = brandSvgFor("glm");
    else if (href.includes("fable") || href.includes("sonnet") || href.includes("opus") || label.includes("claude")) iconHtml = brandSvgFor("anthropic");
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

  // 4. Primary tester action buttons (Try demo / Fetch models / Start test)
  const demoBtn = document.querySelector("[data-demo-test]");
  if (demoBtn && !demoBtn.querySelector("svg")) {
    demoBtn.insertAdjacentHTML("afterbegin", `<span class="inline-btn-icon">${UI_ICONS.zap}</span>`);
  }
  const fetchBtn = document.querySelector("[data-fetch-models]");
  if (fetchBtn && !fetchBtn.querySelector("svg")) {
    fetchBtn.insertAdjacentHTML("afterbegin", `<span class="inline-btn-icon">${UI_ICONS.layers}</span>`);
  }
  const runBtn = document.querySelector("[data-run-test]");
  if (runBtn && !runBtn.querySelector("svg")) {
    runBtn.insertAdjacentHTML("afterbegin", `<span class="inline-btn-icon">${UI_ICONS.play}</span>`);
  }
}
