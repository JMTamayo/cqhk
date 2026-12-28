import { describe, expect, it } from "vitest";
import { bands, isOpen, situations, wavelength } from "./bands";
import { thingFor } from "./drawings/wavelength";

const open = Object.fromEntries(
  situations.map((situation) => [
    situation.id,
    bands.filter((band) => isOpen(band, situation)).map(({ id }) => id),
  ]),
);

describe("situations", () => {
  it("opens the itinerant radios to everyone", () => {
    expect(open.free).toEqual(["itinerantVhf", "itinerantUhf"]);
    for (const { id } of situations) {
      expect(open[id]).toEqual(expect.arrayContaining(open.free));
    }
  });

  it("opens 11 meters only with its own permit, not with a license", () => {
    expect(open.permit).toContain("m11");
    expect(open.license).not.toContain("m11");
  });

  it("starts on a band it opens", () => {
    for (const { id, first } of situations) expect(open[id]).toContain(first);
  });
});

describe("bands", () => {
  it("go from the longest wave to the shortest", () => {
    const lengths = bands.map(({ middle }) => wavelength(middle));
    expect(lengths).toEqual([...lengths].sort((a, b) => b - a));
  });

  it("have waves about as long as their names say", () => {
    for (const { size, middle } of bands) {
      if (!size) continue;
      const [value, unit] = size.split(" ");
      const named = Number(value) / (unit === "cm" ? 100 : 1);
      expect(wavelength(middle) / named).toBeGreaterThan(0.9);
      expect(wavelength(middle) / named).toBeLessThan(1.1);
    }
  });

  it("are measured with something of their size", () => {
    const things = bands.map(({ middle }) => thingFor(wavelength(middle)).id);
    expect(new Set(things)).toEqual(
      new Set(["field", "bus", "bicycle", "shoe"]),
    );
  });
});
