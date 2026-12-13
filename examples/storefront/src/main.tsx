import { Invoices, type Invoice } from "@meteroid/browser";
import {
  Gate,
  MeteroidProvider,
  PricingTable,
  useCustomer,
  useEntitlements,
  usePlanChange,
  useResource,
  useSubscriptions,
  useUsage,
} from "@meteroid/react";
import { createRoot } from "react-dom/client";

const ENV = {
  publishableKey: import.meta.env.METEROID_PUBLISHABLE_KEY as string,
  apiUrl: import.meta.env.METEROID_API_URL as string,
  family: (import.meta.env.METEROID_FAMILY as string) || undefined,
  feature: import.meta.env.METEROID_FEATURE as string,
};

const getToken = () => fetch("/billing-token", { method: "POST" }).then((r) => r.json());

function Account() {
  const customer = useCustomer();
  const subscriptions = useSubscriptions();
  const entitlements = useEntitlements();
  const invoices = useResource(async (m) => (await m.use(Invoices).list()).data as Invoice[], "invoices");
  if (customer.error) return <p data-testid="error">{String(customer.error)}</p>;
  return (
    <section>
      <h2 data-testid="customer">{customer.data?.name ?? "loading"}</h2>
      <p data-testid="entitlements-status">{entitlements.status}</p>
      <button type="button" onClick={() => void entitlements.refresh()}>
        Refresh entitlements
      </button>
      <ul data-testid="subscriptions">
        {subscriptions.data?.map((s) => (
          <li key={s.id}>
            {s.planName} · {s.status}
          </li>
        ))}
      </ul>
      <p data-testid="invoices">{invoices.data ? `${invoices.data.length} invoices` : "loading"}</p>
      <Gate feature={ENV.feature} fallback={<p data-testid="gate">locked</p>} loading={<p data-testid="gate">checking</p>}>
        <p data-testid="gate">unlocked</p>
      </Gate>
      <Gate feature="no-such-feature" fallback={<p data-testid="gate-missing">locked</p>}>
        <p data-testid="gate-missing">unlocked</p>
      </Gate>
      {subscriptions.data?.[0] ? <Usage subscriptionId={subscriptions.data[0].id} /> : null}
      <ChangePlan subscriptionId={subscriptions.data?.[0]?.id} />
    </section>
  );
}

function Usage({ subscriptionId }: { subscriptionId: string }) {
  const usage = useUsage(subscriptionId);
  if (usage.error) return <p data-testid="usage">{String(usage.error)}</p>;
  return <p data-testid="usage">{usage.data ? `${usage.data.metrics.length} metrics` : "loading"}</p>;
}

function ChangePlan({ subscriptionId }: { subscriptionId: string | undefined }) {
  const change = usePlanChange(subscriptionId);
  return (
    <div data-testid="pricing-customer">
      <PricingTable family={ENV.family} onSelect={(card) => void change.select({ plan: card.plan.code })} />
      {change.preview ? (
        <div data-testid="plan-change">
          <p data-testid="plan-change-preview">
            {change.preview.direction} to {change.preview.planName} on {change.preview.effectiveDate}
          </p>
          <button type="button" disabled={change.status === "confirming"} onClick={() => void change.confirm()}>
            Confirm
          </button>
        </div>
      ) : null}
      {change.result ? (
        <p data-testid="plan-change-result" data-scheduled={change.result.scheduledChange}>
          {change.result.status}
        </p>
      ) : null}
      {change.error ? <p data-testid="plan-change-error">{String(change.error)}</p> : null}
    </div>
  );
}

function Pricing() {
  return (
    <div data-testid="pricing-anonymous">
      <PricingTable family={ENV.family} />
    </div>
  );
}

const anonymous = new URLSearchParams(location.search).has("anonymous");

createRoot(document.getElementById("root")!).render(
  anonymous ? (
    <MeteroidProvider publishableKey={ENV.publishableKey} apiUrl={ENV.apiUrl}>
      <Pricing />
    </MeteroidProvider>
  ) : (
    <MeteroidProvider getToken={getToken} customerKey="signed-in">
      <Account />
    </MeteroidProvider>
  ),
);
