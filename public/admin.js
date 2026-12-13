const TOKEN_KEY = "alt_admin_session_v1";

const authGateEl = document.querySelector("[data-auth-gate]");
const dashboardEl = document.querySelector("[data-admin-dashboard]");
const logoutBtn = document.querySelector("[data-admin-logout]");
const loginForm = document.querySelector("[data-admin-login-form]");
const keyInput = document.querySelector("#adminKeyInput");
const toggleKeyBtn = document.querySelector("[data-toggle-admin-key]");
const rememberCheck = document.querySelector("[data-remember-device]");
const loginBtn = document.querySelector("[data-login-btn]");
const loginErrorEl = document.querySelector("[data-login-error]");

const kpiTotalEl = document.querySelector("[data-kpi-total]");
const kpiUnreadEl = document.querySelector("[data-kpi-unread]");
const kpiLeadsEl = document.querySelector("[data-kpi-leads]");
const kpiResolvedEl = document.querySelector("[data-kpi-resolved]");
const tbodyEl = document.querySelector("[data-inbox-tbody]");
const searchInput = document.querySelector("[data-search-inbox]");
const filterBtns = document.querySelectorAll("[data-filter-tab]");
const refreshBtn = document.querySelector("[data-refresh-inbox]");
const exportJsonBtn = document.querySelector("[data-export-json]");
const exportCsvBtn = document.querySelector("[data-export-csv]");

let allMessages = [];
let activeFilter = "all";
let drawerBackdrop = null;

function esc(v) {
  return String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getStoredToken() {
  return window.sessionStorage.getItem(TOKEN_KEY) || window.localStorage.getItem(TOKEN_KEY) || "";
}

function setStoredToken(token, remember) {
  window.sessionStorage.setItem(TOKEN_KEY, token);
  if (remember) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
}

function clearStoredToken() {
  window.sessionStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(TOKEN_KEY);
}

function fmtTime(iso) {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("zh-CN", { hour12: false, month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
}

function statusBadge(st) {
  if (st === "resolved") return `<span class="pa-pill pa-pill-emerald">已处理</span>`;
  if (st === "read") return `<span class="pa-pill pa-pill-slate">已读</span>`;
  return `<span class="pa-pill pa-pill-amber">未读</span>`;
}

function categoryBadge(cat) {
  const map = {
    bug: ["异常反馈", "pa-pill-amber"],
    feature: ["功能/模型", "pa-pill-slate"],
    partnership: ["商务合作", "pa-pill-emerald"],
    waitlist: ["告警预约", "pa-pill-emerald"],
    feedback: ["常规留言", "pa-pill-neutral"],
  };
  const [label, cls] = map[cat] || ["常规留言", "pa-pill-neutral"];
  return `<span class="pa-pill ${cls}">${label}</span>`;
}

async function apiFetch(url, options = {}) {
  const token = getStoredToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };
  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && url !== "/api/admin/login") {
    clearStoredToken();
    showAuthGate("会话已过期，请重新输入管理员密钥。");
    throw new Error("Unauthorized");
  }
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

function showAuthGate(errMsg = "") {
  authGateEl.hidden = false;
  dashboardEl.hidden = true;
  logoutBtn.hidden = true;
  if (drawerBackdrop) drawerBackdrop.hidden = true;
  if (errMsg) {
    loginErrorEl.textContent = errMsg;
    loginErrorEl.hidden = false;
  } else {
    loginErrorEl.hidden = true;
  }
}

function showDashboard() {
  authGateEl.hidden = true;
  dashboardEl.hidden = false;
  logoutBtn.hidden = false;
}

function updateKpis() {
  kpiTotalEl.textContent = String(allMessages.length);
  kpiUnreadEl.textContent = String(allMessages.filter((m) => m.status === "unread").length);
  kpiLeadsEl.textContent = String(allMessages.filter((m) => m.category === "partnership" || m.category === "waitlist").length);
  kpiResolvedEl.textContent = String(allMessages.filter((m) => m.status === "resolved").length);
}

function filteredMessages() {
  const q = (searchInput?.value || "").trim().toLowerCase();
  return allMessages.filter((m) => {
    if (activeFilter === "unread" && m.status !== "unread") return false;
    if (activeFilter === "resolved" && m.status !== "resolved") return false;
    if (["bug", "feature", "partnership", "waitlist"].includes(activeFilter) && m.category !== activeFilter) return false;
    if (!q) return true;
    return `${m.name} ${m.contact} ${m.note} ${m.source} ${m.adminMemo || ""}`.toLowerCase().includes(q);
  });
}

function renderTable() {
  updateKpis();
  const rows = filteredMessages();
  if (!rows.length) {
    tbodyEl.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#6f7778;padding:36px">当前筛选条件下暂无留言记录。</td></tr>`;
    return;
  }

  tbodyEl.innerHTML = rows
    .map(
      (m) => `<tr class="is-clickable" data-msg-id="${esc(m.id)}" style="${m.status === "unread" ? "background:#fcfdfb" : ""}">
        <td class="mono" style="font-size:12px;white-space:nowrap;color:#5a6061">${esc(fmtTime(m.createdAt))}</td>
        <td>${statusBadge(m.status)}</td>
        <td>${categoryBadge(m.category)}</td>
        <td>
          <div style="font-weight:700;color:#202829">${esc(m.name)}</div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:3px">
            <span class="mono" style="font-size:12px;color:#3f5e75">${esc(m.contact)}</span>
            <button type="button" class="pa-pill pa-pill-neutral" data-copy-contact="${esc(m.contact)}" style="border:0;cursor:pointer">复制</button>
          </div>
        </td>
        <td>
          <div class="admin-note-preview">${esc(m.note)}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:4px">
            <span class="mono" style="font-size:11px;color:#8c9596">来源: ${esc(m.source)}</span>
            ${m.hasKeyWarning ? `<span class="pa-pill pa-pill-danger">⚠ 疑似含密钥</span>` : ""}
            ${m.adminMemo ? `<span class="pa-pill pa-pill-slate">备注: ${esc(m.adminMemo.slice(0, 24))}</span>` : ""}
          </div>
        </td>
        <td class="is-num" style="white-space:nowrap">
          <button type="button" class="pa-btn-dark" data-open-msg="${esc(m.id)}" style="height:30px;padding:0 13px;font-size:11.5px">详情 / 备注 ›</button>
        </td>
      </tr>`
    )
    .join("");
}

function openMessageDrawer(msg) {
  if (!drawerBackdrop) {
    drawerBackdrop = document.createElement("div");
    drawerBackdrop.className = "pa-drawer-backdrop";
    drawerBackdrop.setAttribute("role", "dialog");
    drawerBackdrop.setAttribute("aria-modal", "true");
    drawerBackdrop.addEventListener("click", (e) => {
      if (e.target === drawerBackdrop) drawerBackdrop.hidden = true;
    });
    document.body.appendChild(drawerBackdrop);
  }

  drawerBackdrop.innerHTML = `
    <aside class="pa-drawer-panel">
      <div class="pa-drawer-head">
        <div>
          <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px">
            ${statusBadge(msg.status)}
            ${categoryBadge(msg.category)}
            <span class="mono" style="font-size:11.5px;color:#6f7778">#${esc(msg.id.slice(-6))}</span>
          </div>
          <strong style="font-size:18px;color:#202829">${esc(msg.name)}</strong>
        </div>
        <button type="button" class="pa-drawer-close" data-close-drawer aria-label="关闭">×</button>
      </div>

      <div class="pa-drawer-body">
        <table class="pa-drawer-kv">
          <tbody>
            <tr>
              <td>联系方式</td>
              <td>
                <span>${esc(msg.contact)}</span>
                <button type="button" class="pa-pill pa-pill-emerald" data-drawer-copy="${esc(msg.contact)}" style="border:0;cursor:pointer;margin-left:6px">复制</button>
              </td>
            </tr>
            <tr><td>提交时间</td><td>${esc(new Date(msg.createdAt).toLocaleString("zh-CN", { hour12: false }))}</td></tr>
            <tr><td>来源页面</td><td>${esc(msg.source)} (${esc(msg.locale || "en")})</td></tr>
            <tr><td>访客指纹</td><td>ip#${esc(msg.ipHash || "-")}</td></tr>
          </tbody>
        </table>

        <div>
          <div style="font-size:12.5px;font-weight:700;color:#202829;margin-bottom:6px">留言完整内容</div>
          <div class="admin-full-note">${esc(msg.note)}</div>
        </div>

        <div>
          <label for="drawerStatusSelect" style="display:block;font-size:12.5px;font-weight:700;color:#202829;margin-bottom:6px">跟进状态</label>
          <select id="drawerStatusSelect" style="width:100%;height:36px;padding:0 10px;border-radius:9px;border:1px solid #cfd6d8;font-size:13px">
            <option value="unread" ${msg.status === "unread" ? "selected" : ""}>未读 (Unread)</option>
            <option value="read" ${msg.status === "read" ? "selected" : ""}>已读跟进中 (Read)</option>
            <option value="resolved" ${msg.status === "resolved" ? "selected" : ""}>已处理归档 (Resolved)</option>
          </select>
        </div>

        <div>
          <label for="drawerAdminMemo" style="display:block;font-size:12.5px;font-weight:700;color:#202829;margin-bottom:6px">内部备注（仅管理员可见）</label>
          <textarea id="drawerAdminMemo" class="admin-memo-box" placeholder="记录回复进度、合作报价或排期说明…">${esc(msg.adminMemo || "")}</textarea>
        </div>
      </div>

      <div class="pa-drawer-foot">
        <button type="button" class="pa-btn-soft" data-delete-msg style="height:40px;color:#b91c1c;border-color:#fecaca">删除留言</button>
        <button type="button" class="pa-btn-dark" data-save-msg style="height:40px">保存状态与备注</button>
      </div>
    </aside>
  `;

  drawerBackdrop.querySelectorAll("[data-close-drawer]").forEach((b) =>
    b.addEventListener("click", () => {
      drawerBackdrop.hidden = true;
    })
  );

  const copyBtn = drawerBackdrop.querySelector("[data-drawer-copy]");
  copyBtn?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(msg.contact).catch(() => {});
    copyBtn.textContent = "已复制";
  });

  const saveBtn = drawerBackdrop.querySelector("[data-save-msg]");
  saveBtn?.addEventListener("click", async () => {
    const nextStatus = drawerBackdrop.querySelector("#drawerStatusSelect").value;
    const nextMemo = drawerBackdrop.querySelector("#drawerAdminMemo").value;
    saveBtn.disabled = true;
    saveBtn.textContent = "保存中…";
    try {
      const res = await apiFetch(`/api/admin/messages/${encodeURIComponent(msg.id)}`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus, adminMemo: nextMemo }),
      });
      const idx = allMessages.findIndex((x) => x.id === msg.id);
      if (idx !== -1) allMessages[idx] = res.message;
      renderTable();
      drawerBackdrop.hidden = true;
    } catch (err) {
      alert(err.message || "保存失败");
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = "保存状态与备注";
    }
  });

  const delBtn = drawerBackdrop.querySelector("[data-delete-msg]");
  delBtn?.addEventListener("click", async () => {
    if (!window.confirm(`确定永久删除来自「${msg.name}」的这条留言吗？`)) return;
    delBtn.disabled = true;
    try {
      await apiFetch(`/api/admin/messages/${encodeURIComponent(msg.id)}`, { method: "DELETE" });
      allMessages = allMessages.filter((x) => x.id !== msg.id);
      renderTable();
      drawerBackdrop.hidden = true;
    } catch (err) {
      alert(err.message || "删除失败");
      delBtn.disabled = false;
    }
  });

  drawerBackdrop.hidden = false;

  // Auto-mark unread -> read on open
  if (msg.status === "unread") {
    apiFetch(`/api/admin/messages/${encodeURIComponent(msg.id)}`, {
      method: "PATCH",
      body: JSON.stringify({ status: "read" }),
    })
      .then((res) => {
        const idx = allMessages.findIndex((x) => x.id === msg.id);
        if (idx !== -1) allMessages[idx] = res.message;
        const sel = drawerBackdrop?.querySelector("#drawerStatusSelect");
        if (sel && sel.value === "unread") sel.value = "read";
        renderTable();
      })
      .catch(() => {});
  }
}

async function loadInbox() {
  const data = await apiFetch("/api/admin/messages");
  allMessages = Array.isArray(data.messages) ? data.messages : [];
  showDashboard();
  renderTable();
}

toggleKeyBtn?.addEventListener("click", () => {
  const isPwd = keyInput.type === "password";
  keyInput.type = isPwd ? "text" : "password";
  toggleKeyBtn.textContent = isPwd ? "隐藏" : "显示";
});

loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  loginErrorEl.hidden = true;
  loginBtn.disabled = true;
  loginBtn.textContent = "正在校验密钥…";
  try {
    const res = await apiFetch("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ key: keyInput.value.trim() }),
    });
    setStoredToken(res.token, Boolean(rememberCheck?.checked));
    keyInput.value = "";
    await loadInbox();
  } catch (err) {
    loginErrorEl.textContent = err.message || "密钥校验失败";
    loginErrorEl.hidden = false;
  } finally {
    loginBtn.disabled = false;
    loginBtn.textContent = "验证并进入收件箱";
  }
});

logoutBtn?.addEventListener("click", () => {
  clearStoredToken();
  allMessages = [];
  showAuthGate();
});

refreshBtn?.addEventListener("click", () => {
  void loadInbox();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    activeFilter = btn.dataset.filterTab || "all";
    renderTable();
  });
});

searchInput?.addEventListener("input", renderTable);

tbodyEl?.addEventListener("click", async (e) => {
  const copyBtn = e.target.closest("[data-copy-contact]");
  if (copyBtn) {
    e.stopPropagation();
    await navigator.clipboard.writeText(copyBtn.dataset.copyContact || "").catch(() => {});
    copyBtn.textContent = "已复制";
    setTimeout(() => {
      copyBtn.textContent = "复制";
    }, 1200);
    return;
  }
  const tr = e.target.closest("tr[data-msg-id]");
  if (!tr) return;
  const hit = allMessages.find((m) => m.id === tr.dataset.msgId);
  if (hit) openMessageDrawer(hit);
});

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

exportJsonBtn?.addEventListener("click", () => {
  const stamp = new Date().toISOString().slice(0, 10);
  downloadBlob(JSON.stringify(allMessages, null, 2), `apilatencytest-inbox-${stamp}.json`, "application/json;charset=utf-8");
});

exportCsvBtn?.addEventListener("click", () => {
  const stamp = new Date().toISOString().slice(0, 10);
  const header = ["id", "createdAt", "status", "category", "name", "contact", "source", "note", "adminMemo"];
  const csvRows = [
    header.join(","),
    ...allMessages.map((m) =>
      header.map((k) => `"${String(m[k] ?? "").replaceAll('"', '""')}"`).join(",")
    ),
  ];
  downloadBlob("\uFEFF" + csvRows.join("\r\n"), `apilatencytest-inbox-${stamp}.csv`, "text/csv;charset=utf-8");
});

if (getStoredToken()) {
  loadInbox().catch(() => showAuthGate());
} else {
  showAuthGate();
}
