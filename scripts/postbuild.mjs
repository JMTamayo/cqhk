// Ajusta la salida de `react-router build` para GitHub Pages.
//
// Con basename "/cqhk/", React Router pre-renderiza las páginas en
// build/client/cqhk/…, pero GitHub Pages ya sirve la carpeta build/client
// bajo /cqhk/. Este script:
//   1. Convierte el "SPA fallback" (build/client/index.html) en 404.html,
//      para que cualquier ruta desconocida cargue la app y muestre el 404.
//   2. Sube las páginas pre-renderizadas de build/client/cqhk/ a la raíz.
import { cpSync, existsSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";

const cliente = "build/client";
const prerenderizado = join(cliente, "cqhk");

if (!existsSync(prerenderizado)) {
  console.error(`postbuild: no existe ${prerenderizado}. ¿Cambió el basename?`);
  process.exit(1);
}

renameSync(join(cliente, "index.html"), join(cliente, "404.html"));
cpSync(prerenderizado, cliente, { recursive: true });
rmSync(prerenderizado, { recursive: true });

console.log("postbuild: salida lista para GitHub Pages en build/client");
