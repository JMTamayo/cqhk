import type { Spot } from "./geo";

/**
 * The map's shape is the Patterson projection: straight meridians and
 * parallels, like the plain grid of degrees, without squashing the continents
 * (https://doi.org/10.14714/CP78.1270). It goes from the north of Greenland to
 * Cape Horn; Antarctica is left out.
 */
const patterson = (latitude: number) => {
  const angle = (latitude * Math.PI) / 180;
  return (
    1.0148 * angle +
    0.23185 * angle ** 5 -
    0.14499 * angle ** 7 +
    0.02406 * angle ** 9
  );
};

const north = 83.7;
const south = -56;

/** The size of the map in its own units, the ones `x` and `y` give. */
export const mapWidth = 1000;
const scale = mapWidth / (2 * Math.PI);

export const x = ({ longitude }: Spot) => ((longitude + 180) / 360) * mapWidth;
export const y = ({ latitude }: Spot) =>
  (patterson(north) - patterson(latitude)) * scale;

export const mapHeight = y({ latitude: south, longitude: 0 });
