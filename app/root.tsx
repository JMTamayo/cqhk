import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { PageHeader } from "~/components/layout/PageHeader";
import { SiteShell } from "~/components/layout/SiteShell";
import { NotFound } from "~/components/NotFound";
import { themeInitScript } from "~/features/theme/theme";
import { getI18n } from "~/i18n/i18n";
import { LocaleProvider } from "~/i18n/LocaleProvider";
import { useLocale } from "~/i18n/locale";

export function Layout({ children }: { children: React.ReactNode }) {
  const locale = useLocale();

  return (
    // The theme script may set data-theme before React hydrates.
    <html lang={locale} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <script
          // Runs before first paint to avoid a flash of the wrong theme.
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static, built from constants.
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        {/* The .ico is for browsers that cannot show an SVG on the tab. */}
        <link
          rel="icon"
          href={`${import.meta.env.BASE_URL}favicon.ico`}
          sizes="32x32"
        />
        <link
          rel="icon"
          href={`${import.meta.env.BASE_URL}favicon.svg`}
          type="image/svg+xml"
        />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const locale = useLocale();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <LocaleProvider locale={locale}>
        <SiteShell>
          <NotFound />
        </SiteShell>
      </LocaleProvider>
    );
  }

  const { t } = getI18n(locale);
  const detail =
    import.meta.env.DEV && error instanceof Error
      ? error.message
      : t("errors.genericDetail");
  const stack =
    import.meta.env.DEV && error instanceof Error ? error.stack : undefined;

  return (
    <LocaleProvider locale={locale}>
      <SiteShell>
        <PageHeader title={t("errors.genericTitle")} />
        <p className="text-muted">{detail}</p>
        {stack && (
          <pre className="w-full overflow-x-auto border border-border bg-surface p-4 text-sm">
            <code>{stack}</code>
          </pre>
        )}
      </SiteShell>
    </LocaleProvider>
  );
}
