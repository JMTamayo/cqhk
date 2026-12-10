import type { Config } from "@react-router/dev/config";

export default {
  // GitHub Pages solo sirve archivos estáticos: no hay servidor.
  ssr: false,
  // Genera un HTML real por cada ruta al compilar (mejor para buscadores).
  prerender: true,
  // El sitio vive en https://jmtamayo.github.io/cqhk/
  basename: "/cqhk/",
} satisfies Config;
