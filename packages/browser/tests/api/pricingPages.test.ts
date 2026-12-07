// this file is @generated
import assert from "node:assert/strict";
import { test } from "node:test";
import { mock } from "./mock.js";

test("pricing_pages.retrieve_default", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"cards":[{"free":false,"hide_price":true,"highlights":["sample"],"name":"sample","options":["sample"],"plan":{"code":"sample","id":"plan_id_47"},"popular":false,"sales_led":true}],"currencies":["sample"],"currency":"sample","family":{"code":"sample","id":"product_family_id_57"},"name":"sample","options":[{"alias":"sample","name":"sample"}]}',
  });
  await client.pricingPages.retrieveDefault();
  assert.deepEqual(requests, ["GET /api/client/v2/pricing-page"]);
});

test("pricing_pages.retrieve", async () => {
  const { client, requests } = mock({
    status: 200,
    contentType: "application/json",
    body: '{"cards":[{"free":false,"hide_price":true,"highlights":["sample"],"name":"sample","options":["sample"],"plan":{"code":"sample","id":"plan_id_47"},"popular":false,"sales_led":true}],"currencies":["sample"],"currency":"sample","family":{"code":"sample","id":"product_family_id_57"},"name":"sample","options":[{"alias":"sample","name":"sample"}]}',
  });
  await client.pricingPages.retrieve("family");
  assert.deepEqual(requests, ["GET /api/client/v2/pricing-pages/family"]);
});
