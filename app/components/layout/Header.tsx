import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { site } from "~/config/site";
import { useLocale } from "~/i18n/locale";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const { t } = useTranslation();
  const locale = useLocale();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <div className="flex items-baseline gap-3">
          <Link
            to={`/${locale}`}
            className="font-mono text-2xl font-bold text-brand"
          >
            {site.name}
          </Link>
          <span className="text-sm text-muted">{t("site.tagline")}</span>
        </div>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
