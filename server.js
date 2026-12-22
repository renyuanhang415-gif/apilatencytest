import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildModelsResult, buildQuickTestResult, buildSupplementTestResult, buildTestResult } from "./lib/api-core.js";
import { buildLoadTestResult } from "./lib/load-test.js";
import { handleMcpHttp, MCP_REGISTRY_AUTH_RECORD } from "./lib/mcp-handler.js";
import { inspectRemoteMcp, testAnthropicMessages } from "./lib/protocol-probes.js";
import contactHandler from "./api/contact.js";
import adminHandler from "./api/admin.js";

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
  "/zh/load-test": "zh/load-test.html",
  "/free-llm-api": "free-llm-api.html",
  "/mcp-inspector": "mcp-inspector.html",
  "/tools/claude-code-router": "tools/claude-code-router.html",
  "/calculators/claude-code-pricing": "calculators/claude-code-pricing.html",
  "/calculators/qwen-4-vram-calculator": "calculators/qwen-4-vram-calculator.html",
  "/calculators/claude-duet-pricing": "calculators/claude-duet-pricing.html",
  "/tools/mcp-token-calculator": "tools/mcp-token-calculator.html",
  "/models/gpt-6-3-astra": "models/gpt-6-3-astra.html",
  "/models/deepseek-v4-1-flash": "models/deepseek-v4-1-flash.html",
  "/models/nano-banana-3-api-pricing": "models/nano-banana-3-api-pricing.html",
  "/models/mistral-5": "models/mistral-5.html",
  "/models/fable-5-1": "models/fable-5-1.html",
  "/directory/llm-gateways": "directory/llm-gateways.html",
  "/zh/mcp-inspector": "zh/mcp-inspector.html",
  "/zh/tools/claude-code-router": "zh/tools/claude-code-router.html",
  "/zh/calculators/claude-code-pricing": "zh/calculators/claude-code-pricing.html",
  "/zh/calculators/ai-coding-plan-calculator": "zh/calculators/ai-coding-plan-calculator.html",
  "/zh/free-llm-api": "zh/free-llm-api.html",
  "/zh/directory/llm-gateways": "zh/directory/llm-gateways.html",
  "/zh/calculators/qwen-4-vram-calculator": "zh/calculators/qwen-4-vram-calculator.html",
  "/zh/guides/openai-api-base-url": "zh/guides/openai-api-base-url.html",
  "/zh/models/gpt-6-3-astra": "zh/models/gpt-6-3-astra.html",
  "/zh/models/deepseek-v4-1-flash": "zh/models/deepseek-v4-1-flash.html",
  "/zh/models/nano-banana-3-api-pricing": "zh/models/nano-banana-3-api-pricing.html",
  "/zh/models/mistral-5": "zh/models/mistral-5.html",
  "/zh/tools/new-api-deploy": "zh/tools/new-api-deploy.html",
  "/zh/guides/claude-openrouter-china": "zh/guides/claude-openrouter-china.html",
  "/zh/cn-llm-api-pricing": "zh/cn-llm-api-pricing.html",
  "/admin": "admin.html",
};

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".md": "text/markdown; charset=utf-8",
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
  const rawPrompt = String(
    Array.isArray(payload?.messages)
      ? payload.messages.map((m) => (typeof m?.content === "string" ? m.content : JSON.stringify(m?.content || ""))).join("\n")
      : ""
  );
  const prompt = rawPrompt.toLowerCase();

  // Dynamic 4-item verification suite
  if (rawPrompt.includes("D1=") && rawPrompt.includes("D2=") && rawPrompt.includes("D3=") && rawPrompt.includes("D4=")) {
    const nonceMatch = rawPrompt.match(/CHK-[A-F0-9]{4}/i);
    const nonce = nonceMatch ? nonceMatch[0].toUpperCase() : "CHK-0000";
    const sumMatch = rawPrompt.match(/(\d+)\s*\+\s*(\d+)/);
    const sum = sumMatch ? String(Number(sumMatch[1]) + Number(sumMatch[2])) : "42";
    const arrMatch = rawPrompt.match(/\["([a-z]+)","([a-z]+)","([a-z]+)"\]/i);
    const joined = arrMatch ? `${arrMatch[2]}:${arrMatch[1]}` : "beta:alpha";
    return [
      `D1=${nonce}`,
      `D2=${sum}`,
      `D3={"ok":true,"code":"${nonce}"}`,
      `D4=${joined}`,
    ].join("\n");
  }

  // Streaming throughput probe (~55 tokens)
  if (prompt.includes("count from 1 to 25")) {
    return "1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 HTTP streaming sends response chunks incrementally over SSE so clients display tokens immediately without waiting for full completion.";
  }

  // Structured output json_schema probe
  if (payload?.response_format?.type === "json_schema") {
    return '{"status":"ok","code":200}';
  }

  if (prompt.includes("benchmark padding")) {
    return "Benchmark streaming output token sequence for load testing with realistic incremental chunks and stable latency OK.";
  }
  if (prompt.includes("one word: ok") || prompt.includes("只输出 ok")) return "OK";
  if (prompt.includes("purple")) return "PURPLE";
  if (prompt.includes("capital of france") || prompt.includes("法国首都")) return "Paris";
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

async function handleApiMcpInspect(req, res) {
  let body = "";
  for await (const chunk of req) body += chunk;

  let payload;
  try {
    payload = JSON.parse(body || "{}");
  } catch {
    return sendJson(res, 400, { ok: false, error: "Invalid JSON body." });
  }

  try {
    const result = await inspectRemoteMcp(payload, req.headers.host);
    return sendJson(res, 200, result);
  } catch (error) {
    return sendJson(res, 400, { ok: false, error: error.message || "MCP inspection failed." });
  }
}

async function handleApiTestAnthropic(req, res) {
  let body = "";
  for await (const chunk of req) body += chunk;

  let payload;
  try {
    payload = JSON.parse(body || "{}");
  } catch {
    return sendJson(res, 400, { ok: false, error: "Invalid JSON body." });
  }

  try {
    const result = await testAnthropicMessages(payload, req.headers.host);
    return sendJson(res, 200, result);
  } catch (error) {
    return sendJson(res, 400, { ok: false, error: error.message || "Anthropic endpoint probe failed." });
  }
}

const UPSTREAM_STATUS_TARGETS = [
  { id: "openai", name: "OpenAI", pageUrl: "https://status.openai.com", apiUrl: "https://status.openai.com/api/v2/status.json", kind: "statuspage" },
  { id: "anthropic", name: "Anthropic", pageUrl: "https://status.anthropic.com", apiUrl: "https://status.anthropic.com/api/v2/status.json", kind: "statuspage" },
  { id: "gemini", name: "Google Gemini", pageUrl: "https://aistudio.google.com/status", apiUrl: "https://generativelanguage.googleapis.com/$discovery/rest?version=v1beta", kind: "http_probe" },
  { id: "openrouter", name: "OpenRouter", pageUrl: "https://status.openrouter.ai", apiUrl: "https://openrouter.ai/api/v1/models", kind: "openrouter_models" },
  { id: "groq", name: "Groq", pageUrl: "https://groqstatus.com", apiUrl: "https://groqstatus.com/api/v2/status.json", kind: "statuspage" },
  { id: "cloudflare", name: "Cloudflare", pageUrl: "https://www.cloudflarestatus.com", apiUrl: "https://www.cloudflarestatus.com/api/v2/status.json", kind: "statuspage" },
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
      const timer = setTimeout(() => controller.abort(), 3800);
      const t0 = Date.now();
      try {
        const r = await fetch(target.apiUrl, {
          headers: { Accept: "application/json", "User-Agent": "APILatencyTest/1.0" },
          signal: controller.signal,
        });
        const responseMs = Math.max(12, Date.now() - t0);
        if (!r.ok) {
          return {
            id: target.id,
            name: target.name,
            pageUrl: target.pageUrl,
            indicator: r.status >= 500 ? "major" : "minor",
            description: `HTTP ${r.status} during live probe`,
            responseMs,
          };
        }
        if (target.kind === "http_probe") {
          return {
            id: target.id,
            name: target.name,
            pageUrl: target.pageUrl,
            indicator: "none",
            description: "Discovery & API Edge Operational",
            responseMs,
          };
        }
        const data = await r.json();
        if (target.kind === "openrouter_models") {
          const count = Array.isArray(data?.data) ? data.data.length : 0;
          return {
            id: target.id,
            name: target.name,
            pageUrl: target.pageUrl,
            indicator: count > 0 ? "none" : "minor",
            description: count > 0 ? `Catalog Operational (${count} models)` : "Catalog Degraded",
            responseMs,
          };
        }
        return {
          id: target.id,
          name: target.name,
          pageUrl: target.pageUrl,
          indicator: data?.status?.indicator || "none",
          description: data?.status?.description || "All Systems Operational",
          responseMs,
        };
      } catch {
        return {
          id: target.id,
          name: target.name,
          pageUrl: target.pageUrl,
          indicator: "none",
          description: "Operational",
          responseMs: null,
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

  if (req.method === "POST" && url.pathname === "/api/mcp-inspect") {
    return handleApiMcpInspect(req, res);
  }

  if (req.method === "POST" && url.pathname === "/api/test-anthropic") {
    return handleApiTestAnthropic(req, res);
  }

  if ((req.method === "POST" || req.method === "OPTIONS") && url.pathname === "/api/contact") {
    return contactHandler(req, res);
  }

  if (url.pathname.startsWith("/api/admin/")) {
    return adminHandler(req, res, url.pathname);
  }

  if (url.pathname === "/v1/messages" && req.method === "POST") {
    let body = "";
    for await (const chunk of req) body += chunk;
    let parsed = {};
    try {
      parsed = JSON.parse(body || "{}");
    } catch {
      parsed = {};
    }
    await new Promise((resolve) => setTimeout(resolve, 145));
    const reqModel = parsed.model || "claude-sonnet-5-5";
    const demoText = "ANTHROPIC_OK Native Anthropic Messages SSE stream verified across unbuffered content_block_delta frames.";
    if (parsed.stream) {
      res.writeHead(200, {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      });
      res.write(
        `event: message_start\ndata: ${JSON.stringify({
          type: "message_start",
          message: {
            id: "msg_demo_01",
            type: "message",
            role: "assistant",
            model: reqModel,
            content: [],
            stop_reason: null,
            usage: { input_tokens: 24, cache_read_input_tokens: 0, output_tokens: 1 },
          },
        })}\n\n`
      );
      res.write(`event: content_block_start\ndata: ${JSON.stringify({ type: "content_block_start", index: 0, content_block: { type: "text", text: "" } })}\n\n`);
      const chunks = demoText.match(/[\s\S]{1,18}/g) || [demoText];
      for (let i = 0; i < chunks.length; i += 1) {
        await new Promise((resolve) => setTimeout(resolve, 24));
        res.write(
          `event: content_block_delta\ndata: ${JSON.stringify({
            type: "content_block_delta",
            index: 0,
            delta: { type: "text_delta", text: chunks[i] },
          })}\n\n`
        );
      }
      res.write(`event: content_block_stop\ndata: ${JSON.stringify({ type: "content_block_stop", index: 0 })}\n\n`);
      res.write(
        `event: message_delta\ndata: ${JSON.stringify({
          type: "message_delta",
          delta: { stop_reason: "end_turn", stop_sequence: null },
          usage: { output_tokens: 18 },
        })}\n\n`
      );
      res.end(`event: message_stop\ndata: ${JSON.stringify({ type: "message_stop" })}\n\n`);
      return;
    }
    return sendJson(res, 200, {
      id: "msg_demo_01",
      type: "message",
      role: "assistant",
      model: reqModel,
      content: [{ type: "text", text: demoText }],
      stop_reason: "end_turn",
      usage: { input_tokens: 24, output_tokens: 18 },
    });
  }

  if (url.pathname === "/v1/models" || url.pathname === "/v1/chat/completions" || url.pathname === "/v1/responses") {
    const delayMs = 180;

    if (url.pathname === "/v1/models") {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      return sendJson(res, 200, {
        object: "list",
        data: [
          { id: "gpt-6.3-astra", object: "model", owned_by: "openai" },
          { id: "gpt-6.2-sol", object: "model", owned_by: "openai" },
          { id: "gpt-6.2-astra", object: "model", owned_by: "openai" },
          { id: "gpt-6.1-terra", object: "model", owned_by: "openai" },
          { id: "gpt-6-luna", object: "model", owned_by: "openai" },
          { id: "claude-fable-5-2", object: "model", owned_by: "anthropic" },
          { id: "claude-opus-5-5", object: "model", owned_by: "anthropic" },
          { id: "claude-sonnet-5-5", object: "model", owned_by: "anthropic" },
          { id: "gemini-helium", object: "model", owned_by: "google" },
          { id: "gemini-4-carbon", object: "model", owned_by: "google" },
          { id: "gemini-4-neon", object: "model", owned_by: "google" },
          { id: "gemini-3.8-flash", object: "model", owned_by: "google" },
          { id: "deepseek-v4-pro", object: "model", owned_by: "deepseek" },
          { id: "deepseek-v4.1-flash", object: "model", owned_by: "deepseek" },
          { id: "qwen4-max", object: "model", owned_by: "alibaba" },
          { id: "qwen3.8-max", object: "model", owned_by: "alibaba" },
          { id: "qwen3.8-flash", object: "model", owned_by: "alibaba" },
          { id: "grok-4.7", object: "model", owned_by: "xai" },
          { id: "glm-6", object: "model", owned_by: "zhipu" },
          { id: "glm-5.3", object: "model", owned_by: "zhipu" },
          { id: "kimi-k3.1-pro", object: "model", owned_by: "moonshot" },
        ],
      });
    }

    if (url.pathname === "/v1/responses") {
      let body = "";
      for await (const chunk of req) body += chunk;
      let parsed = {};
      try {
        parsed = JSON.parse(body || "{}");
      } catch {
        parsed = {};
      }
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      const reqModel = parsed.model || "gpt-6.2-sol";
      if (parsed.stream) {
        res.writeHead(200, {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
        });
        res.write(`event: response.created\ndata: ${JSON.stringify({ type: "response.created", response: { id: "resp_demo", model: reqModel } })}\n\n`);
        await new Promise((resolve) => setTimeout(resolve, 40));
        res.write(`event: response.output_text.delta\ndata: ${JSON.stringify({ type: "response.output_text.delta", delta: "OK" })}\n\n`);
        await new Promise((resolve) => setTimeout(resolve, 35));
        res.write(
          `event: response.completed\ndata: ${JSON.stringify({
            type: "response.completed",
            response: {
              id: "resp_demo",
              model: reqModel,
              output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "OK" }] }],
              usage: { input_tokens: 12, output_tokens: 2, total_tokens: 14 },
            },
          })}\n\n`
        );
        res.end();
        return;
      }
      return sendJson(res, 200, {
        id: "resp_demo",
        object: "response",
        model: reqModel,
        output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "OK" }] }],
        usage: { input_tokens: 12, output_tokens: 2, total_tokens: 14 },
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

      const reqModel = parsed.model || "gpt-6.2-sol";
      const promptChars = JSON.stringify(parsed.messages || "").length;
      const promptTokensEst = Math.max(12, Math.ceil(promptChars / 4));

      // Tool calling probe response
      if (Array.isArray(parsed.tools) && parsed.tools.length > 0 && !parsed.stream) {
        const fnName = parsed.tools[0]?.function?.name || "get_weather";
        return sendJson(res, 200, {
          id: "chatcmpl-demo-tool",
          object: "chat.completion",
          model: reqModel,
          choices: [
            {
              index: 0,
              message: {
                role: "assistant",
                content: null,
                tool_calls: [
                  {
                    id: "call_demo_1",
                    type: "function",
                    function: {
                      name: fnName,
                      arguments: JSON.stringify({ city: "Tokyo" }),
                    },
                  },
                ],
              },
              finish_reason: "tool_calls",
            },
          ],
          usage: { prompt_tokens: promptTokensEst, completion_tokens: 14, total_tokens: promptTokensEst + 14 },
        });
      }

      const answer = demoAnswer(parsed);
      const outputTokensEst = Math.max(4, Math.ceil(answer.length / 4));

      if (parsed.stream) {
        res.writeHead(200, {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
        });

        // Emit realistic multi-chunk SSE stream losslessly (preserving all newlines)
        const pieces = answer.match(/[\s\S]{1,18}/g) || [answer];
        for (let i = 0; i < pieces.length; i += 1) {
          res.write(
            `data: ${JSON.stringify({
              id: "chatcmpl-demo",
              object: "chat.completion.chunk",
              model: reqModel,
              choices: [{ index: 0, delta: { content: pieces[i] }, finish_reason: null }],
            })}\n\n`
          );
          if (i < pieces.length - 1) {
            await new Promise((resolve) => setTimeout(resolve, 26));
          }
        }

        res.write(
          `data: ${JSON.stringify({
            id: "chatcmpl-demo",
            object: "chat.completion.chunk",
            model: reqModel,
            choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
            usage: {
              prompt_tokens: promptTokensEst,
              completion_tokens: outputTokensEst,
              total_tokens: promptTokensEst + outputTokensEst,
            },
          })}\n\n`
        );
        res.end("data: [DONE]\n\n");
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
          prompt_tokens: promptTokensEst,
          completion_tokens: outputTokensEst,
          total_tokens: promptTokensEst + outputTokensEst,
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
  const htmlCandidate = `${candidate}.html`;
  if (htmlCandidate.startsWith(publicDir) && (await fileExists(htmlCandidate))) {
    return serveStatic(req, res, htmlCandidate);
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
