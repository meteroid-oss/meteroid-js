// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("invoices.list", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"data":[{"amount_due":-9007199254740993,"amount_paid":-9007199254740993,"applied_credits":9007199254740993,"coupons":[{"amount":9007199254740993,"name":"sample"}],"currency":"sample","customer_details":{"id":"customer_id_92","name":"sample"},"discount":9007199254740993,"files":{"pdf":false,"xml":true},"id":"sample","invoice_date":"1999-12-31","payment_status":"unpaid","period_start":"1999-12-31","status":"uncollectible","subtotal":9007199254740993,"tax":-9007199254740993,"tax_inclusive":true,"taxes":[{"amount":-9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":-9007199254740993}],"total":9007199254740993}],"has_more":true,"next_cursor":"sample"}',
  });
  await client.invoices.list();
  assert.deepEqual(requests, ["GET /api/client/v2/invoices"]);
});

test("invoices.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"amount_due":-9007199254740993,"amount_paid":9007199254740993,"applied_credits":-9007199254740993,"coupons":[{"amount":-9007199254740993,"name":"sample"}],"currency":"sample","customer_details":{"id":"customer_id_2","name":"sample"},"discount":-9007199254740993,"files":{"pdf":false,"xml":false},"id":"sample","invoice_date":"2024-02-29","payment_status":"errored","period_start":"2024-02-29","status":"finalized","subtotal":9007199254740993,"tax":-9007199254740993,"tax_inclusive":false,"taxes":[{"amount":-9007199254740993,"name":"sample","rate":"12345.6789","taxable_amount":-9007199254740993}],"total":9007199254740993}',
  });
  await client.invoices.retrieve("id");
  assert.deepEqual(requests, ["GET /api/client/v2/invoices/id"]);
});

test("invoices.create_payment_link", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"url":"sample"}',
  });
  await client.invoices.createPaymentLink("id");
  assert.deepEqual(requests, ["POST /api/client/v2/invoices/id/payment-link"]);
});

test("invoices.pdf", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/octet-stream",
    body: "sample",
  });
  assert.equal(await (await client.invoices.pdf("id")).text(), "sample");
  assert.deepEqual(requests, ["GET /api/client/v2/invoices/id/pdf"]);
});
