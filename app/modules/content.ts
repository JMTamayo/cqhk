import type { ComponentType } from "react";
import type { Locale } from "~/i18n/config";
import type { AnyModule } from "./module";
import { siteModules } from "./registry";

/** Metadata each module MDX file exports as `export const meta = {...}`. */
export type ModuleMeta = {
  title: string;
  summary: string;
  /** What the visitor learns, for the steps on the home page. */
  step: { title: string; text: string };
};

/** MDX content; `components` replaces the elements it renders, such as `a`. */
type MdxContent = ComponentType<{ components?: Record<string, unknown> }>;

type MdxModule = {
  default: MdxContent;
  meta: ModuleMeta;
};

export type ModuleEntry = Pick<AnyModule, "slug" | "icon" | "ready"> & {
  /** Position in the registry, starting at 1. */
  number: number;
  meta: ModuleMeta;
  Content: MdxContent;
};

// Eager so module content is in the prerendered HTML, not loaded later.
const files = import.meta.glob<MdxModule>("./*/content/*.mdx", {
  eager: true,
});

function load(slug: string, locale: Locale): MdxModule {
  const file = files[`./${slug}/content/${locale}.mdx`];
  if (!file) {
    throw new Error(`Missing content: modules/${slug}/content/${locale}.mdx`);
  }
  return file;
}

export function getModules(locale: Locale): ModuleEntry[] {
  return siteModules.map(({ slug, icon, ready }, index) => {
    const file = load(slug, locale);
    return {
      slug,
      icon,
      ready,
      number: index + 1,
      meta: file.meta,
      Content: file.default,
    };
  });
}

export function getModule(
  locale: Locale,
  slug: string | undefined,
): ModuleEntry | undefined {
  return getModules(locale).find((entry) => entry.slug === slug);
}
