// Ashford Village — the starting area of Emberfall.
// Each character is one 32×32 tile. Legend (see src/tiles.js):
//   .  grass      :  path       *  flowers    T  tree
//   ~  water      W  house wall R  roof       D  door
//   F  fence      S  signpost   O  well
// Solid tiles (the hero can't walk through): T ~ W R D F S O
// Positions below are in tiles: x = column (from 0), y = row (from 0).

export const VILLAGE = {
  id: 'village',
  nameKey: 'locationVillage',
  map: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T.TT......TT...T.........TT.........TT.T',
    'T................RRRRRRR...............T',
    'T...RRRRR...T....RRRRRRR.....RRRRRR....T',
    'T...RRRRR.....*..WWWDWWW.....RRRRRR..T.T',
    'T...WWDWW...........:........WWDWWW....T',
    'T.....:.............:..........:.......T',
    'T..*..:......T......:.....T....:.......T',
    'T.T...:..*.....T....:...*......:.*.....T',
    'T.....:....*........:..........:.......T',
    'T.....:.............:..........:.....S.T',
    'T::::::::::::::::::::::::::::::::::::::F',
    'T::::::::::::::::::::::::::::::::::::::F',
    'T...................:......*...........T',
    'T...............:::::::::...........*..T',
    'T..........T....:::::::::...FFF:FFFF...T',
    'T...~~~~~.......::::O::::...F******F...T',
    'T..~~~~~~~......:::::::::...F******FT..T',
    'T..~~~~~~~......:::::::::...F******F...T',
    'T...~~~~~....T..............F******F...T',
    'T................*....*.....FFFFFFFF.T.T',
    'T.*.......*.............T..............T',
    'T......................................T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  start: { x: 6, y: 7 },
  npcs: [
    { id: 'elder', sprite: 'elder', x: 18, y: 15 },
  ],
  objects: [
    { id: 'home', x: 6, y: 5 },
    { id: 'shop', x: 31, y: 5 },
    { id: 'well', x: 20, y: 16 },
    { id: 'sign', x: 37, y: 10 },
  ],
};
