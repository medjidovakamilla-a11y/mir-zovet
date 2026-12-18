// Map tiles. The letter is what you type in a map file (src/maps/*.js),
// the number is the tile's position in the generated tileset.
export const TILE = 32;

export const TILE_INDEX = {
  '.': 0, // grass
  ':': 1, // path
  '*': 2, // flowers
  T: 3,   // tree
  '~': 4, // water
  W: 5,   // house wall
  R: 6,   // roof
  D: 7,   // door
  F: 8,   // fence
  S: 9,   // signpost
  O: 10,  // well
};

export const TILE_COUNT = 11;

// Tiles the hero can't walk through.
export const SOLID_TILES = [3, 4, 5, 6, 7, 8, 9, 10];
