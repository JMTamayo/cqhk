import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [
  // "/" sends the visitor to their language. In production this is handled by
  // a static page from scripts/postbuild.mjs; this route covers `npm run dev`.
  index("routes/root-redirect.tsx"),
  route(":lang", "routes/locale-layout.tsx", [
    index("routes/home.tsx"),
    route("modules/:slug", "routes/module.tsx"),
  ]),
] satisfies RouteConfig;
