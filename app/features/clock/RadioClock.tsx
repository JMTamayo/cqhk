import { Fragment, useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocale } from "~/i18n/locale";
import {
  datePlaceholder,
  dayFraction,
  formatIsoDate,
  formatTime,
  timePlaceholder,
  useNow,
} from "./clock";

/** Time zones the visitor can pick; `undefined` is the device's own. */
const zones = { utc: "UTC", local: undefined } as const;

type Zone = keyof typeof zones;

/** Side by side when the section is wide; a full row each when it is not. */
const group =
  "flex flex-wrap items-center gap-x-4 gap-y-2 @max-3xl:w-full @max-3xl:justify-between";

/**
 * Date and time for the home page, over a 24-hour scale like the dial of a
 * radio. The zone changes everything at once. It always starts in UTC, the
 * time used in radio logs; the choice is not remembered.
 */
export function RadioClock() {
  const { t } = useTranslation();
  const locale = useLocale();
  const now = useNow();
  const id = useId();
  const [zone, setZone] = useState<Zone>("utc");
  const time = now ? formatTime(now, locale, zones[zone]) : timePlaceholder;

  return (
    <section
      aria-labelledby={id}
      className="@container border border-border bg-panel px-4 pt-3.5 pb-3 text-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <div className={group}>
          <h2
            id={id}
            className="text-[22px] leading-tight font-bold text-orange"
          >
            {t("clock.title")}
          </h2>
          {/* biome-ignore lint/a11y/useSemanticElements: a row of buttons, not form fields */}
          <div role="group" aria-label={t("clock.zone")} className="flex pl-px">
            {(Object.keys(zones) as Zone[]).map((each) => (
              <button
                key={each}
                type="button"
                aria-pressed={each === zone}
                onClick={() => setZone(each)}
                className={`-ml-px min-h-10 border px-3 font-mono text-lg font-bold uppercase focus-visible:relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading ${
                  each === zone
                    ? "relative border-heading/60 bg-heading/15"
                    : "border-heading/25 text-on-panel-soft hover:bg-heading/10 hover:text-heading"
                }`}
              >
                {t(`clock.zones.${each}`)}
              </button>
            ))}
          </div>
        </div>
        <dl
          className={`${group} font-mono font-bold whitespace-nowrap tabular-nums`}
        >
          <dt className="sr-only">{t("clock.date")}</dt>
          <dd className="text-[22px] @3xl:text-2xl">
            <time>
              {now ? formatIsoDate(now, zones[zone]) : datePlaceholder}
            </time>
          </dd>
          <dt className="sr-only">{t("clock.time")}</dt>
          <dd className="text-[30px] leading-tight text-accent-text @3xl:text-4xl">
            <time>
              {time.split(":").map((part, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: hours, minutes and seconds never move
                <Fragment key={i}>
                  {/* The mono font leaves a wide gap after a colon. */}
                  {i > 0 && <span className="mr-[-0.27em] ml-[0.03em]">:</span>}
                  {part}
                </Fragment>
              ))}
            </time>
          </dd>
        </dl>
      </div>
      <Dial at={now ? dayFraction(time) : undefined} />
    </section>
  );
}

/** A mark every 15 minutes, from 00:00 to 24:00. */
const marks = Array.from({ length: 97 }, (_, i) => {
  const hour = i / 4;
  if (hour % 3 === 0) return { hour, height: 14, tone: "opacity-80" };
  if (hour % 1 === 0) return { hour, height: 9, tone: "opacity-35" };
  // Too tight to tell apart on a narrow screen.
  return { hour, height: 5, tone: "opacity-35 @max-3xl:hidden" };
});

const anchors: Record<number, "start" | "end"> = { 0: "start", 24: "end" };

/** The day as a tuning scale; the needle is at `at`, from 0 to 1. */
function Dial({ at }: { at?: number }) {
  return (
    <div className="relative mt-3 pt-2">
      <svg aria-hidden="true" className="block h-8 w-full overflow-visible">
        {marks.map(({ hour, height, tone }) => {
          const x = `${(hour / 24) * 100}%`;
          return (
            <Fragment key={hour}>
              <line
                x1={x}
                x2={x}
                y2={height}
                className={`stroke-heading ${tone}`}
              />
              {hour % 3 === 0 && (
                <text
                  x={x}
                  y={30}
                  textAnchor={anchors[hour] ?? "middle"}
                  className="fill-on-panel-soft font-mono text-[13px]"
                >
                  {String(hour).padStart(2, "0")}
                </text>
              )}
            </Fragment>
          );
        })}
      </svg>
      {at !== undefined && (
        <span
          className="absolute top-0 -ml-[1.5px] h-[26px] w-[3px] bg-accent transition-[left] duration-500 ease-out motion-reduce:transition-none"
          style={{ left: `${at * 100}%` }}
        />
      )}
    </div>
  );
}
