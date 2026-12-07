// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type PendingQuantity, PendingQuantitySerializer } from "./pendingQuantity.js";
/** A managed quantity the subscription holds (seats). */
export interface QuantityState {
  /** The count in force now, as a decimal string. */
  held: string;
  /** The counts to come, soonest first, each the count once it applies. */
  pending: PendingQuantity[];
}

/** Converts `QuantityState` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuantityStateSerializer = {
  parse(json: any, path = "$"): QuantityState {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["held", "pending"]),
      held: decodeString(json["held"], path, "held"),
      pending: decodeList(
        json["pending"],
        path,
        "pending",
        (item: any, p: string, i: number) =>
          PendingQuantitySerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: QuantityState): any {
    return {
      ...extraProperties(value, ["held", "pending"]),
      held: value.held,
      pending: value.pending.map((item: any) =>
        PendingQuantitySerializer.serialize(item)
      ),
    };
  },
};
