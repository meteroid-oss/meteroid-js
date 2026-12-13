import { createMeteroid } from "@meteroid/browser";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Gate, MeteroidProvider, PricingTable, UsageMeter, useCustomer, usePlanChange } from "../src/index.js";

afterEach(cleanup);

const ENTITLEMENTS = {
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
      feature: { code: "api_calls", id: "feat_2" },
      included_by: "customer",
      levels: [{ level: "customer", primary: true, used: "250", value: { type: "limit", limit: "1000" } }],
      name: "API calls",
      type: "limit",
      value: { type: "limit", limit: "1000" },
    },
  ],
};

const PAGE = {
  family: { id: "pf_1", code: "cloud" },
  name: "Cloud",
  currency: "EUR",
  options: [],
  currencies: ["EUR"],
  cards: ["starter", "pro"].map((code) => ({
    plan: { id: `plan_${code}`, code },
    name: code === "pro" ? "Pro" : "Starter",
    free: false,
    popular: false,
    sales_led: false,
    hide_price: false,
    highlights: [],
    options: [],
  })),
  customer: { subscription: { id: "sub_1" }, eligibility: { starter: "current", pro: "upgrade" } },
};

const ROUTES: Record<string, unknown> = {
  "/api/client/v2/entitlements": ENTITLEMENTS,
  "/api/client/v2/pricing-pages/cloud": PAGE,
  "/api/client/v2/pricing-page": PAGE,
  "/api/client/v2/customer": { id: "cus_1", name: "Acme", type: "company", currency: "EUR" },
  "/api/client/v2/subscriptions/sub_1/plan-change/preview": {
    plan: { id: "plan_pro", code: "pro" },
    plan_name: "Pro",
    effective_date: "2026-12-07",
    direction: "upgrade",
    applies_now: true,
    currency: "EUR",
    charges: [],
  },
  "/api/client/v2/subscriptions/sub_1/plan-change": {
    status: "completed",
    direction: "upgrade",
    effective_date: "2026-12-07",
    invoice_pending: true,
  },
};

function client(calls: string[] = []) {
  const fetch = async (input: string | URL | Request, init?: RequestInit) => {
    const path = new URL(input instanceof Request ? input.url : String(input)).pathname;
    calls.push(`${init?.method ?? "GET"} ${path}${init?.body ? ` ${init.body}` : ""}`);
    const body = ROUTES[path];
    return new Response(JSON.stringify(body ?? { status: 404, code: "not_found" }), {
      status: body ? 200 : 404,
      headers: { "content-type": "application/json" },
    });
  };
  return createMeteroid({ fetch, getToken: () => "tok", maxRetries: 0 });
}

function Name() {
  const customer = useCustomer();
  return <span>{customer.data?.name ?? "…"}</span>;
}

describe("@meteroid/react", () => {
  it("gates on the snapshot, showing the fallback until it loads", async () => {
    render(
      <MeteroidProvider client={client()}>
        <Gate feature="sso" fallback={<span>upgrade</span>}>
          <span>sso settings</span>
        </Gate>
        <Gate feature="scim" fallback={<span>no scim</span>}>
          <span>scim settings</span>
        </Gate>
      </MeteroidProvider>,
    );
    await screen.findByText("sso settings");
    expect(screen.getByText("no scim")).toBeTruthy();
    expect(screen.queryByText("upgrade")).toBeNull();
  });

  it("meters a limit feature's usage", async () => {
    render(
      <MeteroidProvider client={client()}>
        <UsageMeter feature="api_calls">{({ used, limit, ratio }) => <span>{`${used}/${limit} ${ratio}`}</span>}</UsageMeter>
      </MeteroidProvider>,
    );
    await screen.findByText("250/1000 0.25");
  });

  it("renders the pricing page with the customer's place on it", async () => {
    render(
      <MeteroidProvider client={client()}>
        <PricingTable family="cloud" />
      </MeteroidProvider>,
    );
    const current = await screen.findByRole("button", { name: "Current plan" });
    expect((current as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByRole("button", { name: "Upgrade" })).toBeTruthy();
  });

  it("previews the plan chosen on the pricing page, then makes the change and refreshes", async () => {
    const calls: string[] = [];
    function Upgrade() {
      const change = usePlanChange("sub_1");
      return (
        <>
          <PricingTable onSelect={(card) => void change.select({ plan: card.plan.code })} />
          {change.preview ? (
            <button type="button" onClick={() => void change.confirm()}>
              {`${change.preview.direction} to ${change.preview.planName}`}
            </button>
          ) : null}
          {change.result ? <span>{change.result.status}</span> : null}
        </>
      );
    }
    render(
      <MeteroidProvider client={client(calls)}>
        <Upgrade />
      </MeteroidProvider>,
    );
    (await screen.findByRole("button", { name: "Upgrade" })).click();
    (await screen.findByRole("button", { name: "upgrade to Pro" })).click();
    await screen.findByText("completed");
    await waitFor(() => expect(calls.filter((c) => c === "GET /api/client/v2/entitlements")).toHaveLength(2));
    expect(calls).toContain("GET /api/client/v2/pricing-page");
    expect(calls.filter((c) => c.startsWith("POST"))).toEqual([
      'POST /api/client/v2/subscriptions/sub_1/plan-change/preview {"plan":"pro"}',
      'POST /api/client/v2/subscriptions/sub_1/plan-change {"plan":"pro"}',
    ]);
  });

  it("gates with a publishable key alone: no entitlements, so the fallback, never loading", async () => {
    render(
      <MeteroidProvider publishableKey="pk_test" apiUrl="http://localhost:1">
        <Gate feature="sso" fallback={<span>upgrade</span>} loading={<span>checking</span>}>
          <span>sso settings</span>
        </Gate>
      </MeteroidProvider>,
    );
    await screen.findByText("upgrade");
    expect(screen.queryByText("checking")).toBeNull();
  });

  it("reads a resource once the client exists", async () => {
    render(
      <MeteroidProvider client={client()}>
        <Name />
      </MeteroidProvider>,
    );
    await screen.findByText("Acme");
  });

  it("creates its client from the options and destroys it on unmount", async () => {
    const view = render(
      <MeteroidProvider getToken={() => "tok"} apiUrl="http://localhost:1" autoRefresh={false}>
        <Name />
      </MeteroidProvider>,
    );
    await waitFor(() => expect(screen.getByText("…")).toBeTruthy());
    act(() => view.unmount());
  });
});
