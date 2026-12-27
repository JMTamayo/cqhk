import type { Page } from "@playwright/test";
import { expect, open, openMenu, test, texts } from "./site";

const background = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

test("the theme follows the system until one is picked, and is remembered", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await open(page, "es/");
  const light = await background(page);

  await page.emulateMedia({ colorScheme: "dark" });
  await expect.poll(() => background(page)).not.toBe(light);
  const dark = await background(page);

  await openMenu(page, "es");
  await page.getByRole("button", { name: texts.es.theme.light }).click();
  await expect.poll(() => background(page)).toBe(light);

  await page.reload();
  expect(await background(page)).toBe(light);
  expect(dark).not.toBe(light);
});
