// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a customer may do with a subscription in the customer portal: `allowed`; `ask_team`,
 * shown, the customer is sent to your team; `hidden`.
 */
export const PortalAccess = {
  Allowed: "allowed",
  AskTeam: "ask_team",
  Hidden: "hidden",
} as const;
export type PortalAccess =
  | (typeof PortalAccess)[keyof typeof PortalAccess]
  | (string & {});

/** Converts `PortalAccess` values from (`parse`) and to (`serialize`) their JSON form. */
export const PortalAccessSerializer = {
  parse(json: any, path = "$"): PortalAccess {
    return decodeString(json, path);
  },

  serialize(value: PortalAccess): any {
    return value;
  },
};
