import { readJson, sendJson } from "./_utils.js";
import {
  checkAdminLoginAllowed,
  clearAdminLoginFailures,
  clientIpFromReq,
  deleteContactMessage,
  hashIp,
  issueAdminSessionToken,
  listContactMessages,
  recordAdminLoginFailure,
  updateContactMessage,
  verifyAdminKey,
  verifyAdminRequest,
} from "../lib/contact-store.js";

export default async function adminHandler(req, res, pathname) {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    });
    res.end();
    return;
  }

  // POST /api/admin/login
  if (pathname === "/api/admin/login" && req.method === "POST") {
    const ipHash = hashIp(clientIpFromReq(req));
    if (!checkAdminLoginAllowed(ipHash)) {
      return sendJson(res, 429, { error: "Too many failed login attempts. Try again in 15 minutes." });
    }

    let body;
    try {
      body = await readJson(req);
    } catch {
      return sendJson(res, 400, { error: "Invalid JSON body." });
    }

    if (!verifyAdminKey(body?.key)) {
      recordAdminLoginFailure(ipHash);
      return sendJson(res, 401, { error: "Invalid admin access key." });
    }

    clearAdminLoginFailures(ipHash);
    const token = await issueAdminSessionToken();
    return sendJson(res, 200, { ok: true, token });
  }

  // All remaining /api/admin/* routes require valid admin auth
  const authed = await verifyAdminRequest(req);
  if (!authed) {
    return sendJson(res, 401, { error: "Unauthorized. Admin sign-in required." });
  }

  // GET /api/admin/messages
  if (pathname === "/api/admin/messages" && req.method === "GET") {
    const messages = await listContactMessages();
    return sendJson(res, 200, { ok: true, messages });
  }

  // PATCH or DELETE /api/admin/messages/:id
  const match = pathname.match(/^\/api\/admin\/messages\/([A-Za-z0-9_-]+)$/);
  if (match) {
    const msgId = match[1];
    if (req.method === "PATCH") {
      let patch;
      try {
        patch = await readJson(req);
      } catch {
        return sendJson(res, 400, { error: "Invalid JSON body." });
      }
      const updated = await updateContactMessage(msgId, patch || {});
      if (!updated) return sendJson(res, 404, { error: "Message not found." });
      return sendJson(res, 200, { ok: true, message: updated });
    }
    if (req.method === "DELETE") {
      const ok = await deleteContactMessage(msgId);
      if (!ok) return sendJson(res, 404, { error: "Message not found." });
      return sendJson(res, 200, { ok: true });
    }
  }

  return sendJson(res, 404, { error: "Admin endpoint not found." });
}
