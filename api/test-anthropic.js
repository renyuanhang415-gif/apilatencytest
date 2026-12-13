import { testAnthropicMessages } from "../lib/protocol-probes.js";
import { methodNotAllowed, readJson, sendJson } from "./_utils.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return methodNotAllowed(res);

  let payload;
  try {
    payload = await readJson(req);
  } catch {
    return sendJson(res, 400, { ok: false, error: "Invalid JSON body." });
  }

  try {
    const result = await testAnthropicMessages(payload, req.headers.host);
    return sendJson(res, 200, result);
  } catch (err) {
    return sendJson(res, 400, { ok: false, error: err.message || "Anthropic endpoint probe failed." });
  }
}
