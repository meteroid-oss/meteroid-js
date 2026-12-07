// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Which way a change goes: `downgrade` when any part of it gets less (a cheaper fee, less
 * credit, a shorter cadence, fewer seats, a lower level; a cancellation is one); `upgrade` when
 * a part gets more and none less; `lateral` when none changes either way.
 */
export const Direction = {
  Upgrade: "upgrade",
  Downgrade: "downgrade",
  Lateral: "lateral",
} as const;
export type Direction = (typeof Direction)[keyof typeof Direction] | (string & {});

/** Converts `Direction` values from (`parse`) and to (`serialize`) their JSON form. */
export const DirectionSerializer = {
  parse(json: any, path = "$"): Direction {
    return decodeString(json, path);
  },

  serialize(value: Direction): any {
    return value;
  },
};
