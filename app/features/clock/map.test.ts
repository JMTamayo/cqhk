import { describe, expect, it } from "vitest";
import { distanceBetween, shortestWay } from "./geo";
import { overlap, placeLabels } from "./labels";
import type { Spot } from "./land";
import { namePlaces, places, spotOf } from "./places";

const spotIn = (zone: string): Spot => {
  const place = places.find((each) => each.zone === zone);
  if (!place) throw new Error(`No place in ${zone}`);
  return spotOf(place);
};
const bogota = spotIn("America/Bogota");

describe("the shortest way", () => {
  it("measures a quarter of the Earth", () => {
    const equator = { latitude: 0, longitude: 0 };
    const pole = { latitude: 90, longitude: 0 };
    expect(distanceBetween(equator, pole)).toBeCloseTo(10_007.5, 0);
  });

  it("goes from Colombia to Japan over the Pacific", () => {
    const tokyo = spotIn("Asia/Tokyo");
    expect(distanceBetween(bogota, tokyo) / 100).toBeCloseTo(143, 0);
    // Out by the left side of the map, back in by the right.
    const [out, back] = shortestWay(bogota, tokyo);
    expect(out[0].longitude).toBeCloseTo(bogota.longitude);
    expect(out.at(-1)?.longitude).toBeLessThan(-170);
    expect(back[0].longitude).toBeGreaterThan(170);
    expect(back.at(-1)?.latitude).toBeCloseTo(tokyo.latitude);
  });

  it("draws nothing to the same spot", () => {
    expect(shortestWay(bogota, bogota)).toEqual([]);
  });
});

describe("the labels", () => {
  // The map on a phone, with names only, and on a computer, with the time.
  it.each([
    [309, 0],
    [886, 6],
  ])("never cover each other nor leave a map %i px wide", (width, time) => {
    const map = { width, height: (width * 44) / 120 };
    const dotAt = ({ latitude, longitude }: Spot, name: string) => ({
      x: ((longitude + 180) / 360) * width,
      y: ((76.5 - latitude) / 132) * map.height,
      width: Math.ceil((name.length + time) * 7.9) + 14,
      height: 24,
    });
    const utc = {
      left: width / 2,
      top: map.height - 24,
      width: Math.ceil((3 + time) * 7.9) + 14,
      height: 24,
    };
    const wrong = (["es", "en"] as const).flatMap((locale) =>
      namePlaces(locale)
        .filter(({ zone }) => zone !== "America/Bogota")
        .filter((place) => {
          const boxes = placeLabels(
            [dotAt(bogota, "Local"), dotAt(spotOf(place), place.label)],
            map,
            [utc],
            width / 2,
          );
          return (
            overlap(boxes[0], boxes[1]) ||
            boxes.some(
              (box) =>
                overlap(box, utc) ||
                box.left < 0 ||
                box.top < 0 ||
                box.left + box.width > map.width ||
                box.top + box.height > map.height,
            )
          );
        })
        .map(({ label }) => label),
    );
    expect(wrong).toEqual([]);
  });
});
