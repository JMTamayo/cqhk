import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { getModules } from "~/features/modules/content";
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

  return (
    <main className="mx-auto max-w-5xl px-4">
      <section className="py-14">
        <p className="font-mono text-sm tracking-widest text-signal">
          {t("home.kicker")}
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
          {t("home.title")}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{t("home.intro")}</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">{t("home.modulesTitle")}</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
          {modules.map(({ number, slug, meta }) => (
            <li key={slug}>
              <Link
                to={`/${locale}/modules/${slug}`}
                className="block h-full rounded-lg border border-slate-200 bg-white p-5 transition hover:border-brand"
              >
                <span className="font-mono text-sm text-brand">
                  {t("modules.moduleNumber", { number })}
                </span>
                <h3 className="mt-2 text-lg font-semibold">{meta.title}</h3>
                <p className="mt-1 text-sm text-muted">{meta.summary}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
