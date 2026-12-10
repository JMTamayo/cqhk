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
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainLabel: "Main navigation",
    expand: "Expand menu",
    collapse: "Collapse menu",
  },
  home: {
    titleLead: "Amateur radio",
    titleIn: "in",
    place: "Colombia",
    call: "CQ CQ CQ, this is HK4ABC. Over.",
    answer: "HK4ABC, this is HK3XYZ. You are 5-9.",
  },
  modules: {
    moduleNumber: "Module {{number}}",
  },
  phoneticAlphabet: {
    lettersTitle: "The 26 letters",
    lettersHint: "Tap a letter to hear it. Letters in your word are marked.",
    lettersHintSilent: "Letters in your word are marked.",
    numbersTitle: "Numbers",
    numbersHint:
      "Between Spanish-speaking stations numbers are said in Spanish. In international contacts, use the ITU pronunciation shown under each one.",
    itu: "ITU",
    inYourText: "in your word",
  },
  speller: {
    label: "Spell a word or a call sign",
    placeholder: "Type here",
    clear: "Clear",
    result: "Spelled",
    empty:
      "Type your name, your city or your call sign to see how it is said on the radio.",
    onAir: "Say it on the air",
    listen: "Listen",
    stop: "Stop",
    copy: "Copy",
    copied: "Copied",
    unknownWord: "Eñe",
    unknown: "not in the alphabet",
  },
  clock: {
    utc: "UTC time",
  },
  construction: {
    title: "Under construction",
    module: "We are preparing the content of this module. Check back soon.",
    page: "We are preparing more content for this page. Check back soon.",
  },
  sidebar: {
    clock: "Date and time",
    preferences: "Preferences",
    links: "Links",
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
