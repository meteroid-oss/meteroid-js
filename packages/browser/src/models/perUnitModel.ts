// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Every unit at one price. */
export interface PerUnitModel {
  /** `per_unit`: names this variant of `PriceModel`. */
  type: "per_unit";
  /**
   * Per unit, a decimal string in the currency's major unit. Negative only on metered usage
   * priced in money: a reversal, billed as a negative line.
   */
  unitPrice: string;
}

/** Converts `PerUnitModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const PerUnitModelSerializer = {
  parse(json: any, path = "$"): PerUnitModel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type", "unit_price"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "per_unit")
          : "per_unit",
      unitPrice: decodeString(json["unit_price"], path, "unit_price"),
    };
  },

  serialize(value: PerUnitModel): any {
    return {
      ...extraProperties(value, ["type", "unitPrice"]),
      type: value.type ?? "per_unit",
      unit_price: value.unitPrice,
    };
  },
};
