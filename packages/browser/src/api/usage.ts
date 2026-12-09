// this file is @generated

import { type UsageReport, UsageReportSerializer } from "../models/usageReport.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidClientRequest,
  type MeteroidClientRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `retrieve`. */
export interface UsageRetrieveOptions {
  /**
   * The start, inclusive: a date or an RFC 3339 date-time; the current period's start when
   * left out.
   */
  from?: string | undefined;
  /**
   * The end, exclusive, at most 366 days after `from`; the current period's end when left
   * out.
   */
  to?: string | undefined;
  /** Only this metric, by code (or id). */
  metric?: string | undefined;
}

/**
 * The usage operations, reached through the client's `usage`, or on their own
 * from `createMeteroidClientContext(options)`, which bundles no other API.
 */
export class Usage {
  public constructor(private readonly requestCtx: MeteroidClientRequestContext) {}

  /**
   * Get a subscription's usage
   *
   * Usage of each metric it bills over `[from, to)`, the current period by default, as API v2's
   * `GET /api/v2/subscriptions/{id}/usage` reads it. Counts towards the usage reads' rate limit.
   */
  public retrieve(
    id: string,
    options?: UsageRetrieveOptions,
    requestOptions?: RequestOptions
  ): APIPromise<UsageReport> {
    const request = new MeteroidClientRequest(
      "GET",
      "/api/client/v2/subscriptions/{id}/usage"
    );

    request.setPathParam("id", id);
    request.setQueryParam("from", options?.from);
    request.setQueryParam("to", options?.to);
    request.setQueryParam("metric", options?.metric);
    return request.send(this.requestCtx, UsageReportSerializer.parse, requestOptions);
  }
}
