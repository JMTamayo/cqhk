import { modulos } from "~/config/modulos";
import { site } from "~/config/site";
import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
  return [
    { title: `${site.nombre} · ${site.subtitulo}` },
    { name: "description", content: site.descripcion },
  ];
}

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4">
      <section className="py-14">
        <p className="font-mono text-sm tracking-widest text-senal">
          CQ CQ CQ · HK
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
          Aprende radioafición en Colombia
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-tenue">
          <strong className="text-tinta">CQ</strong> es el llamado general en
          radio: «¿alguien me escucha?».{" "}
          <strong className="text-tinta">HK</strong> es el prefijo de Colombia.
          Este sitio es un llamado para quienes quieren empezar.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Módulos</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
          {modulos.map((modulo) => (
            <li
              key={modulo.slug}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-sm text-marca">
                  Módulo {modulo.numero}
                </span>
                {!modulo.disponible && (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-tenue">
                    Próximamente
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-lg font-semibold">{modulo.titulo}</h3>
              <p className="mt-1 text-sm text-tenue">{modulo.resumen}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
