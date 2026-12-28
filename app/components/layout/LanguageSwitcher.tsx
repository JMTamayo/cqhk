import { Link, useLocation } from "react-router";
import { quietButton } from "~/components/ui/classes";
import { localeNames, locales } from "~/i18n/config";
import { storeLocale, switchLocaleInPath, useLocale } from "~/i18n/locale";
import { railHidden, railOnly } from "./rail";

/**
 * Link to the current page in the other language, named in that language. A
 * plain link (not state), so every language has its own URL that can be
 * shared and indexed.
 */
export function LanguageSwitcher() {
  const current = useLocale();
  const { pathname } = useLocation();

  return locales
    .filter((locale) => locale !== current)
    .map((locale) => (
      <Link
        key={locale}
        to={switchLocaleInPath(pathname, locale)}
        lang={locale}
        hrefLang={locale}
        aria-label={localeNames[locale]}
        title={localeNames[locale]}
        onClick={() => storeLocale(locale)}
        className={`min-w-11 px-3 text-sm ${quietButton}`}
      >
        <span className={railHidden}>{localeNames[locale]}</span>
        <span className={railOnly}>{locale.toUpperCase()}</span>
      </Link>
    ));
}
