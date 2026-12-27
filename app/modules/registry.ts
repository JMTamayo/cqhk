import type { AnyModule } from "./module";
import { phoneticAlphabet } from "./phonetic-alphabet/module";
import { voiceModes } from "./voice-modes/module";

/**
 * Every module of the site, in order: the position is the module's number.
 * Adding one here gives it a link in the navigation, its prerendered pages
 * under /<lang>/<slug>/ and its strings as the `<slug>` i18n
 * namespace.
 *
 * react-router.config.ts imports this file, so it must not reach MDX or
 * `import.meta.glob`: the long-form content is loaded in content.ts.
 */
const registered = [voiceModes, phoneticAlphabet] as const;

export const siteModules: readonly AnyModule[] = registered;

type RegisteredModule = (typeof registered)[number];

/** Each module's Spanish strings under its slug, for typed translations. */
export type ModuleResources = {
  [M in RegisteredModule as M["slug"]]: M["messages"]["es"];
};
