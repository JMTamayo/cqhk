export type Spot = { latitude: number; longitude: number };

const degree = Math.PI / 180;
/** Mean radius of the Earth, in kilometres. */
const radius = 6371;

type Vector = [number, number, number];

const toVector = ({ latitude, longitude }: Spot): Vector => [
  Math.cos(latitude * degree) * Math.cos(longitude * degree),
  Math.cos(latitude * degree) * Math.sin(longitude * degree),
  Math.sin(latitude * degree),
];

/** Angle between two spots seen from the centre of the Earth, in radians. */
function angleBetween(from: Spot, to: Spot): number {
  const [a, b] = [toVector(from), toVector(to)];
  const cosine = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  return Math.acos(Math.min(1, Math.max(-1, cosine)));
}

/** Shortest way over the ground, in kilometres, for a round Earth. */
export function distanceBetween(from: Spot, to: Spot): number {
  return radius * angleBetween(from, to);
}

/**
 * The spots along that way, a great circle, where a thread pulled tight over a
 * globe would lie. It is cut in two where it leaves one side of the map and
 * comes back on the other.
 */
export function shortestWay(from: Spot, to: Spot, steps = 120): Spot[][] {
  const angle = angleBetween(from, to);
  if (angle < 1e-6) return [];
  const [a, b] = [toVector(from), toVector(to)];
  const ways: Spot[][] = [[]];
  for (let i = 0; i <= steps; i++) {
    const near = Math.sin((1 - i / steps) * angle) / Math.sin(angle);
    const far = Math.sin((i / steps) * angle) / Math.sin(angle);
    const [x, y, z] = a.map((each, k) => each * near + b[k] * far);
    const spot = {
      latitude: Math.asin(Math.min(1, Math.max(-1, z))) / degree,
      longitude: Math.atan2(y, x) / degree,
    };
    const last = ways[ways.length - 1].at(-1);
    if (last && Math.abs(spot.longitude - last.longitude) > 180) ways.push([]);
    ways[ways.length - 1].push(spot);
  }
  return ways;
}
