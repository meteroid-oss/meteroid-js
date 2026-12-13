// The storefront example in a real browser against a real instance: METEROID_API_URL,
// METEROID_SECRET_KEY, METEROID_PUBLISHABLE_KEY, METEROID_CUSTOMER (with a current subscription
// to a self-serve plan), METEROID_FEATURE (one the customer has), and optionally METEROID_FAMILY
// (the page read without one otherwise) and METEROID_CUSTOMER_NAME, from the environment or the JSON file METEROID_E2E_ENV names. A plan
// change it confirms is a downgrade only, scheduled, and revoked with the secret key once checked.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { after, before, describe, it } from "node:test";
import { chromium } from "playwright";

const file = process.env.METEROID_E2E_ENV;
const env = { ...(file ? JSON.parse(readFileSync(file, "utf8")) : {}), ...process.env };
const REQUIRED = ["METEROID_API_URL", "METEROID_SECRET_KEY", "METEROID_PUBLISHABLE_KEY", "METEROID_CUSTOMER", "METEROID_FEATURE"];
const missing = REQUIRED.filter((name) => !env[name]);
const APP = "http://localhost:5199";
const API = env.METEROID_API_URL?.replace(/\/+$/, "");
const PRICING = env.METEROID_FAMILY ? `/pricing-pages/${env.METEROID_FAMILY}` : "/pricing-page";

describe("storefront", { skip: missing.length ? `set ${missing.join(", ")}` : false }, () => {
  let server;
  let browser;

  before(async () => {
    server = spawn(process.execPath, [new URL("../node_modules/vite/bin/vite.js", import.meta.url).pathname, "--logLevel", "error"], {
      detached: true,
      cwd: new URL("../examples/storefront", import.meta.url),
      env: Object.fromEntries(Object.entries(env).filter(([, v]) => typeof v === "string")),
      stdio: ["ignore", "inherit", "inherit"],
    });
    for (let i = 0; i < 120; i++) {
      if (await fetch(APP).then((r) => r.ok, () => false)) break;
      await new Promise((r) => setTimeout(r, 500));
    }
    const executablePath = process.env.CHROMIUM_PATH ?? (existsSync("/opt/pw-browsers/chromium") ? "/opt/pw-browsers/chromium" : undefined);
    browser = await chromium.launch(executablePath ? { executablePath } : {});
  });

  after(async () => {
    await browser?.close();
    if (server?.pid) process.kill(-server.pid);
  });

  /** A page of the app, recording its calls to the API and what went wrong in it. */
  async function open(path) {
    const page = await browser.newPage();
    const calls = [];
    const problems = [];
    page.on("request", (request) => {
      if (request.url().startsWith(API)) calls.push({ method: request.method(), url: request.url(), headers: request.headers() });
    });
    page.on("requestfailed", (request) => problems.push(`${request.url()}: ${request.failure()?.errorText}`));
    page.on("pageerror", (error) => problems.push(String(error)));
    page.on("response", (response) => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`));
    await page.goto(`${APP}${path}`);
    return { page, calls, problems };
  }

  it("shows the signed-in customer's account, gated and priced for them", async () => {
    const { page, calls, problems } = await open("/");
    const text = (id) => page.getByTestId(id).textContent();
    await page.getByTestId("customer").filter({ hasNotText: "loading" }).waitFor();
    if (env.METEROID_CUSTOMER_NAME) assert.equal(await text("customer"), env.METEROID_CUSTOMER_NAME);
    await page.getByTestId("gate").filter({ hasText: "unlocked" }).waitFor();
    assert.equal(await text("gate-missing"), "locked");
    await page.getByTestId("invoices").filter({ hasText: "invoices" }).waitFor();
    await page.locator("[data-testid=subscriptions] li").first().waitFor();
    await page.getByTestId("usage").filter({ hasText: "metrics" }).waitFor();
    const current = page.getByRole("button", { name: "Current plan" });
    await current.waitFor();
    assert.equal(await current.isDisabled(), true);

    const revalidated = page.waitForResponse((r) => r.url().startsWith(`${API}/api/client/v2/entitlements`) && r.status() === 304);
    await page.getByRole("button", { name: "Refresh entitlements" }).click();
    await revalidated;
    assert.equal(await text("gate"), "unlocked", "a 304 keeps the snapshot");

    const paths = calls.map((c) => `${c.method} ${new URL(c.url).pathname}`);
    for (const path of ["/customer", "/entitlements", "/subscriptions", "/invoices", PRICING]) {
      assert.ok(paths.includes(`GET /api/client/v2${path}`), `${path} in ${paths}`);
    }
    assert.ok(paths.some((p) => /^GET \/api\/client\/v2\/subscriptions\/[^/]+\/usage$/.test(p)), `usage in ${paths}`);
    for (const call of calls.filter((c) => c.method === "GET")) {
      assert.match(call.headers.authorization ?? "", /^Bearer (?!pk_)/, call.url);
      assert.equal(call.headers["user-agent"]?.includes("MeteroidClient"), false, "no SDK user agent");
    }
    assert.ok(!calls.some((c) => c.headers.authorization?.includes(env.METEROID_SECRET_KEY)), "the secret key stays on the server");
    assert.deepEqual(problems, []);
    await page.close();
  });

  it("previews the change to another plan of the pricing page, and schedules a downgrade", async (t) => {
    const { page, calls, problems } = await open("/");
    await page.getByRole("button", { name: "Current plan" }).waitFor();
    const other = page.getByRole("button", { name: /^(Upgrade|Downgrade)$/ }).first();
    if ((await other.count()) === 0) return t.skip("no other plan on the pricing page");
    const previewed = page.waitForResponse((r) => r.url().endsWith("/plan-change/preview"));
    await other.click();
    // Self-service plan change is in the Enterprise edition: an open-source instance answers 404.
    if ((await previewed).status() === 404) return t.skip("plan change is not served by this instance (Enterprise edition)");
    const preview = page.getByTestId("plan-change-preview");
    await preview.waitFor();
    const text = await preview.textContent();
    assert.match(text, /^(upgrade|downgrade|lateral) to .+ on \d{4}-\d{2}-\d{2}$/);
    assert.deepEqual(problems, []);
    // An upgrade would charge the customer or send them to a checkout: only a downgrade is confirmed.
    if (!text.startsWith("downgrade")) return t.skip(`not confirmed: ${text}`);
    await page.getByRole("button", { name: "Confirm" }).click();
    const result = page.getByTestId("plan-change-result");
    await result.waitFor();
    const scheduled = await result.getAttribute("data-scheduled");
    const confirm = calls.find((c) => c.method === "POST" && c.url.endsWith("/plan-change"));
    const subscription = new URL(confirm.url).pathname.split("/").at(-2);
    try {
      assert.equal(await result.textContent(), "scheduled");
      assert.match(scheduled ?? "", /^sev_/);
      assert.match(confirm.headers.authorization ?? "", /^Bearer (?!pk_)/);
      assert.deepEqual(problems, []);
    } finally {
      if (scheduled) {
        const revoked = await fetch(`${API}/api/v2/subscriptions/${subscription}/schedule/${scheduled}`, {
          method: "DELETE",
          headers: { authorization: `Bearer ${env.METEROID_SECRET_KEY}` },
        });
        assert.ok(revoked.ok, `revoking ${scheduled}: ${revoked.status} ${await revoked.text()}`);
      }
      await page.close();
    }
  });

  it("shows the pricing page to anyone with the publishable key", async () => {
    const { page, calls, problems } = await open("/?anonymous");
    await page.locator("[data-testid=pricing-anonymous] [data-meteroid-card]").first().waitFor();
    assert.equal(await page.getByRole("button", { name: "Current plan" }).count(), 0);
    assert.deepEqual(
      calls.map((c) => [new URL(c.url).pathname, c.headers.authorization?.startsWith("Bearer pk_")]),
      [[`/api/client/v2${PRICING}`, true]],
    );
    assert.deepEqual(problems, []);
    await page.close();
  });
});
