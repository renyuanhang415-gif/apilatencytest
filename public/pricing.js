import { mountUpstreamStatusStrip } from "/upstream-status.js";
import { brandSvgFor, providerAvatarHtml } from "/brand-icons.js";
import { bindAffiliateLinks, resolveProviderUrl } from "/affiliate-config.js";
import {
  PRICE_SYNC_META,
  VOLUME_PRESETS,
  CACHE_PRESETS,
  CHANNEL_KINDS,
  MODEL_CONFIGS,
  PRICING_COPY,
  FX_CNY_PER_USD,
  formatMoney,
  formatMultiplierVsOfficial,
  renderVerificationBarsHtml,
  buildPricingView,
} from "/pricing-data.js";

const locale = document.body.dataset.locale === "en" ? "en" : "zh";
const c = PRICING_COPY[locale];

const state = {
  model: "gpt63astra",
  sort: locale === "zh" ? "recommended" : "bill",
  kind: "all",
  rateMode: "price",
  invoiceOnly: false,
  currency: locale === "en" ? "USD" : "CNY",
  volumeId: "coding",
  cacheId: 65,
  search: "",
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

const modelRibbon = document.querySelector("[data-model-ribbon]");
const searchInput = document.querySelector("[data-price-search]");
const clearSearchBtn = document.querySelector("[data-price-search-clear]");
const kindPills = document.querySelector("[data-kind-pills]");
const volumePills = document.querySelector("[data-volume-pills]");
const cachePills = document.querySelector("[data-cache-pills]");
const sortSelect = document.querySelector("[data-sort-select]");
const currencySwitch = document.querySelector("[data-currency-switch]");
const invoiceBtn = document.querySelector("[data-invoice-only]");
const rateModeToggle = document.querySelector("[data-rate-mode-toggle]");
const rowsTarget = document.querySelector("[data-price-rows]");
const updatedAtEls = document.querySelectorAll("[data-updated-at]");
const sampleCountEl = document.querySelector("[data-sample-count]");
const lowestMultEl = document.querySelector("[data-lowest-mult]");
const officialInlineEl = document.querySelector("[data-official-inline]");
const testModelLinks = document.querySelectorAll("[data-test-active-model]");
const sortHintEl = document.querySelector("[data-sort-hint]");

let latestView = null;

function formatSiblingGroupLabel(groupName = "") {
  if (locale !== "en") return groupName;
  return String(groupName)
    .replace(/【|】/g, " ")
    .replace(/不降智/g, "No-Fallback")
    .replace(/特惠|特价/g, "Promo")
    .replace(/福利/g, "Bonus")
    .replace(/独享/g, "Dedicated")
    .replace(/满血/g, "Full")
    .replace(/企业级|企业分组|企业/g, "Enterprise")
    .replace(/官转|官K|官key/gi, "Official-Key")
    .replace(/稳定版|稳定/g, "Stable")
    .replace(/国模之光|国模聚合|国模/g, "CN-Flagship")
    .replace(/真0注入开透传|0注入透传|0注入/g, "0-Inject-Pass")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderControls() {
  if (modelRibbon) {
    modelRibbon.innerHTML = MODEL_CONFIGS.map(
      (m) =>
        `<button type="button" class="pt-ribbon-pill ${m.key === state.model ? "is-active" : ""}" data-model="${m.key}"><span class="inline-brand-icon" aria-hidden="true">${brandSvgFor(m.label)}</span><span>${m.shortLabel || m.label}</span></button>`
    ).join("");
  }

  if (kindPills) {
    kindPills.innerHTML = CHANNEL_KINDS.map(
      (k) =>
        `<button type="button" class="pt-seg-pill ${k.id === state.kind ? "is-active" : ""}" data-kind="${k.id}">${locale === "zh" ? k.labelZh : k.labelEn}</button>`
    ).join("");
  }

  if (volumePills) {
    volumePills.innerHTML = VOLUME_PRESETS.map(
      (v) =>
        `<button type="button" class="pt-mini-pill ${v.id === state.volumeId ? "is-active" : ""}" data-volume="${v.id}" title="${locale === "zh" ? v.subZh : v.subEn}">${locale === "zh" ? v.labelZh : v.labelEn}</button>`
    ).join("");
  }

  if (cachePills) {
    cachePills.innerHTML = CACHE_PRESETS.map(
      (p) =>
        `<button type="button" class="pt-mini-pill ${p.id === state.cacheId ? "is-active" : ""}" data-cache="${p.id}">${locale === "zh" ? p.labelZh : p.labelEn}</button>`
    ).join("");
  }

  if (sortSelect && !sortSelect.options.length) {
    const entries = [
      ["recommended", c.sorts.recommended],
      ["bill", c.sorts.bill],
      ["price", c.sorts.price],
      ["official", c.sorts.official],
    ];
    sortSelect.innerHTML = entries
      .map(([val, label]) => `<option value="${val}" ${val === state.sort ? "selected" : ""}>${label}</option>`)
      .join("");
  } else if (sortSelect) {
    sortSelect.value = state.sort;
  }

  if (currencySwitch) {
    currencySwitch.querySelectorAll("[data-currency]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.currency === state.currency);
    });
  }

  if (invoiceBtn) {
    invoiceBtn.classList.toggle("is-active", Boolean(state.invoiceOnly));
  }

  if (rateModeToggle) {
    rateModeToggle.querySelectorAll("[data-rate-mode]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.rateMode === state.rateMode);
    });
  }
}

function renderTable() {
  const view = buildPricingView({
    locale,
    modelKey: state.model,
    currency: state.currency,
    sort: state.sort,
    kind: state.kind,
    rateMode: state.rateMode,
    invoiceOnly: state.invoiceOnly,
    volumeId: state.volumeId,
    cacheId: state.cacheId,
    search: state.search,
  });
  latestView = view;

  updatedAtEls.forEach((el) => {
    el.textContent = view.updatedDate;
  });
  if (sampleCountEl) {
    sampleCountEl.textContent =
      locale === "zh"
        ? `已核验 ${view.verifiedEndpointsCount} 个正规官方与云网关 (${view.rowsCount} 家在列)`
        : `${view.verifiedEndpointsCount} official & cloud endpoints (${view.rowsCount} listed)`;
  }
  if (lowestMultEl) {
    lowestMultEl.textContent =
      locale === "zh"
        ? `${view.model.shortLabel} 最低 ${view.minMultFormatted} (${view.minInputFormatted}/M)`
        : `${view.model.shortLabel} from ${view.minMultFormatted} (${view.minInputFormatted}/M)`;
  }
  if (officialInlineEl) {
    officialInlineEl.textContent =
      locale === "zh"
        ? `官方基准 1.00x：输入 / 输出 ${view.officialRefFormatted}`
        : `Official 1.00x baseline: In / Out ${view.officialRefFormatted}`;
  }
  testModelLinks.forEach((a) => {
    a.setAttribute("href", c.testHref(view.model.label));
    if (a.dataset.dynamicLabel === "1") {
      a.textContent = locale === "zh" ? `在线测 ${view.model.label} 真伪 ↗` : `Verify ${view.model.label} Live ↗`;
    }
  });
  if (sortHintEl) {
    if (locale === "zh") {
      sortHintEl.textContent =
        state.sort === "recommended"
          ? `当前为合规优选排序：仅收录官方直连、国内持牌专票云与正规网关（月费按 ${view.volume.labelZh} · ${view.cachePreset.labelZh} 实时估算）`
          : `当前按 ${c.sorts[state.sort]} 排序 · 月费按 ${view.volume.labelZh} + ${view.cachePreset.labelZh} 命中率实时估算`;
    } else {
      sortHintEl.textContent = `Sorted by ${c.sorts[state.sort]} · Est. monthly bill simulated at ${view.volume.labelEn} (${view.cachePreset.labelEn})`;
    }
  }

  if (rowsTarget) {
    rowsTarget.innerHTML = view.rowsHtml;
    bindAffiliateLinks(rowsTarget);
  }
}

/* ---------- PriceAI-Style Right-Side Station Detail & Sibling Groups Drawer ---------- */
function ensureDrawerDom() {
  let backdrop = document.querySelector("[data-pt-drawer-backdrop]");
  if (backdrop) return backdrop;
  backdrop = document.createElement("div");
  backdrop.className = "pt-drawer-backdrop";
  backdrop.setAttribute("data-pt-drawer-backdrop", "1");
  backdrop.innerHTML = `
    <aside class="pt-drawer" role="dialog" aria-modal="true" aria-label="Channel details" data-pt-drawer-panel></aside>
  `;
  document.body.appendChild(backdrop);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop || e.target.closest("[data-close-drawer]")) {
      backdrop.classList.remove("is-open");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      backdrop.classList.remove("is-open");
      document.querySelector("[data-pt-submit-backdrop]")?.classList.remove("is-open");
    }
  });
  return backdrop;
}

function openStationDrawer(rowId) {
  if (!latestView) return;
  const hit = latestView.sortedRows.find((x) => x.row.id === rowId);
  if (!hit) return;

  const { row, rates, monthlyBill, effMult, siblings, telemetry } = hit;
  const m = latestView.model;
  const cur = state.currency;
  const offIn = latestView.officialInVal;
  const offOut = latestView.officialOutVal;
  const offCache = latestView.officialCachedVal;
  const multStr = formatMultiplierVsOfficial(rates.inUsd, m.officialInUsd);
  const foldText =
    locale === "zh"
      ? effMult >= 0.99
        ? "官方原价"
        : `${(effMult * 10).toFixed(effMult * 10 < 1 ? 2 : 1).replace(/\.0$/, "")} 折`
      : `${Math.round(effMult * 100)}% of list`;

  const placement = locale === "en" ? "pricing_en_drawer" : "pricing_zh_drawer";
  const siteUrl = row.affKey ? resolveProviderUrl(row.affKey, placement) : row.url;
  const siteRel = row.affKey ? "sponsored nofollow noopener" : "noopener noreferrer nofollow";
  const siteAffAttr = row.affKey
    ? ` data-aff-provider="${escapeHtml(row.affKey)}" data-aff-placement="${placement}"`
    : "";

  const is7to1 = /7:1/.test(row.rechargeText || "");
  const rawGroupMult = is7to1 ? (effMult / 1).toFixed(3).replace(/0+$/, "").replace(/\.$/, "") : multStr.replace("x", "");
  const rechargeShort = is7to1 ? "7:1 (1x)" : /^1:1/.test(row.rechargeText || "") ? "1:1 (0.143x)" : row.rechargeText || "Direct";

  const siblingsHtml =
    siblings.length > 0
      ? `
      <div class="pt-drawer-section">
        <h4>${locale === "zh" ? `同站全部可用分组 (${m.shortLabel} · 共 ${siblings.length} 个)` : `All Active Groups on ${row.name} (${siblings.length})`}</h4>
        <div class="pt-sibling-list">
          ${siblings
            .map((g) => {
              const gValIn = cur === "USD" ? g.inputCny / FX_CNY_PER_USD : g.inputCny;
              const gValOut = cur === "USD" ? g.outputCny / FX_CNY_PER_USD : g.outputCny;
              const gMult = formatMultiplierVsOfficial(g.inputCny / FX_CNY_PER_USD, m.officialInUsd);
              return `<div class="pt-sibling-item">
                <div>
                  <strong>${escapeHtml(formatSiblingGroupLabel(g.group))}</strong>
                  <small>${locale === "zh" ? "输入" : "In"} ${formatMoney(gValIn, cur, locale)} · ${locale === "zh" ? "输出" : "Out"} ${formatMoney(gValOut, cur, locale)}</small>
                </div>
                <span class="pa-pill pa-pill-emerald">${gMult}</span>
              </div>`;
            })
            .join("")}
        </div>
      </div>`
      : "";

  const backdrop = ensureDrawerDom();
  const panel = backdrop.querySelector("[data-pt-drawer-panel]");
  panel.innerHTML = `
    <div class="pt-drawer-head">
      <div class="pt-station-cell">
        ${providerAvatarHtml(row.name, Boolean(row.officialBrand))}
        <div>
          <strong style="font-size:16px;color:#202829">${escapeHtml(row.name)}</strong>
          <div class="pt-station-tags" style="margin-top:3px">
            <span class="pt-meta-tag">${escapeHtml(row.sys || "API")}</span>
            <span class="pt-meta-tag">${escapeHtml(row.group)}</span>
          </div>
        </div>
      </div>
      <button type="button" class="pt-drawer-close" data-close-drawer aria-label="Close">×</button>
    </div>

    <div class="pt-drawer-body">
      <div class="pt-drawer-hero-mult">
        <div>
          <span class="pt-drawer-big">${multStr}</span>
          <span class="pa-pill pa-pill-emerald">${escapeHtml(foldText)}</span>
        </div>
        <small>${escapeHtml(m.label)} · ${cur} / 1M Tokens</small>
      </div>

      <div class="hv-drawer-pulse-row">
        <div>
          <span class="${telemetry.isReachable ? "hv-up-ok" : "hv-up-warn"}">${escapeHtml(locale === "zh" ? `网关${telemetry.statusLabel}` : `HTTPS ${telemetry.statusLabel}`)}</span>
          <span class="hv-lat-num">${escapeHtml(locale === "zh" ? `握手 ${telemetry.pingLabel}` : `${telemetry.pingLabel} RTT`)}</span>
          <span class="hv-spoof-tag is-${telemetry.archTone}">${escapeHtml(locale === "zh" ? `架构：${telemetry.archLabel}` : `Tier: ${telemetry.archLabel}`)}</span>
        </div>
        ${renderVerificationBarsHtml(telemetry, locale)}
      </div>

      <table class="pt-compare-micro">
        <thead>
          <tr>
            <th>${cur} / 1M Token</th>
            <th>${locale === "zh" ? "本线路" : "This Channel"}</th>
            <th>${locale === "zh" ? "官方基准" : "Official List"}</th>
            <th>${locale === "zh" ? "相对" : "Relative"}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>${locale === "zh" ? "输入单价" : "Input"}</td>
            <td><strong>${formatMoney(rates.input, cur, locale)}</strong></td>
            <td>${formatMoney(offIn, cur, locale)}</td>
            <td><span class="pa-pill pa-pill-emerald">${escapeHtml(foldText)}</span></td>
          </tr>
          <tr>
            <td>${locale === "zh" ? "输出单价" : "Output"}</td>
            <td><strong>${formatMoney(rates.output, cur, locale)}</strong></td>
            <td>${formatMoney(offOut, cur, locale)}</td>
            <td><span class="pa-pill pa-pill-emerald">${escapeHtml(foldText)}</span></td>
          </tr>
          <tr>
            <td>${locale === "zh" ? "缓存命中读" : "Cache Read"}</td>
            <td><strong>${formatMoney(rates.cached, cur, locale)}</strong></td>
            <td>${formatMoney(offCache, cur, locale)}</td>
            <td>${rates.cached < rates.input * 0.98 ? `<span class="pa-pill pa-pill-emerald">-${Math.round((1 - rates.cached / rates.input) * 100)}%</span>` : "—"}</td>
          </tr>
          <tr>
            <td>${locale === "zh" ? `模拟月费 (${latestView.volume.labelZh})` : `Est. Bill (${latestView.volume.labelEn})`}</td>
            <td><strong>${formatMoney(monthlyBill, cur, locale, true)}</strong></td>
            <td>${formatMoney(latestView.officialInVal * 15 + latestView.officialOutVal * 8, cur, locale, true)}</td>
            <td>${latestView.cachePreset.labelZh && locale === "zh" ? latestView.cachePreset.labelZh : latestView.cachePreset.labelEn}</td>
          </tr>
        </tbody>
      </table>

      <div class="pt-drawer-section">
        <h4>${locale === "zh" ? "价格构成换算" : "Multiplier Breakdown"}</h4>
        <div class="pt-formula-row">
          <div class="pt-formula-box"><small>${locale === "zh" ? "充值规则" : "Recharge"}</small><strong>${escapeHtml(rechargeShort)}</strong></div>
          <span>×</span>
          <div class="pt-formula-box"><small>${locale === "zh" ? "分组系数" : "Group Rate"}</small><strong>${escapeHtml(String(rawGroupMult))}</strong></div>
          <span>=</span>
          <div class="pt-formula-box is-res"><small>${locale === "zh" ? "综合相对官方" : "Effective vs Official"}</small><strong>${multStr}</strong></div>
        </div>
      </div>

      ${siblingsHtml}

      <div class="pt-drawer-note">
        ${
          locale === "zh"
            ? "合规说明：本站仅收录具备公开透明标价的模型官方、持牌云厂商与正规开源网关，不代售任何 API 额度。手头已有任意兼容接口，可点击下方按钮实测真实流式延迟（TTFT）。"
            : "Note: Independent price benchmark covering official labs, hyperscalers, and 0%-markup clouds. Verify live streaming TTFT and schema compatibility below."
        }
      </div>
    </div>

    <div class="pt-drawer-foot">
      <a class="pa-btn-soft" href="${escapeHtml(c.testHref(m.label))}">${locale === "zh" ? "在线测真伪与延迟" : "Verify Fingerprint Live"}</a>
      <a class="pa-btn-emerald" href="${escapeHtml(siteUrl)}" target="_blank" rel="${siteRel}"${siteAffAttr}>${locale === "zh" ? "去官网 ↗" : "Visit Website ↗"}</a>
    </div>
  `;
  bindAffiliateLinks(panel);
  backdrop.classList.add("is-open");
}

/* ---------- "申请收录 / Submit Relay" B2B Onboarding Modal ---------- */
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
  }
  backdrop.classList.add("is-open");
}

/* ---------- Event Wiring ---------- */
modelRibbon?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-model]");
  if (!btn) return;
  state.model = btn.dataset.model;
  renderControls();
  renderTable();
});

kindPills?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-kind]");
  if (!btn) return;
  state.kind = btn.dataset.kind;
  renderControls();
  renderTable();
});

volumePills?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-volume]");
  if (!btn) return;
  state.volumeId = btn.dataset.volume;
  renderControls();
  renderTable();
});

cachePills?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cache]");
  if (!btn) return;
  state.cacheId = Number(btn.dataset.cache);
  renderControls();
  renderTable();
});

sortSelect?.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderTable();
});

currencySwitch?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-currency]");
  if (!btn) return;
  state.currency = btn.dataset.currency === "CNY" ? "CNY" : "USD";
  renderControls();
  renderTable();
});

invoiceBtn?.addEventListener("click", () => {
  state.invoiceOnly = !state.invoiceOnly;
  renderControls();
  renderTable();
});

rateModeToggle?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-rate-mode]");
  if (!btn) return;
  state.rateMode = btn.dataset.rateMode === "discount" ? "discount" : "price";
  renderControls();
  renderTable();
});

searchInput?.addEventListener("input", () => {
  state.search = searchInput.value || "";
  clearSearchBtn?.classList.toggle("is-visible", Boolean(state.search.trim()));
  renderTable();
});

clearSearchBtn?.addEventListener("click", () => {
  state.search = "";
  if (searchInput) {
    searchInput.value = "";
    searchInput.focus();
  }
  clearSearchBtn.classList.remove("is-visible");
  renderTable();
});

rowsTarget?.addEventListener("click", (e) => {
  if (e.target.closest("a")) return;
  const trigger = e.target.closest("[data-open-drawer]") || e.target.closest("tr[data-row-id]");
  if (!trigger) return;
  const rowId = trigger.dataset.openDrawer || trigger.dataset.rowId;
  if (rowId) openStationDrawer(rowId);
});

document.querySelectorAll("[data-open-submit-modal]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openSubmitModal();
  });
});

document.querySelectorAll("[data-dismiss-notice]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest("[data-notice-bar]")?.remove();
  });
});

mountUpstreamStatusStrip();
bindAffiliateLinks(document);
renderControls();
renderTable();
