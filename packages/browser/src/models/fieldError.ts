// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type FieldErrorCode, FieldErrorCodeSerializer } from "./fieldErrorCode.js";
/** A field the request was refused for. */
export interface FieldError {
  /** Why the field is refused. */
  code: FieldErrorCode;
  /** What is wrong with it, in English, for a person to read; it may change at any time. */
  message: string;
  /**
   * JSON pointer into the request body (`/charges/0/prices/1/model`), or the parameter or
   * header name (`limit`, `Idempotency-Key`).
   */
  path: string;
}

/** Converts `FieldError` values from (`parse`) and to (`serialize`) their JSON form. */
export const FieldErrorSerializer = {
  parse(json: any, path = "$"): FieldError {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "message", "path"]),
      code: FieldErrorCodeSerializer.parse(json["code"], decodePath(path, "code")),
      message: decodeString(json["message"], path, "message"),
      path: decodeString(json["path"], path, "path"),
    };
  },

  serialize(value: FieldError): any {
    return {
      ...extraProperties(value, ["code", "message", "path"]),
      code: FieldErrorCodeSerializer.serialize(value.code),
      message: value.message,
      path: value.path,
    };
  },
};
