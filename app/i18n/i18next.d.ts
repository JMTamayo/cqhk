import "i18next";
import type { ModuleResources } from "~/modules/registry";
import type { es } from "./locales/es";

// Makes t("...") keys type-checked against the Spanish reference strings,
// including each module's own namespace.
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: { translation: typeof es } & ModuleResources;
  }
}
