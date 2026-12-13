import type {
  CancelFlowResult,
  ClientCustomer,
  ClientPricingPage,
  EmbedAppearance,
  FeatureAccess,
  Meteroid,
  MeteroidState,
  PlanChange,
  PlanChangePreview,
  PlanChangeResult,
  PricingPagesRetrieveOptions,
  Subscription,
  UsageRetrieveOptions,
  UsageReport,
} from "@meteroid/browser";
import { Customer, openCancelFlow, PlanChanges, PricingPages, Subscriptions, Usage } from "@meteroid/browser";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useMeteroid } from "./provider.js";

const IDLE: MeteroidState = { status: "idle" };
const noop = () => () => undefined;

/** The entitlement snapshot and its loading state, re-rendering as it refreshes. */
export function useEntitlements(): MeteroidState & { refresh: () => Promise<void> } {
  const meteroid = useMeteroid();
  const state = useSyncExternalStore(
    meteroid?.subscribe ?? noop,
    meteroid ? meteroid.getSnapshot : () => IDLE,
    meteroid ? meteroid.getServerSnapshot : () => IDLE,
  );
  const refresh = useCallback(() => meteroid?.refresh() ?? Promise.resolve(), [meteroid]);
  return { ...state, refresh };
}

/**
 * One feature (code or id) for `requested` more units, answered from the snapshot without a
 * request. `loading` until the first snapshot, or while the client is being created.
 */
export function useEntitlement(feature: string, { requested }: { requested?: number | undefined } = {}): FeatureAccess & { loading: boolean } {
  const meteroid = useMeteroid();
  const state = useEntitlements();
  const access: FeatureAccess =
    meteroid && state.entitlements
      ? meteroid.check(feature, { requested })
      : { feature, allowed: false, nearLimit: false, inOverage: false };
  return { ...access, loading: !meteroid || (!state.entitlements && state.status === "loading") };
}

export type Resource<T> = {
  data: T | undefined;
  error: unknown;
  loading: boolean;
  reload: () => void;
};

/** Reads `load(meteroid)` once the client exists, again when `key` changes or on `reload()`. */
export function useResource<T>(load: (meteroid: Meteroid) => Promise<T>, key: string): Resource<T> {
  const meteroid = useMeteroid();
  const [version, setVersion] = useState(0);
  const [state, setState] = useState<{ data: T | undefined; error: unknown; loading: boolean }>({
    data: undefined,
    error: undefined,
    loading: true,
  });
  const loaded = useRef<{ meteroid: Meteroid; key: string } | undefined>(undefined);
  useEffect(() => {
    if (!meteroid) return;
    let live = true;
    const same = loaded.current?.meteroid === meteroid && loaded.current.key === key;
    loaded.current = { meteroid, key };
    // Another customer's or another key's data is not shown while this one loads.
    setState((s) => (same ? { ...s, loading: true } : { data: undefined, error: undefined, loading: true }));
    load(meteroid).then(
      (data) => live && setState({ data, error: undefined, loading: false }),
      (error: unknown) => live && setState((s) => ({ ...s, error, loading: false })),
    );
    return () => {
      live = false;
    };
    // `load` is keyed by `key`, so an inline function does not refetch on each render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meteroid, key, version]);
  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { ...state, reload };
}

export function useCustomer(): Resource<ClientCustomer> {
  return useResource((m) => m.use(Customer).retrieve(), "customer");
}

/** The customer's current subscriptions (first page, up to 100). */
export function useSubscriptions(): Resource<Subscription[]> {
  return useResource(async (m) => (await m.use(Subscriptions).list({ limit: 100 })).data, "subscriptions");
}

/** A family's pricing page; without one, the customer's family, else the tenant's default. */
export function usePricingPage(family?: string, options: PricingPagesRetrieveOptions = {}): Resource<ClientPricingPage> {
  return useResource(
    (m) => (family ? m.use(PricingPages).retrieve(family, options) : m.use(PricingPages).retrieveDefault(options)),
    `${family ?? ""}:${JSON.stringify(options)}`,
  );
}

/** Opens a subscription's cancel flow over the page; the entitlements refresh once it ends. */
export function useCancelFlow(appearance: EmbedAppearance = {}): (subscriptionId: string) => Promise<CancelFlowResult> {
  const meteroid = useMeteroid();
  return useCallback(
    (subscriptionId: string) => {
      if (!meteroid) return Promise.reject(new Error("Meteroid is not ready"));
      return openCancelFlow(meteroid, subscriptionId, appearance);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [meteroid, JSON.stringify(appearance)],
  );
}

/** A subscription's usage of each metric it bills, the current period unless `options` say otherwise. */
export function useUsage(subscriptionId: string, options: UsageRetrieveOptions = {}): Resource<UsageReport> {
  return useResource(
    (m) => m.use(Usage).retrieve(subscriptionId, options),
    `usage:${subscriptionId}:${JSON.stringify(options)}`,
  );
}

export type PlanChangeState = {
  /** The change previewed by `select`, and what it would bill and when. */
  change?: PlanChange;
  preview?: PlanChangePreview;
  result?: PlanChangeResult;
  error?: unknown;
  status: "idle" | "previewing" | "previewed" | "confirming" | "done" | "error";
  /** Previews moving to `change`, nothing written. */
  select: (change: PlanChange) => Promise<PlanChangePreview | undefined>;
  /** Makes the change previewed. A `checkout_required` result goes to its checkout unless `redirect` is false. */
  confirm: () => Promise<PlanChangeResult | undefined>;
  reset: () => void;
};

/** Previews then confirms a change of a subscription's plan; the entitlements refresh once it is made. */
export function usePlanChange(subscriptionId: string | undefined, { redirect = true } = {}): PlanChangeState {
  const meteroid = useMeteroid();
  const [state, setState] = useState<Pick<PlanChangeState, "change" | "preview" | "result" | "error" | "status">>({
    status: "idle",
  });
  const latest = useRef(0);
  const run = useCallback(
    async <T,>(busy: PlanChangeState["status"], call: () => Promise<T>, done: (value: T) => Partial<PlanChangeState>) => {
      const ticket = ++latest.current;
      setState((s) => ({ ...s, status: busy, error: undefined }));
      try {
        const value = await call();
        if (ticket === latest.current) setState((s) => ({ ...s, ...done(value) }));
        return value;
      } catch (error) {
        if (ticket === latest.current) setState((s) => ({ ...s, status: "error", error }));
        return undefined;
      }
    },
    [],
  );
  const select = useCallback(
    (change: PlanChange) => {
      if (!meteroid || !subscriptionId) return Promise.resolve(undefined);
      return run(
        "previewing",
        () => meteroid.use(PlanChanges).preview(subscriptionId, change),
        (preview) => ({ status: "previewed", change, preview }),
      );
    },
    [meteroid, subscriptionId, run],
  );
  const change = state.change;
  const confirming = useRef<Promise<PlanChangeResult | undefined> | undefined>(undefined);
  const confirm = useCallback(() => {
    if (!meteroid || !subscriptionId || !change) return Promise.resolve(undefined);
    // A second click while the first is in flight gets the same answer, not a second change.
    confirming.current ??= run(
      "confirming",
      async () => {
        const result = await meteroid.use(PlanChanges).confirm(subscriptionId, change);
        if (result.status === "checkout_required" && result.checkoutUrl && redirect) location.assign(result.checkoutUrl);
        else if (result.status === "completed") await meteroid.refresh().catch(() => undefined);
        return result;
      },
      (result) => ({ status: "done", result }),
    ).finally(() => {
      confirming.current = undefined;
    });
    return confirming.current;
  }, [meteroid, subscriptionId, change, redirect, run]);
  const reset = useCallback(() => {
    latest.current++;
    confirming.current = undefined;
    setState({ status: "idle" });
  }, []);
  return { ...state, select, confirm, reset };
}
