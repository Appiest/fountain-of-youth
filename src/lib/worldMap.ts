/**
 * The Equal Earth projection (Šavrič, Patterson and Jenny, 2018): a flat world map on which every country keeps its true share of area.
 * The map picture in public/media and the pins on it both use this file, so a pin always stands on its place.
 */
const A1 = 1.340264;
const A2 = -0.081106;
const A3 = 0.000893;
const A4 = 0.003796;
const M = Math.sqrt(3) / 2;

const radians = (degrees: number) => (degrees * Math.PI) / 180;

function equalEarth(longitude: number, latitude: number) {
  const theta = Math.asin(M * Math.sin(radians(latitude)));
  const squared = theta * theta;
  const sixth = squared * squared * squared;
  return {
    x: (radians(longitude) * Math.cos(theta)) / (M * (A1 + 3 * A2 * squared + sixth * (7 * A3 + 9 * A4 * squared))),
    y: theta * (A1 + A2 * squared + sixth * (A3 + A4 * squared)),
  };
}

/** The map shows the world between these latitudes. Antarctica is left off, so the lands with legends are larger. */
export const mapLatitudes = { north: 84, south: -58 };

const west = equalEarth(-180, 0).x;
const top = equalEarth(0, mapLatitudes.north).y;
const bottom = equalEarth(0, mapLatitudes.south).y;

/** The size of the map on the stage, in pixels. */
export const mapSize = { width: 1760, height: Math.round((1760 * (top - bottom)) / (-2 * west)) };

/** Where a place on the globe, in degrees, lies on the map, in pixels from its top left corner. */
export function onMap(longitude: number, latitude: number) {
  const { x, y } = equalEarth(longitude, latitude);
  const scale = mapSize.width / (-2 * west);
  return { x: (x - west) * scale, y: (top - y) * scale };
}
