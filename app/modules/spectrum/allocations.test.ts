import { describe, expect, it } from "vitest";
import { marks, position, ranges, usePermissions } from "./allocations";
import { bands } from "./bands";

const inMegahertz = { kHz: 0.001, MHz: 1, GHz: 1000 };

describe("allocations", () => {
  it("covers the spectrum from end to end, each range ten times the last", () => {
    const limits = ranges.map(({ unit, from, to }) =>
      [from, to].map((value) => value * inMegahertz[unit]),
    );
    for (const [index, [from, to]] of limits.entries()) {
      expect(to / from).toBeCloseTo(10);
      if (index) expect(from).toBeCloseTo(limits[index - 1][1]);
    }
  });

  it.each(ranges.map((range) => [range.id, range] as const))(
    "%s keeps every segment in order and inside it",
    (_, { from, to, uses }) => {
      for (const { id, segments } of uses) {
        let last = from;
        for (const [start, end] of segments) {
          expect(start, id).toBeGreaterThanOrEqual(last);
          expect(end, id).toBeGreaterThanOrEqual(start);
          expect(end, id).toBeLessThanOrEqual(to);
          last = end;
        }
      }
    },
  );

  it("puts frequencies on an even ruler", () => {
    for (const range of ranges) {
      expect(position(range, range.from)).toBe(0);
      expect(position(range, range.to)).toBe(100);
      const places = marks(range).map((mark) => position(range, mark));
      const gaps = places.slice(1).map((place, i) => place - places[i]);
      for (const gap of gaps) expect(gap).toBeCloseTo(gaps[0]);
    }
  });

  it("shows on the map every band where people can talk", () => {
    for (const { id, range, permission, from, to } of bands) {
      const onMap = ranges
        .find((each) => each.id === range)
        ?.uses.filter((use) => usePermissions[use.id] === permission)
        .flatMap(({ segments }) => segments);
      const holds = (frequency: number) =>
        onMap?.some(([start, end]) => start <= frequency && frequency <= end);
      expect(holds(from) && holds(to), id).toBe(true);
    }
  });
});
