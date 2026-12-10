/**
 * Supported languages. Every page exists once per locale under /cqhk/<locale>/.
 * This file has no browser or bundler dependencies so react-router.config.ts
 * can import it to list the pages to prerender.
 */
export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

/** localStorage key that remembers the visitor's last chosen language. */
export const localeStorageKey = "cqhk.locale";

/** Name of each language written in that language, for the switcher. */
export const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && locales.includes(value as Locale);
}
