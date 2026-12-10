import { useTranslation } from "react-i18next";
import { useLocale } from "~/i18n/locale";
import { phoneticNumbers } from "./alphabet";
import { PhoneticTile } from "./PhoneticTile";
import type { Speech } from "./useSpeech";

type Props = { used: Set<string>; speech: Speech };

/** Digits in the page language, with the ITU pronunciation underneath. */
export function NumberGrid({ used, speech }: Props) {
  const { t } = useTranslation();
  const locale = useLocale();

  return (
    <section aria-labelledby="numbers-title" className="flex flex-col gap-4">
      <div className="flex max-w-3xl flex-col gap-1.5">
        <h2
          id="numbers-title"
          className="text-[22px] font-extrabold text-heading sm:text-[26px]"
        >
          {t("phoneticAlphabet.numbersTitle")}
        </h2>
        <p className="text-sm leading-relaxed text-muted">
          {t("phoneticAlphabet.numbersHint")}
        </p>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2 sm:grid-cols-[repeat(auto-fill,minmax(8rem,1fr))]">
        {phoneticNumbers.map(({ digit, word, itu }) => {
          const id = `digit-${digit}`;
          const marked = used.has(digit);
          return (
            <li key={digit}>
              <PhoneticTile
                symbol={digit}
                word={word[locale]}
                detail={`${t("phoneticAlphabet.itu")} · ${itu}`}
                label={`${digit}, ${word[locale]}${marked ? `, ${t("phoneticAlphabet.inYourText")}` : ""}`}
                symbolClass="text-heading"
                marked={marked}
                active={speech.current === id}
                onPlay={
                  speech.supported
                    ? () => speech.play([{ id, word: word[locale] }])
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
