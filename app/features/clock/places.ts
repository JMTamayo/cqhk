import type { Locale } from "~/i18n/config";
import { intlLocale } from "./clock";
import type { Spot } from "./land";

/**
 * Places whose time can be looked up on the home clock, by country, city or
 * call sign prefix. A country has one entry per time zone worth telling apart.
 *
 * Prefixes follow the ITU table of call sign series (Appendix 42 to the Radio
 * Regulations). Where the amateur service gives a territory its own prefix,
 * such as EA8 for the Canary Islands, they follow the ARRL DXCC list.
 */
export type Place = {
  /** IANA time zone; also identifies the place. */
  zone: string;
  /** ISO 3166 code: the browser knows each country's name. */
  country: string;
  city: string | Record<Locale, string>;
  /** The prefix heard most, shown in the list. */
  prefix: string;
  /** Every prefix, as "HJ-HK 5J-5K"; ranges run over the second character. */
  series: string;
  /** Latitude and longitude of the city, in degrees. */
  at: [number, number];
};

const series = {
  AR: "LO-LW AY-AZ L2-L9",
  AU: "VH-VN VZ AX",
  BR: "PP-PY ZV-ZZ",
  CA: "VA-VG VO VX-VY CF-CK CY-CZ XJ-XO",
  MX: "XA-XI 4A-4C 6D-6J",
  RU: "UA-UI R",
  US: "K N W AA-AK",
};

// biome-ignore format: one place per line reads as a table
const rows: [string, string, Place["city"], string, string, Place["at"]][] = [
  ["America/Argentina/Buenos_Aires", "AR", "Buenos Aires", "LU", series.AR, [-34.6, -58.5]],
  ["Australia/Adelaide", "AU", { es: "Adelaida", en: "Adelaide" }, "VK", series.AU, [-34.9, 138.6]],
  ["Australia/Brisbane", "AU", "Brisbane", "VK", series.AU, [-27.5, 153]],
  ["Australia/Perth", "AU", "Perth", "VK", series.AU, [-31.9, 115.8]],
  ["Australia/Sydney", "AU", { es: "Sídney", en: "Sydney" }, "VK", series.AU, [-33.9, 151.2]],
  ["America/La_Paz", "BO", "La Paz", "CP", "CP", [-16.5, -68.2]],
  ["America/Manaus", "BR", "Manaus", "PY", series.BR, [-3.1, -60]],
  ["America/Sao_Paulo", "BR", "São Paulo", "PY", series.BR, [-23.5, -46.6]],
  ["America/Edmonton", "CA", "Calgary", "VE", series.CA, [51, -114.1]],
  ["America/Halifax", "CA", "Halifax", "VE", series.CA, [44.6, -63.6]],
  ["America/Toronto", "CA", "Toronto", "VE", series.CA, [43.6, -79.4]],
  ["America/Vancouver", "CA", "Vancouver", "VE", series.CA, [49.3, -123.1]],
  ["America/Winnipeg", "CA", "Winnipeg", "VE", series.CA, [49.9, -97.2]],
  ["America/Santiago", "CL", "Santiago", "CE", "CA-CE XQ-XR 3G", [-33.5, -70.7]],
  ["Pacific/Easter", "CL", { es: "Isla de Pascua", en: "Easter Island" }, "CE0", "CA0-CE0", [-27.1, -109.4]],
  ["Asia/Shanghai", "CN", { es: "Pekín", en: "Beijing" }, "BY", "BA-BT BY-BZ 3H-3U XS", [39.9, 116.4]],
  ["America/Bogota", "CO", "Bogotá", "HK", "HJ-HK 5J-5K", [4.6, -74.1]],
  ["America/Costa_Rica", "CR", "San José", "TI", "TI TE", [9.9, -84.1]],
  ["America/Havana", "CU", { es: "La Habana", en: "Havana" }, "CO", "CL-CM CO T4", [23.1, -82.4]],
  ["America/Santo_Domingo", "DO", "Santo Domingo", "HI", "HI", [18.5, -69.9]],
  ["America/Guayaquil", "EC", "Quito", "HC", "HC-HD", [-0.2, -78.5]],
  ["Pacific/Galapagos", "EC", { es: "Galápagos", en: "Galapagos" }, "HC8", "HC8-HD8", [-0.9, -89.6]],
  ["Africa/Cairo", "EG", { es: "El Cairo", en: "Cairo" }, "SU", "SU 6A-6B", [30.1, 31.2]],
  ["America/El_Salvador", "SV", "San Salvador", "YS", "YS HU", [13.7, -89.2]],
  ["Europe/Paris", "FR", { es: "París", en: "Paris" }, "F", "F HW-HY TH TK TM TO-TQ TV-TX", [48.9, 2.3]],
  ["Europe/Berlin", "DE", { es: "Berlín", en: "Berlin" }, "DL", "DA-DR Y2-Y9", [52.5, 13.4]],
  ["Europe/Athens", "GR", { es: "Atenas", en: "Athens" }, "SV", "SV-SZ J4", [38, 23.7]],
  ["America/Guatemala", "GT", { es: "Ciudad de Guatemala", en: "Guatemala City" }, "TG", "TG TD", [14.6, -90.5]],
  ["America/Tegucigalpa", "HN", "Tegucigalpa", "HR", "HQ-HR", [14.1, -87.2]],
  ["Asia/Kolkata", "IN", { es: "Nueva Delhi", en: "New Delhi" }, "VU", "VT-VW AT-AW 8T-8Y", [28.6, 77.2]],
  ["Asia/Jakarta", "ID", { es: "Yakarta", en: "Jakarta" }, "YB", "YB-YH 7A-7I 8A-8I JZ PK-PO", [-6.2, 106.8]],
  ["Asia/Jerusalem", "IL", "Tel Aviv", "4X", "4X 4Z", [32.1, 34.8]],
  ["Europe/Rome", "IT", { es: "Roma", en: "Rome" }, "I", "I", [41.9, 12.5]],
  ["America/Jamaica", "JM", "Kingston", "6Y", "6Y", [18, -76.8]],
  ["Asia/Tokyo", "JP", { es: "Tokio", en: "Tokyo" }, "JA", "JA-JS 7J-7N 8J-8N", [35.6, 139.7]],
  ["Africa/Nairobi", "KE", "Nairobi", "5Z", "5Y-5Z", [-1.3, 36.8]],
  ["Asia/Seoul", "KR", { es: "Seúl", en: "Seoul" }, "HL", "HL DS-DT D7-D9 6K-6N", [37.5, 127]],
  ["America/Cancun", "MX", { es: "Cancún", en: "Cancun" }, "XE", series.MX, [21.1, -86.8]],
  ["America/Mexico_City", "MX", { es: "Ciudad de México", en: "Mexico City" }, "XE", series.MX, [19.4, -99.2]],
  ["America/Tijuana", "MX", "Tijuana", "XE", series.MX, [32.5, -117]],
  ["Africa/Casablanca", "MA", "Casablanca", "CN", "CN 5C-5G", [33.6, -7.6]],
  ["Europe/Amsterdam", "NL", { es: "Ámsterdam", en: "Amsterdam" }, "PA", "PA-PI", [52.4, 4.9]],
  ["Pacific/Auckland", "NZ", "Auckland", "ZL", "ZK-ZM", [-36.9, 174.8]],
  ["America/Managua", "NI", "Managua", "YN", "YN HT H6-H7", [12.2, -86.3]],
  ["Africa/Lagos", "NG", "Lagos", "5N", "5N-5O", [6.5, 3.4]],
  ["America/Panama", "PA", { es: "Ciudad de Panamá", en: "Panama City" }, "HP", "HO-HP H3 H8-H9 3E-3F", [9, -79.5]],
  ["America/Asuncion", "PY", "Asunción", "ZP", "ZP", [-25.3, -57.7]],
  ["America/Lima", "PE", "Lima", "OA", "OA-OC 4T", [-12.1, -77]],
  ["Asia/Manila", "PH", "Manila", "DU", "DU-DZ 4D-4I", [14.6, 121]],
  ["Europe/Warsaw", "PL", { es: "Varsovia", en: "Warsaw" }, "SP", "SN-SR HF 3Z", [52.2, 21]],
  ["Europe/Lisbon", "PT", { es: "Lisboa", en: "Lisbon" }, "CT", "CQ-CT", [38.7, -9.1]],
  ["Atlantic/Azores", "PT", "Azores", "CU", "CU", [37.7, -25.7]],
  ["America/Puerto_Rico", "PR", "San Juan", "KP4", "KP3-KP4 NP3-NP4 WP3-WP4", [18.5, -66.1]],
  ["Europe/Moscow", "RU", { es: "Moscú", en: "Moscow" }, "UA", series.RU, [55.8, 37.6]],
  ["Asia/Novosibirsk", "RU", "Novosibirsk", "UA", series.RU, [55, 82.9]],
  ["Asia/Vladivostok", "RU", "Vladivostok", "UA", series.RU, [43.2, 131.9]],
  ["Africa/Johannesburg", "ZA", { es: "Johannesburgo", en: "Johannesburg" }, "ZS", "ZR-ZU S8", [-26.2, 28]],
  ["Europe/Madrid", "ES", "Madrid", "EA", "EA-EH AM-AO", [40.4, -3.7]],
  ["Atlantic/Canary", "ES", { es: "Canarias", en: "Canary Islands" }, "EA8", "EA8-EH8", [28.1, -15.4]],
  ["Europe/Stockholm", "SE", { es: "Estocolmo", en: "Stockholm" }, "SM", "SA-SM 7S 8S", [59.3, 18.1]],
  ["Europe/Zurich", "CH", { es: "Zúrich", en: "Zurich" }, "HB", "HB HE", [47.4, 8.5]],
  ["Asia/Taipei", "TW", { es: "Taipéi", en: "Taipei" }, "BV", "BU-BX", [25.1, 121.5]],
  ["Asia/Bangkok", "TH", "Bangkok", "HS", "HS E2", [13.8, 100.5]],
  ["Europe/Istanbul", "TR", { es: "Estambul", en: "Istanbul" }, "TA", "TA-TC YM", [41, 29]],
  ["Europe/Kiev", "UA", { es: "Kiev", en: "Kyiv" }, "UR", "UR-UZ EM-EO", [50.4, 30.5]],
  ["Europe/London", "GB", { es: "Londres", en: "London" }, "G", "G M 2", [51.5, -0.1]],
  ["America/Anchorage", "US", "Anchorage", "KL", "KL AL NL WL", [61.2, -149.9]],
  ["America/Chicago", "US", "Chicago", "K", series.US, [41.9, -87.7]],
  ["America/Denver", "US", "Denver", "K", series.US, [39.7, -105]],
  ["America/Los_Angeles", "US", { es: "Los Ángeles", en: "Los Angeles" }, "K", series.US, [34, -118.2]],
  ["America/New_York", "US", { es: "Nueva York", en: "New York" }, "K", series.US, [40.7, -74]],
  ["America/Phoenix", "US", "Phoenix", "K", series.US, [33.4, -112.1]],
  ["Pacific/Honolulu", "US", { es: "Honolulú", en: "Honolulu" }, "KH6", "KH6-KH7", [21.3, -157.8]],
  ["America/Montevideo", "UY", "Montevideo", "CX", "CV-CX", [-34.9, -56.2]],
  ["America/Caracas", "VE", "Caracas", "YV", "YV-YY 4M", [10.5, -66.9]],
];

export const places: Place[] = rows.map(
  ([zone, country, city, prefix, series, at]) => ({
    zone,
    country,
    city,
    prefix,
    series,
    at,
  }),
);

export function spotOf({ at: [latitude, longitude] }: Place): Spot {
  return { latitude, longitude };
}

/** Characters that fit next to the clock's buttons on a phone. */
export const labelLength = 12;

/** Names that would not fit there. */
const shortNames: Record<string, Record<Locale, string>> = {
  "America/Mexico_City": { es: "CDMX", en: "Mexico City" },
  "America/Santo_Domingo": { es: "Sto. Domingo", en: "Sto. Domingo" },
  "Atlantic/Canary": { es: "Canarias", en: "Canaries" },
  "Pacific/Easter": { es: "Pascua", en: "Easter I." },
};

/** A place with its names in the visitor's language. */
export type NamedPlace = Place & {
  countryName: string;
  cityName: string;
  /** What the clock and the map show: short, and never ambiguous. */
  label: string;
};

/** All places in one language, by country and then city. */
export function namePlaces(locale: Locale): NamedPlace[] {
  const countries = new Intl.DisplayNames(intlLocale[locale], {
    type: "region",
  });
  return places
    .map((place) => {
      const countryName = countries.of(place.country) ?? place.country;
      const cityName =
        typeof place.city === "string" ? place.city : place.city[locale];
      const alone =
        places.filter(({ country }) => country === place.country).length === 1;
      const label =
        shortNames[place.zone]?.[locale] ??
        (alone && countryName.length <= labelLength ? countryName : cityName);
      return { ...place, countryName, cityName, label };
    })
    .sort(
      (a, b) =>
        a.countryName.localeCompare(b.countryName, locale) ||
        a.cityName.localeCompare(b.cityName, locale),
    );
}

/** "HJ-HK 5J" → ["HJ", "HK", "5J"]; "KH6-KH7" runs over the last character. */
export function expandSeries(text: string): string[] {
  const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return text.split(" ").flatMap((range) => {
    const [from, to = from] = range.split("-");
    // The one character that differs: the second, or the digit after it.
    const at = [...from].findIndex((char, i) => char !== to[i]);
    if (at < 0) return [from];
    return [...alphabet]
      .filter((char) => char >= from[at] && char <= to[at])
      .map((char) => from.slice(0, at) + char + from.slice(at + 1));
  });
}

/** Lower case, without accents or punctuation. */
function plain(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/** Common names the browser does not give. */
const nicknames: Record<string, string> = {
  GB: "inglaterra england uk",
  US: "eeuu ee uu usa",
};

/** A whole call sign, or its start with the digit: "HK4", "JA1ABC". */
const callSign = /^(?:[a-z]{1,2}|\d[a-z]|[a-z]\d)\d[a-z]*$/;

/**
 * Places that match what the visitor typed, best first: a country, a city, a
 * prefix or a whole call sign. An empty search gives every place.
 */
export function searchPlaces(
  named: NamedPlace[],
  search: string,
): NamedPlace[] {
  const text = plain(search);
  if (!text) return named;

  const sign = text.toUpperCase();
  const isCallSign = callSign.test(text);
  /** Length of the longest prefix the call sign starts with. */
  const reach = (place: NamedPlace) =>
    Math.max(
      0,
      ...expandSeries(place.series)
        .filter((prefix) => sign.startsWith(prefix))
        .map((prefix) => prefix.length),
    );

  if (isCallSign) {
    // EA8ABC is in the Canary Islands, not in Madrid.
    const longest = Math.max(...named.map(reach));
    return longest ? named.filter((place) => reach(place) === longest) : [];
  }

  const rank = (place: NamedPlace) => {
    if (place.prefix === sign) return 0;
    const names = [place.countryName, place.cityName].map(plain);
    names.push(nicknames[place.country] ?? "");
    if (names.some((name) => ` ${name}`.includes(` ${text}`))) return 1;
    if (sign.length <= 3) {
      const prefixes = expandSeries(place.series);
      if (prefixes.some((prefix) => prefix.startsWith(sign))) return 2;
      if (sign.length === 2 && prefixes.includes(sign[0])) return 2;
    }
    return names.some((name) => name.includes(text)) ? 3 : 4;
  };
  return named
    .map((place) => ({ place, rank: rank(place) }))
    .filter(({ rank }) => rank < 4)
    .sort((a, b) => a.rank - b.rank)
    .map(({ place }) => place);
}
