import { type ReactNode, useId } from "react";

/** The message of the card: its last words, in color, go on the second line. */
export type IntroTitle = { lead: string; rest?: string; accent: string };

type Props = {
  title: IntroTitle;
  accentClass: string;
  /** What goes under the title. */
  children?: ReactNode;
  /** The animation: beside the text, or above it on phones. */
  scene: ReactNode;
};

/**
 * The card that opens every page: a message, which is the page's title, and
 * an animation that shows it.
 */
export function IntroCard({ title, accentClass, children, scene }: Props) {
  const id = useId();
  return (
    <section
      aria-labelledby={id}
      className="not-prose flex flex-wrap items-center gap-x-10 gap-y-7 overflow-hidden border border-border bg-panel px-[clamp(1.5rem,3.6vw,5rem)] py-[clamp(2rem,3.4vw,4.5rem)] text-heading"
    >
      <div className="flex min-w-0 flex-[1_1_30rem] flex-col gap-6">
        <h1
          id={id}
          className="text-[clamp(2.5rem,4.6vw,6rem)] leading-[1.02] font-extrabold tracking-tight"
        >
          {title.lead} <br />
          {title.rest && `${title.rest} `}
          <span className={accentClass}>{title.accent}</span>
        </h1>
        {children}
      </div>
      <div className="max-w-[960px] min-w-0 flex-[1.3_1_320px] max-md:order-first">
        {scene}
      </div>
    </section>
  );
}

/** The sentence under the title of a card. */
export function IntroText({ children }: { children: ReactNode }) {
  return (
    <div className="-mt-2 max-w-[32rem] text-[17px] leading-relaxed text-text 2xl:text-lg [&_strong]:text-heading">
      {children}
    </div>
  );
}
