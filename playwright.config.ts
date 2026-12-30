import { defineConfig } from "@playwright/test";

// Runs against a production build: `npm run build && npm test`
export default defineConfig({
  testDir: "tests",
  webServer: { command: "npm start -- -p 3100", url: "http://localhost:3100", reuseExistingServer: true },
  use: { baseURL: "http://localhost:3100" },
});
