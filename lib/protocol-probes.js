import { performance } from "node:perf_hooks";
import { assertPublicTarget } from "./api-core.js";

const MAX_RESPONSE_BYTES = 256 * 1024;

function parseJsonOrSseRpc(rawText = "") {
  const trimmed = String(rawText || "").trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("{")) {
    try {
      return JSON.parse(trimmed);
    } catch {
      // fall through
    }
  }
  // Parse Streamable-HTTP text/event-stream framing (`data: {...}`)
  const lines = trimmed.split(/\r?\n/);
  const dataPayloads = [];
  let buf = [];
  for (const line of lines) {
    if (line.startsWith("data:")) {
      buf.push(line.slice(5).trim());
    } else if (!line.trim() && buf.length) {
      dataPayloads.push(buf.join("\n"));
      buf = [];
    }
  }
  if (buf.length) dataPayloads.push(buf.join("\n"));
  for (let i = dataPayloads.length - 1; i >= 0; i -= 1) {
    const candidate = dataPayloads[i];
    if (!candidate || candidate === "[DONE]") continue;
    try {
      const obj = JSON.parse(candidate);
      if (obj && (obj.jsonrpc || obj.result || obj.error)) return obj;
    } catch {
      // ignore non-JSON frame
    }
  }
  return null;
}

async function readBoundedText(response, limitBytes = MAX_RESPONSE_BYTES) {
  if (!response.body) return await response.text();
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let total = 0;
  let out = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      out += decoder.decode(value, { stream: true });
      if (total >= limitBytes) {
        await reader.cancel().catch(() => {});
        break;
      }
    }
    out += decoder.decode();
  } finally {
    reader.releaseLock();
  }
  return out;
}

export async function inspectRemoteMcp(payload = {}, hostHeader = "") {
  const rawUrl = String(payload.url || "").trim();
  if (!rawUrl) {
    throw new Error("MCP Server URL is required (for example: https://apilatencytest.com/api/mcp).");
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    throw new Error("Invalid URL format. Enter a full https:// remote MCP endpoint.");
  }
  if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
    throw new Error("Only http:// or https:// MCP URLs are supported.");
  }

  await assertPublicTarget(parsedUrl.toString(), hostHeader);

  const bearerToken = String(payload.bearerToken || "").trim();
  const baseHeaders = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": "APILatencyTest-MCPInspector/1.0",
  };
  if (bearerToken) {
    baseHeaders.Authorization = bearerToken.toLowerCase().startsWith("bearer ")
      ? bearerToken
      : `Bearer ${bearerToken}`;
  }

  const initBody = {
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: {
        name: "apilatencytest-mcp-inspector",
        version: "1.0.0",
      },
    },
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  const t0 = performance.now();

  try {
    let initRes = await fetch(parsedUrl.toString(), {
      method: "POST",
      headers: baseHeaders,
      body: JSON.stringify(initBody),
      redirect: "manual",
      signal: controller.signal,
    });

    // Follow at most 1 safe public redirect after re-validating SSRF target
    if ([301, 302, 307, 308].includes(initRes.status)) {
      const loc = initRes.headers.get("location");
      if (loc) {
        const nextUrl = new URL(loc, parsedUrl).toString();
        await assertPublicTarget(nextUrl, hostHeader);
        parsedUrl = new URL(nextUrl);
        initRes = await fetch(parsedUrl.toString(), {
          method: "POST",
          headers: baseHeaders,
          body: JSON.stringify(initBody),
          redirect: "manual",
          signal: controller.signal,
        });
      }
    }

    const handshakeMs = Math.max(1, Math.round(performance.now() - t0));
    const contentType = initRes.headers.get("content-type") || "";
    const sessionId = initRes.headers.get("mcp-session-id") || initRes.headers.get("Mcp-Session-Id") || null;
    const wwwAuth = initRes.headers.get("www-authenticate") || null;

    if (initRes.status === 401 || initRes.status === 403) {
      return {
        ok: true,
        reachable: true,
        authRequired: true,
        httpStatus: initRes.status,
        handshakeMs,
        toolsListMs: null,
        transport: "streamable-http (auth-gated)",
        url: parsedUrl.toString(),
        wwwAuthenticate: wwwAuth,
        protocolVersion: null,
        serverInfo: null,
        capabilities: [],
        tools: [],
        diagnosis:
          "Remote MCP endpoint is live and reachable, and enforces OAuth 2.1 / Bearer authentication (HTTP " +
          initRes.status +
          "). Supply a valid Bearer token to inspect its tools/list catalog.",
      };
    }

    // Legacy HTTP+SSE transport fallback detection when POST returns 404/405
    if (initRes.status === 405 || (initRes.status === 404 && parsedUrl.pathname.endsWith("/sse"))) {
      const sseStart = performance.now();
      const sseController = new AbortController();
      const sseTimer = setTimeout(() => sseController.abort(), 2800);
      try {
        const getHeaders = { Accept: "text/event-stream", "User-Agent": "APILatencyTest-MCPInspector/1.0" };
        if (baseHeaders.Authorization) getHeaders.Authorization = baseHeaders.Authorization;
        const sseRes = await fetch(parsedUrl.toString(), {
          method: "GET",
          headers: getHeaders,
          redirect: "manual",
          signal: sseController.signal,
        });
        const sseCt = sseRes.headers.get("content-type") || "";
        const sseLatency = Math.max(1, Math.round(performance.now() - sseStart));
        if (sseRes.status === 401 || sseRes.status === 403) {
          return {
            ok: true,
            reachable: true,
            authRequired: true,
            httpStatus: sseRes.status,
            handshakeMs: sseLatency,
            toolsListMs: null,
            transport: "legacy-sse (auth-gated)",
            url: parsedUrl.toString(),
            wwwAuthenticate: sseRes.headers.get("www-authenticate") || null,
            protocolVersion: "2024-11-05 (SSE)",
            serverInfo: null,
            capabilities: [],
            tools: [],
            diagnosis: "Legacy SSE MCP endpoint is live and requires Bearer/OAuth authentication.",
          };
        }
        if (sseRes.ok && sseCt.includes("text/event-stream")) {
          return {
            ok: true,
            reachable: true,
            authRequired: false,
            httpStatus: sseRes.status,
            handshakeMs: sseLatency,
            toolsListMs: null,
            transport: "legacy-http-sse (2024-11-05)",
            url: parsedUrl.toString(),
            wwwAuthenticate: null,
            protocolVersion: "2024-11-05",
            serverInfo: { name: parsedUrl.hostname, version: "SSE stream active" },
            capabilities: ["sse-stream"],
            tools: [],
            diagnosis:
              "Endpoint uses legacy 2024-11-05 HTTP+SSE transport (GET text/event-stream active). Upgrade to Streamable HTTP (2025-03-26+) for single-endpoint stateless POST.",
          };
        }
      } catch {
        // fall through to standard error below
      } finally {
        clearTimeout(sseTimer);
      }
    }

    const rawInit = await readBoundedText(initRes);
    const rpcInit = parseJsonOrSseRpc(rawInit);

    if (!initRes.ok || !rpcInit || !rpcInit.result) {
      const rpcErr = rpcInit?.error?.message || rawInit.slice(0, 180).replace(/\s+/g, " ").trim();
      return {
        ok: false,
        reachable: initRes.status > 0,
        authRequired: false,
        httpStatus: initRes.status,
        handshakeMs,
        toolsListMs: null,
        transport: contentType.includes("event-stream") ? "streamable-http-sse" : "http",
        url: parsedUrl.toString(),
        protocolVersion: null,
        serverInfo: null,
        capabilities: [],
        tools: [],
        diagnosis: `Endpoint returned HTTP ${initRes.status} without a valid JSON-RPC initialize result${rpcErr ? `: ${rpcErr}` : "."}`,
      };
    }

    const initResult = rpcInit.result;
    const sessionHeaders = { ...baseHeaders };
    if (sessionId) {
      sessionHeaders["Mcp-Session-Id"] = sessionId;
    }
    if (initResult.protocolVersion) {
      sessionHeaders["MCP-Protocol-Version"] = initResult.protocolVersion;
    }

    // Best-effort notifications/initialized (do not fail if server ignores it)
    fetch(parsedUrl.toString(), {
      method: "POST",
      headers: sessionHeaders,
      body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
      redirect: "manual",
      signal: controller.signal,
    }).catch(() => {});

    // Optional interactive tools/call sandbox execution
    if (payload.action === "call_tool" && payload.toolName) {
      const safeArgs =
        payload.toolArgs && typeof payload.toolArgs === "object" && !Array.isArray(payload.toolArgs)
          ? payload.toolArgs
          : {};
      const callRpcReq = {
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: {
          name: String(payload.toolName).slice(0, 120),
          arguments: safeArgs,
        },
      };
      const tCall = performance.now();
      const callRes = await fetch(parsedUrl.toString(), {
        method: "POST",
        headers: sessionHeaders,
        body: JSON.stringify(callRpcReq),
        redirect: "manual",
        signal: controller.signal,
      });
      const callMs = Math.max(1, Math.round(performance.now() - tCall));
      const rawCall = await readBoundedText(callRes, 65536);
      const rpcCall = parseJsonOrSseRpc(rawCall);
      return {
        ok: callRes.ok && Boolean(rpcCall && !rpcCall.error),
        mode: "call_tool",
        httpStatus: callRes.status,
        handshakeMs,
        callMs,
        url: parsedUrl.toString(),
        toolName: String(payload.toolName),
        rpcRequest: callRpcReq,
        rpcResponse: rpcCall || { status: callRes.status, rawPreview: rawCall.slice(0, 1200) },
      };
    }

    // Fetch tools/list
    let tools = [];
    let toolsListMs = null;
    const tTools = performance.now();
    try {
      const toolsRes = await fetch(parsedUrl.toString(), {
        method: "POST",
        headers: sessionHeaders,
        body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }),
        redirect: "manual",
        signal: controller.signal,
      });
      toolsListMs = Math.max(1, Math.round(performance.now() - tTools));
      if (toolsRes.ok) {
        const rawTools = await readBoundedText(toolsRes);
        const rpcTools = parseJsonOrSseRpc(rawTools);
        const list = rpcTools?.result?.tools;
        if (Array.isArray(list)) {
          tools = list.slice(0, 60).map((tool) => {
            const props = tool?.inputSchema?.properties || {};
            const reqFields = Array.isArray(tool?.inputSchema?.required) ? tool.inputSchema.required : [];
            return {
              name: String(tool.name || "unnamed_tool"),
              title: String(tool.title || ""),
              description: String(tool.description || "").slice(0, 360),
              readOnly: Boolean(tool?.annotations?.readOnlyHint),
              requiredParams: reqFields,
              params: Object.entries(props).slice(0, 16).map(([k, v]) => ({
                name: k,
                type: String(v?.type || "any"),
                required: reqFields.includes(k),
                description: String(v?.description || "").slice(0, 140),
                defaultVal: v?.default !== undefined ? v.default : Array.isArray(v?.enum) && v.enum.length ? v.enum[0] : undefined,
              })),
              estTokens: Math.max(14, Math.ceil(JSON.stringify(tool).length / 3.8)),
              rawSchema: tool.inputSchema || { type: "object", properties: {} },
            };
          });
        }
      }
    } catch {
      // keep initialize success even if tools/list is unsupported
    }

    return {
      ok: true,
      reachable: true,
      authRequired: false,
      httpStatus: initRes.status,
      handshakeMs,
      toolsListMs,
      sessionIdPresent: Boolean(sessionId),
      transport: contentType.includes("event-stream") ? "streamable-http (SSE)" : "streamable-http (JSON)",
      url: parsedUrl.toString(),
      protocolVersion: initResult.protocolVersion || "2025-03-26",
      serverInfo: {
        name: initResult?.serverInfo?.name || parsedUrl.hostname,
        version: initResult?.serverInfo?.version || "1.0.0",
      },
      capabilities: Object.keys(initResult.capabilities || {}),
      toolsCount: tools.length,
      tools,
      diagnosis: `Verified Streamable-HTTP MCP handshake in ${handshakeMs} ms (${tools.length} tool${tools.length === 1 ? "" : "s"} exposed).`,
    };
  } catch (err) {
    const elapsed = Math.max(1, Math.round(performance.now() - t0));
    const msg = err?.name === "AbortError" ? "Timed out after 9,000 ms waiting for MCP handshake." : err.message;
    return {
      ok: false,
      reachable: false,
      authRequired: false,
      httpStatus: 0,
      handshakeMs: elapsed,
      toolsListMs: null,
      transport: "unknown",
      url: parsedUrl.toString(),
      protocolVersion: null,
      serverInfo: null,
      capabilities: [],
      tools: [],
      diagnosis: msg || "Failed to connect to remote MCP server.",
    };
  } finally {
    clearTimeout(timer);
  }
}

export function resolveAnthropicMessagesUrl(rawBaseUrl = "") {
  const trimmed = String(rawBaseUrl || "").trim();
  if (!trimmed) throw new Error("ANTHROPIC_BASE_URL is required.");
  const u = new URL(trimmed);
  if (u.protocol !== "https:" && u.protocol !== "http:") {
    throw new Error("Base URL must start with https:// or http://");
  }
  const cleanPath = u.pathname.replace(/\/+$/, "");
  if (cleanPath.endsWith("/v1/messages") || cleanPath.endsWith("/messages")) {
    return `${u.origin}${cleanPath}`;
  }
  if (cleanPath.endsWith("/v1")) {
    return `${u.origin}${cleanPath}/messages`;
  }
  return `${u.origin}${cleanPath}/v1/messages`;
}

export async function testAnthropicMessages(payload = {}, hostHeader = "") {
  const rawBaseUrl = String(payload.baseUrl || "").trim();
  const messagesUrl = resolveAnthropicMessagesUrl(rawBaseUrl);
  await assertPublicTarget(messagesUrl, hostHeader);

  const apiKey = String(payload.apiKey || "").trim();
  const model = String(payload.model || "claude-sonnet-5-5").trim();
  const authMode = String(payload.authMode || "auto").toLowerCase();
  const parsedTarget = new URL(messagesUrl);
  const targetHost = parsedTarget.hostname.toLowerCase();
  const isSameHostDemo =
    targetHost === String(hostHeader || "").split(":")[0].toLowerCase() ||
    targetHost === "apilatencytest.com" ||
    targetHost === "www.apilatencytest.com" ||
    targetHost === "apilatencytest.onrender.com";

  if (!apiKey && !isSameHostDemo) {
    throw new Error("Paste a low-quota API key or click 'Try Live Demo' to test against the built-in Anthropic sandbox.");
  }

  const headers = {
    "Content-Type": "application/json",
    Accept: "text/event-stream, application/json",
    "anthropic-version": "2023-06-01",
    "User-Agent": "claude-cli/1.0 (APILatencyTest-AnthropicChecker)",
  };

  const preferBearer =
    authMode === "bearer" ||
    (authMode === "auto" &&
      (parsedTarget.hostname.includes("openrouter.ai") ||
        apiKey.startsWith("sk-or-") ||
        !apiKey.startsWith("sk-ant-")));

  if (apiKey) {
    if (authMode === "x-api-key") {
      headers["x-api-key"] = apiKey;
    } else if (preferBearer) {
      headers.Authorization = `Bearer ${apiKey}`;
    } else {
      headers["x-api-key"] = apiKey;
    }
  }

  const reqBody = {
    model,
    max_tokens: 64,
    stream: true,
    messages: [
      {
        role: "user",
        content: "Reply with the exact word ANTHROPIC_OK and one 10-word sentence confirming SSE streaming works.",
      },
    ],
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 14000);
  const t0 = performance.now();

  try {
    const res = await fetch(messagesUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(reqBody),
      redirect: "manual",
      signal: controller.signal,
    });

    const headerMs = Math.max(1, Math.round(performance.now() - t0));
    const ct = res.headers.get("content-type") || "";

    if (!res.ok) {
      const errRaw = (await readBoundedText(res, 16384)).slice(0, 260).replace(/\s+/g, " ").trim();
      let hint = "";
      if (res.status === 401 || res.status === 403) {
        hint =
          " Check whether your gateway expects ANTHROPIC_AUTH_TOKEN (Authorization: Bearer) vs ANTHROPIC_API_KEY (x-api-key), and ensure ANTHROPIC_API_KEY=\"\" is cleared in Claude Code when routing via OpenRouter/LiteLLM.";
      } else if (res.status === 404) {
        hint =
          " Gateway returned 404 on /v1/messages. On OpenRouter, set ANTHROPIC_BASE_URL to https://openrouter.ai/api (without /v1!) so Claude Code resolves /api/v1/messages cleanly.";
      }
      return {
        ok: false,
        httpStatus: res.status,
        resolvedUrl: messagesUrl,
        authHeaderUsed: headers.Authorization ? "Authorization: Bearer" : headers["x-api-key"] ? "x-api-key" : "none (demo)",
        model,
        ttftMs: null,
        totalMs: headerMs,
        tps: null,
        chunkCount: 0,
        eventsSeen: [],
        outputText: "",
        usage: null,
        diagnosis: `HTTP ${res.status} from ${messagesUrl}: ${errRaw || "Request rejected."}${hint}`,
      };
    }

    // Parse Anthropic SSE stream (`event: message_start`, `event: content_block_delta`, `event: message_stop`) or JSON fallback
    if (!ct.includes("text/event-stream") || !res.body) {
      const raw = await readBoundedText(res, 65536);
      const totalMs = Math.max(1, Math.round(performance.now() - t0));
      let parsed = null;
      try {
        parsed = JSON.parse(raw);
      } catch {
        // non-json
      }
      const txt = Array.isArray(parsed?.content)
        ? parsed.content.map((c) => c?.text || "").join("")
        : "";
      return {
        ok: Boolean(parsed && (parsed.type === "message" || txt)),
        httpStatus: res.status,
        resolvedUrl: messagesUrl,
        authHeaderUsed: headers.Authorization ? "Authorization: Bearer" : headers["x-api-key"] ? "x-api-key" : "none (demo)",
        model: parsed?.model || model,
        ttftMs: headerMs,
        totalMs,
        tps: null,
        chunkCount: 1,
        bufferedWarning: true,
        eventsSeen: parsed?.type ? [parsed.type] : [],
        outputText: txt.slice(0, 260),
        usage: parsed?.usage || null,
        diagnosis: parsed
          ? "Endpoint responded with synchronous JSON instead of SSE text/event-stream. Claude Code works best when proxies disable response buffering (X-Accel-Buffering: no)."
          : "Endpoint returned HTTP 200 with non-Anthropic payload (likely an HTML login page or incompatible /v1 root).",
      };
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let ttftMs = null;
    let firstDeltaAt = null;
    let lastDeltaAt = null;
    let chunkCount = 0;
    const eventsSeen = new Set();
    let outputText = "";
    let usage = null;
    let detectedModel = model;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const frames = buffer.split(/\r?\n\r?\n/);
      buffer = frames.pop() || "";

      for (const frame of frames) {
        let evName = "";
        const dataLines = [];
        for (const line of frame.split(/\r?\n/)) {
          if (line.startsWith("event:")) evName = line.slice(6).trim();
          else if (line.startsWith("data:")) dataLines.push(line.slice(5).trim());
        }
        const rawData = dataLines.join("\n");
        if (!rawData || rawData === "[DONE]") continue;
        let obj = null;
        try {
          obj = JSON.parse(rawData);
        } catch {
          continue;
        }
        const type = evName || obj?.type || "";
        if (type) eventsSeen.add(type);
        if (obj?.message?.model) detectedModel = obj.message.model;
        if (obj?.message?.usage) usage = { ...(usage || {}), ...obj.message.usage };
        if (obj?.usage) usage = { ...(usage || {}), ...obj.usage };

        if (type === "content_block_delta" && obj?.delta?.text) {
          const now = performance.now();
          if (ttftMs === null) {
            ttftMs = Math.max(1, Math.round(now - t0));
            firstDeltaAt = now;
          }
          lastDeltaAt = now;
          chunkCount += 1;
          outputText += obj.delta.text;
        }
      }
    }

    const totalMs = Math.max(1, Math.round(performance.now() - t0));
    const estTokens = usage?.output_tokens || Math.max(1, Math.ceil(outputText.length / 4));
    const decodeWindowSec =
      firstDeltaAt && lastDeltaAt && lastDeltaAt > firstDeltaAt
        ? (lastDeltaAt - firstDeltaAt) / 1000
        : Math.max(0.05, (totalMs - (ttftMs || headerMs)) / 1000);
    const tps = chunkCount > 1 ? Math.round((estTokens / Math.max(0.05, decodeWindowSec)) * 10) / 10 : null;
    const schemaValid = eventsSeen.has("message_start") && eventsSeen.has("content_block_delta");

    return {
      ok: schemaValid || outputText.length > 0,
      httpStatus: res.status,
      resolvedUrl: messagesUrl,
      authHeaderUsed: headers.Authorization ? "Authorization: Bearer" : headers["x-api-key"] ? "x-api-key" : "none (demo)",
      model: detectedModel,
      ttftMs: ttftMs ?? headerMs,
      totalMs,
      tps,
      chunkCount,
      bufferedWarning: chunkCount <= 1,
      eventsSeen: Array.from(eventsSeen),
      outputText: outputText.slice(0, 280),
      usage,
      diagnosis: schemaValid
        ? `Native Anthropic /v1/messages SSE verified: TTFT ${ttftMs ?? headerMs} ms across ${chunkCount} unbuffered content_block_delta chunks.`
        : "Received SSE stream, but standard Anthropic message_start / content_block_delta framing was incomplete.",
    };
  } catch (err) {
    const totalMs = Math.max(1, Math.round(performance.now() - t0));
    return {
      ok: false,
      httpStatus: 0,
      resolvedUrl: messagesUrl,
      authHeaderUsed: headers.Authorization ? "Authorization: Bearer" : "x-api-key",
      model,
      ttftMs: null,
      totalMs,
      tps: null,
      chunkCount: 0,
      eventsSeen: [],
      outputText: "",
      usage: null,
      diagnosis:
        err?.name === "AbortError"
          ? "Timed out after 14,000 ms waiting for /v1/messages first token."
          : err.message || "Network error probing /v1/messages.",
    };
  } finally {
    clearTimeout(timer);
  }
}
