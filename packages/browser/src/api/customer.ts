// this file is @generated

import {
  type ClientCustomer,
  ClientCustomerSerializer,
} from "../models/clientCustomer.js";
import {
  type PaymentMethodOptionList,
  PaymentMethodOptionListSerializer,
} from "../models/paymentMethodOptionList.js";
import {
  type PaymentMethodSetup,
  PaymentMethodSetupSerializer,
} from "../models/paymentMethodSetup.js";
import {
  type PaymentMethodSetupInput,
  PaymentMethodSetupInputSerializer,
} from "../models/paymentMethodSetupInput.js";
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

  /**
   * List payment method options
   *
   * The payment methods the customer may set up with `POST /payment-method-setups`.
   */
  public listClientPaymentMethodOptions(
    requestOptions?: RequestOptions
  ): APIPromise<PaymentMethodOptionList> {
    const request = new MeteroidClientRequest(
      "GET",
      "/api/client/v2/payment-method-options"
    );

    return request.send(
      this.requestCtx,
      PaymentMethodOptionListSerializer.parse,
      requestOptions
    );
  }

  /**
   * Start a payment method set-up
   *
   * The page to send the customer to, to add a card or a direct debit mandate; they come back to
   * `return_url`. Requires the `manage` scope, and the portal letting the customer change their
   * payment methods.
   */
  public createClientPaymentMethodSetup(
    paymentMethodSetupInput: PaymentMethodSetupInput,
    requestOptions?: RequestOptions
  ): APIPromise<PaymentMethodSetup> {
    const request = new MeteroidClientRequest(
      "POST",
      "/api/client/v2/payment-method-setups"
    );

    request.setBody(PaymentMethodSetupInputSerializer.serialize(paymentMethodSetupInput));
    return request.send(
      this.requestCtx,
      PaymentMethodSetupSerializer.parse,
      requestOptions
    );
  }
}
