import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router";
import { NotFound } from "~/components/NotFound";
import { getModule, getModules } from "~/features/modules/content";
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
  const modules = getModules(locale);
  const index = modules.findIndex((entry) => entry.slug === slug);
  const entry = modules[index];

  if (!entry) return <NotFound />;

  const { Content } = entry;
  const previous = modules[index - 1];
  const next = modules[index + 1];

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link to={`/${locale}`} className="text-sm text-muted hover:text-brand">
        ← {t("modules.backToModules")}
      </Link>

      <p className="mt-6 font-mono text-sm text-brand">
        {t("modules.moduleNumber", { number: entry.number })}
      </p>
      <h1 className="mt-1 text-4xl font-bold">{entry.meta.title}</h1>

      <article className="prose prose-slate mt-8 max-w-none">
        <Content />
      </article>

      <nav className="mt-12 flex justify-between gap-4 border-t border-slate-200 pt-6 text-sm">
        {previous ? (
          <Link
            to={`/${locale}/modules/${previous.slug}`}
            className="text-muted hover:text-brand"
          >
            ← {t("modules.previous")}: {previous.meta.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/${locale}/modules/${next.slug}`}
            className="text-right text-muted hover:text-brand"
          >
            {t("modules.next")}: {next.meta.title} →
          </Link>
        )}
      </nav>
    </main>
  );
}
