import { randomBytes } from "node:crypto";
import { performance } from "node:perf_hooks";
import {
  assertPublicTarget,
  isStrictNoTempModel,
  normalizeBaseUrl,
  resolveEndpointUrl,
} from "./api-core.js";

const DEFAULT_CONCURRENCY = [1, 5, 10];
const MAX_CONCURRENCY = 100;
const MAX_LEVEL_SECONDS = 60;
const REQUEST_TIMEOUT_MS = 90000;

function numberInRange(value, fallback, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

function percentile(values, p) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1);
  return Math.round(sorted[index] * 100) / 100;
}

function average(values) {
  return values.length ? Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 100) / 100 : null;
}

function estimatedTokens(text) {
  const value = String(text || "").trim();
  return value ? Math.max(1, Math.ceil(value.length / 4)) : 0;
}

function buildInputText(targetTokens, reqSeq = 0, bypassCache = true) {
  const targetChars = Math.max(64, targetTokens * 4);
  const prefix = bypassCache
    ? `[bench-nonce:${reqSeq}-${randomBytes(4).toString("hex")}] `
    : "";
  const unit = "This is benchmark padding for measuring an OpenAI-compatible streaming endpoint under load. ";
  const body = unit.repeat(Math.ceil(targetChars / unit.length));
  return `${prefix}${body}`.slice(0, targetChars);
}

function parseConcurrency(value) {
  const raw = Array.isArray(value) ? value : String(value || "").split(",");
  const result = [...new Set(raw.map((item) => Math.round(Number(item))).filter((item) => item > 0 && item <= MAX_CONCURRENCY))];
  return result.length ? result : DEFAULT_CONCURRENCY;
}

function isParamRejection(status, text) {
  if (status !== 400 && status !== 422) return false;
  return /temperature|stream_options|max_tokens|max_completion_tokens|unsupported|not supported|unknown parameter/i.test(
    String(text || "")
  );
}

function buildRequestBody(config, inputText, relaxed = false) {
  const body = {
    model: config.model,
    messages: [{ role: "user", content: inputText }],
    stream: true,
  };
  if (!relaxed) {
    if (!isStrictNoTempModel(config.model)) {
      body.temperature = 0;
      body.max_tokens = config.outputTokens;
    } else {
      body.max_completion_tokens = config.outputTokens;
    }
    body.stream_options = { include_usage: true };
  }
  return body;
}

function extractTextField(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    return value.map((item) => (typeof item === "string" ? item : item?.text || item?.content || "")).join("");
  }
  return "";
}

function parseSseLine(line, state, now) {
  const trimmed = line.trim();
  if (!trimmed.startsWith("data:")) return;
  const payload = trimmed.slice(5).trim();
  if (!payload || payload === "[DONE]") return;
  let json;
  try {
    json = JSON.parse(payload);
  } catch {
    return;
  }

  const usage = json.usage || null;
  if (usage) {
    state.inputTokens = usage.prompt_tokens ?? usage.input_tokens ?? usage.promptTokens ?? state.inputTokens;
    state.outputTokens = usage.completion_tokens ?? usage.output_tokens ?? usage.completionTokens ?? state.outputTokens;
  }

  const delta = json.choices?.[0]?.delta || {};
  const content = extractTextField(delta.content ?? "");
  const reasoning = extractTextField(delta.reasoning_content ?? delta.reasoning ?? "");
  const chunkText = content || reasoning;
  if (chunkText) {
    if (state.firstTokenMs === null) {
      state.firstTokenMs = Math.round(now - state.startedAt);
    } else if (state.lastTokenAt !== null) {
      state.itlSamples.push(Math.max(0, Math.round(now - state.lastTokenAt)));
    }
    state.lastTokenAt = now;
    state.chunkCount += 1;
    state.outputText += content + reasoning;
  }
}

async function runOneAttempt(config, inputText, relaxed = false) {
  const startedAt = performance.now();
  const state = {
    startedAt,
    firstByteMs: null,
    firstTokenMs: null,
    lastTokenAt: null,
    chunkCount: 0,
    itlSamples: [],
    outputText: "",
    inputTokens: null,
    outputTokens: null,
  };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(config.chatUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
        ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
      },
      body: JSON.stringify(buildRequestBody(config, inputText, relaxed)),
      signal: controller.signal,
    });

    if (!response.ok || !response.body) {
      const text = await response.text().catch(() => "");
      return {
        ok: false,
        status: response.status,
        error: text.slice(0, 240),
        totalMs: Math.round(performance.now() - startedAt),
      };
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const now = performance.now();
      if (state.firstByteMs === null && value?.length) state.firstByteMs = Math.round(now - startedAt);
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || "";
      for (const line of lines) parseSseLine(line, state, now);
    }
    buffer += decoder.decode();
    const endNow = performance.now();
    for (const line of buffer.split(/\r?\n/)) parseSseLine(line, state, endNow);

    const endedAt = performance.now();
    const outputTokens = Number.isFinite(state.outputTokens) ? state.outputTokens : estimatedTokens(state.outputText);
    const inputTokens = Number.isFinite(state.inputTokens) ? state.inputTokens : estimatedTokens(inputText);
    const generationMs = state.firstTokenMs === null ? null : Math.max(0, Math.round(endedAt - startedAt - state.firstTokenMs));
    const tps = generationMs && generationMs >= 20 && outputTokens ? outputTokens / (generationMs / 1000) : null;
    const tpot = generationMs && outputTokens ? generationMs / outputTokens : null;
    const maxStallMs = state.itlSamples.length ? Math.max(...state.itlSamples) : null;

    return {
      ok: true,
      status: response.status,
      firstByteMs: state.firstByteMs,
      ttftMs: state.firstTokenMs,
      totalMs: Math.round(endedAt - startedAt),
      generationMs,
      inputTokens,
      outputTokens,
      tps,
      tpot,
      chunkCount: state.chunkCount,
      itlSamples: state.itlSamples,
      maxStallMs,
      outputComplete: outputTokens >= config.outputTokens * config.minOutputRatio,
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      error: error.name === "AbortError" ? "timeout" : error.message,
      totalMs: Math.round(performance.now() - startedAt),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function runOne(config, reqSeq) {
  const inputText = buildInputText(config.inputTokens, reqSeq, config.bypassCache);
  const first = await runOneAttempt(config, inputText, false);
  if (!first.ok && isParamRejection(first.status, first.error)) {
    return runOneAttempt(config, inputText, true);
  }
  return first;
}

async function runLevel(config, concurrency, durationSeconds, onProgress) {
  const startedAt = performance.now();
  const deadline = startedAt + durationSeconds * 1000;
  const results = [];
  let running = 0;
  let completed = 0;
  let seq = 0;

  await new Promise((resolve) => {
    const launch = () => {
      while (running < concurrency && performance.now() < deadline) {
        running += 1;
        seq += 1;
        const currentSeq = seq;
        runOne(config, currentSeq)
          .then((result) => {
            results.push(result);
            completed += 1;
          })
          .finally(() => {
            running -= 1;
            onProgress?.({ concurrency, completed, elapsedMs: Math.round(performance.now() - startedAt) });
            if (performance.now() < deadline) launch();
            else if (running === 0) resolve();
          });
      }
      if (running === 0 && performance.now() >= deadline) resolve();
    };
    launch();
  });

  const successful = results.filter((item) => item.ok);
  const valid = successful.filter((item) => item.outputComplete);
  const errors = results.filter((item) => !item.ok);
  const errorRate = results.length ? errors.length / results.length : 1;
  const ttft = valid.map((item) => item.ttftMs).filter(Number.isFinite);
  const tps = valid.map((item) => item.tps).filter(Number.isFinite);
  const tpot = valid.map((item) => item.tpot).filter(Number.isFinite);
  const allItl = valid.flatMap((item) => item.itlSamples || []).filter(Number.isFinite);
  const stalls = valid.map((item) => item.maxStallMs).filter(Number.isFinite);

  const summary = {
    concurrency,
    durationSeconds,
    totalRequests: results.length,
    successfulRequests: successful.length,
    validRequests: valid.length,
    invalidOutputRequests: successful.length - valid.length,
    errors: errors.length,
    errorRate: Math.round(errorRate * 10000) / 10000,
    outputCompleteRate: successful.length ? Math.round((valid.length / successful.length) * 10000) / 10000 : 0,
    ttftAvgMs: average(ttft),
    ttftP95Ms: percentile(ttft, 95),
    tpsAvg: average(tps),
    tpsP95: percentile(tps, 95),
    tpotAvgMs: average(tpot),
    tpotP95Ms: percentile(tpot, 95),
    itlP50Ms: percentile(allItl, 50),
    itlP95Ms: percentile(allItl, 95),
    maxStallMs: stalls.length ? Math.max(...stalls) : null,
  };
  summary.sloPass = Boolean(
    summary.validRequests > 0 &&
      summary.ttftP95Ms !== null &&
      summary.ttftP95Ms <= config.slo.ttftP95Ms &&
      summary.tpotP95Ms !== null &&
      summary.tpotP95Ms <= config.slo.tpotP95Ms &&
      summary.errorRate < config.slo.errorRate
  );
  return summary;
}

export async function buildLoadTestResult(payload, hostHeader, onProgress) {
  const baseUrl = normalizeBaseUrl(payload.baseUrl);
  await assertPublicTarget(baseUrl, hostHeader);
  const model = String(payload.model || "").trim();
  if (!model) throw new Error("model is required");

  const inputTokens = numberInRange(payload.inputTokens, 1024, 16, 8192);
  const outputTokens = numberInRange(payload.outputTokens, 512, 16, 2048);
  const durationSeconds = numberInRange(payload.durationSeconds, 5, 1, MAX_LEVEL_SECONDS);
  const warmupSeconds = numberInRange(payload.warmupSeconds, 1, 0, 30);
  const minOutputRatio = numberInRange(payload.minOutputRatio, 0.8, 0, 1);
  const bypassCache = payload.bypassCache !== false;
  const concurrency = parseConcurrency(payload.concurrency);
  const config = {
    baseUrl,
    chatUrl: resolveEndpointUrl(baseUrl, "chat/completions"),
    apiKey: String(payload.apiKey || ""),
    model,
    inputTokens,
    outputTokens,
    minOutputRatio,
    bypassCache,
    slo: {
      ttftP95Ms: numberInRange(payload.ttftP95Ms, 3000, 100, 60000),
      tpotP95Ms: numberInRange(payload.tpotP95Ms, 100, 1, 10000),
      errorRate: numberInRange(payload.errorRate, 0.05, 0, 1),
    },
  };

  if (warmupSeconds > 0) {
    await runLevel(config, 1, warmupSeconds, onProgress);
  }
  const levels = [];
  for (const level of concurrency) {
    levels.push(await runLevel(config, level, durationSeconds, onProgress));
  }
  const passing = levels.filter((item) => item.sloPass);
  const isZh = String(payload?.locale || "").toLowerCase().startsWith("zh");
  return {
    config: {
      baseUrl,
      model,
      requestedInputTokens: inputTokens,
      requestedOutputTokens: outputTokens,
      minOutputRatio,
      bypassCache,
      concurrency,
      durationSeconds,
      warmupSeconds,
      slo: config.slo,
    },
    levels,
    maximumCompliantConcurrency: passing.length ? passing[passing.length - 1].concurrency : null,
    notes: isZh
      ? [
          "每条压测请求均自动注入唯一随机前缀，避免被上游 vLLM / OpenAI 的 KV Prefix Cache 命中导致并发 TTFT 虚快。",
          "TTFT 按首个有效 content 或 reasoning_content 分片计时，ITL P95 与最大卡顿时长（Max Stall）反映流式吐字抖动与缓冲。",
          "如接口拒绝 temperature / stream_options（例如推理模型），压测引擎将自动降级参数重试；低于最低输出比例的请求不纳入性能统计。",
        ]
      : [
          "Every benchmark request prepends a unique cryptographic nonce to bypass upstream vLLM / OpenAI KV prefix caching so concurrent prefill TTFT is never artificially inflated.",
          "TTFT is measured on the first non-empty content or reasoning_content SSE delta; ITL P95 and Max Stall expose mid-stream jitter and reverse-proxy buffering.",
          "If an endpoint rejects temperature or stream_options (common on reasoning models), the engine automatically falls back to relaxed parameters; truncated replies below Min Output Ratio are excluded from speed percentiles.",
        ],
  };
}
