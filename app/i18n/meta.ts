import type { MetaDescriptor } from "react-router";
import { absoluteUrl, site } from "~/config/site";
import { type Locale, locales } from "./config";
import { i18nFor } from "./i18n";

/** Language and country, as the social networks write them. */
const territories: Record<Locale, string> = { es: "es_CO", en: "en_US" };

/** Size of the pictures in public/share/, one per language. */
const picture = { width: 1200, height: 630 };

type PageMetaOptions = {
  locale: Locale;
  /** Page path after the locale, e.g. "" for home or "phonetic-alphabet". */
  path: string;
  /** Leave it out on the home page: it shows the site's own. */
  title?: string;
  description: string;
};

/**
 * Title, description, canonical URL and hreflang alternates for a page, and
 * the preview that chats and social networks show when it is shared. Every
 * page should use this so search engines link both language versions;
 * scripts/postbuild.mjs also reads these tags to write the sitemap.
 */
export function pageMeta({
  locale,
  path,
  title,
  description,
}: PageMetaOptions): MetaDescriptor[] {
  // Trailing slash: GitHub Pages serves each page as <path>/index.html and
  // redirects the slash-less URL, so the slash version is the canonical one.
  const urlFor = (l: Locale) => absoluteUrl(path ? `${l}/${path}/` : `${l}/`);

  const tagline = i18nFor(locale).t("site.tagline");
  const fullTitle = title
    ? `${title} · ${site.name}`
    : `${site.name} · ${tagline}`;

  return [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: urlFor(locale) },
    ...locales.map((l) => ({
      tagName: "link",
      rel: "alternate",
      hrefLang: l,
      href: urlFor(l),
    })),
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "x-default",
      href: absoluteUrl(),
    },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: urlFor(locale) },
    { property: "og:locale", content: territories[locale] },
    ...locales
      .filter((l) => l !== locale)
      .map((l) => ({
        property: "og:locale:alternate",
        content: territories[l],
      })),
    { property: "og:image", content: absoluteUrl(`share/${locale}.png`) },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: String(picture.width) },
    { property: "og:image:height", content: String(picture.height) },
    { property: "og:image:alt", content: `${site.name} · ${tagline}` },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
