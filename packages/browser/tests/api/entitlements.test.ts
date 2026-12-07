// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, ClientCheckEntitlementSerializer } from "../../src/index.js";
import { mock } from "./mock.js";

test("entitlements.snapshot", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"attributes_ignored":["sample"],"entitlements":[{"custom_properties":{"alpha":{"key":"value","count":3,"ratio":0.5,"flags":[true,false],"nested":{"ok":true}}},"feature":{"code":"sample","id":"feature_id_84"},"included_by":"customer","levels":[{"level":"resource_type","primary":true}],"name":"sample","type":"value"}],"etag":"sample","warnings":["sample"]}',
  });
  await client.entitlements.snapshot();
  assert.deepEqual(requests, ["GET /api/client/v2/entitlements"]);
});

test("entitlements.check", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"allowed":false,"as_of":"2024-03-15T10:30:45.123+02:00","attributes_ignored":["sample"],"feature":{"code":"sample","id":"feature_id_95"},"in_overage":true,"levels":[{"allowed":true,"in_overage":true,"level":"customer","near_limit":false,"primary":false}],"near_limit":false,"usage_source":"live","warnings":["sample"]}',
  });
  await client.entitlements.check(
    ClientCheckEntitlementSerializer.parse(parseJson('{"feature":"sample"}'))
  );
  assert.deepEqual(requests, ["POST /api/client/v2/entitlements/check"]);
});

test("entitlements.check_by_query", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"allowed":false,"as_of":"2024-03-15T10:30:45.123+02:00","attributes_ignored":["sample"],"feature":{"code":"sample","id":"feature_id_95"},"in_overage":true,"levels":[{"allowed":true,"in_overage":true,"level":"customer","near_limit":false,"primary":false}],"near_limit":false,"usage_source":"live","warnings":["sample"]}',
  });
  await client.entitlements.checkByQuery("feature");
  assert.deepEqual(requests, ["GET /api/client/v2/entitlements/feature/check"]);
});
