/**
 * Spanish UI strings. This is the reference locale: its shape defines the
 * `Translation` type, so every other locale must provide the same keys.
 *
 * Only short interface text belongs here. Long-form module content lives in
 * app/content/modules/<slug>/<locale>.mdx.
 */
export const es = {
  site: {
    tagline: "Radioafición en Colombia",
    description:
      "Sitio educativo para aprender radioafición en Colombia: indicativos, licencias, bandas, código Q y tu primer contacto al aire.",
  },
  nav: {
    home: "Inicio",
    languageLabel: "Idioma",
    skipToContent: "Saltar al contenido",
    mainLabel: "Navegación principal",
    expand: "Expandir menú",
    collapse: "Contraer menú",
  },
  home: {
    kicker: "CQ CQ CQ · HK",
    title: "Aprende radioafición en Colombia",
    intro:
      "CQ es el llamado general en radio: «¿alguien me escucha?». HK es el prefijo de Colombia. Este sitio es un llamado para quienes quieren empezar.",
    modulesTitle: "Módulos",
    start: "Empezar el módulo 1",
  },
  modules: {
    moduleNumber: "Módulo {{number}}",
    previous: "Anterior",
    next: "Siguiente",
    navLabel: "Navegación entre módulos",
  },
  phoneticAlphabet: {
    letter: "Letra",
    word: "Palabra",
    pronunciation: "Pronunciación",
  },
  speller: {
    title: "Deletrea tu indicativo",
    intro:
      "Escribe un indicativo y míralo en alfabeto fonético, como se dice al aire.",
    label: "Indicativo",
    hint: "Solo letras y números, por ejemplo HK4ABC.",
    empty: "Escribe un indicativo para verlo deletreado.",
  },
  theme: {
    label: "Tema",
    system: "Sistema",
    light: "Claro",
    dark: "Oscuro",
  },
  errors: {
    notFoundTitle: "404 · Sin señal",
    notFoundDetail:
      "No encontramos esta página. Revisa la dirección o vuelve al inicio.",
    genericTitle: "Algo salió mal",
    genericDetail: "Ocurrió un error inesperado.",
  },
} as const;
