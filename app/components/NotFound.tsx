import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useLocale } from "~/i18n/locale";
import { PageHeader } from "./layout/PageHeader";
import { ArrowLeftIcon } from "./ui/icons";

export function NotFound() {
  const { t } = useTranslation();
  const locale = useLocale();

  return (
    <>
      <PageHeader title={t("errors.notFoundTitle")} />
      <p className="text-muted">{t("errors.notFoundDetail")}</p>
      <Link
        to={`/${locale}`}
        className="inline-flex h-11 w-fit items-center gap-2 bg-accent px-5 text-sm font-bold text-on-accent hover:brightness-110"
      >
        <ArrowLeftIcon size={16} />
        {t("nav.home")}
      </Link>
    </>
  );
}
