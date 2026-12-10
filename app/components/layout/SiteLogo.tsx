import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { HandheldRadioIcon } from "~/components/ui/icons";
import { site } from "~/config/site";
import { useLocale } from "~/i18n/locale";
import { railHidden } from "./SiteNav";

/** Handheld-radio mark and the CQHK wordmark, linking home. */
export function SiteLogo({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  const locale = useLocale();

  return (
    <Link
      to={`/${locale}`}
      aria-label={`${site.name}, ${t("nav.home")}`}
      className="flex items-center gap-2.5"
    >
      <span
        className={`grid flex-none place-items-center bg-primary text-accent-on-primary ${compact ? "size-10" : "size-12"}`}
      >
        <HandheldRadioIcon size={compact ? 24 : 30} />
      </span>
      <span
        className={`leading-none font-bold tracking-tighter text-heading ${compact ? "text-[30px]" : "text-[40px]"} ${railHidden}`}
      >
        CQ<span className="text-accent-text">HK</span>
      </span>
    </Link>
  );
}
