import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { brandSvgFor } from "/brand-icons.js";
import { bindAffiliateLinks } from "/affiliate-config.js";
import {
  MODEL_CONFIGS,
  LEADERBOARD_MODEL_KEYS,
  buildLeaderboardView,
} from "/pricing-data.js";

const locale = document.body.dataset.locale === "en" ? "en" : "zh";

const state = {
  model: "all",
  rateMode: "price",
  currency: locale === "en" ? "USD" : "CNY",
  search: "",
};

try {
  const sp = new URLSearchParams(window.location.search);
  const qModel = (sp.get("model") || "").trim().toLowerCase();
  if (qModel && qModel !== "all") {
    const matched = MODEL_CONFIGS.find(
      (m) =>
        m.key === qModel ||
        m.label.toLowerCase() === qModel ||
        m.shortLabel.toLowerCase().replace(/\s+/g, "") === qModel.replace(/\s+/g, "")
    );
    if (matched) state.model = matched.key;
  }
  const qMode = (sp.get("mode") || "").trim().toLowerCase();
  if (qMode === "discount") state.rateMode = "discount";
  const qSearch = (sp.get("q") || "").trim();
  if (qSearch) state.search = qSearch;
} catch {
  // ignore URL parsing errors
}

const ribbonEl = document.querySelector("[data-lb-ribbon]");
const searchInput = document.querySelector("[data-lb-search]");
const clearSearchBtn = document.querySelector("[data-lb-search-clear]");
const currencySwitch = document.querySelector("[data-currency-switch]");
const stageTarget = document.querySelector("[data-leaderboard-stage]");
const updatedAtEls = document.querySelectorAll("[data-updated-at]");

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function compactRibbonLabel(m) {
  const s = m.shortLabel || m.label;
  return s.replace(/^Claude\s+/i, "");
}

function renderControls() {
  if (ribbonEl) {
    const allPill = `<button type="button" class="pt-ribbon-pill ${state.model === "all" ? "is-active" : ""}" data-select-model="all"><span>${locale === "zh" ? "全部总览" : "All (2-Up)"}</span></button>`;
    const modelPills = LEADERBOARD_MODEL_KEYS.map((key) => {
      const m = MODEL_CONFIGS.find((x) => x.key === key);
      if (!m) return "";
      return `<button type="button" class="pt-ribbon-pill ${m.key === state.model ? "is-active" : ""}" data-select-model="${escapeHtml(m.key)}"><span class="inline-brand-icon" aria-hidden="true">${brandSvgFor(m.label)}</span><span>${escapeHtml(compactRibbonLabel(m))}</span></button>`;
    }).join("");
    ribbonEl.innerHTML = allPill + modelPills;
  }

  if (currencySwitch) {
    currencySwitch.querySelectorAll("[data-currency]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.currency === state.currency);
    });
  }

  if (searchInput && searchInput.value !== state.search) {
    searchInput.value = state.search;
  }
  clearSearchBtn?.classList.toggle("is-visible", Boolean(state.search.trim()));
}

function renderBoard() {
  const view = buildLeaderboardView({
    locale,
    selectedKey: state.model,
    rateMode: state.rateMode,
    currency: state.currency,
    search: state.search,
  });

  updatedAtEls.forEach((el) => {
    el.textContent = view.updatedDate;
  });

  if (stageTarget) {
    stageTarget.innerHTML = view.html;
    bindAffiliateLinks(stageTarget);
  }
}

function openSubmitModal() {
  let backdrop = document.querySelector("[data-pt-submit-backdrop]");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.className = "pt-modal-backdrop";
    backdrop.setAttribute("data-pt-submit-backdrop", "1");
    const templateText =
      locale === "zh"
        ? `【申请收录正规 AI 云推理平台 / 开源网关】\n1. 平台或公司名称：\n2. 官方网站与企业备案/资质说明：\n3. 兼容接口规范（OpenAI /v1 或 Anthropic /v1/messages）：\n4. 公开定价文档网址：\n5. 是否支持企业增值税发票或海外对公账单：\n6. 开发者联盟或商务合作联系人（可选）：`
        : `[Submit Official Cloud Inference / LLM Gateway]\n1. Provider / Company Name:\n2. Official Website & Compliance (SOC2 / ZDR):\n3. Base URL (/v1) & Public Pricing Docs URL:\n4. Markup / Billing Policy:\n5. Developer Partner / Affiliate Contact (optional):`;

    backdrop.innerHTML = `
      <div class="pt-modal-card" role="dialog" aria-modal="true">
        <div class="pt-drawer-head">
          <div>
            <strong style="font-size:17px;color:#202829">${locale === "zh" ? "申请收录 · 正规 AI 云平台与开源网关" : "Submit Cloud Inference Provider or LLM Gateway"}</strong>
            <div style="font-size:12px;color:#5a6061;margin-top:2px">${locale === "zh" ? "0 费用免费收录 · 严选持牌云厂商与正规企业级网关" : "Free directory listing · Verified official & enterprise cloud gateways"}</div>
          </div>
          <button type="button" class="pt-drawer-close" data-close-submit aria-label="Close">×</button>
        </div>
        <div class="pt-modal-body">
          <ul class="pt-submit-rules">
            <li>${locale === "zh" ? "<strong>准入合规边界：</strong>仅收录具备企业主体资质与公开透明定价的模型官方、云计算厂商及正规开源网关；<strong>不收录无备案个人代充、逆向号池或成品账号站点</strong>。" : "<strong>Compliance boundary:</strong> We strictly list official model labs, licensed cloud inference providers, and legitimate open-source gateways with public pricing."}</li>
            <li>${locale === "zh" ? "<strong>每日自动核验：</strong>收录后系统每日自动探测网关 HTTPS 握手耗时与公开标价，客观展示缓存折扣与发票支持。" : "<strong>Daily automated verification:</strong> Listed endpoints receive daily HTTPS handshake RTT probing and public rate checks."}</li>
            <li>${locale === "zh" ? "<strong>正规开发者推广合作：</strong>支持持牌云厂商官方云大使或正规 SaaS 联盟计划接入。" : "<strong>Official partner programs:</strong> Supports legitimate cloud credit and SaaS partner program integrations."}</li>
          </ul>
          <pre class="pt-template-pre" data-submit-template>${escapeHtml(templateText)}</pre>
        </div>
        <div class="pt-drawer-foot">
          <button type="button" class="pa-btn-soft" data-copy-submit-tpl>${locale === "zh" ? "复制资料清单" : "Copy Checklist"}</button>
          <a class="pa-btn-emerald" href="${locale === "zh" ? "/zh/contact" : "/contact"}">${locale === "zh" ? "前往提交页面 →" : "Open Submission Form →"}</a>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop || e.target.closest("[data-close-submit]")) {
        backdrop.classList.remove("is-open");
      }
      const copyBtn = e.target.closest("[data-copy-submit-tpl]");
      if (copyBtn) {
        navigator.clipboard?.writeText(templateText);
        copyBtn.textContent = locale === "zh" ? "✓ 已复制清单" : "✓ Copied";
        setTimeout(() => {
          copyBtn.textContent = locale === "zh" ? "复制资料清单" : "Copy Checklist";
        }, 2000);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") backdrop.classList.remove("is-open");
    });
  }
  backdrop.classList.add("is-open");
}

document.addEventListener("click", (e) => {
  const modelBtn = e.target.closest("[data-select-model]");
  if (modelBtn) {
    e.preventDefault();
    const nextModel = modelBtn.dataset.selectModel || "all";
    const wasOverview = state.model === "all";
    state.model = nextModel;
    renderControls();
    renderBoard();
    if (wasOverview && nextModel !== "all") {
      ribbonEl?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    return;
  }

  const rateBtn = e.target.closest("[data-rate-mode]");
  if (rateBtn) {
    state.rateMode = rateBtn.dataset.rateMode === "discount" ? "discount" : "price";
    renderBoard();
    return;
  }

  const submitBtn = e.target.closest("[data-open-submit-modal]");
  if (submitBtn) {
    e.preventDefault();
    openSubmitModal();
  }
});

currencySwitch?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-currency]");
  if (!btn) return;
  state.currency = btn.dataset.currency === "CNY" ? "CNY" : "USD";
  renderControls();
  renderBoard();
});

searchInput?.addEventListener("input", () => {
  state.search = searchInput.value || "";
  clearSearchBtn?.classList.toggle("is-visible", Boolean(state.search.trim()));
  renderBoard();
});

clearSearchBtn?.addEventListener("click", () => {
  state.search = "";
  if (searchInput) {
    searchInput.value = "";
    searchInput.focus();
  }
  clearSearchBtn.classList.remove("is-visible");
  renderBoard();
});

mountUpstreamStatusStrip();
bindAffiliateLinks(document);
renderControls();
renderBoard();
