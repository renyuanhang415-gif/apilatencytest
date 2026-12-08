import { performance } from "node:perf_hooks";
import { assertPublicTarget, normalizeBaseUrl } from "./api-core.js";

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

function buildInputText(targetTokens) {
  const unit = "This is deterministic benchmark padding for measuring an OpenAI-compatible streaming endpoint. ";
  return unit.repeat(Math.ceil((targetTokens * 4) / unit.length)).slice(0, targetTokens * 4);
}

function parseConcurrency(value) {
  const raw = Array.isArray(value) ? value : String(value || "").split(",");
  const result = [...new Set(raw.map((item) => Math.round(Number(item))).filter((item) => item > 0 && item <= MAX_CONCURRENCY))];
  return result.length ? result : DEFAULT_CONCURRENCY;
}

function parseSseLine(line, state) {
  if (!line.startsWith("data:")) return;
  const payload = line.slice(5).trim();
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
  const content = json.choices?.[0]?.delta?.content;
  if (content) {
    if (state.firstTokenMs === null) state.firstTokenMs = Math.round(performance.now() - state.startedAt);
    state.outputText += String(content);
  }
}

async function runOne(config) {
  const startedAt = performance.now();
  const state = { startedAt, firstByteMs: null, firstTokenMs: null, outputText: "", inputTokens: null, outputTokens: null };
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
      body: JSON.stringify({
        model: config.model,
        messages: [{ role: "user", content: config.inputText }],
        temperature: 0,
        max_tokens: config.outputTokens,
        stream: true,
        stream_options: { include_usage: true },
      }),
      signal: controller.signal,
    });

    if (!response.ok || !response.body) {
      const text = await response.text().catch(() => "");
      return { ok: false, status: response.status, error: text.slice(0, 240), totalMs: Math.round(performance.now() - startedAt) };
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (state.firstByteMs === null && value?.length) state.firstByteMs = Math.round(performance.now() - startedAt);
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || "";
      for (const line of lines) parseSseLine(line, state);
    }
    buffer += decoder.decode();
    for (const line of buffer.split(/\r?\n/)) parseSseLine(line, state);

    const endedAt = performance.now();
    const outputTokens = Number.isFinite(state.outputTokens) ? state.outputTokens : estimatedTokens(state.outputText);
    const inputTokens = Number.isFinite(state.inputTokens) ? state.inputTokens : estimatedTokens(config.inputText);
    const generationMs = state.firstTokenMs === null ? null : Math.max(0, Math.round(endedAt - startedAt - state.firstTokenMs));
    const tps = generationMs && outputTokens ? outputTokens / (generationMs / 1000) : null;
    const tpot = generationMs && outputTokens ? generationMs / outputTokens : null;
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
      outputComplete: outputTokens >= config.outputTokens * config.minOutputRatio,
    };
  } catch (error) {
    return { ok: false, status: 0, error: error.name === "AbortError" ? "timeout" : error.message, totalMs: Math.round(performance.now() - startedAt) };
  } finally {
    clearTimeout(timer);
  }
}

async function runLevel(config, concurrency, durationSeconds, onProgress) {
  const startedAt = performance.now();
  const deadline = startedAt + durationSeconds * 1000;
  const results = [];
  let running = 0;
  let completed = 0;

  await new Promise((resolve) => {
    const launch = () => {
      while (running < concurrency && performance.now() < deadline) {
        running += 1;
        runOne(config).then((result) => {
          results.push(result);
          completed += 1;
        }).finally(() => {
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
  };
  summary.sloPass = Boolean(
    summary.validRequests > 0 &&
      summary.ttftP95Ms !== null && summary.ttftP95Ms <= config.slo.ttftP95Ms &&
      summary.tpotP95Ms !== null && summary.tpotP95Ms <= config.slo.tpotP95Ms &&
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
  const concurrency = parseConcurrency(payload.concurrency);
  const config = {
    baseUrl,
    chatUrl: new URL("/v1/chat/completions", `${baseUrl}/`).toString(),
    apiKey: String(payload.apiKey || ""),
    model,
    inputText: buildInputText(inputTokens),
    inputTokens,
    outputTokens,
    minOutputRatio,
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
  return {
    config: {
      baseUrl,
      model,
      requestedInputTokens: inputTokens,
      requestedOutputTokens: outputTokens,
      minOutputRatio,
      concurrency,
      durationSeconds,
      warmupSeconds,
      slo: config.slo,
    },
    levels,
    maximumCompliantConcurrency: passing.length ? passing[passing.length - 1].concurrency : null,
    notes: [
      "输入 token 使用固定填充文本生成；如果接口返回 usage，将优先使用接口实际 token 数。",
      "输出 token 是上限，不保证模型自然生成正好目标长度；低于最小比例的成功请求不纳入性能统计。",
      "压测请求由当前 Node 进程发出，结果包含网络、代理和上游排队延迟。",
    ],
  };
}
