import { mountUpstreamStatusStrip } from "/upstream-status.js";

mountUpstreamStatusStrip();

const form = document.querySelector("[data-contact-form]");
const statusEl = document.querySelector("[data-contact-status]");
const locale = (document.body.dataset.locale || document.documentElement.lang || "en").toLowerCase().startsWith("zh")
  ? "zh"
  : "en";

const catSelect = form?.querySelector('select[name="category"]');
const noteArea = form?.querySelector('textarea[name="note"]');
const topicCards = document.querySelectorAll("[data-topic-card]");
const activeTopicLabel = document.querySelector("[data-active-topic-label]");
const tplBtn = document.querySelector("[data-insert-template]");
const charCountEl = document.querySelector("[data-note-count]");
const keyGuardEl = document.querySelector("[data-key-guard]");
const maskKeyBtn = document.querySelector("[data-mask-keys]");

const TOPIC_META = {
  en: {
    partnership: {
      label: "Track 01 · Gateway / MCP Listing & Sponsorship",
      placeholder:
        "Gateway or MCP server name, public docs URL, base endpoint, pricing model (0% markup / free tier), or preferred Sponsored row placement...",
      template:
        "Product / Gateway Name: \nWebsite & Docs URL: \nPublic Endpoint (/v1 or MCP): \nInquiry Type (Directory Listing / Sponsored Pinned Row): \nNotes: ",
    },
    bug: {
      label: "Track 02 · Endpoint Probe Bug / False Positive",
      placeholder:
        "Which base URL or provider failed, expected protocol behavior (/v1/models, SSE stream, /v1/messages), and exact HTTP error status...",
      template:
        "Provider / Gateway Tested: \nEndpoint Base URL (no API keys!): \nModel ID: \nObserved Error / Latency Behavior: ",
    },
    feature: {
      label: "Track 03 · Pricing Data Correction / New Model Request",
      placeholder:
        "Share the model or provider name, updated official token pricing ($ or ¥ per 1M), cache discount, and official pricing page link...",
      template:
        "Model / Provider: \nUpdated Rate (Input / Cached / Output per 1M): \nOfficial Pricing Source URL: ",
    },
    feedback: {
      label: "Track 04 · General Engineering Feedback",
      placeholder:
        "Share workflow suggestions, UI feedback, or benchmark methodology questions for the maintainer team...",
      template: "Page URL: \nSuggestion / Question: ",
    },
  },
  zh: {
    partnership: {
      label: "通道 01 · 网关 / MCP 收录申请与置顶赞助合作",
      placeholder:
        "请填写平台或远程 MCP 名称、官网与文档链接、接口协议特征（如免费额度 / 0加价 / 专票支持），或意向咨询的比价表置顶推荐位...",
      template:
        "平台 / 工具名称：\n官网与接口文档地址：\n合作类型（免费导航收录 / 比价表置顶赞助位）：\n补充说明：",
    },
    bug: {
      label: "通道 02 · 接口测速异常 / 误报排障反馈",
      placeholder:
        "请说明测试的服务商或网关类型、目标模型 ID、返回的 HTTP 状态码或流式卡顿现象（切勿粘贴真实 API Key）...",
      template:
        "测试网关 / 平台名称：\n接口 Base URL（勿填密钥）：\n测试模型 ID：\n报错现象或判定异常说明：",
    },
    feature: {
      label: "通道 03 · 官方价格勘误 / 新模型补充建议",
      placeholder:
        "哪个模型或云平台调整了输入/输出单价、缓存折扣或免费限额？欢迎附上官方定价页链接以便我们核实更新...",
      template:
        "涉及平台与模型：\n最新单价（输入 / 缓存 / 输出）：\n官方定价公告链接：",
    },
    feedback: {
      label: "通道 04 · 工具体验与综合改进建议",
      placeholder:
        "对测速指标、计算器逻辑或页面交互有任何改进想法，都可以直接告诉我们...",
      template: "相关页面：\n改进建议或问题：",
    },
  },
};

const SECRET_KEY_RE = /\b(sk-(?:proj-|ant-|or-v1-)?[A-Za-z0-9_-]{16,})\b/g;

function syncTopicUI(catValue) {
  const cat = TOPIC_META[locale][catValue] ? catValue : "bug";
  if (catSelect && catSelect.value !== cat) {
    catSelect.value = cat;
  }
  topicCards.forEach((btn) => {
    const active = btn.dataset.topicCard === cat;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
  const info = TOPIC_META[locale][cat];
  if (activeTopicLabel && info) {
    activeTopicLabel.textContent = info.label;
  }
  if (noteArea && info) {
    noteArea.placeholder = info.placeholder;
  }
}

function updateNoteTelemetry() {
  if (!noteArea) return;
  const val = noteArea.value || "";
  if (charCountEl) {
    charCountEl.textContent = `${val.length} / 2000`;
  }
  if (keyGuardEl) {
    SECRET_KEY_RE.lastIndex = 0;
    keyGuardEl.hidden = !SECRET_KEY_RE.test(val);
  }
}

topicCards.forEach((btn) => {
  btn.addEventListener("click", () => {
    syncTopicUI(btn.dataset.topicCard || "bug");
  });
});

catSelect?.addEventListener("change", () => {
  syncTopicUI(catSelect.value);
});

tplBtn?.addEventListener("click", () => {
  if (!noteArea) return;
  const cat = catSelect?.value || "bug";
  const tpl = TOPIC_META[locale]?.[cat]?.template || "";
  if (!tpl) return;
  if (!noteArea.value.trim()) {
    noteArea.value = tpl;
  } else if (!noteArea.value.includes(tpl.split("\n")[0])) {
    noteArea.value = `${tpl}\n${noteArea.value}`;
  }
  noteArea.focus();
  updateNoteTelemetry();
});

noteArea?.addEventListener("input", updateNoteTelemetry);

maskKeyBtn?.addEventListener("click", () => {
  if (!noteArea) return;
  noteArea.value = noteArea.value.replace(SECRET_KEY_RE, "sk-[REDACTED]");
  updateNoteTelemetry();
});

// Pre-select partnership / sponsor topic when arriving from ?category=partnership&slot=...
try {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("category");
  const slot = params.get("slot");
  if (cat && catSelect && Array.from(catSelect.options).some((o) => o.value === cat)) {
    syncTopicUI(cat);
  } else if (catSelect) {
    syncTopicUI(catSelect.value);
  }
  if (slot && noteArea && !noteArea.value) {
    noteArea.value =
      locale === "zh"
        ? `合作/赞助位咨询（来源页面：${slot}）：\n平台名称：\n官网地址：`
        : `Sponsor / Gateway listing inquiry (Placement: ${slot}):\nProduct URL: `;
    updateNoteTelemetry();
  }
} catch {
  if (catSelect) syncTopicUI(catSelect.value);
}

const copy = {
  zh: {
    missing: "请把称呼、回复联系方式和具体说明填写完整。",
    sending: "正在加密直传至内部管理收件箱…",
    sent: (id) => `留言已直达内部管理后台（回执编号 #${id.slice(-6)}），核实后我们会尽快回复你。`,
    failed: "发送失败，请检查网络连接后重试。",
    verifyTitle: "请先完成滑动验证",
    verifySubtitle: "向右滑到底即可防刷直达维护团队内部收件箱。",
    verifyDrag: "按住滑块拖到最右侧",
    verifySuccess: "验证通过，正在投递",
    verifyCancel: "取消",
    verifyClose: "关闭验证窗口",
    verifyHandle: "拖动滑块完成验证",
  },
  en: {
    missing: "Please complete your name, reply handle, and message details.",
    sending: "Delivering directly to our private maintainer inbox…",
    sent: (id) => `Delivered to private maintainer inbox (Ref #${id.slice(-6)}). We typically respond within 24–48h.`,
    failed: "Submission failed. Please check your connection and try again.",
    verifyTitle: "Quick human check",
    verifySubtitle: "Slide right to deliver your note directly to our engineering inbox.",
    verifyDrag: "Drag slider all the way right",
    verifySuccess: "Verified · Delivering",
    verifyCancel: "Cancel",
    verifyClose: "Close verification dialog",
    verifyHandle: "Drag slider to verify",
  },
};

let verificationModal = null;

function readContactPayload() {
  const formData = new FormData(form);
  return {
    category: String(formData.get("category") || "feedback").trim(),
    name: String(formData.get("name") || "").trim(),
    contact: String(formData.get("contact") || "").trim(),
    note: String(formData.get("note") || "").trim(),
    website: String(formData.get("website") || "").trim(),
    source: window.location.pathname,
    locale,
  };
}

function ensureVerificationModal() {
  if (verificationModal) return verificationModal;

  const overlay = document.createElement("div");
  overlay.className = "verify-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="verify-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-verify-title">
      <button class="verify-close" type="button" data-verify-close aria-label="${copy[locale].verifyClose}">×</button>
      <div class="verify-copy">
        <h3 id="contact-verify-title">${copy[locale].verifyTitle}</h3>
        <p>${copy[locale].verifySubtitle}</p>
      </div>
      <div class="verify-slider" data-verify-slider>
        <div class="verify-slider-fill" data-verify-fill></div>
        <div class="verify-slider-text" data-verify-label>${copy[locale].verifyDrag}</div>
        <button class="verify-thumb" type="button" data-verify-thumb aria-label="${copy[locale].verifyHandle}">
          <span>→</span>
        </button>
      </div>
      <div class="verify-actions">
        <button class="btn btn-secondary btn-small" type="button" data-verify-cancel>${copy[locale].verifyCancel}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const slider = overlay.querySelector("[data-verify-slider]");
  const fill = overlay.querySelector("[data-verify-fill]");
  const label = overlay.querySelector("[data-verify-label]");
  const thumb = overlay.querySelector("[data-verify-thumb]");
  const closeBtn = overlay.querySelector("[data-verify-close]");
  const cancelBtn = overlay.querySelector("[data-verify-cancel]");

  const state = {
    onSuccess: null,
    dragging: false,
    startX: 0,
    startOffset: 0,
    offset: 0,
  };

  function maxOffset() {
    return Math.max(0, slider.clientWidth - thumb.offsetWidth - 8);
  }

  function applyOffset(nextOffset) {
    const max = maxOffset();
    const clamped = Math.min(max, Math.max(0, nextOffset));
    state.offset = clamped;
    thumb.style.transform = `translateX(${clamped}px)`;
    fill.style.width = `${clamped + thumb.offsetWidth}px`;
    return max ? clamped / max : 0;
  }

  function resetVerification() {
    state.dragging = false;
    slider.classList.remove("is-success");
    label.textContent = copy[locale].verifyDrag;
    applyOffset(0);
  }

  function closeVerification() {
    overlay.hidden = true;
    document.body.classList.remove("verify-open");
    state.onSuccess = null;
    resetVerification();
  }

  function completeVerification() {
    slider.classList.add("is-success");
    label.textContent = copy[locale].verifySuccess;
    const onSuccess = state.onSuccess;
    window.setTimeout(() => {
      closeVerification();
      onSuccess?.();
    }, 220);
  }

  function handlePointerMove(event) {
    if (!state.dragging) return;
    const ratio = applyOffset(state.startOffset + event.clientX - state.startX);
    if (ratio >= 0.98) {
      state.dragging = false;
      completeVerification();
    }
  }

  function handlePointerUp() {
    if (!state.dragging) return;
    state.dragging = false;
    resetVerification();
  }

  thumb.addEventListener("pointerdown", (event) => {
    if (slider.classList.contains("is-success")) return;
    state.dragging = true;
    state.startX = event.clientX;
    state.startOffset = state.offset;
    thumb.setPointerCapture?.(event.pointerId);
  });
  window.addEventListener("pointermove", handlePointerMove);
  window.addEventListener("pointerup", handlePointerUp);
  closeBtn?.addEventListener("click", closeVerification);
  cancelBtn?.addEventListener("click", closeVerification);

  verificationModal = {
    open(onSuccess) {
      state.onSuccess = onSuccess;
      overlay.hidden = false;
      document.body.classList.add("verify-open");
      resetVerification();
    },
  };

  return verificationModal;
}

const WEB3FORMS_ACCESS_KEY = "6345c5db-689d-4beb-a4d5-493f7c74e7bd";
const SIMPLE_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function sendViaWeb3Forms(payload) {
  if (payload.website) return { ok: true, id: "honeypot" };
  const isEmail = SIMPLE_EMAIL_RE.test(payload.contact);
  const catUpper = String(payload.category || "feedback").toUpperCase();
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 8000);
  try {
    const body = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `[API Latency Test · ${catUpper}] ${payload.name}`,
      from_name: "API Latency Test Inbox",
      name: payload.name,
      email: isEmail ? payload.contact : "noreply@apilatencytest.com",
      "Contact / Reply Handle": payload.contact,
      Category: catUpper,
      "Source Page": `${window.location.origin}${payload.source || window.location.pathname}`,
      Locale: payload.locale || locale,
      message: payload.note,
      botcheck: "",
    };
    if (isEmail) {
      body.replyto = payload.contact;
    }
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    return {
      ok: Boolean(res.ok && data?.success),
      id: String(data?.data?.id || Date.now().toString(36)),
    };
  } catch {
    return { ok: false, id: "" };
  } finally {
    window.clearTimeout(timer);
  }
}

async function syncBackendInbox(payload, emailNotified) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, emailNotified }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || copy[locale].failed);
  return String(data.id || "ok");
}

async function submitContact(payload) {
  if (!statusEl) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const currentCat = catSelect?.value || "bug";
  submitBtn.disabled = true;
  statusEl.className = "contact-status";
  statusEl.textContent = copy[locale].sending;

  try {
    const emailResult = await sendViaWeb3Forms(payload);
    let refId = emailResult.id;

    if (emailResult.ok) {
      // Email already landed in Gmail; sync Render admin store without blocking on free-tier cold start
      const backendPromise = syncBackendInbox(payload, true).catch(() => "");
      const quickBackendId = await Promise.race([
        backendPromise,
        new Promise((resolve) => window.setTimeout(() => resolve(""), 2500)),
      ]);
      if (quickBackendId) refId = quickBackendId;
    } else {
      // Browser blocked third-party form API; fall back to Render backend (which forwards server-side)
      refId = await syncBackendInbox(payload, false);
    }

    form.reset();
    syncTopicUI(currentCat);
    updateNoteTelemetry();
    statusEl.className = "contact-status is-pass";
    statusEl.textContent = copy[locale].sent(String(refId || "ok"));
  } catch (error) {
    statusEl.className = "contact-status is-fail";
    statusEl.textContent = error.message || copy[locale].failed;
  } finally {
    submitBtn.disabled = false;
  }
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!statusEl) return;

  const payload = readContactPayload();
  if (!payload.name || !payload.contact || !payload.note) {
    statusEl.className = "contact-status is-fail";
    statusEl.textContent = copy[locale].missing;
    return;
  }

  ensureVerificationModal().open(() => {
    void submitContact(payload);
  });
});
