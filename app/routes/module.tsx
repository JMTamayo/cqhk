import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router";
import { PageHeader } from "~/components/layout/PageHeader";
import { NotFound } from "~/components/NotFound";
import { ArrowLeftIcon, ArrowRightIcon } from "~/components/ui/icons";
import { site } from "~/config/site";
import { moduleAccent, moduleBadge } from "~/features/modules/accent";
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
  const accent = moduleAccent(entry.number);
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

      <section
        className={`flex gap-4 border border-border border-t-2 bg-surface p-5 ${accent.border}`}
      >
        <span
          className={`grid size-12 flex-none place-items-center font-mono font-bold ${accent.soft}`}
        >
          {moduleBadge(entry.number)}
        </span>
        <div>
          <p className={`font-mono text-xs font-bold uppercase ${accent.text}`}>
            {moduleLabel}
          </p>
          <p className="mt-1 leading-relaxed text-muted-strong">
            {entry.meta.summary}
          </p>
        </div>
      </section>

      <article className="prose prose-cqhk max-w-3xl">
        <Content />
      </article>

      <nav
        aria-label={t("modules.navLabel")}
        className="grid gap-4 border-t border-border pt-6 sm:grid-cols-2"
      >
        {previous ? (
          <ModuleLink
            to={`/${locale}/modules/${previous.slug}`}
            direction={t("modules.previous")}
            title={previous.meta.title}
            back
          />
        ) : (
          <span className="max-sm:hidden" />
        )}
        {next && (
          <ModuleLink
            to={`/${locale}/modules/${next.slug}`}
            direction={t("modules.next")}
            title={next.meta.title}
          />
        )}
      </nav>
    </>
  );
}

function ModuleLink({
  to,
  direction,
  title,
  back,
}: {
  to: string;
  direction: string;
  title: string;
  back?: boolean;
}) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 border border-border bg-surface p-4 hover:border-border-strong ${back ? "" : "justify-end text-right"}`}
    >
      {back && <ArrowLeftIcon size={16} className="flex-none text-muted" />}
      <span>
        <span className="block text-xs text-muted">{direction}</span>
        <span className="block font-bold text-heading">{title}</span>
      </span>
      {!back && <ArrowRightIcon size={16} className="flex-none text-muted" />}
    </Link>
  );
}
