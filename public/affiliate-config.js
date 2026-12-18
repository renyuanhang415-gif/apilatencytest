/**
 * Centralized White-Hat Affiliate & Sponsor Link Router for apilatencytest.com
 *
 * HOW TO ACTIVATE YOUR PAYOUTS (takes 30 seconds):
 * Paste your referral code / affiliate query string into AFFILIATE_IDS below.
 * When an ID is empty, buttons point cleanly to the official provider signup/GPU page
 * with UTM attribution (`utm_source=apilatencytest.com`). Once filled, your referral
 * parameter is attached automatically across every calculator & comparison card,
 * with Google-compliant `rel="sponsored noopener"` and GA4 `affiliate_click` events.
 */
export const AFFILIATE_IDS = {
  runpod: "https://runpod.io?ref=2vhev9ns", // Live RunPod referral ($5-$500 bonus + credit/PartnerStack path)
  vast: "https://cloud.vast.ai/?ref_id=913652", // Live Vast.ai lifetime 3% credit / 2.25% weekly Stripe/PayPal cash
  vultr: "https://www.vultr.com/?ref=9942065",         // Live Vultr $10-threshold link (ideal for $6/mo Agent VPS)
  vultr_gpu: "https://www.vultr.com/?ref=9942066-9J",  // Live Vultr Give $300, Get $100 link (ideal for Cloud GPUs)
  digitalocean: "",    // e.g. "c8XXXXXX"             -> https://m.do.co/c/CODE ($25-$200 CPA, $200 user credit)
  hostinger: "",       // e.g. "your_hostinger_ref"   -> VPS for 24/7 self-hosted agents
  deepinfra: "",       // optional partner param
  fireworks: "",       // optional partner param
  together: "",        // optional partner param
  siliconflow: "https://cloud.siliconflow.cn/i/6HaFhJBg", // Live SiliconFlow recommender link (¥16通用代金券/人)
  aliyun_bailian: "https://www.aliyun.com/minisite/goods?userCode=o74a8uwz", // Live Aliyun Ambassador 9折 Token Plan + 20% cash commission (90-day cookie)
  volcengine_ark: "",  // optional Volcengine Ark referral URL
  zhipu_bigmodel: "https://www.bigmodel.cn/invite?icode=6gvB7e5rQx2ZIHd%2FTyhjun3uFJ1nZ0jLLgipQkYjpcA%3D", // Live Zhipu BigModel 20M-token invite link
  zhipu_coding: "https://www.bigmodel.cn/glm-coding?ic=KNX11L4IUY", // Live Zhipu GLM Coding Plan (-10% discount + 10%-20% rebate)
};

const PROVIDER_TARGETS = {
  runpod: {
    name: "RunPod GPU Cloud",
    base: "https://www.runpod.io/gpu-instance/pricing",
    build: (id) => (id ? `https://runpod.io?ref=${encodeURIComponent(id)}` : ""),
  },
  vast: {
    name: "Vast.ai On-Demand GPUs",
    base: "https://cloud.vast.ai/",
    build: (id) => (id ? `https://cloud.vast.ai/?ref_id=${encodeURIComponent(id)}` : ""),
  },
  vultr: {
    name: "Vultr Cloud VPS",
    base: "https://www.vultr.com/products/cloud-compute/",
    build: (id) => (id ? `https://www.vultr.com/?ref=${encodeURIComponent(id)}` : ""),
  },
  vultr_gpu: {
    name: "Vultr Cloud GPU ($300 Free Credit)",
    base: "https://www.vultr.com/products/cloud-gpu/",
    build: (id) => (id ? `https://www.vultr.com/?ref=${encodeURIComponent(id)}` : ""),
  },
  digitalocean: {
    name: "DigitalOcean GPU Droplets",
    base: "https://www.digitalocean.com/products/gpu-droplets",
    build: (id) => (id ? `https://m.do.co/c/${encodeURIComponent(id)}` : ""),
  },
  hostinger: {
    name: "Hostinger KVM Agent VPS",
    base: "https://www.hostinger.com/vps-hosting",
    build: (id) => (id ? `https://www.hostinger.com/vps-hosting?REFERRALCODE=${encodeURIComponent(id)}` : ""),
  },
  deepinfra: {
    name: "DeepInfra Serverless API",
    base: "https://deepinfra.com/models",
    build: (id) => (id ? `https://deepinfra.com/models?ref=${encodeURIComponent(id)}` : ""),
  },
  fireworks: {
    name: "Fireworks AI",
    base: "https://fireworks.ai/pricing",
    build: (id) => (id ? `https://fireworks.ai/pricing?ref=${encodeURIComponent(id)}` : ""),
  },
  together: {
    name: "Together AI",
    base: "https://www.together.ai/pricing",
    build: (id) => (id ? `https://www.together.ai/pricing?ref=${encodeURIComponent(id)}` : ""),
  },
  siliconflow: {
    name: "SiliconFlow (硅基流动)",
    base: "https://cloud.siliconflow.cn/models",
    build: (id) => (id ? `https://cloud.siliconflow.cn/i/${encodeURIComponent(id)}` : ""),
  },
  aliyun_bailian: {
    name: "阿里云百炼 (DashScope)",
    base: "https://bailian.console.aliyun.com/",
    build: (id) => id || "",
  },
  volcengine_ark: {
    name: "火山方舟 (Volcengine Ark)",
    base: "https://www.volcengine.com/product/ark",
    build: (id) => id || "",
  },
  zhipu_bigmodel: {
    name: "智谱开放平台 (BigModel)",
    base: "https://open.bigmodel.cn/",
    build: (id) => id || "",
  },
  zhipu_coding: {
    name: "智谱 GLM Coding 套餐 (专属立减10%)",
    base: "https://www.bigmodel.cn/glm-coding",
    build: (id) => id || "",
  },
};

export function resolveProviderUrl(providerKey, placement = "calculator") {
  const entry = PROVIDER_TARGETS[providerKey];
  if (!entry) return "/directory/llm-gateways";
  const rawId = (AFFILIATE_IDS[providerKey] || "").trim();
  // Accept EITHER a full affiliate tracking link (https://...) from CJ/Impact/PartnerStack OR a short ref code
  const isFullUrl = /^https?:\/\//i.test(rawId);
  const custom = isFullUrl ? rawId : rawId ? entry.build(rawId) : "";
  const target = custom || entry.base;
  if (isFullUrl) return target;
  try {
    const u = new URL(target);
    if (!u.searchParams.has("utm_source")) {
      u.searchParams.set("utm_source", "apilatencytest.com");
      u.searchParams.set("utm_medium", "tool_referral");
      u.searchParams.set("utm_campaign", placement);
    }
    return u.toString();
  } catch {
    return target;
  }
}

export function bindAffiliateLinks(root = document) {
  const links = root.querySelectorAll("a[data-aff-provider]");
  links.forEach((a) => {
    const key = (a.dataset.affProvider || "").trim().toLowerCase();
    const placement = a.dataset.affPlacement || window.location.pathname.replace(/\//g, "_") || "tool";
    const resolved = resolveProviderUrl(key, placement);
    a.href = resolved;
    a.target = "_blank";
    a.rel = "sponsored nofollow noopener";
    if (!a.dataset.affBound) {
      a.dataset.affBound = "1";
      a.addEventListener("click", () => {
        if (typeof window.gtag === "function") {
          window.gtag("event", "affiliate_click", {
            provider: key,
            placement,
            page_path: window.location.pathname,
            has_ref_id: Boolean((AFFILIATE_IDS[key] || "").trim()),
          });
        }
      });
    }
  });

  const sponsorLinks = root.querySelectorAll("a[data-sponsor-cta]");
  sponsorLinks.forEach((a) => {
    if (!a.dataset.sponsorBound) {
      a.dataset.sponsorBound = "1";
      a.addEventListener("click", () => {
        if (typeof window.gtag === "function") {
          window.gtag("event", "sponsor_inquiry_click", {
            page_path: window.location.pathname,
            slot: a.dataset.sponsorCta || "inline_banner",
          });
        }
      });
    }
  });
}

/**
 * Unified GA4 Sub-Tool Funnel Event Tracker (`tool_action`)
 * Fires only on discrete high-intent user interactions across calculators & workbenches.
 */
export function trackToolAction(toolName, actionType, extra = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const rawLoc = (
    document.body?.dataset?.locale ||
    document.documentElement?.lang ||
    ""
  ).toLowerCase();
  const appLocale = rawLoc.startsWith("zh") ? "zh" : "en";
  window.gtag("event", "tool_action", {
    tool_name: String(toolName || "unknown"),
    action_type: String(actionType || "interact"),
    page_path: window.location.pathname,
    app_locale: appLocale,
    ...extra,
  });
}
