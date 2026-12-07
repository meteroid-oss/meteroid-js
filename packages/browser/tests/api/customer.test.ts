// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("customer.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"id":"sample","name":"sample","type":"company"}',
  });
  await client.customer.retrieve();
  assert.deepEqual(requests, ["GET /api/client/v2/customer"]);
});
