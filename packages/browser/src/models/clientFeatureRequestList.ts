// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import {
  type ClientFeatureRequest,
  ClientFeatureRequestSerializer,
} from "./clientFeatureRequest.js";

export interface ClientFeatureRequestList {
  /** Newest first, at most 50. */
  data: ClientFeatureRequest[];
}

/** Converts `ClientFeatureRequestList` values from (`parse`) and to (`serialize`) their JSON form. */
export const ClientFeatureRequestListSerializer = {
  parse(json: any, path = "$"): ClientFeatureRequestList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        ClientFeatureRequestSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: ClientFeatureRequestList): any {
    return {
      ...extraProperties(value, ["data"]),
      data: value.data.map((item: any) => ClientFeatureRequestSerializer.serialize(item)),
    };
  },
};
