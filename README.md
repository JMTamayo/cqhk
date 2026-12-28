# CQHK · Amateur radio in Colombia

A modular educational site about amateur radio in Colombia, for people who are just getting started. The site is available in Spanish (default) and English.

**CQ** is the general call on the air ("is anyone listening?") and **HK** is Colombia's prefix. _CQ HK_ is a call to Colombian stations.

Published with GitHub Pages at https://jmtamayo.github.io/cqhk/.

## Stack

- **React 19 + TypeScript** with **React Router 8** in framework mode, prerendered with no server.
- **Vite 8** to build.
- **Tailwind CSS v4** for styling, with `@tailwindcss/typography` for module content. Design tokens live in `app/app.css`: colors from Bearded Theme "Arc" (dark) and "Arc claro" (light), each defined once with `light-dark()`. The theme follows the system until the visitor switches to the other one with the sidebar button; switching back follows the system again.
- **i18next + react-i18next** for interface text, with type-checked keys.
- **MDX** for module content: Markdown that can embed React components.
- **Lucide** (`lucide-react`) for icons. The few it lacks (the handheld radio logo, the GitHub mark) are drawn in the same style in `app/components/ui/icons.tsx`.
- **Biome** for linting and formatting, **Vitest** for unit tests and **Playwright** for tests in the browser.

## Development

Requires Node 22.18 or later (see `.nvmrc`). Run `make` to list the shortcuts:

```bash
make install    # install dependencies
make dev        # dev server with live reload
make test       # unit tests
make check      # lint, types, unit tests and build
make e2e        # build the site and test it in Chrome
make preview    # build and serve the production site at http://localhost:4173/cqhk/
make format     # fix formatting
```

## Languages and URLs

Every page exists once per language:

```
/cqhk/                       -> redirects to the last chosen language, else the browser's, else Spanish
/cqhk/es/                    Spanish home
/cqhk/en/<slug>/             English module page
```

- **Interface text** (menus, buttons, labels) lives in `app/i18n/locales/es.ts` and `en.ts`. Spanish is the reference: if `en.ts` misses a key, the type check fails.
- **Module content** lives in `app/modules/<slug>/content/es.mdx` and `en.mdx`, and the text of its interactive parts in `app/modules/<slug>/i18n/`.
- The language switcher links to the same page in the other language and remembers the choice in `localStorage`.
- **Titles, descriptions and the preview shown when a page is shared** come from `pageMeta` in `app/i18n/meta.ts`, with the pictures in `public/share/`. The build writes `sitemap.xml` from the same tags, so new pages are included on their own.

## Project structure

```
app/
├── root.tsx                  HTML document and error page
├── routes.ts                 route list
├── routes/                   one file per page
├── components/               shared components (layout, switchers, UI pieces)
├── features/                 one folder per site feature (home, clock, theme, memory)
├── modules/                  one folder per module with its page, plus registry.ts listing them
├── i18n/                     languages, UI strings and per-page SEO tags
└── config/site.ts            site-wide constants
scripts/postbuild.mjs         adapts the build output to GitHub Pages
e2e/                          browser tests, and a server that imitates GitHub Pages
.github/workflows/            CI on every PR, deploy on merge to main
```

Shared styles (buttons) live in `app/components/ui/classes.ts`; reuse them instead of copying classes. Links to other sites use `ExternalLink`, which opens a new tab; links in MDX content get it on their own. Unit tests sit next to the code they check, as `*.test.ts` or `*.test.tsx`.

The browser tests in `e2e/` run against the built site, on desktop and phone sizes. `make e2e` uses the Chrome installed on your computer; CI also runs them in WebKit, the engine of Safari. Every page of every module is opened there without adding anything.

## Adding a module

Everything a module needs lives in `app/modules/<slug>/`:

```
app/modules/<slug>/
├── module.ts          slug, icon, whether it is ready, and `meta`: title, summary and step
├── page.tsx           its route: brings together the content and strings below
├── content/es.mdx     the page in Spanish
├── content/en.mdx     the page in English
├── i18n/es.ts, en.ts  text of the interactive parts (`en` must match `es`)
└── components/        the module's own React components
```

1. Create the folder, using `phonetic-alphabet` as a model.
2. Add the module to the list in `app/modules/registry.ts`, where its position is its number, and its strings to the `Strings` type below it.
3. Open `content/*.mdx` with a component of the module built on `IntroCard` (`app/components/intro/`): it holds the title of the page, a message instead of the name of the module, beside an animation.
4. Set `ready: true` once the content is done; until then the page shows an "under construction" notice.

The sidebar, the steps on the home page (`meta.step`, once it is ready), prerendering and routes pick it up from there. In a component, `useTranslation("<slug>")` gives type-checked access to the module's strings.

Every page loads `module.ts`, so keep it light: anything else a module needs goes through its `page.tsx`, which only its own page loads.

## Contributing

`main` is protected: every change goes through a pull request that must pass CI, and merges are squashed. Code, comments, commits and pull requests are written in English.

To report a security problem, see [SECURITY.md](SECURITY.md).

## License

- **Code:** [MIT](LICENSE).
- **Texts** (module content and interface text, in `app/modules/*/content/`, `app/modules/*/i18n/` and `app/i18n/locales/`): [Creative Commons Attribution 4.0](LICENSE-CONTENT). Reuse them as you like, giving credit to CQHK with a link to https://jmtamayo.github.io/cqhk/.

The site also builds on other people's work, which keeps its own license:

- [B612 and B612 Mono](https://github.com/polarsys/b612) typefaces: SIL Open Font License 1.1.
- [Lucide](https://lucide.dev) icons: ISC.
- [Bearded Theme](https://github.com/BeardedBear/bearded-theme), whose "Arc" variant the colors start from: GPL-3.0.
- [Natural Earth](https://www.naturalearthdata.com) coastlines for the world map: public domain, read from [world-atlas](https://github.com/topojson/world-atlas) (ISC).
