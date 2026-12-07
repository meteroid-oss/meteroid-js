// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type LastSet, LastSetSerializer } from "./lastSet.js";
import { type LevelResource, LevelResourceSerializer } from "./levelResource.js";
/** A limit counted by your app: the count, the last `set` and the adds since. */
export interface AppCountExplain {
  addsSince: number;
  addsSum: string;
  count: string;
  lastAddAt?: Date | undefined;
  lastSet?: LastSet | undefined;
  /** The resource counted; absent for the customer as a whole. */
  resource?: LevelResource | undefined;
}

/** Converts `AppCountExplain` values from (`parse`) and to (`serialize`) their JSON form. */
export const AppCountExplainSerializer = {
  parse(json: any, path = "$"): AppCountExplain {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "adds_since",
        "adds_sum",
        "count",
        "last_add_at",
        "last_set",
        "resource",
      ]),
      addsSince: decodeInteger(json["adds_since"], path, "adds_since"),
      addsSum: decodeString(json["adds_sum"], path, "adds_sum"),
      count: decodeString(json["count"], path, "count"),
      lastAddAt:
        json["last_add_at"] != null
          ? decodeDateTime(json["last_add_at"], path, "last_add_at")
          : undefined,
      lastSet:
        json["last_set"] != null
          ? LastSetSerializer.parse(json["last_set"], decodePath(path, "last_set"))
          : undefined,
      resource:
        json["resource"] != null
          ? LevelResourceSerializer.parse(json["resource"], decodePath(path, "resource"))
          : undefined,
    };
  },

  serialize(value: AppCountExplain): any {
    return {
      ...extraProperties(value, [
        "addsSince",
        "addsSum",
        "count",
        "lastAddAt",
        "lastSet",
        "resource",
      ]),
      adds_since: value.addsSince,
      adds_sum: value.addsSum,
      count: value.count,
      last_add_at: value.lastAddAt,
      last_set:
        value.lastSet != null ? LastSetSerializer.serialize(value.lastSet) : undefined,
      resource:
        value.resource != null
          ? LevelResourceSerializer.serialize(value.resource)
          : undefined,
    };
  },
};
