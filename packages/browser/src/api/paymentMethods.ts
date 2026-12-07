// this file is @generated

import type { Order } from "../models/order.js";
import type { PaymentMethod } from "../models/paymentMethod.js";
import {
  type PaymentMethodList,
  PaymentMethodListSerializer,
} from "../models/paymentMethodList.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidClientRequest,
  type MeteroidClientRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface PaymentMethodsListOptions {
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /**
   * `desc`, newest first (the default), or `asc`, oldest first. Send the same one with each
   * page's cursor.
   */
  order?: Order | undefined;
}

/**
 * The payment methods operations, reached through the client's `paymentMethods`, or on their own
 * from `createMeteroidClientContext(options)`, which bundles no other API.
 */
export class PaymentMethods {
  public constructor(private readonly requestCtx: MeteroidClientRequestContext) {}

  /**
   * List payment methods
   *
   * The instruments the customer saved and has not removed, newest first, the default flagged.
   * The customer adds one through checkout or the portal.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: PaymentMethodsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<PaymentMethodList, PaymentMethod> {
    return new PagePromise<PaymentMethodList, PaymentMethod>(
      {
        style: "cursor",
        items: (page) => page.data,
        hasMore: (page) => page.hasMore,
        nextCursor: (page) => page.nextCursor,
        fetch: (cursor) =>
          this.#list(
            cursor === undefined ? options : { ...options, after: cursor },
            requestOptions
          ),
      },
      options?.after
    );
  }

  #list(
    options?: PaymentMethodsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<PaymentMethodList> {
    const request = new MeteroidClientRequest("GET", "/api/client/v2/payment-methods");

    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    return request.send(
      this.requestCtx,
      PaymentMethodListSerializer.parse,
      requestOptions
    );
  }
}
