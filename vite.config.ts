import { fileURLToPath } from "node:url";
import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  // Must match `basename` in react-router.config.ts.
  base: "/cqhk/",
  plugins: [
    // MDX must compile before React Router and the React transform see it.
    { enforce: "pre", ...mdx() },
    tailwindcss(),
    reactRouter(),
  ],
  resolve: {
    tsconfigPaths: true,
    // tsconfig paths only apply to TS files; MDX imports need an explicit alias.
    alias: { "~": fileURLToPath(new URL("./app", import.meta.url)) },
  },
});
