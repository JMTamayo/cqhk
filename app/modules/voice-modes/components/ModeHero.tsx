import { useId } from "react";
import { useTranslation } from "react-i18next";
import { useRemembered } from "~/features/memory/useRemembered";
import { drawHero } from "../drawings/hero";
import { type Mode, modes } from "../signal";
import { Scene } from "./Scene";

const selected: Record<Mode, string> = {
  am: "border-accent-on-primary bg-accent-on-primary",
  fm: "border-[#b78aff] bg-[#b78aff]",
  digital: "border-sky-on-primary bg-sky-on-primary",
};

/** The opening: one voice crossing the air in the mode the visitor picks. */
export function ModeHero() {
  const { t } = useTranslation("voice-modes");
  const id = useId();
  const [mode, setMode] = useRemembered<Mode>("voice-modes.mode", "am", {
    valid: (value) => modes.includes(value),
  });
  const labels = {
    voice: t("hero.voice"),
    air: t("hero.air"),
    output: t("hero.output"),
  };

  return (
    <section
      aria-labelledby={id}
      className="flex flex-col gap-5 bg-primary p-5 text-on-primary sm:p-[clamp(1.75rem,3vw,3rem)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <h2
          id={id}
          className="text-[clamp(1.375rem,2.2vw,1.875rem)] leading-tight font-bold"
        >
          {t("hero.title")}
        </h2>
        {/* biome-ignore lint/a11y/useSemanticElements: a row of buttons, not form fields */}
        <div role="group" aria-label={t("hero.mode")} className="flex pl-px">
          {modes.map((each) => (
            <button
              key={each}
              type="button"
              aria-pressed={each === mode}
              onClick={() => setMode(each)}
              className={`-ml-px min-h-12 border px-[clamp(1rem,3vw,1.75rem)] text-base font-bold focus-visible:relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-primary ${
                each === mode
                  ? `text-[#181f2c] ${selected[each]}`
                  : "border-on-primary/30 hover:border-on-primary/60 hover:bg-on-primary/10"
              }`}
            >
              {t(`modes.${each}`)}
            </button>
          ))}
        </div>
      </div>
      <Scene
        label={t("hero.drawing")}
        height="h-[190px] md:h-[250px]"
        draw={(pen, time) => drawHero(pen, time, mode, labels)}
      />
      <p
        aria-live="polite"
        className="min-h-[3.2em] max-w-3xl text-[17px] leading-relaxed"
      >
        {t(`hero.text.${mode}`)}
      </p>
    </section>
  );
}
