import { addNamespace } from "~/i18n/i18n";
import { siteModules } from "./registry";

/** Loads each module's strings as the `<slug>` i18n namespace. */
export function registerModuleMessages(): void {
  for (const { slug, messages } of siteModules) addNamespace(slug, messages);
}
