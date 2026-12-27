import type { MetaDescriptor } from "react-router";
import { localeOrDefault } from "~/i18n/config";
import { pageMeta } from "~/i18n/meta";
import type { ModuleDefinition } from "./module";

/** The `meta` export of a module's page. */
export function moduleMeta({ slug, meta }: ModuleDefinition) {
  return ({ params }: { params: { lang?: string } }): MetaDescriptor[] => {
    const locale = localeOrDefault(params.lang);
    const { title, summary } = meta[locale];
    return pageMeta({ locale, path: slug, title, description: summary });
  };
}
