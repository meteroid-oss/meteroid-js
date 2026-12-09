// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import { type AppCountExplain, AppCountExplainSerializer } from "./appCountExplain.js";
import { type Contribution, ContributionSerializer } from "./contribution.js";
import {
  type CreditBalanceExplain,
  CreditBalanceExplainSerializer,
} from "./creditBalanceExplain.js";
import {
  type DecidingCandidate,
  DecidingCandidateSerializer,
} from "./decidingCandidate.js";
/**
 * How a level's value was made: each row's part, the subscriptions that could decide it, the
 * counts your app reported, and a limit counted from credits' balance.
 */
export interface LevelExplain {
  appCounts: AppCountExplain[];
  candidates: DecidingCandidate[];
  contributions: Contribution[];
  creditBalance?: CreditBalanceExplain | undefined;
}

/** Converts `LevelExplain` values from (`parse`) and to (`serialize`) their JSON form. */
export const LevelExplainSerializer = {
  parse(json: any, path = "$"): LevelExplain {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "app_counts",
        "candidates",
        "contributions",
        "credit_balance",
      ]),
      appCounts: decodeList(
        json["app_counts"],
        path,
        "app_counts",
        (item: any, p: string, i: number) =>
          AppCountExplainSerializer.parse(item, decodePath(p, i))
      ),
      candidates: decodeList(
        json["candidates"],
        path,
        "candidates",
        (item: any, p: string, i: number) =>
          DecidingCandidateSerializer.parse(item, decodePath(p, i))
      ),
      contributions: decodeList(
        json["contributions"],
        path,
        "contributions",
        (item: any, p: string, i: number) =>
          ContributionSerializer.parse(item, decodePath(p, i))
      ),
      creditBalance:
        json["credit_balance"] != null
          ? CreditBalanceExplainSerializer.parse(
              json["credit_balance"],
              decodePath(path, "credit_balance")
            )
          : undefined,
    };
  },

  serialize(value: LevelExplain): any {
    return {
      ...extraProperties(value, [
        "appCounts",
        "candidates",
        "contributions",
        "creditBalance",
      ]),
      app_counts: value.appCounts.map((item: any) =>
        AppCountExplainSerializer.serialize(item)
      ),
      candidates: value.candidates.map((item: any) =>
        DecidingCandidateSerializer.serialize(item)
      ),
      contributions: value.contributions.map((item: any) =>
        ContributionSerializer.serialize(item)
      ),
      credit_balance:
        value.creditBalance != null
          ? CreditBalanceExplainSerializer.serialize(value.creditBalance)
          : undefined,
    };
  },
};
