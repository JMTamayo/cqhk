import type { Config } from "@react-router/dev/config";
import { moduleCatalog } from "./app/features/modules/catalog";
import { locales } from "./app/i18n/config";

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
      ...moduleCatalog.map(({ slug }) => `/${locale}/modules/${slug}`),
    ]),
} satisfies Config;
