import type { Meteroid } from "./meteroid.js";

/** Which view the embedded portal renders. */
export type EmbedView =
  | "portal"
  | "plan"
  | "subscriptions"
  | "subscription"
  | "usage"
  | "invoices"
  | "payment-methods"
  | "cancel";

export type EmbedAppearance = {
  theme?: "light" | "dark" | undefined;
  /** Hex accent, e.g. `#C6F94E`. */
  accent?: string | undefined;
  radius?: "Sharp" | "Modern" | "Rounded" | undefined;
  bg?: string | undefined;
  surface?: string | undefined;
  text?: string | undefined;
  border?: string | undefined;
};

export type EmbedOptions = EmbedAppearance & {
  view?: EmbedView | undefined;
  /** Initial height in px; the embed resizes itself. Default 240. */
  height?: number | undefined;
  className?: string | undefined;
  /** Rows per page of the compact `invoices` view. */
  count?: number | undefined;
  /** The subscription of the `subscription` and `cancel` views. */
  subscriptionId?: string | undefined;
  /** Handles the embed's navigation (`portal`, `subscriptions`, `usage`, `invoices`, `settings`) instead of a new tab. */
  onNavigate?: ((target: string) => void) | undefined;
  /** How a card or mandate set-up on a provider's page (opened in a new tab) ended. */
  onPaymentMethod?: ((event: PaymentMethodEvent) => void) | undefined;
};

export type PaymentMethodStatus = "succeeded" | "processing" | "failed" | "canceled";

export type PaymentMethodEvent = {
  /** As a `return_url`'s `meteroid_status`: `processing` while the provider confirms it. */
  status: PaymentMethodStatus;
  paymentMethodId?: string | undefined;
};

export type CancelFlowOutcome = "saved" | "contact_requested" | "cancelled" | "closed";

export type CancelFlowResult = {
  outcome: CancelFlowOutcome;
  /** YYYY-MM-DD; absent when the customer closed the flow or asked to be contacted. */
  effectiveDate?: string | undefined;
};

export type EmbedMessage =
  | { type: "meteroid:resize"; height: number }
  | { type: "meteroid:navigate"; target: string }
  | { type: "meteroid:cancel-flow"; outcome: CancelFlowOutcome; effectiveDate?: string }
  | { type: "meteroid:payment-method"; status: PaymentMethodStatus; paymentMethodId?: string };

export type EmbedHandle = { destroy(): void };

const LOAD_TIMEOUT_MS = 15_000;
const STATUSES: readonly PaymentMethodStatus[] = ["succeeded", "processing", "failed", "canceled"];
const OUTCOMES: readonly CancelFlowOutcome[] = ["saved", "contact_requested", "cancelled", "closed"];

/** The iframe URL of a view of the portal at `portalUrl`, for `token`. */
export function embedUrl(portalUrl: string, token: string, options: EmbedOptions = {}): string {
  const params = new URLSearchParams({ token, embed: options.view ?? "portal" });
  const optional: [string, string | number | undefined][] = [
    ["theme", options.theme],
    ["accent", options.accent],
    ["radius", options.radius],
    ["bg", options.bg],
    ["surface", options.surface],
    ["text", options.text],
    ["border", options.border],
    ["count", options.count],
    ["subscription", options.subscriptionId],
  ];
  for (const [name, value] of optional) {
    if (value !== undefined && value !== "") params.set(name, String(value));
  }
  if (options.onNavigate) params.set("nav", "host");
  return `${portalUrl.replace(/\/+$/, "")}/portal/customer?${params}`;
}

function listen(iframe: HTMLIFrameElement, origin: string, handle: (message: EmbedMessage) => void): () => void {
  const onMessage = (event: MessageEvent) => {
    if (event.origin !== origin) return;
    if (!iframe.contentWindow || event.source !== iframe.contentWindow) return;
    const data = event.data as { type?: unknown } | null;
    if (typeof data?.type === "string" && data.type.startsWith("meteroid:")) handle(data as EmbedMessage);
  };
  window.addEventListener("message", onMessage);
  return () => window.removeEventListener("message", onMessage);
}

function frame(src: string, title: string): HTMLIFrameElement {
  const iframe = document.createElement("iframe");
  iframe.src = src;
  iframe.title = title;
  iframe.setAttribute("allow", "payment");
  return iframe;
}

/** Mounts a view of the customer's portal in `target`, sized by the embed. */
export async function mountEmbed(
  meteroid: Meteroid,
  target: string | HTMLElement,
  options: EmbedOptions = {},
): Promise<EmbedHandle> {
  const container = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!container) throw new Error(`Embed target not found: ${String(target)}`);
  const { url, token } = await meteroid.portal();
  const src = embedUrl(url, token, options);
  const iframe = frame(src, "Billing");
  // `normal` as the embed's root: a host page in a dark `color-scheme` would otherwise get an opaque canvas.
  Object.assign(iframe.style, {
    width: "100%",
    border: "none",
    display: "block",
    colorScheme: "normal",
    height: `${options.height ?? 240}px`,
  });
  if (options.className) iframe.className = options.className;
  const stop = listen(iframe, new URL(src).origin, (message) => {
    if (message.type === "meteroid:resize" && typeof message.height === "number") {
      iframe.style.height = `${message.height}px`;
    } else if (message.type === "meteroid:navigate") {
      options.onNavigate?.(message.target);
    } else if (message.type === "meteroid:cancel-flow") {
      void meteroid.refresh().catch(() => undefined);
    } else if (message.type === "meteroid:payment-method") {
      const status = STATUSES.includes(message.status) ? message.status : "failed";
      if (status === "succeeded" || status === "processing") void meteroid.refresh().catch(() => undefined);
      options.onPaymentMethod?.(
        typeof message.paymentMethodId === "string" ? { status, paymentMethodId: message.paymentMethodId } : { status },
      );
    }
  });
  container.appendChild(iframe);
  return {
    destroy() {
      stop();
      iframe.remove();
    },
  };
}

/** Runs a subscription's cancel flow over the page; resolves with how it ended, the overlay removed. */
export async function openCancelFlow(
  meteroid: Meteroid,
  subscriptionId: string,
  appearance: EmbedAppearance = {},
): Promise<CancelFlowResult> {
  const { url, token } = await meteroid.portal();
  const src = embedUrl(url, token, { ...appearance, view: "cancel", subscriptionId });
  const iframe = frame(src, "Cancel subscription");
  Object.assign(iframe.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    border: "none",
    background: "transparent",
    colorScheme: "normal",
    zIndex: "2147483647",
  });
  return new Promise((resolve, reject) => {
    const overflow = document.body.style.overflow;
    const close = () => {
      stop();
      clearTimeout(timer);
      removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      iframe.remove();
      void meteroid.refresh().catch(() => undefined);
    };
    const stop = listen(iframe, new URL(src).origin, (message) => {
      if (message.type !== "meteroid:cancel-flow") return;
      close();
      const outcome = OUTCOMES.includes(message.outcome) ? message.outcome : "closed";
      resolve(typeof message.effectiveDate === "string" ? { outcome, effectiveDate: message.effectiveDate } : { outcome });
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      resolve({ outcome: "closed" });
    };
    const timer = setTimeout(() => {
      close();
      reject(new Error("The cancel flow did not load"));
    }, LOAD_TIMEOUT_MS);
    iframe.addEventListener("load", () => {
      clearTimeout(timer);
      iframe.focus();
    });
    addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    document.body.appendChild(iframe);
  });
}
