import assert from "node:assert/strict";
import { test } from "node:test";
import { glmQuota, aliQuota, monthlyCost, introEnd, aliPlans, glmPlans } from "../public/coding-plan-math.js";

const example = { model: "ds", input: 84150000, cached: 50490000, output: 3366000, peak: 50, days: 22, sampleDays: 22 };
test("DeepSeek Flash 1214: cache reads are already part of the input", () => {
  for (const [hit, prices] of [[0, [195.23, 146.42, 97.61]], [60, [96.27, 72.2, 48.13]], [82, [59.98, 44.99, 29.99]], [100, [30.29, 22.72, 15.15]]]) {
    const result = [100, 50, 0].map(peak => monthlyCost({ ...example, peak, cached: example.input * hit / 100 }).price);
    assert.deepEqual(result, prices);
  }
});
test("GLM API has no subscription off-peak discount, partial bills scale only once", () => {
  for (const peak of [0, 50, 100]) {
    const cost = monthlyCost({ ...example, model: "glm", peak });
    assert.equal(cost.price, 464.51);
    assert.deepEqual(cost, monthlyCost({ ...example, model: "glm", peak, sampleDays: 11, input: 42075000, cached: 25245000, output: 1683000 }));
  }
  assert.equal(monthlyCost({ ...example, cached: example.input + 1 }), null);
  assert.equal(monthlyCost({ ...example, sampleDays: 0 }), null);
});
test("GLM: test both windows independently and reject missing values", () => {
  const base = { input: 45000, cached: 27000, output: 1800, requests5: 150, requests7: 600, peak5: 100, peak7: 100 };
  assert.deepEqual(glmQuota(base), { window: 2119.5, week: 8478, perRequest: 14.13, tier: 1 });
  assert.deepEqual(glmQuota({ ...base, peak5: 0, peak7: 0 }), { window: 1059.75, week: 4239, perRequest: 14.13, tier: 0 });
  for (const [index, plan] of glmPlans.entries()) {
    const next = index === 2 ? -1 : index + 1;
    assert.equal(glmQuota({ points5: plan.window, points7: plan.week }).tier, index);
    assert.equal(glmQuota({ points5: plan.window + 0.01, points7: plan.week }).tier, next);
    assert.equal(glmQuota({ points5: 100, points7: plan.week + 0.01 }).tier, next);
  }
  assert.equal(glmQuota({ points5: 1200 }).tier, -1);
  assert.equal(glmQuota({ points7: 8000 }).tier, -1);
});
const ali = { spent: 40000, elapsed: 10, days: 22, current: 2, eligible: false, now: introEnd - 1 };
test("Bailian: current runway and whole-month packs are separate", () => {
  const q = aliQuota(ali);
  assert.equal(q.projected, 88000);
  assert.equal(q.remainingDays, 10);
  assert.equal(q.best.name, "Standard");
  assert.equal(q.best.price, 239);
  assert.equal(q.options[3].price, 312);
  assert.equal(aliQuota({ ...ali, spent: null }), null);
  assert.equal(aliQuota({ ...ali, elapsed: 0 }), null);
  assert.equal(aliQuota({ ...ali, elapsed: 23 }), null);
  assert.equal(aliQuota({ ...ali, spent: 0 }).remainingDays, null);
});
test("Bailian: exact caps, each extra pack and five simultaneous packs", () => {
  for (const [current, plan] of aliPlans.entries()) {
    for (let packs = 0; packs <= 5; packs++) {
      const spent = plan.limit + packs * 20000;
      const tier = extra => aliQuota({ ...ali, current, days: 10, spent: spent + extra }).options[current];
      assert.equal(tier(0).price, plan.price + packs * 100);
      assert.equal(tier(0).enough, true);
      assert.equal(tier(1).packs, packs + 1);
      assert.equal(tier(1).enough, packs < 5);
    }
  }
  const high = aliQuota({ ...ali, days: 10, spent: 320320 });
  assert.equal(high.best, undefined);
  assert.equal(high.projected - high.options[3].capacity, 20320);
});
test("New customer offer never discounts add-ons or renewal, expires at UTC+8 midnight", () => {
  const quote = opts => aliQuota({ ...ali, ...opts, spent: 20001, days: 10 }).options;
  assert.equal(quote({})[0].first, 139);
  assert.equal(quote({ eligible: true })[0].first, 119.5);
  assert.equal(quote({ eligible: true })[1].first, 39.5);
  assert.equal(quote({ eligible: true })[2].first, 139);
  assert.equal(quote({ eligible: true })[0].price, 139);
  assert.equal(quote({ eligible: true, now: Date.UTC(2026, 11, 31, 16) })[0].first, 139);
});
