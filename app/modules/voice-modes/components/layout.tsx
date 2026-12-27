import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Stage, useStage } from "./Stage";

/** Clears the phone's top bar and the section links when jumping to a part. */
const anchor = "scroll-mt-20 md:scroll-mt-16";

const prose =
  "flex flex-col gap-3 text-base leading-relaxed text-text [&_strong]:text-heading";

/** The whole module: one clock for its animations and the blocks in a column. */
export function VoiceModes({ children }: { children: ReactNode }) {
  return (
    <Stage>
      <div className="not-prose mt-8 flex flex-col gap-10 2xl:gap-14">
        {children}
      </div>
    </Stage>
  );
}

const sections = [
  { id: "analog", main: true },
  { id: "am", main: false },
  { id: "fm", main: false },
  { id: "widths", main: false },
  { id: "tones", main: false },
  { id: "digital", main: true },
  { id: "bits", main: false },
  { id: "dmr", main: false },
  { id: "compare", main: true },
] as const;

/** Links to each part and the switch that pauses every animation. */
export function SectionLinks() {
  const { t } = useTranslation("voice-modes");
  const { paused, togglePaused } = useStage();
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-border-strong bg-bg md:sticky md:top-0 md:z-[4]">
      <nav
        aria-label={t("sections.label")}
        className="-ml-2.5 flex min-w-0 flex-[1_1_300px] overflow-x-auto"
      >
        {sections.map(({ id, main }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`flex-none px-2.5 py-3 text-sm hover:text-accent-text focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
              main ? "font-bold text-heading" : "text-muted-strong"
            }`}
          >
            {t(`sections.${id}`)}
          </a>
        ))}
      </nav>
      <button
        type="button"
        onClick={togglePaused}
        className="min-h-11 text-sm font-bold text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-accent"
      >
        {t(paused ? "sections.play" : "sections.pause")}
      </button>
    </div>
  );
}

const partColors = {
  orange: "border-t-orange bg-orange-soft",
  accent: "border-t-accent bg-accent-soft",
};

/** Heading of one of the two halves of the module. */
export function Part({
  id,
  title,
  color,
  children,
}: {
  id: string;
  title: string;
  color: keyof typeof partColors;
  children: ReactNode;
}) {
  return (
    <header
      id={id}
      className={`mt-4 flex flex-col gap-2 border-t-[3px] p-5 sm:p-8 ${anchor} ${partColors[color]}`}
    >
      <h2 className="text-[clamp(1.625rem,2.6vw,2.25rem)] leading-tight font-bold text-heading">
        {title}
      </h2>
      <div className={`max-w-3xl ${prose}`}>{children}</div>
    </header>
  );
}

/** An explanation beside the lab that shows it; stacked on small screens. */
export function Topic({
  id,
  title,
  lab,
  children,
}: {
  id: string;
  title: string;
  lab: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`flex flex-wrap items-start gap-x-10 gap-y-5 ${anchor}`}
    >
      <div className={`min-w-0 flex-[1_1_280px] ${prose}`}>
        <h3
          id={`${id}-title`}
          className="text-2xl leading-tight font-bold text-heading"
        >
          {title}
        </h3>
        {children}
      </div>
      <div className="min-w-0 flex-[2.4_1_460px]">{lab}</div>
    </section>
  );
}

/** A full-width block: title and explanation, then its content. */
export function Block({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`mt-4 flex flex-col gap-6 ${anchor}`}
    >
      <div className={`max-w-3xl ${prose}`}>
        <h2
          id={`${id}-title`}
          className="text-[clamp(1.625rem,2.6vw,2.25rem)] leading-tight font-bold text-heading"
        >
          {title}
        </h2>
        <p>{intro}</p>
      </div>
      {children}
    </section>
  );
}
