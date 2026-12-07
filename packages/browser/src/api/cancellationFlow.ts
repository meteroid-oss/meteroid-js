// this file is @generated

import {
  type CancellationConfirmed,
  CancellationConfirmedSerializer,
} from "../models/cancellationConfirmed.js";
import {
  type CancellationReasonInput,
  CancellationReasonInputSerializer,
} from "../models/cancellationReasonInput.js";
import {
  type CancellationReasonRecorded,
  CancellationReasonRecordedSerializer,
} from "../models/cancellationReasonRecorded.js";
import {
  type CancellationSession,
  CancellationSessionSerializer,
} from "../models/cancellationSession.js";
import {
  type RetentionOfferAccepted,
  RetentionOfferAcceptedSerializer,
} from "../models/retentionOfferAccepted.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidClientRequest,
  type MeteroidClientRequestContext,
  type RequestOptions,
} from "../request.js";

/**
 * The cancellation flow operations, reached through the client's `cancellationFlow`, or on their own
 * from `createMeteroidClientContext(options)`, which bundles no other API.
 */
export class CancellationFlow {
  public constructor(private readonly requestCtx: MeteroidClientRequestContext) {}

  /**
   * Accept the retention offer
   *
   * Plan feature.
   *
   * Applies the offer presented for the session's reason and closes the session; the subscription
   * stays.
   */
  public acceptOffer(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<RetentionOfferAccepted> {
    const request = new MeteroidClientRequest(
      "POST",
      "/api/client/v2/cancellation-sessions/{id}/accept"
    );

    request.setPathParam("id", id);
    return request.send(
      this.requestCtx,
      RetentionOfferAcceptedSerializer.parse,
      requestOptions
    );
  }

  /**
   * Confirm the cancellation
   *
   * Plan feature.
   *
   * Cancels the subscription at the end of its period and closes the session with the reason
   * given.
   */
  public confirm(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<CancellationConfirmed> {
    const request = new MeteroidClientRequest(
      "POST",
      "/api/client/v2/cancellation-sessions/{id}/confirm"
    );

    request.setPathParam("id", id);
    return request.send(
      this.requestCtx,
      CancellationConfirmedSerializer.parse,
      requestOptions
    );
  }

  /**
   * Submit a cancellation reason
   *
   * Plan feature.
   *
   * Records why the customer is leaving and returns the offer configured for that reason, when the
   * customer may be given it.
   */
  public submitReason(
    id: string,
    cancellationReasonInput: CancellationReasonInput,
    requestOptions?: RequestOptions
  ): APIPromise<CancellationReasonRecorded> {
    const request = new MeteroidClientRequest(
      "POST",
      "/api/client/v2/cancellation-sessions/{id}/reason"
    );

    request.setPathParam("id", id);
    request.setBody(CancellationReasonInputSerializer.serialize(cancellationReasonInput));
    return request.send(
      this.requestCtx,
      CancellationReasonRecordedSerializer.parse,
      requestOptions
    );
  }

  /**
   * Start a cancellation flow
   *
   * Plan feature.
   *
   * Opens a cancellation session for one of the customer's subscriptions and returns the reasons
   * to ask for. When `enabled` is false, there is no flow to run.
   */
  public start(
    id: string,
    requestOptions?: RequestOptions
  ): APIPromise<CancellationSession> {
    const request = new MeteroidClientRequest(
      "POST",
      "/api/client/v2/subscriptions/{id}/cancellation-flow"
    );

    request.setPathParam("id", id);
    return request.send(
      this.requestCtx,
      CancellationSessionSerializer.parse,
      requestOptions
    );
  }
}
