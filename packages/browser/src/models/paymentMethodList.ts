// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type PaymentMethod, PaymentMethodSerializer } from "./paymentMethod.js";
/** A page of `PaymentMethod` items, by cursor: pass `next_cursor` as `after` for the next. */
export interface PaymentMethodList {
  /** The items of the page, in the list's order. */
  data: PaymentMethod[];
  /** Whether another page follows: `next_cursor` is set when it does. */
  hasMore: boolean;
  /** Pass it as `after` for the next page; null on the last. */
  nextCursor: string | null;
}

/** Converts `PaymentMethodList` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentMethodListSerializer = {
  parse(json: any, path = "$"): PaymentMethodList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data", "has_more", "next_cursor"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        PaymentMethodSerializer.parse(item, decodePath(p, i))
      ),
      hasMore: decodeBoolean(json["has_more"], path, "has_more"),
      nextCursor:
        json["next_cursor"] != null
          ? decodeString(json["next_cursor"], path, "next_cursor")
          : json["next_cursor"],
    };
  },

  serialize(value: PaymentMethodList): any {
    return {
      ...extraProperties(value, ["data", "hasMore", "nextCursor"]),
      data: value.data.map((item: any) => PaymentMethodSerializer.serialize(item)),
      has_more: value.hasMore,
      next_cursor: value.nextCursor,
    };
  },
};
