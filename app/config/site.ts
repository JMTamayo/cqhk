/**
 * Site-wide constants that do not depend on the language.
 * Translatable text lives in app/i18n/locales.
 */
export const site = {
  name: "CQHK",
  /** Public origin where GitHub Pages serves the site. */
  origin: "https://jmtamayo.github.io",
  /** Must match `basename` in react-router.config.ts and `base` in vite.config.ts. */
  basePath: "/cqhk/",
  repository: "https://github.com/JMTamayo/cqhk",
} as const;

/** Absolute URL for a path relative to the site root, e.g. "es/modules/x". */
export function absoluteUrl(path = ""): string {
  return `${site.origin}${site.basePath}${path}`;
}

/** Whether a link leaves the site, whatever way it is written. */
export function isExternalUrl(href: string): boolean {
  return /^(https?:)?\/\//i.test(href) && !href.startsWith(absoluteUrl());
}
