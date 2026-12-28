import type { Page } from "@playwright/test";
import { expect, open, openMenu, ready, test, texts } from "./site";

const background = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

test("the theme follows the system until the other is picked, and is remembered", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await open(page, "es/");
  const light = await background(page);

  await page.emulateMedia({ colorScheme: "dark" });
  await expect.poll(() => background(page)).not.toBe(light);
  const dark = await background(page);

  await openMenu(page, "es");
  const toLight = page.getByRole("button", { name: texts.es.theme.light });
  const toDark = page.getByRole("button", { name: texts.es.theme.dark });
  await toLight.click();
  await expect.poll(() => background(page)).toBe(light);
  await expect(toDark).toBeVisible();

  await page.reload();
  expect(await background(page)).toBe(light);

  // Back to the system's theme: from here on it follows the system again.
  await ready(page);
  await openMenu(page, "es");
  await toDark.click();
  await expect.poll(() => background(page)).toBe(dark);
  await page.emulateMedia({ colorScheme: "light" });
  await expect.poll(() => background(page)).toBe(light);
  await expect(toDark).toBeVisible();
});
