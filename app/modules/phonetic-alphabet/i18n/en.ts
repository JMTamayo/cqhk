import type { Widen } from "../../../i18n/types";
import type { es } from "./es";

export const en = {
  intro: {
    lead: "Spell without",
    accent: "confusion",
    ask: "Say again your call sign, please. Over.",
    over: "Over.",
  },
  lettersTitle: "The 26 letters",
  lettersHint: "Tap a letter to hear it. Letters in your word are marked.",
  lettersHintSilent: "Letters in your word are marked.",
  numbersTitle: "Numbers",
  numbersHint:
    "Between Spanish-speaking stations numbers are said in Spanish. In international contacts, use the ITU pronunciation shown under each one.",
  itu: "ITU",
  inYourText: "in your word",
  speller: {
    label: "Spell a word or a call sign",
    placeholder: "Type here",
    clear: "Clear",
    result: "Spelled",
    empty:
      "Type your name, your city or your call sign to see how it is said on the radio.",
    onAir: "Say it on the air",
    listen: "Listen",
    stop: "Stop",
    copy: "Copy",
    copied: "Copied",
    unknownWord: "Eñe",
    unknown: "not in the alphabet",
  },
} satisfies Widen<typeof es>;
