/** Geometry of the drawing that shows who hears you. */
export type Point = readonly [x: number, y: number];

/** A path of points, short enough for the page's HTML. */
export function toPath(points: readonly Point[]): string {
  return points
    .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join("");
}

/**
 * A wave along a broken line, `length` units long and `height` high. It starts
 * and ends every stretch on the line, so it touches what it reaches.
 */
export function wavePath(
  stops: readonly Point[],
  length: number,
  height: number,
): string {
  const points: Point[] = [];
  let walked = 0;
  for (let i = 1; i < stops.length; i++) {
    const [ax, ay] = stops[i - 1];
    const [bx, by] = stops[i];
    const stretch = Math.hypot(bx - ax, by - ay);
    const [ux, uy] = [(bx - ax) / stretch, (by - ay) / stretch];
    const steps = Math.max(2, Math.floor(stretch / 1.6));
    for (let step = i > 1 ? 1 : 0; step <= steps; step++) {
      const at = (stretch * step) / steps;
      const edge = Math.min(1, at / 10, (stretch - at) / 10);
      const turn = (2 * Math.PI * (walked + at)) / length;
      const off = height * edge * Math.sin(turn);
      points.push([ax + ux * at - uy * off, ay + uy * at + ux * off]);
    }
    walked += stretch;
  }
  return toPath(points);
}

/**
 * The wave over the strip of the spectrum: it tightens from left to right, on
 * a box of 1000 by 100. Draws the part between two points of the box, each
 * from 0 to 1000.
 */
export function ribbonPath(from: number, to: number): string {
  const growth = Math.log(150 / 4.5) / 1000;
  const turnsAt = (x: number) => (Math.exp(growth * x) - 1) / (150 * growth);
  const xAt = (turns: number) => Math.log(turns * 150 * growth + 1) / growth;
  // Evenly spaced along the wave, so the tight end is as smooth as the start.
  const perTurn = 14;
  const [first, last] = [turnsAt(from), turnsAt(to)];
  const steps = Math.ceil((last - first) * perTurn);
  const points: Point[] = [];
  for (let step = 0; step <= steps; step++) {
    const turns = first + ((last - first) * step) / steps;
    points.push([xAt(turns), 50 - 38 * Math.sin(2 * Math.PI * turns)]);
  }
  return toPath(points);
}
