// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, CancellationReasonInputSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("cancellation_flow.accept_offer", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: "{}",
  });
  await client.cancellationFlow.acceptOffer("id");
  assert.deepEqual(requests, ["POST /api/client/v2/cancellation-sessions/id/accept"]);
});

test("cancellation_flow.confirm", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"effective_date":"1999-12-31"}',
  });
  await client.cancellationFlow.confirm("id");
  assert.deepEqual(requests, ["POST /api/client/v2/cancellation-sessions/id/confirm"]);
});

test("cancellation_flow.submit_reason", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: "{}",
  });
  await client.cancellationFlow.submitReason(
    "id",
    CancellationReasonInputSerializer.parse(parseJson('{"reason":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/client/v2/cancellation-sessions/id/reason"]);
});

test("cancellation_flow.start", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"enabled":false,"reasons":[{"id":"sample","label":"sample"}]}',
  });
  await client.cancellationFlow.start("id");
  assert.deepEqual(requests, ["POST /api/client/v2/subscriptions/id/cancellation-flow"]);
});
