// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("subscriptions.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"cadence":"semiannual","currency":"sample","current_period":{"start":"2024-02-29"},"dates":{"start_date":"1999-12-31"},"id":"sample","plan":{"code":"sample","id":"plan_id_12"},"plan_name":"sample","status":"trial_expired","tax_inclusive":false}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.subscriptions.list();
  assert.deepEqual(requests, ["GET /api/client/v2/subscriptions"]);
});

test("subscriptions.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"cadence":"annual","currency":"sample","current_period":{"start":"2024-02-29"},"dates":{"start_date":"2024-02-29"},"id":"sample","plan":{"code":"sample","id":"plan_id_5"},"plan_name":"sample","status":"trial_active","tax_inclusive":false}',
  });
  await client.subscriptions.retrieve("id");
  assert.deepEqual(requests, ["GET /api/client/v2/subscriptions/id"]);
});
