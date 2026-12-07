// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type PortalAccess, PortalAccessSerializer } from "./portalAccess.js";
/**
 * What the customer may change of a subscription themselves, as its portal policy allows:
 * `allowed`, `ask_team` (shown, the request goes to the merchant) or `hidden`.
 */
export interface SubscriptionActions {
  addSeats: PortalAccess;
  buyAddOns: PortalAccess;
  cancel: PortalAccess;
  changeLevels: PortalAccess;
  downgrade: PortalAccess;
  removeAddOns: PortalAccess;
  removeSeats: PortalAccess;
  switchOption: PortalAccess;
  upgrade: PortalAccess;
}

/** Converts `SubscriptionActions` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionActionsSerializer = {
  parse(json: any, path = "$"): SubscriptionActions {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_seats",
        "buy_add_ons",
        "cancel",
        "change_levels",
        "downgrade",
        "remove_add_ons",
        "remove_seats",
        "switch_option",
        "upgrade",
      ]),
      addSeats: PortalAccessSerializer.parse(
        json["add_seats"],
        decodePath(path, "add_seats")
      ),
      buyAddOns: PortalAccessSerializer.parse(
        json["buy_add_ons"],
        decodePath(path, "buy_add_ons")
      ),
      cancel: PortalAccessSerializer.parse(json["cancel"], decodePath(path, "cancel")),
      changeLevels: PortalAccessSerializer.parse(
        json["change_levels"],
        decodePath(path, "change_levels")
      ),
      downgrade: PortalAccessSerializer.parse(
        json["downgrade"],
        decodePath(path, "downgrade")
      ),
      removeAddOns: PortalAccessSerializer.parse(
        json["remove_add_ons"],
        decodePath(path, "remove_add_ons")
      ),
      removeSeats: PortalAccessSerializer.parse(
        json["remove_seats"],
        decodePath(path, "remove_seats")
      ),
      switchOption: PortalAccessSerializer.parse(
        json["switch_option"],
        decodePath(path, "switch_option")
      ),
      upgrade: PortalAccessSerializer.parse(json["upgrade"], decodePath(path, "upgrade")),
    };
  },

  serialize(value: SubscriptionActions): any {
    return {
      ...extraProperties(value, [
        "addSeats",
        "buyAddOns",
        "cancel",
        "changeLevels",
        "downgrade",
        "removeAddOns",
        "removeSeats",
        "switchOption",
        "upgrade",
      ]),
      add_seats: PortalAccessSerializer.serialize(value.addSeats),
      buy_add_ons: PortalAccessSerializer.serialize(value.buyAddOns),
      cancel: PortalAccessSerializer.serialize(value.cancel),
      change_levels: PortalAccessSerializer.serialize(value.changeLevels),
      downgrade: PortalAccessSerializer.serialize(value.downgrade),
      remove_add_ons: PortalAccessSerializer.serialize(value.removeAddOns),
      remove_seats: PortalAccessSerializer.serialize(value.removeSeats),
      switch_option: PortalAccessSerializer.serialize(value.switchOption),
      upgrade: PortalAccessSerializer.serialize(value.upgrade),
    };
  },
};
