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
  sortBy: "latency",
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
    sortBy: state.sortBy,
  });

  updatedAtEls.forEach((el) => {
    el.textContent = view.updatedDate;
  });

  if (stageTarget) {
    stageTarget.innerHTML = view.html;
    bindAffiliateLinks(stageTarget);
  }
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
  }
});

const sortControls = document.querySelector("[data-lb-sort]");
sortControls?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-sort]");
  if (!button || button.dataset.sort === state.sortBy) return;
  state.sortBy = button.dataset.sort;
  sortControls.querySelectorAll("[data-sort]").forEach(el => {
    el.setAttribute("aria-pressed", String(el === button));
  });
  renderBoard();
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
