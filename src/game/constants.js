export const MAP_WIDTH = 64;
export const MAP_HEIGHT = 61;

// Map arrays are 1-indexed in the source data (row/col 0 is frozen-waste padding).
export const MIN_X = 1;
export const MIN_Y = 1;
export const MAX_X = MAP_WIDTH;
export const MAX_Y = MAP_HEIGHT;

export const DIR_X = [0, 1, 1, 1, 0, -1, -1, -1];
export const DIR_Y = [-1, -1, 0, 1, 1, 1, 0, -1];

export const DIRECTIONS = [
  'North',
  'Northeast',
  'East',
  'Southeast',
  'South',
  'Southwest',
  'West',
  'Northwest',
];

export const TERRAIN_TYPES = {
  '0': { name: 'Mountain', joinword: 'at' },
  '1': { name: 'Citadel', joinword: 'at' },
  '2': { name: 'Forest', joinword: 'in' },
  '3': { name: 'Henge', joinword: 'at' },
  '4': { name: 'Tower', joinword: 'at' },
  '5': { name: 'Village', joinword: 'at' },
  '6': { name: 'Downs', joinword: 'on' },
  '7': { name: 'Keep', joinword: 'at' },
  '8': { name: 'Snowhall', joinword: 'at' },
  '9': { name: 'Lake', joinword: 'at' },
  a: { name: 'Frozen Waste', joinword: 'on' },
  b: { name: 'Ruin', joinword: 'in' },
  c: { name: 'Lith', joinword: 'at' },
  d: { name: 'Cavern', joinword: 'at' },
  e: { name: 'Army', joinword: 'on', hidden: true },
  f: { name: 'Plains', joinword: 'on', hidden: true },
};

export const TERRAIN_SCALE = {
  '0': 9 / 8,
  '1': 1,
  '2': 9 / 8,
  '3': 1,
  '4': 1 / 5,
  '5': 1,
  '6': 1,
  '7': 9 / 16,
  '8': 1 / 3,
  '9': 4 / 5,
  a: 9 / 8,
  b: 3 / 4,
  c: 1,
  d: 2 / 3,
};

export const Y_VISTA = 6;
export const X_VISTA = 10;

// Tower of the Moon in the Forest of Shadows (original game start).
export const START_X = 13;
export const START_Y = 41;
export const START_DIRECTION = 3; // Southeast
