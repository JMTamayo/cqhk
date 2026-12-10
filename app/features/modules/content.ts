import type { ComponentType } from "react";
import type { Locale } from "~/i18n/config";
import { type ModuleSlug, moduleCatalog } from "./catalog";

/** Metadata each module MDX file exports as `export const meta = {...}`. */
export type ModuleMeta = {
  title: string;
  summary: string;
};

type MdxModule = {
  default: ComponentType;
  meta: ModuleMeta;
};

export type ModuleEntry = {
  number: number;
  slug: ModuleSlug;
  /** False while the module is being written: its page shows a notice. */
  ready: boolean;
  meta: ModuleMeta;
  Content: ComponentType;
};

// Eager so module content is in the prerendered HTML, not loaded later.
const files = import.meta.glob<MdxModule>("../../content/modules/*/*.mdx", {
  eager: true,
});

function load(slug: string, locale: Locale): MdxModule {
  const file = files[`../../content/modules/${slug}/${locale}.mdx`];
  if (!file) {
    throw new Error(`Missing content: content/modules/${slug}/${locale}.mdx`);
  }
  return file;
}

export function getModules(locale: Locale): ModuleEntry[] {
  return moduleCatalog.map(({ number, slug, ready }) => {
    const file = load(slug, locale);
    return { number, slug, ready, meta: file.meta, Content: file.default };
  });
}

export function getModule(
  locale: Locale,
  slug: string | undefined,
): ModuleEntry | undefined {
  return getModules(locale).find((entry) => entry.slug === slug);
}
