import { Outlet, useParams } from "react-router";
import { SiteShell } from "~/components/layout/SiteShell";
import { NotFound } from "~/components/NotFound";
import { isLocale, localeOrDefault } from "~/i18n/config";
import { LocaleProvider } from "~/i18n/LocaleProvider";

/** Wraps every page under /:lang/ with that language's translations. */
export default function LocaleLayout() {
  const { lang } = useParams();

  return (
    <LocaleProvider locale={localeOrDefault(lang)}>
      <SiteShell>{isLocale(lang) ? <Outlet /> : <NotFound />}</SiteShell>
    </LocaleProvider>
  );
}
