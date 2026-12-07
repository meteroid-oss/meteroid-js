# @meteroid/react

React bindings for Meteroid's client API, over [`@meteroid/browser`](../browser).

```sh
npm install @meteroid/react @meteroid/browser
```

```tsx
import { BillingEmbed, Gate, MeteroidProvider, PricingTable, UsageMeter } from "@meteroid/react";

<MeteroidProvider
  getToken={() => fetch("/billing-token", { method: "POST" }).then((r) => r.json())}
  customerKey={org.id}
>
  <Gate feature="sso" fallback={<UpgradePrompt />}>
    <SsoSettings />
  </Gate>
  <UsageMeter feature="api_calls" />
  <PricingTable family="cloud" onSelect={(card, eligibility) => openCheckout(card.plan.code)} />
  <BillingEmbed view="invoices" theme="dark" />
</MeteroidProvider>
```

- `MeteroidProvider` takes `@meteroid/browser`'s options, or a `client` you created; a new
  `customerKey` (sign-out, another organization) starts a new client.
- `useEntitlement(feature)`, `useEntitlements()`: answered from the snapshot, re-rendered as it
  refreshes.
- `useCustomer()`, `useSubscriptions()`, `usePricingPage(family)`, `useResource(load, key)`:
  `{ data, error, loading, reload }`.
- `useCancelFlow()` opens a subscription's cancel flow over the page and resolves with how it ended.
- Without a signed-in customer, `<MeteroidProvider publishableKey="pk_…">` renders
  `<PricingTable>` for anyone.
