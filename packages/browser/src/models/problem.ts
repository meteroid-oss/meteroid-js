// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type FieldError, FieldErrorSerializer } from "./fieldError.js";
import { type ProblemCode, ProblemCodeSerializer } from "./problemCode.js";
/** An RFC 9457 problem: every v2 error answers one, as `application/problem+json`. */
export interface Problem {
  /** What went wrong; branch on it, not on `title` or `detail`. */
  code: ProblemCode;
  /**
   * What went wrong with this request, in English, for a person to read; it may change at any
   * time.
   */
  detail?: string | undefined;
  /** The fields refused, each at its path; absent when the problem is not a field's. */
  errors?: FieldError[] | undefined;
  /**
   * With `written_not_read_back` or `idempotency_response_not_kept`: the resource the write
   * made or changed, when it named one.
   */
  id?: string | undefined;
  /** The id of the request, as in the `Request-Id` header: quote it to support. */
  requestId?: string | undefined;
  /** The HTTP status of the response. */
  status: number;
  /** A short summary of the kind of problem, the same for every problem of its `code`. */
  title: string;
  /**
   * A URI naming the kind of problem, documented per `code`:
   * `https://docs.meteroid.com/api/v2/errors/``.
   */
  type: string;
}

/** Converts `Problem` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProblemSerializer = {
  parse(json: any, path = "$"): Problem {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "code",
        "detail",
        "errors",
        "id",
        "request_id",
        "status",
        "title",
        "type",
      ]),
      code: ProblemCodeSerializer.parse(json["code"], decodePath(path, "code")),
      detail:
        json["detail"] != null ? decodeString(json["detail"], path, "detail") : undefined,
      errors:
        json["errors"] != null
          ? decodeList(
              json["errors"],
              path,
              "errors",
              (item: any, p: string, i: number) =>
                FieldErrorSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      id: json["id"] != null ? decodeString(json["id"], path, "id") : undefined,
      requestId:
        json["request_id"] != null
          ? decodeString(json["request_id"], path, "request_id")
          : undefined,
      status: decodeInteger(json["status"], path, "status"),
      title: decodeString(json["title"], path, "title"),
      type: decodeString(json["type"], path, "type"),
    };
  },

  serialize(value: Problem): any {
    return {
      ...extraProperties(value, [
        "code",
        "detail",
        "errors",
        "id",
        "requestId",
        "status",
        "title",
        "type",
      ]),
      code: ProblemCodeSerializer.serialize(value.code),
      detail: value.detail,
      errors:
        value.errors != null
          ? value.errors.map((item: any) => FieldErrorSerializer.serialize(item))
          : undefined,
      id: value.id,
      request_id: value.requestId,
      status: value.status,
      title: value.title,
      type: value.type,
    };
  },
};
