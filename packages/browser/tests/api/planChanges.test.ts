// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, PlanChangeSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("plan_changes.confirm", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"direction":"upgrade","effective_date":"1999-12-31","invoice_pending":true,"status":"completed"}',
  });
  await client.planChanges.confirm(
    "id",
    PlanChangeSerializer.parse(parseJson('{"plan":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/client/v2/subscriptions/id/plan-change"]);
});

test("plan_changes.preview", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"applies_now":false,"charges":[{"name":"sample","type":"changed"}],"currency":"sample","direction":"downgrade","effective_date":"1999-12-31","plan":{"code":"sample","id":"plan_id_58"},"plan_name":"sample"}',
  });
  await client.planChanges.preview(
    "id",
    PlanChangeSerializer.parse(parseJson('{"plan":"sample"}'))
  );
  assert.deepEqual(requests, [
    "POST /api/client/v2/subscriptions/id/plan-change/preview",
  ]);
});
