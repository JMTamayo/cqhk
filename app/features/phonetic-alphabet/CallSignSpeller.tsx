import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { spell } from "./alphabet";

type Props = { initialCallSign?: string };

const allowed = /[^A-Z0-9]/g;

/** Type a call sign and see it spelled with the phonetic alphabet. */
export function CallSignSpeller({ initialCallSign = "HK4ABC" }: Props) {
  const { t } = useTranslation();
  const id = useId();
  const [callSign, setCallSign] = useState(initialCallSign);
  const chars = [...callSign];
  const words = spell(callSign);

  return (
    <div className="not-prose my-6 grid gap-6 border border-border bg-surface p-6 sm:grid-cols-2 sm:p-8">
      <div>
        <label htmlFor={id} className="text-sm font-bold text-heading">
          {t("speller.label")}
        </label>
        <input
          id={id}
          value={callSign}
          onChange={(event) =>
            setCallSign(event.target.value.toUpperCase().replace(allowed, ""))
          }
          maxLength={10}
          autoComplete="off"
          spellCheck={false}
          aria-describedby={`${id}-hint`}
          className="mt-2 h-13 w-full border-2 border-border-strong bg-bg px-4 font-mono text-2xl font-bold tracking-[0.2em] text-heading focus:border-accent focus:outline-none"
        />
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted">
          {t("speller.hint")}
        </p>
      </div>
      <output
        htmlFor={id}
        aria-live="polite"
        className="flex min-h-36 flex-wrap content-start gap-2.5 border border-border bg-bg p-4"
      >
        {chars.length === 0 ? (
          <span className="text-sm text-muted">{t("speller.empty")}</span>
        ) : (
          chars.map((char, index) => (
            <span
              // Same letter can repeat; position is the identity here.
              // biome-ignore lint/suspicious/noArrayIndexKey: see above.
              key={index}
              className="flex min-w-16 flex-col items-center border border-border bg-surface px-3 py-2"
            >
              <span className="font-mono text-xl font-bold text-accent-text">
                {char}
              </span>
              <span className="text-[13px] font-semibold text-heading">
                {words[index] === char ? " " : words[index]}
              </span>
            </span>
          ))
        )}
      </output>
    </div>
  );
}
