import { mountEmbed, type Meteroid, type PaymentMethodEvent } from "@meteroid/browser";
import { afterEach, expect, it, vi } from "vitest";

const ORIGIN = "https://portal.acme.test";

afterEach(() => {
  document.body.innerHTML = "";
});

const fakeMeteroid = () =>
  ({
    portal: async () => ({ url: ORIGIN, token: "tok" }),
    refresh: vi.fn(async () => undefined),
  }) as unknown as Meteroid & { refresh: ReturnType<typeof vi.fn> };

const post = (iframe: HTMLIFrameElement, data: unknown, origin = ORIGIN) =>
  window.dispatchEvent(new MessageEvent("message", { data, origin, source: iframe.contentWindow }));

it("tells the page a payment method set up in a provider tab arrived, and refreshes", async () => {
  const meteroid = fakeMeteroid();
  const seen: PaymentMethodEvent[] = [];
  const container = document.body.appendChild(document.createElement("div"));
  await mountEmbed(meteroid, container, { view: "payment-methods", onPaymentMethod: (e) => seen.push(e) });
  const iframe = container.querySelector("iframe")!;

  post(iframe, { type: "meteroid:payment-method", status: "succeeded", paymentMethodId: "pm_1" });
  post(iframe, { type: "meteroid:payment-method", status: "processing" });

  expect(seen).toEqual([{ status: "succeeded", paymentMethodId: "pm_1" }, { status: "processing" }]);
  expect(meteroid.refresh).toHaveBeenCalledTimes(2);
});

it("tells the page a set-up failed or was left, without refreshing", async () => {
  const meteroid = fakeMeteroid();
  const seen: PaymentMethodEvent[] = [];
  const container = document.body.appendChild(document.createElement("div"));
  await mountEmbed(meteroid, container, { onPaymentMethod: (e) => seen.push(e) });
  const iframe = container.querySelector("iframe")!;

  post(iframe, { type: "meteroid:payment-method", status: "failed" });
  post(iframe, { type: "meteroid:payment-method", status: "canceled" });

  expect(seen).toEqual([{ status: "failed" }, { status: "canceled" }]);
  expect(meteroid.refresh).not.toHaveBeenCalled();
});

it("ignores the message from another origin", async () => {
  const meteroid = fakeMeteroid();
  const onPaymentMethod = vi.fn();
  const container = document.body.appendChild(document.createElement("div"));
  await mountEmbed(meteroid, container, { onPaymentMethod });

  post(container.querySelector("iframe")!, { type: "meteroid:payment-method", status: "succeeded" }, "https://evil.test");

  expect(onPaymentMethod).not.toHaveBeenCalled();
});
