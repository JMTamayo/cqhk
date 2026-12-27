import type { Config } from "@react-router/dev/config";
import { locales } from "./app/i18n/config";
import { siteModules } from "./app/modules/registry";

export default {
  // GitHub Pages only serves static files: there is no server.
  ssr: false,
  // The site lives at https://jmtamayo.github.io/cqhk/
  basename: "/cqhk/",
  // Render real HTML for every page and language at build time (good for SEO).
  // The root "/" is not listed: scripts/postbuild.mjs writes a small page
  // there that redirects to the visitor's language.
  prerender: () =>
    locales.flatMap((locale) => [
      `/${locale}`,
      ...siteModules.map(({ slug }) => `/${locale}/modules/${slug}`),
    ]),
} satisfies Config;
