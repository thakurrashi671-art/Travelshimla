import { defineConfig } from "vitest/config";
import path from "path";

const templateRoot = path.resolve(import.meta.dirname);

export default defineConfig({
  root: templateRoot,
  resolve: {
    alias: {
      "@": path.resolve(templateRoot, "client", "src"),
      "@shared": path.resolve(templateRoot, "shared"),
      "@assets": path.resolve(templateRoot, "attached_assets"),
    },
  },
  test: {
    environment: "node",
    include: ["server/**/*.test.ts", "server/**/*.spec.ts", "client/src/components/*.test.tsx", "client/src/lib/*.test.ts", "client/src/game/*.test.ts"],
    environmentMatchGlobs: [["client/src/components/*.test.tsx", "jsdom"], ["client/src/lib/oauth-config.test.ts", "jsdom"]],
  },
});
