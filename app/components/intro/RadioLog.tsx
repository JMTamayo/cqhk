import { type CSSProperties, Fragment, type ReactNode } from "react";
import "./signal.css";

/** The box where a card writes what is said on the air. */
export function RadioLog({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border border-heading/20 px-4 py-3.5 font-mono text-[clamp(0.8125rem,0.95vw,1.125rem)] leading-normal">
      {children}
    </div>
  );
}

type LineProps = {
  /** Times the line: when it appears and when it goes. */
  className?: string;
  station: string;
  stationClass: string;
  children: ReactNode;
};

/** One transmission: who speaks and what is said. */
export function LogLine({
  className = "",
  station,
  stationClass,
  children,
}: LineProps) {
  return (
    <p className={`flex items-baseline gap-2.5 ${className}`}>
      <span className={`flex-none font-bold ${stationClass}`}>{station}</span>
      <span>{children}</span>
    </p>
  );
}

/** Text that is typed out, starting at a second of the loop. */
export function Typed({ text, at }: { text: string; at: number }) {
  return (
    <span
      className="signal-typed"
      style={
        { "--n": [...text].length, animationDelay: `${at}s` } as CSSProperties
      }
    >
      {text.split(" ").map((word, index) => (
        // The text is fixed, so the position of a word identifies it.
        // biome-ignore lint/suspicious/noArrayIndexKey: see above
        <Fragment key={index}>
          {index > 0 && " "}
          {/* Otherwise "X-ray" could be split at its hyphen. */}
          <span className="whitespace-nowrap">{word}</span>
        </Fragment>
      ))}
    </span>
  );
}
