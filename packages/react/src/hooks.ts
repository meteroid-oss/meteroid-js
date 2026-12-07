import type {
  CancelFlowResult,
  ClientCustomer,
  ClientPricingPage,
  EmbedAppearance,
  FeatureAccess,
  Meteroid,
  MeteroidState,
  PricingPagesRetrieveOptions,
  Subscription,
} from "@meteroid/browser";
import { Customer, openCancelFlow, PricingPages, Subscriptions } from "@meteroid/browser";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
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

/** One feature (code or id), answered from the snapshot without a request. */
export function useEntitlement(feature: string): FeatureAccess & { loading: boolean } {
  const meteroid = useMeteroid();
  const state = useEntitlements();
  const access = meteroid && state.entitlements ? meteroid.check(feature) : { feature, allowed: false };
  return { ...access, loading: !state.entitlements && state.status !== "error" };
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
  useEffect(() => {
    if (!meteroid) return;
    let live = true;
    setState((s) => ({ ...s, loading: true }));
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

export function usePricingPage(family: string, options: PricingPagesRetrieveOptions = {}): Resource<ClientPricingPage> {
  return useResource((m) => m.use(PricingPages).retrieve(family, options), `${family}:${JSON.stringify(options)}`);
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
