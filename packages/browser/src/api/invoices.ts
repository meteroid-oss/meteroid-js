// this file is @generated

import { type Invoice, InvoiceSerializer } from "../models/invoice.js";
import { type InvoiceList, InvoiceListSerializer } from "../models/invoiceList.js";
import {
  type InvoicePaymentLink,
  InvoicePaymentLinkSerializer,
} from "../models/invoicePaymentLink.js";
import type { InvoiceStatus } from "../models/invoiceStatus.js";
import type { Order } from "../models/order.js";
import type { PaymentStatus } from "../models/paymentStatus.js";
import type { APIPromise } from "../apiPromise.js";
import { PagePromise } from "../pagination.js";
import {
  MeteroidClientRequest,
  type MeteroidClientRequestContext,
  type RequestOptions,
} from "../request.js";
import type { BinaryResponse } from "../streaming.js";

/** The query and header parameters of `list`. */
export interface InvoicesListOptions {
  /** How many items, 1 to 100; 20 by default. */
  limit?: number | undefined;
  /** The `next_cursor` of the previous page; omit it for the first page. Send it back as is, with the same filters and `order`: pages never repeat or skip an item as the list changes. A cursor from another list is refused (`422 validation_failed`, `invalid` at `after`). */
  after?: string | undefined;
  /** `desc`, newest first (the default), or `asc`. */
  order?: Order | undefined;
  /** Only this subscription's, by id. */
  subscription?: string | undefined;
  /** Only those in one of these statuses, repeated for several. */
  status?: InvoiceStatus[] | undefined;
  /** Only those in one of these payment statuses, repeated for several. */
  paymentStatus?: PaymentStatus[] | undefined;
}

/**
 * The invoices operations, reached through the client's `invoices`, or on their own
 * from `createMeteroidClientContext(options)`, which bundles no other API.
 */
export class Invoices {
  public constructor(private readonly requestCtx: MeteroidClientRequestContext) {}

  /**
   * List invoices
   *
   * The customer's issued invoices, newest first, paged by cursor, without their lines.
   *
   * Await it for the first page: the response body, its properties read on the page, with
   * `items`, `hasNextPage()`, `getNextPage()` and `iterPages()`. Or iterate it with `for await`
   * over every item of every page, fetched on demand.
   */
  public list(
    options?: InvoicesListOptions,
    requestOptions?: RequestOptions
  ): PagePromise<InvoiceList, Invoice> {
    return new PagePromise<InvoiceList, Invoice>(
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
    options?: InvoicesListOptions,
    requestOptions?: RequestOptions
  ): APIPromise<InvoiceList> {
    const request = new MeteroidClientRequest("GET", "/api/client/v2/invoices");

    request.setQueryParam("limit", options?.limit);
    request.setQueryParam("after", options?.after);
    request.setQueryParam("order", options?.order);
    request.setQueryParam("subscription", options?.subscription);
    request.setExplodedQueryParam("status", options?.status);
    request.setExplodedQueryParam("payment_status", options?.paymentStatus);
    return request.send(this.requestCtx, InvoiceListSerializer.parse, requestOptions);
  }

  /**
   * Get an invoice
   *
   * With its lines as they were billed, its taxes and coupons.
   */
  public retrieve(id: string, requestOptions?: RequestOptions): APIPromise<Invoice> {
    const request = new MeteroidClientRequest("GET", "/api/client/v2/invoices/{id}");

    request.setPathParam("id", id);
    return request.send(this.requestCtx, InvoiceSerializer.parse, requestOptions);
  }

  /**
   * Create an invoice's payment link
   *
   * The hosted page where the customer pays an issued invoice that is still due. Requires the
   * `manage` scope.
   */
  public createPaymentLink(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<InvoicePaymentLink> {
    const request = new MeteroidClientRequest(
      "POST",
      "/api/client/v2/invoices/{id}/payment-link"
    );

    request.setPathParam("id", id);
    return request.send(
      this.requestCtx,
      InvoicePaymentLinkSerializer.parse,
      requestOptions
    );
  }

  /**
   * Download an invoice's PDF
   *
   * `404` until it is generated, shortly after the invoice is issued: see `files.pdf`.
   */
  public pdf(id: string, requestOptions?: RequestOptions): APIPromise<BinaryResponse> {
    const request = new MeteroidClientRequest("GET", "/api/client/v2/invoices/{id}/pdf");

    request.setPathParam("id", id);
    return request.sendBinary(this.requestCtx, requestOptions);
  }
}
