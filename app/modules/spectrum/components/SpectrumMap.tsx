import { ExternalLink as ExternalLinkIcon } from "lucide-react";
import {
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { ExternalLink } from "~/components/ui/ExternalLink";
import {
  marks,
  position,
  type Range,
  ranges,
  type Use,
  usePermissions,
} from "../allocations";
import { prefersReducedMotion } from "../drawings/canvas";
import { ribbonPath } from "../drawings/reach";
import { useFormat } from "../format";
import { serviceIcons } from "../icons";
import { looks, permissions } from "../permissions";
import { panel, Source } from "./layout";
import { PermissionName } from "./PermissionName";
import { nearestBar, segmentAt } from "./segments";
import { UseDetail } from "./UseDetail";
import "../spectrum.css";

const officialTable =
  "https://www.ane.gov.co/Sliders/archivos/GestionTecnica/cnabf/CNABF2026.pdf";

/**
 * The whole spectrum: eight ranges on a strip, the services of the chosen one
 * on a ruler, and what the chosen service is. The children name the source.
 */
export function SpectrumMap({ children }: { children: ReactNode }) {
  const { t } = useTranslation("spectrum");
  const [rangeIndex, setRangeIndex] = useState(2);
  const [useIndex, setUseIndex] = useState(0);
  /** The segment pointed at, which stands out on the ruler. */
  const [segment, setSegment] = useState<number | null>(null);
  const pressed = useRef<{ row: HTMLElement; top: number } | null>(null);
  const range = ranges[rangeIndex];
  const use = range.uses[useIndex];

  // On phones the detail opens under its row: when the one above closes, the
  // pressed row stays where it was.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs when the open row changes
  useLayoutEffect(() => {
    if (!pressed.current) return;
    const { row, top } = pressed.current;
    pressed.current = null;
    const moved = row.getBoundingClientRect().top - top;
    if (Math.abs(moved) > 1) {
      window.scrollBy({ top: moved, behavior: "instant" });
    }
  }, [useIndex]);

  const point = (event: PointerEvent | FocusEvent) => {
    const found = segmentAt(event.target);
    if (found !== undefined) setSegment(found);
  };

  return (
    <div className={`@container ${panel}`}>
      <Strip
        chosen={rangeIndex}
        onChoose={(index, itsUse) => {
          setRangeIndex(index);
          setUseIndex(itsUse);
          setSegment(null);
        }}
      />
      {/* biome-ignore lint/a11y/noStaticElementInteractions: pointing only repeats what the buttons inside do */}
      <div
        onPointerOver={(event) => event.pointerType === "mouse" && point(event)}
        onPointerLeave={(event) =>
          event.pointerType === "mouse" && setSegment(null)
        }
        onFocus={point}
        className="px-5 py-[22px] @min-[600px]:px-7 @min-[600px]:pt-3 @min-[600px]:pb-2.5 @min-[1040px]:px-11 @min-[1040px]:pt-5 @min-[1040px]:pb-4"
      >
        <div className="@min-[600px]:grid @min-[600px]:grid-cols-[minmax(0,1fr)_minmax(0,1.68fr)] @min-[600px]:items-start @min-[600px]:gap-[18px] @min-[1040px]:min-h-[352px] @min-[1040px]:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] @min-[1040px]:gap-9">
          <div className="min-w-0">
            <h3 className="mb-2 text-xl leading-tight font-bold">
              {t("map.title", {
                range: range.id.toUpperCase(),
                name: t(`map.names.${range.id}`),
                unit: range.unit,
              })}
            </h3>
            <Ruler range={range} />
            <ul>
              {range.uses.map((each, index) => (
                <li key={`${range.id} ${each.id}`}>
                  <UseRow
                    range={range}
                    use={each}
                    on={index === useIndex}
                    segment={index === useIndex ? segment : null}
                    onChoose={(event) => {
                      const row = event.currentTarget;
                      const { top } = row.getBoundingClientRect();
                      if (index !== useIndex) pressed.current = { row, top };
                      setUseIndex(index);
                      setSegment(nearestBar(row, event));
                    }}
                  />
                  {index === useIndex && (
                    <div className="bg-heading/3 pt-1 pr-1.5 pb-5 pl-2.5 @min-[600px]:hidden">
                      <UseDetail
                        range={range}
                        use={use}
                        segment={segment}
                        onChoose={setSegment}
                      />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div aria-live="polite" className="hidden min-w-0 @min-[600px]:block">
            <UseTitle use={use} />
            <UseDetail
              range={range}
              use={use}
              segment={segment}
              onChoose={setSegment}
            />
          </div>
        </div>
        <ul className="mt-[5px] flex flex-wrap gap-x-[18px] gap-y-1">
          {permissions.map((permission) => (
            <li key={permission}>
              <PermissionName permission={permission} />
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-heading/15 px-5 py-4 @min-[600px]:px-7 @min-[600px]:py-3 @min-[1040px]:px-11">
        <Source>{children}</Source>
        <ExternalLink
          href={officialTable}
          className="inline-flex min-h-11 items-center justify-center gap-2 border border-heading px-[18px] font-bold hover:bg-heading/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {t("map.table")}
          <ExternalLinkIcon
            size={18}
            aria-hidden="true"
            className="flex-none"
          />
        </ExternalLink>
      </div>
    </div>
  );
}

type StripProps = {
  chosen: number;
  /** Called with the range and the service pressed on it. */
  onChoose: (range: number, use: number) => void;
};

/** The eight ranges under one wave that tightens from the lowest up. */
function Strip({ chosen, onChoose }: StripProps) {
  const { t } = useTranslation("spectrum");
  const { rangeUnit } = useFormat();
  const strip = useRef<HTMLDivElement>(null);
  const wave = useMemo(() => ribbonPath(0, 1000), []);
  const part = useMemo(
    () => ribbonPath(chosen * 125, (chosen + 1) * 125),
    [chosen],
  );

  const choose = (event: MouseEvent<HTMLButtonElement>, index: number) => {
    const use =
      event.target instanceof Element && event.target.closest("[data-use]");
    onChoose(index, use ? Number(use.getAttribute("data-use")) : 0);

    // Where the strip does not fit, the chosen range moves to the middle.
    const { offsetLeft, offsetWidth } = event.currentTarget;
    const width = strip.current?.clientWidth ?? 0;
    strip.current?.scrollTo({
      left: offsetLeft - (width - offsetWidth) / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <div ref={strip} className="relative overflow-x-auto">
      {/* biome-ignore lint/a11y/useSemanticElements: a row of buttons, not form fields */}
      <div
        role="group"
        aria-label={t("map.ranges")}
        className="relative flex min-w-[1040px]"
      >
        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          fill="none"
          strokeLinejoin="round"
          aria-hidden="true"
          className="pointer-events-none absolute top-1 left-0 h-[70px] w-full"
        >
          <path
            d={wave}
            vectorEffect="non-scaling-stroke"
            strokeWidth={1.6}
            className="stroke-on-panel-soft opacity-60"
          />
          <path
            d={part}
            vectorEffect="non-scaling-stroke"
            strokeWidth={2.6}
            className="stroke-orange"
          />
        </svg>
        {ranges.map((range, index) => {
          const on = index === chosen;
          const limits = rangeUnit(range.from, range.to, range.unit);
          return (
            <button
              key={range.id}
              type="button"
              aria-pressed={on}
              aria-label={`${range.id.toUpperCase()}, ${t(`map.names.${range.id}`)}, ${limits}`}
              onClick={(event) => choose(event, index)}
              className={`flex min-w-0 flex-1 flex-col justify-start border-r border-b-[3px] border-r-heading/12 pt-[78px] pr-1 pb-3 pl-2.5 text-left last:border-r-0 focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-accent ${
                on
                  ? "border-b-orange bg-heading/7 text-heading"
                  : "border-b-heading/12 text-on-panel-soft hover:bg-heading/4"
              }`}
            >
              <span
                className={`text-2xl leading-[1.15] font-bold ${on ? "text-orange-text" : "text-heading"}`}
              >
                {range.id.toUpperCase()}
              </span>
              <span className="text-[13px] leading-snug whitespace-nowrap">
                {limits}
              </span>
              <span className="mt-3 flex flex-col gap-[7px]">
                {range.uses.slice(0, 4).map(({ id }, position) => {
                  const Icon = serviceIcons[id];
                  return (
                    <span
                      key={id}
                      data-use={position}
                      className="flex items-center gap-[7px] text-sm leading-tight font-bold"
                    >
                      <Icon
                        size={16}
                        aria-hidden="true"
                        className="flex-none"
                      />
                      {t(`uses.${id}.short`)}
                    </span>
                  );
                })}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** The numbers over the rows. Some leave room on small screens. */
function Ruler({ range }: { range: Range }) {
  const { number } = useFormat();
  const numbers = marks(range);
  return (
    <div
      aria-hidden="true"
      className="relative mr-3 ml-4 h-6 text-sm leading-5 text-on-panel-soft @min-[600px]:ml-3.5 @min-[1040px]:ml-[244px]"
    >
      {numbers.map((mark, index) => {
        const last = index === numbers.length - 1;
        const side = last ? "right-0" : "-translate-x-1/2";
        const room = index % 2 ? "" : "hidden @min-[1040px]:block";
        return (
          <span
            key={mark}
            style={last ? undefined : { left: `${position(range, mark)}%` }}
            className={`absolute whitespace-nowrap ${side} ${room}`}
          >
            {number(mark)}
          </span>
        );
      })}
    </div>
  );
}

type UseRowProps = {
  range: Range;
  use: Use;
  on: boolean;
  segment: number | null;
  onChoose: (event: MouseEvent<HTMLButtonElement>) => void;
};

/** A service, with where its segments fall on the ruler. */
function UseRow({ range, use, on, segment, onChoose }: UseRowProps) {
  const { t } = useTranslation("spectrum");
  const permission = usePermissions[use.id];
  const { solid, border, text } = looks[permission];
  const Icon = serviceIcons[use.id];
  const numbers = marks(range);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onChoose}
      className={`group/row relative block w-full border-l-4 px-3 pt-2 pb-2.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-accent @min-[600px]:pt-0 @min-[600px]:pb-[3px] @min-[600px]:pl-2.5 @min-[1040px]:grid @min-[1040px]:min-h-10 @min-[1040px]:grid-cols-[228px_minmax(0,1fr)] @min-[1040px]:items-center @min-[1040px]:px-3 @min-[1040px]:pb-0 ${
        on
          ? `${border} bg-heading/7 text-heading`
          : "border-transparent text-text"
      }`}
    >
      <span className="flex min-h-[30px] items-center gap-2.5 text-base leading-tight font-bold underline-offset-4 group-hover/row:underline @min-[600px]:min-h-5 @min-[600px]:gap-2 @min-[600px]:text-[15px] @min-[1040px]:gap-2.5 @min-[1040px]:text-base">
        <span
          className={`flex size-[30px] flex-none items-center justify-center border @min-[600px]:size-5 @min-[1040px]:size-[30px] ${border} ${text}`}
        >
          <Icon
            aria-hidden="true"
            className="size-[18px] @min-[600px]:size-3.5 @min-[1040px]:size-[18px]"
          />
        </span>
        <span>
          {t(`uses.${use.id}.name`)}
          <span className="sr-only">
            , {t(`permissions.${permission}.name`)}
          </span>
        </span>
      </span>
      <span
        aria-hidden="true"
        data-track
        className="relative mt-1 block h-[26px] bg-heading/5 @min-[600px]:mt-px @min-[600px]:h-3 @min-[1040px]:mt-0 @min-[1040px]:h-10"
      >
        {numbers.map((mark) => (
          <span
            key={mark}
            style={{ left: `min(${position(range, mark)}%, 100% - 1px)` }}
            className="absolute inset-y-0 w-px bg-heading/14"
          />
        ))}
        {use.segments.map(([from, to], index) => {
          const hot = on && segment === index;
          const faded = on ? segment !== null && !hot : true;
          const start = position(range, from);
          return (
            <span
              key={from}
              data-bar
              data-segment={on ? index : undefined}
              style={{
                left: `min(${start}%, 100% - 4px)`,
                width: `${position(range, to) - start}%`,
              }}
              className={`spectrum-grow absolute min-w-1 origin-left ${
                hot
                  ? "inset-y-1 bg-heading"
                  : `inset-y-1.5 @min-[600px]:inset-y-0.5 @min-[1040px]:inset-y-[11px] ${solid}`
              } ${faded ? (on ? "opacity-40" : "opacity-50") : ""}`}
            />
          );
        })}
      </span>
    </button>
  );
}

function UseTitle({ use }: { use: Use }) {
  const { t } = useTranslation("spectrum");
  const Icon = serviceIcons[use.id];
  return (
    <h4 className="mb-1.5 flex items-center gap-2.5 text-xl leading-tight font-bold">
      <Icon size={22} aria-hidden="true" className="flex-none" />
      {t(`uses.${use.id}.name`)}
    </h4>
  );
}
