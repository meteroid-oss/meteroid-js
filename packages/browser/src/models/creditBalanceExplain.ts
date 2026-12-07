// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeDateTime, decodeObject, decodeString } from "../decode.js";
/**
 * A limit counted from credits: the credit in its unit the deciding subscription can spend, as
 * the check read it.
 */
export interface CreditBalanceExplain {
  asOf: Date;
  /**
   * Below 0 once the subscription's usage not invoiced yet exceeds its credit (`live` only);
   * the level's `remaining` never reads below 0.
   */
  balance: string;
  /** The usage not invoiced yet is taken out (Enterprise); else the balance as invoiced. */
  live: boolean;
  /** Absent without a wallet in the unit, which reads 0. */
  wallet?: string | undefined;
}

/** Converts `CreditBalanceExplain` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditBalanceExplainSerializer = {
  parse(json: any, path = "$"): CreditBalanceExplain {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["as_of", "balance", "live", "wallet"]),
      asOf: decodeDateTime(json["as_of"], path, "as_of"),
      balance: decodeString(json["balance"], path, "balance"),
      live: decodeBoolean(json["live"], path, "live"),
      wallet:
        json["wallet"] != null ? decodeString(json["wallet"], path, "wallet") : undefined,
    };
  },

  serialize(value: CreditBalanceExplain): any {
    return {
      ...extraProperties(value, ["asOf", "balance", "live", "wallet"]),
      as_of: value.asOf,
      balance: value.balance,
      live: value.live,
      wallet: value.wallet,
    };
  },
};
