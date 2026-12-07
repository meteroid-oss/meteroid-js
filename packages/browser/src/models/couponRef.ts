// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type CouponId, CouponIdSerializer } from "./couponId.js";
/** A coupon named by another resource. */
export interface CouponRef {
  /** Its code; its id when the code cannot be read. */
  code: string;
  /** Its id. */
  id: CouponId;
}

/** Converts `CouponRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponRefSerializer = {
  parse(json: any, path = "$"): CouponRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "id"]),
      code: decodeString(json["code"], path, "code"),
      id: CouponIdSerializer.parse(json["id"], decodePath(path, "id")),
    };
  },

  serialize(value: CouponRef): any {
    return {
      ...extraProperties(value, ["code", "id"]),
      code: value.code,
      id: CouponIdSerializer.serialize(value.id),
    };
  },
};
