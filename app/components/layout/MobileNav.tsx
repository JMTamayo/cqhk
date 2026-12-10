import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router";
import { SiteLogo } from "./SiteLogo";
import { SiteNav, SiteSettings } from "./SiteNav";

const iconButton =
  "grid size-11 flex-none place-items-center border border-border bg-surface text-heading hover:border-border-strong focus-visible:outline-2 focus-visible:outline-accent";

/**
 * Small-screen navigation: a top bar with the logo and a menu button that
 * opens the sidebar's content as a full-screen menu. It is a modal <dialog>,
 * so the browser handles focus, Esc and hiding the page behind it.
 */
export function MobileNav() {
  const { t } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();

  // Close after navigating (a page link or a language switch).
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on route change
  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-surface px-4 md:hidden">
      <SiteLogo compact />
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        aria-label={t("nav.openMenu")}
        className={iconButton}
      >
        <Menu size={22} />
      </button>

      {/* Full-screen menu. Its top row mirrors the bar, so the close button
          sits exactly where the menu button was. Esc closes it natively. */}
      <dialog
        ref={dialog}
        id="mobile-menu"
        aria-label={t("nav.menu")}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-surface p-0 text-text"
      >
        <div className="flex min-h-full flex-col gap-7 px-4 pb-6">
          <div className="-mx-4 flex h-16 flex-none items-center justify-between border-b border-border px-4">
            <SiteLogo compact />
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={t("nav.closeMenu")}
              className={iconButton}
            >
              <X size={20} />
            </button>
          </div>
          <SiteNav />
          <div className="mt-auto">
            <SiteSettings />
          </div>
        </div>
      </dialog>
    </header>
  );
}
