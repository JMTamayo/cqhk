import { useTranslation } from "react-i18next";
import { moduleAccent } from "~/features/modules/accent";
import { useLocale } from "~/i18n/locale";
import { phoneticAlphabet } from "./alphabet";
import { PhoneticTile } from "./PhoneticTile";
import type { Speech } from "./useSpeech";

type Props = { used: Set<string>; speech: Speech };

/** The 26 letters. Tap one to hear it; letters in the visitor's text are marked. */
export function LetterGrid({ used, speech }: Props) {
  const { t } = useTranslation();
  const locale = useLocale();

  return (
    <section aria-labelledby="letters-title" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2
          id="letters-title"
          className="text-[22px] font-extrabold text-heading sm:text-[26px]"
        >
          {t("phoneticAlphabet.lettersTitle")}
        </h2>
        <p className="text-sm text-muted">
          {t(
            speech.supported
              ? "phoneticAlphabet.lettersHint"
              : "phoneticAlphabet.lettersHintSilent",
          )}
        </p>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2 sm:grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))]">
        {phoneticAlphabet.map(({ letter, word, pronunciation }) => {
          const id = `letter-${letter}`;
          const marked = used.has(letter);
          return (
            <li key={letter}>
              <PhoneticTile
                symbol={letter}
                word={word}
                detail={pronunciation[locale]}
                label={`${letter}, ${word}${marked ? `, ${t("phoneticAlphabet.inYourText")}` : ""}`}
                symbolClass={moduleAccent(1).text}
                marked={marked}
                active={speech.current === id}
                onPlay={
                  speech.supported
                    ? () => speech.play([{ id, word }])
                    : undefined
                }
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
