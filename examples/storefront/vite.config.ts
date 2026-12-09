import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

const env = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`Set ${name}`);
  return value;
};

/** Your backend: mints the signed-in customer's token with the secret key, never sent to the browser. */
function billingToken(): Plugin {
  return {
    name: "billing-token",
    configureServer(server) {
      server.middlewares.use("/billing-token", async (_req, res) => {
        const minted = await fetch(
          `${env("METEROID_API_URL")}/api/v2/customers/${env("METEROID_CUSTOMER")}/portal-token`,
          {
            method: "POST",
            headers: { authorization: `Bearer ${env("METEROID_SECRET_KEY")}`, "content-type": "application/json" },
            body: JSON.stringify({ expires_in: Number(process.env.METEROID_TOKEN_TTL ?? 3600) }),
          },
        );
        res.statusCode = minted.status;
        res.setHeader("content-type", "application/json");
        res.end(await minted.text());
      });
    },
  };
}

const src = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react(), billingToken()],
  resolve: {
    alias: {
      "@meteroid/browser": src("../../packages/browser/src/index.ts"),
      "@meteroid/react": src("../../packages/react/src/index.ts"),
    },
  },
  define: {
    "import.meta.env.METEROID_PUBLISHABLE_KEY": JSON.stringify(process.env.METEROID_PUBLISHABLE_KEY ?? ""),
    "import.meta.env.METEROID_API_URL": JSON.stringify(process.env.METEROID_API_URL ?? ""),
    "import.meta.env.METEROID_FAMILY": JSON.stringify(process.env.METEROID_FAMILY ?? ""),
    "import.meta.env.METEROID_FEATURE": JSON.stringify(process.env.METEROID_FEATURE ?? ""),
  },
  server: { port: 5199, strictPort: true },
});
