import { useParams } from "react-router";
import {
  defaultLocale,
  isLocale,
  type Locale,
  localeOrDefault,
  localeStorageKey,
} from "./config";

/** Locale from the URL (/:lang/...), or the default when missing or invalid. */
export function useLocale(): Locale {
  return localeOrDefault(useParams().lang);
}

/** The visitor's last explicit language choice, if any. */
export function readStoredLocale(): Locale | undefined {
  try {
    const value = localStorage.getItem(localeStorageKey);
    return isLocale(value) ? value : undefined;
  } catch {
    return undefined; // Storage can be blocked (private mode, policies).
  }
}

/**
 * The first browser language the site speaks, such as "en" for "en-US", or
 * Spanish when there is none. Only for the browser: prerendered pages take
 * their language from the URL.
 */
export function systemLocale(): Locale {
  for (const language of navigator.languages ?? []) {
    const base = language.split("-")[0].toLowerCase();
    if (isLocale(base)) return base;
  }
  return defaultLocale;
}

/** Where "/" leads: the last language chosen, else the browser's. */
export function preferredLocale(): Locale {
  return readStoredLocale() ?? systemLocale();
}

export function storeLocale(locale: Locale): void {
  try {
    localStorage.setItem(localeStorageKey, locale);
  } catch {
    // Not critical: the choice just won't be remembered.
  }
}

/** Same page in another language: "/es/modules/x" -> "/en/modules/x". */
export function switchLocaleInPath(pathname: string, locale: Locale): string {
  const [, first, ...rest] = pathname.split("/");
  const tail = isLocale(first) ? rest : [first, ...rest];
  return `/${[locale, ...tail].filter(Boolean).join("/")}`;
}
