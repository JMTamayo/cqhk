import { locales } from "../app/i18n/config";
import { siteModules } from "../app/modules/registry";
import { expect, open, test } from "./site";

const paths = ["", ...siteModules.map(({ slug }) => `${slug}/`)];

for (const locale of locales) {
  for (const path of paths) {
    test(`${locale}/${path} loads whole and fits the screen`, async ({
      page,
    }) => {
      const response = await open(page, `${locale}/${path}`);

      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      const { content, screen } = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        screen: document.documentElement.clientWidth,
      }));
      expect(content, "wider than the screen").toBeLessThanOrEqual(screen);
    });
  }
}
