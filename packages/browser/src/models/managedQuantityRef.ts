// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A count each subscription holds and changes (seats), shared by the charges naming it. */
export interface ManagedQuantityRef {
  /** Refused: a subscription sets its starting count. */
  initial?: number | undefined;
  /** The most units a subscription holds. */
  max?: number | undefined;
  /** The fewest units a subscription holds. */
  min?: number | undefined;
  /** The managed quantity, by code or id. */
  quantity: string;
  /** `managed`: names this variant of `Quantity`. */
  type: "managed";
}

/** Converts `ManagedQuantityRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const ManagedQuantityRefSerializer = {
  parse(json: any, path = "$"): ManagedQuantityRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["initial", "max", "min", "quantity", "type"]),
      initial:
        json["initial"] != null
          ? decodeInteger(json["initial"], path, "initial")
          : undefined,
      max: json["max"] != null ? decodeInteger(json["max"], path, "max") : undefined,
      min: json["min"] != null ? decodeInteger(json["min"], path, "min") : undefined,
      quantity: decodeString(json["quantity"], path, "quantity"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "managed")
          : "managed",
    };
  },

  serialize(value: ManagedQuantityRef): any {
    return {
      ...extraProperties(value, ["initial", "max", "min", "quantity", "type"]),
      initial: value.initial,
      max: value.max,
      min: value.min,
      quantity: value.quantity,
      type: value.type ?? "managed",
    };
  },
};
