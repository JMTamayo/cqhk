import type { ReactNode } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import type { Locale } from "~/i18n/config";
import { getI18n } from "~/i18n/i18n";
import { Footer } from "./Footer";
import { Header } from "./Header";

type Props = { locale: Locale; children: ReactNode };

/** Translations for `locale` plus the page frame: header, content, footer. */
export function SiteShell({ locale, children }: Props) {
  return (
    <I18nextProvider i18n={getI18n(locale)}>
      <Frame>{children}</Frame>
    </I18nextProvider>
  );
}

function Frame({ children }: { children: ReactNode }) {
  const { t } = useTranslation();

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:m-2 focus:rounded focus:bg-white focus:p-2"
      >
        {t("nav.skipToContent")}
      </a>
      <Header />
      <div id="content" className="flex-1">
        {children}
      </div>
      <Footer />
    </>
  );
}
