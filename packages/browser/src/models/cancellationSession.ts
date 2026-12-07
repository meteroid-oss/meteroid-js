// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type CancellationReason,
  CancellationReasonSerializer,
} from "./cancellationReason.js";
/** The flow started for a subscription. */
export interface CancellationSession {
  /** `false` when there is no flow to run for this subscription: cancel it directly. */
  enabled: boolean;
  /** The session (`rses_…`), when `enabled`. */
  id?: string | undefined;
  /** Empty when `enabled` is false. */
  reasons: CancellationReason[];
}

/** Converts `CancellationSession` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancellationSessionSerializer = {
  parse(json: any, path = "$"): CancellationSession {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["enabled", "id", "reasons"]),
      enabled: decodeBoolean(json["enabled"], path, "enabled"),
      id: json["id"] != null ? decodeString(json["id"], path, "id") : undefined,
      reasons: decodeList(
        json["reasons"],
        path,
        "reasons",
        (item: any, p: string, i: number) =>
          CancellationReasonSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: CancellationSession): any {
    return {
      ...extraProperties(value, ["enabled", "id", "reasons"]),
      enabled: value.enabled,
      id: value.id,
      reasons: value.reasons.map((item: any) =>
        CancellationReasonSerializer.serialize(item)
      ),
    };
  },
};
