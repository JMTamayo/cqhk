import { House, Languages, PanelLeftClose, SunMoon } from "lucide-react";
import { type ReactNode, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, NavLink } from "react-router";
import { GithubIcon, HandheldRadioIcon } from "~/components/ui/icons";
import { site } from "~/config/site";
import { UtcWidget } from "~/features/clock/UtcWidget";
import { moduleAccent } from "~/features/modules/accent";
import { getModules } from "~/features/modules/content";
import { moduleIcons } from "~/features/modules/icons";
import { useLocale } from "~/i18n/locale";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

/** Hidden when the sidebar is a narrow rail: collapsed, or a small screen. */
const label = "group-data-[collapsed=true]/side:hidden max-md:hidden";
const center =
  "group-data-[collapsed=true]/side:justify-center max-md:justify-center";

/**
 * Main navigation. Collapsible on wide screens; always a rail of icons on
 * small ones. The footer holds the site settings (theme, language) and the
 * link to the repository.
 */
export function Sidebar() {
  const { t } = useTranslation();
  const locale = useLocale();
  const [collapsed, setCollapsed] = useState(false);
  const modules = getModules(locale);
  const repository = site.repository.replace("https://", "");

  return (
    <aside
      data-collapsed={collapsed}
      className="group/side sticky top-0 flex h-screen w-[72px] flex-none flex-col gap-8 border-r border-border bg-surface px-3 py-6 transition-[width] duration-200 md:w-64 md:px-5 md:data-[collapsed=true]:w-[72px] md:data-[collapsed=true]:px-3"
    >
      <div
        className={`flex items-center justify-between gap-2 group-data-[collapsed=true]/side:flex-col max-md:flex-col`}
      >
        <Link
          to={`/${locale}`}
          aria-label={`${site.name}, ${t("nav.home")}`}
          className="flex items-center gap-2.5"
        >
          <span className="grid size-12 flex-none place-items-center bg-primary text-accent-on-primary">
            <HandheldRadioIcon size={30} />
          </span>
          <span
            className={`text-[40px] leading-none font-bold tracking-tighter text-heading ${label}`}
          >
            CQ<span className="text-accent-text">HK</span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          aria-expanded={!collapsed}
          aria-label={collapsed ? t("nav.expand") : t("nav.collapse")}
          title={collapsed ? t("nav.expand") : t("nav.collapse")}
          className="grid size-10 flex-none place-items-center border border-border text-heading hover:border-border-strong focus-visible:outline-2 focus-visible:outline-accent max-md:hidden"
        >
          <PanelLeftClose
            size={18}
            className="transition-transform group-data-[collapsed=true]/side:rotate-180"
          />
        </button>
      </div>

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

      <div className="mt-auto flex flex-col gap-3.5">
        <SidebarGroup title={t("sidebar.clock")}>
          <UtcWidget />
        </SidebarGroup>
        <SidebarGroup title={t("sidebar.preferences")}>
          <SettingRow icon={<SunMoon size={18} />} label={t("theme.label")}>
            <ThemeSwitcher />
          </SettingRow>
          <SettingRow
            icon={<Languages size={18} />}
            label={t("nav.languageLabel")}
          >
            <LanguageSwitcher />
          </SettingRow>
        </SidebarGroup>
        <SidebarGroup title={t("sidebar.links")}>
          <a
            href={site.repository}
            aria-label={repository}
            title={repository}
            className={`flex items-center gap-3 px-3 py-2.5 text-muted-strong hover:text-heading ${center}`}
          >
            <GithubIcon size={22} className="flex-none" />
            <span className={`flex min-w-0 flex-col leading-tight ${label}`}>
              <span className="text-xs text-muted">github.com/</span>
              <span className="truncate text-sm font-bold text-heading">
                {repository.replace("github.com/", "")}
              </span>
            </span>
          </a>
        </SidebarGroup>
      </div>
    </aside>
  );
}

/** A titled block in the sidebar footer: clock, preferences or links. */
function SidebarGroup({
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
        className={`mb-1.5 px-3 font-mono text-[10px] font-bold tracking-[0.15em] text-muted uppercase ${label}`}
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
          center,
          isActive
            ? "border-border border-l-accent border-l-2 bg-bg font-bold text-heading"
            : "text-muted-strong hover:bg-bg hover:text-heading",
        ].join(" ")
      }
    >
      {badge}
      <span className={`min-w-0 leading-snug ${label}`}>{title}</span>
    </NavLink>
  );
}

function SettingRow({
  icon,
  label: text,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-3 px-3 py-2 ${center}`}
    >
      <span
        className={`flex items-center gap-3 text-sm font-semibold text-muted-strong ${label}`}
      >
        {icon}
        {text}
      </span>
      {children}
    </div>
  );
}
