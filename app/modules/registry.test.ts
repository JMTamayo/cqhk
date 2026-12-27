import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { locales } from "~/i18n/config";
import { siteModules } from "./registry";

describe("module registry", () => {
  it("has no repeated slugs", () => {
    const slugs = siteModules.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(siteModules.map(({ slug }) => slug))(
    "%s has its page, and its content in every language",
    (slug) => {
      const page = new URL(`./${slug}/page.tsx`, import.meta.url);
      expect(existsSync(page), page.pathname).toBe(true);
      for (const locale of locales) {
        const file = new URL(
          `./${slug}/content/${locale}.mdx`,
          import.meta.url,
        );
        expect(existsSync(file), file.pathname).toBe(true);
      }
    },
  );
});
