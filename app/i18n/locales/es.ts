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
    call: "CQ CQ CQ, aquí HK4ABC. Adelante.",
    answer: "HK4ABC, aquí HK3XYZ. Lo copio 5-9. Adelante.",
    start: {
      title: "Empieza aquí",
      step: "Paso {{number}}",
      more: "Estamos preparando más pasos.",
    },
  },
  modules: {
    moduleNumber: "Módulo {{number}}",
  },
  clock: {
    title: "Fecha y hora",
    date: "Fecha",
    time: "Hora",
    zone: "Zona horaria",
    local: "Local",
    utc: "UTC",
    utcNote: "estándar mundial",
    add: "Agregar un lugar",
    change: "Cambiar lugar",
    remove: "Quitar {{place}}",
    ahead: "<b>{{place}}</b> va <b>{{gap}} adelante</b> de ti",
    behind: "<b>{{place}}</b> va <b>{{gap}} atrás</b> de ti",
    sameTime: "<b>{{place}}</b> tiene <b>tu misma hora</b>",
    hours_one: "{{count}} hora",
    hours_other: "{{count}} horas",
    distance: "{{distance}} km por el camino más corto",
    search: "País, ciudad o prefijo",
    noMatch: "Ningún lugar coincide.",
    map: {
      drawing:
        "Mapa del mundo. La parte oscura es donde es de noche. La línea vertical es el meridiano de Greenwich, la referencia de UTC. Una línea punteada une tu zona con el lugar que agregues.",
      day: "de día",
      night: "de noche",
    },
  },
  construction: {
    title: "En construcción",
    module: "Estamos preparando el contenido de este módulo. Vuelve pronto.",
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
