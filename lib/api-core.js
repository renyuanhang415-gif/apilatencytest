import { lookup } from "node:dns/promises";
import { createHash, randomBytes, randomInt } from "node:crypto";
import net from "node:net";
import { performance } from "node:perf_hooks";

const modelsCache = new Map();
const MODELS_CACHE_TTL_MS = 2 * 60 * 1000;

const WORD_POOL = [
  "amber",
  "cedar",
  "cobalt",
  "flint",
  "hazel",
  "ivory",
  "maple",
  "onyx",
  "quartz",
  "slate",
  "topaz",
  "velvet",
];

const STREAM_THROUGHPUT_PROMPT =
  "Count from 1 to 25 separated by spaces, then write one short 15-word sentence explaining HTTP streaming. Plain text only.";

export function normalizeBaseUrl(input) {
  const trimmed = String(input || "").trim();
  if (!trimmed) throw new Error("baseUrl is required");
  const url = new URL(trimmed);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("baseUrl must start with http:// or https://");
  }
  let cleanPath = url.pathname.replace(/\/+$/, "");
  cleanPath = cleanPath.replace(/\/(chat\/completions|responses|models)$/i, "");
  return `${url.origin}${cleanPath}${url.search || ""}`;
}

export function resolveEndpointUrl(baseUrl, endpointPath) {
  const normalized = normalizeBaseUrl(baseUrl);
  const url = new URL(normalized);
  const cleanEndpoint = String(endpointPath || "").replace(/^\/+/, "");
  const cleanPath = url.pathname.replace(/\/+$/, "");
  const basePath = cleanPath ? cleanPath : "/v1";
  return `${url.origin}${basePath}/${cleanEndpoint}${url.search || ""}`;
}

export function isReasoningModelId(model) {
  const value = String(model || "").toLowerCase();
  return (
    /(^|\/)(o1|o3|o4)([-._]|$)/.test(value) ||
    /gpt-6\.3-astra|deepseek-r1|deepseek-reasoner|qwq|thinking|reasoner/.test(value)
  );
}

export function isStrictNoTempModel(model) {
  const value = String(model || "").toLowerCase();
  return /(^|\/)(o1|o3|o4)([-._]|$)/.test(value);
}

function hostWithoutPort(host = "") {
  return String(host).split(":")[0].toLowerCase();
}

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    );
  }

  if (net.isIPv6(ip)) {
    const value = ip.toLowerCase();
    return value === "::1" || value.startsWith("fc") || value.startsWith("fd") || value.startsWith("fe80:");
  }

  return false;
}

export async function assertPublicTarget(baseUrl, hostHeader) {
  const target = new URL(baseUrl);
  const targetHost = target.hostname.toLowerCase();
  const requestHost = hostWithoutPort(hostHeader);

  if (targetHost === requestHost) return;
  if (targetHost === "localhost" || targetHost.endsWith(".localhost")) {
    throw new Error("Private or local Base URL is not allowed on the public tester.");
  }

  if (net.isIP(targetHost)) {
    if (isPrivateIp(targetHost)) {
      throw new Error("Private or local Base URL is not allowed on the public tester.");
    }
    return;
  }

  const addresses = await lookup(targetHost, { all: true });
  if (addresses.some((item) => isPrivateIp(item.address))) {
    throw new Error("Private or local Base URL is not allowed on the public tester.");
  }
}

function headersWithKey(apiKey) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  return headers;
}

function cacheKeyForModels(baseUrl, apiKey) {
  return createHash("sha256").update(`${baseUrl}\n${apiKey || ""}`).digest("hex");
}

function percentile(values, p) {
  if (!Array.isArray(values) || !values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return Math.round(sorted[index] * 10) / 10;
}

function round1(value) {
  return Number.isFinite(value) ? Math.round(value * 10) / 10 : null;
}

export function extractJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function stripThinkTags(text) {
  return String(text || "")
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .trim();
}

function normalizeAnswer(answer) {
  return stripThinkTags(answer).trim();
}

function stripMarkdownFence(text) {
  const value = normalizeAnswer(text);
  const match = value.match(/^```(?:json|text|txt)?\s*([\s\S]*?)\s*```$/i);
  return match ? match[1].trim() : value;
}

function extractJsonObject(text) {
  const value = stripMarkdownFence(text);
  const direct = extractJson(value);
  if (direct && typeof direct === "object" && !Array.isArray(direct)) return direct;

  const firstBrace = value.indexOf("{");
  const lastBrace = value.lastIndexOf("}");
  if (firstBrace < 0 || lastBrace <= firstBrace) return null;

  const candidate = value.slice(firstBrace, lastBrace + 1).trim();
  const parsed = extractJson(candidate);
  return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
}

function truncateText(value, max = 240) {
  const text = String(value || "");
  return text.length > max ? `${text.slice(0, max)}...` : text;
}

function estimatedTokens(text) {
  const value = String(text || "").trim();
  if (!value) return 0;
  return Math.max(1, Math.ceil(value.length / 4));
}

function usageTokens(payload) {
  const usage = payload?.usage || payload || {};
  const input =
    usage.prompt_tokens ??
    usage.input_tokens ??
    usage.promptTokens ??
    null;
  const output =
    usage.completion_tokens ??
    usage.output_tokens ??
    usage.completionTokens ??
    null;
  const cached =
    usage.prompt_tokens_details?.cached_tokens ??
    usage.input_tokens_details?.cached_tokens ??
    usage.cache_read_input_tokens ??
    null;
  const reasoning =
    usage.completion_tokens_details?.reasoning_tokens ??
    usage.output_tokens_details?.reasoning_tokens ??
    null;
  return {
    input: Number.isFinite(Number(input)) && input !== null ? Number(input) : null,
    output: Number.isFinite(Number(output)) && output !== null ? Number(output) : null,
    cached: Number.isFinite(Number(cached)) && cached !== null ? Number(cached) : null,
    reasoning: Number.isFinite(Number(reasoning)) && reasoning !== null ? Number(reasoning) : null,
  };
}

function extractTextField(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "string") return item;
        return item?.text || item?.content || "";
      })
      .join("");
  }
  return "";
}

function chatContent(chatJson) {
  const choice = chatJson?.choices?.[0];
  const content = choice?.message?.content ?? choice?.delta?.content ?? choice?.text ?? "";
  return extractTextField(content).trim();
}

function chatReasoning(chatJson) {
  const choice = chatJson?.choices?.[0];
  const reasoning =
    choice?.message?.reasoning_content ??
    choice?.message?.reasoning ??
    choice?.delta?.reasoning_content ??
    choice?.delta?.reasoning ??
    "";
  return extractTextField(reasoning).trim();
}

function isParamRejection(status, text) {
  if (status !== 400 && status !== 422) return false;
  return /temperature|stream_options|max_tokens|max_completion_tokens|unsupported|not supported|unknown parameter|extra_forbidden|unrecognized/i.test(
    String(text || "")
  );
}

function buildChatBody({ model, messages, stream = false, maxOutputTokens = null, includeUsage = true, relaxed = false }) {
  const body = { model, messages };
  if (stream) body.stream = true;
  if (!relaxed) {
    if (!isStrictNoTempModel(model)) {
      body.temperature = 0;
    }
    if (stream && includeUsage) {
      body.stream_options = { include_usage: true };
    }
    if (Number.isFinite(maxOutputTokens) && maxOutputTokens > 0) {
      if (isStrictNoTempModel(model)) {
        body.max_completion_tokens = maxOutputTokens;
      } else {
        body.max_tokens = maxOutputTokens;
      }
    }
  }
  return body;
}

async function timedFetch(url, options, timeoutMs = 18000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const startedAt = performance.now();
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    const firstByteAt = performance.now();
    const bodyText = await response.text();
    const endedAt = performance.now();
    return {
      ok: response.ok,
      status: response.status,
      headers: Object.fromEntries(response.headers.entries()),
      text: bodyText,
      timings: {
        firstByteMs: Math.round(firstByteAt - startedAt),
        totalMs: Math.round(endedAt - startedAt),
      },
    };
  } catch (error) {
    const elapsedMs = Math.round(performance.now() - startedAt);
    return {
      ok: false,
      status: 0,
      headers: {},
      text: error.name === "AbortError" ? "Request timed out." : error.message || "Request failed.",
      error: error.name === "AbortError" ? "timeout" : error.message || "Request failed.",
      timings: {
        firstByteMs: null,
        totalMs: elapsedMs,
      },
    };
  } finally {
    clearTimeout(timer);
  }
}

async function timedSseStreamFetch(url, options, timeoutMs = 20000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const startedAt = performance.now();

  const state = {
    ttfbMs: null,
    ttftMs: null,
    firstContentMs: null,
    firstReasoningMs: null,
    lastTokenAt: null,
    totalBytes: 0,
    rawText: "",
    outputText: "",
    reasoningText: "",
    chunkCount: 0,
    contentChunkCount: 0,
    reasoningChunkCount: 0,
    rawEventCount: 0,
    itlSamples: [],
    eventTypes: new Set(),
    finishReason: null,
    responseModel: null,
    usage: { input: null, output: null, cached: null, reasoning: null },
    hasDoneMarker: false,
    responsesApiCompleted: false,
    responsesOutputText: "",
  };

  function recordTokenEvent(now, { contentText = "", reasoningText = "", isToolDelta = false }) {
    const hasContent = Boolean(contentText);
    const hasReasoning = Boolean(reasoningText);
    if (!hasContent && !hasReasoning && !isToolDelta) return;

    const elapsed = Math.round(now - startedAt);
    if (state.ttftMs === null) {
      state.ttftMs = elapsed;
    } else if (state.lastTokenAt !== null) {
      const gap = Math.max(0, Math.round(now - state.lastTokenAt));
      state.itlSamples.push(gap);
    }
    state.lastTokenAt = now;
    state.chunkCount += 1;

    if (hasContent) {
      if (state.firstContentMs === null) state.firstContentMs = elapsed;
      state.contentChunkCount += 1;
      state.outputText += contentText;
    }
    if (hasReasoning) {
      if (state.firstReasoningMs === null) state.firstReasoningMs = elapsed;
      state.reasoningChunkCount += 1;
      state.reasoningText += reasoningText;
    }
  }

  function processSseLine(rawLine, now) {
    const line = rawLine.trim();
    if (!line || line.startsWith(":")) return;
    if (line.startsWith("event:")) {
      const ev = line.slice(6).trim();
      if (ev) state.eventTypes.add(ev);
      return;
    }
    if (!line.startsWith("data:")) return;

    const payloadText = line.slice(5).trim();
    if (!payloadText) return;
    state.rawEventCount += 1;

    if (payloadText === "[DONE]") {
      state.hasDoneMarker = true;
      state.eventTypes.add("done");
      return;
    }

    const json = extractJson(payloadText);
    if (!json) {
      state.eventTypes.add("unknown");
      return;
    }

    if (json.type) state.eventTypes.add(String(json.type));
    else if (json.object) state.eventTypes.add(String(json.object));

    if (json.model && !state.responseModel) state.responseModel = json.model;
    if (json.response?.model && !state.responseModel) state.responseModel = json.response.model;

    // Usage on Chat Completions or Responses API
    const usageSource = json.usage || json.response?.usage || null;
    if (usageSource) {
      const parsedUsage = usageTokens({ usage: usageSource });
      if (parsedUsage.input !== null) state.usage.input = parsedUsage.input;
      if (parsedUsage.output !== null) state.usage.output = parsedUsage.output;
      if (parsedUsage.cached !== null) state.usage.cached = parsedUsage.cached;
      if (parsedUsage.reasoning !== null) state.usage.reasoning = parsedUsage.reasoning;
    }

    // OpenAI Responses API SSE events
    if (json.type === "response.output_text.delta" && typeof json.delta === "string") {
      recordTokenEvent(now, { contentText: json.delta });
      state.responsesOutputText += json.delta;
      return;
    }
    if (
      (json.type === "response.reasoning_summary_text.delta" || json.type === "response.reasoning.delta") &&
      typeof json.delta === "string"
    ) {
      recordTokenEvent(now, { reasoningText: json.delta });
      return;
    }
    if (json.type === "response.completed") {
      state.responsesApiCompleted = true;
      state.hasDoneMarker = true;
      state.finishReason = "completed";
      if (!state.outputText && Array.isArray(json.response?.output)) {
        for (const item of json.response.output) {
          for (const part of item?.content || []) {
            if (part?.text) state.outputText += part.text;
          }
        }
      }
      return;
    }

    // Standard OpenAI-compatible Chat Completions SSE
    const choice = json.choices?.[0];
    if (!choice) return;
    if (choice.finish_reason) state.finishReason = choice.finish_reason;

    const delta = choice.delta || {};
    const contentText = extractTextField(delta.content ?? choice.text ?? "");
    const reasoningText = extractTextField(delta.reasoning_content ?? delta.reasoning ?? "");
    const hasToolDelta = Array.isArray(delta.tool_calls) && delta.tool_calls.length > 0;

    recordTokenEvent(now, { contentText, reasoningText, isToolDelta: hasToolDelta });
  }

  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    const headers = Object.fromEntries(response.headers.entries());
    const contentType = String(headers["content-type"] || "").toLowerCase();

    if (!response.body) {
      const text = await response.text();
      const totalMs = Math.round(performance.now() - startedAt);
      return {
        ok: response.ok,
        status: response.status,
        headers,
        stream: false,
        totalBytes: text.length,
        text,
        outputText: "",
        reasoningText: "",
        timings: { firstByteMs: totalMs, ttfbMs: totalMs, ttftMs: null, totalMs, generationMs: null },
        telemetry: {
          chunkCount: 0,
          rawEventCount: 0,
          itlP50Ms: null,
          itlP95Ms: null,
          maxStallMs: null,
          hasReasoningStream: false,
          hasDoneMarker: false,
          isBuffered: false,
          bufferingReason: null,
        },
        usage: state.usage,
        responseModel: null,
        finishReason: null,
      };
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let lineBuffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const now = performance.now();
      if (value?.length) {
        state.totalBytes += value.length;
        if (state.ttfbMs === null) {
          state.ttfbMs = Math.round(now - startedAt);
        }
        const chunkText = decoder.decode(value, { stream: true });
        state.rawText += chunkText;
        lineBuffer += chunkText;
        const lines = lineBuffer.split(/\r?\n/);
        lineBuffer = lines.pop() || "";
        for (const line of lines) {
          processSseLine(line, now);
        }
      }
    }

    const tail = decoder.decode();
    if (tail) {
      state.rawText += tail;
      lineBuffer += tail;
    }
    if (lineBuffer.trim()) {
      processSseLine(lineBuffer, performance.now());
    }

    const endedAt = performance.now();
    const totalMs = Math.round(endedAt - startedAt);

    // Handle gateways that ignore stream: true and return plain JSON
    const isSse = state.rawEventCount > 0 || contentType.includes("text/event-stream");
    let nonStreamFallback = false;
    if (!isSse && response.ok) {
      const json = extractJson(state.rawText);
      if (json && (Array.isArray(json.choices) || Array.isArray(json.output))) {
        nonStreamFallback = true;
        if (json.model) state.responseModel = json.model;
        const u = usageTokens(json);
        if (u.input !== null) state.usage.input = u.input;
        if (u.output !== null) state.usage.output = u.output;
        if (u.cached !== null) state.usage.cached = u.cached;
        if (u.reasoning !== null) state.usage.reasoning = u.reasoning;
        if (Array.isArray(json.choices)) {
          state.outputText = chatContent(json);
          state.reasoningText = chatReasoning(json);
          state.finishReason = json.choices?.[0]?.finish_reason || "stop";
        } else if (Array.isArray(json.output)) {
          const parts = [];
          for (const item of json.output) {
            for (const c of item?.content || []) {
              if (c?.text) parts.push(c.text);
            }
          }
          state.outputText = parts.join("");
          state.responsesApiCompleted = true;
          state.finishReason = "completed";
        }
        state.ttftMs = totalMs;
        state.chunkCount = state.outputText || state.reasoningText ? 1 : 0;
      }
    }

    const ttftMs = state.ttftMs ?? (isSse && response.ok ? state.ttfbMs : null);
    const generationMs = ttftMs !== null ? Math.max(0, totalMs - ttftMs) : null;
    const combinedOutput = state.outputText + (state.reasoningText ? `\n${state.reasoningText}` : "");
    const resolvedOutputTokens =
      state.usage.output ?? (combinedOutput.trim() ? estimatedTokens(combinedOutput) : 0);

    let decodeTps = null;
    if (response.ok && resolvedOutputTokens >= 2) {
      if (generationMs !== null && generationMs >= 40) {
        decodeTps = round1(resolvedOutputTokens / (generationMs / 1000));
      } else if (totalMs > 0) {
        decodeTps = round1(resolvedOutputTokens / (totalMs / 1000));
      }
    }

    const itlP50Ms = percentile(state.itlSamples, 50);
    const itlP95Ms = percentile(state.itlSamples, 95);
    const maxStallMs = state.itlSamples.length ? Math.max(...state.itlSamples) : null;

    let isBuffered = false;
    let bufferingReason = null;
    if (response.ok) {
      if (nonStreamFallback) {
        isBuffered = true;
        bufferingReason = "non-sse-json";
      } else if (resolvedOutputTokens >= 15 && state.chunkCount > 0 && state.chunkCount <= 2) {
        isBuffered = true;
        bufferingReason = "single-chunk-dump";
      } else if (
        resolvedOutputTokens >= 15 &&
        totalMs >= 600 &&
        ttftMs !== null &&
        ttftMs / totalMs >= 0.88 &&
        state.chunkCount <= 4
      ) {
        isBuffered = true;
        bufferingReason = "proxy-buffered";
      }
    }

    const hasMidStreamStall = Boolean(response.ok && maxStallMs !== null && maxStallMs >= 2500);

    return {
      ok: response.ok,
      status: response.status,
      headers,
      stream: isSse && !nonStreamFallback,
      nonStreamFallback,
      totalBytes: state.totalBytes,
      text: state.rawText,
      outputText: state.outputText.trim(),
      reasoningText: state.reasoningText.trim(),
      responseModel: state.responseModel,
      finishReason: state.finishReason,
      usage: state.usage,
      timings: {
        firstByteMs: ttftMs ?? state.ttfbMs,
        ttfbMs: state.ttfbMs,
        ttftMs,
        firstContentMs: state.firstContentMs,
        firstReasoningMs: state.firstReasoningMs,
        totalMs,
        generationMs,
      },
      telemetry: {
        chunkCount: state.chunkCount,
        contentChunkCount: state.contentChunkCount,
        reasoningChunkCount: state.reasoningChunkCount,
        rawEventCount: state.rawEventCount,
        eventTypes: [...state.eventTypes],
        itlP50Ms,
        itlP95Ms,
        maxStallMs,
        decodeTps,
        hasReasoningStream: state.reasoningChunkCount > 0 || state.reasoningText.length > 0,
        hasDoneMarker: state.hasDoneMarker,
        responsesApiCompleted: state.responsesApiCompleted,
        isBuffered,
        bufferingReason,
        hasMidStreamStall,
      },
    };
  } catch (error) {
    const elapsedMs = Math.round(performance.now() - startedAt);
    const isTimeout = error.name === "AbortError";
    return {
      ok: false,
      status: 0,
      headers: {},
      stream: false,
      nonStreamFallback: false,
      totalBytes: state.totalBytes,
      text: isTimeout ? "Stream request timed out." : error.message || "Stream request failed.",
      error: isTimeout ? "timeout" : error.message || "Stream request failed.",
      outputText: state.outputText.trim(),
      reasoningText: state.reasoningText.trim(),
      responseModel: state.responseModel,
      finishReason: state.finishReason,
      usage: state.usage,
      timings: {
        firstByteMs: state.ttftMs ?? state.ttfbMs,
        ttfbMs: state.ttfbMs,
        ttftMs: state.ttftMs,
        firstContentMs: state.firstContentMs,
        firstReasoningMs: state.firstReasoningMs,
        totalMs: elapsedMs,
        generationMs: null,
      },
      telemetry: {
        chunkCount: state.chunkCount,
        contentChunkCount: state.contentChunkCount,
        reasoningChunkCount: state.reasoningChunkCount,
        rawEventCount: state.rawEventCount,
        eventTypes: [...state.eventTypes],
        itlP50Ms: percentile(state.itlSamples, 50),
        itlP95Ms: percentile(state.itlSamples, 95),
        maxStallMs: state.itlSamples.length ? Math.max(...state.itlSamples) : null,
        decodeTps: null,
        hasReasoningStream: state.reasoningChunkCount > 0,
        hasDoneMarker: false,
        responsesApiCompleted: false,
        isBuffered: false,
        bufferingReason: null,
        hasMidStreamStall: false,
      },
    };
  } finally {
    clearTimeout(timer);
  }
}

async function fetchStreamWithParamFallback({ url, apiKey, model, messages, maxOutputTokens = null, timeoutMs = 20000 }) {
  const firstBody = buildChatBody({ model, messages, stream: true, maxOutputTokens, includeUsage: true, relaxed: false });
  const first = await timedSseStreamFetch(
    url,
    {
      method: "POST",
      headers: {
        ...headersWithKey(apiKey),
        Accept: "text/event-stream",
      },
      body: JSON.stringify(firstBody),
    },
    timeoutMs
  );

  if (first.ok || !isParamRejection(first.status, first.text)) {
    return { ...first, paramFallbackUsed: false };
  }

  const fallbackBody = buildChatBody({ model, messages, stream: true, maxOutputTokens: null, includeUsage: false, relaxed: true });
  const retry = await timedSseStreamFetch(
    url,
    {
      method: "POST",
      headers: {
        ...headersWithKey(apiKey),
        Accept: "text/event-stream",
      },
      body: JSON.stringify(fallbackBody),
    },
    timeoutMs
  );
  return { ...retry, paramFallbackUsed: true };
}

async function fetchModelsBundle(baseUrl, apiKey) {
  const cacheKey = cacheKeyForModels(baseUrl, apiKey);
  const cached = modelsCache.get(cacheKey);
  if (cached && Date.now() - cached.savedAt < MODELS_CACHE_TTL_MS) {
    return {
      ...cached.bundle,
      fromCache: true,
      result: {
        ...cached.bundle.result,
        timings: {
          firstByteMs: 0,
          totalMs: 0,
        },
      },
    };
  }

  const modelsUrl = resolveEndpointUrl(baseUrl, "models");
  const result = await timedFetch(
    modelsUrl,
    {
      method: "GET",
      headers: headersWithKey(apiKey),
    },
    12000
  );
  const json = extractJson(result.text);
  const bundle = { result, json, fromCache: false };

  if (result.ok && Array.isArray(json?.data)) {
    modelsCache.set(cacheKey, { savedAt: Date.now(), bundle });
  }

  return bundle;
}

function localModelsBundle() {
  const json = {
    object: "list",
    data: [],
  };
  return {
    result: {
      ok: true,
      status: 200,
      headers: {},
      text: JSON.stringify(json),
      skipped: true,
      timings: {
        firstByteMs: 0,
        totalMs: 0,
      },
    },
    json,
    fromCache: true,
  };
}

function pickDistinctWords(count = 3) {
  const pool = [...WORD_POOL];
  const picked = [];
  for (let i = 0; i < count && pool.length; i += 1) {
    const idx = randomInt(0, pool.length);
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}

function createDynamicControlSuite() {
  const nonce = `CHK-${randomBytes(2).toString("hex").toUpperCase()}`;
  const a = randomInt(14, 49);
  const b = randomInt(13, 49);
  const sum = String(a + b);
  const [w1, w2, w3] = pickDistinctWords(3);
  const codeExpected = `${w2}:${w1}`;

  const cases = [
    {
      id: "D1",
      dimension: "Dynamic nonce echo",
      dimensionZh: "动态指令跟随",
      prompt: `Echo ${nonce}`,
      expected: nonce,
      judge: (ans) => normalizeAnswer(ans).toUpperCase() === nonce,
    },
    {
      id: "D2",
      dimension: "Dynamic arithmetic",
      dimensionZh: "动态算术防缓存",
      prompt: `${a} + ${b}`,
      expected: sum,
      judge: (ans) => {
        const cleaned = normalizeAnswer(ans).replace(/[^\d-]/g, "");
        return cleaned === sum;
      },
    },
    {
      id: "D3",
      dimension: "Strict JSON output",
      dimensionZh: "JSON 格式规范",
      prompt: `{"ok":true,"code":"${nonce}"}`,
      expected: `{"ok":true,"code":"${nonce}"}`,
      judge: (ans) => {
        const obj = extractJsonObject(ans);
        return Boolean(obj && obj.ok === true && String(obj.code || "").toUpperCase() === nonce);
      },
    },
    {
      id: "D4",
      dimension: "Code execution trace",
      dimensionZh: "代码逻辑推理",
      prompt: `["${w1}","${w2}","${w3}"].slice(0,2).reverse().join(":")`,
      expected: codeExpected,
      judge: (ans) => normalizeAnswer(ans).replace(/^["']|["']$/g, "").toLowerCase() === codeExpected.toLowerCase(),
    },
  ];

  const prompt = [
    "Answer the 4 verification items below.",
    "Output ONLY 4 lines in exact KEY=VALUE format. No markdown, no code fences, no extra text.",
    `D1=<exact token ${nonce}>`,
    `D2=<integer result of ${a} + ${b}>`,
    `D3=<exact JSON: {"ok":true,"code":"${nonce}"}>`,
    `D4=<result of ["${w1}","${w2}","${w3}"].slice(0,2).reverse().join(":")>`,
  ].join("\n");

  return {
    bank: "dynamic",
    bankLabel: "Dynamic",
    bankLabelZh: "动态防缓存",
    nonce,
    cases,
    prompt,
  };
}

function cleanBatchLine(line) {
  return String(line || "")
    .trim()
    .replace(/^[-*•]\s+/, "")
    .replace(/^`+|`+$/g, "")
    .trim();
}

function parseControlAnswers(answerText, cases) {
  const cleaned = stripMarkdownFence(answerText);
  const ids = new Set(cases.map((c) => c.id));

  // 1. Try top-level JSON object containing D1..D4
  const jsonObj = extractJsonObject(cleaned);
  if (jsonObj && cases.some((c) => jsonObj[c.id] !== undefined)) {
    return Object.fromEntries(
      cases.map((c) => {
        const val = jsonObj[c.id];
        return [c.id, val === undefined || val === null ? "" : typeof val === "string" ? val : JSON.stringify(val)];
      })
    );
  }

  // 2. Try KEY=VALUE or KEY: VALUE lines
  const kv = {};
  const lines = cleaned
    .split(/\r?\n/)
    .map(cleanBatchLine)
    .filter(Boolean);

  for (const line of lines) {
    const match = line.match(/^["']?(D\d+)["']?\s*[:：=]\s*(.+)$/i);
    if (!match) continue;
    const key = match[1].toUpperCase();
    if (!ids.has(key)) continue;
    kv[key] = match[2].trim().replace(/,$/, "").trim();
  }
  if (Object.keys(kv).length) return kv;

  // 3. Fallback: exact 4-line output in order
  if (lines.length === cases.length) {
    return Object.fromEntries(cases.map((c, idx) => [c.id, lines[idx]]));
  }

  return null;
}

async function runDynamicControlProbe({ chatUrl, apiKey, model, suite, timeoutMs = 20000 }) {
  const streamRes = await fetchStreamWithParamFallback({
    url: chatUrl,
    apiKey,
    model,
    messages: [{ role: "user", content: suite.prompt }],
    maxOutputTokens: isReasoningModelId(model) ? 512 : 160,
    timeoutMs,
  });

  const answerText = streamRes.outputText || "";
  const parsed = parseControlAnswers(answerText, suite.cases);

  const results = suite.cases.map((item) => {
    const answer = parsed ? String(parsed[item.id] ?? "").trim() : "";
    return {
      id: item.id,
      dimension: item.dimension,
      dimensionZh: item.dimensionZh,
      prompt: item.prompt,
      status: streamRes.status,
      answer,
      expected: item.expected,
      ok: Boolean(streamRes.ok && answer && item.judge(answer)),
      latencyMs: streamRes.timings.ttftMs,
      source: streamRes.stream ? "dynamic-stream" : "dynamic-json",
      rawPreview: truncateText(answerText || streamRes.text),
    };
  });

  const passed = results.filter((r) => r.ok).length;
  const total = results.length;
  const score = Math.round((passed / total) * 30);

  const probeJson = {
    id: "dynamic-control-probe",
    object: "chat.completion",
    model: streamRes.responseModel || model,
    choices: streamRes.ok
      ? [
          {
            index: 0,
            message: {
              role: "assistant",
              content: answerText,
              ...(streamRes.reasoningText ? { reasoning_content: streamRes.reasoningText } : {}),
            },
            finish_reason: streamRes.finishReason || "stop",
          },
        ]
      : [],
    usage: {
      prompt_tokens: streamRes.usage.input ?? estimatedTokens(suite.prompt),
      completion_tokens: streamRes.usage.output ?? estimatedTokens(answerText),
      total_tokens:
        (streamRes.usage.input ?? estimatedTokens(suite.prompt)) +
        (streamRes.usage.output ?? estimatedTokens(answerText)),
    },
  };

  return {
    streamRes,
    probeJson,
    qaScore: {
      bank: suite.bank,
      bankLabel: suite.bankLabel,
      bankLabelZh: suite.bankLabelZh,
      nonce: suite.nonce,
      passed,
      total,
      rate: total ? Math.round((passed / total) * 100) : 0,
      score,
      prompt: suite.prompt,
      mode: streamRes.stream ? "dynamic-stream" : "dynamic-fallback",
      batchError: streamRes.ok && !parsed ? "Dynamic verification response was not parseable." : null,
      results,
    },
  };
}

function modelFamilyForId(model) {
  const value = String(model || "").toLowerCase();
  if (/(gpt|openai|chatgpt)|(^|\/)(o1|o3|o4)([-._]|$)/.test(value)) return "gpt";
  if (/claude|anthropic|sonnet|opus|haiku|fable/.test(value)) return "claude";
  if (/gemini|google|gemma/.test(value)) return "gemini";
  if (/deepseek/.test(value)) return "deepseek";
  if (/kimi|moonshot/.test(value)) return "kimi";
  if (/glm|zai|zhipu|chatglm/.test(value)) return "glm";
  if (/grok|x-ai|xai/.test(value)) return "grok";
  if (/qwen|qwq|tongyi|alibaba/.test(value)) return "qwen";
  if (/llama|meta-llama/.test(value)) return "llama";
  if (/mistral|mixtral|codestral/.test(value)) return "mistral";
  return "generic";
}

function evaluatePromptBillingAudit({ streamProbe, controlProbe, controlPrompt }) {
  const streamInputReported = streamProbe.usage?.input ?? null;
  const controlInputReported = controlProbe.streamRes.usage?.input ?? null;

  const streamExpected = estimatedTokens(STREAM_THROUGHPUT_PROMPT);
  const controlExpected = estimatedTokens(controlPrompt);

  const cachedTokens = streamProbe.usage?.cached ?? controlProbe.streamRes.usage?.cached ?? null;

  // Prefer the short throughput probe (~26 tokens) as the cleanest baseline for hidden injection detection
  let reported = streamInputReported;
  let expected = streamExpected;
  let source = "stream";
  if (reported === null && controlInputReported !== null) {
    reported = controlInputReported;
    expected = controlExpected;
    source = "control";
  }

  if (reported === null) {
    return {
      status: "partial",
      score: 7,
      reportedInputTokens: null,
      expectedInputTokens: expected,
      extraTokens: null,
      cachedTokens,
      detail: "Gateway omitted usage.prompt_tokens on SSE stream (cannot audit hidden prompt injection or token billing).",
      detailZh: "流式响应未返回 usage.prompt_tokens，无法核对隐藏提示词注入或计费 Token 是否虚增。",
    };
  }

  const extra = Math.max(0, reported - expected);
  const ratio = expected > 0 ? reported / expected : 1;
  const cacheNoteEn = cachedTokens !== null && cachedTokens > 0 ? ` Cached tokens: ${cachedTokens}.` : "";
  const cacheNoteZh = cachedTokens !== null && cachedTokens > 0 ? `（命中缓存 ${cachedTokens} token）` : "";

  if (extra > 140 && ratio > 3.5) {
    return {
      status: "partial",
      score: 2,
      reportedInputTokens: reported,
      expectedInputTokens: expected,
      extraTokens: extra,
      cachedTokens,
      suspectedInjection: true,
      detail: `Suspected hidden system prompt injection or token inflation: sent ~${expected} tokens (${source}), gateway billed ${reported} prompt_tokens (+${extra}).${cacheNoteEn}`,
      detailZh: `疑似隐藏系统提示词注入或计费虚增：仅发送约 ${expected} token，接口却计费 ${reported} prompt_tokens（多出约 ${extra} token）。${cacheNoteZh}`,
    };
  }

  if (extra > 75 && ratio > 2.4) {
    return {
      status: "partial",
      score: 6,
      reportedInputTokens: reported,
      expectedInputTokens: expected,
      extraTokens: extra,
      cachedTokens,
      suspectedInjection: false,
      detail: `Elevated prompt token overhead: sent ~${expected} tokens, billed ${reported} prompt_tokens (+${extra}). Verify gateway defaults.${cacheNoteEn}`,
      detailZh: `输入 Token 计费偏高：发送约 ${expected} token，计费 ${reported} prompt_tokens（多出 ${extra}），建议检查网关是否附带默认系统提示词。${cacheNoteZh}`,
    };
  }

  return {
    status: "pass",
    score: 10,
    reportedInputTokens: reported,
    expectedInputTokens: expected,
    extraTokens: extra,
    cachedTokens,
    suspectedInjection: false,
    detail: `Prompt billing looks clean (~${expected} sent / ${reported} billed prompt_tokens). No hidden prompt injection detected.${cacheNoteEn}`,
    detailZh: `输入 Token 计费正常（发送约 ${expected} / 实计 ${reported} prompt_tokens），未发现隐藏系统提示词注入。${cacheNoteZh}`,
  };
}

// ==================== Optional P1 Production Compatibility Probes ====================

async function runToolCallingProbe({ chatUrl, apiKey, model, timeoutMs = 18000 }) {
  const payload = {
    model,
    messages: [{ role: "user", content: "Call the get_weather tool for Tokyo right now." }],
    tools: [
      {
        type: "function",
        function: {
          name: "get_weather",
          description: "Get current weather for a city.",
          parameters: {
            type: "object",
            properties: {
              city: { type: "string", description: "City name" },
            },
            required: ["city"],
          },
        },
      },
    ],
    tool_choice: "auto",
  };
  if (!isStrictNoTempModel(model)) payload.temperature = 0;

  let res = await timedFetch(
    chatUrl,
    {
      method: "POST",
      headers: headersWithKey(apiKey),
      body: JSON.stringify(payload),
    },
    timeoutMs
  );

  if (!res.ok && isParamRejection(res.status, res.text) && "temperature" in payload) {
    delete payload.temperature;
    res = await timedFetch(
      chatUrl,
      {
        method: "POST",
        headers: headersWithKey(apiKey),
        body: JSON.stringify(payload),
      },
      timeoutMs
    );
  }

  const latencyMs = res.timings.totalMs;
  if (!res.ok) {
    return {
      key: "probe_tools",
      label: "Tool Calling (Function Calls)",
      labelZh: "Tool Calling 工具调用",
      status: "fail",
      latencyMs,
      detail: `HTTP ${res.status || "ERR"}: ${truncateText(res.text, 140)}`,
      detailZh: `HTTP ${res.status || "异常"}：网关拒绝 tools 参数或调用失败（${truncateText(res.text, 120)}）。`,
    };
  }

  const json = extractJson(res.text);
  const toolCalls = json?.choices?.[0]?.message?.tool_calls;
  if (!Array.isArray(toolCalls) || !toolCalls.length) {
    const contentPreview = truncateText(chatContent(json), 80);
    return {
      key: "probe_tools",
      label: "Tool Calling (Function Calls)",
      labelZh: "Tool Calling 工具调用",
      status: "fail",
      latencyMs,
      detail: `Returned plain text instead of tool_calls (${latencyMs} ms). Gateway may strip tools parameter.${contentPreview ? ` Preview: "${contentPreview}"` : ""}`,
      detailZh: `返回了普通文本而非 tool_calls（${latencyMs} ms），网关可能吞掉了 tools 参数。`,
    };
  }

  const firstCall = toolCalls[0];
  const fnName = firstCall?.function?.name || "";
  const rawArgs = firstCall?.function?.arguments || "";
  const parsedArgs = typeof rawArgs === "string" ? extractJson(rawArgs) : rawArgs;
  const cityOk = parsedArgs && /tokyo/i.test(String(parsedArgs.city || JSON.stringify(parsedArgs)));

  if (fnName === "get_weather" && cityOk) {
    return {
      key: "probe_tools",
      label: "Tool Calling (Function Calls)",
      labelZh: "Tool Calling 工具调用",
      status: "pass",
      latencyMs,
      detail: `Returned valid tool_call get_weather(${JSON.stringify(parsedArgs)}) in ${latencyMs} ms.`,
      detailZh: `成功返回标准 tool_calls：get_weather(${JSON.stringify(parsedArgs)})，耗时 ${latencyMs} ms。`,
    };
  }

  return {
    key: "probe_tools",
    label: "Tool Calling (Function Calls)",
    labelZh: "Tool Calling 工具调用",
    status: "partial",
    latencyMs,
    detail: `Returned tool_calls (${fnName || "unknown"}) in ${latencyMs} ms, but arguments did not match schema cleanly.`,
    detailZh: `返回了 tool_calls（${fnName || "未知函数"}），但参数格式与预期 schema 不完全匹配（${latencyMs} ms）。`,
  };
}

async function runJsonSchemaProbe({ chatUrl, apiKey, model, timeoutMs = 18000 }) {
  const payload = {
    model,
    messages: [{ role: "user", content: 'Return JSON matching the schema with status "ok" and code 200.' }],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "api_health_check",
        strict: true,
        schema: {
          type: "object",
          properties: {
            status: { type: "string" },
            code: { type: "integer" },
          },
          required: ["status", "code"],
          additionalProperties: false,
        },
      },
    },
  };
  if (!isStrictNoTempModel(model)) payload.temperature = 0;

  let res = await timedFetch(
    chatUrl,
    {
      method: "POST",
      headers: headersWithKey(apiKey),
      body: JSON.stringify(payload),
    },
    timeoutMs
  );

  if (!res.ok && isParamRejection(res.status, res.text) && "temperature" in payload) {
    delete payload.temperature;
    res = await timedFetch(
      chatUrl,
      {
        method: "POST",
        headers: headersWithKey(apiKey),
        body: JSON.stringify(payload),
      },
      timeoutMs
    );
  }

  const latencyMs = res.timings.totalMs;
  if (!res.ok) {
    return {
      key: "probe_json_schema",
      label: "Structured Outputs (json_schema)",
      labelZh: "Structured Outputs 严格 JSON",
      status: "fail",
      latencyMs,
      detail: `HTTP ${res.status || "ERR"}: response_format json_schema rejected (${truncateText(res.text, 130)}).`,
      detailZh: `HTTP ${res.status || "异常"}：接口拒绝 response_format json_schema 参数（${truncateText(res.text, 110)}）。`,
    };
  }

  const json = extractJson(res.text);
  const rawContent = stripThinkTags(chatContent(json));
  const directParsed = extractJson(rawContent);
  const looseParsed = directParsed || extractJsonObject(rawContent);

  if (
    directParsed &&
    typeof directParsed === "object" &&
    !Array.isArray(directParsed) &&
    directParsed.status === "ok" &&
    directParsed.code === 200 &&
    Object.keys(directParsed).length === 2
  ) {
    return {
      key: "probe_json_schema",
      label: "Structured Outputs (json_schema)",
      labelZh: "Structured Outputs 严格 JSON",
      status: "pass",
      latencyMs,
      detail: `Strict json_schema enforced cleanly (${rawContent}) in ${latencyMs} ms.`,
      detailZh: `严格 json_schema 透传通过（${rawContent}），耗时 ${latencyMs} ms。`,
    };
  }

  if (looseParsed && looseParsed.status === "ok" && Number(looseParsed.code) === 200) {
    return {
      key: "probe_json_schema",
      label: "Structured Outputs (json_schema)",
      labelZh: "Structured Outputs 严格 JSON",
      status: "partial",
      latencyMs,
      detail: `Returned parseable JSON in ${latencyMs} ms, but included extra text/markdown fences or extra keys.`,
      detailZh: `返回了可解析 JSON（${latencyMs} ms），但夹带了 Markdown 代码块或多余字段，非严格透传。`,
    };
  }

  return {
    key: "probe_json_schema",
    label: "Structured Outputs (json_schema)",
    labelZh: "Structured Outputs 严格 JSON",
    status: "fail",
    latencyMs,
    detail: `Response did not conform to strict json_schema (${latencyMs} ms). Preview: ${truncateText(rawContent, 90)}`,
    detailZh: `返回内容未满足严格 json_schema 约束（${latencyMs} ms）。片段：${truncateText(rawContent, 80)}`,
  };
}

async function runResponsesApiProbe({ responsesUrl, apiKey, model, timeoutMs = 18000 }) {
  const res = await timedSseStreamFetch(
    responsesUrl,
    {
      method: "POST",
      headers: {
        ...headersWithKey(apiKey),
        Accept: "text/event-stream",
      },
      body: JSON.stringify({
        model,
        input: "Reply with exactly one word: OK",
        stream: true,
      }),
    },
    timeoutMs
  );

  const ttft = res.timings.ttftMs;
  const total = res.timings.totalMs;

  if (!res.ok) {
    return {
      key: "probe_responses",
      label: "OpenAI /v1/responses API",
      labelZh: "OpenAI /v1/responses 协议",
      status: "fail",
      latencyMs: total,
      detail: `POST /responses failed with HTTP ${res.status || "ERR"} (${truncateText(res.text, 120)}). Endpoint may only support legacy /chat/completions.`,
      detailZh: `POST /responses 返回 HTTP ${res.status || "异常"}（${truncateText(res.text, 100)}），该网关可能仅支持旧版 /chat/completions。`,
    };
  }

  const hasEvents =
    res.telemetry.responsesApiCompleted ||
    res.telemetry.eventTypes.some((e) => e.startsWith("response.")) ||
    Boolean(res.outputText);

  if (res.stream && hasEvents) {
    return {
      key: "probe_responses",
      label: "OpenAI /v1/responses API",
      labelZh: "OpenAI /v1/responses 协议",
      status: "pass",
      latencyMs: ttft ?? total,
      detail: `Streaming /responses succeeded (TTFT ${ttft ?? total} ms, total ${total} ms, ${res.telemetry.rawEventCount} events).`,
      detailZh: `流式 /responses 接口兼容通过（首字 ${ttft ?? total} ms，总耗时 ${total} ms，收到 ${res.telemetry.rawEventCount} 个事件）。`,
    };
  }

  if (hasEvents) {
    return {
      key: "probe_responses",
      label: "OpenAI /v1/responses API",
      labelZh: "OpenAI /v1/responses 协议",
      status: "partial",
      latencyMs: total,
      detail: `/responses returned HTTP 200 JSON (${total} ms), but did not stream standard response.* SSE events.`,
      detailZh: `/responses 返回了 200 JSON（${total} ms），但未输出标准 response.* 流式 SSE 事件。`,
    };
  }

  return {
    key: "probe_responses",
    label: "OpenAI /v1/responses API",
    labelZh: "OpenAI /v1/responses 协议",
    status: "fail",
    latencyMs: total,
    detail: `/responses returned HTTP 200 with unrecognized body shape (${total} ms).`,
    detailZh: `/responses 返回 200 但响应格式不符合 OpenAI Responses 规范（${total} ms）。`,
  };
}

// ==================== Quality Checks, Scoring & Verdict ====================

function statusLabel(ok, partial = false) {
  if (ok) return "pass";
  return partial ? "partial" : "fail";
}

function isAuthFailureStatus(status) {
  return status === 401 || status === 403;
}

function authFailureMessage(status) {
  if (status === 403) return "API key lacks permission or quota for this endpoint/model (HTTP 403).";
  return "Invalid API key or unauthorized request (HTTP 401).";
}

function modelAvailabilitySignal({ model, modelsResult, modelsJson, chatResult, streamResult }) {
  const models = Array.isArray(modelsJson?.data) ? modelsJson.data : [];
  const modelIds = models.map((item) => item?.id).filter(Boolean);
  const modelListed = modelIds.includes(model);
  const directAccepted = Boolean(chatResult?.ok || streamResult?.ok);

  if (modelListed) {
    return {
      status: "pass",
      score: 10,
      detail: "Selected model appears in /v1/models.",
      detailZh: "所选模型出现在 /v1/models 列表中。",
    };
  }

  if (directAccepted) {
    return {
      status: modelsResult?.skipped ? "pass" : "partial",
      score: modelsResult?.skipped ? 10 : 6,
      detail: modelsResult?.skipped
        ? "Direct request accepted this model ID. Click Fetch models to inspect the full /v1/models list."
        : "Selected model was not listed in /v1/models, but direct requests succeeded.",
      detailZh: modelsResult?.skipped
        ? "直接请求已接受该模型 ID；如需核对完整列表可先点击「获取模型」。"
        : "所选模型未出现在 /v1/models 中，但直接请求可以正常调用。",
    };
  }

  return {
    status: "fail",
    score: 0,
    detail: modelsResult?.skipped
      ? "Direct requests for this model failed."
      : "Selected model was not found in /v1/models and direct requests failed.",
    detailZh: modelsResult?.skipped
      ? "该模型的直接请求失败。"
      : "所选模型未在 /v1/models 中找到，且直接请求失败。",
  };
}

function evaluateResponseModelRouting({ requestedModel, streamProbe, controlProbe }) {
  const reqFamily = modelFamilyForId(requestedModel);
  const returnedModel = streamProbe.responseModel || controlProbe.streamRes.responseModel || "";
  const returnedFamily = returnedModel ? modelFamilyForId(returnedModel) : "generic";

  const familyMismatch =
    reqFamily !== "generic" &&
    returnedFamily !== "generic" &&
    returnedFamily !== reqFamily;

  if (!returnedModel) {
    return {
      status: streamProbe.ok || controlProbe.streamRes.ok ? "pass" : "fail",
      score: streamProbe.ok || controlProbe.streamRes.ok ? 5 : 0,
      mismatch: false,
      returnedModel: "",
      detail: "Requested model accepted (gateway omitted response.model echo).",
      detailZh: "请求模型已正常响应（网关未在分片中回显 model 字段）。",
    };
  }

  if (familyMismatch) {
    return {
      status: "fail",
      score: 0,
      mismatch: true,
      returnedModel,
      detail: `Model routing mismatch: requested ${requestedModel} (${reqFamily}), response reported ${returnedModel} (${returnedFamily}).`,
      detailZh: `疑似跨家族替换：请求 ${requestedModel}（${reqFamily}），响应回显模型为 ${returnedModel}（${returnedFamily}）。`,
    };
  }

  return {
    status: "pass",
    score: 5,
    mismatch: false,
    returnedModel,
    detail: `Response model field matches requested family (${returnedModel}).`,
    detailZh: `响应回显模型与请求家族一致（${returnedModel}）。`,
  };
}

function evaluateLatencyScore({ ttftMs, decodeTps, isReasoning }) {
  if (!Number.isFinite(ttftMs)) return 0;

  if (isReasoning) {
    if (ttftMs <= 3000) return 10;
    if (ttftMs <= 8000) return 7;
    if (ttftMs <= 15000) return 4;
    return 0;
  }

  const speedOkFast = decodeTps === null || decodeTps >= 25;
  const speedOkMedium = decodeTps === null || decodeTps >= 12;

  if (ttftMs <= 1500 && speedOkFast) return 10;
  if (ttftMs <= 3500 && speedOkMedium) return 7;
  if (ttftMs <= 7000) return 4;
  return 0;
}

function buildQualityChecks({
  model,
  modelsResult,
  modelsJson,
  controlProbe,
  streamProbe,
  billingAudit,
  routingSignal,
  optionalProbeChecks,
}) {
  const modelAvailability = modelAvailabilitySignal({
    model,
    modelsResult,
    modelsJson,
    chatResult: controlProbe.streamRes,
    streamResult: streamProbe,
  });

  const qaScore = controlProbe.qaScore;
  const knowledgeStatus = qaScore.passed === qaScore.total ? "pass" : qaScore.passed > 0 ? "partial" : "fail";
  const responseOk = Boolean(controlProbe.streamRes.ok && (controlProbe.streamRes.outputText || controlProbe.streamRes.reasoningText));
  const protocolOk = Boolean((controlProbe.streamRes.ok || streamProbe.ok) && !routingSignal.mismatch);

  const t = streamProbe.telemetry;
  const streamOk = Boolean(streamProbe.ok && streamProbe.stream && t.chunkCount >= 1);
  let streamStatus = "fail";
  let streamDetail = "Streaming request failed or returned no valid SSE chunks.";
  let streamDetailZh = "流式请求失败，或未返回有效的 SSE 事件分片。";

  if (streamProbe.ok && t.isBuffered) {
    streamStatus = "partial";
    const reasonText =
      t.bufferingReason === "non-sse-json"
        ? "returned plain JSON instead of text/event-stream"
        : `dumped output in ${t.chunkCount} chunk(s) (suspected proxy buffering)`;
    const reasonTextZh =
      t.bufferingReason === "non-sse-json"
        ? "忽略 stream:true 返回了整包 JSON"
        : `仅收到 ${t.chunkCount} 个有效分片，疑似反代缓冲假流式`;
    streamDetail = `Endpoint responded, but ${reasonText}. TTFT ${streamProbe.timings.ttftMs ?? "-"} ms / Total ${streamProbe.timings.totalMs ?? "-"} ms.`;
    streamDetailZh = `接口能返回，但${reasonTextZh}（首字 ${streamProbe.timings.ttftMs ?? "-"} ms / 总耗时 ${streamProbe.timings.totalMs ?? "-"} ms）。`;
  } else if (streamOk && t.hasMidStreamStall) {
    streamStatus = "partial";
    streamDetail = `Streaming delivered ${t.chunkCount} SSE chunks, but hit a ${t.maxStallMs} ms mid-stream stall (ITL P95: ${t.itlP95Ms ?? "-"} ms).`;
    streamDetailZh = `流式返回了 ${t.chunkCount} 个分片，但中途出现 ${t.maxStallMs} ms 卡顿（ITL P95：${t.itlP95Ms ?? "-"} ms）。`;
  } else if (streamOk) {
    streamStatus = "pass";
    const reasoningTag = t.hasReasoningStream ? " Includes reasoning_content stream." : "";
    const reasoningTagZh = t.hasReasoningStream ? "（已识别 reasoning_content 思考流）" : "";
    streamDetail = `Unbuffered SSE (${t.chunkCount} chunks, TTFB ${streamProbe.timings.ttfbMs ?? "-"} ms, TTFT ${streamProbe.timings.ttftMs ?? "-"} ms, ITL P95 ${t.itlP95Ms ?? "-"} ms).${reasoningTag}`;
    streamDetailZh = `无缓冲真流式（${t.chunkCount} 个分片，TTFB ${streamProbe.timings.ttfbMs ?? "-"} ms，真 TTFT ${streamProbe.timings.ttftMs ?? "-"} ms，ITL P95 ${t.itlP95Ms ?? "-"} ms）。${reasoningTagZh}`;
  }

  const checks = [
    {
      key: "knowledge",
      label: "Dynamic control check",
      labelZh: "动态防缓存校验",
      status: knowledgeStatus,
      detail: `Passed ${qaScore.passed}/${qaScore.total} randomized probes (nonce ${qaScore.nonce}; instruction echo, arithmetic, JSON, code trace).`,
      detailZh: `通过 ${qaScore.passed}/${qaScore.total} 项随机动态题（校验码 ${qaScore.nonce}：指令跟随、动态算术、JSON 格式、代码推理）。`,
    },
    {
      key: "stream",
      label: "SSE streaming & buffering",
      labelZh: "流式质量与缓冲检测",
      status: streamStatus,
      detail: streamDetail,
      detailZh: streamDetailZh,
    },
    {
      key: "billing",
      label: "Prompt billing & injection audit",
      labelZh: "Token 计费与注入初筛",
      status: billingAudit.status,
      detail: billingAudit.detail,
      detailZh: billingAudit.detailZh,
    },
    {
      key: "model",
      label: "Model availability",
      labelZh: "模型存在校验",
      status: modelAvailability.status,
      detail: modelAvailability.detail,
      detailZh: modelAvailability.detailZh,
    },
    {
      key: "profile",
      label: "Response model routing",
      labelZh: "模型路由一致性",
      status: routingSignal.status,
      detail: routingSignal.detail,
      detailZh: routingSignal.detailZh,
    },
    {
      key: "protocol",
      label: "Protocol & JSON structure",
      labelZh: "协议与响应结构",
      status: statusLabel(protocolOk && responseOk, protocolOk),
      detail:
        protocolOk && responseOk
          ? `OpenAI-compatible 2xx payload verified${streamProbe.paramFallbackUsed || controlProbe.streamRes.paramFallbackUsed ? " (auto-adapted parameters for reasoning model)" : ""}.`
          : routingSignal.mismatch
            ? "Response model family did not match the requested model."
            : "Chat completion did not return a standard OpenAI-compatible payload.",
      detailZh:
        protocolOk && responseOk
          ? `OpenAI 兼容 2xx 协议与响应结构正常${streamProbe.paramFallbackUsed || controlProbe.streamRes.paramFallbackUsed ? "（已自动适配推理模型参数）" : ""}。`
          : routingSignal.mismatch
            ? "响应回显的模型家族与请求不一致。"
            : "聊天接口未返回标准 OpenAI 兼容结构。",
    },
    ...optionalProbeChecks,
  ];

  return { checks, modelAvailability, protocolOk, responseOk, streamOk };
}

function buildVerdict(checks, latencyMs, isReasoning) {
  const failCount = checks.filter((item) => item.status === "fail").length;
  const partialCount = checks.filter((item) => item.status === "partial").length;
  const ttft = latencyMs.streamingFirstToken;
  const slowFailLimit = isReasoning ? 20000 : 10000;
  const slowWatchLimit = isReasoning ? 8000 : 3500;

  if (failCount >= 2) {
    return {
      level: "high-risk",
      title: "High risk",
      titleZh: "高风险",
      text: "Multiple checks failed. Compare another provider before relying on this endpoint in production.",
      textZh: "多项核心检测未通过，建议更换节点或对比其他网关后再用于正式环境。",
    };
  }

  if (Number.isFinite(ttft) && ttft > slowFailLimit) {
    return {
      level: "high-risk",
      title: "High risk",
      titleZh: "高风险",
      text: "The endpoint responds, but TTFT latency is too slow for interactive production traffic.",
      textZh: "接口可连通，但首字延迟（TTFT）过高，不适合实时交互生产环境。",
    };
  }

  if (failCount >= 1 || partialCount >= 2 || (Number.isFinite(ttft) && ttft > slowWatchLimit)) {
    return {
      level: "watch",
      title: "Usable, but watch it",
      titleZh: "可用，但有风险信号",
      text: "The endpoint works, but one or more streaming, billing, compatibility, or latency signals need attention.",
      textZh: "接口能跑通，但流式、计费、兼容性或首字延迟存在需要注意的信号。",
    };
  }

  return {
    level: "good",
    title: "Looks clean",
    titleZh: "质量信号良好",
    text: "Dynamic verification, unbuffered SSE streaming, billing overhead, and latency all look healthy in this run.",
    textZh: "本次检测的动态校验、无缓冲流式、计费开销和延迟信号均表现良好。",
  };
}

function compatibilityNotes(modelsResult, controlProbe, streamProbe) {
  const notes = [];
  if (!modelsResult.skipped && !modelsResult.ok) {
    notes.push(`GET /models returned HTTP ${modelsResult.status || "error"}.`);
  }
  if (!controlProbe.streamRes.ok) {
    notes.push(`Dynamic control request returned HTTP ${controlProbe.streamRes.status || "error"}.`);
  }
  if (!streamProbe.ok) {
    notes.push(`Streaming throughput probe returned HTTP ${streamProbe.status || "error"}.`);
  }
  if (streamProbe.telemetry.isBuffered) {
    notes.push("Suspected reverse-proxy buffering detected on SSE stream.");
  }
  if (streamProbe.paramFallbackUsed || controlProbe.streamRes.paramFallbackUsed) {
    notes.push("Endpoint rejected temperature/stream_options; auto-retried with reasoning-safe minimal payload.");
  }
  return notes;
}

function buildUnifiedResponse({
  baseUrl,
  model,
  targetModel,
  selectionMode,
  modelsResult,
  modelsJson,
  controlProbe,
  streamProbe,
  optionalProbeChecks = [],
  phase = "quick",
}) {
  const isReasoning = Boolean(
    isReasoningModelId(model) ||
      streamProbe.telemetry.hasReasoningStream ||
      controlProbe.streamRes.telemetry.hasReasoningStream
  );

  const billingAudit = evaluatePromptBillingAudit({
    streamProbe,
    controlProbe,
    controlPrompt: controlProbe.qaScore.prompt,
  });

  const routingSignal = evaluateResponseModelRouting({
    requestedModel: model,
    streamProbe,
    controlProbe,
  });

  const { checks, modelAvailability, protocolOk, responseOk, streamOk } = buildQualityChecks({
    model,
    modelsResult,
    modelsJson,
    controlProbe,
    streamProbe,
    billingAudit,
    routingSignal,
    optionalProbeChecks,
  });

  const ttftMs = streamProbe.timings.ttftMs ?? controlProbe.streamRes.timings.ttftMs ?? null;
  const ttfbMs = streamProbe.timings.ttfbMs ?? controlProbe.streamRes.timings.ttfbMs ?? null;
  const streamTotalMs = streamProbe.timings.totalMs ?? controlProbe.streamRes.timings.totalMs ?? null;
  const generationMs = streamProbe.timings.generationMs ?? controlProbe.streamRes.timings.generationMs ?? null;

  const latencyMs = {
    models: modelsResult.timings.firstByteMs,
    chat: controlProbe.streamRes.timings.ttftMs ?? controlProbe.streamRes.timings.ttfbMs,
    ttfb: ttfbMs,
    streamingFirstToken: ttftMs,
    streamingTotal: streamTotalMs,
    generationMs,
    itlP50: streamProbe.telemetry.itlP50Ms,
    itlP95: streamProbe.telemetry.itlP95Ms,
    maxStall: streamProbe.telemetry.maxStallMs,
  };

  const streamInputTokens =
    streamProbe.usage.input ??
    controlProbe.streamRes.usage.input ??
    estimatedTokens(STREAM_THROUGHPUT_PROMPT);
  const streamOutputTokens =
    streamProbe.usage.output ??
    (streamProbe.outputText || streamProbe.reasoningText
      ? estimatedTokens(`${streamProbe.outputText} ${streamProbe.reasoningText}`)
      : controlProbe.streamRes.usage.output ?? estimatedTokens(controlProbe.streamRes.outputText));

  const decodeTps = streamProbe.telemetry.decodeTps ?? controlProbe.streamRes.telemetry.decodeTps ?? null;

  // Deterministic 100-point rubric (zero randomness)
  const streamPoints = streamProbe.ok
    ? streamProbe.telemetry.isBuffered
      ? 8
      : streamProbe.telemetry.hasMidStreamStall
        ? 11
        : streamOk
          ? 15
          : 8
    : 0;
  const latencyPoints = evaluateLatencyScore({ ttftMs, decodeTps, isReasoning });
  const rawScore =
    controlProbe.qaScore.score + // 30
    modelAvailability.score + // 10
    routingSignal.score + // 5
    (protocolOk ? 10 : 0) + // 10
    (responseOk ? 10 : 0) + // 10
    streamPoints + // 15
    billingAudit.score + // 10
    latencyPoints; // 10

  let score = Math.max(0, Math.min(100, Math.round(rawScore)));
  if (routingSignal.mismatch) {
    score = Math.min(score, 60);
  }
  if (!controlProbe.streamRes.ok && !streamProbe.ok) {
    score = 0;
  }

  const failedChecks = checks.filter((item) => item.status === "fail").length;
  const partialChecks = checks.filter((item) => item.status === "partial").length;
  const verdict = buildVerdict(checks, latencyMs, isReasoning);
  const notes = compatibilityNotes(modelsResult, controlProbe, streamProbe);

  return {
    input: {
      baseUrl,
      model,
      targetModel,
      selectionMode,
    },
    score,
    phase,
    pendingSupplement: false,
    compatibility: failedChecks === 0 && partialChecks === 0 ? "pass" : failedChecks <= 1 ? "partial" : "fail",
    verdict,
    checks,
    notes,
    results: {
      models: {
        ...modelsResult,
        json: modelsJson,
      },
      chat: {
        ok: controlProbe.streamRes.ok,
        status: controlProbe.streamRes.status,
        timings: controlProbe.streamRes.timings,
        json: controlProbe.probeJson,
      },
      streaming: {
        ok: streamProbe.ok,
        status: streamProbe.status,
        stream: streamProbe.stream,
        timings: streamProbe.timings,
        telemetry: streamProbe.telemetry,
      },
    },
    summary: {
      latencyMs,
      isReasoningModel: isReasoning,
      qa: controlProbe.qaScore,
      streaming: {
        ttfbMs,
        ttftMs,
        totalMs: streamTotalMs,
        generationMs,
        chunkCount: streamProbe.telemetry.chunkCount,
        itlP50Ms: streamProbe.telemetry.itlP50Ms,
        itlP95Ms: streamProbe.telemetry.itlP95Ms,
        maxStallMs: streamProbe.telemetry.maxStallMs,
        isBuffered: streamProbe.telemetry.isBuffered,
        bufferingReason: streamProbe.telemetry.bufferingReason,
        hasMidStreamStall: streamProbe.telemetry.hasMidStreamStall,
        hasReasoningStream: streamProbe.telemetry.hasReasoningStream,
      },
      billing: {
        status: billingAudit.status,
        reportedInputTokens: billingAudit.reportedInputTokens,
        expectedInputTokens: billingAudit.expectedInputTokens,
        extraTokens: billingAudit.extraTokens,
        cachedTokens: billingAudit.cachedTokens,
        suspectedInjection: Boolean(billingAudit.suspectedInjection),
      },
      tokens: {
        input: streamInputTokens,
        output: streamOutputTokens,
        perSecond: decodeTps,
        cached: billingAudit.cachedTokens,
        reasoning: streamProbe.usage.reasoning ?? controlProbe.streamRes.usage.reasoning ?? null,
      },
      supported: {
        modelsEndpoint: modelsResult.skipped ? null : modelsResult.ok,
        chatCompletions: controlProbe.streamRes.ok,
        streaming: streamProbe.ok && streamProbe.stream,
      },
    },
  };
}

async function runCoreDiagnostic(payload, hostHeader, phase = "quick") {
  let baseUrl;
  try {
    baseUrl = normalizeBaseUrl(payload.baseUrl);
    await assertPublicTarget(baseUrl, hostHeader);
  } catch (error) {
    return { status: 400, body: { error: error.message } };
  }

  const apiKey = String(payload.apiKey || "").trim();
  const model = String(payload.model || "gpt-6.2-sol").trim();
  const selectionMode = payload.selectionMode === "fetched" ? "fetched" : "fixed";
  const targetModel = model;
  const probes = payload.probes && typeof payload.probes === "object" ? payload.probes : {};

  const chatUrl = resolveEndpointUrl(baseUrl, "chat/completions");
  const responsesUrl = resolveEndpointUrl(baseUrl, "responses");
  const suite = createDynamicControlSuite();
  const timeoutMs = isReasoningModelId(model) ? 28000 : 20000;

  const optionalTasks = [];
  if (probes.tools) {
    optionalTasks.push(runToolCallingProbe({ chatUrl, apiKey, model, timeoutMs }));
  }
  if (probes.jsonSchema) {
    optionalTasks.push(runJsonSchemaProbe({ chatUrl, apiKey, model, timeoutMs }));
  }
  if (probes.responsesApi) {
    optionalTasks.push(runResponsesApiProbe({ responsesUrl, apiKey, model, timeoutMs }));
  }

  const [modelsBundle, controlProbe, streamProbe, optionalProbeChecks] = await Promise.all([
    selectionMode === "fetched" ? fetchModelsBundle(baseUrl, apiKey) : localModelsBundle(),
    runDynamicControlProbe({ chatUrl, apiKey, model, suite, timeoutMs }),
    fetchStreamWithParamFallback({
      url: chatUrl,
      apiKey,
      model,
      messages: [{ role: "user", content: STREAM_THROUGHPUT_PROMPT }],
      maxOutputTokens: isReasoningModelId(model) ? 512 : 120,
      timeoutMs,
    }),
    Promise.all(optionalTasks),
  ]);

  if (isAuthFailureStatus(modelsBundle.result.status)) {
    return { status: modelsBundle.result.status, body: { error: authFailureMessage(modelsBundle.result.status) } };
  }
  if (isAuthFailureStatus(controlProbe.streamRes.status)) {
    return {
      status: controlProbe.streamRes.status,
      body: { error: authFailureMessage(controlProbe.streamRes.status) },
    };
  }
  if (isAuthFailureStatus(streamProbe.status)) {
    return { status: streamProbe.status, body: { error: authFailureMessage(streamProbe.status) } };
  }

  return {
    status: 200,
    body: buildUnifiedResponse({
      baseUrl,
      model,
      targetModel,
      selectionMode,
      modelsResult: modelsBundle.result,
      modelsJson: modelsBundle.json,
      controlProbe,
      streamProbe,
      optionalProbeChecks,
      phase,
    }),
  };
}

export async function buildTestResult(payload, hostHeader) {
  return runCoreDiagnostic(payload, hostHeader, "complete");
}

export async function buildQuickTestResult(payload, hostHeader) {
  return runCoreDiagnostic(payload, hostHeader, "quick");
}

export async function buildSupplementTestResult(payload, hostHeader) {
  let baseUrl;
  try {
    baseUrl = normalizeBaseUrl(payload.baseUrl);
    await assertPublicTarget(baseUrl, hostHeader);
  } catch (error) {
    return { status: 400, body: { error: error.message } };
  }

  const apiKey = String(payload.apiKey || "").trim();
  const model = String(payload.model || "gpt-6.2-sol").trim();
  const chatUrl = resolveEndpointUrl(baseUrl, "chat/completions");
  const streamResult = await fetchStreamWithParamFallback({
    url: chatUrl,
    apiKey,
    model,
    messages: [{ role: "user", content: STREAM_THROUGHPUT_PROMPT }],
    maxOutputTokens: isReasoningModelId(model) ? 512 : 120,
    timeoutMs: 20000,
  });

  return {
    status: 200,
    body: {
      phase: "supplement",
      input: { baseUrl, model },
      stream: {
        ok: streamResult.ok,
        status: streamResult.status,
        pending: false,
        timings: streamResult.timings,
        telemetry: streamResult.telemetry,
        text: streamResult.text,
      },
      chat: {
        ok: streamResult.ok,
        status: streamResult.status,
        timings: streamResult.timings,
        usage: streamResult.usage,
        outputText: streamResult.outputText,
      },
    },
  };
}

export async function buildModelsResult(payload, hostHeader) {
  let baseUrl;
  try {
    baseUrl = normalizeBaseUrl(payload.baseUrl);
    await assertPublicTarget(baseUrl, hostHeader);
  } catch (error) {
    return { status: 400, body: { error: error.message } };
  }

  const apiKey = String(payload.apiKey || "").trim();

  try {
    const modelsBundle = await fetchModelsBundle(baseUrl, apiKey);
    const modelsResult = modelsBundle.result;
    const json = modelsBundle.json;
    if (!modelsResult.ok) {
      return {
        status: 502,
        body: {
          error: `Models request failed with status ${modelsResult.status}.`,
          status: modelsResult.status,
          body: modelsResult.text.slice(0, 1200),
          timings: modelsResult.timings,
        },
      };
    }
    if (!json || !Array.isArray(json.data)) {
      return {
        status: 502,
        body: {
          error: "Models response is not an OpenAI-style { data: [] } payload.",
          status: modelsResult.status,
          body: modelsResult.text.slice(0, 1200),
          timings: modelsResult.timings,
        },
      };
    }

    return {
      status: 200,
      body: {
        baseUrl,
        count: json.data.length,
        models: json.data
          .map((item) => item?.id)
          .filter(Boolean)
          .sort((a, b) => a.localeCompare(b)),
        timings: {
          ...modelsResult.timings,
          cached: modelsBundle.fromCache,
        },
        raw: json,
      },
    };
  } catch (error) {
    return { status: 502, body: { error: error.message } };
  }
}
