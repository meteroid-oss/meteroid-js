// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type EntitlementLevel, EntitlementLevelSerializer } from "./entitlementLevel.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type FeatureKind, FeatureKindSerializer } from "./featureKind.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";
import { type IncludedBy, IncludedBySerializer } from "./includedBy.js";
import { type ProductRef, ProductRefSerializer } from "./productRef.js";
import { type ResourceTypeRef, ResourceTypeRefSerializer } from "./resourceTypeRef.js";
/** A feature as the customer may use it. */
export interface CustomerEntitlement {
  /** The resource type the feature applies per; none: the customer. */
  appliesPer?: ResourceTypeRef | undefined;
  /** The feature's values of the tenant's feature properties, by key. */
  customProperties: { [key: string]: unknown };
  feature: FeatureRef;
  includedBy: IncludedBy;
  /** The primary level first. */
  levels: EntitlementLevel[];
  /** The feature's name. */
  name: string;
  /** The product the feature belongs to; none for a feature of the whole catalog. */
  product?: ProductRef | undefined;
  type: FeatureKind;
  /** What a number or a limit counts. */
  unit?: string | undefined;
  /** The primary level's value, capped by the other levels; absent: not entitled. */
  value?: EntitlementValue | undefined;
}

/** Converts `CustomerEntitlement` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerEntitlementSerializer = {
  parse(json: any, path = "$"): CustomerEntitlement {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applies_per",
        "custom_properties",
        "feature",
        "included_by",
        "levels",
        "name",
        "product",
        "type",
        "unit",
        "value",
      ]),
      appliesPer:
        json["applies_per"] != null
          ? ResourceTypeRefSerializer.parse(
              json["applies_per"],
              decodePath(path, "applies_per")
            )
          : undefined,
      customProperties: decodeMap(
        json["custom_properties"],
        path,
        "custom_properties",
        (entry: any) => entry
      ),
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      includedBy: IncludedBySerializer.parse(
        json["included_by"],
        decodePath(path, "included_by")
      ),
      levels: decodeList(
        json["levels"],
        path,
        "levels",
        (item: any, p: string, i: number) =>
          EntitlementLevelSerializer.parse(item, decodePath(p, i))
      ),
      name: decodeString(json["name"], path, "name"),
      product:
        json["product"] != null
          ? ProductRefSerializer.parse(json["product"], decodePath(path, "product"))
          : undefined,
      type: FeatureKindSerializer.parse(json["type"], decodePath(path, "type")),
      unit: json["unit"] != null ? decodeString(json["unit"], path, "unit") : undefined,
      value:
        json["value"] != null
          ? EntitlementValueSerializer.parse(json["value"], decodePath(path, "value"))
          : undefined,
    };
  },

  serialize(value: CustomerEntitlement): any {
    return {
      ...extraProperties(value, [
        "appliesPer",
        "customProperties",
        "feature",
        "includedBy",
        "levels",
        "name",
        "product",
        "type",
        "unit",
        "value",
      ]),
      applies_per:
        value.appliesPer != null
          ? ResourceTypeRefSerializer.serialize(value.appliesPer)
          : undefined,
      custom_properties: value.customProperties,
      feature: FeatureRefSerializer.serialize(value.feature),
      included_by: IncludedBySerializer.serialize(value.includedBy),
      levels: value.levels.map((item: any) => EntitlementLevelSerializer.serialize(item)),
      name: value.name,
      product:
        value.product != null ? ProductRefSerializer.serialize(value.product) : undefined,
      type: FeatureKindSerializer.serialize(value.type),
      unit: value.unit,
      value:
        value.value != null
          ? EntitlementValueSerializer.serialize(value.value)
          : undefined,
    };
  },
};
