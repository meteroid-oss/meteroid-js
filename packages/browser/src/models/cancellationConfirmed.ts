// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The subscription set to cancel. */
export interface CancellationConfirmed {
  /** The last day of service. */
  effectiveDate: string;
}

/** Converts `CancellationConfirmed` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancellationConfirmedSerializer = {
  parse(json: any, path = "$"): CancellationConfirmed {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["effective_date"]),
      effectiveDate: decodeString(json["effective_date"], path, "effective_date"),
    };
  },

  serialize(value: CancellationConfirmed): any {
    return {
      ...extraProperties(value, ["effectiveDate"]),
      effective_date: value.effectiveDate,
    };
  },
};
