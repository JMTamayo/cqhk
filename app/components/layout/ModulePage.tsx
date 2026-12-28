import type { MDXContent } from "mdx/types";
import { useTranslation } from "react-i18next";
import { ContentLink } from "~/components/ui/ExternalLink";
import { UnderConstruction } from "~/components/ui/UnderConstruction";
import type { Locale } from "~/i18n/config";
import { useLocale } from "~/i18n/locale";
import type { ModuleDefinition } from "~/modules/module";
import { PageHeader } from "./PageHeader";

/** What replaces the plain elements of the MDX content. */
const contentComponents = { a: ContentLink };

type Props = {
  module: ModuleDefinition;
  content: Record<Locale, MDXContent>;
};

/**
 * What the page of every module has in common, around its content. The content
 * opens with an `<IntroCard>`, which holds the title of the page.
 */
export function ModulePage({ module, content }: Props) {
  const { t } = useTranslation();
  const locale = useLocale();
  const { ready, meta } = module;
  const Content = content[locale];

  if (!ready) {
    return (
      <>
        <PageHeader title={meta[locale].title} />
        <UnderConstruction message={t("construction.module")} />
      </>
    );
  }
  return (
    <article className="prose prose-cqhk max-w-none">
      <Content components={contentComponents} />
    </article>
  );
}
