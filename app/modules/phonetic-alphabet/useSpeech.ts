import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "~/i18n/config";
import { pickVoice } from "./voices";

const fallbackLang: Record<Locale, string> = { es: "es-CO", en: "en-US" };

export type SpeechItem = {
  /** Identifies what is being said, so the caller can highlight it. */
  id: string;
  word: string;
};

export type Speech = {
  /** False until hydration, and in browsers without speech synthesis. */
  supported: boolean;
  /** The id of the item being said right now, if any. */
  current: string | null;
  /** Says the items one after another, replacing anything already playing. */
  play: (items: SpeechItem[]) => void;
  stop: () => void;
};

/**
 * Reads words aloud with the device's own voices (Web Speech API), choosing
 * a Colombian or Latin American voice for Spanish when there is one.
 */
export function useSpeech(locale: Locale): Speech {
  const [supported, setSupported] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  // Bumped on every play/stop so callbacks from a cancelled run are ignored.
  const run = useRef(0);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);

  const [voice, setVoice] = useState<SpeechSynthesisVoice>();

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    setSupported(true);
    // Voices often load after the page: pick again when the list changes.
    const choose = () =>
      setVoice(pickVoice(window.speechSynthesis.getVoices(), locale));
    choose();
    window.speechSynthesis.addEventListener("voiceschanged", choose);
    return () =>
      window.speechSynthesis.removeEventListener("voiceschanged", choose);
  }, [locale]);

  const stop = useCallback(() => {
    run.current += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setCurrent(null);
  }, []);

  // Silence on language change and when leaving the page.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on locale change
  useEffect(() => stop, [locale, stop]);

  const play = useCallback(
    (items: SpeechItem[]) => {
      stop();
      if (!("speechSynthesis" in window) || items.length === 0) return;
      const synth = window.speechSynthesis;
      const id = run.current;
      let idleTicks = 0;

      const finish = () => {
        window.clearInterval(watchdog);
        utterance.current = null;
        if (run.current === id) setCurrent(null);
      };

      // One word at a time: the next is queued when the previous ends, so
      // the highlight follows the voice instead of trusting queued events.
      const say = (index: number) => {
        if (run.current !== id) return;
        const item = items[index];
        if (!item) return finish();
        const next = new SpeechSynthesisUtterance(item.word);
        if (voice) next.voice = voice;
        next.lang = voice?.lang ?? fallbackLang[locale];
        next.rate = 0.85;
        next.onend = () => say(index + 1);
        next.onerror = finish;
        // Chrome drops events of utterances it garbage-collects: keep a ref.
        utterance.current = next;
        setCurrent(item.id);
        synth.speak(next);
      };

      // Some engines never fire `end` for the last word. If the synthesizer
      // stays silent for half a second, treat the reading as finished.
      const watchdog = window.setInterval(() => {
        if (run.current !== id) return window.clearInterval(watchdog);
        idleTicks = synth.speaking || synth.pending ? 0 : idleTicks + 1;
        if (idleTicks >= 2) finish();
      }, 250);

      say(0);
    },
    [locale, stop, voice],
  );

  return { supported, current, play, stop };
}
