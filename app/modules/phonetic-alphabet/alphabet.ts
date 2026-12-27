import type { Locale } from "~/i18n/config";

export type PhoneticLetter = {
  letter: string;
  /** ITU/ICAO spelling, identical in every language. */
  word: string;
  /** How a speaker of each language would read the word aloud. */
  pronunciation: Record<Locale, string>;
};

/** ITU/ICAO radiotelephony spelling alphabet. Stressed syllable in capitals. */
export const phoneticAlphabet: PhoneticLetter[] = [
  { letter: "A", word: "Alfa", pronunciation: { es: "ÁL-fa", en: "AL-fah" } },
  {
    letter: "B",
    word: "Bravo",
    pronunciation: { es: "BRÁ-vo", en: "BRAH-voh" },
  },
  {
    letter: "C",
    word: "Charlie",
    pronunciation: { es: "CHÁR-li", en: "CHAR-lee" },
  },
  {
    letter: "D",
    word: "Delta",
    pronunciation: { es: "DÉL-ta", en: "DELL-tah" },
  },
  { letter: "E", word: "Echo", pronunciation: { es: "É-co", en: "ECK-oh" } },
  {
    letter: "F",
    word: "Foxtrot",
    pronunciation: { es: "FÓX-trot", en: "FOKS-trot" },
  },
  { letter: "G", word: "Golf", pronunciation: { es: "GOLF", en: "GOLF" } },
  {
    letter: "H",
    word: "Hotel",
    pronunciation: { es: "jo-TÉL", en: "hoh-TELL" },
  },
  {
    letter: "I",
    word: "India",
    pronunciation: { es: "ÍN-dia", en: "IN-dee-ah" },
  },
  {
    letter: "J",
    word: "Juliett",
    pronunciation: { es: "YÚ-li-et", en: "JEW-lee-ett" },
  },
  { letter: "K", word: "Kilo", pronunciation: { es: "KÍ-lo", en: "KEY-loh" } },
  { letter: "L", word: "Lima", pronunciation: { es: "LÍ-ma", en: "LEE-mah" } },
  { letter: "M", word: "Mike", pronunciation: { es: "MÁIK", en: "MIKE" } },
  {
    letter: "N",
    word: "November",
    pronunciation: { es: "no-VÉM-ber", en: "no-VEM-ber" },
  },
  {
    letter: "O",
    word: "Oscar",
    pronunciation: { es: "ÓS-car", en: "OSS-cah" },
  },
  { letter: "P", word: "Papa", pronunciation: { es: "pa-PÁ", en: "pah-PAH" } },
  {
    letter: "Q",
    word: "Quebec",
    pronunciation: { es: "ke-BÉK", en: "keh-BECK" },
  },
  {
    letter: "R",
    word: "Romeo",
    pronunciation: { es: "RÓ-mio", en: "ROW-me-oh" },
  },
  {
    letter: "S",
    word: "Sierra",
    pronunciation: { es: "SIÉ-rra", en: "see-AIR-rah" },
  },
  {
    letter: "T",
    word: "Tango",
    pronunciation: { es: "TÁN-go", en: "TANG-go" },
  },
  {
    letter: "U",
    word: "Uniform",
    pronunciation: { es: "IÚ-ni-form", en: "YOU-nee-form" },
  },
  {
    letter: "V",
    word: "Victor",
    pronunciation: { es: "VÍC-tor", en: "VIK-tah" },
  },
  {
    letter: "W",
    word: "Whiskey",
    pronunciation: { es: "UÍS-ki", en: "WISS-key" },
  },
  {
    letter: "X",
    word: "X-ray",
    pronunciation: { es: "ÉKS-rei", en: "ECKS-ray" },
  },
  {
    letter: "Y",
    word: "Yankee",
    pronunciation: { es: "YÁN-ki", en: "YANG-key" },
  },
  { letter: "Z", word: "Zulu", pronunciation: { es: "ZÚ-lu", en: "ZOO-loo" } },
];

export type PhoneticNumber = {
  digit: string;
  /** How the digit is said in each language. */
  word: Record<Locale, string>;
  /** ITU pronunciation for international contacts. */
  itu: string;
};

/** Digits. Between Spanish-speaking stations they are said in Spanish. */
export const phoneticNumbers: PhoneticNumber[] = [
  { digit: "0", word: { es: "Cero", en: "Zero" }, itu: "ZE-RO" },
  { digit: "1", word: { es: "Uno", en: "One" }, itu: "WUN" },
  { digit: "2", word: { es: "Dos", en: "Two" }, itu: "TOO" },
  { digit: "3", word: { es: "Tres", en: "Three" }, itu: "TREE" },
  { digit: "4", word: { es: "Cuatro", en: "Four" }, itu: "FOW-er" },
  { digit: "5", word: { es: "Cinco", en: "Five" }, itu: "FIFE" },
  { digit: "6", word: { es: "Seis", en: "Six" }, itu: "SIX" },
  { digit: "7", word: { es: "Siete", en: "Seven" }, itu: "SEV-en" },
  { digit: "8", word: { es: "Ocho", en: "Eight" }, itu: "AIT" },
  { digit: "9", word: { es: "Nueve", en: "Nine" }, itu: "NIN-er" },
];

/** The stroke in portable call signs such as HK3XYZ/P. */
const slash: Record<Locale, { word: string; pronunciation: string }> = {
  es: { word: "Barra", pronunciation: "BÁ-rra" },
  en: { word: "Stroke", pronunciation: "STROKE" },
};

/** Longest text the speller accepts. */
export const maxSpellLength = 24;

export type SpelledToken =
  | {
      kind: "letter" | "digit" | "slash";
      char: string;
      word: string;
      pronunciation: string;
    }
  /** A character with no word, like Ñ. */
  | { kind: "unknown"; char: string }
  | { kind: "space" };

const letters = new Map(phoneticAlphabet.map((entry) => [entry.letter, entry]));
const digits = new Map(phoneticNumbers.map((entry) => [entry.digit, entry]));

/**
 * Spells text with the phonetic alphabet. Accents are dropped (Á -> A) but Ñ
 * is kept and reported as unknown; runs of spaces become one word break, and
 * anything else that cannot be said on the air is skipped.
 */
export function spellText(text: string, locale: Locale): SpelledToken[] {
  const tokens: SpelledToken[] = [];
  const upper = text
    .toUpperCase()
    // Pasted text may hold Ñ as N plus a tilde: join them first.
    .normalize("NFC")
    // Park Ñ on a private-use character so stripping accents keeps it.
    .replace(/Ñ/g, "\uE000")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\uE000/g, "Ñ");

  for (const char of upper) {
    const letter = letters.get(char);
    const digit = digits.get(char);
    if (letter) {
      tokens.push({
        kind: "letter",
        char,
        word: letter.word,
        pronunciation: letter.pronunciation[locale],
      });
    } else if (digit) {
      tokens.push({
        kind: "digit",
        char,
        word: digit.word[locale],
        pronunciation: digit.itu,
      });
    } else if (char === "/") {
      tokens.push({ kind: "slash", char, ...slash[locale] });
    } else if (char === "Ñ") {
      tokens.push({ kind: "unknown", char });
    } else if (/\s/.test(char) && tokens.length > 0) {
      if (tokens.at(-1)?.kind !== "space") tokens.push({ kind: "space" });
    }
  }
  if (tokens.at(-1)?.kind === "space") tokens.pop();
  return tokens;
}

/** The words to say on the air, with " / " between words of the text. */
export function onAirPhrase(tokens: SpelledToken[]): string {
  const parts: string[] = [];
  for (const token of tokens) {
    if (token.kind === "space") {
      if (parts.length > 0 && parts.at(-1) !== "/") parts.push("/");
    } else if (token.kind !== "unknown") {
      parts.push(token.word);
    }
  }
  if (parts.at(-1) === "/") parts.pop();
  return parts.join(" ");
}
