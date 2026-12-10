// Adapts the `react-router build` output to GitHub Pages.
//
// With basename "/cqhk/", React Router prerenders pages into
// build/client/cqhk/..., but GitHub Pages already serves build/client at
// /cqhk/. This script:
//   1. Moves the prerendered pages from build/client/cqhk/ to the root.
//   2. Writes build/client/index.html: a tiny page that sends /cqhk/ to the
//      visitor's last chosen language, or Spanish by default.
//   3. Writes build/client/404.html: a static page (no React) that adds the
//      language to URLs that lack one (/cqhk/modules/x -> /cqhk/es/modules/x)
//      and otherwise shows "not found" in the URL's language.
//
// Every real page is prerendered, so React Router's SPA fallback is not used.
// It is not reused as 404.html because it was rendered for "/" and would fail
// to hydrate on any other URL.
//
// Keep these values in sync with app/i18n/config.ts, app/config/site.ts and
// the errors.* strings in app/i18n/locales.
import {
  cpSync,
  existsSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const basePath = "/cqhk/";
const origin = "https://jmtamayo.github.io";
const locales = ["es", "en"];
const defaultLocale = "es";
const storageKey = "cqhk.locale";
const notFound = {
  es: {
    title: "404 · Sin señal",
    detail:
      "No encontramos esta página. Revisa la dirección o vuelve al inicio.",
    home: "Inicio",
  },
  en: {
    title: "404 · No signal",
    detail: "We couldn't find this page. Check the address or go back home.",
    home: "Home",
  },
};

const clientDir = "build/client";
const prerenderedDir = join(clientDir, basePath);

if (!existsSync(prerenderedDir)) {
  console.error("postbuild: unexpected build output. Did the basename change?");
  process.exit(1);
}

// 1. Prerendered pages to the root. The SPA fallback (index.html) is replaced.
cpSync(prerenderedDir, clientDir, { recursive: true });
rmSync(prerenderedDir, { recursive: true });

// The stored language, or the default, in variable `l`.
const preferredLocale = `var l;try{l=localStorage.getItem(${JSON.stringify(storageKey)})}catch(e){}if(${JSON.stringify(locales)}.indexOf(l)<0)l=${JSON.stringify(defaultLocale)};`;

// 2. Root redirect page.
const alternates = [
  ...locales.map(
    (l) =>
      `<link rel="alternate" hreflang="${l}" href="${origin}${basePath}${l}/">`,
  ),
  `<link rel="alternate" hreflang="x-default" href="${origin}${basePath}">`,
].join("");

writeFileSync(
  join(clientDir, "index.html"),
  `<!doctype html>
<html lang="${defaultLocale}">
<head>
<meta charset="utf-8">
<title>CQHK</title>
${alternates}
<script>(function(){${preferredLocale}location.replace(${JSON.stringify(basePath)}+l+"/")})()</script>
<noscript><meta http-equiv="refresh" content="0; url=${basePath}${defaultLocale}/"></noscript>
</head>
<body><a href="${basePath}${defaultLocale}/">CQHK</a></body>
</html>
`,
);

// 3. Static 404 page, styled with the site's CSS.
const css = readdirSync(join(clientDir, "assets")).find(
  (file) => file.startsWith("root-") && file.endsWith(".css"),
);
if (!css) {
  console.error("postbuild: site CSS (assets/root-*.css) not found.");
  process.exit(1);
}

const redirectOrLocalize = `(function(){var b=${JSON.stringify(basePath)},p=location.pathname;if(p.indexOf(b)!==0)return;var r=p.slice(b.length),m=r.match(/^(${locales.join("|")})(\\/|$)/);if(!m){${preferredLocale}location.replace(b+l+"/"+r+location.search+location.hash);return}document.documentElement.lang=m[1];document.addEventListener("DOMContentLoaded",function(){var s=document.querySelectorAll("[data-locale]");for(var i=0;i<s.length;i++)s[i].hidden=s[i].getAttribute("data-locale")!==m[1]})})()`;

// Same as themeInitScript in app/features/theme/theme.ts: honors a stored
// light/dark choice before first paint.
const themeInit = `try{var t=localStorage.getItem("cqhk.theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

const messages = locales
  .map(
    (l) => `<div data-locale="${l}"${l === defaultLocale ? "" : " hidden"}>
<h1 class="text-3xl font-bold tracking-tight text-heading">${notFound[l].title}</h1>
<p class="mt-2 text-muted">${notFound[l].detail}</p>
<a class="mt-6 inline-flex h-11 items-center bg-accent px-5 text-sm font-bold text-on-accent hover:brightness-110" href="${basePath}${l}/">${notFound[l].home}</a>
</div>`,
  )
  .join("\n");

writeFileSync(
  join(clientDir, "404.html"),
  `<!doctype html>
<html lang="${defaultLocale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>404 · CQHK</title>
<link rel="icon" href="${basePath}favicon.ico">
<link rel="stylesheet" href="${basePath}assets/${css}">
<meta name="color-scheme" content="light dark">
<script>${themeInit}</script>
<script>${redirectOrLocalize}</script>
</head>
<body>
<header class="border-b border-border bg-surface">
<div class="mx-auto max-w-5xl px-5 py-4"><a href="${basePath}" class="text-2xl font-bold tracking-tight text-heading">CQ<span class="text-accent-text">HK</span></a></div>
</header>
<main class="mx-auto w-full max-w-5xl px-5 pt-16">
${messages}
</main>
</body>
</html>
`,
);

console.log("postbuild: build/client is ready for GitHub Pages");
