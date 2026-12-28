// Adapts the `react-router build` output to GitHub Pages.
//
// With basename "/cqhk/", React Router prerenders pages into
// build/client/cqhk/..., but GitHub Pages already serves build/client at
// /cqhk/. This script:
//   1. Moves the prerendered pages from build/client/cqhk/ to the root.
//   2. Writes build/client/index.html: a tiny page that sends /cqhk/ to the
//      visitor's last chosen language, or else the browser's. Chats read it
//      without running it, so it carries the preview of the Spanish home.
//   3. Writes build/client/404.html: a static page (no React) that adds the
//      language to URLs that lack one (/cqhk/x -> /cqhk/es/x), drops the old
//      "modules/" segment (/cqhk/es/modules/x -> /cqhk/es/x) and otherwise
//      shows "not found" in the URL's language.
//   4. Writes build/client/sitemap.xml, for search engines, with every page.
//
// Every real page is prerendered, so React Router's SPA fallback is not used.
// It is not reused as 404.html because it was rendered for "/" and would fail
// to hydrate on any other URL.
//
// Languages, texts and styles come from the app itself: Node runs those
// TypeScript files directly (22.18 or later).
import {
  cpSync,
  existsSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, join } from "node:path";
import { primaryButton } from "../app/components/ui/classes.ts";
import { site } from "../app/config/site.ts";
import { themeInitScript } from "../app/features/theme/theme.ts";
import {
  defaultLocale,
  locales,
  preferredLocaleScript,
} from "../app/i18n/config.ts";
import { en } from "../app/i18n/locales/en.ts";
import { es } from "../app/i18n/locales/es.ts";

const { basePath, origin } = site;
const messagesByLocale = { es, en };

const clientDir = "build/client";
const prerenderedDir = join(clientDir, basePath);

if (!existsSync(prerenderedDir)) {
  console.error("postbuild: unexpected build output. Did the basename change?");
  process.exit(1);
}

// 1. Prerendered pages to the root. The SPA fallback (index.html) is replaced.
cpSync(prerenderedDir, clientDir, { recursive: true });
rmSync(prerenderedDir, { recursive: true });

// 2. Root redirect page.
const home = readFileSync(join(clientDir, defaultLocale, "index.html"), "utf8");
const preview = home.match(
  /<title>[^<]*<\/title>|<meta (?:name="(?:description|twitter:)|property="og:)[^>]*>/g,
);
if (!preview?.some((tag) => tag.includes("og:image"))) {
  console.error("postbuild: the home page has no preview tags to copy.");
  process.exit(1);
}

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
${preview.join("\n")}
${alternates}
<script>(function(){location.replace(${JSON.stringify(basePath)}+${preferredLocaleScript}+"/")})()</script>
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

const redirectOrLocalize = `(function(){var b=${JSON.stringify(basePath)},p=location.pathname;if(p.indexOf(b)!==0)return;var r=p.slice(b.length),m=r.match(/^(${locales.join("|")})(\\/|$)/);var n=(m?r:${preferredLocaleScript}+"/"+r).replace(/^([^/]+\\/)modules\\/(?=.)/,"$1");if(n!==r){location.replace(b+n+location.search+location.hash);return}document.documentElement.lang=m[1];document.addEventListener("DOMContentLoaded",function(){var s=document.querySelectorAll("[data-locale]");for(var i=0;i<s.length;i++)s[i].hidden=s[i].getAttribute("data-locale")!==m[1]})})()`;

const messages = locales
  .map(
    (l) => `<div data-locale="${l}"${l === defaultLocale ? "" : " hidden"}>
<h1 class="text-3xl font-bold tracking-tight text-heading">${messagesByLocale[l].errors.notFoundTitle}</h1>
<p class="mt-2 text-muted">${messagesByLocale[l].errors.notFoundDetail}</p>
<a class="mt-6 ${primaryButton}" href="${basePath}${l}/">${messagesByLocale[l].nav.home}</a>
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
<link rel="icon" href="${basePath}favicon.ico" sizes="32x32">
<link rel="icon" href="${basePath}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${basePath}assets/${css}">
<meta name="color-scheme" content="light dark">
<script>${themeInitScript}</script>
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

// 4. Sitemap, from the canonical and alternate links of each page.
const pages = locales.flatMap((locale) =>
  readdirSync(join(clientDir, locale), { recursive: true })
    .filter((file) => basename(file) === "index.html")
    .sort()
    .map((file) => join(clientDir, locale, file)),
);
const urls = pages.map((page) => {
  const links = readFileSync(page, "utf8").match(/<link [^>]*>/g) ?? [];
  const attribute = (tag, name) =>
    tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1];
  const canonical = links.find((tag) => attribute(tag, "rel") === "canonical");
  if (!canonical) {
    console.error(`postbuild: ${page} has no canonical link.`);
    process.exit(1);
  }
  const versions = links
    .filter((tag) => attribute(tag, "hreflang"))
    .map(
      (tag) =>
        `<xhtml:link rel="alternate" hreflang="${attribute(tag, "hreflang")}" href="${attribute(tag, "href")}"/>`,
    );
  return `<url>
<loc>${attribute(canonical, "href")}</loc>
${versions.join("\n")}
</url>`;
});

writeFileSync(
  join(clientDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`,
);

console.log("postbuild: build/client is ready for GitHub Pages");
