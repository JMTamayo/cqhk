import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { PageHeader } from "~/components/layout/PageHeader";
import { ArrowRightIcon } from "~/components/ui/icons";
import { site } from "~/config/site";
import { moduleAccent, moduleBadge } from "~/features/modules/accent";
import { getModules } from "~/features/modules/content";
import { CallSignSpeller } from "~/features/phonetic-alphabet/CallSignSpeller";
import { defaultLocale, isLocale } from "~/i18n/config";
import { getI18n } from "~/i18n/i18n";
import { useLocale } from "~/i18n/locale";
import { pageMeta } from "~/i18n/meta";
import type { Route } from "./+types/home";

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.lang) ? params.lang : defaultLocale;
  const { t } = getI18n(locale);
  return pageMeta({
    locale,
    path: "",
    description: t("site.description"),
  });
}

export default function Home() {
  const { t } = useTranslation();
  const locale = useLocale();
  const modules = getModules(locale);
  const first = modules[0];

  return (
    <>
      <PageHeader
        title={t("nav.home")}
        eyebrow={`${site.name} / ${t("site.tagline")}`}
      />

      <section className="relative overflow-hidden bg-primary p-6 text-on-primary sm:p-10">
        <p className="font-mono text-sm tracking-[0.2em] text-accent-on-primary">
          {t("home.kicker")}
        </p>
        <h2 className="mt-3 max-w-xl text-3xl leading-tight font-bold sm:text-4xl">
          {t("home.title")}
        </h2>
        <p className="mt-3 max-w-xl leading-relaxed text-on-primary-soft">
          {t("home.intro")}
        </p>
        {first && (
          <Link
            to={`/${locale}/modules/${first.slug}`}
            className="mt-6 inline-flex h-11 items-center gap-2 bg-accent px-5 text-sm font-bold text-on-accent hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-primary"
          >
            {t("home.start")}
            <ArrowRightIcon size={16} />
          </Link>
        )}
        <Wave />
      </section>

      <section aria-labelledby="modules-title">
        <h2 id="modules-title" className="text-xl font-bold text-heading">
          {t("home.modulesTitle")}
        </h2>
        <ol className="mt-4 grid gap-5 sm:grid-cols-2">
          {modules.map(({ number, slug, meta }) => {
            const accent = moduleAccent(number);
            return (
              <li key={slug}>
                <Link
                  to={`/${locale}/modules/${slug}`}
                  className={`flex h-full gap-4 border border-border border-t-2 bg-surface p-5 hover:border-border-strong ${accent.border}`}
                >
                  <span
                    className={`grid size-12 flex-none place-items-center font-mono font-bold ${accent.soft}`}
                  >
                    {moduleBadge(number)}
                  </span>
                  <span>
                    <span
                      className={`block font-mono text-xs font-bold uppercase ${accent.text}`}
                    >
                      {t("modules.moduleNumber", { number })}
                    </span>
                    <span className="mt-1 block text-lg font-bold text-heading">
                      {meta.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">
                      {meta.summary}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="speller-title">
        <h2 id="speller-title" className="text-xl font-bold text-heading">
          {t("speller.title")}
        </h2>
        <p className="mt-1 text-muted">{t("speller.intro")}</p>
        <CallSignSpeller />
      </section>
    </>
  );
}

/** Decorative signal line in the hero. */
function Wave() {
  return (
    <svg
      viewBox="0 0 400 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 h-3/4 w-[46%] max-sm:hidden"
    >
      <path
        d="M0 150 C 40 150 40 60 80 60 S 120 170 160 170 S 200 40 240 40 S 280 140 320 140 S 360 90 400 90"
        fill="none"
        stroke="var(--color-accent-on-primary)"
        strokeWidth="1.5"
        opacity="0.7"
      />
    </svg>
  );
}
