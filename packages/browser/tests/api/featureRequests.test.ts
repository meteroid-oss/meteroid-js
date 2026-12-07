// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, ClientCreateFeatureRequestSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("feature_requests.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"created_at":"2023-12-31T23:59:59.999-05:30","id":"sample","items":[{"type":"feature","feature":{"code":"sample","id":"feature_id_87"},"id":"sample"}],"message":"sample","status":"open"}]}',
  });
  await client.featureRequests.list();
  assert.deepEqual(requests, ["GET /api/client/v2/feature-requests"]);
});

test("feature_requests.create", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"created_at":"2023-12-31T23:59:59.999-05:30","id":"sample","items":[{"type":"feature","feature":{"code":"sample","id":"feature_id_95"},"id":"sample"}],"message":"sample","status":"declined"}',
  });
  await client.featureRequests.create(
    ClientCreateFeatureRequestSerializer.parse(
      parseJson('{"items":[{"type":"feature","feature":"sample"}]}')
    )
  );
  assert.deepEqual(requests, ["POST /api/client/v2/feature-requests"]);
});
