import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.pw.ts",
  use: { baseURL: "http://127.0.0.1:4184" },
  webServer: {
    command: "npx vite preview --host 127.0.0.1 --port 4184 --strictPort",
    url: "http://127.0.0.1:4184",
  },
});
