import { mountEmbed, type CardEligibility, type EmbedOptions, type PricingCard, type PricingPagesRetrieveOptions } from "@meteroid/browser";
import { useEffect, useRef, type ReactNode } from "react";
import { useEntitlement, usePricingPage } from "./hooks.js";
import { useMeteroid } from "./provider.js";

export type GateProps = {
  /** Feature code or id. */
  feature: string;
  /** The units about to be used; 1 by default. */
  requested?: number | undefined;
  /** Shown when the customer is not entitled. */
  fallback?: ReactNode;
  /** Shown until the entitlements are loaded; `fallback` by default. */
  loading?: ReactNode;
  children?: ReactNode;
};

/** Renders its children when the customer is entitled to `feature`. */
export function Gate({ feature, requested, fallback = null, loading, children }: GateProps) {
  const access = useEntitlement(feature, { requested });
  if (access.loading) return <>{loading === undefined ? fallback : loading}</>;
  return <>{access.allowed ? children : fallback}</>;
}

export type UsageMeterProps = {
  feature: string;
  /** Renders the meter yourself; a `<meter>` with "used / limit" by default. */
  children?: (usage: { used: number; limit: number; ratio: number }) => ReactNode;
  className?: string;
};

/** The usage of a `limit` feature against its limit; nothing when it has none. */
export function UsageMeter({ feature, children, className }: UsageMeterProps) {
  const access = useEntitlement(feature);
  if (access.limit === undefined) return null;
  const used = Number(access.used ?? 0);
  const limit = Number(access.limit);
  const ratio = limit > 0 ? Math.min(used / limit, 1) : 1;
  if (children) return <>{children({ used, limit, ratio })}</>;
  return (
    <div className={className} data-meteroid-usage={feature}>
      <meter min={0} max={limit} value={used} />
      <span>
        {used} / {limit}
      </span>
    </div>
  );
}

export type PricingTableProps = {
  /** Product family code or id; the customer's family, else the tenant's default, when left out. */
  family?: string;
  options?: PricingPagesRetrieveOptions;
  /** Renders a card yourself; `eligibility` is set with a customer token. */
  renderCard?: (card: PricingCard, eligibility: CardEligibility | undefined) => ReactNode;
  /** Called with the plan chosen in the default rendering. */
  onSelect?: (card: PricingCard, eligibility: CardEligibility | undefined) => void;
  className?: string;
};

const ACTIONS: Record<string, string> = { current: "Current plan", upgrade: "Upgrade", downgrade: "Downgrade" };

/** A product family's pricing page, unstyled: `data-meteroid-*` attributes to style it. */
export function PricingTable({ family, options, renderCard, onSelect, className }: PricingTableProps) {
  const page = usePricingPage(family, options);
  if (!page.data) return null;
  const eligibility = page.data.customer?.eligibility ?? {};
  return (
    <div className={className} data-meteroid-pricing={page.data.family.code}>
      {page.data.cards.map((card) => {
        const place = eligibility[card.plan.code];
        if (renderCard) return <div key={card.plan.code}>{renderCard(card, place)}</div>;
        return (
          <section key={card.plan.code} data-meteroid-card={card.plan.code} data-eligibility={place}>
            <h3>{card.name}</h3>
            {card.price && !card.hidePrice ? (
              <p data-meteroid-price>
                {card.price.fromLowest ? "From " : ""}
                {card.price.leadPrice} {page.data!.currency}
                {card.price.cadence ? ` / ${card.price.cadence}` : ""}
              </p>
            ) : null}
            <button type="button" disabled={place === "current"} onClick={() => onSelect?.(card, place)}>
              {place ? ACTIONS[place] ?? place : card.salesLed ? "Contact sales" : "Choose"}
            </button>
          </section>
        );
      })}
    </div>
  );
}

export type BillingEmbedProps = EmbedOptions & { style?: React.CSSProperties };

/** A view of the customer's portal, in an iframe sized by the embed. */
export function BillingEmbed({ style, ...options }: BillingEmbedProps) {
  const meteroid = useMeteroid();
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useRef(options.onNavigate);
  navigate.current = options.onNavigate;
  const paymentMethod = useRef(options.onPaymentMethod);
  paymentMethod.current = options.onPaymentMethod;
  const { onNavigate, onPaymentMethod: _, ...settings } = options;
  const key = JSON.stringify(settings);
  useEffect(() => {
    const el = ref.current;
    if (!meteroid || !el) return;
    let destroy: (() => void) | undefined;
    let live = true;
    void mountEmbed(meteroid, el, {
      ...settings,
      onNavigate: onNavigate ? (target) => navigate.current?.(target) : undefined,
      onPaymentMethod: (event) => paymentMethod.current?.(event),
    }).then((handle) => {
      if (live) destroy = () => handle.destroy();
      else handle.destroy();
    });
    return () => {
      live = false;
      destroy?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meteroid, key, onNavigate === undefined]);
  return <div ref={ref} style={style} />;
}
