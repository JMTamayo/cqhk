import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { IntroCard, IntroText } from "~/components/intro/IntroCard";
import { LogLine, RadioLog } from "~/components/intro/RadioLog";
import { useRemembered } from "~/features/memory/useRemembered";
import { drawHero } from "../drawings/hero";
import { type Mode, modes } from "../signal";
import { Scene } from "./Scene";

const selected: Record<Mode, string> = {
  am: "border-orange-text bg-orange-text",
  fm: "border-purple bg-purple",
  digital: "border-accent bg-accent",
};

const texts: Record<Mode, string> = {
  am: "text-orange-text",
  fm: "text-purple-text",
  digital: "text-accent-text",
};

/** The opening: one voice crossing the air in the mode the visitor picks. */
export function ModeHero({ children }: { children: ReactNode }) {
  const { t } = useTranslation("voice-modes");
  const [mode, setMode] = useRemembered<Mode>("voice-modes.mode", "am", {
    valid: (value) => modes.includes(value),
  });

  return (
    <IntroCard
      title={{
        lead: t("hero.title.lead"),
        rest: t("hero.title.rest"),
        accent: t("hero.title.accent"),
      }}
      accentClass="text-purple"
      scene={
        <Scene
          label={t("hero.drawing")}
          height="h-[190px] md:h-[260px]"
          draw={(pen, time) => drawHero(pen, time, mode, t("hero.air"))}
        />
      }
    >
      <IntroText>{children}</IntroText>
      <div>
        {/* biome-ignore lint/a11y/useSemanticElements: a row of buttons, not form fields */}
        <div role="group" aria-label={t("hero.mode")} className="flex pl-px">
          {modes.map((each) => (
            <button
              key={each}
              type="button"
              aria-pressed={each === mode}
              onClick={() => setMode(each)}
              className={`-ml-px min-h-12 border px-[clamp(1rem,3vw,1.75rem)] text-base font-bold focus-visible:relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading ${
                each === mode
                  ? `text-on-accent ${selected[each]}`
                  : "border-heading/30 hover:border-heading/60 hover:bg-heading/10"
              }`}
            >
              {t(`modes.${each}`)}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="-mt-px">
          <RadioLog>
            <LogLine station={t(`modes.${mode}`)} stationClass={texts[mode]}>
              {t(`hero.text.${mode}`)}
            </LogLine>
          </RadioLog>
        </div>
      </div>
    </IntroCard>
  );
}
