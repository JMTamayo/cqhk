import { test as base, expect, type Page } from "@playwright/test";
import type { Locale } from "../app/i18n/config";
import { en } from "../app/i18n/locales/en";
import { es } from "../app/i18n/locales/es";

export { expect };

/** Interface texts, so the tests follow them when they change. */
export const texts = { es, en };

/** Every test also fails if the page reports an error on its console. */
export const test = base.extend<{ errors: string[] }>({
  errors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await use(errors);
      expect(errors, "errors on the console").toEqual([]);
    },
    { auto: true },
  ],
});

/** Waits for React: before it, the prerendered page ignores every press. */
export async function ready(page: Page) {
  await page.waitForFunction(() =>
    Object.keys(document.querySelector("main") ?? {}).some((key) =>
      key.startsWith("__react"),
    ),
  );
}

/** Opens a page of the site, such as "es/voice-modes/", ready to be used. */
export async function open(page: Page, path: string) {
  const response = await page.goto(path);
  await ready(page);
  return response;
}

/** Brings the navigation and settings into view: on phones, inside a menu. */
export async function openMenu(page: Page, locale: Locale) {
  const button = page.getByRole("button", { name: texts[locale].nav.openMenu });
  if (await button.isVisible()) await button.click();
}
