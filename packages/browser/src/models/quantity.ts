// this file is @generated
import { decodeObject } from "../decode.js";
import { type FixedQuantity, FixedQuantitySerializer } from "./fixedQuantity.js";
import {
  type ManagedQuantityRef,
  ManagedQuantityRefSerializer,
} from "./managedQuantityRef.js";
import { type MeteredQuantity, MeteredQuantitySerializer } from "./meteredQuantity.js";

export interface QuantityFixed extends FixedQuantity {
  type: "fixed";
}
export interface QuantityManaged extends ManagedQuantityRef {
  type: "managed";
}
export interface QuantityMetered extends MeteredQuantity {
  type: "metered";
}

/**
 * How many units a charge bills, by `type`: `fixed`, a count set on the plan; `managed`, a
 * count each subscription holds and changes (seats); `metered`, the usage a metric measures.
 */
export type Quantity = QuantityFixed | QuantityManaged | QuantityMetered;

/** Converts `Quantity` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuantitySerializer = {
  parse(json: any, path = "$"): Quantity {
    decodeObject(json, path);
    switch (json["type"]) {
      case "fixed":
        return {
          ...FixedQuantitySerializer.parse(json, path),
          type: "fixed",
        };
      case "managed":
        return {
          ...ManagedQuantityRefSerializer.parse(json, path),
          type: "managed",
        };
      case "metered":
        return {
          ...MeteredQuantitySerializer.parse(json, path),
          type: "metered",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: Quantity): any {
    switch (value.type) {
      case "fixed":
        return {
          ...FixedQuantitySerializer.serialize(value),
          type: "fixed",
        };
      case "managed":
        return {
          ...ManagedQuantityRefSerializer.serialize(value),
          type: "managed",
        };
      case "metered":
        return {
          ...MeteredQuantitySerializer.serialize(value),
          type: "metered",
        };
      default:
        return value;
    }
  },
};
