import type { CSSProperties, ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { listeners, type Reception, type TalkRange } from "../bands";
import { type Point, toPath, wavePath } from "../drawings/reach";
import "../spectrum.css";

/** Two drawings of the same place: one for phones and one for wide panels. */
export function ReachScene({ range }: { range: TalkRange }) {
  const { t } = useTranslation("spectrum");
  const inHf = range === "hf";
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className={`absolute top-0 left-0 text-sm text-on-panel-soft transition-opacity duration-300 ${inHf ? "" : "opacity-30"}`}
      >
        {t("reach.ionosphere")}
      </span>
      <Drawing range={range} size="wide" repeater={t("reach.repeater")} />
      <Drawing range={range} size="narrow" repeater={t("reach.repeater")} />
    </div>
  );
}

const sizes = {
  wide: {
    className: "hidden @min-[600px]:block",
    width: 740,
    height: 304,
    unit: 1.5,
    wave: 1,
    line: 2.4,
    building: { width: 62, height: 78, columns: 3 },
    hill: { width: 43, height: 118 },
    label: 19,
  },
  narrow: {
    className: "@min-[600px]:hidden",
    width: 340,
    height: 218,
    unit: 1,
    wave: 0.72,
    line: 2.2,
    building: { width: 32, height: 52, columns: 2 },
    hill: { width: 16.5, height: 80 },
    label: 15,
  },
} as const;

const floors = [0, 1, 2];

type DrawingProps = {
  range: TalkRange;
  size: keyof typeof sizes;
  repeater: string;
};

/**
 * Five places in a row: a house behind a hill, you, a building, a house behind
 * a hill with a repeater, and another country across the sea.
 */
function Drawing({ range, size, repeater }: DrawingProps) {
  const { className, width, height, unit, wave, line, building, hill, label } =
    sizes[size];
  const wide = size === "wide";
  const ground = height - 12;
  const center = (place: number) => (width * (2 * place + 1)) / 10;
  const house = wide ? 1.5 : 0.95;
  const antenna = ground - 60 * unit;
  const station = (place: number): Point => [center(place), antenna];
  const you = station(1);

  // The ionosphere sags towards the sides, as the sky does.
  const middle = width / 2;
  const sky = (x: number) => 24 + 26 * ((x - middle) / middle) ** 2;

  const hillTop = (x: number, at: number) =>
    ground - hill.height * Math.exp(-(((x - at) / (hill.width * 0.55)) ** 2));
  const leftHill = (center(0) + center(1)) / 2;
  const rightHill =
    (center(2) + building.width / 2 + center(3) - 14 * house) / 2;
  const tower = ground - hill.height - 34 * unit;

  const buildingLeft = center(2) - building.width / 2;
  const floor = ground - building.height / 2;
  const heard = (id: (typeof listeners)[number]["id"]): Reception =>
    listeners.find((listener) => listener.id === id)?.[range] ?? "no";

  const sea = [width * 0.77, width * 0.83];
  const swell = (sea[1] - sea[0]) / 4;

  /** Where the hill on the left stops a straight signal. */
  const stopX = leftHill + hill.width * 0.25;
  const stopped: Point = [stopX, hillTop(stopX, leftHill)];
  const cross = wide ? 7 : 5;
  const peak: Point = [rightHill, tower];

  const hop = (place: number, faint: boolean) => {
    const to = station(place);
    const bounce = (you[0] + to[0]) / 2;
    return (
      <Ray
        d={wavePath([you, [bounce, sky(bounce) - 2], to], 46 * wave, 6 * wave)}
        opacity={place === 4 ? 0.6 : 0.35}
        faint={faint}
      />
    );
  };
  const straight = (from: Point, to: Point) =>
    range === "vhf"
      ? wavePath([from, to], 20 * wave, 5 * wave)
      : wavePath([from, to], 9 * wave, 4 * wave);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      className={`h-auto w-full ${className}`}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={line}
        className="stroke-heading"
      >
        <path
          d={`M0 ${sky(0)}Q${middle} -2 ${width} ${sky(width)}`}
          strokeWidth={6}
          strokeDasharray="1 12"
          className={`stroke-on-panel-soft transition-opacity duration-300 ${range === "hf" ? "" : "opacity-30"}`}
        />
        {[leftHill, rightHill].map((at) => {
          const reach = hill.width * 1.15;
          const outline = toPath(
            Array.from({ length: 41 }, (_, i) => {
              const x = at - reach + (reach * i) / 20;
              return [x, hillTop(x, at)] as const;
            }),
          );
          return <path key={at} d={outline} className="fill-heading/9" />;
        })}
        <path d={`M0 ${ground}H${sea[0]}M${sea[1]} ${ground}H${width}`} />
        <path
          d={`M${sea[0]} ${ground}${[-6, 6, -6, 6].map((y) => `q${swell / 2} ${y} ${swell} 0`).join("")}`}
          className="stroke-on-panel-soft"
        />

        <rect
          x={buildingLeft}
          y={ground - building.height}
          width={building.width}
          height={building.height}
          className="fill-panel"
        />
        {floors.flatMap((row) =>
          Array.from({ length: building.columns }, (_, column) => {
            const x =
              buildingLeft +
              (building.width * (column + 0.5)) / building.columns -
              3.5 * house;
            const y =
              ground - building.height + 8 + (row * (building.height - 6)) / 3;
            return (
              <rect
                key={`${x} ${y}`}
                x={x}
                y={y}
                width={7 * house}
                height={8 * house}
                className={`stroke-none transition-[fill] duration-300 ${heard("building") === "yes" ? "fill-accent" : "fill-on-panel-soft/50"}`}
              />
            );
          }),
        )}
        {[0, 1, 3, 4].map((place) => {
          const x = center(place);
          const lit =
            (place === 3 && heard("repeater") === "yes") ||
            (place === 4 && heard("abroad") === "yes");
          return (
            <g
              key={place}
              className={`transition-[fill] duration-300 ${lit ? "fill-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-panel))]" : "fill-panel"}`}
            >
              <path d={`M${x} ${ground - 34 * house}V${antenna}`} />
              <path
                d={`M${x - 14 * house} ${ground}V${ground - 20 * house}L${x} ${ground - 34 * house}L${x + 14 * house} ${ground - 20 * house}V${ground}Z`}
              />
            </g>
          );
        })}

        <g
          className={`transition-opacity duration-300 ${range === "hf" ? "opacity-0" : ""}`}
        >
          <path
            d={`M${rightHill - 7} ${ground - hill.height + 3}L${rightHill} ${tower}L${rightHill + 7} ${ground - hill.height + 3}M${rightHill - 5} ${ground - hill.height - 7 * unit}H${rightHill + 5}M${rightHill - 3} ${ground - hill.height - 18 * unit}H${rightHill + 3}`}
          />
          <text
            x={rightHill}
            y={tower - 24}
            textAnchor="middle"
            fontSize={label}
            className="fill-heading stroke-none font-bold"
          >
            {repeater}
          </text>
        </g>

        {range === "hf" ? (
          <Loop key="hf" beat="3.2s">
            {hop(0, true)}
            {hop(3, false)}
            {hop(4, false)}
            <Ring at={station(4)} delay={2.1} />
          </Loop>
        ) : (
          <Loop key={range} beat="3.6s">
            <Ray d={straight(you, stopped)} leg="reach-out" />
            <path
              d={`M${stopped[0] - cross} ${stopped[1] - cross}l${2 * cross} ${2 * cross}m0 ${-2 * cross}l${-2 * cross} ${2 * cross}`}
              strokeWidth={wide ? 4 : 3}
            />
            <Ring at={stopped} delay={1.3} color="stroke-heading" />
            {/* The longer wave stops at the wall; the shorter one goes in. */}
            <Ray
              d={straight(you, [
                range === "vhf" ? buildingLeft : center(2),
                floor,
              ])}
              leg="reach-out"
            />
            {range === "uhf" && <Ring at={[center(2), floor]} delay={1.3} />}
            <Ray d={straight(you, peak)} leg="reach-out" />
            <Ray
              d={straight(peak, station(3))}
              leg="reach-relayed"
              color="stroke-accent"
              opacity={0.8}
            />
            <Ring at={peak} delay={1.25} radius={15} />
            <Ring at={peak} delay={1.5} radius={15} color="stroke-accent" />
            <Ring at={station(3)} delay={2.75} color="stroke-accent" />
          </Loop>
        )}
      </g>
    </svg>
  );
}

/** Pieces that share one loop; a new range starts it from the beginning. */
function Loop({ beat, children }: { beat: string; children: ReactNode }) {
  return <g style={{ "--beat": beat } as CSSProperties}>{children}</g>;
}

type RayProps = {
  d: string;
  /** When it runs in the loop; the whole of it unless given. */
  leg?: "reach-out" | "reach-relayed";
  color?: string;
  /** Of its trail while there is no motion. */
  opacity?: number;
  faint?: boolean;
};

/** The way of a signal, and the piece of it that runs along. */
function Ray({
  d,
  leg,
  color = "stroke-orange",
  opacity = 0.6,
  faint = false,
}: RayProps) {
  return (
    <>
      <g opacity={opacity} className="motion-safe:opacity-100">
        <path d={d} className={`reach-trail ${color}`} />
      </g>
      <g opacity={faint ? 0.5 : undefined}>
        <path
          d={d}
          pathLength={100}
          strokeDasharray="24 200"
          strokeWidth={4.5}
          className={`reach-pulse ${leg ?? ""} ${color}`}
        />
      </g>
    </>
  );
}

type RingProps = {
  at: Point;
  delay: number;
  radius?: number;
  color?: string;
};

function Ring({
  at: [x, y],
  delay,
  radius = 13,
  color = "stroke-orange",
}: RingProps) {
  return (
    <circle
      cx={x}
      cy={y}
      r={radius}
      strokeWidth={3}
      style={{ animationDelay: `${delay}s` }}
      className={`reach-ring ${color}`}
    />
  );
}
