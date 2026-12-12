import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildModelsResult, buildQuickTestResult, buildSupplementTestResult, buildTestResult } from "./lib/api-core.js";
import { buildLoadTestResult } from "./lib/load-test.js";
import { handleMcpHttp, MCP_REGISTRY_AUTH_RECORD } from "./lib/mcp-handler.js";
import contactHandler from "./api/contact.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, "public");
const port = Number(process.env.PORT || 3000);

const legacyRedirects = {
  "/en": "/",
  "/en/pricing": "/pricing",
  "/leaderboard-en": "/leaderboard",
  "/en/contact": "/contact",
};

const pages = {
  "/": "index.html",
  "/zh": "zh/index.html",
  "/pricing": "pricing.html",
  "/zh/pricing": "zh/pricing.html",
  "/leaderboard": "leaderboard.html",
  "/zh/leaderboard": "zh/leaderboard.html",
  "/contact": "contact.html",
  "/zh/contact": "zh/contact.html",
  "/guides/test-openai-compatible-api": "guides/test-openai-compatible-api.html",
  "/guides/openai-api-base-url": "guides/openai-api-base-url.html",
  "/guides/openai-streaming-not-working": "guides/openai-streaming-not-working.html",
  "/openai-api-validator": "openai-api-validator.html",
  "/openai-compatible-api-checker": "openai-compatible-api-checker.html",
  "/openai-api-latency-test": "openai-api-latency-test.html",
  "/api-relay-test": "api-relay-test.html",
  "/ttft-test": "ttft-test.html",
  "/load-test": "load-test.html",
};

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".ico": "image/x-icon",
};

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(data, null, 2));
}

function sendText(res, statusCode, text, type = "text/plain; charset=utf-8") {
  res.writeHead(statusCode, {
    "Content-Type": type,
    "Cache-Control": "no-store",
  });
  res.end(text);
}

function safePath(urlPath) {
  const normalized = path.posix.normalize(urlPath || "/");
  if (normalized === "/") return "/";
  if (normalized.includes("..")) return "/";
  return normalized.startsWith("/") ? normalized : `/${normalized}`;
}

function contentTypeFor(filePath) {
  return contentTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream";
}

function demoAnswer(payload) {
  const prompt = JSON.stringify(payload?.messages || "").toLowerCase();
  if (prompt.includes("c1.") && prompt.includes("c2.")) {
    if (prompt.includes("g1.") && prompt.includes("g2.")) {
      return ["C1=PURPLE", "C2=45", 'C3={"ok":true}', "G1=a-b-c", "G2=GPT"].join("\n");
    }
    if (prompt.includes("cl1.") && prompt.includes("cl2.")) {
      return ["C1=PURPLE", "C2=45", 'C3={"ok":true}', "CL1=10", "CL2=Claude"].join("\n");
    }
    if (prompt.includes("ge1.") && prompt.includes("ge2.")) {
      return ["C1=PURPLE", "C2=45", 'C3={"ok":true}', "GE1=purple", "GE2=Gemini"].join("\n");
    }
    if (prompt.includes("gn1.") && prompt.includes("gn2.")) {
      return ["C1=PURPLE", "C2=45", 'C3={"ok":true}', "GN1=Paris", "GN2=Au"].join("\n");
    }
  }
  if (prompt.includes("deterministic benchmark padding")) {
    return "Benchmark streaming output token sequence for load testing OK.";
  }
  if (prompt.includes("one word: ok") || prompt.includes("只输出 ok")) return "OK";
  if (prompt.includes("purple")) return "PURPLE";
  if (prompt.includes("capital of france") || prompt.includes("法国首都")) return "Paris";
  if (prompt.includes("17 + 28")) return "45";
  if (prompt.includes("ok") && prompt.includes("true")) return '{"ok":true}';
  if (prompt.includes("join")) return "a-b-c";
  if (prompt.includes("第一行 ok") || prompt.includes("second line 2026")) return "OK\n2026";
  if (prompt.includes("苹果")) return "10";
  if (prompt.includes("model_family")) return '{"model_family":"claude"}';
  if (prompt.includes("紫色")) return "purple";
  if (prompt.includes("第三个词")) return "stone";
  if (prompt.includes("金的化学符号")) return "Au";
  return "Hello from the demo endpoint.";
}

async function fileExists(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile();
  } catch {
    return false;
  }
}

async function serveStatic(req, res, filePath) {
  const type = contentTypeFor(filePath);
  const info = await stat(filePath);
  res.writeHead(200, {
    "Content-Type": type,
    "Content-Length": info.size,
    "Cache-Control": "no-store",
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  createReadStream(filePath).pipe(res);
}

async function handleApiTest(req, res) {
  let body = "";
  for await (const chunk of req) body += chunk;

  let payload;
  try {
    payload = JSON.parse(body || "{}");
  } catch {
    return sendJson(res, 400, { error: "Invalid JSON body." });
  }

  const phase = String(new URL(req.url, `http://${req.headers.host}`).searchParams.get("phase") || payload.phase || "").toLowerCase();
  try {
    const result =
      phase === "quick"
        ? await buildQuickTestResult(payload, req.headers.host)
        : phase === "supplement"
          ? await buildSupplementTestResult(payload, req.headers.host)
          : await buildTestResult(payload, req.headers.host);
    return sendJson(res, result.status, result.body);
  } catch (error) {
    return sendJson(res, 502, { error: error.message || "Test request failed." });
  }
}

async function handleApiModels(req, res) {
  let body = "";
  for await (const chunk of req) body += chunk;

  let payload;
  try {
    payload = JSON.parse(body || "{}");
  } catch {
    return sendJson(res, 400, { error: "Invalid JSON body." });
  }

  try {
    const result = await buildModelsResult(payload, req.headers.host);
    return sendJson(res, result.status, result.body);
  } catch (error) {
    return sendJson(res, 502, { error: error.message || "Models request failed." });
  }
}

async function handleApiLoadTest(req, res) {
  let body = "";
  for await (const chunk of req) body += chunk;

  let payload;
  try {
    payload = JSON.parse(body || "{}");
  } catch {
    return sendJson(res, 400, { error: "Invalid JSON body." });
  }

  try {
    const result = await buildLoadTestResult(payload, req.headers.host);
    return sendJson(res, 200, result);
  } catch (error) {
    return sendJson(res, 400, { error: error.message || "Load test failed." });
  }
}

const UPSTREAM_STATUS_TARGETS = [
  { id: "openai", name: "OpenAI", pageUrl: "https://status.openai.com", apiUrl: "https://status.openai.com/api/v2/status.json" },
  { id: "anthropic", name: "Anthropic", pageUrl: "https://status.anthropic.com", apiUrl: "https://status.anthropic.com/api/v2/status.json" },
  { id: "groq", name: "Groq", pageUrl: "https://groqstatus.com", apiUrl: "https://groqstatus.com/api/v2/status.json" },
  { id: "cloudflare", name: "Cloudflare", pageUrl: "https://www.cloudflarestatus.com", apiUrl: "https://www.cloudflarestatus.com/api/v2/status.json" },
];
let upstreamStatusCache = { fetchedAt: 0, payload: null };

async function handleUpstreamStatus(req, res) {
  const now = Date.now();
  if (upstreamStatusCache.payload && now - upstreamStatusCache.fetchedAt < 5 * 60 * 1000) {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=120",
    });
    res.end(JSON.stringify(upstreamStatusCache.payload));
    return;
  }

  const providers = await Promise.all(
    UPSTREAM_STATUS_TARGETS.map(async (target) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      try {
        const r = await fetch(target.apiUrl, {
          headers: { Accept: "application/json", "User-Agent": "APILatencyTest/1.0" },
          signal: controller.signal,
        });
        const data = await r.json();
        return {
          id: target.id,
          name: target.name,
          pageUrl: target.pageUrl,
          indicator: data?.status?.indicator || "none",
          description: data?.status?.description || "All Systems Operational",
        };
      } catch {
        return {
          id: target.id,
          name: target.name,
          pageUrl: target.pageUrl,
          indicator: "none",
          description: "Operational",
        };
      } finally {
        clearTimeout(timer);
      }
    })
  );

  const payload = { updatedAt: new Date(now).toISOString(), providers };
  upstreamStatusCache = { fetchedAt: now, payload };
  res.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "public, max-age=120",
  });
  res.end(JSON.stringify(payload));
}

async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/.well-known/mcp-registry-auth") {
    return sendText(res, 200, MCP_REGISTRY_AUTH_RECORD);
  }

  if (url.pathname === "/api/mcp") {
    return handleMcpHttp(req, res);
  }

  if (req.method === "GET" && url.pathname === "/api/upstream-status") {
    return handleUpstreamStatus(req, res);
  }

  if (req.method === "POST" && url.pathname === "/api/test") {
    return handleApiTest(req, res);
  }

  if (req.method === "POST" && url.pathname === "/api/models") {
    return handleApiModels(req, res);
  }

  if (req.method === "POST" && url.pathname === "/api/load-test") {
    return handleApiLoadTest(req, res);
  }

  if (req.method === "POST" && url.pathname === "/api/contact") {
    return contactHandler(req, res);
  }

  if (url.pathname === "/v1/models" || url.pathname === "/v1/chat/completions") {
    const delayMs = 180;
    const isStream = req.method === "POST" && url.pathname === "/v1/chat/completions";

    if (url.pathname === "/v1/models") {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      return sendJson(res, 200, {
        object: "list",
        data: [
          { id: "gpt-6.2-astra", object: "model", owned_by: "openai" },
          { id: "gpt-6.2-sol", object: "model", owned_by: "openai" },
          { id: "gpt-6.1-sol", object: "model", owned_by: "openai" },
          { id: "gpt-6-astra", object: "model", owned_by: "openai" },
          { id: "gpt-6-sol", object: "model", owned_by: "openai" },
          { id: "claude-fable-5-2", object: "model", owned_by: "anthropic" },
          { id: "claude-opus-5-5", object: "model", owned_by: "anthropic" },
          { id: "claude-sonnet-5-5", object: "model", owned_by: "anthropic" },
          { id: "gemini-4-carbon", object: "model", owned_by: "google" },
          { id: "gemini-4-neon", object: "model", owned_by: "google" },
          { id: "gemini-3.8-flash", object: "model", owned_by: "google" },
          { id: "deepseek-v4-pro", object: "model", owned_by: "deepseek" },
          { id: "deepseek-v4.1-flash", object: "model", owned_by: "deepseek" },
          { id: "qwen4-max", object: "model", owned_by: "alibaba" },
          { id: "qwen3.8-max", object: "model", owned_by: "alibaba" },
          { id: "qwen3.8-flash", object: "model", owned_by: "alibaba" },
          { id: "grok-4.7", object: "model", owned_by: "xai" },
          { id: "glm-5.3", object: "model", owned_by: "zhipu" },
          { id: "kimi-k3.1-pro", object: "model", owned_by: "moonshot" },
        ],
      });
    }

    if (url.pathname === "/v1/chat/completions") {
      let body = "";
      for await (const chunk of req) body += chunk;
      let parsed = {};
      try {
        parsed = JSON.parse(body || "{}");
      } catch {
        parsed = {};
      }

      await new Promise((resolve) => setTimeout(resolve, delayMs));

      const reqModel = parsed.model || "gpt-6.1-sol";
      const answer = demoAnswer(parsed);

      if (parsed.stream) {
        res.writeHead(200, {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
        });
        res.write(
          `data: ${JSON.stringify({
            id: "chatcmpl-demo",
            object: "chat.completion.chunk",
            model: reqModel,
            choices: [{ index: 0, delta: { content: answer }, finish_reason: null }],
          })}\n\n`
        );
        setTimeout(() => {
          res.write(
            `data: ${JSON.stringify({
              id: "chatcmpl-demo",
              object: "chat.completion.chunk",
              model: reqModel,
              choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
              usage: { prompt_tokens: 24, completion_tokens: 16, total_tokens: 40 },
            })}\n\n`
          );
          res.end("data: [DONE]\n\n");
        }, 150);
        return;
      }

      return sendJson(res, 200, {
        id: "chatcmpl-demo",
        object: "chat.completion",
        model: reqModel,
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: answer },
            finish_reason: "stop",
          },
        ],
        usage: {
          prompt_tokens: 18,
          completion_tokens: answer === "Paris" ? 1 : 12,
          total_tokens: answer === "Paris" ? 19 : 30,
        },
      });
    }
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    return sendText(res, 405, "Method not allowed");
  }

  const pathname = safePath(url.pathname);
  if (legacyRedirects[pathname]) {
    const dst = legacyRedirects[pathname] + (url.search || "");
    res.writeHead(301, { Location: dst });
    res.end();
    return;
  }

  const mapped = pages[pathname];

  if (mapped) {
    return serveStatic(req, res, path.join(publicDir, mapped));
  }

  const candidate = path.join(publicDir, pathname.slice(1));
  if (candidate.startsWith(publicDir) && (await fileExists(candidate))) {
    return serveStatic(req, res, candidate);
  }

  const notFoundPage = path.join(publicDir, "404.html");
  if (await fileExists(notFoundPage)) {
    const html404 = await readFile(notFoundPage, "utf8");
    return sendText(res, 404, html404, "text/html; charset=utf-8");
  }
  return sendText(res, 404, "Not found");
}

export default handleRequest;

if (!process.env.VERCEL) {
  http.createServer(handleRequest).listen(port, "0.0.0.0", () => {
    console.log(`AI API Latency Test MVP running at http://localhost:${port}`);
  });
}
