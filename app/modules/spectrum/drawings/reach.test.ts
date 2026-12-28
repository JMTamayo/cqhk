import { describe, expect, it } from "vitest";
import { ribbonPath, wavePath } from "./reach";

const pointsOf = (path: string) =>
  path
    .split(/[ML]/)
    .filter(Boolean)
    .map((point) => point.split(" ").map(Number));

describe("wavePath", () => {
  it("passes by every stop of the way", () => {
    const points = pointsOf(
      wavePath(
        [
          [0, 90],
          [50, 10],
          [100, 90],
        ],
        20,
        5,
      ),
    );
    for (const stop of [
      [0, 90],
      [50, 10],
      [100, 90],
    ]) {
      expect(points).toContainEqual(stop);
    }
  });
});

describe("ribbonPath", () => {
  it("draws only the part asked for", () => {
    const points = pointsOf(ribbonPath(250, 375));
    expect(points[0][0]).toBe(250);
    expect(points[points.length - 1][0]).toBe(375);
  });

  it("tightens from left to right", () => {
    const crossings = (from: number, to: number) =>
      pointsOf(ribbonPath(from, to)).filter(
        ([, y], i, all) => i && y > 50 !== all[i - 1][1] > 50,
      ).length;
    expect(crossings(875, 1000)).toBeGreaterThan(3 * crossings(0, 125));
  });
});
