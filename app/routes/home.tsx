import { useTranslation } from "react-i18next";
import { PageHeader } from "~/components/layout/PageHeader";
import { UnderConstruction } from "~/components/ui/UnderConstruction";
import { site } from "~/config/site";
import { UtcClock } from "~/features/clock/UtcClock";
import { Hero } from "~/features/home/Hero";
import { localeOrDefault } from "~/i18n/config";
import { i18nFor } from "~/i18n/i18n";
import { pageMeta } from "~/i18n/meta";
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

  return (
    <>
      <PageHeader
        title={t("nav.home")}
        eyebrow={`${site.name} / ${t("site.tagline")}`}
      />

      <Hero />

      <UtcClock />

      <UnderConstruction message={t("construction.page")} />
    </>
  );
}
