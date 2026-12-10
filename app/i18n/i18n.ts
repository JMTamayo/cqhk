import i18next, { type i18n } from "i18next";
import { initReactI18next } from "react-i18next";
import { defaultLocale, type Locale, locales } from "./config";
import { en } from "./locales/en";
import { es } from "./locales/es";

export const resources = {
  es: { translation: es },
  en: { translation: en },
} as const;

// Resources are bundled, so initialization is synchronous. That matters for
// prerendering: the HTML must contain the translated text, not loading states.
i18next.use(initReactI18next).init({
  resources,
  lng: defaultLocale,
  fallbackLng: defaultLocale,
  supportedLngs: [...locales],
  initAsync: false,
  interpolation: { escapeValue: false }, // React already escapes output.
});

const instances = new Map<Locale, i18n>();

/**
 * One i18next instance per locale. The language comes from the URL, so each
 * page gets the instance for its locale instead of mutating a global one.
 */
export function getI18n(locale: Locale): i18n {
  let instance = instances.get(locale);
  if (!instance) {
    instance = i18next.cloneInstance({ lng: locale, initAsync: false });
    instances.set(locale, instance);
  }
  return instance;
}
