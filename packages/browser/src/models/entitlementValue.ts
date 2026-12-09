// this file is @generated
import { decodeObject } from "../decode.js";
import { type JsonValue, JsonValueSerializer } from "./jsonValue.js";
import { type LimitValue, LimitValueSerializer } from "./limitValue.js";
import { type NumberValue, NumberValueSerializer } from "./numberValue.js";
import { type OffValue, OffValueSerializer } from "./offValue.js";
import { type OnValue, OnValueSerializer } from "./onValue.js";
import { type TextValue, TextValueSerializer } from "./textValue.js";
import { type UnlimitedValue, UnlimitedValueSerializer } from "./unlimitedValue.js";

export interface EntitlementValueOn extends OnValue {
  type: "on";
}
export interface EntitlementValueOff extends OffValue {
  type: "off";
}
export interface EntitlementValueLimit extends LimitValue {
  type: "limit";
}
export interface EntitlementValueUnlimited extends UnlimitedValue {
  type: "unlimited";
}
export interface EntitlementValueNumber extends NumberValue {
  type: "number";
}
export interface EntitlementValueText extends TextValue {
  type: "text";
}
export interface EntitlementValueJson extends JsonValue {
  type: "json";
}

/**
 * The value a row gives, of the feature's type. A boolean takes `on` or `off`. A limit takes
 * `limit`, `unlimited` or `off`: `off` means not entitled at all, while a limit of 0 is
 * entitled to none. A limit counted from credits takes `on` or `off`: its amount is the
 * customer's balance. A value feature takes `number`, `text` (also a select's option) or `json`.
 */
export type EntitlementValue =
  | EntitlementValueOn
  | EntitlementValueOff
  | EntitlementValueLimit
  | EntitlementValueUnlimited
  | EntitlementValueNumber
  | EntitlementValueText
  | EntitlementValueJson;

/** Converts `EntitlementValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementValueSerializer = {
  parse(json: any, path = "$"): EntitlementValue {
    decodeObject(json, path);
    switch (json["type"]) {
      case "on":
        return {
          ...OnValueSerializer.parse(json, path),
          type: "on",
        };
      case "off":
        return {
          ...OffValueSerializer.parse(json, path),
          type: "off",
        };
      case "limit":
        return {
          ...LimitValueSerializer.parse(json, path),
          type: "limit",
        };
      case "unlimited":
        return {
          ...UnlimitedValueSerializer.parse(json, path),
          type: "unlimited",
        };
      case "number":
        return {
          ...NumberValueSerializer.parse(json, path),
          type: "number",
        };
      case "text":
        return {
          ...TextValueSerializer.parse(json, path),
          type: "text",
        };
      case "json":
        return {
          ...JsonValueSerializer.parse(json, path),
          type: "json",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: EntitlementValue): any {
    switch (value.type) {
      case "on":
        return {
          ...OnValueSerializer.serialize(value),
          type: "on",
        };
      case "off":
        return {
          ...OffValueSerializer.serialize(value),
          type: "off",
        };
      case "limit":
        return {
          ...LimitValueSerializer.serialize(value),
          type: "limit",
        };
      case "unlimited":
        return {
          ...UnlimitedValueSerializer.serialize(value),
          type: "unlimited",
        };
      case "number":
        return {
          ...NumberValueSerializer.serialize(value),
          type: "number",
        };
      case "text":
        return {
          ...TextValueSerializer.serialize(value),
          type: "text",
        };
      case "json":
        return {
          ...JsonValueSerializer.serialize(value),
          type: "json",
        };
      default:
        return value;
    }
  },
};
