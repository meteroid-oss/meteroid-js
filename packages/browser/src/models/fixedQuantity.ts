// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A count set on the plan: the same for every subscription. */
export interface FixedQuantity {
  /** `fixed`: names this variant of `Quantity`. */
  type: "fixed";
  /** A whole number of units, 1 or more. */
  value: string;
}

/** Converts `FixedQuantity` values from (`parse`) and to (`serialize`) their JSON form. */
export const FixedQuantitySerializer = {
  parse(json: any, path = "$"): FixedQuantity {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type", "value"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "fixed")
          : "fixed",
      value: decodeString(json["value"], path, "value"),
    };
  },

  serialize(value: FixedQuantity): any {
    return {
      ...extraProperties(value, ["type", "value"]),
      type: value.type ?? "fixed",
      value: value.value,
    };
  },
};
