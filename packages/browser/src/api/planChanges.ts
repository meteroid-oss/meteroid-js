// this file is @generated

import { type PlanChange, PlanChangeSerializer } from "../models/planChange.js";
import {
  type PlanChangePreview,
  PlanChangePreviewSerializer,
} from "../models/planChangePreview.js";
import {
  type PlanChangeResult,
  PlanChangeResultSerializer,
} from "../models/planChangeResult.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidClientRequest,
  type MeteroidClientRequestContext,
  type RequestOptions,
} from "../request.js";

/**
 * The plan changes operations, reached through the client's `planChanges`, or on their own
 * from `createMeteroidClientContext(options)`, which bundles no other API.
 */
export class PlanChanges {
  public constructor(private readonly requestCtx: MeteroidClientRequestContext) {}

  /**
   * Change the plan
   *
   * Plan feature.
   *
   * Moves the subscription to another self-serve plan of the pricing page, or another option of
   * the plan held, as the preview reads it. An upgrade the customer pays online answers
   * `checkout_required` with the hosted `checkout_url`, the change made once paid; another
   * upgrade applies at once and is invoiced; any other change is `scheduled` for the period's
   * end. Requires the `manage` scope.
   */
  public confirm(
    id: string,
    planChange: PlanChange,
    requestOptions?: RequestOptions
  ): APIPromise<PlanChangeResult> {
    const request = new MeteroidClientRequest(
      "POST",
      "/api/client/v2/subscriptions/{id}/plan-change"
    );

    request.setPathParam("id", id);
    request.setBody(PlanChangeSerializer.serialize(planChange));
    return request.send(
      this.requestCtx,
      PlanChangeResultSerializer.parse,
      requestOptions
    );
  }

  /**
   * Preview a plan change
   *
   * Plan feature.
   *
   * What moving to another self-serve plan of the pricing page (or another option of the plan
   * held) would bill and when, nothing written: an upgrade applies at once, prorated; any other
   * change at the period's end. Reads with the `read` scope.
   */
  public preview(
    id: string,
    planChange: PlanChange,
    requestOptions?: RequestOptions
  ): APIPromise<PlanChangePreview> {
    const request = new MeteroidClientRequest(
      "POST",
      "/api/client/v2/subscriptions/{id}/plan-change/preview"
    );

    request.setPathParam("id", id);
    request.setBody(PlanChangeSerializer.serialize(planChange));
    return request.send(
      this.requestCtx,
      PlanChangePreviewSerializer.parse,
      requestOptions
    );
  }
}
