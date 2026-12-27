import { Play, Square } from "lucide-react";
import { useId } from "react";
import { useTranslation } from "react-i18next";
import { between, useRemembered } from "~/features/memory/useRemembered";
import { drawRange, drawReception } from "../drawings/compare";
import { type Mode, modes, reception } from "../signal";
import { useModeSound } from "../sound/useModeSound";
import { Card, optionClass, Row, Slider } from "./controls";
import { Scene } from "./Scene";

const cardBorder: Record<Mode, string> = {
  am: "border-t-orange",
  fm: "border-t-purple",
  digital: "border-t-accent",
};

/** The three modes at the same distance, to see and to hear. */
export function CompareLab() {
  const { t } = useTranslation("voice-modes");
  const id = useId();
  const [distance, setDistance] = useRemembered<number>(
    "voice-modes.distance",
    62,
    {
      valid: between(0, 100),
    },
  );
  const { playing, toggle } = useModeSound(distance);
  const stateOf = (mode: Mode) =>
    t(`compare.${mode}.${reception(mode, distance)}`);
  const labels = {
    sender: t("compare.sender"),
    receiver: t("compare.receiver"),
  };

  return (
    <>
      <Card>
        <Row>
          <Slider
            label={t("compare.distance")}
            value={distance}
            onChange={setDistance}
            ends={[t("compare.near"), t("compare.far")]}
          />
          <div className="flex flex-col gap-1.5">
            <span id={id} className="text-sm font-bold text-muted-strong">
              {t("compare.listen")}
            </span>
            {/* biome-ignore lint/a11y/useSemanticElements: a row of buttons, not form fields */}
            <div
              role="group"
              aria-labelledby={id}
              className="flex flex-wrap pl-px"
            >
              {modes.map((mode) => {
                const Icon = mode === playing ? Square : Play;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={mode === playing}
                    aria-label={`${t("compare.listen")}: ${t(`modes.${mode}`)}`}
                    onClick={() => toggle(mode)}
                    className={optionClass(mode === playing)}
                  >
                    <Icon size={14} fill="currentColor" />
                    {t(`modes.${mode}`)}
                  </button>
                );
              })}
            </div>
          </div>
        </Row>
        <p aria-live="polite" className="text-sm leading-relaxed text-muted">
          {!playing && t("compare.idle")}
          {playing && (
            <>
              {t("compare.playing")}{" "}
              <strong className="text-heading">{t(`modes.${playing}`)}</strong>:{" "}
              {stateOf(playing).toLowerCase()}. {t("compare.playingHint")}
            </>
          )}
        </p>
        <Scene
          label={t("compare.rangeDrawing")}
          height="h-30"
          draw={(pen, time) => drawRange(pen, time, distance, labels)}
        />
        {modes.map((mode) => (
          <div key={mode} className="flex flex-col gap-1.5">
            <p className="flex flex-wrap justify-between gap-x-4 text-[15px]">
              <strong className="text-heading">{t(`modes.${mode}`)}</strong>
              <span className="text-muted-strong">{stateOf(mode)}</span>
            </p>
            <Scene
              label={t("compare.voiceDrawing", { mode: t(`modes.${mode}`) })}
              height="h-18"
              draw={(pen, time) => drawReception(pen, time, mode, distance)}
            />
          </div>
        ))}
      </Card>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
        {modes.map((mode) => (
          <article
            key={mode}
            className={`flex flex-col gap-3.5 border border-t-[3px] border-border-strong bg-surface p-5 ${cardBorder[mode]}`}
          >
            <h3 className="text-[22px] font-bold text-heading">
              {t(`modes.${mode}`)}
            </h3>
            <dl className="flex flex-col gap-3 text-[15px] leading-normal">
              {(["changes", "good", "bad", "where"] as const).map((row) => (
                <div key={row}>
                  <dt className="text-[13px] text-muted">
                    {t(`summary.${row}`)}
                  </dt>
                  <dd>{t(`summary.${mode}.${row}`)}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}
