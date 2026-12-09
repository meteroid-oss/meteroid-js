// this file is @generated
import { decodeString } from "../decode.js";

export const RetentionOfferKind = {
  Coupon: "coupon",
  PlanChange: "plan_change",
  Contact: "contact",
  CatalogOffer: "catalog_offer",
} as const;
export type RetentionOfferKind =
  | (typeof RetentionOfferKind)[keyof typeof RetentionOfferKind]
  | (string & {});

/** Converts `RetentionOfferKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionOfferKindSerializer = {
  parse(json: any, path = "$"): RetentionOfferKind {
    return decodeString(json, path);
  },

  serialize(value: RetentionOfferKind): any {
    return value;
  },
};
