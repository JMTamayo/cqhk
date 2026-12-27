import { AudioWaveform } from "lucide-react";
import { defineModule } from "../module";

export const voiceModes = defineModule({
  slug: "voice-modes",
  icon: AudioWaveform,
  ready: true,
  meta: {
    es: {
      title: "Modos de voz",
      summary:
        "AM, FM y digital: cómo viaja tu voz por radio, con animaciones y sonido.",
      step: {
        title: "Cómo viaja tu voz",
        text: "Escucha y compara AM, FM y digital, y descubre cuándo se usa cada uno.",
      },
    },
    en: {
      title: "Voice modes",
      summary:
        "AM, FM and digital: how your voice travels by radio, with animations and sound.",
      step: {
        title: "How your voice travels",
        text: "Listen to AM, FM and digital, compare them and find out when each one is used.",
      },
    },
  },
});
