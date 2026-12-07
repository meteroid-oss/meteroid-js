// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A number feature's value. */
export interface NumberValue {
  number: string;
  /** `number`: names this variant of `EntitlementValue`. */
  type: "number";
}

/** Converts `NumberValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const NumberValueSerializer = {
  parse(json: any, path = "$"): NumberValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["number", "type"]),
      number: decodeString(json["number"], path, "number"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "number")
          : "number",
    };
  },

  serialize(value: NumberValue): any {
    return {
      ...extraProperties(value, ["number", "type"]),
      number: value.number,
      type: value.type ?? "number",
    };
  },
};
