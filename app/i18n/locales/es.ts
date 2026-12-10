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
    menu: "Menú",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    mainLabel: "Navegación principal",
    expand: "Expandir menú",
    collapse: "Contraer menú",
  },
  home: {
    titleLead: "Radioafición",
    titleIn: "en",
    place: "Colombia",
    call: "CQ CQ CQ, aquí HK4ABC. Cambio.",
    answer: "HK4ABC, aquí HK3XYZ. Lo copio 5-9.",
  },
  modules: {
    moduleNumber: "Módulo {{number}}",
  },
  phoneticAlphabet: {
    letter: "Letra",
    word: "Palabra",
    pronunciation: "Pronunciación",
  },
  speller: {
    label: "Indicativo",
    hint: "Solo letras y números, por ejemplo HK4ABC.",
    empty: "Escribe un indicativo para verlo deletreado.",
  },
  clock: {
    utc: "Hora UTC",
  },
  construction: {
    title: "En construcción",
    module: "Estamos preparando el contenido de este módulo. Vuelve pronto.",
    page: "Estamos preparando más contenido para esta página. Vuelve pronto.",
  },
  sidebar: {
    clock: "Fecha y hora",
    preferences: "Preferencias",
    links: "Enlaces",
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
