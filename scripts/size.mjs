// The bytes an app pays, minified and gzipped, for what it imports from @meteroid/browser.
import { build } from "esbuild";
import { gzipSync } from "node:zlib";

const BUDGETS = {
  "createMeteroid, mountEmbed": 15_000,
  "createMeteroid, mountEmbed, PricingPages, Subscriptions, Customer": 19_000,
  "createMeteroid, mountEmbed, PricingPages, Subscriptions, Customer, PlanChanges, Usage": 23_000,
};
const entry = new URL("../packages/browser/dist/esm/index.js", import.meta.url).pathname;
let over = false;
for (const [names, budget] of Object.entries(BUDGETS)) {
  const out = await build({
    stdin: { contents: `export { ${names} } from ${JSON.stringify(entry)};`, resolveDir: "." },
    bundle: true,
    minify: true,
    format: "esm",
    write: false,
  });
  const size = gzipSync(out.outputFiles[0].contents, { level: 9 }).length;
  console.log(`${size <= budget ? "ok  " : "OVER"} ${size} / ${budget} B  { ${names} }`);
  over ||= size > budget;
}
process.exit(over ? 1 : 0);
