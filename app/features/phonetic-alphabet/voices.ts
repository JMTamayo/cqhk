import type { Locale } from "~/i18n/config";

/**
 * Preferred voice regions per page language, best first. For Spanish, a
 * Colombian voice, then any Latin American one; Spain only as a last resort.
 * Matched against the start of SpeechSynthesisVoice.lang (e.g. "es-MX").
 */
const regions: Record<Locale, string[]> = {
  es: ["es-CO", "es-419", "es-US", "es-MX", "es-", "es-ES", "es"],
  en: ["en-US", "en-", "en"],
};

/** Character and effect voices some systems ship (macOS mostly). */
const novelty =
  /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|grandma|grandpa|jester|junior|organ|ralph|rocko|superstar|trinoids|whisper|wobble|zarvox)\b/i;

/** Older synthetic voices (macOS "Eloquence" set): used only if nothing else. */
const basic = /^(eddy|flo|reed|sandy|shelley)\b/i;

/** Hints of a higher-quality voice: neural, online or downloaded variants. */
const quality = /natural|neural|online|premium|enhanced|google/i;

function regionRank(lang: string, locale: Locale): number {
  const tag = lang.replace("_", "-");
  const list = regions[locale];
  return list.findIndex((prefix, index) =>
    prefix.endsWith("-")
      ? // "es-": any other region, except those ranked explicitly after it.
        tag.startsWith(prefix) && !list.slice(index + 1).includes(tag)
      : tag === prefix || tag.startsWith(`${prefix}-`),
  );
}

/**
 * Picks the most natural voice for the page language among the ones the
 * device has, or undefined to let the browser choose.
 */
export function pickVoice(
  voices: SpeechSynthesisVoice[],
  locale: Locale,
): SpeechSynthesisVoice | undefined {
  return voices
    .map((voice) => ({
      voice,
      region: regionRank(voice.lang, locale),
      novelty: novelty.test(voice.name) ? 2 : basic.test(voice.name) ? 1 : 0,
      quality: quality.test(voice.name) ? 1 : 0,
    }))
    .filter(({ region }) => region !== -1)
    .sort(
      (a, b) =>
        a.novelty - b.novelty || a.region - b.region || b.quality - a.quality,
    )[0]?.voice;
}
