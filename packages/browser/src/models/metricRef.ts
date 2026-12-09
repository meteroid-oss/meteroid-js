// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type BillableMetricId, BillableMetricIdSerializer } from "./billableMetricId.js";
/** A metric named by another resource. */
export interface MetricRef {
  /** Its code; its id when the code cannot be read. */
  code: string;
  /** Its id. */
  id: BillableMetricId;
}

/** Converts `MetricRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const MetricRefSerializer = {
  parse(json: any, path = "$"): MetricRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "id"]),
      code: decodeString(json["code"], path, "code"),
      id: BillableMetricIdSerializer.parse(json["id"], decodePath(path, "id")),
    };
  },

  serialize(value: MetricRef): any {
    return {
      ...extraProperties(value, ["code", "id"]),
      code: value.code,
      id: BillableMetricIdSerializer.serialize(value.id),
    };
  },
};
