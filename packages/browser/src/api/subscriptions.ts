// this file is @generated

import type { Order } from "../models/order.js";
import { type Subscription, SubscriptionSerializer } from "../models/subscription.js";
import {
  type SubscriptionList,
  SubscriptionListSerializer,
} from "../models/subscriptionList.js";
import type { SubscriptionStatus } from "../models/subscriptionStatus.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidClientRequest,
  type MeteroidClientRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `list`. */
export interface SubscriptionsListOptions {
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`. */
  order?: Order | undefined;
  /**
   * Only those in one of these statuses, repeated for several; the current ones (not
   * `cancelled`, `completed` nor `aborted`) by default.
   */
  status?: SubscriptionStatus[] | undefined;
}

/**
 * The subscriptions operations, reached through the client's `subscriptions`, or on their own
 * from `createMeteroidClientContext(options)`, which bundles no other API.
 */
export class Subscriptions {
  public constructor(private readonly requestCtx: MeteroidClientRequestContext) {}

  /**
   * List subscriptions
   *
   * The customer's subscriptions, newest first, paged by cursor; the current ones unless `status`
   * names others.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: SubscriptionsListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<SubscriptionList, Subscription> {
    return new PagePromise<SubscriptionList, Subscription>(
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
    options?: SubscriptionsListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<SubscriptionList> {
    const request = new MeteroidClientRequest("GET", "/api/client/v2/subscriptions");

    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    request.setExplodedQueryParam("status", options?.status);
    return request.send(
      this.requestCtx,
      SubscriptionListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Get a subscription
   *
   * With its quantities, add-ons, schedule and cancellation, and what the customer may change
   * themselves (`actions`), as its portal policy allows.
   */
  public retrieve(id: string, requestOptions?: RequestOptions): APIPromise<Subscription> {
    const request = new MeteroidClientRequest("GET", "/api/client/v2/subscriptions/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, SubscriptionSerializer.parse, requestOptions);
  }
}
