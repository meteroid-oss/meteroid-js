// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CouponRef, CouponRefSerializer } from "./couponRef.js";
/** A coupon the document applied. */
export interface DocumentCoupon {
  /** What it took off, in minor units, before tax. */
  amount: number;
  /** The coupon applied; none for a discount an offer gives without a code. */
  coupon?: CouponRef | undefined;
  /** Its name, as printed. */
  name: string;
}

/** Converts `DocumentCoupon` values from (`parse`) and to (`serialize`) their JSON form. */
export const DocumentCouponSerializer = {
  parse(json: any, path = "$"): DocumentCoupon {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "coupon", "name"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      coupon:
        json["coupon"] != null
          ? CouponRefSerializer.parse(json["coupon"], decodePath(path, "coupon"))
          : undefined,
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: DocumentCoupon): any {
    return {
      ...extraProperties(value, ["amount", "coupon", "name"]),
      amount: value.amount,
      coupon:
        value.coupon != null ? CouponRefSerializer.serialize(value.coupon) : undefined,
      name: value.name,
    };
  },
};
