// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type Expiry, ExpirySerializer } from "./expiry.js";
/** Included credit left at expiry, carried once into a new grant. */
export interface Rollover {
  /** When the rolled-over credit expires. */
  expiresAfter: Expiry;
  /**
   * Cap per rolled grant, positive, a decimal string in the grant's currency (major unit) or
   * credit unit; none carries all that is left.
   */
  maxAmountDecimal?: string | undefined;
}

/** Converts `Rollover` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloverSerializer = {
  parse(json: any, path = "$"): Rollover {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["expires_after", "max_amount_decimal"]),
      expiresAfter: ExpirySerializer.parse(
        json["expires_after"],
        decodePath(path, "expires_after")
      ),
      maxAmountDecimal:
        json["max_amount_decimal"] != null
          ? decodeString(json["max_amount_decimal"], path, "max_amount_decimal")
          : undefined,
    };
  },

  serialize(value: Rollover): any {
    return {
      ...extraProperties(value, ["expiresAfter", "maxAmountDecimal"]),
      expires_after: ExpirySerializer.serialize(value.expiresAfter),
      max_amount_decimal: value.maxAmountDecimal,
    };
  },
};
