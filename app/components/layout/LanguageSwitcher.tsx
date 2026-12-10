import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router";
import { localeNames, locales } from "~/i18n/config";
import { storeLocale, switchLocaleInPath, useLocale } from "~/i18n/locale";

/**
 * Links to the current page in each language. Plain links (not state) so
 * every language has its own URL that can be shared and indexed.
 */
export function LanguageSwitcher() {
  const { t } = useTranslation();
  const current = useLocale();
  const { pathname } = useLocation();

  return (
    <nav aria-label={t("nav.languageLabel")} className="flex gap-1 text-sm">
      {locales.map((locale) =>
        locale === current ? (
          <span
            key={locale}
            aria-current="true"
            className="rounded px-2 py-1 font-semibold text-brand"
          >
            {localeNames[locale]}
          </span>
        ) : (
          <Link
            key={locale}
            to={switchLocaleInPath(pathname, locale)}
            lang={locale}
            hrefLang={locale}
            onClick={() => storeLocale(locale)}
            className="rounded px-2 py-1 text-muted hover:text-brand"
          >
            {localeNames[locale]}
          </Link>
        ),
      )}
    </nav>
  );
}
