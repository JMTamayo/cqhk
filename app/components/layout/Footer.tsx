import { site } from "~/config/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-4 py-6 text-sm text-tenue">
        <span>
          {site.nombre} · {site.subtitulo} · 73
        </span>
        <a href={site.repositorio} className="hover:text-marca">
          Código en GitHub
        </a>
      </div>
    </footer>
  );
}
