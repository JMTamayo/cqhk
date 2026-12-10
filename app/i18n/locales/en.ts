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
    mainLabel: "Main navigation",
    expand: "Expand menu",
    collapse: "Collapse menu",
  },
  home: {
    kicker: "CQ CQ CQ · HK",
    title: "Learn amateur radio in Colombia",
    intro:
      "CQ is the general call on the air: “is anyone listening?”. HK is Colombia's prefix. This site is a call to everyone who wants to get started.",
    modulesTitle: "Modules",
    start: "Start module 1",
  },
  modules: {
    moduleNumber: "Module {{number}}",
    previous: "Previous",
    next: "Next",
    navLabel: "Module navigation",
  },
  phoneticAlphabet: {
    letter: "Letter",
    word: "Word",
    pronunciation: "Pronunciation",
  },
  speller: {
    title: "Spell your call sign",
    intro:
      "Type a call sign and see it in the phonetic alphabet, the way it is said on the air.",
    label: "Call sign",
    hint: "Letters and numbers only, for example HK4ABC.",
    empty: "Type a call sign to see it spelled out.",
  },
  theme: {
    label: "Theme",
    system: "System",
    light: "Light",
    dark: "Dark",
  },
  errors: {
    notFoundTitle: "404 · No signal",
    notFoundDetail:
      "We couldn't find this page. Check the address or go back home.",
    genericTitle: "Something went wrong",
    genericDetail: "An unexpected error occurred.",
  },
} satisfies Translation;
