import type { ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import type { Locale } from "./config";
import { getI18n } from "./i18n";

/** Gives everything inside `locale`'s translations. */
export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return <I18nextProvider i18n={getI18n(locale)}>{children}</I18nextProvider>;
}
