import type { Locale } from "../i18n/config";
import type { ModuleDefinition, ModuleMeta } from "./module";
import type { es as phoneticAlphabetStrings } from "./phonetic-alphabet/i18n/es";
import { phoneticAlphabet } from "./phonetic-alphabet/module";
import type { es as spectrumStrings } from "./spectrum/i18n/es";
import { spectrum } from "./spectrum/module";
import type { es as voiceModesStrings } from "./voice-modes/i18n/es";
import { voiceModes } from "./voice-modes/module";

/**
 * Every module of the site, in order: the position is the module's number.
 * Adding one here gives it a link in the navigation, a step on the home page
 * and its prerendered pages under /<lang>/<slug>/, from its `page.tsx`.
 *
 * Every page loads this file, and so do app/routes.ts and
 * react-router.config.ts: it must not reach a module's content or code. Its
 * strings are imported only as types.
 */
export const siteModules = [
  spectrum,
  voiceModes,
  phoneticAlphabet,
] as const satisfies readonly ModuleDefinition[];

/** Each module's Spanish strings under its slug, for typed translations. */
type Strings = {
  spectrum: typeof spectrumStrings;
  "voice-modes": typeof voiceModesStrings;
  "phonetic-alphabet": typeof phoneticAlphabetStrings;
};

/** Fails to compile if a registered module is missing from `Strings`. */
export type ModuleResources = {
  [M in (typeof siteModules)[number] as M["slug"]]: Strings[M["slug"]];
};

/** A module as the navigation and the home page show it, in one language. */
export type ModuleEntry = Pick<ModuleDefinition, "slug" | "icon" | "ready"> & {
  /** Position in the registry, starting at 1. */
  number: number;
  meta: ModuleMeta;
};

export function getModules(locale: Locale): ModuleEntry[] {
  return siteModules.map(({ slug, icon, ready, meta }, index) => ({
    slug,
    icon,
    ready,
    number: index + 1,
    meta: meta[locale],
  }));
}
