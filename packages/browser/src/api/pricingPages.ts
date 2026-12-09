// this file is @generated

import {
  type ClientPricingPage,
  ClientPricingPageSerializer,
} from "../models/clientPricingPage.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidClientRequest,
  type MeteroidClientRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `retrieveDefault`. */
export interface PricingPagesRetrieveDefaultOptions {
  /** A currency the ladder is sold in; the default when left out or not sold in. */
  currency?: string | undefined;
  /** An option alias of the page's switch; the first when left out or not on it. */
  option?: string | undefined;
}

/** The query and header parameters of `retrieve`. */
export interface PricingPagesRetrieveOptions {
  /** A currency the ladder is sold in; the default when left out or not sold in. */
  currency?: string | undefined;
  /** An option alias of the page's switch; the first when left out or not on it. */
  option?: string | undefined;
}

/**
 * The pricing pages operations, reached through the client's `pricingPages`, or on their own
 * from `createMeteroidClientContext(options)`, which bundles no other API.
 */
export class PricingPages {
  public constructor(private readonly requestCtx: MeteroidClientRequestContext) {}

  /**
   * Get the default pricing page
   *
   * The pricing page of the customer's family, the one its current subscription's plan is in,
   * with a customer token; else, and with a publishable key, of the tenant's default family (its
   * first live one, `default` unless renamed). As `GET /api/client/v2/pricing-pages/{family}`
   * otherwise.
   */
  public retrieveDefault(
    options?: PricingPagesRetrieveDefaultOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ClientPricingPage> {
    const request = new MeteroidClientRequest("GET", "/api/client/v2/pricing-page");

    request.setSecurity([["publishable_key"], ["customer_token"]]);
    request.setQueryParam("currency", options?.currency);
    request.setQueryParam("option", options?.option);
    return request.send(
      this.requestCtx,
      ClientPricingPageSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get a pricing page
   *
   * A product family's pricing page: its self-serve ladder priced in one currency and one
   * option, card by card, a sales-led plan's hidden price left out. With a publishable key, the
   * same for every visitor and cacheable (`Cache-Control: public`, a weak `ETag`). With a customer
   * token, `customer` adds where each card stands for the customer: its current plan, upgrades
   * and downgrades. `GET /api/client/v2/pricing-page` reads it without naming a family.
   */
  public retrieve(
    family: string,
    options?: PricingPagesRetrieveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<ClientPricingPage> {
    const request = new MeteroidClientRequest(
      "GET",
      "/api/client/v2/pricing-pages/{family}"
    );

    request.setPathParam("family", family);
    request.setSecurity([["publishable_key"], ["customer_token"]]);
    request.setQueryParam("currency", options?.currency);
    request.setQueryParam("option", options?.option);
    return request.send(
      this.requestCtx,
      ClientPricingPageSerializer.parse,
      requestOptions
    );
  }
}
