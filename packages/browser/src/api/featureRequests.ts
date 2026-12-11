// this file is @generated

import {
  type ClientCreateFeatureRequest,
  ClientCreateFeatureRequestSerializer,
} from "../models/clientCreateFeatureRequest.js";
import {
  type ClientFeatureRequest,
  ClientFeatureRequestSerializer,
} from "../models/clientFeatureRequest.js";
import {
  type ClientFeatureRequestList,
  ClientFeatureRequestListSerializer,
} from "../models/clientFeatureRequestList.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidClientRequest,
  type MeteroidClientRequestContext,
  type RequestOptions,
} from "../request.js";

/**
 * The feature requests operations, reached through the client's `featureRequests`, or on their own
 * from `createMeteroidClientContext(options)`, which bundles no other API.
 */
export class FeatureRequests {
  public constructor(private readonly requestCtx: MeteroidClientRequestContext) {}

  /**
   * List feature requests
   *
   * Plan feature.
   *
   * The customer's requests, newest first, with the merchant's reply once answered.
   */
  public list(requestOptions?: RequestOptions): APIPromise<ClientFeatureRequestList> {
    const request = new MeteroidClientRequest("GET", "/api/client/v2/feature-requests");

    return request.send(
      this.requestCtx,
      ClientFeatureRequestListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Request features
   *
   * Plan feature.
   *
   * Asks the merchant for features, a plan or add-ons, from inside its app. Requires the `manage`
   * scope.
   */
  public create(
    clientCreateFeatureRequest: ClientCreateFeatureRequest,
    requestOptions?: RequestOptions
  ): APIPromise<ClientFeatureRequest> {
    const request = new MeteroidClientRequest("POST", "/api/client/v2/feature-requests");

    request.setBody(
      ClientCreateFeatureRequestSerializer.serialize(clientCreateFeatureRequest)
    );
    return request.send(
      this.requestCtx,
      ClientFeatureRequestSerializer.parse,
      requestOptions
    );
  }
}
