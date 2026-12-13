const SUPPORTED_PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const DEFAULT_PROTOCOL = "2025-03-26";
const DOMAIN = "https://apilatencytest.com";

export const MCP_REGISTRY_AUTH_RECORD =
  "v=MCPv1; k=ed25519; p=+jqrZ0hFwUYXRnArz+tCykzmYnqLNGW7xnqBaDS/FWg=\n";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id, Authorization",
  "Access-Control-Expose-Headers": "MCP-Protocol-Version",
};

const BASE_URLS = {
  openai: {
    provider: "Official OpenAI",
    baseUrl: "https://api.openai.com/v1",
    envExample: 'OPENAI_BASE_URL="https://api.openai.com/v1"',
    note: "Default root in official OpenAI Python and TypeScript SDKs.",
  },
  openrouter: {
    provider: "OpenRouter",
    baseUrl: "https://openrouter.ai/api/v1",
    envExample: 'OPENAI_BASE_URL="https://openrouter.ai/api/v1"',
    note: "Requires the /api/v1 prefix (not /v1 at domain root).",
  },
  gemini: {
    provider: "Google Gemini (OpenAI-Compatible)",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
    envExample: 'OPENAI_BASE_URL="https://generativelanguage.googleapis.com/v1beta/openai"',
    note: "Official Gemini OpenAI SDK compatibility endpoint; pass a Gemini API key as api_key.",
  },
  groq: {
    provider: "Groq Cloud",
    baseUrl: "https://api.groq.com/openai/v1",
    envExample: 'OPENAI_BASE_URL="https://api.groq.com/openai/v1"',
    note: "Requires the /openai/v1 subpath.",
  },
  deepseek: {
    provider: "DeepSeek Official",
    baseUrl: "https://api.deepseek.com/v1",
    envExample: 'OPENAI_BASE_URL="https://api.deepseek.com/v1"',
    note: "Accepts both https://api.deepseek.com/v1 and https://api.deepseek.com.",
  },
  together: {
    provider: "Together AI",
    baseUrl: "https://api.together.xyz/v1",
    envExample: 'OPENAI_BASE_URL="https://api.together.xyz/v1"',
    note: "Uses .xyz domain rather than .ai.",
  },
  fireworks: {
    provider: "Fireworks AI",
    baseUrl: "https://api.fireworks.ai/inference/v1",
    envExample: 'OPENAI_BASE_URL="https://api.fireworks.ai/inference/v1"',
    note: "Requires /inference/v1 segment.",
  },
  cometapi: {
    provider: "CometAPI",
    baseUrl: "https://api.cometapi.com/v1",
    envExample: 'OPENAI_BASE_URL="https://api.cometapi.com/v1"',
    note: "Standard /v1 OpenAI-compatible gateway root.",
  },
  siliconflow: {
    provider: "SiliconFlow",
    baseUrl: "https://api.siliconflow.cn/v1",
    envExample: 'OPENAI_BASE_URL="https://api.siliconflow.cn/v1"',
    note: "Standard /v1 OpenAI-compatible root.",
  },
  azure: {
    provider: "Azure OpenAI (v1 compatible)",
    baseUrl: "https://<resource>.openai.azure.com/openai/v1/",
    envExample: 'OPENAI_BASE_URL="https://my-resource.openai.azure.com/openai/v1/"',
    note: "Replace <resource> with your Azure OpenAI resource name.",
  },
  ollama: {
    provider: "Ollama (Local Server)",
    baseUrl: "http://localhost:11434/v1",
    envExample: 'OPENAI_BASE_URL="http://localhost:11434/v1"',
    note: "Localhost endpoint; expose via HTTPS tunnel before testing from cloud tools.",
  },
  vllm: {
    provider: "vLLM / SGLang",
    baseUrl: "http://<host>:8000/v1",
    envExample: 'OPENAI_BASE_URL="http://127.0.0.1:8000/v1"',
    note: "Default OpenAI-compatible serving port for vLLM and SGLang.",
  },
  litellm: {
    provider: "LiteLLM / NewAPI / OneAPI",
    baseUrl: "https://<your-gateway-domain>/v1",
    envExample: 'OPENAI_BASE_URL="https://gateway.example.com/v1"',
    note: "Stop at /v1; do not append /chat/completions.",
  },
};

const PRICING_BENCHMARKS = {
  "gpt-6.3-astra": { officialCnyPer1M: { input: 56, output: 280 }, promoMin: { input: 0.24, output: 1.2 }, balancedMedian: { input: 2.8, output: 14.0 }, enterpriseRange: "¥2.88–¥5.60 in / ¥14.4–¥28.0 out" },
  "gpt-6.2-sol": { officialCnyPer1M: { input: 14, output: 70 }, promoMin: { input: 0.05, output: 0.25 }, balancedMedian: { input: 0.16, output: 0.8 }, enterpriseRange: "¥0.60–¥3.20 in / ¥3.0–¥16.0 out" },
  "gpt-6.2-astra": { officialCnyPer1M: { input: 56, output: 280 }, promoMin: { input: 0.2, output: 1.0 }, balancedMedian: { input: 2.8, output: 14.0 }, enterpriseRange: "¥2.88–¥5.60 in / ¥14.4–¥28.0 out" },
  "claude-opus-5-5": { officialCnyPer1M: { input: 28, output: 140 }, promoMin: { input: 0.2, output: 1.0 }, balancedMedian: { input: 1.0, output: 5.0 }, enterpriseRange: "¥5.20–¥8.40 in / ¥26.0–¥42.0 out" },
  "claude-sonnet-5-5": { officialCnyPer1M: { input: 14, output: 70 }, promoMin: { input: 0.1, output: 0.5 }, balancedMedian: { input: 0.4, output: 2.0 }, enterpriseRange: "¥2.60–¥2.80 in / ¥13.0–¥14.0 out" },
  "gemini-4-carbon": { officialCnyPer1M: { input: 28, output: 140 }, promoMin: { input: 1.2, output: 6.0 }, balancedMedian: { input: 1.8, output: 9.0 }, enterpriseRange: "¥2.00–¥4.20 in / ¥10.0–¥21.0 out" },
  "deepseek-v4-pro": { officialCnyPer1M: { input: 4.5, output: 13.5 }, promoMin: { input: 0.264, output: 0.792 }, balancedMedian: { input: 1.35, output: 4.05 }, enterpriseRange: "¥2.25–¥2.70 in / ¥6.75–¥8.10 out" },
  "grok-4.7": { officialCnyPer1M: { input: 14, output: 42 }, promoMin: { input: 0.06, output: 0.18 }, balancedMedian: { input: 0.28, output: 0.84 }, enterpriseRange: "¥0.40–¥0.70 in / ¥1.20–¥2.10 out" },
  "qwen4-max": { officialCnyPer1M: { input: 10, output: 30 }, promoMin: { input: 2.5, output: 7.5 }, balancedMedian: { input: 3.9, output: 11.7 }, enterpriseRange: "¥5.00–¥6.00 in / ¥15.0–¥18.0 out" },
};

const TOOLS = [
  {
    name: "lookup_openai_base_url",
    title: "Lookup Verified OpenAI-Compatible Base URL",
    description:
      "Returns the exact /v1 OpenAI-compatible API Base URL, OPENAI_BASE_URL environment variable snippet, and SDK path caveats for OpenAI, OpenRouter, Google Gemini, Groq, DeepSeek, Together, Fireworks, CometAPI, SiliconFlow, Azure, Ollama, vLLM, and LiteLLM.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        provider: {
          type: "string",
          description:
            'Provider slug or name (e.g. "openrouter", "gemini", "groq", "deepseek", "together", "fireworks", "cometapi", "siliconflow", "azure", "ollama", "vllm", "litellm", or "all").',
          default: "all",
        },
      },
    },
  },
  {
    name: "diagnose_streaming_error",
    title: "Diagnose OpenAI SSE Streaming & TTFT Failures",
    description:
      "Diagnoses OpenAI-compatible streaming bugs (all tokens arriving in one buffered burst, 'stream disconnected before completion', silent hangs without [DONE], 'responses stream failed', or 404 on stream: true) and returns exact Nginx/Cloudflare/Node/FastAPI fix headers.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        symptom: {
          type: "string",
          enum: [
            "buffered_burst_at_end",
            "stream_disconnected_before_completion",
            "silent_hang_no_error",
            "responses_stream_failed",
            "http_404_or_html_login",
          ],
          description: "Observed streaming failure symptom.",
        },
      },
      required: ["symptom"],
    },
  },
  {
    name: "probe_public_openai_endpoint",
    title: "Probe Public OpenAI-Compatible Endpoint Reachability & Latency",
    description:
      "Sends a non-authenticated HTTPS reachability and /models timing probe to a public OpenAI-compatible Base URL (blocking private/loopback IPs), reporting DNS/TLS response latency in ms, HTTP status, Content-Type, and a pre-filled live browser test URL.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        baseUrl: {
          type: "string",
          description: 'Public HTTPS OpenAI-compatible Base URL ending in /v1 (e.g. "https://openrouter.ai/api/v1").',
        },
      },
      required: ["baseUrl"],
    },
  },
  {
    name: "compare_llm_gateway_pricing",
    title: "Compare Stratified LLM Gateway Token Pricing (Dec 2026)",
    description:
      "Returns December 2026 stratified input/output token pricing benchmarks (Promo Pool, Balanced Shared, High-Stability Enterprise, and Official 1:7 CNY reference) across GPT-6.3 Astra, GPT-6.2 Sol, Claude 5.5, Gemini 4 Carbon, DeepSeek V4 Pro, Grok 4.7, and Qwen 4 Max.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        model: {
          type: "string",
          description:
            'Model ID such as "gpt-6.3-astra", "gpt-6.2-sol", "claude-opus-5-5", "claude-sonnet-5-5", "gemini-4-carbon", "deepseek-v4-pro", "grok-4.7", "qwen4-max", or "all".',
          default: "all",
        },
      },
    },
  },
];

const RESOURCES = [
  {
    uri: "apilatency://reference/openai-base-urls",
    name: "Verified OpenAI-Compatible Base URL Reference Table",
    description: "Copy-paste /v1 roots and path rules for 13 popular LLM providers and local inference servers.",
    mimeType: "text/markdown",
  },
  {
    uri: "apilatency://guides/sse-streaming-headers",
    name: "Unbuffered SSE Proxy Headers & Streaming Troubleshooting Checklist",
    description: "Required HTTP response headers and timeout rules to prevent Nginx, Cloudflare, and Node/Python middleware from buffering or dropping LLM streams.",
    mimeType: "text/markdown",
  },
];

const PROMPTS = [
  {
    name: "debug-openai-compatible-gateway",
    description: "Step-by-step diagnostic prompt for debugging a failing OpenAI-compatible Base URL or third-party LLM relay.",
    arguments: [
      { name: "baseUrl", description: "The OpenAI-compatible Base URL being integrated.", required: true },
      { name: "errorText", description: "Observed HTTP status code or SDK exception.", required: false },
    ],
  },
  {
    name: "audit-sse-proxy-headers",
    description: "Audit a backend route handler or Nginx config for SSE buffering and premature stream disconnect bugs.",
    arguments: [{ name: "codeOrConfig", description: "Route handler or reverse-proxy config snippet.", required: true }],
  },
];

function isBlockedHost(hostname) {
  const h = String(hostname || "").toLowerCase().replace(/^\[|\]$/g, "");
  if (!h || h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || h === "::1" || h === "0.0.0.0") {
    return true;
  }
  const ipv4 = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const a = Number(ipv4[1]);
    const b = Number(ipv4[2]);
    if (a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 192 && b === 168) || (a === 172 && b >= 16 && b <= 31)) {
      return true;
    }
  }
  if (h.includes(":") && (h.startsWith("fc") || h.startsWith("fd") || h.startsWith("fe80"))) return true;
  return false;
}

async function executeTool(name, args = {}) {
  if (name === "lookup_openai_base_url") {
    const q = String(args.provider || "all").trim().toLowerCase();
    const entries =
      q === "all" || !q
        ? Object.values(BASE_URLS)
        : Object.entries(BASE_URLS)
            .filter(([key, val]) => key.includes(q) || val.provider.toLowerCase().includes(q))
            .map(([, val]) => val);
    const list = entries.length ? entries : Object.values(BASE_URLS);
    const lines = list.map(
      (item) => `- **${item.provider}**: \`${item.baseUrl}\`\n  - Env: \`${item.envExample}\`\n  - Note: ${item.note}`
    );
    return {
      content: [
        {
          type: "text",
          text: `# OpenAI-Compatible Base URLs\n\n${lines.join("\n")}\n\nInteractive browser connectivity & TTFT tester: ${DOMAIN}/guides/openai-api-base-url`,
        },
      ],
    };
  }

  if (name === "diagnose_streaming_error") {
    const symptom = String(args.symptom || "buffered_burst_at_end");
    const playbook = {
      buffered_burst_at_end: {
        cause: "Reverse proxy (Nginx/Cloudflare/ALB) or gzip/brotli middleware is buffering text/event-stream chunks until connection close.",
        fix: "Return `Content-Type: text/event-stream; charset=utf-8`, `Cache-Control: no-cache, no-transform`, `Connection: keep-alive`, and `X-Accel-Buffering: no`. Disable gzip on streaming routes.",
      },
      stream_disconnected_before_completion: {
        cause: "Upstream worker reset or Nginx/load-balancer default 60s `proxy_read_timeout` expired during a long model reasoning pause.",
        fix: "Increase `proxy_read_timeout 300s;`, emit periodic `: keep-alive\\n\\n` SSE comment heartbeats if proxying, and add client retry on premature EOF.",
      },
      silent_hang_no_error: {
        cause: "Custom gateway omitted the terminal `data: [DONE]\\n\\n` frame or dropped an idle TCP socket without closing cleanly.",
        fix: "Ensure the proxy emits `finish_reason: \"stop\"` followed by `data: [DONE]\\n\\n`, and add a 20–30s per-chunk inactivity watchdog timer on the client.",
      },
      responses_stream_failed: {
        cause: "Third-party OpenAI-compatible relay only implements `/v1/chat/completions` and lacks full `/v1/responses` SSE or Realtime WebSocket support.",
        fix: "Switch your SDK call to `client.chat.completions.create(..., stream=True)` and verify gateway protocol compliance.",
      },
      http_404_or_html_login: {
        cause: "Base URL is missing the `/v1` suffix, already includes `/chat/completions` (causing double pathing), or points to the web dashboard.",
        fix: "Use the provider's exact `/v1` API root (never append `/chat/completions` to `OPENAI_BASE_URL`).",
      },
    };
    const entry = playbook[symptom] || playbook.buffered_burst_at_end;
    return {
      content: [
        {
          type: "text",
          text: `# Streaming Diagnosis: ${symptom}\n\n- **Root Cause**: ${entry.cause}\n- **Engineering Fix**: ${entry.fix}\n- **Full Troubleshooting Guide**: ${DOMAIN}/guides/openai-streaming-not-working\n- **Live Browser TTFT & SSE Checker**: ${DOMAIN}/ttft-test`,
        },
      ],
    };
  }

  if (name === "probe_public_openai_endpoint") {
    const rawUrl = String(args.baseUrl || "").trim().replace(/\/+$/, "");
    let parsed;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return { isError: true, content: [{ type: "text", text: "Invalid URL format. Provide a full HTTPS URL such as https://openrouter.ai/api/v1." }] };
    }
    if (parsed.protocol !== "https:") {
      return { isError: true, content: [{ type: "text", text: "Only public https:// endpoints can be probed remotely. For local http://localhost endpoints, test directly in your browser at " + DOMAIN }] };
    }
    if (isBlockedHost(parsed.hostname)) {
      return { isError: true, content: [{ type: "text", text: "Private, loopback, and internal hostnames are blocked." }] };
    }

    const modelsUrl = `${rawUrl}/models`;
    const started = Date.now();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(modelsUrl, {
        method: "GET",
        headers: { Accept: "application/json", "User-Agent": "APILatencyTest-MCP/1.0" },
        signal: controller.signal,
      });
      const elapsedMs = Date.now() - started;
      const contentType = res.headers.get("content-type") || "unknown";
      const bodyPreview = (await res.text()).slice(0, 600);
      let modelCountNote = "Requires Authorization Bearer key for model list (expected 401/403 on protected gateways).";
      try {
        const json = JSON.parse(bodyPreview);
        if (Array.isArray(json.data)) {
          modelCountNote = `Publicly returned JSON data[] array (${json.data.length}+ models visible in preview).`;
        } else if (json.error) {
          modelCountNote = `Returned structured OpenAI-style JSON error object (${res.status}), confirming JSON API route (not an HTML 404/login page).`;
        }
      } catch {
        if (contentType.includes("text/html")) {
          modelCountNote = "WARNING: Endpoint returned text/html instead of JSON. Check whether the Base URL is missing /v1 or pointing to a web console.";
        }
      }
      const workbenchUrl = `${DOMAIN}/?baseUrl=${encodeURIComponent(rawUrl)}#test-tool`;
      return {
        content: [
          {
            type: "text",
            text: `# Endpoint Probe: ${modelsUrl}\n\n- **HTTP Status**: ${res.status}\n- **Round-Trip Latency**: ${elapsedMs} ms\n- **Content-Type**: ${contentType}\n- **Protocol Assessment**: ${modelCountNote}\n- **Run Full Authenticated TTFT & QA Test (No Key Stored)**: ${workbenchUrl}`,
          },
        ],
      };
    } catch (err) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Probe to ${modelsUrl} failed after ${Date.now() - started} ms: ${err.message || "Network timeout"}`,
          },
        ],
      };
    } finally {
      clearTimeout(timer);
    }
  }

  if (name === "compare_llm_gateway_pricing") {
    const q = String(args.model || "all").trim().toLowerCase();
    const entries =
      q === "all" || !q
        ? Object.entries(PRICING_BENCHMARKS)
        : Object.entries(PRICING_BENCHMARKS).filter(([k]) => k.includes(q));
    const selected = entries.length ? entries : Object.entries(PRICING_BENCHMARKS);
    const rows = selected.map(
      ([id, info]) =>
        `- **${id}** | Official (1:7 CNY): ¥${info.officialCnyPer1M.input}/¥${info.officialCnyPer1M.output} | Promo min: ¥${info.promoMin.input}/¥${info.promoMin.output} | Balanced median: ¥${info.balancedMedian.input}/¥${info.balancedMedian.output} | Enterprise: ${info.enterpriseRange}`
    );
    return {
      content: [
        {
          type: "text",
          text: `# December 2026 Stratified LLM Gateway Pricing (CNY per 1M Input / Output Tokens)\n\n${rows.join("\n")}\n\nFull interactive tier table & live model authenticity test: ${DOMAIN}/pricing`,
        },
      ],
    };
  }

  return {
    isError: true,
    content: [{ type: "text", text: `Unknown tool: ${name}` }],
  };
}

async function handleRpcMessage(msg) {
  if (!msg || typeof msg !== "object") {
    return { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } };
  }
  const hasId = msg.id !== undefined;
  const id = msg.id ?? null;
  const method = String(msg.method || "");
  const params = msg.params && typeof msg.params === "object" ? msg.params : {};

  if (!hasId || method.startsWith("notifications/")) {
    return null;
  }

  if (method === "initialize") {
    const requested = String(params.protocolVersion || "");
    const protocolVersion = SUPPORTED_PROTOCOLS.includes(requested) ? requested : DEFAULT_PROTOCOL;
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion,
        capabilities: {
          tools: { listChanged: false },
          resources: { listChanged: false },
          prompts: { listChanged: false },
        },
        serverInfo: {
          name: "com.apilatencytest/checker",
          title: "API Latency Test — OpenAI-Compatible Endpoint, TTFT & Base URL Diagnostics",
          version: "1.0.0",
          websiteUrl: DOMAIN,
        },
        instructions: `Use API Latency Test tools to look up verified OpenAI-compatible /v1 Base URLs, probe public LLM gateway reachability and latency, diagnose SSE streaming / TTFT bugs, and compare December 2026 LLM gateway token pricing. Full browser diagnostic workbench: ${DOMAIN}`,
      },
    };
  }

  if (method === "ping") return { jsonrpc: "2.0", id, result: {} };
  if (method === "tools/list") return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  if (method === "resources/list") return { jsonrpc: "2.0", id, result: { resources: RESOURCES } };
  if (method === "prompts/list") return { jsonrpc: "2.0", id, result: { prompts: PROMPTS } };

  if (method === "resources/read") {
    const uri = String(params.uri || "");
    if (uri === "apilatency://reference/openai-base-urls") {
      const table = Object.values(BASE_URLS)
        .map((item) => `| ${item.provider} | \`${item.baseUrl}\` | ${item.note} |`)
        .join("\n");
      return {
        jsonrpc: "2.0",
        id,
        result: {
          contents: [
            {
              uri,
              mimeType: "text/markdown",
              text: `# OpenAI-Compatible Base URL Reference\n\n| Provider | Base URL | Note |\n| --- | --- | --- |\n${table}\n\nLive browser tester: ${DOMAIN}/guides/openai-api-base-url\n`,
            },
          ],
        },
      };
    }
    if (uri === "apilatency://guides/sse-streaming-headers") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          contents: [
            {
              uri,
              mimeType: "text/markdown",
              text: `# Required HTTP Headers for Unbuffered OpenAI SSE Streaming\n\n\`\`\`http\nContent-Type: text/event-stream; charset=utf-8\nCache-Control: no-cache, no-transform\nConnection: keep-alive\nX-Accel-Buffering: no\n\`\`\`\n\n- Raise Nginx \`proxy_read_timeout 300s;\` so reasoning models do not trigger \`stream disconnected before completion\`.\n- Full guide: ${DOMAIN}/guides/openai-streaming-not-working\n`,
            },
          ],
        },
      };
    }
    return { jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown resource URI: ${uri}` } };
  }

  if (method === "prompts/get") {
    const pName = String(params.name || "");
    const pArgs = params.arguments && typeof params.arguments === "object" ? params.arguments : {};
    if (pName === "debug-openai-compatible-gateway") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          description: "Diagnose an OpenAI-compatible Base URL and error symptom",
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `Please check the OpenAI-compatible gateway URL "${pArgs.baseUrl || ""}" (observed error: "${pArgs.errorText || "none"}") using probe_public_openai_endpoint and lookup_openai_base_url, then list the exact fix and live test link on ${DOMAIN}.`,
              },
            },
          ],
        },
      };
    }
    if (pName === "audit-sse-proxy-headers") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          description: "Audit backend or Nginx config for SSE streaming buffering",
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `Audit the following route/proxy config against unbuffered OpenAI SSE requirements (Content-Type, Cache-Control: no-cache, no-transform, X-Accel-Buffering: no, proxy_read_timeout, and [DONE] framing):\n\n${pArgs.codeOrConfig || ""}`,
              },
            },
          ],
        },
      };
    }
    return { jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown prompt: ${pName}` } };
  }

  if (method === "tools/call") {
    const toolName = String(params.name || "");
    const toolArgs = params.arguments && typeof params.arguments === "object" ? params.arguments : {};
    const result = await executeTool(toolName, toolArgs);
    return { jsonrpc: "2.0", id, result };
  }

  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}

export async function handleMcpHttp(req, res) {
  if (req.method === "OPTIONS") {
    res.writeHead(204, CORS_HEADERS);
    res.end();
    return;
  }

  if (req.method === "DELETE") {
    res.writeHead(200, { ...CORS_HEADERS, "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  if (req.method === "GET") {
    const accept = String(req.headers.accept || "");
    if (accept.includes("text/event-stream") && !accept.includes("text/html")) {
      res.writeHead(405, {
        ...CORS_HEADERS,
        Allow: "POST, OPTIONS, DELETE",
        "Content-Type": "text/plain; charset=utf-8",
      });
      res.end("Stateless Streamable HTTP MCP server: send JSON-RPC 2.0 requests via POST /api/mcp");
      return;
    }
    res.writeHead(200, { ...CORS_HEADERS, "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify(
        {
          name: "com.apilatencytest/checker",
          title: "API Latency Test — Official Streamable HTTP MCP Server",
          version: "1.0.0",
          transport: "streamable-http",
          endpoint: `${DOMAIN}/api/mcp`,
          websiteUrl: DOMAIN,
          repository: "https://github.com/renyuanhang415-gif/apilatencytest",
          tools: TOOLS.map((t) => ({ name: t.name, description: t.description })),
        },
        null,
        2
      )
    );
    return;
  }

  if (req.method !== "POST") {
    res.writeHead(405, { ...CORS_HEADERS, Allow: "GET, POST, OPTIONS, DELETE" });
    res.end();
    return;
  }

  let raw = "";
  for await (const chunk of req) raw += chunk;

  let payload;
  try {
    payload = JSON.parse(raw || "{}");
  } catch {
    res.writeHead(400, { ...CORS_HEADERS, "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error: invalid JSON" } }));
    return;
  }

  if (Array.isArray(payload)) {
    const responses = (await Promise.all(payload.map((item) => handleRpcMessage(item)))).filter((r) => r !== null);
    if (!responses.length) {
      res.writeHead(202, CORS_HEADERS);
      res.end();
      return;
    }
    res.writeHead(200, {
      ...CORS_HEADERS,
      "MCP-Protocol-Version": DEFAULT_PROTOCOL,
      "Content-Type": "application/json; charset=utf-8",
    });
    res.end(JSON.stringify(responses));
    return;
  }

  const single = await handleRpcMessage(payload);
  if (single === null) {
    res.writeHead(202, CORS_HEADERS);
    res.end();
    return;
  }

  res.writeHead(200, {
    ...CORS_HEADERS,
    "MCP-Protocol-Version": DEFAULT_PROTOCOL,
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(JSON.stringify(single));
}
