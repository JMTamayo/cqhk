import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useLocale } from "~/i18n/locale";
import { PageHeader } from "./layout/PageHeader";
import { primaryButton } from "./ui/classes";

export function NotFound() {
  const { t } = useTranslation();
  const locale = useLocale();

  return (
    <>
      <PageHeader title={t("errors.notFoundTitle")} />
      <p className="text-muted">{t("errors.notFoundDetail")}</p>
      <Link to={`/${locale}`} className={primaryButton}>
        <ArrowLeft size={16} />
        {t("nav.home")}
      </Link>
    </>
  );
}
