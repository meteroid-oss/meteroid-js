// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import {
  type PaymentMethodOption,
  PaymentMethodOptionSerializer,
} from "./paymentMethodOption.js";

export interface PaymentMethodOptionList {
  /** Only the types offered; none when the customer pays by bank transfer only. */
  data: PaymentMethodOption[];
}

/** Converts `PaymentMethodOptionList` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentMethodOptionListSerializer = {
  parse(json: any, path = "$"): PaymentMethodOptionList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        PaymentMethodOptionSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: PaymentMethodOptionList): any {
    return {
      ...extraProperties(value, ["data"]),
      data: value.data.map((item: any) => PaymentMethodOptionSerializer.serialize(item)),
    };
  },
};
