import { CaseUpper } from "lucide-react";
import { defineModule } from "../module";
import { en } from "./i18n/en";
import { es } from "./i18n/es";

export const phoneticAlphabet = defineModule({
  slug: "phonetic-alphabet",
  icon: CaseUpper,
  ready: true,
  messages: { es, en },
});
