// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";
/** A subscription named by another resource. */
export interface SubscriptionRef {
  /** The integrator's own id of the subscription; paths take it in place of the id. */
  externalId?: string | undefined;
  /** The subscription's id. */
  id: SubscriptionId;
}

/** Converts `SubscriptionRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionRefSerializer = {
  parse(json: any, path = "$"): SubscriptionRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["external_id", "id"]),
      externalId:
        json["external_id"] != null
          ? decodeString(json["external_id"], path, "external_id")
          : undefined,
      id: SubscriptionIdSerializer.parse(json["id"], decodePath(path, "id")),
    };
  },

  serialize(value: SubscriptionRef): any {
    return {
      ...extraProperties(value, ["externalId", "id"]),
      external_id: value.externalId,
      id: SubscriptionIdSerializer.serialize(value.id),
    };
  },
};
