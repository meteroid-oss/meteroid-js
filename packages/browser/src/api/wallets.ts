// this file is @generated

import { type WalletList, WalletListSerializer } from "../models/walletList.js";
import type { APIPromise } from "../apiPromise.js";
import {
  MeteroidClientRequest,
  type MeteroidClientRequestContext,
  type RequestOptions,
} from "../request.js";

/**
 * The wallets operations, reached through the client's `wallets`, or on their own
 * from `createMeteroidClientContext(options)`, which bundles no other API.
 */
export class Wallets {
  public constructor(private readonly requestCtx: MeteroidClientRequestContext) {}

  /**
   * List wallets
   *
   * The customer's credit per currency and credit unit: on account, upcoming, and its balance
   * after the usage not invoiced yet.
   */
  public list(requestOptions?: RequestOptions): APIPromise<WalletList> {
    const request = new MeteroidClientRequest("GET", "/api/client/v2/wallets");

    return request.send(this.requestCtx, WalletListSerializer.parse, requestOptions);
  }
}
