import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LocaleProvider } from "~/i18n/LocaleProvider";
import { ContentLink, ExternalLink } from "./ExternalLink";

const render = (link: ReactNode) =>
  renderToStaticMarkup(<LocaleProvider locale="es">{link}</LocaleProvider>);

describe("ContentLink", () => {
  it("opens other sites in a new tab and says so", () => {
    const html = render(
      <ContentLink href="https://www.itu.int/">UIT</ContentLink>,
    );
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener"');
    expect(html).toContain("(se abre en una pestaña nueva)");
  });

  it.each([
    "#consejos",
    "/cqhk/es/",
    "../otro/",
    "mailto:hk4abc@example.com",
    "https://jmtamayo.github.io/cqhk/es/",
  ])("keeps %s in the same tab", (href) => {
    expect(render(<ContentLink href={href}>x</ContentLink>)).not.toContain(
      "target",
    );
  });
});

describe("ExternalLink", () => {
  it("adds the new tab notice to its label", () => {
    const html = render(<ExternalLink href="https://x.org" label="X" />);
    expect(html).toContain('aria-label="X (se abre en una pestaña nueva)"');
  });
});
