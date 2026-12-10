import { useTranslation } from "react-i18next";
import { PageHeader } from "~/components/layout/PageHeader";
import { UnderConstruction } from "~/components/ui/UnderConstruction";
import { site } from "~/config/site";
import { Hero } from "~/features/home/Hero";
import { defaultLocale, isLocale } from "~/i18n/config";
import { getI18n } from "~/i18n/i18n";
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

  return (
    <>
      <PageHeader
        title={t("nav.home")}
        eyebrow={`${site.name} / ${t("site.tagline")}`}
      />

      <Hero />

      <UnderConstruction message={t("construction.page")} />
    </>
  );
}
