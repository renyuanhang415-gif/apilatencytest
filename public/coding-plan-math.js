// Personal plans in mainland China, checked 2026-12-30. Prices in CNY.
// https://docs.bigmodel.cn/cn/coding-plan/overview
export const glmPlans = [
  { name: "Lite", window: 2000, week: 10000, price: 118 },
  { name: "Pro", window: 12000, week: 60000, price: 538 },
  { name: "Max", window: 28000, week: 140000, price: 1078 },
];

// https://help.aliyun.com/zh/model-studio/token-plan-personal-overview
export const aliPlans = [
  { name: "Lite", limit: 20000, price: 39, intro: 19.5 },
  { name: "Essential", limit: 45000, price: 79, intro: 39.5 },
  { name: "Standard", limit: 80000, price: 139 },
  { name: "Pro", limit: 200000, price: 312 },
];
export const introEnd = Date.parse("2027-01-01T00:00:00+08:00");
export const roundMoney = n => Math.round((n + Number.EPSILON) * 100) / 100;

// Input includes cache reads. Mix is assumed constant across time periods.
export function monthlyCost({ model, input, cached, output, peak, days, sampleDays }) {
  if (cached > input || sampleDays <= 0 || days < sampleDays) return null;
  const scale = days / sampleDays;
  const miss = input - cached;
  const glm = model === "glm";
  // https://docs.bigmodel.cn/cn/guide/start/pricing
  // https://api-docs.deepseek.com/zh-cn/quick_start/pricing/
  const full = (glm ? miss * 8 + cached * 2 + output * 28 : miss * 2 + cached * 0.04 + output * 8)
    * scale / 1e6;
  return {
    input: input * scale, output: output * scale,
    price: roundMoney(full * (glm ? 1 : (100 + peak) / 200)),
  };
}

export function glmQuota({ input, cached, output, requests5, requests7, peak5, peak7, points5, points7 }) {
  const perRequest = input == null ? null : ((input - cached) * 46 + cached * 11 + output * 160) / 100000;
  const cost = (count, peak) => count == null || perRequest == null ? null : perRequest * count * (100 + peak) / 200;
  const window = points5 ?? cost(requests5, peak5);
  const week = points7 ?? cost(requests7, peak7);
  const fits = (used, limit) => used != null && used <= limit + 1e-9;
  const tier = glmPlans.findIndex(plan => fits(window, plan.window) && fits(week, plan.week));
  return { window, week, perRequest, tier };
}

export function aliQuota({ spent, elapsed, days, current, eligible, now = Date.now() }) {
  if (spent == null || elapsed <= 0 || days < elapsed) return null;
  const projected = spent * days / elapsed;
  const left = Math.max(0, aliPlans[current].limit - spent);
  const options = aliPlans.map(plan => {
    const packs = Math.max(0, Math.ceil((projected - plan.limit) / 20000));
    const capacity = plan.limit + 20000 * Math.min(5, packs);
    const intro = eligible && now < introEnd ? plan.intro : null;
    return {
      name: plan.name, packs, capacity, enough: packs <= 5,
      first: (intro ?? plan.price) + packs * 100, price: plan.price + packs * 100,
    };
  });
  return {
    projected, left, remainingDays: spent ? left * elapsed / spent : null, options,
    best: options.filter(p => p.enough).sort((a, b) => a.price - b.price || a.packs - b.packs)[0],
  };
}
