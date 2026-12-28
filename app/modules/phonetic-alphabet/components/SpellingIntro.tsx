import type { CSSProperties, ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { IntroCard, IntroText } from "~/components/intro/IntroCard";
import { LogLine, RadioLog, Typed } from "~/components/intro/RadioLog";
import {
  antennas,
  Handheld,
  Pulse,
  Ring,
  SignalPath,
} from "~/components/intro/signal";
import { useLocale } from "~/i18n/locale";
import { spellText } from "../alphabet";
import "./spelling-intro.css";

/** Without repeated letters: each one is the key of its tile. */
const callSign = "HK4ABC";

/** From one antenna to the other, waving over the letters. */
const path = `M${Array.from({ length: 181 }, (_, step) => {
  const way = step / 180;
  const arch = Math.sin(Math.PI * way);
  const wave = 7 * Math.sin(26 * Math.PI * way) * arch ** 0.6;
  return `${(52 + 536 * way).toFixed(1)} ${(90 - 22 * arch + wave).toFixed(1)}`;
}).join(" L")}`;

type Spelled = { char: string; word: string };

/**
 * Opens the module: a station asks for a call sign and the other one spells
 * it, while each letter lights up with its word. The numbers are seconds of
 * the loop; spelling-intro.css times the rest.
 */
export function SpellingIntro({ children }: { children: ReactNode }) {
  const { t } = useTranslation("phonetic-alphabet");
  const locale = useLocale();
  const spelled = spellText(callSign, locale).flatMap((token) =>
    "word" in token ? [{ char: token.char, word: token.word }] : [],
  );
  const said = spelled.map(({ word }, index) =>
    index === spelled.length - 1 ? `${word}.` : word,
  );

  return (
    <div className="spelling not-prose">
      <IntroCard
        title={{ lead: t("intro.lead"), accent: t("intro.accent") }}
        accentClass="text-orange"
        scene={<SpellingScene spelled={spelled} />}
      >
        <IntroText>{children}</IntroText>
        <RadioLog>
          <LogLine
            className="spelling-ask-line"
            station="HK3XYZ"
            stationClass="text-accent-text"
          >
            <Typed text={t("intro.ask")} at={0.4} />
          </LogLine>
          <LogLine
            className="spelling-answer-line"
            station={callSign}
            stationClass="text-orange-text"
          >
            {[...said, t("intro.over")].map((word, index) => (
              <span key={word}>
                {index > 0 && " "}
                <span
                  className="signal-word"
                  style={{ "--i": index } as CSSProperties}
                >
                  {word}
                </span>
              </span>
            ))}
          </LogLine>
        </RadioLog>
      </IntroCard>
    </div>
  );
}

/** Two radios with the call sign between them (decorative). */
function SpellingScene({ spelled }: { spelled: Spelled[] }) {
  return (
    <svg
      viewBox="0 48 640 206"
      aria-hidden="true"
      className="h-auto w-full overflow-visible"
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <SignalPath d={path} />
        <Handheld
          side="left"
          screens={[
            { className: "spelling-ask-heard", color: "accent" },
            { className: "spelling-answer-sent", color: "orange" },
          ]}
        />
        <Handheld
          side="right"
          screens={[
            { className: "spelling-ask-sent", color: "accent" },
            { className: "spelling-answer-heard", color: "orange" },
          ]}
        />
        {spelled.map(({ char, word }, index) => (
          <LetterTile
            key={char}
            char={char}
            word={word}
            index={index}
            last={index === spelled.length - 1}
          />
        ))}
        <Ring {...antennas.right} color="accent" at={0.5} />
        <Pulse d={path} color="accent" at={0.9} back />
        <Ring {...antennas.left} color="accent" at={2.9} />
        <Ring {...antennas.left} color="orange" at={5} />
        <Pulse d={path} color="orange" at={5.1} />
        <Pulse d={path} color="orange" at={7.4} />
        <Pulse d={path} color="orange" at={9.7} />
        <Ring {...antennas.right} color="orange" at={11.7} />
      </g>
    </svg>
  );
}

type TileProps = Spelled & { index: number; last: boolean };

/** A letter, dim until its word is said. */
function LetterTile({ char, word, index, last }: TileProps) {
  const x = 138 + index * 62;
  const middle = x + 27;
  const tile = { x, y: 142, width: 54, height: 60, strokeWidth: 2 };
  const letter = {
    x: middle,
    y: 184,
    textAnchor: "middle",
    fontSize: 34,
  } as const;
  return (
    <g
      style={
        { "--i": index, "--until": last ? 99 : index + 1 } as CSSProperties
      }
    >
      <g opacity=".3">
        <rect className="stroke-heading" {...tile} />
        <text className="fill-heading font-mono font-bold" {...letter}>
          {char}
        </text>
      </g>
      <g className="spelling-letter">
        <rect className="fill-panel stroke-orange" {...tile} />
        <text className="fill-orange-text font-mono font-bold" {...letter}>
          {char}
        </text>
      </g>
      <text
        className="spelling-word fill-heading font-bold"
        x={middle}
        y={233}
        textAnchor="middle"
        fontSize={24}
      >
        {word}
      </text>
    </g>
  );
}
