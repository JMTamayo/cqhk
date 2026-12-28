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
  /** Gives the animation the whole width, under the title and the text. */
  wide?: boolean;
};

const card =
  "not-prose overflow-hidden border border-border bg-panel text-heading";

/**
 * The card that opens every page: a message, which is the page's title, and
 * an animation that shows it.
 */
export function IntroCard({
  title,
  accentClass,
  children,
  scene,
  wide = false,
}: Props) {
  const id = useId();
  const heading = (
    <h1
      id={id}
      className={`leading-[1.02] font-extrabold tracking-tight ${wide ? "text-[clamp(2.5rem,5.4vw,6rem)]" : "text-[clamp(2.5rem,4.6vw,6rem)]"}`}
    >
      {title.lead} <br />
      {title.rest && `${title.rest} `}
      <span className={accentClass}>{title.accent}</span>
    </h1>
  );

  if (wide) {
    return (
      <section aria-labelledby={id} className={card}>
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 px-[clamp(1.75rem,3vw,3rem)] pt-[clamp(2rem,3.4vw,4rem)] pb-6">
          {heading}
          <div className="max-w-[440px] flex-[1_1_300px]">{children}</div>
        </div>
        {scene}
      </section>
    );
  }
  return (
    <section
      aria-labelledby={id}
      className={`${card} flex flex-wrap items-center gap-x-10 gap-y-7 px-[clamp(1.5rem,3.6vw,5rem)] py-[clamp(2rem,3.4vw,4.5rem)]`}
    >
      <div className="flex min-w-0 flex-[1_1_30rem] flex-col gap-6">
        {heading}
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
