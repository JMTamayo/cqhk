import { memo, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocale } from "~/i18n/locale";
import { formatTime } from "./clock";
import { Digits } from "./Digits";
import { distanceBetween, shortestWay } from "./geo";
import { type Box, placeLabels } from "./labels";
import { land, type Spot, step } from "./land";
import { type NamedPlace, spotOf } from "./places";
import { isDaytime } from "./sun";

type Props = {
  /** To the minute, so the map is not drawn again every second. */
  now: Date | null;
  sun: Spot | null;
  local?: Spot;
  place?: NamedPlace;
};

const columns = 360 / step;
const rows = 44;

const x = (longitude: number) => (longitude + 180) / step;
const y = (latitude: number) => (76.5 - latitude) / step;

/** One path for all the dots: each is a line of no length with round ends. */
const dots = (spots: Spot[]) =>
  spots
    .map(({ latitude, longitude }) => `M${x(longitude)} ${y(latitude)}h0`)
    .join("");

const lines = (ways: Spot[][]) =>
  ways
    .map(
      (way) =>
        `M${way
          .map(
            ({ latitude, longitude }) =>
              `${x(longitude).toFixed(2)} ${y(latitude).toFixed(2)}`,
          )
          .join("L")}`,
    )
    .join("");

/** Labels: 13px mono, so their width follows from the text. */
const labelHeight = 24;
const labelWidth = (text: string) => Math.ceil(text.length * 7.9) + 14;
/** On narrower maps the labels only have room for the names. */
const roomForTimes = 560;

// The text is white on the dark fills of the light theme and dark on the others.
const label =
  "absolute flex h-6 items-center px-[7px] text-on-accent font-mono text-[13px] font-bold whitespace-nowrap";

/**
 * Where it is day and where it is night, with the visitor, the place they
 * added, the shortest way between both and the Greenwich meridian, which UTC
 * refers to. HF bands open and close with the sun.
 */
export const DayMap = memo(function DayMap({ now, sun, local, place }: Props) {
  const { t } = useTranslation();
  const locale = useLocale();
  const frame = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!frame.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  // Prerendered pages do not know the time: they show the map in daylight.
  const [day, night] = useMemo(() => {
    const lit = (spot: Spot) => !sun || isDaytime(spot, sun);
    return [
      dots(land.filter(lit)),
      dots(land.filter((spot) => !lit(spot))),
    ] as const;
  }, [sun]);

  const spot = useMemo(() => place && spotOf(place), [place]);
  const way = useMemo(
    () => (local && spot ? lines(shortestWay(local, spot)) : ""),
    [local, spot],
  );

  const height = (width * rows) / columns;
  const withTime = (name: string, timeZone?: string) =>
    width >= roomForTimes && now
      ? `${name} ${formatTime(now, locale, timeZone).slice(0, 5)}`
      : name;

  const utc = withTime(t("clock.utc"), "UTC");
  const utcBox: Box = {
    left: width / 2,
    top: height - labelHeight,
    width: labelWidth(utc),
    height: labelHeight,
  };

  const marks: { spot: Spot; text: string; fill: string }[] = [];
  if (local)
    marks.push({
      spot: local,
      text: withTime(t("clock.local")),
      fill: "bg-orange-text",
    });
  // The visitor's own zone already has its mark.
  if (place && spot && !(local && distanceBetween(local, spot) < 1))
    marks.push({
      spot,
      text: withTime(place.label, place.zone),
      fill: "bg-accent-text",
    });
  const toPixels = (spot: Spot) => ({
    x: (x(spot.longitude) / columns) * width,
    y: (y(spot.latitude) / rows) * height,
  });
  const boxes = placeLabels(
    marks.map(({ spot, text }) => ({
      ...toPixels(spot),
      width: labelWidth(text),
      height: labelHeight,
    })),
    { width, height },
    [utcBox],
    width / 2,
    land.map(toPixels),
  );

  return (
    <div ref={frame} className="relative">
      <svg
        role="img"
        aria-label={t("clock.map.drawing")}
        viewBox={`0 0 ${columns} ${rows}`}
        className="block w-full"
      >
        <g fill="none" strokeLinecap="round" strokeWidth={0.78}>
          <path d={day} className="stroke-map-day" />
          <path d={night} className="stroke-map-night" />
        </g>
        {/* The wide one clears the dots, some as bright as the line itself. On a
            small map both are thinner, not to hide Great Britain and Spain. */}
        {[
          "stroke-panel stroke-[4px] @3xl:stroke-[9px]",
          "stroke-heading stroke-2 @3xl:stroke-3",
        ].map((stroke) => (
          <line
            key={stroke}
            x1={x(0)}
            x2={x(0)}
            y2={rows}
            vectorEffect="non-scaling-stroke"
            className={stroke}
          />
        ))}
        <path
          d={way}
          fill="none"
          strokeLinecap="round"
          strokeWidth={2}
          strokeDasharray="2 6"
          vectorEffect="non-scaling-stroke"
          className="stroke-accent"
        />
      </svg>
      {/* The clocks above say the same: this is only for the eyes. */}
      <div aria-hidden="true">
        <span
          className={`${label} bottom-0 left-1/2 -ml-px @3xl:-ml-[1.5px] bg-heading`}
        >
          <Digits>{utc}</Digits>
        </span>
        {marks.map(({ spot, fill }) => (
          <span
            key={fill}
            className={`absolute -m-2 size-4 rounded-full border-2 border-panel ${fill}`}
            style={{
              left: `${(x(spot.longitude) / columns) * 100}%`,
              top: `${(y(spot.latitude) / rows) * 100}%`,
            }}
          />
        ))}
        {width > 0 &&
          marks.map(({ text, fill }, i) => (
            <span
              key={fill}
              className={`${label} ring-2 ring-panel ${fill}`}
              style={{ left: boxes[i].left, top: boxes[i].top }}
            >
              <Digits>{text}</Digits>
            </span>
          ))}
      </div>
    </div>
  );
});
