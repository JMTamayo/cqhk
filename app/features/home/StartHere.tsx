import { ArrowRight } from "lucide-react";
import { useId } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useLocale } from "~/i18n/locale";
import { moduleAccent } from "~/modules/accent";
import type { ModuleEntry } from "~/modules/registry";

/** The modules that are ready, as the steps to follow, on the home page. */
export function StartHere({ modules }: { modules: readonly ModuleEntry[] }) {
  const { t } = useTranslation();
  const locale = useLocale();
  const id = useId();
  const steps = modules.filter(({ ready }) => ready);

  return (
    <section
      aria-labelledby={id}
      className="@container border border-border bg-panel text-heading"
    >
      <h2
        id={id}
        className="px-4 py-3.5 text-[22px] leading-tight font-bold text-orange @3xl:px-5"
      >
        {t("home.start.title")}
      </h2>
      {/* The gaps show the color behind, which draws the lines between steps. */}
      <ol className="grid gap-px border-y border-heading/15 bg-heading/15 bg-clip-padding @3xl:grid-cols-2">
        {steps.map(({ slug, number, icon: ModuleIcon, meta }, index) => (
          <li
            key={slug}
            className="group relative flex gap-4 bg-panel px-4 py-5 @3xl:gap-5 @3xl:px-5 @3xl:py-6 @3xl:last:odd:col-span-2"
          >
            <span
              className={`grid size-12 flex-none place-items-center ${moduleAccent(number).solid}`}
            >
              <ModuleIcon size={24} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm text-on-panel-soft">
                {t("home.start.step", { number: index + 1 })}
              </p>
              <h3 className="text-xl leading-snug font-bold">
                {meta.step.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-text">
                {meta.step.text}
              </p>
              {/* The link covers the whole step, so all of it can be pressed. */}
              <Link
                to={`/${locale}/${slug}`}
                className="mt-3.5 inline-flex items-center gap-2 text-[15px] font-bold text-accent-text outline-none after:absolute after:inset-0 group-hover:underline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
              >
                {meta.title}
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </li>
        ))}
      </ol>
      <p className="px-4 py-3 text-sm text-on-panel-soft @3xl:px-5">
        {t("home.start.more")}
      </p>
    </section>
  );
}
