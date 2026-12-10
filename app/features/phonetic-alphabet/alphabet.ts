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

/** Spells text with the phonetic alphabet, e.g. "HK4" -> ["Hotel", "Kilo", "4"]. */
export function spell(text: string): string[] {
  return [...text.toUpperCase()]
    .filter((char) => char.trim() !== "")
    .map(
      (char) => phoneticAlphabet.find((l) => l.letter === char)?.word ?? char,
    );
}
