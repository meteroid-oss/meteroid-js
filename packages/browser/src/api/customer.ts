// this file is @generated

import {
  type ClientCustomer,
  ClientCustomerSerializer,
} from "../models/clientCustomer.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidClientRequest,
  type MeteroidClientRequestContext,
  type RequestOptions,
} from "../request.js";

/**
 * The customer operations, reached through the client's `customer`, or on their own
 * from `createMeteroidClientContext(options)`, which bundles no other API.
 */
export class Customer {
  public constructor(private readonly requestCtx: MeteroidClientRequestContext) {}

  /**
   * Get the customer
   *
   * The customer the token was minted for.
   */
  public retrieve(requestOptions?: RequestOptions): APIPromise<ClientCustomer> {
    const request = new MeteroidClientRequest("GET", "/api/client/v2/customer");

    return request.send(this.requestCtx, ClientCustomerSerializer.parse, requestOptions);
  }
}
