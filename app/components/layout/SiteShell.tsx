import type { ReactNode } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import type { Locale } from "~/i18n/config";
import { getI18n } from "~/i18n/i18n";
import { Sidebar } from "./Sidebar";

type Props = { locale: Locale; children: ReactNode };

/** Translations for `locale` plus the page frame: sidebar and content. */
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
    <div className="flex min-h-screen">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:m-2 focus:bg-surface focus:p-2"
      >
        {t("nav.skipToContent")}
      </a>
      <Sidebar />
      <div
        id="content"
        className="min-w-0 flex-1 px-5 py-8 sm:px-8 md:px-12 md:py-10"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-7">{children}</div>
      </div>
    </div>
  );
}
