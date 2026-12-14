import { brandSvgFor, decorateLegacyPageIcons } from "/brand-icons.js";
import { initInPageZhToggle } from "/i18n-ui-toggle.js";

const UPSTREAM_PROVIDERS = [
  { id: "openai", name: "OpenAI", pageUrl: "/status/openai", apiUrl: "https://status.openai.com/api/v2/status.json" },
  { id: "anthropic", name: "Anthropic", pageUrl: "/models/fable-5-1", apiUrl: "https://status.anthropic.com/api/v2/status.json" },
  { id: "gemini", name: "Google Gemini", pageUrl: "/status/gemini", apiUrl: "https://aistudio.google.com/status" },
  { id: "openrouter", name: "OpenRouter", pageUrl: "/status/openrouter", apiUrl: "https://status.openrouter.ai" },
  { id: "groq", name: "Groq", pageUrl: "https://groqstatus.com", apiUrl: "https://groqstatus.com/api/v2/status.json" },
  { id: "cloudflare", name: "Cloudflare", pageUrl: "https://www.cloudflarestatus.com", apiUrl: "https://www.cloudflarestatus.com/api/v2/status.json" },
];

export function mountUpstreamStatusStrip() {
  decorateLegacyPageIcons();
  if (document.querySelector("[data-upstream-strip]")) {
    initInPageZhToggle();
    return;
  }
  const topbar = document.querySelector(".topbar");
  if (!topbar) return;

  const isZh = (document.body.dataset.locale || document.documentElement.lang || "en").toLowerCase().startsWith("zh");
  const strip = document.createElement("div");
  strip.className = "upstream-status-strip";
  strip.dataset.upstreamStrip = "";
  strip.setAttribute("aria-label", isZh ? "官方上游 API 实时状态" : "Official upstream API status");

  const renderItems = (items, updatedLabel) => {
    const itemsHtml = items
      .map((item) => {
        const indicator = String(item.indicator || "none").toLowerCase();
        const dotClass =
          indicator === "critical" || indicator === "major"
            ? "status-dot is-major"
            : indicator === "minor" || indicator === "degraded"
              ? "status-dot is-minor"
              : "status-dot";
        const shortText =
          indicator === "none"
            ? isZh
              ? "正常"
              : "Operational"
            : indicator === "minor" || indicator === "degraded"
              ? isZh
                ? "部分波动"
                : "Degraded"
              : isZh
                ? "异常"
                : "Outage";
        const shortName = item.id === "gemini" ? "Gemini" : item.name;
        const msTag = item.responseMs && indicator === "none" ? `${item.responseMs}ms` : shortText;
        return `<a class="upstream-item" href="${item.pageUrl}" target="${item.pageUrl.startsWith("/") ? "_self" : "_blank"}" rel="noopener noreferrer" title="${item.description || shortText}"><span class="upstream-brand-icon" aria-hidden="true">${brandSvgFor(item.id)}</span><span class="${dotClass}"></span><span>${shortName}</span><small>${msTag}</small></a>`;
      })
      .join("");

    strip.innerHTML = `
      <div class="upstream-status-items">
        <span class="upstream-label">${isZh ? "上游状态" : "Upstream Status"}</span>
        ${itemsHtml}
      </div>
      <div class="upstream-meta">
        <span>${updatedLabel}</span>
        <a class="mcp-pill" href="https://github.com/renyuanhang415-gif/apilatencytest#connect-via-remote-mcp-server-comapilatencytestchecker" target="_blank" rel="noopener noreferrer">MCP /api/mcp</a>
      </div>
    `;
  };

  renderItems(
    UPSTREAM_PROVIDERS.map((p) => ({ ...p, indicator: "none", description: "Operational" })),
    isZh ? "实时探测中" : "Live status"
  );
  topbar.insertAdjacentElement("afterend", strip);
  initInPageZhToggle();

  fetch("/api/upstream-status", { method: "GET", cache: "no-store" })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data || !Array.isArray(data.providers) || !data.providers.length) return;
      renderItems(data.providers, isZh ? "刚刚更新" : "Updated live");
    })
    .catch(() => {});
}
