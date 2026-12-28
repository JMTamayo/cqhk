// Serves build/client the way GitHub Pages does, which `vite preview` does not:
// folders answer with their index.html, a folder without its final slash
// redirects to it, and anything missing gets 404.html with status 404.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const root = "build/client";
const base = "/cqhk/";
const port = Number(process.env.PORT ?? 4174);

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};

if (!existsSync(join(root, "index.html"))) {
  console.error("There is no built site to test. Run `make build` first.");
  process.exit(1);
}

createServer((request, response) => {
  const { pathname, search } = new URL(request.url ?? "/", "http://localhost");
  const send = (status: number, file: string) => {
    response.writeHead(status, {
      "content-type": types[extname(file)] ?? "application/octet-stream",
    });
    createReadStream(file).pipe(response);
  };

  const inside = pathname.startsWith(base);
  // normalize() on an absolute path cannot climb above it.
  const path = normalize(`/${decodeURIComponent(pathname.slice(base.length))}`);
  const file = join(root, path);

  if (inside && existsSync(file)) {
    if (!statSync(file).isDirectory()) return send(200, file);
    if (!pathname.endsWith("/")) {
      response.writeHead(301, { location: `${pathname}/${search}` });
      return response.end();
    }
    const index = join(file, "index.html");
    if (existsSync(index)) return send(200, index);
  }
  send(404, join(root, "404.html"));
}).listen(port, "127.0.0.1");
