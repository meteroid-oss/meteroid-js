// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CustomerEntitlement,
  CustomerEntitlementSerializer,
} from "./customerEntitlement.js";
import { type SnapshotResource, SnapshotResourceSerializer } from "./snapshotResource.js";
/**
 * Every feature with its levels. `etag` is also the `ETag` header: sent back as
 * `If-None-Match`, it answers `304` while the values are the same (usage is not part of it).
 */
export interface EntitlementSnapshot {
  /**
   * Attributes the request asserted that the stored resource holds other values of: the
   * stored ones were used.
   */
  attributesIgnored: string[];
  entitlements: CustomerEntitlement[];
  etag: string;
  resource?: SnapshotResource | undefined;
  /** `usage_unavailable`: a level's usage could not be read, its `used` is absent. */
  warnings: string[];
}

/** Converts `EntitlementSnapshot` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementSnapshotSerializer = {
  parse(json: any, path = "$"): EntitlementSnapshot {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "attributes_ignored",
        "entitlements",
        "etag",
        "resource",
        "warnings",
      ]),
      attributesIgnored: decodeList(
        json["attributes_ignored"],
        path,
        "attributes_ignored",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      entitlements: decodeList(
        json["entitlements"],
        path,
        "entitlements",
        (item: any, p: string, i: number) =>
          CustomerEntitlementSerializer.parse(item, decodePath(p, i))
      ),
      etag: decodeString(json["etag"], path, "etag"),
      resource:
        json["resource"] != null
          ? SnapshotResourceSerializer.parse(
              json["resource"],
              decodePath(path, "resource")
            )
          : undefined,
      warnings: decodeList(
        json["warnings"],
        path,
        "warnings",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
    };
  },

  serialize(value: EntitlementSnapshot): any {
    return {
      ...extraProperties(value, [
        "attributesIgnored",
        "entitlements",
        "etag",
        "resource",
        "warnings",
      ]),
      attributes_ignored: value.attributesIgnored,
      entitlements: value.entitlements.map((item: any) =>
        CustomerEntitlementSerializer.serialize(item)
      ),
      etag: value.etag,
      resource:
        value.resource != null
          ? SnapshotResourceSerializer.serialize(value.resource)
          : undefined,
      warnings: value.warnings,
    };
  },
};
