import { describe, expect, it, vi } from "vitest";
import {
  localeOrDefault,
  localeStorageKey,
  preferredLocaleScript,
} from "./config";
import { preferredLocale, switchLocaleInPath } from "./locale";

function stubBrowser(languages: string[] | undefined, stored?: string) {
  vi.stubGlobal("navigator", { languages });
  vi.stubGlobal("localStorage", {
    getItem: (key: string) =>
      key === localeStorageKey ? (stored ?? null) : null,
  });
}

/** What the static pages of scripts/postbuild.mjs answer. */
const fromScript = () => new Function(`return ${preferredLocaleScript}`)();

// The app and the static pages decide on their own, so every case checks both.
describe("preferred language", () => {
  it.each([
    ["the first browser language we speak", ["fr-FR", "en-US", "es"], "en"],
    ["any region and case", ["ES-mx"], "es"],
    ["Spanish when we speak none", ["pt-BR", "fr"], "es"],
    ["Spanish when the browser says nothing", undefined, "es"],
  ])("is %s", (_, languages, expected) => {
    stubBrowser(languages);
    expect(preferredLocale()).toBe(expected);
    expect(fromScript()).toBe(expected);
  });

  it("is the one chosen in the switcher, over the browser's", () => {
    stubBrowser(["en-US"], "es");
    expect(preferredLocale()).toBe("es");
    expect(fromScript()).toBe("es");
  });

  it("ignores a stored value we do not know", () => {
    stubBrowser(["en-US"], "xx");
    expect(preferredLocale()).toBe("en");
    expect(fromScript()).toBe("en");
  });

  it("works when storage is blocked", () => {
    vi.stubGlobal("navigator", { languages: ["en-US"] });
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("blocked");
      },
    });
    expect(preferredLocale()).toBe("en");
    expect(fromScript()).toBe("en");
  });
});

describe("localeOrDefault", () => {
  it("keeps a language we speak and falls back to Spanish", () => {
    expect(localeOrDefault("en")).toBe("en");
    expect(localeOrDefault("xx")).toBe("es");
    expect(localeOrDefault(undefined)).toBe("es");
  });
});

describe("switchLocaleInPath", () => {
  it.each([
    ["/es/modules/x", "en", "/en/modules/x"],
    ["/es", "en", "/en"],
    ["/", "es", "/es"],
    ["/modules/x", "en", "/en/modules/x"],
  ] as const)("%s in %s is %s", (path, locale, expected) => {
    expect(switchLocaleInPath(path, locale)).toBe(expected);
  });
});
