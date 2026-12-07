// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type FeatureRequestItem,
  FeatureRequestItemSerializer,
} from "./featureRequestItem.js";
import {
  type FeatureRequestStatus,
  FeatureRequestStatusSerializer,
} from "./featureRequestStatus.js";
/** A request as its customer reads it: what was asked, and the answer once given. */
export interface ClientFeatureRequest {
  createdAt: Date;
  id: string;
  items: FeatureRequestItem[];
  message: string;
  /** What the team wrote back, if anything. */
  reply?: string | undefined;
  resolvedAt?: Date | undefined;
  status: FeatureRequestStatus;
}

/** Converts `ClientFeatureRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const ClientFeatureRequestSerializer = {
  parse(json: any, path = "$"): ClientFeatureRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "created_at",
        "id",
        "items",
        "message",
        "reply",
        "resolved_at",
        "status",
      ]),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      id: decodeString(json["id"], path, "id"),
      items: decodeList(json["items"], path, "items", (item: any, p: string, i: number) =>
        FeatureRequestItemSerializer.parse(item, decodePath(p, i))
      ),
      message: decodeString(json["message"], path, "message"),
      reply:
        json["reply"] != null ? decodeString(json["reply"], path, "reply") : undefined,
      resolvedAt:
        json["resolved_at"] != null
          ? decodeDateTime(json["resolved_at"], path, "resolved_at")
          : undefined,
      status: FeatureRequestStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
    };
  },

  serialize(value: ClientFeatureRequest): any {
    return {
      ...extraProperties(value, [
        "createdAt",
        "id",
        "items",
        "message",
        "reply",
        "resolvedAt",
        "status",
      ]),
      created_at: value.createdAt,
      id: value.id,
      items: value.items.map((item: any) => FeatureRequestItemSerializer.serialize(item)),
      message: value.message,
      reply: value.reply,
      resolved_at: value.resolvedAt,
      status: FeatureRequestStatusSerializer.serialize(value.status),
    };
  },
};
