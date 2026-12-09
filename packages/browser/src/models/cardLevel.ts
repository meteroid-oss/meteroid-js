// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A usage level a visitor may pick on a card. */
export interface CardLevel {
  /** The usage included each period, in the metric's unit, a whole decimal string. */
  included: string;
  /** `price` per month, for a card billed on a longer period. */
  monthlyEquivalent?: string | undefined;
  /** Per unit used above `included`; none when priced in a credit unit or left off the card. */
  overageRate?: string | undefined;
  /** The card's price with this level, a decimal string in the page's currency. */
  price: string;
}

/** Converts `CardLevel` values from (`parse`) and to (`serialize`) their JSON form. */
export const CardLevelSerializer = {
  parse(json: any, path = "$"): CardLevel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "included",
        "monthly_equivalent",
        "overage_rate",
        "price",
      ]),
      included: decodeString(json["included"], path, "included"),
      monthlyEquivalent:
        json["monthly_equivalent"] != null
          ? decodeString(json["monthly_equivalent"], path, "monthly_equivalent")
          : undefined,
      overageRate:
        json["overage_rate"] != null
          ? decodeString(json["overage_rate"], path, "overage_rate")
          : undefined,
      price: decodeString(json["price"], path, "price"),
    };
  },

  serialize(value: CardLevel): any {
    return {
      ...extraProperties(value, [
        "included",
        "monthlyEquivalent",
        "overageRate",
        "price",
      ]),
      included: value.included,
      monthly_equivalent: value.monthlyEquivalent,
      overage_rate: value.overageRate,
      price: value.price,
    };
  },
};
