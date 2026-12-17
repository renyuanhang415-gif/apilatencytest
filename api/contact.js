import { createHmac } from "node:crypto";
import { methodNotAllowed, readJson, sendJson } from "./_utils.js";
import {
  appendContactMessage,
  checkContactRateLimit,
  clientIpFromReq,
  hashIp,
} from "../lib/contact-store.js";

function cleanText(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function normalizeCategory(raw, note, source) {
  const val = String(raw || "").trim().toLowerCase();
  if (["bug", "feature", "partnership", "waitlist", "feedback"].includes(val)) return val;
  const combined = `${note} ${source}`.toLowerCase();
  if (combined.includes("waitlist") || combined.includes("webhook alert")) return "waitlist";
  if (combined.includes("partner") || combined.includes("合作") || combined.includes("收录")) return "partnership";
  if (combined.includes("bug") || combined.includes("error") || combined.includes("报错")) return "bug";
  return "feedback";
}

const DEFAULT_WEB3FORMS_KEY = "6345c5db-689d-4beb-a4d5-493f7c74e7bd";
const SIMPLE_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function feishuSign(timestamp, secret) {
  return createHmac("sha256", `${timestamp}\n${secret}`).digest("base64");
}

async function tryForwardToWeb3Forms(record) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY || DEFAULT_WEB3FORMS_KEY;
  if (!accessKey) return;
  try {
    const isEmail = SIMPLE_EMAIL_RE.test(record.contact);
    const catUpper = String(record.category || "feedback").toUpperCase();
    const body = {
      access_key: accessKey,
      subject: `[API Latency Test · ${catUpper}] ${record.name}`,
      from_name: "API Latency Test Inbox",
      name: record.name,
      email: isEmail ? record.contact : "noreply@apilatencytest.com",
      "Contact / Reply Handle": record.contact,
      Category: catUpper,
      "Source Page": record.source,
      Locale: record.locale,
      message: record.note,
      botcheck: "",
    };
    if (isEmail) body.replyto = record.contact;
    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });
  } catch {
    // Never fail user submission if optional email relay is unreachable
  }
}

async function tryForwardToFeishu(record) {
  const webhook = process.env.FEISHU_CONTACT_WEBHOOK;
  const secret = process.env.FEISHU_CONTACT_SECRET;
  if (!webhook || !secret) return;
  try {
    const timestamp = Math.floor(Date.now() / 1000);
    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        timestamp: String(timestamp),
        sign: feishuSign(timestamp, secret),
        msg_type: "text",
        content: {
          text: [
            `[API Latency Test 新留言 · ${record.category.toUpperCase()}]`,
            `称呼：${record.name}`,
            `联系方式：${record.contact}`,
            `内容：${record.note}`,
            `来源：${record.source}`,
            `时间：${record.createdAt}`,
          ].join("\n"),
        },
      }),
    });
  } catch {
    // Never fail user submission if optional webhook is unreachable
  }
}

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }
  if (req.method !== "POST") return methodNotAllowed(res);

  let payload;
  try {
    payload = await readJson(req);
  } catch {
    return sendJson(res, 400, { error: "Invalid JSON body." });
  }

  // Honeypot anti-bot field: silently accept without saving
  if (payload?.website) {
    return sendJson(res, 200, { ok: true });
  }

  const ipHash = hashIp(clientIpFromReq(req));
  if (!checkContactRateLimit(ipHash)) {
    return sendJson(res, 429, { error: "Too many submissions. Please try again in a few minutes." });
  }

  const name = cleanText(payload.name, 60);
  const contact = cleanText(payload.contact || payload.email, 140);
  const note = cleanText(payload.note || payload.message, 2000);
  const source = cleanText(payload.source || req.headers.referer, 200) || "/contact";
  const locale = cleanText(payload.locale, 12) || "en";

  if (!name || !contact || !note) {
    return sendJson(res, 400, { error: "Name, contact info, and message are required." });
  }

  const category = normalizeCategory(payload.category, note, source);
  const saved = await appendContactMessage({
    category,
    name,
    contact,
    note,
    source,
    locale,
    ipHash,
    userAgent: req.headers["user-agent"] || "",
  });

  void tryForwardToFeishu(saved);
  if (!payload?.emailNotified) {
    void tryForwardToWeb3Forms(saved);
  }

  return sendJson(res, 200, { ok: true, id: saved.id });
}
