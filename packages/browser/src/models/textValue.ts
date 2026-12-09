// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A text, or one of a select's options. */
export interface TextValue {
  text: string;
  /** `text`: names this variant of `EntitlementValue`. */
  type: "text";
}

/** Converts `TextValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const TextValueSerializer = {
  parse(json: any, path = "$"): TextValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["text", "type"]),
      text: decodeString(json["text"], path, "text"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "text")
          : "text",
    };
  },

  serialize(value: TextValue): any {
    return {
      ...extraProperties(value, ["text", "type"]),
      text: value.text,
      type: value.type ?? "text",
    };
  },
};
