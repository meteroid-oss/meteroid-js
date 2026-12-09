// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("wallets.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"credit_on_account":9007199254740993,"denies_at_zero":false,"low_balance_thresholds":[-9007199254740993],"subscription_credit":[{"credit_on_account":9007199254740993,"subscription":{"id":"subscription_id_80"}}],"upcoming_credit":-9007199254740993,"usage_at_zero":"follow_plan","usage_only_credit":-9007199254740993}]}',
  });
  await client.wallets.list();
  assert.deepEqual(requests, ["GET /api/client/v2/wallets"]);
});
