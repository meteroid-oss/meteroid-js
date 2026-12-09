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
