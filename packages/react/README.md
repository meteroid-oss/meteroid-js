# @meteroid/react

React bindings for Meteroid's client API, over [`@meteroid/browser`](../browser).

```sh
npm install @meteroid/react @meteroid/browser
```

```tsx
import { BillingEmbed, Gate, MeteroidProvider, PricingTable, UsageMeter, usePlanChange } from "@meteroid/react";

function Plans({ subscriptionId }: { subscriptionId: string }) {
  const change = usePlanChange(subscriptionId);
  return (
    <>
      <PricingTable onSelect={(card) => change.select({ plan: card.plan.code })} />
      {change.preview && <button onClick={change.confirm}>{change.preview.direction} to {change.preview.planName}</button>}
    </>
  );
}

<MeteroidProvider
  getToken={() => fetch("/billing-token", { method: "POST" }).then((r) => r.json())}
  customerKey={org.id}
>
  <Gate feature="sso" fallback={<UpgradePrompt />}>
    <SsoSettings />
  </Gate>
  <UsageMeter feature="api_calls" />
  <Plans subscriptionId={subscription.id} />
  <BillingEmbed view="invoices" theme="dark" />
</MeteroidProvider>
```

- `MeteroidProvider` takes `@meteroid/browser`'s options, or a `client` you created; a new
  `customerKey` (sign-out, another organization) starts a new client.
- `useEntitlement(feature)`, `useEntitlements()`: answered from the snapshot, re-rendered as it
  refreshes.
- `<PricingTable>` and `usePricingPage(family?)` read the customer's family, else the tenant's
  default, when given none.
- `useCustomer()`, `useSubscriptions()`, `usePricingPage(family?)`, `useResource(load, key)`:
  `{ data, error, loading, reload }`.
- `usePlanChange(subscriptionId)`: `select(change)` previews it (`preview`: direction, effective date,
  proration), `confirm()` makes it, going to the checkout when the upgrade is paid online
  (`{ redirect: false }` to handle `result.checkoutUrl` yourself); the entitlements refresh once a
  change is in force.
- `useUsage(subscriptionId)`: the usage of each metric the subscription bills, this period.
- `<BillingEmbed onPaymentMethod={…}>` hears how a card or mandate set-up on a provider's page,
  which opens in a new tab, ended: `succeeded`, `processing`, `failed` or `canceled`, as a
  `return_url`'s `meteroid_status`; the entitlements refresh when a method arrives.
- `useCancelFlow()` opens a subscription's cancel flow over the page and resolves with how it ended.
- Without a signed-in customer, `<MeteroidProvider publishableKey="pk_…">` renders
  `<PricingTable>` for anyone.
