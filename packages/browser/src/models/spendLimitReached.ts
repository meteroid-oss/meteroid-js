// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A spend limit whose usage charges reached its amount (Enterprise edition). */
export interface SpendLimitReached {
  action: string;
  /** In minor units of `currency`. */
  amount: number;
  currency: string;
  id: string;
  /** When the earliest current billing period ends. */
  resetsAt?: string | undefined;
  setBy: string;
  /** Usage charges of the current billing periods, in minor units. */
  spend: number;
}

/** Converts `SpendLimitReached` values from (`parse`) and to (`serialize`) their JSON form. */
export const SpendLimitReachedSerializer = {
  parse(json: any, path = "$"): SpendLimitReached {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "action",
        "amount",
        "currency",
        "id",
        "resets_at",
        "set_by",
        "spend",
      ]),
      action: decodeString(json["action"], path, "action"),
      amount: decodeInteger(json["amount"], path, "amount"),
      currency: decodeString(json["currency"], path, "currency"),
      id: decodeString(json["id"], path, "id"),
      resetsAt:
        json["resets_at"] != null
          ? decodeString(json["resets_at"], path, "resets_at")
          : undefined,
      setBy: decodeString(json["set_by"], path, "set_by"),
      spend: decodeInteger(json["spend"], path, "spend"),
    };
  },

  serialize(value: SpendLimitReached): any {
    return {
      ...extraProperties(value, [
        "action",
        "amount",
        "currency",
        "id",
        "resetsAt",
        "setBy",
        "spend",
      ]),
      action: value.action,
      amount: value.amount,
      currency: value.currency,
      id: value.id,
      resets_at: value.resetsAt,
      set_by: value.setBy,
      spend: value.spend,
    };
  },
};
