import { useMemo } from "react";
import { useRemembered } from "~/features/memory/useRemembered";
import { useLocale } from "~/i18n/locale";
import { maxSpellLength, onAirPhrase, spellText } from "../alphabet";
import { useSpeech } from "../useSpeech";
import { LetterGrid } from "./LetterGrid";
import { NumberGrid } from "./NumberGrid";
import { Speller } from "./Speller";

/**
 * The interactive part of the module: the speller, then the letters and the
 * numbers. They share the typed text (to mark its letters in the grids) and
 * one voice, so only one thing is read aloud at a time.
 */
export function PhoneticAlphabet({ initialText = "HK4ABC" }) {
  const locale = useLocale();
  const speech = useSpeech(locale);
  const [text, setText] = useRemembered("phonetic-alphabet.text", initialText, {
    valid: (value) => value.length <= maxSpellLength,
  });
  const tokens = useMemo(() => spellText(text, locale), [text, locale]);
  const used = useMemo(
    () =>
      new Set(
        tokens.flatMap((token) =>
          token.kind === "letter" || token.kind === "digit" ? [token.char] : [],
        ),
      ),
    [tokens],
  );

  return (
    <div className="not-prose my-10 flex flex-col gap-10 2xl:gap-12">
      <Speller
        text={text}
        onTextChange={(value) => {
          speech.stop();
          setText(value);
        }}
        tokens={tokens}
        phrase={onAirPhrase(tokens)}
        speech={speech}
      />
      <LetterGrid used={used} speech={speech} />
      <NumberGrid used={used} speech={speech} />
    </div>
  );
}
