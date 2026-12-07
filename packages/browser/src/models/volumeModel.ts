// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Tier, TierSerializer } from "./tier.js";
/** Every unit priced by the tier the total reaches. */
export interface VolumeModel {
  /** 1 to 100 tiers, the first starting at unit 0, ascending. */
  tiers: Tier[];
  /** `volume`: names this variant of `PriceModel`. */
  type: "volume";
}

/** Converts `VolumeModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const VolumeModelSerializer = {
  parse(json: any, path = "$"): VolumeModel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["tiers", "type"]),
      tiers: decodeList(json["tiers"], path, "tiers", (item: any, p: string, i: number) =>
        TierSerializer.parse(item, decodePath(p, i))
      ),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "volume")
          : "volume",
    };
  },

  serialize(value: VolumeModel): any {
    return {
      ...extraProperties(value, ["tiers", "type"]),
      tiers: value.tiers.map((item: any) => TierSerializer.serialize(item)),
      type: value.type ?? "volume",
    };
  },
};
