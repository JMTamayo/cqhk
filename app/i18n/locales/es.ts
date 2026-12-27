/**
 * Spanish UI strings. This is the reference locale: its shape defines the
 * `Translation` type, so every other locale must provide the same keys.
 *
 * Only short interface text belongs here. Long-form module content lives in
 * app/modules/<slug>/content/<locale>.mdx, and a module's own interface text
 * in app/modules/<slug>/i18n/.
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
  clock: {
    title: "Fecha y hora UTC",
    note: "La hora que usan los radioaficionados de todo el mundo en sus registros. En Colombia son cinco horas menos.",
  },
  construction: {
    title: "En construcción",
    module: "Estamos preparando el contenido de este módulo. Vuelve pronto.",
    page: "Estamos preparando más contenido para esta página. Vuelve pronto.",
  },
  sidebar: {
    preferences: "Preferencias",
    links: "Enlaces",
  },
  links: {
    newTab: "se abre en una pestaña nueva",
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
