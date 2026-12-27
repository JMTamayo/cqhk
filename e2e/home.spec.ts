import { siteModules } from "../app/modules/registry";
import { expect, open, test, texts } from "./site";

const { home, clock } = texts.es;

test("every step opens its module", async ({ page }) => {
  const ready = siteModules.filter((module) => module.ready);

  for (const [index, { slug }] of ready.entries()) {
    await open(page, "es/");
    const steps = page.getByRole("region", { name: home.start.title });
    await expect(steps.getByRole("link")).toHaveCount(ready.length);
    await steps.getByRole("link").nth(index).click();
    await expect(page).toHaveURL(new RegExp(`/cqhk/es/${slug}/?$`));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});

test("a place added to the clock is there on the next visit", async ({
  page,
}) => {
  await open(page, "es/");
  await page.getByRole("button", { name: clock.add }).click();
  await page.getByLabel(clock.search).fill("tokio");
  await page.keyboard.press("Enter");
  // Bogotá is at UTC-5 and Tokyo at UTC+9, all year round.
  await expect(page.getByText("14 horas adelante")).toBeVisible();

  await page.reload();
  await expect(page.getByText("14 horas adelante")).toBeVisible();
});
