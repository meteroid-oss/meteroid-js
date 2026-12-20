// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseJson, PaymentMethodSetupInputSerializer } from "../../src/index.js";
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

test("customer.list_client_payment_method_options", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"available":false,"type":"direct_debit"}]}',
  });
  await client.customer.listClientPaymentMethodOptions();
  assert.deepEqual(requests, ["GET /api/client/v2/payment-method-options"]);
});

test("customer.create_client_payment_method_setup", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"type":"direct_debit","url":"sample"}',
  });
  await client.customer.createClientPaymentMethodSetup(
    PaymentMethodSetupInputSerializer.parse(
      parseJson('{"return_url":"sample","type":"card"}')
    )
  );
  assert.deepEqual(requests, ["POST /api/client/v2/payment-method-setups"]);
});
