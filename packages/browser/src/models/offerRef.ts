// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type OfferId, OfferIdSerializer } from "./offerId.js";
/** An offer named by another resource. */
export interface OfferRef {
  /** The offer's code; its id when the code cannot be read. */
  code: string;
  /** The offer's id. */
  id: OfferId;
  /** The offer's name. */
  name: string;
}

/** Converts `OfferRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferRefSerializer = {
  parse(json: any, path = "$"): OfferRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "id", "name"]),
      code: decodeString(json["code"], path, "code"),
      id: OfferIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: OfferRef): any {
    return {
      ...extraProperties(value, ["code", "id", "name"]),
      code: value.code,
      id: OfferIdSerializer.serialize(value.id),
      name: value.name,
    };
  },
};
