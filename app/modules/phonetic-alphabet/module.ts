import { CaseUpper } from "lucide-react";
import { defineModule } from "../module";

export const phoneticAlphabet = defineModule({
  slug: "phonetic-alphabet",
  icon: CaseUpper,
  ready: true,
  meta: {
    es: {
      title: "Alfabeto fonético",
      summary:
        "Las 26 palabras que se usan para deletrear al aire sin confusiones.",
      step: {
        title: "Cómo deletrear tu indicativo",
        text: "Escribe tu indicativo y aprende a decirlo para que te entiendan con ruido.",
      },
    },
    en: {
      title: "Phonetic alphabet",
      summary:
        "The 26 words used to spell things out on the air without confusion.",
      step: {
        title: "How to spell your call sign",
        text: "Type your call sign and learn to say it so that it gets through the noise.",
      },
    },
  },
});
