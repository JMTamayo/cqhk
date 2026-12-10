import { useParams } from "react-router";
import {
  defaultLocale,
  isLocale,
  type Locale,
  localeStorageKey,
} from "./config";

/** Locale from the URL (/:lang/...), or the default when missing or invalid. */
export function useLocale(): Locale {
  const { lang } = useParams();
  return isLocale(lang) ? lang : defaultLocale;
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
