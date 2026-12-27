import { index, type RouteConfig, route } from "@react-router/dev/routes";
import { siteModules } from "./modules/registry";

export default [
  // "/" sends the visitor to their language. In production this is handled by
  // a static page from scripts/postbuild.mjs; this route covers `npm run dev`.
  index("routes/root-redirect.tsx"),
  route(":lang", "routes/locale-layout.tsx", [
    index("routes/home.tsx"),
    // One route per module, so each page loads only its own module's code.
    ...siteModules.map(({ slug }) => route(slug, `modules/${slug}/page.tsx`)),
    route(":slug", "routes/not-found.tsx"),
  ]),
] satisfies RouteConfig;
