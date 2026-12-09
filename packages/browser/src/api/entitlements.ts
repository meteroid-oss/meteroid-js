// this file is @generated

import {
  type ClientCheckEntitlement,
  ClientCheckEntitlementSerializer,
} from "../models/clientCheckEntitlement.js";
import {
  type EntitlementCheck,
  EntitlementCheckSerializer,
} from "../models/entitlementCheck.js";
import {
  type EntitlementSnapshot,
  EntitlementSnapshotSerializer,
} from "../models/entitlementSnapshot.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidClientRequest,
  type MeteroidClientRequestContext,
  type RequestOptions,
} from "../request.js";

/** The query and header parameters of `snapshot`. */
export interface EntitlementsSnapshotOptions {
  /** A stored resource the token claims, by id */
  resource?: string | undefined;
  /** With `resource[key]`: a resource the token claims, by its type's code */
  resourceType?: string | undefined;
  /** With `resource[type]`: the resource's key value */
  resourceKey?: string | undefined;
  /** Attributes the token claims, as `attributes[<type>.<attribute>]=<value>` */
  attributes?: { [key: string]: string } | undefined;
  /** The `ETag` of a previous answer */
  ifNoneMatch?: string | undefined;
}

/** The query and header parameters of `checkByQuery`. */
export interface EntitlementsCheckByQueryOptions {
  /** The units about to be used, a decimal string; 1 by default */
  requested?: string | undefined;
  /** A stored resource the token claims, by id */
  resource?: string | undefined;
  /** With `resource[key]`: a resource the token claims, by its type's code */
  resourceType?: string | undefined;
  /** With `resource[type]`: the resource's key value */
  resourceKey?: string | undefined;
  /** Attributes the token claims, as `attributes[<type>.<attribute>]=<value>` */
  attributes?: { [key: string]: string } | undefined;
}

/**
 * The entitlements operations, reached through the client's `entitlements`, or on their own
 * from `createMeteroidClientContext(options)`, which bundles no other API.
 */
export class Entitlements {
  public constructor(private readonly requestCtx: MeteroidClientRequestContext) {}

  /**
   * Get entitlements
   *
   * What the customer may use, for the customer as a whole and for the resource the token
   * claims, with an `ETag` that changes with values, not usage: send it as `If-None-Match` for a
   * `304`.
   */
  public snapshot(
    options?: EntitlementsSnapshotOptions,
    requestOptions?: RequestOptions
  ): APIPromise<EntitlementSnapshot> {
    const request = new MeteroidClientRequest("GET", "/api/client/v2/entitlements");

    request.setQueryParam("resource", options?.resource);
    request.setQueryParam("resource[type]", options?.resourceType);
    request.setQueryParam("resource[key]", options?.resourceKey);
    request.setStructuredQueryParam("attributes", options?.attributes, true, true);
    request.setHeaderParam("If-None-Match", options?.ifNoneMatch);
    return request.send(
      this.requestCtx,
      EntitlementSnapshotSerializer.parse,
      requestOptions
    );
  }

  /**
   * Check an entitlement
   *
   * Whether the customer may use `requested` more of a feature now.
   */
  public check(
    clientCheckEntitlement: ClientCheckEntitlement,
    requestOptions?: RequestOptions
  ): APIPromise<EntitlementCheck> {
    const request = new MeteroidClientRequest(
      "POST",
      "/api/client/v2/entitlements/check"
    );

    request.setBody(ClientCheckEntitlementSerializer.serialize(clientCheckEntitlement));
    return request.send(
      this.requestCtx,
      EntitlementCheckSerializer.parse,
      requestOptions
    );
  }

  /**
   * Check an entitlement (GET)
   *
   * The `GET` form of the check, cacheable by the browser: `requested`, the resource the token
   * claims (`resource`, or `resource[type]` and `resource[key]`) and
   * `attributes[<type>.<attribute>]=<value>` as query parameters.
   */
  public checkByQuery(
    feature: string,
    options?: EntitlementsCheckByQueryOptions,
    requestOptions?: RequestOptions
  ): APIPromise<EntitlementCheck> {
    const request = new MeteroidClientRequest(
      "GET",
      "/api/client/v2/entitlements/{feature}/check"
    );

    request.setPathParam("feature", feature);
    request.setQueryParam("requested", options?.requested);
    request.setQueryParam("resource", options?.resource);
    request.setQueryParam("resource[type]", options?.resourceType);
    request.setQueryParam("resource[key]", options?.resourceKey);
    request.setStructuredQueryParam("attributes", options?.attributes, true, true);
    return request.send(
      this.requestCtx,
      EntitlementCheckSerializer.parse,
      requestOptions
    );
  }
}
