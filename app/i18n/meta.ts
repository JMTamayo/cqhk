import type { MetaDescriptor } from "react-router";
import { absoluteUrl, site } from "~/config/site";
import { type Locale, locales } from "./config";

type PageMetaOptions = {
  locale: Locale;
  /** Page path after the locale, e.g. "" for home or "modules/phonetic-alphabet". */
  path: string;
  title?: string;
  description: string;
};

/**
 * Title, description, canonical URL and hreflang alternates for a page.
 * Every page should use this so search engines link both language versions.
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

  return [
    { title: title ? `${title} · ${site.name}` : site.name },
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
  ];
}
