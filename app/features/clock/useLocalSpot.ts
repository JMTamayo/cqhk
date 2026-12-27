import { useEffect, useState } from "react";
import { matchZone } from "./clock";
import type { Spot } from "./land";
import { places, spotOf } from "./places";

/**
 * Where to mark the visitor on the map. The device only tells its time zone, so
 * this is the city that stands for it, not where they are. `undefined` until
 * the page runs in the browser, and for zones without a city, such as "UTC".
 */
export function useLocalSpot(): Spot | undefined {
  const [spot, setSpot] = useState<Spot>();

  useEffect(() => {
    const own = new Intl.DateTimeFormat().resolvedOptions().timeZone;
    const listed = matchZone(
      places.map(({ zone }) => zone),
      own,
    );
    const place = places.find(({ zone }) => zone === listed);
    if (place) {
      setSpot(spotOf(place));
      return;
    }
    let gone = false;
    import("./zones")
      .then(({ cityOf, zones }) => {
        const zone = matchZone(zones, own);
        if (zone && !gone) setSpot(cityOf(zone));
      })
      .catch(() => {
        // Offline: the clocks still work, only the mark is missing.
      });
    return () => {
      gone = true;
    };
  }, []);

  return spot;
}
