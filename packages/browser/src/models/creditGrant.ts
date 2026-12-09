// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Expiry, ExpirySerializer } from "./expiry.js";
import { type Rollover, RolloverSerializer } from "./rollover.js";
/** The credit one unit of a credit pack grants once paid. */
export interface CreditGrant {
  /**
   * Positive, a decimal string in the price's currency (major unit), or in `credit_unit`
   * when set.
   */
  amountDecimal: string;
  /**
   * The credit unit granted, by code or id; responses name it by code. Left out: credit in the
   * price's currency.
   */
  creditUnit?: string | undefined;
  /** When the granted credit expires; none: never. */
  expiresAfter?: Expiry | undefined;
  /**
   * The products whose charges the credit pays, by code or id; responses name them by code.
   * Empty pays for any. Not for credit units.
   */
  products?: string[] | undefined;
  /** What is left at expiry carried into a new grant; none: nothing carries. */
  rollover?: Rollover | undefined;
}

/** Converts `CreditGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditGrantSerializer = {
  parse(json: any, path = "$"): CreditGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount_decimal",
        "credit_unit",
        "expires_after",
        "products",
        "rollover",
      ]),
      amountDecimal: decodeString(json["amount_decimal"], path, "amount_decimal"),
      creditUnit:
        json["credit_unit"] != null
          ? decodeString(json["credit_unit"], path, "credit_unit")
          : undefined,
      expiresAfter:
        json["expires_after"] != null
          ? ExpirySerializer.parse(
              json["expires_after"],
              decodePath(path, "expires_after")
            )
          : undefined,
      products:
        json["products"] != null
          ? decodeList(
              json["products"],
              path,
              "products",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      rollover:
        json["rollover"] != null
          ? RolloverSerializer.parse(json["rollover"], decodePath(path, "rollover"))
          : undefined,
    };
  },

  serialize(value: CreditGrant): any {
    return {
      ...extraProperties(value, [
        "amountDecimal",
        "creditUnit",
        "expiresAfter",
        "products",
        "rollover",
      ]),
      amount_decimal: value.amountDecimal,
      credit_unit: value.creditUnit,
      expires_after:
        value.expiresAfter != null
          ? ExpirySerializer.serialize(value.expiresAfter)
          : undefined,
      products: value.products,
      rollover:
        value.rollover != null ? RolloverSerializer.serialize(value.rollover) : undefined,
    };
  },
};
