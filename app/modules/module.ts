import type { LucideIcon } from "lucide-react";
import type { Locale } from "../i18n/config";

/** What the rest of the site shows of a module. */
export type ModuleMeta = {
  title: string;
  summary: string;
  /** What the visitor learns, for the steps on the home page. */
  step: { title: string; text: string };
};

/**
 * The part of a module that every page loads, for the navigation and the home
 * page. Its content, strings and code belong in its `page.tsx`, which only its
 * own page loads.
 */
export type ModuleDefinition = {
  /** Folder name, URL segment and i18n namespace. */
  slug: string;
  icon: LucideIcon;
  /** False while the module is being written: its page shows a notice. */
  ready: boolean;
  meta: Record<Locale, ModuleMeta>;
};

/** Checks the definition and keeps its exact slug. */
export function defineModule<const Slug extends string>(
  module: ModuleDefinition & { slug: Slug },
): ModuleDefinition & { slug: Slug } {
  return module;
}
