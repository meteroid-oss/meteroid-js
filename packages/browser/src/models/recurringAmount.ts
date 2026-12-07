// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type Cadence, CadenceSerializer } from "./cadence.js";
/** The recurring fees billed on one cadence. */
export interface RecurringAmount {
  /** In minor units of the currency. */
  amount: number;
  /** How often it is billed. */
  cadence: Cadence;
}

/** Converts `RecurringAmount` values from (`parse`) and to (`serialize`) their JSON form. */
export const RecurringAmountSerializer = {
  parse(json: any, path = "$"): RecurringAmount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "cadence"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      cadence: CadenceSerializer.parse(json["cadence"], decodePath(path, "cadence")),
    };
  },

  serialize(value: RecurringAmount): any {
    return {
      ...extraProperties(value, ["amount", "cadence"]),
      amount: value.amount,
      cadence: CadenceSerializer.serialize(value.cadence),
    };
  },
};
