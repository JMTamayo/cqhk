import { defineConfig, devices } from "@playwright/test";

const port = 4174;
const ci = Boolean(process.env.CI);

/**
 * Browser tests, against the built site: run `make e2e`. Locally they use the
 * Chrome that is already installed. CI adds WebKit, the engine of Safari.
 */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  reporter: ci ? [["github"], ["list"]] : "list",
  use: {
    baseURL: `http://127.0.0.1:${port}/cqhk/`,
    locale: "es-CO",
    timezoneId: "America/Bogota",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node e2e/pages-server.ts",
    env: { PORT: String(port) },
    port,
  },
  projects: [
    {
      name: "chrome",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
    {
      name: "chrome-phone",
      use: { ...devices["Pixel 7"], channel: "chrome" },
    },
    ...(ci
      ? [
          { name: "safari", use: { ...devices["Desktop Safari"] } },
          { name: "safari-phone", use: { ...devices["iPhone 15"] } },
        ]
      : []),
  ],
});
