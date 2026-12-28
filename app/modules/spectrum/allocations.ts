import type { Permission } from "./permissions";

/** What a segment is known as: a size or frequency, or a text in `notes`. */
type Size = `${number} ${"m" | "cm" | "GHz"}`;
type Note =
  | "tv2"
  | "tv5"
  | "tv7"
  | "tv14"
  | "tv38"
  | "landing"
  | "tower"
  | "watts2"
  | "channels7"
  | "band700"
  | "band850"
  | "bandAws"
  | "band1900"
  | "band2600"
  | "band3500"
  | "gpsL2"
  | "gpsL1"
  | "wifi5"
  | "wifi6";

/** Its ends, in the unit of its group; a single channel repeats its frequency. */
export type Segment = readonly [from: number, to: number, name?: Size | Note];

/** Who may use each kind of service. Their names and texts are in i18n/. */
export const usePermissions = {
  shipsBelow: "reserved",
  shipsFar: "reserved",
  shipsNear: "reserved",
  navigation: "reserved",
  time: "reserved",
  beacons: "reserved",
  planesFar: "reserved",
  planesNear: "reserved",
  am: "reserved",
  fm: "reserved",
  shortwave: "reserved",
  tv: "reserved",
  satelliteTv: "reserved",
  companies: "reserved",
  phones: "reserved",
  phones5g: "reserved",
  gps: "reserved",
  satellites: "reserved",
  links: "reserved",
  radars: "reserved",
  radarsShort: "reserved",
  amateurs: "license",
  citizens: "permit",
  itinerant: "free",
  wifi: "free",
  wifiFast: "free",
  wifiShort: "free",
} as const satisfies Record<string, Permission>;

export type UseId = keyof typeof usePermissions;

export type Use = { id: UseId; segments: readonly Segment[] };

export type Range = {
  id: "vlf" | "lf" | "mf" | "hf" | "vhf" | "uhf" | "shf" | "ehf";
  unit: "kHz" | "MHz" | "GHz";
  from: number;
  to: number;
  /** The main ones, not all: the first four show on the strip. */
  uses: readonly Use[];
};

/**
 * The spectrum as Colombia divides it, from the Cuadro Nacional de Atribución
 * de Bandas de Frecuencias of the ANE, edition of April 2026:
 * https://www.ane.gov.co/Sliders/archivos/GestionTecnica/cnabf/CNABF2026.pdf
 * What is free to use comes from annex 1 of its Resolución 105 de 2020.
 */
export const ranges: readonly Range[] = [
  {
    id: "vlf",
    unit: "kHz",
    from: 3,
    to: 30,
    uses: [
      {
        id: "shipsBelow",
        segments: [
          [14, 19.95],
          [20.05, 30],
        ],
      },
      {
        id: "navigation",
        segments: [[9, 14]],
      },
      {
        id: "time",
        segments: [[19.95, 20.05]],
      },
    ],
  },
  {
    id: "lf",
    unit: "kHz",
    from: 30,
    to: 300,
    uses: [
      {
        id: "beacons",
        segments: [[190, 300]],
      },
      {
        id: "shipsBelow",
        segments: [
          [30, 90],
          [110, 160],
          [275, 300],
        ],
      },
      {
        id: "navigation",
        segments: [[70, 130]],
      },
      {
        id: "amateurs",
        segments: [[135.7, 137.8, "2200 m"]],
      },
    ],
  },
  {
    id: "mf",
    unit: "kHz",
    from: 300,
    to: 3000,
    uses: [
      {
        id: "am",
        segments: [[535, 1705]],
      },
      {
        id: "shipsFar",
        segments: [
          [300, 335],
          [415, 525],
          [2065, 2107],
          [2170, 2194],
        ],
      },
      {
        id: "beacons",
        segments: [
          [300, 495],
          [510, 535],
        ],
      },
      {
        id: "amateurs",
        segments: [
          [472, 479, "630 m"],
          [1800, 2000, "160 m"],
        ],
      },
      {
        id: "time",
        segments: [[2495, 2505]],
      },
    ],
  },
  {
    id: "hf",
    unit: "MHz",
    from: 3,
    to: 30,
    uses: [
      {
        id: "shortwave",
        segments: [
          [3.2, 3.4, "90 m"],
          [4.75, 4.995, "60 m"],
          [5.005, 5.06, "60 m"],
          [5.9, 6.2, "49 m"],
          [7.3, 7.4, "41 m"],
          [9.4, 9.9, "31 m"],
          [11.6, 12.1, "25 m"],
          [13.57, 13.87, "22 m"],
          [15.1, 15.8, "19 m"],
          [17.48, 17.9, "16 m"],
          [18.9, 19.02, "15 m"],
          [21.45, 21.85, "13 m"],
          [25.67, 26.1, "11 m"],
        ],
      },
      {
        id: "amateurs",
        segments: [
          [3.5, 4, "80 m"],
          [5.3515, 5.3665, "60 m"],
          [7, 7.3, "40 m"],
          [10.1, 10.15, "30 m"],
          [14, 14.35, "20 m"],
          [18.068, 18.168, "17 m"],
          [21, 21.45, "15 m"],
          [24.89, 24.99, "12 m"],
          [28, 29.7, "10 m"],
        ],
      },
      {
        id: "citizens",
        segments: [[26.96, 27.41]],
      },
      {
        id: "shipsFar",
        segments: [
          [4, 4.438],
          [6.2, 6.525],
          [8.1, 8.815],
          [12.23, 13.2],
          [16.36, 17.41],
          [18.78, 18.9],
          [19.68, 19.8],
          [22, 22.855],
          [25.07, 25.21],
          [26.1, 26.175],
        ],
      },
      {
        id: "planesFar",
        segments: [
          [3, 3.155],
          [3.4, 3.5],
          [4.65, 4.75],
          [5.45, 5.73],
          [6.525, 6.765],
          [8.815, 9.04],
          [10.005, 10.1],
          [11.175, 11.4],
          [13.2, 13.36],
          [15.01, 15.1],
          [17.9, 18.03],
          [21.924, 22],
          [23.2, 23.35],
        ],
      },
      {
        id: "time",
        segments: [
          [4.995, 5.005],
          [9.995, 10.005],
          [14.99, 15.01],
          [19.99, 20.01],
          [24.99, 25.01],
        ],
      },
    ],
  },
  {
    id: "vhf",
    unit: "MHz",
    from: 30,
    to: 300,
    uses: [
      {
        id: "fm",
        segments: [[88, 108]],
      },
      {
        id: "tv",
        segments: [
          [54, 72, "tv2"],
          [76, 88, "tv5"],
          [174, 216, "tv7"],
        ],
      },
      {
        id: "planesNear",
        segments: [
          [74.8, 75.2, "landing"],
          [108, 137, "tower"],
        ],
      },
      {
        id: "amateurs",
        segments: [
          [50, 54, "6 m"],
          [144, 148, "2 m"],
          [220, 225, "1.25 m"],
        ],
      },
      {
        id: "itinerant",
        segments: [
          [151.6125, 151.6125, "watts2"],
          [153.0125, 153.0125, "watts2"],
        ],
      },
      {
        id: "shipsNear",
        segments: [[156.4875, 162.0375]],
      },
      {
        id: "companies",
        segments: [[138, 174]],
      },
    ],
  },
  {
    id: "uhf",
    unit: "MHz",
    from: 300,
    to: 3000,
    uses: [
      {
        id: "phones",
        segments: [
          [698, 806, "band700"],
          [824, 849, "band850"],
          [869, 894, "band850"],
          [1710, 1780, "bandAws"],
          [1850, 1910, "band1900"],
          [1930, 1990, "band1900"],
          [2110, 2180, "bandAws"],
          [2500, 2690, "band2600"],
        ],
      },
      {
        id: "tv",
        segments: [
          [470, 608, "tv14"],
          [614, 698, "tv38"],
        ],
      },
      {
        id: "wifi",
        segments: [[2400, 2483.5, "2.4 GHz"]],
      },
      {
        id: "gps",
        segments: [
          [1164, 1300, "gpsL2"],
          [1559, 1610, "gpsL1"],
        ],
      },
      {
        id: "amateurs",
        segments: [
          [430, 440, "70 cm"],
          [902, 928, "33 cm"],
          [1240, 1300, "23 cm"],
          [2300, 2450, "13 cm"],
        ],
      },
      {
        id: "itinerant",
        segments: [
          [462.5625, 462.7125, "channels7"],
          [467.5625, 467.7125, "channels7"],
        ],
      },
      {
        id: "companies",
        segments: [
          [380, 398],
          [412, 420],
          [422, 430],
          [440, 470],
          [806, 824],
          [851, 869],
        ],
      },
    ],
  },
  {
    id: "shf",
    unit: "GHz",
    from: 3,
    to: 30,
    uses: [
      {
        id: "satellites",
        segments: [
          [3.7, 4.2],
          [4.5, 4.8],
          [5.091, 5.25],
          [5.85, 7.075],
          [7.25, 8.4],
          [10.7, 12.2],
          [12.7, 13.25],
          [13.75, 14.8],
          [15.43, 15.63],
          [17.3, 21.2],
          [22.55, 23.55],
          [24.45, 30],
        ],
      },
      {
        id: "wifiFast",
        segments: [
          [5.15, 5.35, "wifi5"],
          [5.47, 5.85, "wifi5"],
          [5.925, 7.125, "wifi6"],
        ],
      },
      {
        id: "satelliteTv",
        segments: [[12.2, 12.7]],
      },
      {
        id: "links",
        segments: [
          [3.3, 4.2],
          [4.4, 5],
          [5.15, 5.35],
          [5.47, 5.725],
          [5.85, 8.5],
          [10, 13.25],
          [14.4, 15.35],
          [17.7, 19.7],
          [21.2, 23.6],
          [24.25, 29.5],
        ],
      },
      {
        id: "phones5g",
        segments: [[3.3, 3.7, "band3500"]],
      },
      {
        id: "radars",
        segments: [
          [3, 3.4],
          [5.25, 5.925],
          [8.5, 10.68],
          [13.4, 14],
          [15.4, 17.7],
          [24.05, 24.25],
          [24.65, 24.75],
        ],
      },
      {
        id: "amateurs",
        segments: [
          [3.3, 3.5, "9 cm"],
          [5.65, 5.925, "5 cm"],
          [10, 10.5, "3 cm"],
          [24, 24.25, "1.2 cm"],
        ],
      },
    ],
  },
  {
    id: "ehf",
    unit: "GHz",
    from: 30,
    to: 300,
    uses: [
      {
        id: "satellites",
        segments: [
          [30, 31],
          [32.3, 33],
          [37.5, 38],
          [40, 52.4],
          [54.25, 76],
          [81, 86],
          [116, 134],
          [158.5, 200],
          [209, 226],
          [232, 240],
          [252, 275],
        ],
      },
      {
        id: "links",
        segments: [
          [31, 33.4],
          [36, 52.6],
          [55.78, 76],
          [81, 86],
          [92, 100],
          [102, 109.5],
          [111.8, 114.25],
          [122.25, 123],
          [130, 134],
          [141, 148.5],
          [151.5, 174.8],
          [191.8, 200],
          [209, 226],
          [231.5, 239.2],
          [252, 275],
        ],
      },
      {
        id: "radarsShort",
        segments: [
          [33.4, 36],
          [59, 64],
          [76, 81],
          [92, 100],
          [136, 148.5],
          [151.5, 155.5],
          [231.5, 235],
          [238, 248],
        ],
      },
      {
        id: "wifiShort",
        segments: [[57, 71]],
      },
      {
        id: "amateurs",
        segments: [
          [47, 47.2],
          [76, 81],
          [122.25, 123],
          [134, 141],
          [241, 250],
        ],
      },
    ],
  },
];

/** Where a frequency falls on the ruler of its range, in percent. */
export function position({ from, to }: Range, frequency: number): number {
  return ((frequency - from) / (to - from)) * 100;
}

/** The marks of the ruler, evenly apart: every range ends at ten times its start. */
export function marks({ from }: Range): number[] {
  return [5, 10, 15, 20, 25, 30].map((mark) => (mark * from) / 3);
}
