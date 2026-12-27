import { useId } from "react";
import { useTranslation } from "react-i18next";
import { useLocale } from "~/i18n/locale";
import { formatTime, formatUtcIsoDate, timePlaceholder, useNow } from "./clock";

/** UTC clock for the home page, with the ISO date used in radio logs. */
export function UtcClock() {
  const { t } = useTranslation();
  const locale = useLocale();
  const now = useNow();
  const id = useId();

  return (
    <section
      aria-labelledby={id}
      className="flex flex-wrap items-center gap-x-12 gap-y-4 border border-border bg-surface p-6 sm:px-8 sm:py-7"
    >
      <div>
        <h2
          id={id}
          className="font-mono text-xs font-bold tracking-widest text-accent-text uppercase"
        >
          {t("clock.title")}
        </h2>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-5 font-mono tabular-nums">
          <time className="text-[clamp(2.25rem,4vw,3.5rem)] leading-tight font-bold text-heading">
            {now ? formatTime(now, locale, "UTC") : timePlaceholder}
          </time>
          {/* The placeholder keeps the line in place until the date arrives. */}
          <time className="text-lg text-muted">
            {now ? formatUtcIsoDate(now) : "----------"}
          </time>
        </p>
      </div>
      <p className="max-w-md flex-[1_1_16rem] leading-relaxed text-text">
        {t("clock.note")}
      </p>
    </section>
  );
}
