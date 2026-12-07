// this file is @generated
import { decodeObject } from "../decode.js";
import { type AwaitPayment, AwaitPaymentSerializer } from "./awaitPayment.js";
import {
  type CancelWithoutPaymentMethod,
  CancelWithoutPaymentMethodSerializer,
} from "./cancelWithoutPaymentMethod.js";
import {
  type ConvertWithoutPaymentMethod,
  ConvertWithoutPaymentMethodSerializer,
} from "./convertWithoutPaymentMethod.js";
import {
  type SwitchWithoutPaymentMethod,
  SwitchWithoutPaymentMethodSerializer,
} from "./switchWithoutPaymentMethod.js";

export interface TrialMissingPaymentMethodAwaitPayment extends AwaitPayment {
  type: "await_payment";
}
export interface TrialMissingPaymentMethodCancel extends CancelWithoutPaymentMethod {
  type: "cancel";
}
export interface TrialMissingPaymentMethodSwitch extends SwitchWithoutPaymentMethod {
  type: "switch";
}
export interface TrialMissingPaymentMethodConvert extends ConvertWithoutPaymentMethod {
  type: "convert";
}

/**
 * What a converting trial's end does if the subscription is charged automatically and has no
 * payment method then: `await_payment`, `cancel`, `switch` or `convert`. A subscription paid by
 * invoice converts and is invoiced on its terms.
 */
export type TrialMissingPaymentMethod =
  | TrialMissingPaymentMethodAwaitPayment
  | TrialMissingPaymentMethodCancel
  | TrialMissingPaymentMethodSwitch
  | TrialMissingPaymentMethodConvert;

/** Converts `TrialMissingPaymentMethod` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialMissingPaymentMethodSerializer = {
  parse(json: any, path = "$"): TrialMissingPaymentMethod {
    decodeObject(json, path);
    switch (json["type"]) {
      case "await_payment":
        return {
          ...AwaitPaymentSerializer.parse(json, path),
          type: "await_payment",
        };
      case "cancel":
        return {
          ...CancelWithoutPaymentMethodSerializer.parse(json, path),
          type: "cancel",
        };
      case "switch":
        return {
          ...SwitchWithoutPaymentMethodSerializer.parse(json, path),
          type: "switch",
        };
      case "convert":
        return {
          ...ConvertWithoutPaymentMethodSerializer.parse(json, path),
          type: "convert",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: TrialMissingPaymentMethod): any {
    switch (value.type) {
      case "await_payment":
        return {
          ...AwaitPaymentSerializer.serialize(value),
          type: "await_payment",
        };
      case "cancel":
        return {
          ...CancelWithoutPaymentMethodSerializer.serialize(value),
          type: "cancel",
        };
      case "switch":
        return {
          ...SwitchWithoutPaymentMethodSerializer.serialize(value),
          type: "switch",
        };
      case "convert":
        return {
          ...ConvertWithoutPaymentMethodSerializer.serialize(value),
          type: "convert",
        };
      default:
        return value;
    }
  },
};
