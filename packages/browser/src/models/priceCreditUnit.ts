// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * A usage or overage price expressed in a credit unit: its amounts are credits, each worth
 * `rate` of the price currency when billed.
 */
export interface PriceCreditUnit {
  /**
   * What one credit is worth when billed, a decimal string in the price currency's major
   * unit; not negative.
   */
  rate: string;
  /** The credit unit the price's amounts are in, by code or id; responses name it by code. */
  unit: string;
}

/** Converts `PriceCreditUnit` values from (`parse`) and to (`serialize`) their JSON form. */
export const PriceCreditUnitSerializer = {
  parse(json: any, path = "$"): PriceCreditUnit {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["rate", "unit"]),
      rate: decodeString(json["rate"], path, "rate"),
      unit: decodeString(json["unit"], path, "unit"),
    };
  },

  serialize(value: PriceCreditUnit): any {
    return {
      ...extraProperties(value, ["rate", "unit"]),
      rate: value.rate,
      unit: value.unit,
    };
  },
};
