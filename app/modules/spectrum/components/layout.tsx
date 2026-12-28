import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from "react";
import type { TalkRange } from "../bands";

type Chosen = {
  /** The range shown under "how far your signal goes". */
  range: TalkRange;
  setRange: (range: TalkRange) => void;
};

const ChosenContext = createContext<Chosen | null>(null);

/** The opening card and the section about the signal share the chosen range. */
export function useChosenRange(): Chosen {
  const chosen = useContext(ChosenContext);
  if (!chosen) throw new Error("useChosenRange needs a <Spectrum> around it");
  return chosen;
}

/** The whole module, with its parts in a column. */
export function Spectrum({ children }: { children: ReactNode }) {
  const [range, setRange] = useState<TalkRange>("hf");
  const chosen = useMemo(() => ({ range, setRange }), [range]);
  return (
    <ChosenContext value={chosen}>
      <div className="not-prose flex flex-col gap-12 md:gap-16">{children}</div>
    </ChosenContext>
  );
}

/** A part of the page under its heading. */
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="flex scroll-mt-20 flex-col gap-6 md:scroll-mt-6"
    >
      <h2
        id={`${id}-title`}
        className="-mb-4 text-[clamp(1.625rem,2.6vw,2.25rem)] leading-tight font-bold text-heading"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

const links = "[&_a]:text-accent-text [&_a]:underline";

/** What the section is about, before its interactive part. */
export function Lead({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-[45rem] text-[17px] leading-relaxed [&_strong]:text-heading">
      {children}
    </div>
  );
}

/** What to keep in mind, after the interactive part. */
export function Note({ children }: { children: ReactNode }) {
  return (
    <div
      className={`flex max-w-3xl flex-col gap-4 text-[15px] leading-relaxed text-muted ${links}`}
    >
      {children}
    </div>
  );
}

/** The panel that holds the interactive part of a section. */
export const panel =
  "border border-border bg-panel leading-normal text-heading";

/** The source of the data, inside a panel. */
export function Source({ children }: { children: ReactNode }) {
  return (
    <div
      className={`max-w-[42.5rem] flex-[1_1_260px] text-sm text-on-panel-soft ${links}`}
    >
      {children}
    </div>
  );
}
