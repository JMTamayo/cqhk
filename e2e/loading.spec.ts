import { readFileSync } from "node:fs";
import { siteModules } from "../app/modules/registry";
import { expect, open, test } from "./site";

/** The longest plain sentence of a module's page: it gives its code away. */
function sentenceOf(slug: string): string {
  const content = readFileSync(`app/modules/${slug}/content/es.mdx`, "utf8")
    .split("\n")
    .filter((line) => !/^(import|export) /.test(line))
    .join("\n");
  const [longest] = content
    .split(/[^\p{L}\p{N} ,.;]+/u)
    .sort((a, b) => b.length - a.length);
  return longest.trim();
}

const sentences = new Map<string, string>(
  siteModules.map(({ slug }) => [slug, sentenceOf(slug)]),
);

for (const path of ["", ...sentences.keys()]) {
  test(`/${path} loads the code of ${path || "no module"}, and no other`, async ({
    page,
  }) => {
    const scripts: Promise<string>[] = [];
    page.on("response", (response) => {
      if (response.url().endsWith(".js")) scripts.push(response.text());
    });
    await open(page, path ? `es/${path}/` : "es/");
    await page.waitForLoadState("networkidle");

    const code = (await Promise.all(scripts)).join("\n");
    const loaded = [...sentences]
      .filter(([, sentence]) => code.includes(sentence))
      .map(([slug]) => slug);
    expect(loaded).toEqual(path ? [path] : []);
  });
}
