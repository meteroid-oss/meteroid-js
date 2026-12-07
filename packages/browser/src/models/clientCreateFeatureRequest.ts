// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CreateFeatureRequestItem,
  CreateFeatureRequestItemSerializer,
} from "./createFeatureRequestItem.js";

export interface ClientCreateFeatureRequest {
  /**
   * 1 to 20 things asked for, each once: a feature (access with no `value`, a limit, a
   * decimal or `unlimited`, or a value), a plan, an add-on or a product; a trial with
   * `trial_days`.
   */
  items: CreateFeatureRequestItem[];
  message?: string | null | undefined;
  /** Who asked, in your app (an email or a name). */
  requestedBy?: string | null | undefined;
  /** One of the customer's subscriptions the request is about, by id. */
  subscription?: string | null | undefined;
}

/** Converts `ClientCreateFeatureRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const ClientCreateFeatureRequestSerializer = {
  parse(json: any, path = "$"): ClientCreateFeatureRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["items", "message", "requested_by", "subscription"]),
      items: decodeList(json["items"], path, "items", (item: any, p: string, i: number) =>
        CreateFeatureRequestItemSerializer.parse(item, decodePath(p, i))
      ),
      message:
        json["message"] != null
          ? decodeString(json["message"], path, "message")
          : json["message"],
      requestedBy:
        json["requested_by"] != null
          ? decodeString(json["requested_by"], path, "requested_by")
          : json["requested_by"],
      subscription:
        json["subscription"] != null
          ? decodeString(json["subscription"], path, "subscription")
          : json["subscription"],
    };
  },

  serialize(value: ClientCreateFeatureRequest): any {
    return {
      ...extraProperties(value, ["items", "message", "requestedBy", "subscription"]),
      items: value.items.map((item: any) =>
        CreateFeatureRequestItemSerializer.serialize(item)
      ),
      message: value.message,
      requested_by: value.requestedBy,
      subscription: value.subscription,
    };
  },
};
