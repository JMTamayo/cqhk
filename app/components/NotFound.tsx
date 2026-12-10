import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useLocale } from "~/i18n/locale";

export function NotFound() {
  const { t } = useTranslation();
  const locale = useLocale();

  return (
    <main className="mx-auto max-w-5xl px-4 pt-16">
      <h1 className="text-3xl font-bold">{t("errors.notFoundTitle")}</h1>
      <p className="mt-2 text-muted">{t("errors.notFoundDetail")}</p>
      <Link
        to={`/${locale}`}
        className="mt-6 inline-block text-brand hover:underline"
      >
        {t("nav.home")}
      </Link>
    </main>
  );
}
