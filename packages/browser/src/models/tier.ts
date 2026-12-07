// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A tier of a graduated or volume price: it runs from `first_unit` up to the next tier's. */
export interface Tier {
  /**
   * The first unit the tier prices, a whole decimal string; the first tier starts at `"0"`,
   * the next ones strictly above.
   */
  firstUnit: string;
  /** The most the tier bills: its units' amount and `flat_fee` together, capped. */
  flatCap?: string | undefined;
  /** A fee for reaching the tier, added to its units' amount. */
  flatFee?: string | undefined;
  /** Per unit in the tier, a decimal string in the currency's major unit. */
  unitPrice: string;
}

/** Converts `Tier` values from (`parse`) and to (`serialize`) their JSON form. */
export const TierSerializer = {
  parse(json: any, path = "$"): Tier {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["first_unit", "flat_cap", "flat_fee", "unit_price"]),
      firstUnit: decodeString(json["first_unit"], path, "first_unit"),
      flatCap:
        json["flat_cap"] != null
          ? decodeString(json["flat_cap"], path, "flat_cap")
          : undefined,
      flatFee:
        json["flat_fee"] != null
          ? decodeString(json["flat_fee"], path, "flat_fee")
          : undefined,
      unitPrice: decodeString(json["unit_price"], path, "unit_price"),
    };
  },

  serialize(value: Tier): any {
    return {
      ...extraProperties(value, ["firstUnit", "flatCap", "flatFee", "unitPrice"]),
      first_unit: value.firstUnit,
      flat_cap: value.flatCap,
      flat_fee: value.flatFee,
      unit_price: value.unitPrice,
    };
  },
};
