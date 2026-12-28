import { useTranslation } from "react-i18next";
import { useLocale } from "~/i18n/locale";
import type { Segment } from "./allocations";
import { wavelength } from "./bands";

/** Numbers and sizes as each language writes them, without thousands marks. */
export function useFormat() {
  const { t } = useTranslation("spectrum");
  const locale = useLocale();
  const number = (value: number) =>
    value.toLocaleString(locale, {
      maximumFractionDigits: 4,
      useGrouping: false,
    });

  return {
    number,
    range: (from: number, to: number) =>
      from === to
        ? number(from)
        : t("range", { from: number(from), to: number(to) }),
    rangeUnit: (from: number, to: number, unit: string) =>
      t("rangeUnit", { from: number(from), to: number(to), unit }),
    /** The length of the wave of a frequency in MHz, rounded to read it. */
    wave: (mhz: number) => {
      const meters = wavelength(mhz);
      if (meters < 1) return `${Math.round(meters * 100)} cm`;
      const rounded = Number(meters.toFixed(meters < 10 ? 1 : 0));
      return `${number(rounded)} m`;
    },
    /** What a segment is known as: a size such as "1.25 m", or a text. */
    note: (note: Segment[2]) => {
      if (!note) return "";
      if (isSize(note)) {
        const [value, unit] = note.split(" ");
        return `${number(Number(value))} ${unit}`;
      }
      return t(`notes.${note}`);
    },
  };
}

type Note = NonNullable<Segment[2]>;
type Size = Extract<Note, `${number} ${string}`>;

function isSize(note: Note): note is Size {
  return /^\d/.test(note);
}
