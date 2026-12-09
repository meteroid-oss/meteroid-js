// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type PlanId, PlanIdSerializer } from "./planId.js";
/**
 * A plan named by another resource: a subscription's and a checkout's at the version and the
 * option bought, a pricing card's as the plan alone.
 */
export interface PlanRef {
  /** The plan's code; its id when the code cannot be read. */
  code: string;
  /** The plan's id. */
  id: PlanId;
  /**
   * The option, by alias; none for a subscription older than options, or the plan named
   * alone.
   */
  option?: string | undefined;
  /** The version number; none where the plan is named alone (a pricing card). */
  version?: number | undefined;
}

/** Converts `PlanRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanRefSerializer = {
  parse(json: any, path = "$"): PlanRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "id", "option", "version"]),
      code: decodeString(json["code"], path, "code"),
      id: PlanIdSerializer.parse(json["id"], decodePath(path, "id")),
      option:
        json["option"] != null ? decodeString(json["option"], path, "option") : undefined,
      version:
        json["version"] != null
          ? decodeInteger(json["version"], path, "version")
          : undefined,
    };
  },

  serialize(value: PlanRef): any {
    return {
      ...extraProperties(value, ["code", "id", "option", "version"]),
      code: value.code,
      id: PlanIdSerializer.serialize(value.id),
      option: value.option,
      version: value.version,
    };
  },
};
