import { CircleCheck, CircleMinus, CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ranges } from "../allocations";
import { listeners, type Reception, talkRanges } from "../bands";
import { useFormat } from "../format";
import { panel, useChosenRange } from "./layout";
import { ReachScene } from "./ReachScene";

const receptions = {
  yes: { icon: CircleCheck, color: "text-accent-text" },
  sometimes: { icon: CircleMinus, color: "text-heading" },
  no: { icon: CircleX, color: "text-on-panel-soft" },
} as const satisfies Record<Reception, object>;

/** Who hears you in HF, VHF and UHF, drawn and in words. */
export function SignalReach() {
  const { t } = useTranslation("spectrum");
  const { rangeUnit } = useFormat();
  const { range: chosen, setRange } = useChosenRange();
  const heard = listeners.map((listener) => ({
    id: listener.id,
    reception: listener[chosen] as Reception,
  }));
  // You stand between the first listener and the second.
  const row = [heard[0], undefined, ...heard.slice(1)];

  return (
    <div className={`@container ${panel}`}>
      {/* biome-ignore lint/a11y/useSemanticElements: a row of buttons, not form fields */}
      <div role="group" aria-label={t("reach.ranges")} className="flex">
        {talkRanges.map((id) => {
          const range = ranges.find((each) => each.id === id);
          if (!range) return null;
          const on = id === chosen;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => setRange(id)}
              className={`flex min-h-[84px] min-w-0 flex-1 flex-col gap-0.5 border-r border-b-[3px] border-r-heading/15 p-3.5 text-left last:border-r-0 focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-accent @min-[600px]:px-[clamp(1.75rem,3vw,3rem)] ${
                on
                  ? "border-b-orange bg-panel text-heading"
                  : "border-b-heading/15 bg-surface text-muted-strong hover:bg-heading/7"
              }`}
            >
              <span
                className={`text-[28px] leading-[1.15] font-bold ${on ? "text-orange-text" : ""}`}
              >
                {id.toUpperCase()}
              </span>
              <span className="text-[15px] leading-tight">
                {rangeUnit(range.from, range.to, range.unit)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 p-5 @min-[600px]:gap-7 @min-[600px]:px-[clamp(1.75rem,3vw,3rem)] @min-[600px]:py-6 @min-[840px]:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] @min-[840px]:items-center @min-[840px]:gap-10">
        <div className="min-w-0">
          <ReachScene range={chosen} />
          {/* On phones: one mark under each place, then the list. */}
          <div
            aria-hidden="true"
            className="mt-1.5 grid min-h-[22px] grid-cols-5 justify-items-center text-[15px] leading-tight font-bold @min-[600px]:hidden"
          >
            {row.map((listener) =>
              listener ? (
                <Mark key={listener.id} reception={listener.reception} />
              ) : (
                <span key="you">{t("reach.you")}</span>
              ),
            )}
          </div>
          <ul
            aria-live="polite"
            aria-label={t("reach.listeners")}
            className="mt-2.5 @min-[600px]:mt-2 @min-[600px]:grid @min-[600px]:grid-cols-5"
          >
            {row.map((listener) => {
              if (!listener) {
                return (
                  <li
                    key="you"
                    className="hidden px-[3px] text-center text-[15px] leading-tight font-bold @min-[600px]:block"
                  >
                    {t("reach.you")}
                  </li>
                );
              }
              const { id, reception } = listener;
              return (
                <li
                  key={id}
                  className="flex min-h-9 items-center justify-between gap-3 border-t border-heading/12 text-[15px] leading-tight font-bold @min-[600px]:block @min-[600px]:border-0 @min-[600px]:px-[3px] @min-[600px]:text-center"
                >
                  <span className="@min-[600px]:flex @min-[600px]:min-h-[38px] @min-[600px]:justify-center">
                    {t(
                      chosen === "hf"
                        ? `reach.fromAbove.${id}`
                        : `reach.straight.${id}`,
                    )}
                  </span>
                  <span
                    className={`flex items-center gap-1.5 @min-[600px]:mt-1 @min-[600px]:justify-center @min-[600px]:text-sm ${receptions[reception].color}`}
                  >
                    <Mark reception={reception} />
                    {t(`reach.${reception}`)}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="min-w-0">
          <p className="text-sm text-on-panel-soft">
            <span lang="en">{t(`reach.${chosen}.english`)}</span>:{" "}
            {t(`reach.${chosen}.name`)}
          </p>
          <h3 className="mt-0.5 text-[23px] leading-tight font-bold text-balance @min-[840px]:text-[clamp(1.5rem,2vw,1.875rem)]">
            {t(`reach.${chosen}.title`)}
          </h3>
          <p className="mt-2.5 leading-relaxed text-text @min-[840px]:min-h-[78px]">
            {t(`reach.${chosen}.text`)}
          </p>
          <dl className="mt-3.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5">
            <dt className="text-on-panel-soft">{t("reach.wave")}</dt>
            <dd className="font-bold">{t(`reach.${chosen}.wave`)}</dd>
            <dt className="text-on-panel-soft">{t("reach.distance")}</dt>
            <dd className="font-bold @min-[840px]:min-h-12">
              {t(`reach.${chosen}.distance`)}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  );
}

function Mark({ reception }: { reception: Reception }) {
  const { icon: Icon, color } = receptions[reception];
  return (
    <Icon
      size={18}
      strokeWidth={2.4}
      aria-hidden="true"
      className={`mt-px flex-none ${color}`}
    />
  );
}
