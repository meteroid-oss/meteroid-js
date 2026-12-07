// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import {
  type EntitlementEffect,
  EntitlementEffectSerializer,
} from "./entitlementEffect.js";
import { type EntitlementId, EntitlementIdSerializer } from "./entitlementId.js";
import { type EntitlementOwner, EntitlementOwnerSerializer } from "./entitlementOwner.js";
/** The row the value comes from. */
export interface Origin {
  effect: EntitlementEffect;
  entitlement: EntitlementId;
  owner: EntitlementOwner;
}

/** Converts `Origin` values from (`parse`) and to (`serialize`) their JSON form. */
export const OriginSerializer = {
  parse(json: any, path = "$"): Origin {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["effect", "entitlement", "owner"]),
      effect: EntitlementEffectSerializer.parse(
        json["effect"],
        decodePath(path, "effect")
      ),
      entitlement: EntitlementIdSerializer.parse(
        json["entitlement"],
        decodePath(path, "entitlement")
      ),
      owner: EntitlementOwnerSerializer.parse(json["owner"], decodePath(path, "owner")),
    };
  },

  serialize(value: Origin): any {
    return {
      ...extraProperties(value, ["effect", "entitlement", "owner"]),
      effect: EntitlementEffectSerializer.serialize(value.effect),
      entitlement: EntitlementIdSerializer.serialize(value.entitlement),
      owner: EntitlementOwnerSerializer.serialize(value.owner),
    };
  },
};
