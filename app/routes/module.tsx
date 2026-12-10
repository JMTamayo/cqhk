import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router";
import { PageHeader } from "~/components/layout/PageHeader";
import { NotFound } from "~/components/NotFound";
import { UnderConstruction } from "~/components/ui/UnderConstruction";
import { site } from "~/config/site";
import { getModule } from "~/features/modules/content";
import { defaultLocale, isLocale } from "~/i18n/config";
import { useLocale } from "~/i18n/locale";
import { pageMeta } from "~/i18n/meta";
import type { Route } from "./+types/module";

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.lang) ? params.lang : defaultLocale;
  const entry = getModule(locale, params.slug);
  if (!entry) return [];
  return pageMeta({
    locale,
    path: `modules/${entry.slug}`,
    title: entry.meta.title,
    description: entry.meta.summary,
  });
}

export default function ModulePage() {
  const { t } = useTranslation();
  const locale = useLocale();
  const { slug } = useParams();
  const entry = getModule(locale, slug);

  if (!entry) return <NotFound />;

  const { Content } = entry;
  const moduleLabel = t("modules.moduleNumber", { number: entry.number });

  return (
    <>
      <PageHeader
        title={entry.meta.title}
        eyebrow={
          <>
            <Link to={`/${locale}`} className="hover:text-heading">
              {site.name}
            </Link>{" "}
            / {moduleLabel}
          </>
        }
      />

      {entry.ready ? (
        <article className="prose prose-cqhk max-w-none">
          <Content />
        </article>
      ) : (
        <UnderConstruction message={t("construction.module")} />
      )}
    </>
  );
}
