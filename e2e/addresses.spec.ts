import { localeNames, locales } from "../app/i18n/config";
import { expect, open, openMenu, ready, test, texts } from "./site";

for (const [browser, locale] of [
  ["es-CO", "es"],
  ["en-US", "en"],
  ["fr-FR", "es"],
] as const) {
  test.describe(`browser in ${browser}`, () => {
    test.use({ locale: browser });

    test(`the root leads to /${locale}/`, async ({ page }) => {
      await page.goto("");
      await expect(page).toHaveURL(new RegExp(`/cqhk/${locale}/$`));
    });
  });
}

test("switching the language keeps the page and is remembered", async ({
  page,
}) => {
  await open(page, "es/voice-modes/");
  await openMenu(page, "es");
  await page.getByRole("link", { name: localeNames.en }).click();

  await expect(page).toHaveURL(/\/cqhk\/en\/voice-modes\/?$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  await page.goto("");
  await expect(page).toHaveURL(/\/cqhk\/en\/$/);
});

test.describe("addresses that are not a page", () => {
  // The browser itself logs the 404 on the console.
  test.afterEach(({ errors }) => {
    const others = errors.filter((error) => !error.includes("404"));
    errors.splice(0, errors.length, ...others);
  });

  for (const [from, to] of [
    ["es/modules/voice-modes", "es/voice-modes/"],
    ["modules/phonetic-alphabet", "es/phonetic-alphabet/"],
    ["voice-modes", "es/voice-modes/"],
  ]) {
    test(`${from} leads to ${to}`, async ({ page }) => {
      await page.goto(from);
      await expect(page).toHaveURL(new RegExp(`/cqhk/${to}$`));
      await ready(page);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });
  }

  for (const locale of locales) {
    test(`${locale}: a missing page says so`, async ({ page }) => {
      const response = await page.goto(`${locale}/nothing-here/`);

      expect(response?.status()).toBe(404);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(
        page.getByRole("heading", { name: texts[locale].errors.notFoundTitle }),
      ).toBeVisible();
      await page.getByRole("link", { name: texts[locale].nav.home }).click();
      await expect(page).toHaveURL(new RegExp(`/cqhk/${locale}/$`));
    });
  }
});
