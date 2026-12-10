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
    lettersTitle: "Las 26 letras",
    lettersHint:
      "Toca una letra para escucharla. Las de tu palabra quedan marcadas.",
    lettersHintSilent: "Las letras de tu palabra quedan marcadas.",
    numbersTitle: "Los números",
    numbersHint:
      "Entre estaciones en español los números se dicen en español. En contactos internacionales se usa la pronunciación UIT, la que aparece debajo de cada uno.",
    itu: "UIT",
    inYourText: "está en tu palabra",
  },
  speller: {
    label: "Deletrea una palabra o un indicativo",
    placeholder: "Escribe aquí",
    clear: "Borrar",
    result: "Deletreo",
    empty:
      "Escribe tu nombre, tu ciudad o tu indicativo y verás cómo se dice por radio.",
    onAir: "Dilo al aire",
    listen: "Escuchar",
    stop: "Detener",
    copy: "Copiar",
    copied: "Copiado",
    unknownWord: "Eñe",
    unknown: "no está en el alfabeto",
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
