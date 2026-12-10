import "i18next";
import type { es } from "./locales/es";

// Makes t("...") keys type-checked against the Spanish reference strings.
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: { translation: typeof es };
  }
}
