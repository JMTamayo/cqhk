import { useMemo } from "react";
import { useRemembered } from "~/features/memory/useRemembered";
import { useLocale } from "~/i18n/locale";
import { type NamedPlace, namePlaces, places } from "./places";

const isPlace = (zone: string) =>
  zone === "" || places.some((each) => each.zone === zone);

/** The third clock: a place the visitor may add. Remembered between visits. */
export function usePickedPlace(): [
  NamedPlace | undefined,
  (place: NamedPlace | undefined) => void,
] {
  const locale = useLocale();
  const [zone, setZone] = useRemembered<string>("clock.place", "", {
    keep: "always",
    valid: isPlace,
  });
  // Named here, not when picked: the language may have changed since.
  const place = useMemo(
    () =>
      zone ? namePlaces(locale).find((each) => each.zone === zone) : undefined,
    [zone, locale],
  );
  return [place, (next) => setZone(next?.zone ?? "")];
}
