// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Where the customer pays an invoice: the hosted payment page. */
export interface InvoicePaymentLink {
  url: string;
}

/** Converts `InvoicePaymentLink` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoicePaymentLinkSerializer = {
  parse(json: any, path = "$"): InvoicePaymentLink {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["url"]),
      url: decodeString(json["url"], path, "url"),
    };
  },

  serialize(value: InvoicePaymentLink): any {
    return {
      ...extraProperties(value, ["url"]),
      url: value.url,
    };
  },
};
