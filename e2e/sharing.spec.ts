import { absoluteUrl } from "../app/config/site";
import { locales } from "../app/i18n/config";
import { siteModules } from "../app/modules/registry";
import { expect, test, texts } from "./site";

// Chats and search engines read the pages without running them, so these
// tests ask for the files instead of opening them in the browser.

const paths = locales.flatMap((locale) => [
  `${locale}/`,
  ...siteModules.map(({ slug }) => `${locale}/${slug}/`),
]);

/** The content of a page's `<meta>` tag, by its name or property. */
const metaOf = (html: string, name: string) =>
  html.match(
    new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`),
  )?.[1];

/** Where the tested copy of the site has a public address. */
const local = (url = "") => url.replace(absoluteUrl(), "");

for (const path of ["", ...paths]) {
  test(`/${path} has a preview to share`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    const locale = path.startsWith("en") ? "en" : "es";

    expect(html).toContain(`<title>${metaOf(html, "og:title")}</title>`);
    expect(metaOf(html, "og:title")).toContain("CQHK");
    expect(metaOf(html, "og:description")).toBe(metaOf(html, "description"));
    expect(metaOf(html, "og:url")).toBe(absoluteUrl(path || "es/"));
    expect(metaOf(html, "og:image:alt")).toContain(texts[locale].site.tagline);

    const address = metaOf(html, "og:image");
    expect(address).toBe(absoluteUrl(`share/${locale}.png`));
    const picture = await request.get(local(address));
    expect(picture.status()).toBe(200);
    const bytes = await picture.body();
    // WhatsApp leaves out the pictures that are too heavy.
    expect(bytes.length).toBeLessThan(300_000);
    // A PNG file has its size right after its signature.
    expect(String(bytes.readUInt32BE(16))).toBe(metaOf(html, "og:image:width"));
    expect(String(bytes.readUInt32BE(20))).toBe(
      metaOf(html, "og:image:height"),
    );
  });
}

test("the sitemap lists every page, and only pages", async ({ request }) => {
  const response = await request.get("sitemap.xml");
  expect(response.headers()["content-type"]).toContain("xml");
  const sitemap = await response.text();

  const listed = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, url]) =>
    local(url),
  );
  expect(listed.sort()).toEqual([...paths].sort());

  for (const [, url] of sitemap.matchAll(/href="([^"]*)"/g)) {
    expect((await request.get(local(url))).status(), url).toBe(200);
  }
});
