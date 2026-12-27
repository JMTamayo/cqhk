import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { MobileNav } from "./MobileNav";
import { Sidebar } from "./Sidebar";

/** The page frame: navigation and content. */
export function SiteShell({ children }: { children: ReactNode }) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen md:flex">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:m-2 focus:bg-surface focus:p-2"
      >
        {t("nav.skipToContent")}
      </a>
      <MobileNav />
      <Sidebar />
      <main
        id="content"
        className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 md:px-12 md:py-10 2xl:px-16 2xl:py-12"
      >
        {/* Grows with the screen up to 1600px so large monitors are not half empty. */}
        <div className="mx-auto flex max-w-[1600px] flex-col gap-7 2xl:gap-10">
          {children}
        </div>
      </main>
    </div>
  );
}
