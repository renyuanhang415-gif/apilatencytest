import { readJson, sendJson } from "./_utils.js";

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

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return sendJson(res, 405, { error: "Method not allowed." });
  }

  let payload = {};
  try {
    payload = await readJson(req);
  } catch {
    payload = {};
  }

  await new Promise((resolve) => setTimeout(resolve, 180));
  const reqModel = payload.model || "gpt-6.3-astra";
  const answer = demoAnswer(payload);

  if (payload.stream) {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.write(
      `data: ${JSON.stringify({
        id: "chatcmpl-demo",
        object: "chat.completion.chunk",
        model: reqModel,
        choices: [{ index: 0, delta: { content: answer }, finish_reason: null }],
      })}\n\n`
    );
    await new Promise((resolve) => setTimeout(resolve, 150));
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
