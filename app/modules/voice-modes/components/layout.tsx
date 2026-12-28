import { Pause, Play } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useCurrentSection } from "../useCurrentSection";
import { Stage, useStage } from "./Stage";

/** Clears the phone's top bar and the section links when jumping to a part. */
const anchor = "scroll-mt-32 md:scroll-mt-16";

const prose =
  "flex flex-col gap-3 text-base leading-relaxed text-text [&_strong]:text-heading";

/** The whole module: one clock for its animations and the blocks in a column. */
export function VoiceModes({ children }: { children: ReactNode }) {
  return (
    <Stage>
      <div className="not-prose flex flex-col gap-10 2xl:gap-14">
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

const sectionIds = sections.map(({ id }) => id);

/**
 * Links to each part, always in view, with the one being read marked, and the
 * switch that pauses every animation.
 */
export function SectionLinks() {
  const { t } = useTranslation("voice-modes");
  const { paused, togglePaused } = useStage();
  const current = useCurrentSection(sectionIds);
  const row = useRef<HTMLElement>(null);
  const PauseIcon = paused ? Play : Pause;

  // Where the links do not fit, as on phones, the row follows the reading.
  useEffect(() => {
    const nav = row.current;
    const link = nav?.querySelector<HTMLElement>(`[href="#${current}"]`);
    if (!nav) return;
    const middle = link
      ? link.offsetLeft + link.offsetWidth / 2 - nav.clientWidth / 2
      : 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    nav.scrollTo({ left: middle, behavior: still ? "auto" : "smooth" });
  }, [current]);

  return (
    <div className="sticky top-16 z-[4] flex items-center gap-x-4 border-b border-border-strong bg-bg md:top-0">
      <nav
        ref={row}
        aria-label={t("sections.label")}
        className="relative -mb-px -ml-2.5 flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]"
      >
        {sections.map(({ id, main }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={id === current ? "location" : undefined}
            className={`flex-none border-b-2 px-2.5 py-3 text-sm transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
              main ? "font-bold" : ""
            } ${
              id === current
                ? "border-accent text-accent-text"
                : `border-transparent ${main ? "text-heading" : "text-muted-strong"}`
            }`}
          >
            {t(`sections.${id}`)}
          </a>
        ))}
      </nav>
      <button
        type="button"
        onClick={togglePaused}
        className="grid min-h-11 min-w-11 flex-none place-items-center text-sm font-bold text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-accent"
      >
        <PauseIcon size={18} aria-hidden="true" className="md:hidden" />
        <span className="max-md:sr-only">
          {t(paused ? "sections.play" : "sections.pause")}
        </span>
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
