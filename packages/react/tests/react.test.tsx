import { createMeteroid } from "@meteroid/browser";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Gate, MeteroidProvider, PricingTable, UsageMeter, useCustomer } from "../src/index.js";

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
      levels: [{ level: "customer", primary: true }],
      name: "SSO",
      type: "boolean",
      value: { type: "on" },
    },
    {
      custom_properties: {},
      feature: { code: "api_calls", id: "feat_2" },
      included_by: "customer",
      levels: [{ level: "customer", primary: true, used: "250", remaining: "750" }],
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
  "/api/client/v2/customer": { id: "cus_1", name: "Acme", type: "company", currency: "EUR" },
};

function client() {
  const fetch = async (input: string | URL | Request) => {
    const path = new URL(input instanceof Request ? input.url : String(input)).pathname;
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
