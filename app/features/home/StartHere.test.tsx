import { Radio } from "lucide-react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it } from "vitest";
import { LocaleProvider } from "~/i18n/LocaleProvider";
import type { ModuleEntry } from "~/modules/content";
import { StartHere } from "./StartHere";

const entry = (slug: string, number: number, ready = true): ModuleEntry => ({
  slug,
  number,
  ready,
  icon: Radio,
  meta: {
    title: slug,
    summary: "",
    step: { title: `Learn ${slug}`, text: "" },
  },
  Content: () => null,
});

const render = (modules: ModuleEntry[]) =>
  renderToStaticMarkup(
    <LocaleProvider locale="en">
      <MemoryRouter initialEntries={["/en"]}>
        <Routes>
          <Route path=":lang" element={<StartHere modules={modules} />} />
        </Routes>
      </MemoryRouter>
    </LocaleProvider>,
  );

describe("StartHere", () => {
  it("links the modules in order, in the page's language", () => {
    const html = render([entry("one", 1), entry("two", 2)]);
    const links = [...html.matchAll(/href="([^"]+)"/g)].map(([, to]) => to);
    expect(links).toEqual(["/en/one", "/en/two"]);
  });

  it("leaves out the unfinished ones without skipping a step", () => {
    const html = render([
      entry("one", 1),
      entry("two", 2, false),
      entry("three", 3),
    ]);
    expect(html).not.toContain("Learn two");
    expect(html).toContain("Step 2");
    expect(html).not.toContain("Step 3");
  });
});
