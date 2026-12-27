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
    "%s has its content in every language",
    (slug) => {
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
