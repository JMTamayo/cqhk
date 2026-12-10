import { PanelLeftClose } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SiteLogo } from "./SiteLogo";
import { SiteNav, SiteSettings } from "./SiteNav";

/**
 * Desktop navigation (md and up). Collapsible to a rail of icons; on small
 * screens the MobileNav top bar takes its place.
 */
export function Sidebar() {
  const { t } = useTranslation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      data-collapsed={collapsed}
      className="group/side sticky top-0 flex h-screen w-64 flex-none flex-col gap-8 border-r border-border bg-surface px-5 py-6 transition-[width] duration-200 data-[collapsed=true]:w-[72px] data-[collapsed=true]:px-3 max-md:hidden"
    >
      <div className="flex items-center justify-between gap-2 group-data-[collapsed=true]/side:flex-col">
        <SiteLogo />
        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          aria-expanded={!collapsed}
          aria-label={collapsed ? t("nav.expand") : t("nav.collapse")}
          title={collapsed ? t("nav.expand") : t("nav.collapse")}
          className="grid size-10 flex-none place-items-center border border-border text-heading hover:border-border-strong focus-visible:outline-2 focus-visible:outline-accent"
        >
          <PanelLeftClose
            size={18}
            className="transition-transform group-data-[collapsed=true]/side:rotate-180"
          />
        </button>
      </div>

      <SiteNav />
      <div className="mt-auto">
        <SiteSettings />
      </div>
    </aside>
  );
}
