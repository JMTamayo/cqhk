export type Modulo = {
  numero: number;
  slug: string;
  titulo: string;
  resumen: string;
  disponible: boolean;
};

// Lista única de módulos: el inicio (y luego el menú) se arman a partir de aquí.
export const modulos: Modulo[] = [
  {
    numero: 1,
    slug: "que-es",
    titulo: "¿Qué es la radioafición?",
    resumen:
      "Qué hace un radioaficionado, para qué sirve y qué significa CQ HK.",
    disponible: false,
  },
  {
    numero: 2,
    slug: "indicativos",
    titulo: "Indicativos",
    resumen:
      "Prefijos HK, HJ, 5J y 5K, zonas del país y cómo leer un indicativo.",
    disponible: false,
  },
  {
    numero: 3,
    slug: "licencia",
    titulo: "Licencia en Colombia",
    resumen: "Categorías, trámite ante MinTIC, examen y la Liga Colombiana.",
    disponible: false,
  },
  {
    numero: 4,
    slug: "lenguaje",
    titulo: "Lenguaje de radio",
    resumen: "Código Q, números como 73 y 88, y el alfabeto fonético.",
    disponible: false,
  },
  {
    numero: 5,
    slug: "bandas",
    titulo: "Bandas y frecuencias",
    resumen: "Qué es una banda, HF frente a VHF/UHF y qué puedes usar.",
    disponible: false,
  },
  {
    numero: 6,
    slug: "primer-equipo",
    titulo: "Tu primer equipo",
    resumen: "Radios para empezar, antenas básicas y cacharreo.",
    disponible: false,
  },
  {
    numero: 7,
    slug: "primer-qso",
    titulo: "Tu primer QSO",
    resumen: "Cómo llamar, cómo responder y la etiqueta al aire.",
    disponible: false,
  },
  {
    numero: 8,
    slug: "emergencias",
    titulo: "Emergencias",
    resumen:
      "El papel de la radioafición en desastres y las redes en Colombia.",
    disponible: false,
  },
];
