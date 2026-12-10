/**
 * Ordered list of published modules. Adding a module means:
 *   1. add an entry here,
 *   2. create app/content/modules/<slug>/es.mdx and en.mdx.
 *
 * Kept free of browser and bundler code so react-router.config.ts can import
 * it to prerender every module page.
 */
export const moduleCatalog = [
  { number: 1, slug: "what-is-ham-radio" },
  { number: 2, slug: "phonetic-alphabet" },
] as const;

export type ModuleSlug = (typeof moduleCatalog)[number]["slug"];
