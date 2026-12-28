import {
  type CSSProperties,
  memo,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { useLocale } from "~/i18n/locale";
import { formatTime } from "./clock";
import { Digits } from "./Digits";
import { distanceBetween, type Spot, shortestWay } from "./geo";
import { type Box, placeLabels } from "./labels";
import { landPoints, outline, outlineScale } from "./land";
import { type NamedPlace, spotOf } from "./places";
import { mapHeight, mapWidth, x, y } from "./projection";
import { nightEdge } from "./sun";

type Props = {
  /** To the minute, so the map is not drawn again every second. */
  now: Date | null;
  sun: Spot | null;
  local?: Spot;
  place?: NamedPlace;
};

const lines = (ways: Spot[][]) =>
  ways
    .map(
      (way) =>
        `M${way
          .map((spot) => `${x(spot).toFixed(1)} ${y(spot).toFixed(1)}`)
          .join("L")}`,
    )
    .join("");

/** The part of the map where it is night, land and sea. */
function nightArea(sun: Spot): string {
  const edge = Array.from({ length: 181 }, (_, i) => {
    const longitude = i * 2 - 180;
    return { longitude, latitude: nightEdge(longitude, sun) };
  });
  const pole = sun.latitude < 0 ? 0 : mapHeight;
  return `M0 ${pole}${lines([edge]).replace("M", "L")}L${mapWidth} ${pole}Z`;
}

/** Labels: 13px mono, so their width follows from the text. */
const labelHeight = 24;
const labelWidth = (text: string) => Math.ceil(text.length * 7.9) + 14;
/** On narrower maps the labels only have room for the names. */
const roomForTimes = 560;

/**
 * The map grows with the card, but only as far as the window is tall enough
 * for the whole card. The lengths are what the rest of the card takes: with
 * the clocks above the map, and with the clocks beside it.
 */
const fitWindow =
  "mx-auto @3xl:max-w-[max(480px,(100svh-310px)*var(--map-shape))] @min-[71.875rem]:max-w-[max(480px,(100svh-190px)*var(--map-shape))]";
const mapShape = { "--map-shape": mapWidth / mapHeight } as CSSProperties;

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
  const landId = useId();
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
  const night = useMemo(() => (sun ? nightArea(sun) : ""), [sun]);

  const spot = useMemo(() => place && spotOf(place), [place]);
  const ways = useMemo(
    () => (local && spot ? shortestWay(local, spot) : []),
    [local, spot],
  );
  const way = lines(ways);

  const height = (width * mapHeight) / mapWidth;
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
  // Antarctica is off the map.
  if (local && y(local) < mapHeight)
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
    x: (x(spot) / mapWidth) * width,
    y: (y(spot) / mapHeight) * height,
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
    [
      ...landPoints,
      ...ways.flat().map((spot) => ({ x: x(spot), y: y(spot) })),
    ].map((point) => ({
      x: (point.x / mapWidth) * width,
      y: (point.y / mapHeight) * height,
    })),
  );

  return (
    <div ref={frame} className={`relative ${fitWindow}`} style={mapShape}>
      <svg
        role="img"
        aria-label={t("clock.map.drawing")}
        viewBox={`0 0 ${mapWidth} ${mapHeight}`}
        className="block w-full"
      >
        <clipPath id={landId}>
          <path d={outline} transform={`scale(${outlineScale})`} />
        </clipPath>
        <g clipPath={`url(#${landId})`}>
          <rect width={mapWidth} height={mapHeight} className="fill-map-day" />
          <path d={night} className="fill-map-night" />
        </g>
        {/* The wide one sets the line apart from the land. */}
        {[
          "stroke-panel stroke-[3px] @3xl:stroke-[5px]",
          "stroke-purple-text stroke-[1.5px]",
        ].map((stroke) => (
          <line
            key={stroke}
            x1={mapWidth / 2}
            x2={mapWidth / 2}
            y2={mapHeight}
            vectorEffect="non-scaling-stroke"
            className={stroke}
          />
        ))}
        {/* Over land it runs along a groove, or it would be hard to see. */}
        <path
          d={way}
          fill="none"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="stroke-panel stroke-4"
        />
        <path
          d={way}
          fill="none"
          strokeLinecap="round"
          strokeDasharray="2 5"
          vectorEffect="non-scaling-stroke"
          className="stroke-accent stroke-[1.5px]"
        />
      </svg>
      {/* The clocks above say the same: this is only for the eyes. */}
      <div aria-hidden="true">
        <span
          className={`${label} bottom-0 left-1/2 -ml-[0.75px] bg-purple-text`}
        >
          <Digits>{utc}</Digits>
        </span>
        {marks.map(({ spot, fill }) => (
          <span
            key={fill}
            className={`absolute -m-2 size-4 rounded-full border-2 border-panel ${fill}`}
            style={{
              left: `${(x(spot) / mapWidth) * 100}%`,
              top: `${(y(spot) / mapHeight) * 100}%`,
            }}
          />
        ))}
        {width > 0 &&
          marks.map(({ text, fill }, i) => (
            <span
              key={fill}
              className={`${label} ring-1 ring-panel ${fill}`}
              style={{ left: boxes[i].left, top: boxes[i].top }}
            >
              <Digits>{text}</Digits>
            </span>
          ))}
      </div>
    </div>
  );
});
