// this file is @generated
import { decodeString } from "../decode.js";
/** The order a list keyed by id reads in, by creation. */
export const Order = {
  Desc: "desc",
  Asc: "asc",
} as const;
export type Order = (typeof Order)[keyof typeof Order];

/** Converts `Order` values from (`parse`) and to (`serialize`) their JSON form. */
export const OrderSerializer = {
  parse(json: any, path = "$"): Order {
    return decodeString(json, path) as Order;
  },

  serialize(value: Order | (string & {})): any {
    return value;
  },
};
