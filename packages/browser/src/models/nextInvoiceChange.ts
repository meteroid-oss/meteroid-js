// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type Money, MoneySerializer } from "./money.js";
/** The next invoice, before and after the offer, tax excluded. */
export interface NextInvoiceChange {
  after: Money;
  before: Money;
}

/** Converts `NextInvoiceChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const NextInvoiceChangeSerializer = {
  parse(json: any, path = "$"): NextInvoiceChange {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["after", "before"]),
      after: MoneySerializer.parse(json["after"], decodePath(path, "after")),
      before: MoneySerializer.parse(json["before"], decodePath(path, "before")),
    };
  },

  serialize(value: NextInvoiceChange): any {
    return {
      ...extraProperties(value, ["after", "before"]),
      after: MoneySerializer.serialize(value.after),
      before: MoneySerializer.serialize(value.before),
    };
  },
};
