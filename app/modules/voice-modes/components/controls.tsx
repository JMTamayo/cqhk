import { type ReactNode, useId } from "react";

const label = "text-sm font-bold text-muted-strong";

const focusRing =
  "focus-visible:relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** The bordered box that holds a lab's controls and drawings. */
export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 border border-border-strong bg-surface p-4 sm:p-6">
      {children}
    </div>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end gap-x-6 gap-y-3.5">{children}</div>
  );
}

type SliderProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** What each end means. */
  ends?: readonly [string, string];
};

export function Slider({
  label: text,
  value,
  onChange,
  min = 0,
  max = 100,
  ends,
}: SliderProps) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-[1_1_150px] flex-col">
      <label htmlFor={id} className={label}>
        {text}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        className={`h-9 w-full cursor-pointer accent-accent ${focusRing}`}
      />
      {ends && (
        <span className="flex justify-between text-[13px] text-muted">
          <span>{ends[0]}</span>
          <span>{ends[1]}</span>
        </span>
      )}
    </div>
  );
}

/** Classes of one button in a row of options. */
export function optionClass(selected: boolean): string {
  return [
    "-ml-px inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-bold whitespace-nowrap",
    focusRing,
    selected
      ? "border-accent bg-accent text-on-accent"
      : "border-border-strong bg-surface text-heading hover:bg-bg",
  ].join(" ");
}

export type Option<T> = { value: T; label: string };

type ChoiceProps<T> = {
  label: string;
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
};

/** A few options side by side, one of them selected. */
export function Choice<T extends string | number>({
  label: text,
  options,
  value,
  onChange,
}: ChoiceProps<T>) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <span id={id} className={label}>
        {text}
      </span>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset cannot be laid out in a row with its legend */}
      <div role="group" aria-labelledby={id} className="flex flex-wrap pl-px">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={optionClass(option.value === value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** A native drop-down, for longer lists. */
export function Select<T extends string>({
  label: text,
  options,
  value,
  onChange,
}: ChoiceProps<T>) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-[1_1_150px] flex-col gap-1.5">
      <label htmlFor={id} className={label}>
        {text}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => {
          const next = options.find((o) => o.value === event.target.value);
          if (next) onChange(next.value);
        }}
        className={`h-11 w-full cursor-pointer border border-border-strong bg-surface px-3 text-base text-heading ${focusRing}`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
