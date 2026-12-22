import { sendJson } from "./_utils.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return sendJson(res, 405, { error: "Method not allowed." });
  }

  await new Promise((resolve) => setTimeout(resolve, 180));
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
      { id: "glm-5.3", object: "model", owned_by: "zhipu" },
      { id: "kimi-k3.1-pro", object: "model", owned_by: "moonshot" },
    ],
  });
}
