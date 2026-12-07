// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AddOnRef, AddOnRefSerializer } from "./addOnRef.js";
/** An add-on asked for, or a trial of it. */
export interface RequestedAddOn {
  addOn: AddOnRef;
  id: string;
  trialDays?: number | undefined;
  /** `add_on`: names this variant of `FeatureRequestItem`. */
  type: "add_on";
}

/** Converts `RequestedAddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const RequestedAddOnSerializer = {
  parse(json: any, path = "$"): RequestedAddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_on", "id", "trial_days", "type"]),
      addOn: AddOnRefSerializer.parse(json["add_on"], decodePath(path, "add_on")),
      id: decodeString(json["id"], path, "id"),
      trialDays:
        json["trial_days"] != null
          ? decodeInteger(json["trial_days"], path, "trial_days")
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "add_on")
          : "add_on",
    };
  },

  serialize(value: RequestedAddOn): any {
    return {
      ...extraProperties(value, ["addOn", "id", "trialDays", "type"]),
      add_on: AddOnRefSerializer.serialize(value.addOn),
      id: value.id,
      trial_days: value.trialDays,
      type: value.type ?? "add_on",
    };
  },
};
