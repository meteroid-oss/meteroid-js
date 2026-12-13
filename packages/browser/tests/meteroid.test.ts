import assert from "node:assert/strict";
import { test } from "node:test";
import { createMeteroid, embedUrl, PricingPages, TokenSource } from "../src/index.js";

const SNAPSHOT = {
  attributes_ignored: [],
  etag: "e1",
  warnings: [],
  entitlements: [
    {
      custom_properties: {},
      feature: { code: "sso", id: "feat_1" },
      included_by: "customer",
      levels: [{ level: "customer", primary: true, value: { type: "on" } }],
      name: "SSO",
      type: "boolean",
      value: { type: "on" },
    },
    {
      custom_properties: {},
      feature: { code: "seats", id: "feat_2" },
      included_by: "customer",
      levels: [{ level: "customer", primary: true, used: "10", remaining: "0", value: { type: "limit", limit: "10" } }],
      name: "Seats",
      type: "limit",
      value: { type: "limit", limit: "10" },
    },
  ],
};

type Call = { url: string; authorization: string | null };

function server(answers: { status: number; body?: unknown }[]) {
  const calls: Call[] = [];
  const fetch = async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const url = input instanceof Request ? input.url : String(input);
    calls.push({ url, authorization: new Headers(init?.headers).get("authorization") });
    const answer = answers.shift() ?? { status: 200, body: SNAPSHOT };
    return new Response(JSON.stringify(answer.body ?? SNAPSHOT), {
      status: answer.status,
      headers: { "content-type": answer.status < 400 ? "application/json" : "application/problem+json" },
    });
  };
  return { calls, fetch };
}

test("a token is fetched once for concurrent requests, again before it expires", async () => {
  let now = 0;
  let fetched = 0;
  const source = new TokenSource(
    async () => ({ token: `t${++fetched}`, expires_at: new Date(now + 120_000).toISOString() }),
    () => now,
  );
  const [a, b] = await Promise.all([source.current(), source.current()]);
  assert.equal(a.token, "t1");
  assert.equal(b.token, "t1");
  now = 30_000;
  assert.equal((await source.current()).token, "t1");
  now = 61_000;
  assert.equal((await source.current()).token, "t2");
  source.reject("t1");
  assert.equal((await source.current()).token, "t2", "a token no longer held is ignored");
  source.reject("t2");
  assert.equal((await source.current()).token, "t3");
});

test("the token's api_url and portal origin are used, the token refetched on a 401", async () => {
  const { calls, fetch } = server([{ status: 401, body: { status: 401, code: "token_expired" } }]);
  let minted = 0;
  const meteroid = createMeteroid({
    autoRefresh: false,
    fetch,
    getToken: async () => ({
      token: `tok${++minted}`,
      api_url: "https://billing.acme.test",
      url: "https://portal.acme.test/portal/customer?token=x",
    }),
  });
  await meteroid.refresh();
  assert.deepEqual(
    calls.map((c) => [c.url, c.authorization]),
    [
      ["https://billing.acme.test/api/client/v2/entitlements", "Bearer tok1"],
      ["https://billing.acme.test/api/client/v2/entitlements", "Bearer tok2"],
    ],
  );
  assert.deepEqual(await meteroid.portal(), { url: "https://portal.acme.test", token: "tok2" });
});

test("features are answered from the snapshot, and listeners told of each change", async () => {
  const { fetch } = server([]);
  const meteroid = createMeteroid({ autoRefresh: false, fetch, getToken: () => "tok" });
  const seen: string[] = [];
  meteroid.subscribe(() => seen.push(meteroid.getSnapshot().status));
  assert.equal(meteroid.check("sso").allowed, false);
  await meteroid.refresh();
  assert.deepEqual(seen, ["loading", "ready"]);
  assert.equal(meteroid.check("sso").allowed, true);
  assert.equal(meteroid.check("feat_1").allowed, true);
  const seats = meteroid.check("seats");
  assert.equal(seats.allowed, false);
  assert.equal(seats.limit, "10");
  assert.equal(seats.used, "10");
  assert.equal(meteroid.check("nope").allowed, false);
});

function limitFeature(code: string, level: Record<string, unknown>, value: Record<string, unknown> = { type: "limit", limit: "10" }) {
  return {
    custom_properties: {},
    feature: { code, id: `feat_${code}` },
    included_by: "plan",
    levels: [{ level: "customer", primary: true, value, ...level }],
    name: code,
    type: "limit",
    value,
  };
}

test("check answers by the server's rules: policy, grace, requested units, credits, unread usage", async () => {
  const policy = (atLimit: string, gracePercent?: string) => ({ policy: { at_limit: atLimit, resets: { type: "never" }, ...(gracePercent ? { grace_percent: gracePercent } : {}) } });
  const snapshot = {
    ...SNAPSHOT,
    warnings: ["usage_unavailable"],
    entitlements: [
      limitFeature("seats", { used: "10", ...policy("deny_new") }),
      limitFeature("graced", { used: "10", ...policy("deny", "20") }),
      limitFeature("billed", { used: "12", ...policy("allow_and_bill") }),
      limitFeature("near", { used: "9.6", ...policy("deny") }),
      limitFeature("unread", policy("deny")),
      limitFeature("credits", { remaining: "5", ...policy("deny") }, { type: "on" }),
      limitFeature("resourced", { reason: "resource_required" }),
    ],
  };
  const { fetch } = server([{ status: 200, body: snapshot }]);
  const meteroid = createMeteroid({ autoRefresh: false, fetch, getToken: () => "tok" });
  await meteroid.refresh();
  const answer = (feature: string, requested?: number) => {
    const { allowed, reason, nearLimit, inOverage } = meteroid.check(feature, { requested });
    return { allowed, reason, nearLimit, inOverage };
  };
  assert.deepEqual(answer("seats"), { allowed: false, reason: "limit_reached", nearLimit: true, inOverage: false });
  assert.equal(answer("graced").allowed, true, "10 used of 10, 20% grace");
  assert.equal(answer("graced", 2).allowed, true);
  assert.equal(answer("graced", 3).reason, "limit_reached");
  assert.deepEqual(answer("billed"), { allowed: true, reason: undefined, nearLimit: false, inOverage: true });
  assert.deepEqual(answer("near"), { allowed: false, reason: "limit_reached", nearLimit: true, inOverage: false });
  assert.equal(answer("near", 0.4).allowed, true);
  assert.equal(answer("unread").reason, "usage_unavailable", "fails closed, as the server");
  assert.equal(answer("credits", 5).allowed, true);
  assert.equal(answer("credits", 6).reason, "credit_exhausted");
  assert.equal(answer("resourced").reason, "resource_required");
  assert.equal(answer("nope").reason, "not_entitled");
});

test("a refresh revalidates the snapshot by its etag, keeping it on a 304", async () => {
  const calls: (string | null)[] = [];
  const fetch = async (_input: string | URL | Request, init?: RequestInit) => {
    calls.push(new Headers(init?.headers).get("if-none-match"));
    return calls.length === 1
      ? new Response(JSON.stringify(SNAPSHOT), { status: 200, headers: { "content-type": "application/json", etag: "e1" } })
      : new Response(null, { status: 304, headers: { etag: "e1" } });
  };
  const meteroid = createMeteroid({ autoRefresh: false, fetch, getToken: () => "tok", maxRetries: 0 });
  await meteroid.refresh();
  await meteroid.refresh();
  assert.deepEqual(calls, [null, "e1"]);
  assert.equal(meteroid.getSnapshot().status, "ready");
  assert.equal(meteroid.check("sso").allowed, true);
});

test("a publishable key reads anonymously, without a token", async () => {
  const { calls, fetch } = server([{ status: 200, body: { family: { id: "pf_1", code: "cloud" }, name: "Cloud", currency: "EUR", options: [], currencies: [], cards: [] } }]);
  const meteroid = createMeteroid({ fetch, publishableKey: "pk_test" });
  const page = await meteroid.use(PricingPages).retrieve("cloud");
  assert.equal(page.name, "Cloud");
  assert.deepEqual(calls, [{ url: "https://api.meteroid.com/api/client/v2/pricing-pages/cloud", authorization: "Bearer pk_test" }]);
  assert.throws(() => createMeteroid({}));
});

test("an embed's URL carries the token, the view and the overrides given", () => {
  const url = new URL(
    embedUrl("https://portal.acme.test/", "tok", { view: "invoices", accent: "#C6F94E", count: 3, onNavigate: () => undefined }),
  );
  assert.equal(url.origin + url.pathname, "https://portal.acme.test/portal/customer");
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    token: "tok",
    embed: "invoices",
    accent: "#C6F94E",
    count: "3",
    nav: "host",
  });
});
