import { Link } from "react-router";
import { site } from "~/config/site";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-baseline gap-3 px-4 py-4">
        <Link to="/" className="font-mono text-2xl font-bold text-marca">
          {site.nombre}
        </Link>
        <span className="text-sm text-tenue">{site.subtitulo}</span>
      </div>
    </header>
  );
}
