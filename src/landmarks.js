import { buildFestival } from './festival.js';
import { buildVillage } from './village.js';
import { buildChateau } from './chateau.js';
import { buildProps } from './props.js';
import { buildEventMarkers } from './markers.js';

export function buildLandmarks(world) {
  buildFestival(world);
  buildVillage(world);
  buildChateau(world);
  buildProps(world);
  buildEventMarkers(world);
}
