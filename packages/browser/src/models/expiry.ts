// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type ExpiryUnit, ExpiryUnitSerializer } from "./expiryUnit.js";
/**
 * When granted credit expires: so many days or months after it is granted, or at the end of
 * the period invoiced.
 */
export interface Expiry {
  /** Days, months, or the billing period. */
  unit: ExpiryUnit;
  /** How many days or months; required with them, refused with `billing_period`. */
  value?: number | undefined;
}

/** Converts `Expiry` values from (`parse`) and to (`serialize`) their JSON form. */
export const ExpirySerializer = {
  parse(json: any, path = "$"): Expiry {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["unit", "value"]),
      unit: ExpiryUnitSerializer.parse(json["unit"], decodePath(path, "unit")),
      value:
        json["value"] != null ? decodeInteger(json["value"], path, "value") : undefined,
    };
  },

  serialize(value: Expiry): any {
    return {
      ...extraProperties(value, ["unit", "value"]),
      unit: ExpiryUnitSerializer.serialize(value.unit),
      value: value.value,
    };
  },
};
