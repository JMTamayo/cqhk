import { PanelLeftClose } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { iconButton } from "~/components/ui/classes";
import { railMotion } from "./rail";
import { SiteLogo } from "./SiteLogo";
import { SiteNav, SiteSettings } from "./SiteNav";

/**
 * Desktop navigation (md and up). Collapsible to a rail of icons; on small
 * screens the MobileNav top bar takes its place. The width animates while the
 * icons stay put, the text fades and the toggle slides below the logo.
 */
export function Sidebar() {
  const { t } = useTranslation();
  // Undefined until first used, so nothing animates when the page loads.
  const [collapsed, setCollapsed] = useState<boolean>();
  const toggleLabel = collapsed ? t("nav.expand") : t("nav.collapse");

  return (
    <aside
      data-collapsed={collapsed}
      className={`group/side sticky top-0 flex h-screen w-64 flex-none flex-col gap-8 overflow-x-hidden overflow-y-auto border-r border-border bg-surface px-5 py-6 transition-[width,padding] data-[collapsed=true]:w-[72px] data-[collapsed=true]:px-3 max-md:hidden ${railMotion}`}
    >
      <div
        className={`relative flex-none transition-[padding-bottom] group-data-[collapsed=true]/side:pb-12 ${railMotion}`}
      >
        <SiteLogo />
        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          aria-expanded={!collapsed}
          aria-label={toggleLabel}
          title={toggleLabel}
          className={`absolute right-0 bottom-1 size-10 transition-[right,bottom] group-data-[collapsed=true]/side:right-[3px] group-data-[collapsed=true]/side:bottom-0 ${iconButton} ${railMotion}`}
        >
          <PanelLeftClose
            size={18}
            className={`transition-transform group-data-[collapsed=true]/side:rotate-180 ${railMotion}`}
          />
        </button>
      </div>

      <SiteNav />
      <div className="rail-swap mt-auto">
        <SiteSettings />
      </div>
    </aside>
  );
}
