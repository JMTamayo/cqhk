import { AudioWaveform } from "lucide-react";
import { defineModule } from "../module";
import { en } from "./i18n/en";
import { es } from "./i18n/es";

export const voiceModes = defineModule({
  slug: "voice-modes",
  icon: AudioWaveform,
  ready: true,
  messages: { es, en },
});
