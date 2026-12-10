/**
 * Ordered list of published modules. Adding a module means:
 *   1. add an entry here,
 *   2. create app/content/modules/<slug>/es.mdx and en.mdx,
 *   3. set `ready: true` once its content is done; until then its page
 *      shows an "under construction" notice instead of the MDX body.
 *
 * Kept free of browser and bundler code so react-router.config.ts can import
 * it to prerender every module page.
 */
export const moduleCatalog = [
  { number: 1, slug: "phonetic-alphabet", ready: false },
] as const;

export type ModuleSlug = (typeof moduleCatalog)[number]["slug"];
