import { useTranslation } from "react-i18next";
import { useLocale } from "~/i18n/locale";
import {
  formatShortDate,
  formatTime,
  formatUtcIsoDate,
  timePlaceholder,
  useNow,
} from "./clock";

/** Hidden on the narrow rail (collapsed sidebar or small screen). */
const wide = "group-data-[collapsed=true]/side:hidden max-md:hidden";
/** Shown only on the narrow rail. */
const narrow = "hidden group-data-[collapsed=true]/side:inline max-md:inline";

/**
 * Small UTC clock and date for the sidebar. On the narrow rail it shows
 * HH:MM and a short date; otherwise seconds and the ISO date used in logs.
 */
export function UtcWidget() {
  const { t } = useTranslation();
  const locale = useLocale();
  const now = useNow();
  const time = now ? formatTime(now, locale, "UTC") : timePlaceholder;

  return (
    <div
      title={t("clock.utc")}
      className="flex items-center gap-2.5 border border-border bg-bg px-3 py-2.5 group-data-[collapsed=true]/side:flex-col group-data-[collapsed=true]/side:gap-0.5 group-data-[collapsed=true]/side:px-1 max-md:flex-col max-md:gap-0.5 max-md:px-1"
    >
      <span className="font-mono text-[11px] font-bold tracking-wider text-accent-text">
        UTC
      </span>
      <span className="flex flex-col items-start leading-tight group-data-[collapsed=true]/side:items-center max-md:items-center">
        <time className="font-mono font-bold text-heading tabular-nums">
          <span className={`text-lg ${wide}`}>{time}</span>
          <span className={`text-[13px] ${narrow}`}>{time.slice(0, 5)}</span>
        </time>
        {/* Reserve the line so the widget doesn't grow when the date arrives. */}
        <time className="min-h-4 font-mono text-[11px] text-muted tabular-nums">
          <span className={wide}>{now ? formatUtcIsoDate(now) : ""}</span>
          <span className={narrow}>
            {now ? formatShortDate(now, locale, "UTC") : ""}
          </span>
        </time>
      </span>
    </div>
  );
}
