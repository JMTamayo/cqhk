import { describe, expect, it } from "vitest";
import { places } from "./places";
import { isDaytime, nightEdge, overheadSun } from "./sun";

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

describe("the edge of the night", () => {
  it.each([
    "2026-06-21T08:24Z",
    "2026-12-21T20:50Z",
    "2026-03-20T09:00Z",
    "2026-09-23T03:00Z",
    "2026-11-03T12:00Z",
  ])("has day on one side and night on the other on %s", (time) => {
    const sun = overheadSun(new Date(time));
    const winter = sun.latitude < 0 ? 1 : -1;
    for (let longitude = -180; longitude <= 180; longitude += 5) {
      const edge = nightEdge(longitude, sun);
      const at = (latitude: number) => isDaytime({ latitude, longitude }, sun);
      if (Math.abs(edge + winter) < 90) expect(at(edge + winter)).toBe(false);
      if (Math.abs(edge - winter) < 90) expect(at(edge - winter)).toBe(true);
    }
  });
});
