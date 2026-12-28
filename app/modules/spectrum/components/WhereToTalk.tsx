import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  type Band,
  bands,
  isOpen,
  type Situation,
  situations,
  talkRanges,
} from "../bands";
import { useFormat } from "../format";
import { looks } from "../permissions";
import { panel } from "./layout";
import { PermissionName } from "./PermissionName";
import { Wavelength } from "./Wavelength";

const tops: Record<Situation["id"], string> = {
  free: "border-t-accent",
  permit: "border-t-purple",
  license: "border-t-orange",
};

/** Room for the bands of each range beside the others. */
const shelves = { hf: 560, vhf: 190, uhf: 134 };

/** The bands each situation opens, and what each band is like. */
export function WhereToTalk() {
  const { t } = useTranslation("spectrum");
  const [situation, setSituation] = useState<Situation>(situations[0]);
  const [chosen, setChosen] = useState<Band["id"]>(situations[0].first);
  const name = useBandName();
  const band = bands.find(({ id }) => id === chosen) ?? bands[0];

  return (
    <div className={`@container ${panel}`}>
      {/* biome-ignore lint/a11y/useSemanticElements: a row of buttons, not form fields */}
      <div
        role="group"
        aria-label={t("talk.situation")}
        className="grid @min-[600px]:grid-cols-3"
      >
        {situations.map((each) => {
          const on = each === situation;
          const { icon: Icon, text, soft } = looks[each.id];
          return (
            <button
              key={each.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setSituation(each);
                setChosen(each.first);
              }}
              className={`flex min-h-16 min-w-0 items-start gap-3 border-t-[5px] border-r border-b border-r-heading/15 border-b-heading/15 px-4 py-3 text-left last:border-r-0 focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-accent @min-[600px]:pt-4 @min-[600px]:pb-3.5 @min-[840px]:px-6 @min-[840px]:first:pl-[clamp(1.75rem,3vw,3rem)] ${
                on
                  ? `${tops[each.id]} ${soft}`
                  : "border-t-transparent bg-surface hover:bg-heading/7"
              }`}
            >
              <Icon
                size={22}
                strokeWidth={2.4}
                aria-hidden="true"
                className={`flex-none ${text}`}
              />
              <span className="min-w-0">
                <span className="block text-[17px] leading-tight font-bold">
                  {t(`situations.${each.id}.name`)}
                </span>
                <span className="mt-[3px] block text-sm leading-snug text-text">
                  {t(`situations.${each.id}.text`)}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 p-5 @min-[600px]:flex @min-[600px]:gap-x-8 @min-[600px]:gap-y-5 @min-[600px]:px-[clamp(1.75rem,3vw,3rem)] @min-[600px]:py-[18px]">
        {talkRanges.map((range) => (
          // biome-ignore lint/a11y/useSemanticElements: buttons, not form fields
          <div
            key={range}
            role="group"
            aria-label={t("talk.bandsOf", { range: range.toUpperCase() })}
            className="min-w-[134px]"
            style={{ flex: `1 1 ${shelves[range]}px` }}
          >
            <h3 className="text-lg leading-tight font-bold">
              {range.toUpperCase()}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {bands
                .filter((each) => each.range === range)
                .map((each) => (
                  <BandButton
                    key={each.id}
                    band={each}
                    open={isOpen(each, situation)}
                    on={each.id === chosen}
                    onPress={() => setChosen(each.id)}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 border-t border-heading/12 p-5 @min-[600px]:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] @min-[600px]:gap-7 @min-[600px]:px-[clamp(1.75rem,3vw,3rem)] @min-[600px]:pb-6 @min-[840px]:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] @min-[840px]:gap-14">
        <div
          aria-live="polite"
          className="min-h-[230px] min-w-0 @min-[600px]:min-h-[343px] @min-[840px]:min-h-[309px]"
        >
          <div className="mb-1">
            <PermissionName
              permission={band.permission}
              size={20}
              className="text-[15px]"
            />
          </div>
          <h3 className="text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.15] font-bold">
            {name(band)}
          </h3>
          <p className="mt-2.5 leading-relaxed text-text">
            {t(`bands.${band.id}.who`)}
          </p>
          <BandFacts band={band} />
          {!isOpen(band, situation) && (
            <p className="mt-2.5 font-bold">
              {t(
                band.permission === "license"
                  ? "talk.needsLicense"
                  : situation.id === "license"
                    ? "talk.needsBoth"
                    : "talk.needsPermit",
              )}
            </p>
          )}
        </div>
        <Wavelength band={band} />
      </div>
    </div>
  );
}

/** A band's name: the size of its wave, or its own for itinerant radios. */
function useBandName() {
  const { t } = useTranslation("spectrum");
  return ({ size }: Band) => {
    if (!size) return t("talk.itinerant");
    const [value, unit] = size.split(" ");
    return t(unit === "m" ? "talk.titleM" : "talk.titleCm", { size: value });
  };
}

function BandButton({
  band,
  open,
  on,
  onPress,
}: {
  band: Band;
  /** Whether the visitor's situation lets them talk on it. */
  open: boolean;
  on: boolean;
  onPress: () => void;
}) {
  const { t } = useTranslation("spectrum");
  const name = useBandName();
  const { icon: Icon, text, border, soft, chosen } = looks[band.permission];
  const permission = t(`permissions.${band.permission}.name`).toLowerCase();
  const label = [
    band.size ? `${band.size}, ${name(band)}` : name(band),
    permission,
    ...(open ? [] : [t("talk.off")]),
  ].join(", ");
  const look = open
    ? `${border} ${on ? chosen : soft} text-heading`
    : `border-dashed border-heading/30 text-on-panel-soft hover:border-heading/60 ${on ? "inset-ring-2 inset-ring-on-panel-soft" : ""}`;
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label}
      onClick={onPress}
      className={`inline-flex min-h-11 items-center gap-1.5 border px-3 py-1.5 text-[15px] leading-tight font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${look}`}
    >
      <Icon
        size={16}
        strokeWidth={2.4}
        aria-hidden="true"
        className={`flex-none ${open ? text : ""}`}
      />
      {band.size ?? t("talk.itinerantShort")}
    </button>
  );
}

/** Its frequencies, how far it goes and, where they are fixed, its limits. */
function BandFacts({ band }: { band: Band }) {
  const { t } = useTranslation("spectrum");
  const { number, rangeUnit } = useFormat();
  const { id, from, to } = band;
  const term = "text-on-panel-soft";
  return (
    <dl className="mt-3.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 [&_dd]:font-bold">
      <dt className={term}>{t("talk.frequency")}</dt>
      <dd>
        {id === "itinerantVhf"
          ? t("channels", { from: number(from), to: number(to), unit: "MHz" })
          : rangeUnit(from, to, "MHz")}
      </dd>
      <dt className={term}>{t("talk.distance")}</dt>
      <dd>{t(`bands.${id}.distance`)}</dd>
      {(id === "m11" || id === "itinerantVhf" || id === "itinerantUhf") && (
        <>
          <dt className={term}>{t("talk.limits")}</dt>
          <dd>{t(`limits.${id}`)}</dd>
        </>
      )}
    </dl>
  );
}
