import type { MDXContent } from "mdx/types";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { ContentLink } from "~/components/ui/ExternalLink";
import { UnderConstruction } from "~/components/ui/UnderConstruction";
import { site } from "~/config/site";
import type { Locale } from "~/i18n/config";
import { useLocale } from "~/i18n/locale";
import type { ModuleDefinition } from "~/modules/module";
import { siteModules } from "~/modules/registry";
import { PageHeader } from "./PageHeader";

/** What replaces the plain elements of the MDX content. */
const contentComponents = { a: ContentLink };

type Props = {
  module: ModuleDefinition;
  content: Record<Locale, MDXContent>;
};

/** What the page of every module has in common, around its content. */
export function ModulePage({ module, content }: Props) {
  const { t } = useTranslation();
  const locale = useLocale();
  const { slug, ready, meta } = module;
  const number = siteModules.findIndex((each) => each.slug === slug) + 1;
  const Content = content[locale];

  return (
    <>
      <PageHeader
        title={meta[locale].title}
        eyebrow={
          <>
            <Link to={`/${locale}`} className="hover:text-heading">
              {site.name}
            </Link>{" "}
            / {t("modules.moduleNumber", { number })}
          </>
        }
      />

      {ready ? (
        <article className="prose prose-cqhk max-w-none">
          <Content components={contentComponents} />
        </article>
      ) : (
        <UnderConstruction message={t("construction.module")} />
      )}
    </>
  );
}
