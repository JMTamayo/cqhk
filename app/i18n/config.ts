/**
 * Supported languages. Every page exists once per locale under /cqhk/<locale>/.
 * This file has no imports, so react-router.config.ts can use it to list the
 * pages to prerender and scripts/postbuild.mjs to write the static pages.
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

/** `lang` when the site speaks it, else the default language. */
export function localeOrDefault(lang: unknown): Locale {
  return isLocale(lang) ? lang : defaultLocale;
}

/**
 * Same answer as preferredLocale() in locale.ts, as a JavaScript expression
 * for the static pages scripts/postbuild.mjs writes, which run without the
 * app. locale.test.ts checks that both agree.
 */
export const preferredLocaleScript = `(function(){var a=${JSON.stringify(locales)};try{var s=localStorage.getItem(${JSON.stringify(localeStorageKey)});if(a.indexOf(s)>=0)return s}catch(e){}var n=navigator.languages||[];for(var i=0;i<n.length;i++){var c=n[i].split("-")[0].toLowerCase();if(a.indexOf(c)>=0)return c}return ${JSON.stringify(defaultLocale)}})()`;
