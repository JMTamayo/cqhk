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
import { SiteShell } from "~/components/layout/SiteShell";
import { NotFound } from "~/components/NotFound";
import { getI18n } from "~/i18n/i18n";
import { useLocale } from "~/i18n/locale";

export function Layout({ children }: { children: React.ReactNode }) {
  const locale = useLocale();

  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={`${import.meta.env.BASE_URL}favicon.ico`} />
        <Meta />
        <Links />
      </head>
      <body className="flex min-h-screen flex-col">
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
      <SiteShell locale={locale}>
        <NotFound />
      </SiteShell>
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
    <SiteShell locale={locale}>
      <main className="mx-auto max-w-5xl px-4 pt-16">
        <h1 className="text-3xl font-bold">{t("errors.genericTitle")}</h1>
        <p className="mt-2 text-muted">{detail}</p>
        {stack && (
          <pre className="mt-4 w-full overflow-x-auto rounded bg-slate-100 p-4">
            <code>{stack}</code>
          </pre>
        )}
      </main>
    </SiteShell>
  );
}
