# e2e

`npm run e2e` drives `examples/storefront` in Chromium against the instance its environment names
(see the top of `storefront.test.mjs`), or the JSON file `METEROID_E2E_ENV` points to. Skipped
without one. CI runs it against staging (`.github/workflows/e2e.yml`).
