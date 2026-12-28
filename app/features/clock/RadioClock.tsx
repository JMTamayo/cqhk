import { ChevronDown, Moon, Plus, Sun, X } from "lucide-react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { Trans, useTranslation } from "react-i18next";
import { useLocale } from "~/i18n/locale";
import {
  datePlaceholder,
  formatIsoDate,
  formatTime,
  formatUtcOffset,
  intlLocale,
  offsetMinutes,
  timePlaceholder,
  useNow,
} from "./clock";
import { DayMap } from "./DayMap";
import { Digits } from "./Digits";
import type { Spot } from "./geo";
import { distanceBetween } from "./geo";
import { PlacePicker } from "./PlacePicker";
import { type NamedPlace, spotOf } from "./places";
import { isDaytime, overheadSun } from "./sun";
import { useLocalSpot } from "./useLocalSpot";
import { usePickedPlace } from "./usePickedPlace";

const iconButton =
  "grid size-9 flex-none place-items-center text-on-panel-soft hover:bg-heading/10 hover:text-heading focus-visible:outline-2 focus-visible:outline-heading";

/**
 * Date and time for the home page: the visitor's, UTC (the one radio logs use)
 * and, if they add it, any other place. The map below shows the three.
 */
export function RadioClock() {
  const { t } = useTranslation();
  const now = useNow();
  const id = useId();
  const local = useLocalSpot();
  const [place, setPlace] = usePickedPlace();
  const [picking, setPicking] = useState(false);

  // The button that opens the list is another one once there is a place, so
  // the focus moves after the page has been drawn again.
  const opener = useRef<HTMLButtonElement>(null);
  const refocus = useRef(false);
  useEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    opener.current?.focus();
  });
  function pick(next: NamedPlace | undefined) {
    refocus.current = true;
    setPlace(next);
    setPicking(false);
  }
  const close = useCallback(() => setPicking(false), []);

  // The shadow moves a dot every 12 minutes: once a minute is plenty.
  const minute = now && Math.floor(now.getTime() / 60_000);
  const [toMinute, sun] = useMemo(() => {
    if (minute === null) return [null, null] as const;
    const date = new Date(minute * 60_000);
    return [date, overheadSun(date)] as const;
  }, [minute]);
  const isDay = (spot?: Spot) =>
    spot && sun ? isDaytime(spot, sun) : undefined;

  const opens = {
    ref: opener,
    type: "button",
    "aria-expanded": picking,
    onClick: () => setPicking(!picking),
  } as const;

  return (
    <section
      aria-labelledby={id}
      className="@container border border-border bg-panel text-heading"
    >
      <h2
        id={id}
        className="px-4 py-3.5 text-[22px] leading-tight font-bold text-orange @3xl:px-5"
      >
        {t("clock.title")}
      </h2>
      {/* The widest card puts the clocks beside the map, so that both fit the window. */}
      <div className="border-t border-heading/15 @min-[71.875rem]:grid @min-[71.875rem]:grid-cols-[340px_minmax(0,1fr)]">
        <div className="grid divide-y divide-heading/15 border-b border-heading/15 @3xl:grid-cols-3 @3xl:divide-x @3xl:divide-y-0 @min-[71.875rem]:grid-cols-1 @min-[71.875rem]:grid-rows-3 @min-[71.875rem]:divide-x-0 @min-[71.875rem]:divide-y @min-[71.875rem]:border-r @min-[71.875rem]:border-b-0">
          <Clock
            name={t("clock.local")}
            tone="text-orange"
            now={now}
            isDay={isDay(local)}
            note={now ? formatUtcOffset(now) : ""}
          />
          <Clock
            name={t("clock.utc")}
            tone="text-purple-text"
            now={now}
            timeZone="UTC"
            note={t("clock.utcNote")}
          />
          <div className="relative min-w-0 @min-[71.875rem]:flex @min-[71.875rem]:flex-col @min-[71.875rem]:justify-center">
            {place ? (
              <Clock
                name={place.label}
                tone="text-accent-text"
                now={now}
                timeZone={place.zone}
                isDay={isDay(spotOf(place))}
                note={now ? formatUtcOffset(now, place.zone) : ""}
              >
                <button
                  {...opens}
                  aria-label={t("clock.change")}
                  className={iconButton}
                >
                  <ChevronDown aria-hidden="true" size={18} />
                </button>
                <button
                  type="button"
                  aria-label={t("clock.remove", { place: place.label })}
                  onClick={() => pick(undefined)}
                  className={iconButton}
                >
                  <X aria-hidden="true" size={18} />
                </button>
              </Clock>
            ) : (
              <div className="p-3 @3xl:h-full @3xl:p-4">
                <button
                  {...opens}
                  className="flex min-h-14 w-full @3xl:h-full items-center justify-center gap-2 border border-dashed border-heading/35 font-bold text-accent-text hover:bg-heading/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
                >
                  <Plus aria-hidden="true" size={18} />
                  {t("clock.add")}
                </button>
              </div>
            )}
            {picking && now && (
              // Narrow: the list takes its own row. Wide: it floats over the map,
              // and beside the clocks when they are in a column.
              <div className="px-3 pb-3 @3xl:absolute @3xl:top-14 @3xl:right-4 @3xl:z-10 @3xl:w-[370px] @3xl:p-0 @3xl:shadow-xl @min-[71.875rem]:top-auto @min-[71.875rem]:right-auto @min-[71.875rem]:bottom-4 @min-[71.875rem]:left-[calc(100%+1rem)]">
                <PlacePicker
                  now={now}
                  current={place}
                  opener={opener}
                  onPick={pick}
                  onClose={close}
                />
              </div>
            )}
          </div>
        </div>
        <div className="min-w-0 px-4 py-4 @3xl:p-5 @min-[71.875rem]:self-center">
          <DayMap now={toMinute} sun={sun} local={local} place={place} />
          {place && toMinute && (
            <Comparison now={toMinute} local={local} place={place} />
          )}
        </div>
      </div>
    </section>
  );
}

type ClockProps = {
  name: string;
  /** Text color, the same as the mark on the map. */
  tone: string;
  now: Date | null;
  /** Undefined = the device's zone. */
  timeZone?: string;
  isDay?: boolean;
  note: string;
  /** Buttons. Narrow: beside the date. Wide: beside the name. */
  children?: ReactNode;
};

/** One clock. Narrow: the time sits beside the name. Wide: below it. */
function Clock({
  name,
  tone,
  now,
  timeZone,
  isDay,
  note,
  children,
}: ClockProps) {
  const { t } = useTranslation();
  const locale = useLocale();
  const time = now ? formatTime(now, locale, timeZone) : timePlaceholder;
  const Icon = isDay ? Sun : Moon;
  return (
    <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 px-4 py-2.5 @3xl:block @3xl:px-5 @3xl:pt-3 @3xl:pb-4 @min-[71.875rem]:flex @min-[71.875rem]:flex-col @min-[71.875rem]:items-stretch @min-[71.875rem]:justify-center">
      <div
        className={`flex h-9 min-w-0 items-center ${children ? "@3xl:pr-16" : ""}`}
      >
        <h3 className={`truncate text-[17px] font-bold ${tone}`}>{name}</h3>
        {isDay !== undefined && (
          <span className="mx-2 flex-none text-on-panel-soft">
            <Icon aria-hidden="true" size={17} />
            <span className="sr-only">
              {t(isDay ? "clock.map.day" : "clock.map.night")}
            </span>
          </span>
        )}
      </div>
      <p
        className={`font-mono text-[34px] leading-none font-bold whitespace-nowrap tabular-nums @3xl:mt-1 @3xl:mb-3 @3xl:text-[52px] ${tone}`}
      >
        <time>
          <Digits>{time.slice(0, 5)}</Digits>
          <span className="ml-1.5 text-base @3xl:ml-2 @3xl:text-[22px]">
            {time.slice(6)}
          </span>
        </time>
      </p>
      <p
        className={`text-[15px] whitespace-nowrap text-on-panel-soft tabular-nums ${children ? "" : "col-span-2"}`}
      >
        <time>{now ? formatIsoDate(now, timeZone) : datePlaceholder}</time>
        {note && ` · ${note}`}
      </p>
      {children && (
        <div className="-mr-2 flex justify-self-end @3xl:absolute @3xl:top-3 @3xl:right-3 @3xl:mr-0">
          {children}
        </div>
      )}
    </div>
  );
}

/** How far the place is from the visitor, in hours and over the ground. */
function Comparison({
  now,
  local,
  place,
}: {
  now: Date;
  local?: Spot;
  place: NamedPlace;
}) {
  const { t } = useTranslation();
  const locale = useLocale();
  const minutes = offsetMinutes(now, place.zone) - offsetMinutes(now);
  const [hours, rest] = [
    Math.floor(Math.abs(minutes) / 60),
    Math.abs(minutes) % 60,
  ];
  const gap = rest
    ? [hours && `${hours} h`, `${rest} min`].filter(Boolean).join(" ")
    : t("clock.hours", { count: hours });
  const key =
    minutes === 0
      ? "clock.sameTime"
      : minutes > 0
        ? "clock.ahead"
        : "clock.behind";

  const exact = local ? distanceBetween(local, spotOf(place)) : 0;
  const unit = exact < 1000 ? 10 : 100;
  const distance = (Math.round(exact / unit) * unit).toLocaleString(
    intlLocale[locale],
  );

  return (
    <p className="mt-4 leading-relaxed text-on-panel-soft">
      <Trans
        t={t}
        i18nKey={key}
        values={{ place: place.label, gap }}
        components={{ b: <strong className="text-heading" /> }}
      />
      {exact >= 1 && ` · ${t("clock.distance", { distance })}`}
    </p>
  );
}
