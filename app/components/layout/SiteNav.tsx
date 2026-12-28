import { House } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";
import { quietButton } from "~/components/ui/classes";
import { ExternalLink } from "~/components/ui/ExternalLink";
import { GithubIcon } from "~/components/ui/icons";
import { site } from "~/config/site";
import { useLocale } from "~/i18n/locale";
import { moduleAccent } from "~/modules/accent";
import { getModules } from "~/modules/registry";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { railFade } from "./rail";
import { ThemeSwitcher } from "./ThemeSwitcher";

/*
 * Navigation and settings shared by the desktop sidebar and the mobile menu.
 * Inside the sidebar (`group/side`) they shrink to icons when it collapses;
 * anywhere else they always show their labels.
 */

/** Home and one link per module. */
export function SiteNav() {
  const { t } = useTranslation();
  const locale = useLocale();
  const modules = getModules(locale);

  return (
    <nav aria-label={t("nav.mainLabel")} className="flex flex-col gap-1">
      <NavItem
        to={`/${locale}`}
        end
        title={t("nav.home")}
        badge={
          <span className="grid size-8 flex-none place-items-center bg-primary text-on-primary">
            <House size={16} />
          </span>
        }
      />
      {modules.map(({ number, slug, icon: ModuleIcon, meta }) => (
        <NavItem
          key={slug}
          to={`/${locale}/${slug}`}
          title={meta.title}
          badge={
            <span
              className={`grid size-8 flex-none place-items-center ${moduleAccent(number).solid}`}
            >
              <ModuleIcon size={18} />
            </span>
          }
        />
      ))}
    </nav>
  );
}

/** One row: theme, language and the repository. On the rail, a column. */
export function SiteSettings() {
  const repository = site.repository.replace("https://", "");

  return (
    <div className="flex items-center gap-1 border-t border-border pt-3 group-data-[collapsed=true]/side:flex-col">
      <ThemeSwitcher />
      <LanguageSwitcher />
      <ExternalLink
        href={site.repository}
        label={repository}
        title={repository}
        className={`ml-auto w-11 group-data-[collapsed=true]/side:ml-0 ${quietButton}`}
      >
        <GithubIcon size={20} />
      </ExternalLink>
    </div>
  );
}

function NavItem({
  to,
  end,
  title,
  badge,
}: {
  to: string;
  end?: boolean;
  title: string;
  badge: ReactNode;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      title={title}
      aria-label={title}
      className={({ isActive }) =>
        [
          "flex items-center gap-3 border border-transparent p-1.5 text-[15px]",
          isActive
            ? "border-border border-l-accent border-l-2 bg-bg font-bold text-heading"
            : "text-muted-strong hover:bg-bg hover:text-heading",
        ].join(" ")
      }
    >
      {badge}
      {/* Fixed width in the sidebar, so the text does not rewrap as it narrows. */}
      <span
        className={`min-w-0 leading-snug md:w-[157px] md:flex-none ${railFade}`}
      >
        {title}
      </span>
    </NavLink>
  );
}
