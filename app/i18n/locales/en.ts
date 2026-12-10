import type { Translation } from "../types";

/** English UI strings. Must have exactly the same keys as `es`. */
export const en = {
  site: {
    tagline: "Amateur radio in Colombia",
    description:
      "Learn amateur radio in Colombia: call signs, licensing, bands, Q codes and your first on-air contact.",
  },
  nav: {
    home: "Home",
    languageLabel: "Language",
    skipToContent: "Skip to content",
  },
  home: {
    kicker: "CQ CQ CQ · HK",
    title: "Learn amateur radio in Colombia",
    intro:
      "CQ is the general call on the air: “is anyone listening?”. HK is Colombia's prefix. This site is a call to everyone who wants to get started.",
    modulesTitle: "Modules",
  },
  modules: {
    moduleNumber: "Module {{number}}",
    backToModules: "Back to modules",
    previous: "Previous",
    next: "Next",
  },
  phoneticAlphabet: {
    letter: "Letter",
    word: "Word",
    pronunciation: "Pronunciation",
  },
  footer: {
    sourceCode: "Source on GitHub",
  },
  errors: {
    notFoundTitle: "404 · No signal",
    notFoundDetail:
      "We couldn't find this page. Check the address or go back home.",
    genericTitle: "Something went wrong",
    genericDetail: "An unexpected error occurred.",
  },
} satisfies Translation;
