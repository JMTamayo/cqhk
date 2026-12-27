import { Check, Copy, Square, Volume2, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { maxSpellLength, type SpelledToken } from "../alphabet";
import type { Speech } from "../useSpeech";

type Props = {
  text: string;
  onTextChange: (text: string) => void;
  tokens: SpelledToken[];
  phrase: string;
  speech: Speech;
};

const tokenId = (index: number) => `token-${index}`;

const ghostButton =
  "inline-flex h-11 items-center gap-2 border px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-primary";

/**
 * Type any word or call sign and see it spelled, tile by tile, with the
 * phrase to say on the air. Listening lights up each tile as it is read.
 */
export function Speller({ text, onTextChange, tokens, phrase, speech }: Props) {
  const { t } = useTranslation("phonetic-alphabet");
  const id = useId();
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef<number | undefined>(undefined);
  const speaking = speech.current?.startsWith("token-") ?? false;

  useEffect(() => () => window.clearTimeout(copiedTimer.current), []);

  // A new text makes the "copied" mark stale.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on text change
  useEffect(() => setCopied(false), [text]);

  const listen = () => {
    if (speaking) return speech.stop();
    speech.play(
      tokens.flatMap((token, index) =>
        token.kind === "space" || token.kind === "unknown"
          ? []
          : [{ id: tokenId(index), word: token.word }],
      ),
    );
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(phrase);
      setCopied(true);
      window.clearTimeout(copiedTimer.current);
      copiedTimer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked (permissions, insecure context): nothing to undo.
    }
  };

  return (
    <section
      aria-labelledby={`${id}-label`}
      className="flex flex-col gap-6 bg-primary p-5 text-on-primary sm:gap-7 sm:p-[clamp(1.75rem,3vw,3.5rem)]"
    >
      <div className="flex flex-col gap-3">
        <label
          id={`${id}-label`}
          htmlFor={id}
          className="font-mono text-[11px] font-bold tracking-[0.15em] text-accent-on-primary uppercase"
        >
          {t("speller.label")}
        </label>
        <div className="flex items-center gap-2 border-2 border-accent-on-primary bg-on-primary/5 pr-1 pl-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent-on-primary sm:pl-5">
          <input
            id={id}
            value={text}
            onChange={(event) =>
              onTextChange(event.target.value.slice(0, maxSpellLength))
            }
            maxLength={maxSpellLength}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder={t("speller.placeholder")}
            className="h-14 min-w-0 flex-1 bg-transparent font-mono text-[28px] font-bold tracking-[0.15em] text-on-primary uppercase outline-none placeholder:tracking-normal placeholder:text-on-primary-soft placeholder:normal-case sm:h-20 sm:text-[clamp(2rem,3.2vw,3.5rem)]"
          />
          {text && (
            <button
              type="button"
              onClick={() => onTextChange("")}
              aria-label={t("speller.clear")}
              title={t("speller.clear")}
              className="grid size-10 flex-none place-items-center text-on-primary-soft hover:bg-on-primary/10 hover:text-on-primary focus-visible:outline-2 focus-visible:outline-accent-on-primary"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      {tokens.length === 0 ? (
        <p className="text-[15px] text-on-primary-soft">{t("speller.empty")}</p>
      ) : (
        <>
          <ol
            aria-label={t("speller.result")}
            className="grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-2 sm:grid-cols-[repeat(auto-fill,minmax(8rem,1fr))]"
          >
            {tokens.map((token, index) => (
              <TokenTile
                // Tokens have no identity of their own; position is it.
                key={tokenId(index)}
                token={token}
                active={speech.current === tokenId(index)}
              />
            ))}
          </ol>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-on-primary/20 pt-5">
            <div className="min-w-0 flex-[1_1_20rem]">
              <p className="font-mono text-[11px] font-bold tracking-[0.15em] text-on-primary-soft uppercase">
                {t("speller.onAir")}
              </p>
              <output
                htmlFor={id}
                aria-live="polite"
                className="mt-2 block text-base leading-normal font-semibold sm:text-lg"
              >
                {phrase}
              </output>
            </div>
            <div className="flex flex-wrap gap-2">
              {speech.supported && (
                <button
                  type="button"
                  onClick={listen}
                  aria-pressed={speaking}
                  className={`${ghostButton} border-accent-on-primary bg-accent-on-primary text-primary hover:brightness-110`}
                >
                  {speaking ? <Square size={16} /> : <Volume2 size={16} />}
                  {t(speaking ? "speller.stop" : "speller.listen")}
                </button>
              )}
              <button
                type="button"
                onClick={copy}
                className={`${ghostButton} border-on-primary/30 text-on-primary hover:border-on-primary/60 hover:bg-on-primary/10`}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {t(copied ? "speller.copied" : "speller.copy")}
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

function TokenTile({
  token,
  active,
}: {
  token: SpelledToken;
  active: boolean;
}) {
  const { t } = useTranslation("phonetic-alphabet");

  if (token.kind === "space") {
    return (
      <li
        aria-hidden="true"
        className="mx-3 min-h-6 w-0 border-l-2 border-dashed border-on-primary/30"
      />
    );
  }

  const unknown = token.kind === "unknown";
  return (
    <li
      className={`flex flex-col gap-2 border p-3.5 transition-colors ${
        active
          ? "border-accent-on-primary bg-accent-on-primary text-primary"
          : "border-on-primary/20"
      } ${unknown ? "border-dashed" : ""}`}
    >
      <span
        className={`font-mono text-[26px] leading-none font-bold sm:text-[32px] ${
          active || token.kind !== "letter" ? "" : "text-accent-on-primary"
        }`}
      >
        {token.char}
      </span>
      <span className="text-[15px] leading-tight font-bold sm:text-[17px]">
        {unknown ? t("speller.unknownWord") : token.word}
      </span>
      <span
        className={`font-mono text-[11px] tracking-wide ${active ? "" : "text-on-primary-soft"}`}
      >
        {unknown ? t("speller.unknown") : token.pronunciation}
      </span>
    </li>
  );
}
