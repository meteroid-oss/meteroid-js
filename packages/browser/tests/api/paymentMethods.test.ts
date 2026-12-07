// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("payment_methods.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"created_at":"2024-03-15T10:30:45.123+02:00","default":true,"id":"customer_payment_method_id_67","label":"sample","type":"card","updated_at":"2023-12-31T23:59:59.999-05:30"}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.paymentMethods.list();
  assert.deepEqual(requests, ["GET /api/client/v2/payment-methods"]);
});
