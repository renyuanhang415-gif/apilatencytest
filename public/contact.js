import { mountUpstreamStatusStrip } from "/upstream-status.js";

mountUpstreamStatusStrip();

const form = document.querySelector("[data-contact-form]");
const statusEl = document.querySelector("[data-contact-status]");
const locale = (document.body.dataset.locale || document.documentElement.lang || "en").toLowerCase().startsWith("zh")
  ? "zh"
  : "en";

// Pre-select partnership / sponsor topic when arriving from ?category=partnership&slot=...
try {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("category");
  const slot = params.get("slot");
  const catSelect = form?.querySelector('select[name="category"]');
  const noteArea = form?.querySelector('textarea[name="note"]');
  if (cat && catSelect && Array.from(catSelect.options).some((o) => o.value === cat)) {
    catSelect.value = cat;
  }
  if (slot && noteArea && !noteArea.value) {
    noteArea.value = locale === "zh"
      ? `合作/赞助位咨询（来源页面：${slot}）：`
      : `Sponsor / Gateway listing inquiry (Placement: ${slot}): `;
  }
} catch {}

const copy = {
  zh: {
    missing: "请把称呼、联系方式和备注内容填写完整。",
    sending: "正在加密发送至内部后台…",
    sent: (id) => `留言已送达内部管理后台（编号 #${id.slice(-6)}），我们会尽快查看并联系你。`,
    failed: "发送失败，请检查网络后稍后再试。",
    verifyTitle: "请先完成滑动验证",
    verifySubtitle: "滑到最右侧即可直接送达内部收件箱。",
    verifyDrag: "按住滑块拖到最右侧",
    verifySuccess: "验证通过，正在发送",
    verifyCancel: "取消",
    verifyClose: "关闭验证窗口",
    verifyHandle: "拖动滑块完成验证",
  },
  en: {
    missing: "Please fill in your name, contact handle, and message.",
    sending: "Sending directly to our private team inbox…",
    sent: (id) => `Message received in our private team inbox (Ref #${id.slice(-6)}). We will review it shortly.`,
    failed: "Submission failed. Please check your connection and try again.",
    verifyTitle: "Complete the slider check",
    verifySubtitle: "Slide to the right to deliver your message directly to our team.",
    verifyDrag: "Drag the slider all the way to the right",
    verifySuccess: "Verified. Sending",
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

async function submitContact(payload) {
  if (!statusEl) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  statusEl.className = "contact-status";
  statusEl.textContent = copy[locale].sending;

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || copy[locale].failed);

    form.reset();
    statusEl.className = "contact-status is-pass";
    statusEl.textContent = copy[locale].sent(String(data.id || "ok"));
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
