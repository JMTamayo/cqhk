import type { LucideIcon } from "lucide-react";
import type { Widen } from "../i18n/types";

/** Interface strings of a module's interactive parts. */
export type ModuleMessages = { readonly [key: string]: unknown };

export type ModuleDefinition<
  Slug extends string,
  Messages extends ModuleMessages,
> = {
  /** Folder name, URL segment and i18n namespace. */
  slug: Slug;
  icon: LucideIcon;
  /** False while the module is being written: its page shows a notice. */
  ready: boolean;
  /** `es` is the reference: `en` must have the same keys. */
  messages: { es: Messages; en: Widen<Messages> };
};

export type AnyModule = ModuleDefinition<string, ModuleMessages>;

/** Keeps the slug and the strings' types, which typed translations use. */
export function defineModule<
  const Slug extends string,
  const Messages extends ModuleMessages,
>(module: ModuleDefinition<Slug, Messages>): ModuleDefinition<Slug, Messages> {
  return module;
}
