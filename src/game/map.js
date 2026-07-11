import terrainData from '../data/terrain.json';
import locationData from '../data/locations.json';
import { MAX_X, MAX_Y, MIN_X, MIN_Y } from './constants.js';

function isInsideMap(x, y) {
  return x >= MIN_X && y >= MIN_Y && x <= MAX_X && y <= MAX_Y;
}

export function getTerrain(x, y) {
  if (!isInsideMap(x, y)) {
    return 'a';
  }
  return terrainData[y][x];
}

export function getLocationName(x, y) {
  if (!isInsideMap(x, y)) {
    return 'the Frozen Wastes';
  }
  return locationData[y][x] || 'the Frozen Wastes';
}

export function canEnter(x, y) {
  return isInsideMap(x, y) && getTerrain(x, y) !== 'a';
}
