// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type ChargeChangeType, ChargeChangeTypeSerializer } from "./chargeChangeType.js";
import {
  type SubscriptionCharge,
  SubscriptionChargeSerializer,
} from "./subscriptionCharge.js";
/** A charge the change adds, reprices or removes. */
export interface ChargeChange {
  /** As the subscription bills it now; absent on an added charge. */
  current?: SubscriptionCharge | undefined;
  name: string;
  /** As it bills after the change; absent on a removed charge. */
  new?: SubscriptionCharge | undefined;
  type: ChargeChangeType;
}

/** Converts `ChargeChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChargeChangeSerializer = {
  parse(json: any, path = "$"): ChargeChange {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["current", "name", "new", "type"]),
      current:
        json["current"] != null
          ? SubscriptionChargeSerializer.parse(
              json["current"],
              decodePath(path, "current")
            )
          : undefined,
      name: decodeString(json["name"], path, "name"),
      new:
        json["new"] != null
          ? SubscriptionChargeSerializer.parse(json["new"], decodePath(path, "new"))
          : undefined,
      type: ChargeChangeTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: ChargeChange): any {
    return {
      ...extraProperties(value, ["current", "name", "new", "type"]),
      current:
        value.current != null
          ? SubscriptionChargeSerializer.serialize(value.current)
          : undefined,
      name: value.name,
      new:
        value.new != null ? SubscriptionChargeSerializer.serialize(value.new) : undefined,
      type: ChargeChangeTypeSerializer.serialize(value.type),
    };
  },
};
