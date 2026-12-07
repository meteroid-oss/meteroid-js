// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ResourceName, ResourceNameSerializer } from "./resourceName.js";
/**
 * What a check asks through the client API, as API v2's check asks it. `explain` and
 * `current_count` take a secret key.
 */
export interface ClientCheckEntitlement {
  /** Attributes the token claims, `{"site.environment": "staging"}`. */
  attributes?: { [key: string]: string } | undefined;
  /** Refused: it takes a secret key. */
  currentCount?: string | null | undefined;
  /** Refused: it takes a secret key. */
  explain?: boolean | undefined;
  /** The feature, by code or id. */
  feature: string;
  /** The units about to be used; 1 by default. */
  requested?: string | null | undefined;
  /**
   * The resource the token claims, `{"id": …}` or `{"type": …, "key": …}`; left out, the
   * customer as a whole.
   */
  resource?: ResourceName | null | undefined;
}

/** Converts `ClientCheckEntitlement` values from (`parse`) and to (`serialize`) their JSON form. */
export const ClientCheckEntitlementSerializer = {
  parse(json: any, path = "$"): ClientCheckEntitlement {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "attributes",
        "current_count",
        "explain",
        "feature",
        "requested",
        "resource",
      ]),
      attributes:
        json["attributes"] != null
          ? decodeMap(
              json["attributes"],
              path,
              "attributes",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      currentCount:
        json["current_count"] != null
          ? decodeString(json["current_count"], path, "current_count")
          : json["current_count"],
      explain:
        json["explain"] != null
          ? decodeBoolean(json["explain"], path, "explain")
          : undefined,
      feature: decodeString(json["feature"], path, "feature"),
      requested:
        json["requested"] != null
          ? decodeString(json["requested"], path, "requested")
          : json["requested"],
      resource:
        json["resource"] != null
          ? ResourceNameSerializer.parse(json["resource"], decodePath(path, "resource"))
          : json["resource"],
    };
  },

  serialize(value: ClientCheckEntitlement): any {
    return {
      ...extraProperties(value, [
        "attributes",
        "currentCount",
        "explain",
        "feature",
        "requested",
        "resource",
      ]),
      attributes: value.attributes,
      current_count: value.currentCount,
      explain: value.explain,
      feature: value.feature,
      requested: value.requested,
      resource:
        value.resource != null
          ? ResourceNameSerializer.serialize(value.resource)
          : value.resource,
    };
  },
};
