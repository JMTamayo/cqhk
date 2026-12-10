import { useTranslation } from "react-i18next";
import { site } from "~/config/site";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="mt-16 border-t border-slate-200">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-4 py-6 text-sm text-muted">
        <span>
          {site.name} · {t("site.tagline")} · 73
        </span>
        <a href={site.repository} className="hover:text-brand">
          {t("footer.sourceCode")}
        </a>
      </div>
    </footer>
  );
}
