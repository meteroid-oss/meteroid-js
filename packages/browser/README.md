# MeteroidClient TypeScript SDK

Meteroid client API, for browsers

```sh
npm install @meteroid/browser
```

The package ships ESM and CommonJS builds and runs on Node.js 20+, Deno, Bun, browsers and edge
runtimes: it only needs `fetch`. Every method of the API is listed in [api.md](api.md).

## Usage

Your backend mints a customer token with its secret key
(`POST /api/v2/customers/{id_or_external_id}/portal-token`) and hands the answer to the browser.
Never ship a secret key to a browser.

```ts
import { createMeteroid, Invoices, mountEmbed } from "@meteroid/browser";

const meteroid = createMeteroid({
  // Your route answering Meteroid's mint response as is: token, expires_at, url, api_url.
  getToken: () => fetch("/billing-token", { method: "POST" }).then((r) => r.json()),
});

await meteroid.refresh();
if (meteroid.check("sso").allowed) showSsoSettings();

const invoices = await meteroid.use(Invoices).list();
await mountEmbed(meteroid, "#billing", { view: "plan" });
```

- The token is fetched once at a time, again a minute before its `expires_at`, and once more when
  the API refuses it (`401`).
- The entitlements load on start and on window focus; `subscribe` / `getSnapshot` make a store for
  any framework, and `check(feature)` answers from it without a request.
- `meteroid.use(Resource)` reaches any resource of the client API v2, typed (every method is in
  [api.md](api.md)); only the resources a page uses are bundled. `new MeteroidClient(...)` gives
  them all.
- Without a signed-in customer, a publishable key reads the pricing pages:
  `createMeteroid({ publishableKey: "pk_…" }).use(PricingPages).retrieveDefault()`, the tenant's
  default family (`retrieve(family)` for another; `default` names the one every tenant starts with).
  With a customer token, `retrieveDefault()` reads the family of the customer's subscription.
- A plan change is previewed, then confirmed:
  `meteroid.use(PlanChanges).preview(subscriptionId, { plan: card.plan.code })`, then `.confirm(…)`
  with the same body. An upgrade paid online answers `checkout_required` and a `checkoutUrl` to
  send the customer to; a downgrade is `scheduled` for the period's end.
- `meteroid.use(Usage).retrieve(subscriptionId)` reads the usage of each metric it bills, the
  current period by default.
- `apiUrl` and `portalUrl` default to the token's `api_url` and the origin of its `url`, for a
  self-hosted instance.

## Models

Models are plain objects with camelCase properties, converted from and to their JSON form by
`XSerializer.parse(json)` and `XSerializer.serialize(value)`. Properties the API sends that this
version of the SDK does not know are kept under their JSON names, and sent back when the object
is serialized: `(value as typeof value & { new_field?: string }).new_field`.

## Errors

Everything the SDK throws is a `MeteroidClientError`:

| Error | When |
|---|---|
| `APIError` | A non-2xx response: `status`, `headers`, `requestId`, `body` (the raw text) and `error` (the body parsed with its declared schema, else as JSON) |
| `BadRequestError`, `AuthenticationError`, `PermissionDeniedError`, `NotFoundError`, `ConflictError`, `UnprocessableEntityError`, `RateLimitError`, `InternalServerError` | `APIError`s of statuses 400, 401, 403, 404, 409, 422, 429 and 5xx |
| `APIConnectionError` | No response: DNS, TLS or network failure, with the transport error as `cause` |
| `APIConnectionTimeoutError` | No response within the timeout (an `APIConnectionError`) |
| `APIUserAbortError` | The call's `signal` aborted |
| `APIDecodeError` | A successful response that is not valid JSON or not the expected event stream |

```ts
import { NotFoundError } from "@meteroid/browser";

try {
  await client.entitlements.checkByQuery("feature");
} catch (error) {
  if (error instanceof NotFoundError) {
    console.log(error.status, error.requestId, error.error);
  }
}
```

## Raw responses

Every method returns an `APIPromise`: await it for the parsed body, or ask for the HTTP response
too.

```ts
const { data, response, requestId } = await client.entitlements.checkByQuery("feature").withResponse();
const raw: Response = await client.entitlements.checkByQuery("feature").asResponse(); // body unread
```

## Pagination

List methods return a `PagePromise`. Await it for the first `Page`: the response body, whose
properties are read on the page, with `items` (the items of the page), `hasNextPage()`,
`getNextPage()` and `iterPages()`. A property named like one of these stays on `page.body`, the
decoded body, next to `page.response`. Iterating a `PagePromise` or a `Page` with `for await`
yields every item, the next pages being fetched on demand.

```ts
const page = await client.invoices.list();
console.log(page.items, page.nextCursor);

for await (const invoice of client.invoices.list()) {
  console.log(invoice);
}

for await (const each of page.iterPages()) {
  console.log(each.items.length, each.hasNextPage());
}
```

## Downloads

A binary response comes as a `BinaryResponse`, its body unread until you consume it: `bytes()`,
`arrayBuffer()`, `blob()` or `text()` read it whole, `for await` and `body` give its chunks as
they arrive, and Node's `writeFile` streams it to disk:

```ts
import { writeFile } from "node:fs/promises";

const content = await (await client.invoices.pdf("id")).bytes();
await writeFile("download.bin", await client.invoices.pdf("id"));
```

An error status rejects before any body, retries end once the headers arrive, and the timeout
covers the headers, then each read, not the whole download.

## Retries and timeouts

Connection errors, timeouts, 408, 429 and 5xx responses are retried twice with exponential
backoff, honouring `Retry-After` and `retry-after-ms`, when the request is idempotent or carries
an `Idempotency-Key`, and 429 responses of every request. Each attempt times out after
`timeout` milliseconds (`Infinity` waits forever).

```ts
const client = new MeteroidClient({ maxRetries: 5, timeout: 20_000 });
await client.entitlements.checkByQuery("feature", undefined, { maxRetries: 0, timeout: 5_000 });
```

`middleware` wraps every attempt, for logging, caching or custom headers, and `fetch` replaces
the `fetch` implementation.

- Source: https://github.com/meteroid-oss/meteroid-js
- License: Apache-2.0

_Generated by [perseid](https://github.com/meteroid-oss/perseid)._
