import { House, Languages, SunMoon } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";
import { GithubIcon } from "~/components/ui/icons";
import { site } from "~/config/site";
import { UtcWidget } from "~/features/clock/UtcWidget";
import { moduleAccent } from "~/features/modules/accent";
import { getModules } from "~/features/modules/content";
import { moduleIcons } from "~/features/modules/icons";
import { useLocale } from "~/i18n/locale";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

/*
 * Navigation and settings shared by the desktop sidebar and the mobile menu.
 * Inside the sidebar (`group/side`) they shrink to icons when it collapses;
 * anywhere else they always show their labels.
 */

/** Hidden while the sidebar is collapsed to a rail. */
export const railHidden = "group-data-[collapsed=true]/side:hidden";
/** Centred while the sidebar is collapsed to a rail. */
const railCenter = "group-data-[collapsed=true]/side:justify-center";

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
      {modules.map(({ number, slug, meta }) => {
        const ModuleIcon = moduleIcons[slug];
        return (
          <NavItem
            key={slug}
            to={`/${locale}/modules/${slug}`}
            title={meta.title}
            badge={
              <span
                className={`grid size-8 flex-none place-items-center ${moduleAccent(number).solid}`}
              >
                <ModuleIcon size={18} />
              </span>
            }
          />
        );
      })}
    </nav>
  );
}

/** UTC clock, theme and language, and the repository link. */
export function SiteSettings() {
  const { t } = useTranslation();
  const repository = site.repository.replace("https://", "");

  return (
    <div className="flex flex-col gap-3.5">
      <SettingsGroup title={t("sidebar.clock")}>
        <UtcWidget />
      </SettingsGroup>
      <SettingsGroup title={t("sidebar.preferences")}>
        <SettingRow icon={<SunMoon size={18} />} label={t("theme.label")}>
          <ThemeSwitcher />
        </SettingRow>
        <SettingRow
          icon={<Languages size={18} />}
          label={t("nav.languageLabel")}
        >
          <LanguageSwitcher />
        </SettingRow>
      </SettingsGroup>
      <SettingsGroup title={t("sidebar.links")}>
        <a
          href={site.repository}
          aria-label={repository}
          title={repository}
          className={`flex items-center gap-3 px-3 py-2.5 text-muted-strong hover:text-heading ${railCenter}`}
        >
          <GithubIcon size={22} className="flex-none" />
          <span className={`flex min-w-0 flex-col leading-tight ${railHidden}`}>
            <span className="text-xs text-muted">github.com/</span>
            <span className="truncate text-sm font-bold text-heading">
              {repository.replace("github.com/", "")}
            </span>
          </span>
        </a>
      </SettingsGroup>
    </div>
  );
}

/** A titled block of settings: clock, preferences or links. */
function SettingsGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-label={title}
      className="flex flex-col gap-0.5 border-t border-border pt-3"
    >
      <p
        aria-hidden="true"
        className={`mb-1.5 px-3 font-mono text-[10px] font-bold tracking-[0.15em] text-muted uppercase ${railHidden}`}
      >
        {title}
      </p>
      {children}
    </section>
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
          railCenter,
          isActive
            ? "border-border border-l-accent border-l-2 bg-bg font-bold text-heading"
            : "text-muted-strong hover:bg-bg hover:text-heading",
        ].join(" ")
      }
    >
      {badge}
      <span className={`min-w-0 leading-snug ${railHidden}`}>{title}</span>
    </NavLink>
  );
}

function SettingRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-3 px-3 py-2 ${railCenter}`}
    >
      <span
        className={`flex items-center gap-3 text-sm font-semibold text-muted-strong ${railHidden}`}
      >
        {icon}
        {label}
      </span>
      {children}
    </div>
  );
}
