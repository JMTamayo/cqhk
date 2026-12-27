export type Box = { left: number; top: number; width: number; height: number };

/** A dot on the map and the size of the label that names it, in pixels. */
export type Dot = { x: number; y: number; width: number; height: number };

/** Room between a dot's centre and its label. */
const gap = 13;

export const overlap = (a: Box, b: Box): boolean =>
  a.left < b.left + b.width &&
  b.left < a.left + a.width &&
  a.top < b.top + b.height &&
  b.top < a.top + a.height;

/** Every side a label can take, the best looking first. */
function sides({ x, y, width, height }: Dot): Box[] {
  const [right, left] = [x + gap, x - gap - width];
  const [above, middle, below] = [y - height - 4, y - height / 2, y + 4];
  /** For crowded corners: between above and middle. */
  const raised = y - height * 0.75;
  const centre = x - width / 2;
  return [
    { left: right, top: above },
    { left: right, top: middle },
    { left: right, top: below },
    { left: right, top: raised },
    { left: left, top: above },
    { left: left, top: middle },
    { left: left, top: below },
    { left: left, top: raised },
    { left: centre, top: y + gap },
    { left: centre, top: y - gap - height },
    // By the edge of the map there may be no room to centre it.
    { left: x - width, top: y + gap },
    { left: x - width, top: y - gap - height },
    { left: x, top: y + gap },
    { left: x, top: y - gap - height },
  ].map((corner) => ({ ...corner, width, height }));
}

/**
 * Puts a label next to each dot, inside the map and away from the other dots,
 * the other labels, whatever is `taken` and, if it can, the line at `lineX`.
 * Among the sides that are left, it takes the one that hides fewer of the points to `keep`: land and the way.
 */
export function placeLabels(
  dots: Dot[],
  map: { width: number; height: number },
  taken: Box[],
  lineX: number,
  keep: { x: number; y: number }[] = [],
): Box[] {
  const busy = [
    ...taken,
    ...dots.map(({ x, y }) => ({
      left: x - 8,
      top: y - 8,
      width: 16,
      height: 16,
    })),
  ];
  return dots.map((dot) => {
    const cost = (box: Box) =>
      (box.left < 0 ||
      box.top < 0 ||
      box.left + box.width > map.width ||
      box.top + box.height > map.height
        ? 100
        : 0) +
      busy.filter((each) => overlap(box, each)).length * 10 +
      (box.left < lineX && box.left + box.width > lineX ? 1 : 0) +
      keep.filter(
        ({ x, y }) =>
          x > box.left &&
          x < box.left + box.width &&
          y > box.top &&
          y < box.top + box.height,
      ).length /
        1000;
    const best = sides(dot).reduce((a, b) => (cost(b) < cost(a) ? b : a));
    busy.push(best);
    return best;
  });
}
