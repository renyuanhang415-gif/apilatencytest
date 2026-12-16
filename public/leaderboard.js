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
        ? `【申请收录 API 中转站 / 网关】\n1. 站点名称：\n2. 官网链接：\n3. 系统架构（New API / Sub2API / 自研）：\n4. 充值汇率（如 ¥1=1刀 或 ¥7=1刀）与是否支持开票：\n5. 公开定价页或 /api/pricing 接口地址：\n6. 供实测验真的小额测试 Key（可选，实测达标带验真标识）：\n7. 邀请返佣或赞助合作意向（可选）：`
        : `[Submit API Relay / LLM Gateway]\n1. Provider Name:\n2. Website URL:\n3. Base URL (/v1) & Public Pricing URL:\n4. Top-up Fee / Markup % & ZDR Policy:\n5. Optional $1 Test API Key (for Verified QA badge):\n6. Affiliate / Partner Program Details (optional):`;

    backdrop.innerHTML = `
      <div class="pt-modal-card" role="dialog" aria-modal="true">
        <div class="pt-drawer-head">
          <div>
            <strong style="font-size:17px;color:#202829">${locale === "zh" ? "申请收录合作 · API 中转站 / 网关" : "Submit API Relay or LLM Gateway"}</strong>
            <div style="font-size:12px;color:#5a6061;margin-top:2px">${locale === "zh" ? "0 费用免费收录 · 客观呈现倍率与实测连通率" : "Free directory listing · Verified rate & latency benchmarking"}</div>
          </div>
          <button type="button" class="pt-drawer-close" data-close-submit aria-label="Close">×</button>
        </div>
        <div class="pt-modal-body">
          <ul class="pt-submit-rules">
            <li>${locale === "zh" ? "<strong>免费收录与每日同步：</strong>提供公开价格页或标准定价接口即可免费纳入比价与实测榜，每日自动核验最新倍率。" : "<strong>Free daily verification:</strong> Public pricing endpoints are verified daily at zero listing cost."}</li>
            <li>${locale === "zh" ? "<strong>实测优先、拒绝噱头引流：</strong>提供小额测试 Key 通过模型指纹与流式 TTFT 核验后可获优选排序；限量 0.001x 噱头组不参与置顶。" : "<strong>Verified quality first:</strong> Endpoints passing live Knowledge QA & streaming TTFT checks earn verified status."}</li>
            <li>${locale === "zh" ? "<strong>推广与返佣合作：</strong>支持常规邀请链接接入（不影响自然实测得分），复制下方清单即可一键提交。" : "<strong>Affiliate & partner onboarding:</strong> Optional referral integration without altering organic benchmark scores."}</li>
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
