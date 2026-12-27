import { describe, expect, it } from "vitest";
import { land } from "./land";
import { places } from "./places";
import { isDaytime, overheadSun } from "./sun";

const spotOf = (zone: string) => {
  const [latitude, longitude] = places.find((each) => each.zone === zone)
    ?.at ?? [Number.NaN, Number.NaN];
  return { latitude, longitude };
};

const isDayIn = (zone: string, time: string) =>
  isDaytime(spotOf(zone), overheadSun(new Date(time)));

describe("the sun", () => {
  it.each([
    ["2026-03-20T14:46Z", 0],
    ["2026-06-21T08:24Z", 23.44],
    ["2026-12-21T20:50Z", -23.44],
  ])("is over the right latitude on %s", (time, latitude) => {
    expect(overheadSun(new Date(time)).latitude).toBeCloseTo(latitude, 1);
  });

  it("is over Greenwich about noon, give or take the equation of time", () => {
    // Sundials run 16 minutes (4 degrees) fast in early November.
    const { longitude } = overheadSun(new Date("2026-11-03T12:00Z"));
    expect(longitude).toBeCloseTo(-4.1, 0);
  });

  it("lights Colombia by day while Japan sleeps", () => {
    expect(isDayIn("America/Bogota", "2026-12-27T17:00Z")).toBe(true);
    expect(isDayIn("Asia/Tokyo", "2026-12-27T17:00Z")).toBe(false);
  });

  it("sets in Bogotá when it should", () => {
    // Around 17:55 local time at the end of December.
    expect(isDayIn("America/Bogota", "2026-12-27T22:40Z")).toBe(true);
    expect(isDayIn("America/Bogota", "2026-12-27T23:10Z")).toBe(false);
  });

  it("never sets in the far north in June", () => {
    const north = { latitude: 72, longitude: 25 };
    expect(isDaytime(north, overheadSun(new Date("2026-06-21T23:00Z")))).toBe(
      true,
    );
  });
});

describe("the map", () => {
  // Islands smaller than a dot, or cities on the shore, may miss it.
  it("has land near every city on the mainland", () => {
    const islands = ["Pacific/", "Atlantic/", "America/Puerto_Rico"];
    const lost = places
      .filter(({ zone }) => !islands.some((each) => zone.startsWith(each)))
      .filter(
        ({ at: [latitude, longitude] }) =>
          !land.some(
            (dot) =>
              Math.abs(dot.latitude - latitude) <= 4.5 &&
              Math.abs(dot.longitude - longitude) <= 4.5,
          ),
      );
    expect(lost.map(({ zone }) => zone)).toEqual([]);
  });
});
