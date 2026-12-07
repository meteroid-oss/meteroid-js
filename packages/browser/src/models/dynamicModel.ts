// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * The amount the metric sums, in major units of the price currency (12.34, not 1234), billed
 * as is: each event carries its own price.
 */
export interface DynamicModel {
  /** `dynamic`: names this variant of `PriceModel`. */
  type: "dynamic";
}

/** Converts `DynamicModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const DynamicModelSerializer = {
  parse(json: any, path = "$"): DynamicModel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "dynamic")
          : "dynamic",
    };
  },

  serialize(value: DynamicModel): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "dynamic",
    };
  },
};
