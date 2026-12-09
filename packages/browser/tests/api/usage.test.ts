// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("usage.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"from":"2024-03-15T10:30:45.123+02:00","metrics":[{"groups":[{"dimensions":{"alpha":"sample"},"quantity":"-0.000123"}],"metric":{"code":"sample","id":"billable_metric_id_97"},"name":"sample","quantity":"-0.000123"}],"to":"2023-12-31T23:59:59.999-05:30"}',
  });
  await client.usage.retrieve("id");
  assert.deepEqual(requests, ["GET /api/client/v2/subscriptions/id/usage"]);
});
