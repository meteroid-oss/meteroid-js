// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A card's details, as its provider tells them. */
export interface PaymentCard {
  brand?: string | undefined;
  /** 1 to 12. */
  expMonth?: number | undefined;
  expYear?: number | undefined;
  /** Its last four digits. */
  last4?: string | undefined;
}

/** Converts `PaymentCard` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentCardSerializer = {
  parse(json: any, path = "$"): PaymentCard {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["brand", "exp_month", "exp_year", "last4"]),
      brand:
        json["brand"] != null ? decodeString(json["brand"], path, "brand") : undefined,
      expMonth:
        json["exp_month"] != null
          ? decodeInteger(json["exp_month"], path, "exp_month")
          : undefined,
      expYear:
        json["exp_year"] != null
          ? decodeInteger(json["exp_year"], path, "exp_year")
          : undefined,
      last4:
        json["last4"] != null ? decodeString(json["last4"], path, "last4") : undefined,
    };
  },

  serialize(value: PaymentCard): any {
    return {
      ...extraProperties(value, ["brand", "expMonth", "expYear", "last4"]),
      brand: value.brand,
      exp_month: value.expMonth,
      exp_year: value.expYear,
      last4: value.last4,
    };
  },
};
