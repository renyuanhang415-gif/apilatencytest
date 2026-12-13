import { createHash, createHmac, pbkdf2Sync, randomBytes, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = process.env.CONTACT_DATA_DIR || path.join(__dirname, "..", "data");
const MESSAGES_FILE = path.join(DATA_DIR, "contact-messages.json");
const SECRET_FILE = path.join(DATA_DIR, ".session-secret");

// Salted 120,000-round PBKDF2-SHA256 hash of the private 96-bit Admin Access Key (plain text NEVER stored in git)
const ADMIN_PBKDF2_SALT = "025549e15018944b62f0848f59e338a8";
const ADMIN_PBKDF2_HASH_HEX = "f859cd205f14269e5000a4fbd973089dedd8f82f4e00fe94373acc67568deffc";
const PBKDF2_ITERATIONS = 120000;
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const MAX_MESSAGES = 1000;

let cachedSessionSecret = null;
let writeQueue = Promise.resolve();

// In-memory rate limiters
const submitBuckets = new Map(); // ipHash -> timestamps[]
const loginFailBuckets = new Map(); // ipHash -> timestamps[]

export function clientIpFromReq(req) {
  const xff = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return xff || req.socket?.remoteAddress || "0.0.0.0";
}

export function hashIp(ip) {
  return createHash("sha256").update(`alt-ip:${ip}`).digest("hex").slice(0, 10);
}

export function checkContactRateLimit(ipHash) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (submitBuckets.get(ipHash) || []).filter((ts) => now - ts < windowMs);
  if (recent.length >= 8) return false;
  recent.push(now);
  submitBuckets.set(ipHash, recent);
  return true;
}

export function checkAdminLoginAllowed(ipHash) {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const fails = (loginFailBuckets.get(ipHash) || []).filter((ts) => now - ts < windowMs);
  loginFailBuckets.set(ipHash, fails);
  return fails.length < 8;
}

export function recordAdminLoginFailure(ipHash) {
  const now = Date.now();
  const fails = loginFailBuckets.get(ipHash) || [];
  fails.push(now);
  loginFailBuckets.set(ipHash, fails);
}

export function clearAdminLoginFailures(ipHash) {
  loginFailBuckets.delete(ipHash);
}

async function ensureDataDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

async function getSessionSecret() {
  if (process.env.ADMIN_SESSION_SECRET) return process.env.ADMIN_SESSION_SECRET;
  if (cachedSessionSecret) return cachedSessionSecret;
  await ensureDataDir();
  try {
    const existing = (await readFile(SECRET_FILE, "utf8")).trim();
    if (existing.length >= 32) {
      cachedSessionSecret = existing;
      return existing;
    }
  } catch {
    // generate fresh secret
  }
  const fresh = randomBytes(32).toString("hex");
  await writeFile(SECRET_FILE, fresh, { encoding: "utf8", mode: 0o600 }).catch(() => {});
  cachedSessionSecret = fresh;
  return fresh;
}

export function verifyAdminKey(candidateRaw) {
  const candidate = String(candidateRaw || "").trim();
  if (!candidate) return false;

  // 1. Optional Render / local env override
  const envPass = String(process.env.ADMIN_PASSPHRASE || "").trim();
  if (envPass) {
    const a = Buffer.from(candidate, "utf8");
    const b = Buffer.from(envPass, "utf8");
    if (a.length === b.length && timingSafeEqual(a, b)) return true;
  }

  // 2. Salted PBKDF2-SHA256 verification against master key hash
  try {
    const derived = pbkdf2Sync(candidate, ADMIN_PBKDF2_SALT, PBKDF2_ITERATIONS, 32, "sha256");
    const expected = Buffer.from(ADMIN_PBKDF2_HASH_HEX, "hex");
    return derived.length === expected.length && timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export async function issueAdminSessionToken() {
  const secret = await getSessionSecret();
  const exp = Date.now() + SESSION_TTL_MS;
  const nonce = randomBytes(8).toString("hex");
  const payload = `${exp}.${nonce}`;
  const sig = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export async function verifyAdminRequest(req) {
  const auth = String(req.headers.authorization || "").trim();
  const token = auth.toLowerCase().startsWith("bearer ") ? auth.slice(7).trim() : "";
  if (!token) return false;

  // Allow direct master key as Bearer token too (handy for CLI / curl checks)
  if (token.startsWith("alt_adm_") && verifyAdminKey(token)) return true;

  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  const secret = await getSessionSecret();
  const expectedSig = createHmac("sha256", secret).update(`${expStr}.${nonce}`).digest("base64url");
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

async function readMessagesUnsafe() {
  await ensureDataDir();
  try {
    const raw = await readFile(MESSAGES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeMessagesAtomic(list) {
  await ensureDataDir();
  const tmpFile = `${MESSAGES_FILE}.${randomBytes(4).toString("hex")}.tmp`;
  await writeFile(tmpFile, JSON.stringify(list, null, 2), "utf8");
  await rename(tmpFile, MESSAGES_FILE);
}

function enqueueMutation(fn) {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.catch(() => {});
  return next;
}

function detectSecretLeakWarning(text) {
  return /\b(sk-[A-Za-z0-9_-]{18,}|sk-ant-[A-Za-z0-9_-]{18,}|AIza[0-9A-Za-z_-]{25,})\b/.test(String(text || ""));
}

export async function listContactMessages() {
  return readMessagesUnsafe();
}

export async function appendContactMessage(entry) {
  return enqueueMutation(async () => {
    const list = await readMessagesUnsafe();
    const record = {
      id: `msg_${Date.now().toString(36)}_${randomBytes(3).toString("hex")}`,
      createdAt: new Date().toISOString(),
      status: "unread",
      category: entry.category || "feedback",
      name: entry.name,
      contact: entry.contact,
      note: entry.note,
      source: entry.source || "/contact",
      locale: entry.locale || "en",
      ipHash: entry.ipHash || "",
      userAgent: String(entry.userAgent || "").slice(0, 160),
      hasKeyWarning: detectSecretLeakWarning(entry.note),
      adminMemo: "",
    };
    list.unshift(record);
    if (list.length > MAX_MESSAGES) list.length = MAX_MESSAGES;
    await writeMessagesAtomic(list);
    return record;
  });
}

export async function updateContactMessage(id, patch = {}) {
  return enqueueMutation(async () => {
    const list = await readMessagesUnsafe();
    const idx = list.findIndex((m) => m.id === id);
    if (idx === -1) return null;
    const allowedStatuses = new Set(["unread", "read", "resolved"]);
    if (patch.status && allowedStatuses.has(patch.status)) {
      list[idx].status = patch.status;
    }
    if (typeof patch.adminMemo === "string") {
      list[idx].adminMemo = patch.adminMemo.trim().slice(0, 1000);
    }
    list[idx].updatedAt = new Date().toISOString();
    await writeMessagesAtomic(list);
    return list[idx];
  });
}

export async function deleteContactMessage(id) {
  return enqueueMutation(async () => {
    const list = await readMessagesUnsafe();
    const filtered = list.filter((m) => m.id !== id);
    if (filtered.length === list.length) return false;
    await writeMessagesAtomic(filtered);
    return true;
  });
}
