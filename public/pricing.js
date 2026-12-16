import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { brandSvgFor } from "/brand-icons.js";
import { bindAffiliateLinks } from "/affiliate-config.js";
import {
  PRICE_SYNC_META,
  VOLUME_PRESETS,
  CACHE_PRESETS,
  CHANNEL_KINDS,
  MODEL_CONFIGS,
  PRICING_COPY,
  buildPricingView,
  buildLiveFeedRowsHtml,
} from "/pricing-data.js";

const locale = document.body.dataset.locale === "en" ? "en" : "zh";
const c = PRICING_COPY[locale];

const state = {
  model: "gpt63astra",
  sort: "bill",
  kind: "all",
  currency: locale === "en" ? "USD" : "CNY",
  volumeId: "coding",
  cacheId: 65,
  search: "",
  liveQuery: "",
  liveShowAll: false,
};

try {
  const sp = new URLSearchParams(window.location.search);
  const qModel = (sp.get("model") || "").trim().toLowerCase();
  if (qModel) {
    const matched = MODEL_CONFIGS.find(
      (m) => m.key === qModel || m.label.toLowerCase() === qModel || m.label.toLowerCase().includes(qModel)
    );
    if (matched) state.model = matched.key;
  }
  const qKind = (sp.get("kind") || "").trim().toLowerCase();
  if (qKind === "relay" || qKind === "official") state.kind = qKind;
  const qSearch = (sp.get("q") || "").trim();
  if (qSearch) state.search = qSearch;
} catch {
  // ignore URL parsing errors
}

const modelTabs = document.querySelector("[data-price-models]");
const sortTabs = document.querySelector("[data-price-sorts]");
const rowsTarget = document.querySelector("[data-price-rows]");
const tableTitle = document.querySelector("[data-table-title]");
const lowestInput = document.querySelector("[data-lowest-input]");
const lowestOutput = document.querySelector("[data-lowest-output]");
const officialRef = document.querySelector("[data-official-ref]");
const sampleCount = document.querySelector("[data-sample-count]");
const updatedAt = document.querySelector("[data-updated-at]");
const testModelLink = document.querySelector("[data-test-active-model]");
const breakevenHeadline = document.querySelector("[data-breakeven-headline]");
const breakevenSub = document.querySelector("[data-breakeven-sub]");
const liveFeedRows = document.querySelector("[data-live-feed-rows]");
const liveFeedMeta = document.querySelector("[data-live-feed-meta]");
const liveFeedSearch = document.querySelector("[data-live-feed-search]");
const liveFeedToggle = document.querySelector("[data-live-feed-toggle]");

function mountWorkbenchControls() {
  const toolbar = document.querySelector(".pricing-toolbar");
  if (!toolbar || toolbar.dataset.wbMounted === "1") return;
  toolbar.dataset.wbMounted = "1";
  toolbar.classList.add("is-v2-workbench");

  const modelWrap = modelTabs?.parentElement;
  const sortWrap = sortTabs?.parentElement;
  if (!modelWrap || !sortWrap) return;

  modelWrap.classList.add("pricing-wb-models");

  const topRow = document.createElement("div");
  topRow.className = "pricing-wb-top";

  const rightGroup = document.createElement("div");
  rightGroup.className = "toolbar-right-group";

  const kindBlock = document.createElement("div");
  kindBlock.innerHTML = `
    <div class="toolbar-label">${locale === "zh" ? "渠道类型" : "Channel Type"}</div>
    <div class="price-sim-pills" data-kind-pills>
      ${CHANNEL_KINDS.map(
        (k) =>
          `<button type="button" class="price-sim-btn ${k.id === state.kind ? "is-active" : ""}" data-kind="${k.id}">${locale === "zh" ? k.labelZh : k.labelEn}</button>`
      ).join("")}
    </div>
  `;

  const curBlock = document.createElement("div");
  curBlock.innerHTML = `
    <div class="toolbar-label">${locale === "zh" ? "计价币种" : "Currency"}</div>
    <div class="currency-switch" data-currency-switch>
      <button type="button" class="currency-btn ${state.currency === "USD" ? "is-active" : ""}" data-currency="USD">$ USD</button>
      <button type="button" class="currency-btn ${state.currency === "CNY" ? "is-active" : ""}" data-currency="CNY">¥ CNY</button>
    </div>
  `;

  toolbar.innerHTML = "";
  topRow.appendChild(modelWrap);
  rightGroup.appendChild(kindBlock);
  rightGroup.appendChild(sortWrap);
  rightGroup.appendChild(curBlock);
  topRow.appendChild(rightGroup);
  toolbar.appendChild(topRow);

  const simRow = document.createElement("div");
  simRow.className = "pricing-wb-sim";
  simRow.innerHTML = `
    <div>
      <label class="toolbar-label" for="price-channel-search">${locale === "zh" ? "搜索中转站 / 大厂 / 分组" : "Search Relays, Clouds & Perks"}</label>
      <div class="price-search-wrap">
        <input
          id="price-channel-search"
          class="price-search-input"
          type="search"
          data-price-search
          placeholder="${c.searchPlaceholder}"
          value="${state.search.replace(/"/g, "&quot;")}"
          autocomplete="off"
        />
        <button type="button" class="price-search-clear ${state.search ? "is-visible" : ""}" data-price-search-clear aria-label="Clear filter">×</button>
      </div>
    </div>
    <div>
      <div class="toolbar-label">${locale === "zh" ? "月调用量模拟 (算月费)" : "Monthly Token Volume"}</div>
      <div class="price-sim-pills" data-volume-pills>
        ${VOLUME_PRESETS.map(
          (v) =>
            `<button type="button" class="price-sim-btn ${v.id === state.volumeId ? "is-active" : ""}" data-volume="${v.id}" title="${locale === "zh" ? v.subZh : v.subEn}">${locale === "zh" ? v.labelZh : v.labelEn}</button>`
        ).join("")}
      </div>
    </div>
    <div>
      <div class="toolbar-label">${locale === "zh" ? "Prompt 缓存命中率" : "Prompt Cache Hit"}</div>
      <div class="price-sim-pills" data-cache-pills>
        ${CACHE_PRESETS.map(
          (p) =>
            `<button type="button" class="price-sim-btn ${p.id === state.cacheId ? "is-active" : ""}" data-cache="${p.id}">${locale === "zh" ? p.labelZh : p.labelEn}</button>`
        ).join("")}
      </div>
    </div>
  `;
  toolbar.appendChild(simRow);

  kindBlock.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-kind]");
    if (!btn) return;
    state.kind = btn.dataset.kind;
    kindBlock.querySelectorAll("[data-kind]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.kind === state.kind);
    });
    renderTable();
  });

  curBlock.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-currency]");
    if (!btn) return;
    state.currency = btn.dataset.currency === "CNY" ? "CNY" : "USD";
    curBlock.querySelectorAll("[data-currency]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.currency === state.currency);
    });
    renderTable();
  });

  const searchInput = simRow.querySelector("[data-price-search]");
  const clearBtn = simRow.querySelector("[data-price-search-clear]");
  searchInput?.addEventListener("input", () => {
    state.search = searchInput.value || "";
    clearBtn?.classList.toggle("is-visible", Boolean(state.search.trim()));
    renderTable();
  });
  clearBtn?.addEventListener("click", () => {
    state.search = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    clearBtn.classList.remove("is-visible");
    renderTable();
  });

  simRow.querySelector("[data-volume-pills]")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-volume]");
    if (!btn) return;
    state.volumeId = btn.dataset.volume;
    simRow.querySelectorAll("[data-volume]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.volume === state.volumeId);
    });
    renderTable();
  });

  simRow.querySelector("[data-cache-pills]")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-cache]");
    if (!btn) return;
    state.cacheId = Number(btn.dataset.cache);
    simRow.querySelectorAll("[data-cache]").forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.cache) === state.cacheId);
    });
    renderTable();
  });
}

function renderTabs() {
  if (modelTabs) {
    modelTabs.innerHTML = MODEL_CONFIGS.map(
      (model) =>
        `<button class="filter-chip ${model.key === state.model ? "is-active" : ""}" type="button" data-model="${model.key}"><span class="inline-brand-icon" aria-hidden="true">${brandSvgFor(model.label)}</span><span>${model.label}</span></button>`
    ).join("");
  }

  if (sortTabs) {
    const sortEntries =
      locale === "zh"
        ? [
            ["bill", c.sorts.bill],
            ["price", c.sorts.price],
            ["output", c.sorts.output],
            ["verified", c.sorts.verified],
            ["name", c.sorts.name],
          ]
        : [
            ["bill", c.sorts.bill],
            ["price", c.sorts.price],
            ["output", c.sorts.output],
            ["name", c.sorts.name],
          ];
    sortTabs.innerHTML = sortEntries
      .map(
        ([value, label]) =>
          `<button class="filter-chip ${value === state.sort ? "is-active" : ""}" type="button" data-sort="${value}">${label}</button>`
      )
      .join("");
  }
}

function renderTable() {
  const view = buildPricingView({
    locale,
    modelKey: state.model,
    currency: state.currency,
    sort: state.sort,
    kind: state.kind,
    volumeId: state.volumeId,
    cacheId: state.cacheId,
    search: state.search,
  });

  if (tableTitle) {
    tableTitle.textContent = `${view.model.label} ${c.titleSuffix}`;
  }
  if (lowestInput) lowestInput.textContent = view.minInputFormatted;
  if (lowestOutput) lowestOutput.textContent = view.minOutputFormatted;
  if (officialRef) officialRef.textContent = view.officialRefFormatted;

  const unitLabel = state.currency === "USD" ? c.unitUsd : c.unitCny;
  document.querySelectorAll(".price-summary .price-stat small[data-unit-note]").forEach((el) => {
    el.textContent = unitLabel;
  });
  const officialNoteEl = document.querySelector("[data-official-note]");
  if (officialNoteEl) {
    officialNoteEl.textContent = state.currency === "USD" ? c.officialNoteUsd : c.officialNoteCny;
  }

  if (sampleCount) {
    sampleCount.textContent = `${view.rowsCount} ${c.countSuffix}`;
  }
  if (updatedAt) {
    updatedAt.textContent = view.updatedDate;
  }
  if (testModelLink) {
    testModelLink.textContent = c.testBtn(view.model.label);
    testModelLink.setAttribute("href", c.testHref(view.model.label));
  }

  if (breakevenHeadline) {
    if (locale === "en") {
      breakevenHeadline.textContent = `${view.volume.labelEn} (${view.cachePreset.labelEn}) on ${view.model.label}: Official API ~${view.officialBillFormatted}/mo vs Lowest Channel ${view.minBillFormatted}/mo`;
    } else {
      breakevenHeadline.textContent = `${view.model.label} 月账单测算（${view.volume.labelZh} · ${view.cachePreset.labelZh}）：官方直连约 ${view.officialBillFormatted}/月 · 当前最低 ${view.minBillFormatted}/月`;
    }
  }
  if (breakevenSub) {
    breakevenSub.textContent =
      locale === "en"
        ? `${PRICE_SYNC_META.sourceSummaryEn} (${PRICE_SYNC_META.updatedDate}). Compare flat-rate IDE plans or private vLLM GPUs:`
        : `${PRICE_SYNC_META.sourceSummaryZh}（${PRICE_SYNC_META.updatedDate}）。不想折腾号池限流，也可直接对比国内大厂包月套餐：`;
  }

  if (rowsTarget) {
    rowsTarget.innerHTML = view.rowsHtml;
    bindAffiliateLinks(rowsTarget);
  }
  renderLiveFeed();
}

function renderLiveFeed() {
  if (!liveFeedRows) return;
  const feed = buildLiveFeedRowsHtml({
    locale,
    currency: state.currency,
    query: state.liveQuery,
    showAll: state.liveShowAll,
  });
  liveFeedRows.innerHTML = feed.html;
  if (liveFeedMeta) {
    liveFeedMeta.textContent =
      locale === "en"
        ? `Synced ${PRICE_SYNC_META.updatedDate} · ${PRICE_SYNC_META.liveRelaysSyncedCount || 7} New-API relays (${PRICE_SYNC_META.liveRelayGroupsCount || 140} groups) + ${PRICE_SYNC_META.openRouterModelsCount} OpenRouter models`
        : `最新抓取 ${PRICE_SYNC_META.updatedDate} · 已同步 ${PRICE_SYNC_META.liveRelaysSyncedCount || 7} 家中转站 ${PRICE_SYNC_META.liveRelayGroupsCount || 140} 个分组 + ${PRICE_SYNC_META.openRouterModelsCount} 个 OpenRouter 模型`;
  }
  if (liveFeedToggle) {
    if (state.liveQuery || feed.total <= 8) {
      liveFeedToggle.style.display = "none";
    } else {
      liveFeedToggle.style.display = "inline-flex";
      liveFeedToggle.textContent = state.liveShowAll
        ? locale === "zh"
          ? "收起列表"
          : "Show top 8"
        : locale === "zh"
          ? `展开全部 ${feed.total} 条实时抓取记录`
          : `Show all ${feed.total} live crawled entries`;
    }
  }
}

liveFeedSearch?.addEventListener("input", () => {
  state.liveQuery = liveFeedSearch.value || "";
  renderLiveFeed();
});

liveFeedToggle?.addEventListener("click", () => {
  state.liveShowAll = !state.liveShowAll;
  renderLiveFeed();
});

modelTabs?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-model]");
  if (!button) return;
  state.model = button.dataset.model;
  renderTabs();
  renderTable();
});

sortTabs?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-sort]");
  if (!button) return;
  state.sort = button.dataset.sort;
  renderTabs();
  renderTable();
});

mountUpstreamStatusStrip();
mountWorkbenchControls();
bindAffiliateLinks(document);
renderTabs();
renderTable();
