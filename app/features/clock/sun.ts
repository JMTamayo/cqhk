import type { Spot } from "./land";

const degree = Math.PI / 180;

/**
 * Where the sun is overhead, within half a degree: plenty for a map of dots.
 * Low precision formulas of the Astronomical Almanac.
 */
export function overheadSun(date: Date): Spot {
  const days = date.getTime() / 86_400_000 - 10_957.5; // since 2000-01-01 12:00 UTC
  const anomaly = (357.528 + 0.9856003 * days) * degree;
  const mean = 280.46 + 0.9856474 * days;
  const ecliptic =
    (mean + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly)) * degree;
  const tilt = 23.439 * degree;
  const latitude = Math.asin(Math.sin(tilt) * Math.sin(ecliptic)) / degree;
  const ascension =
    Math.atan2(Math.cos(tilt) * Math.sin(ecliptic), Math.cos(ecliptic)) /
    degree;
  const sidereal = 280.46062 + 360.98564737 * days;
  return { latitude, longitude: wrap(ascension - sidereal) };
}

/** To the range from -180 to 180. */
const wrap = (angle: number) => ((((angle + 180) % 360) + 360) % 360) - 180;

/** The sun rises and sets a little below the horizon: the air bends its light. */
const horizon = Math.sin(-0.833 * degree);

export function isDaytime({ latitude, longitude }: Spot, sun: Spot): boolean {
  const height =
    Math.sin(latitude * degree) * Math.sin(sun.latitude * degree) +
    Math.cos(latitude * degree) *
      Math.cos(sun.latitude * degree) *
      Math.cos((longitude - sun.longitude) * degree);
  return height > horizon;
}
