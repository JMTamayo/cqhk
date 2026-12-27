import { useTranslation } from "react-i18next";
import { PageHeader } from "~/components/layout/PageHeader";
import { site } from "~/config/site";
import { RadioClock } from "~/features/clock/RadioClock";
import { Hero } from "~/features/home/Hero";
import { StartHere } from "~/features/home/StartHere";
import { localeOrDefault } from "~/i18n/config";
import { i18nFor } from "~/i18n/i18n";
import { useLocale } from "~/i18n/locale";
import { pageMeta } from "~/i18n/meta";
import { getModules } from "~/modules/registry";
import type { Route } from "./+types/home";

export function meta({ params }: Route.MetaArgs) {
  const { t } = i18nFor(params.lang);
  return pageMeta({
    locale: localeOrDefault(params.lang),
    path: "",
    description: t("site.description"),
  });
}

export default function Home() {
  const { t } = useTranslation();
  const locale = useLocale();

  return (
    <>
      <PageHeader
        title={t("nav.home")}
        eyebrow={`${site.name} / ${t("site.tagline")}`}
      />

      <Hero />

      <RadioClock />

      <StartHere modules={getModules(locale)} />
    </>
  );
}
