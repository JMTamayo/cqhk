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
    answer: "HK4ABC, this is HK3XYZ. You are 5-9. Over.",
    start: {
      title: "Start here",
      step: "Step {{number}}",
      more: "We are preparing more steps.",
    },
  },
  modules: {
    moduleNumber: "Module {{number}}",
  },
  clock: {
    title: "Date and time",
    date: "Date",
    time: "Time",
    zone: "Time zone",
    local: "Local",
    utc: "UTC",
    utcNote: "world standard",
    add: "Add a place",
    change: "Change place",
    remove: "Remove {{place}}",
    ahead: "<b>{{place}}</b> is <b>{{gap}} ahead</b> of you",
    behind: "<b>{{place}}</b> is <b>{{gap}} behind</b> you",
    sameTime: "<b>{{place}}</b> has <b>your same time</b>",
    hours_one: "{{count}} hour",
    hours_other: "{{count}} hours",
    distance: "{{distance}} km by the shortest way",
    search: "Country, city or prefix",
    noMatch: "No place matches.",
    map: {
      drawing:
        "World map. The dark part is where it is night. The vertical line is the Greenwich meridian, the reference for UTC. A dotted line joins your zone and the place you add.",
      day: "daytime",
      night: "night",
    },
  },
  construction: {
    title: "Under construction",
    module: "We are preparing the content of this module. Check back soon.",
  },
  sidebar: {
    preferences: "Preferences",
    links: "Links",
  },
  links: {
    newTab: "opens in a new tab",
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
