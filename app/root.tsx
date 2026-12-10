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
import { Footer } from "~/components/layout/Footer";
import { Header } from "~/components/layout/Header";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={`${import.meta.env.BASE_URL}favicon.ico`} />
        <Meta />
        <Links />
      </head>
      <body className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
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
  let titulo = "Algo salió mal";
  let detalle = "Ocurrió un error inesperado.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    titulo = error.status === 404 ? "404 · Sin señal" : "Error";
    detalle =
      error.status === 404
        ? "No encontramos esta página. Revisa la dirección o vuelve al inicio."
        : error.statusText || detalle;
  } else if (import.meta.env.DEV && error instanceof Error) {
    detalle = error.message;
    stack = error.stack;
  }

  return (
    <main className="mx-auto max-w-5xl px-4 pt-16">
      <h1 className="text-3xl font-bold">{titulo}</h1>
      <p className="mt-2 text-tenue">{detalle}</p>
      {stack && (
        <pre className="mt-4 w-full overflow-x-auto rounded bg-slate-100 p-4">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
