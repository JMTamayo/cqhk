import { RadioTower } from "lucide-react";
import { defineModule } from "../module";

export const spectrum = defineModule({
  slug: "spectrum",
  icon: RadioTower,
  ready: true,
  meta: {
    es: {
      title: "El espectro",
      summary:
        "Qué se transmite en cada frecuencia en Colombia, hasta dónde llega tu señal y en qué bandas puedes hablar.",
      step: {
        title: "Cómo encontrar tu frecuencia",
        text: "Mira quién usa cada banda y en cuáles puedes hablar, con licencia o sin ella.",
      },
    },
    en: {
      title: "The spectrum",
      summary:
        "What is on each frequency in Colombia, how far your signal goes and which bands you can talk on.",
      step: {
        title: "How to find your frequency",
        text: "See who uses each band and which ones you can talk on, with a license or without one.",
      },
    },
  },
});
