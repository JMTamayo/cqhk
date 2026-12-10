import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router";
import { segmentedGroup, segmentedItem } from "~/components/ui/Segmented";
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
    <nav aria-label={t("nav.languageLabel")} className={segmentedGroup}>
      {locales.map((locale) => (
        <Link
          key={locale}
          to={switchLocaleInPath(pathname, locale)}
          lang={locale}
          hrefLang={locale}
          aria-label={localeNames[locale]}
          title={localeNames[locale]}
          aria-current={locale === current ? "true" : undefined}
          onClick={() => storeLocale(locale)}
          className={segmentedItem(locale === current)}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
