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
  runpod: "",          // e.g. "your_runpod_ref_code" -> https://www.runpod.io/console/gpu-cloud?ref=CODE
  vast: "",            // e.g. "your_vast_ref_id"     -> https://cloud.vast.ai/?ref_id=CODE
  vultr: "",           // e.g. "97XXXXX"              -> https://www.vultr.com/?ref=CODE ($25-$100 CPA)
  digitalocean: "",    // e.g. "c8XXXXXX"             -> https://m.do.co/c/CODE ($25-$200 CPA, $200 user credit)
  hostinger: "",       // e.g. "your_hostinger_ref"   -> VPS for 24/7 self-hosted agents
  deepinfra: "",       // optional partner param
  fireworks: "",       // optional partner param
  together: "",        // optional partner param
};

const PROVIDER_TARGETS = {
  runpod: {
    name: "RunPod GPU Cloud",
    base: "https://www.runpod.io/gpu-instance/pricing",
    build: (id) => (id ? `https://www.runpod.io/console/gpu-cloud?ref=${encodeURIComponent(id)}` : ""),
  },
  vast: {
    name: "Vast.ai On-Demand GPUs",
    base: "https://cloud.vast.ai/",
    build: (id) => (id ? `https://cloud.vast.ai/?ref_id=${encodeURIComponent(id)}` : ""),
  },
  vultr: {
    name: "Vultr Cloud GPU & VPS",
    base: "https://www.vultr.com/products/cloud-gpu/",
    build: (id) => (id ? `https://www.vultr.com/products/cloud-gpu/?ref=${encodeURIComponent(id)}` : ""),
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
    a.rel = "sponsored noopener";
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
