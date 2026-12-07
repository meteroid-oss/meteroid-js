// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The price this customer agreed for one credit of a unit, in major units of `currency`. */
export interface UnitPrice {
  /** The customer's currency (ISO 4217). */
  currency: string;
  /** The price of one credit, a decimal string. */
  price: string;
}

/** Converts `UnitPrice` values from (`parse`) and to (`serialize`) their JSON form. */
export const UnitPriceSerializer = {
  parse(json: any, path = "$"): UnitPrice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["currency", "price"]),
      currency: decodeString(json["currency"], path, "currency"),
      price: decodeString(json["price"], path, "price"),
    };
  },

  serialize(value: UnitPrice): any {
    return {
      ...extraProperties(value, ["currency", "price"]),
      currency: value.currency,
      price: value.price,
    };
  },
};
