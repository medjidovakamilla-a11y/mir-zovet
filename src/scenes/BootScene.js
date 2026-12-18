import Phaser from 'phaser';
import { TILE, TILE_COUNT } from '../tiles.js';

// Placeholder art, drawn with simple shapes.
// Later these textures will be replaced with real pixel-art images.

function seeded(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function dots(g, ox, color, count, seed, size = 2) {
  const rnd = seeded(seed);
  g.fillStyle(color, 1);
  for (let i = 0; i < count; i++) {
    g.fillRect(ox + Math.floor(rnd() * (TILE - size)), Math.floor(rnd() * (TILE - size)), size, size);
  }
}

const drawTile = {
  grass(g, ox) {
    g.fillStyle(0x4a8f3c, 1).fillRect(ox, 0, TILE, TILE);
    dots(g, ox, 0x3e7a32, 7, 11);
    dots(g, ox, 0x5ea84a, 5, 29);
  },
  path(g, ox) {
    g.fillStyle(0xc9a66b, 1).fillRect(ox, 0, TILE, TILE);
    dots(g, ox, 0xb08d55, 6, 7, 3);
    dots(g, ox, 0xdcc08a, 4, 41);
  },
  flowers(g, ox) {
    drawTile.grass(g, ox);
    const rnd = seeded(97);
    const colors = [0xff6b8a, 0xffe066, 0xffffff, 0xc58bff];
    for (let i = 0; i < 5; i++) {
      const x = ox + 4 + Math.floor(rnd() * 22);
      const y = 4 + Math.floor(rnd() * 22);
      g.fillStyle(colors[i % colors.length], 1).fillRect(x, y, 4, 4);
      g.fillStyle(0xffb347, 1).fillRect(x + 1, y + 1, 2, 2);
    }
  },
  tree(g, ox) {
    drawTile.grass(g, ox);
    g.fillStyle(0x000000, 0.2).fillEllipse(ox + 16, 28, 24, 6);
    g.fillStyle(0x6b4423, 1).fillRect(ox + 13, 18, 6, 11);
    g.fillStyle(0x2d6a2e, 1).fillCircle(ox + 16, 13, 12);
    g.fillStyle(0x3f8a3a, 1).fillCircle(ox + 12, 10, 6);
    g.fillStyle(0x245a26, 1).fillCircle(ox + 21, 17, 5);
  },
  water(g, ox) {
    g.fillStyle(0x3a6ea5, 1).fillRect(ox, 0, TILE, TILE);
    g.fillStyle(0x5b8fc7, 1);
    g.fillRect(ox + 4, 7, 8, 2).fillRect(ox + 18, 15, 9, 2).fillRect(ox + 7, 24, 7, 2);
  },
  wall(g, ox) {
    g.fillStyle(0xd9b48a, 1).fillRect(ox, 0, TILE, TILE);
    g.fillStyle(0xb8926a, 1);
    for (let y = 7; y < TILE; y += 8) g.fillRect(ox, y, TILE, 2);
    g.fillStyle(0x6fa8dc, 1).fillRect(ox + 10, 8, 12, 10);
    g.fillStyle(0x6b4423, 1).fillRect(ox + 15, 8, 2, 10).fillRect(ox + 10, 12, 12, 2);
  },
  roof(g, ox) {
    g.fillStyle(0xa8432f, 1).fillRect(ox, 0, TILE, TILE);
    g.fillStyle(0x8a3424, 1);
    for (let y = 5; y < TILE; y += 8) g.fillRect(ox, y, TILE, 2);
    for (let y = 0; y < TILE; y += 8) {
      const shift = (y / 8) % 2 ? 0 : 8;
      for (let x = shift; x < TILE; x += 16) g.fillRect(ox + x, y, 2, 6);
    }
  },
  door(g, ox) {
    g.fillStyle(0xd9b48a, 1).fillRect(ox, 0, TILE, TILE);
    g.fillStyle(0x6b4423, 1).fillRect(ox + 8, 4, 16, 28);
    g.fillStyle(0x553519, 1).fillRect(ox + 15, 4, 2, 28);
    g.fillStyle(0xffd166, 1).fillRect(ox + 19, 18, 3, 3);
  },
  fence(g, ox) {
    drawTile.grass(g, ox);
    g.fillStyle(0x8b5a2b, 1);
    g.fillRect(ox + 2, 8, 5, 20).fillRect(ox + 25, 8, 5, 20);
    g.fillRect(ox, 12, TILE, 4).fillRect(ox, 21, TILE, 4);
  },
  sign(g, ox) {
    drawTile.grass(g, ox);
    g.fillStyle(0x6b4423, 1).fillRect(ox + 14, 14, 4, 16);
    g.fillStyle(0xa0703c, 1).fillRect(ox + 4, 5, 24, 12);
    g.fillStyle(0x6b4423, 1).fillRect(ox + 7, 9, 14, 2).fillRect(ox + 7, 12, 10, 2);
    g.fillStyle(0xffb347, 1).fillTriangle(ox + 22, 7, ox + 26, 11, ox + 22, 15);
  },
  well(g, ox) {
    g.fillStyle(0xc9a66b, 1).fillRect(ox, 0, TILE, TILE);
    g.fillStyle(0x8a8a8a, 1).fillCircle(ox + 16, 17, 13);
    g.fillStyle(0x6e6e6e, 1).fillCircle(ox + 16, 17, 10);
    g.fillStyle(0x2a3d5c, 1).fillCircle(ox + 16, 17, 7);
    g.fillStyle(0x6b4423, 1).fillRect(ox + 4, 2, 3, 14).fillRect(ox + 25, 2, 3, 14).fillRect(ox + 4, 2, 24, 3);
  },
};

const TILE_ORDER = ['grass', 'path', 'flowers', 'tree', 'water', 'wall', 'roof', 'door', 'fence', 'sign', 'well'];

function makeTexture(scene, key, w, h, draw) {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  draw(g);
  g.generateTexture(key, w, h);
  g.destroy();
}

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create() {
    if (TILE_ORDER.length !== TILE_COUNT) console.warn('Tile list and TILE_COUNT differ');

    makeTexture(this, 'tiles', TILE * TILE_COUNT, TILE, (g) => {
      TILE_ORDER.forEach((name, i) => drawTile[name](g, i * TILE));
    });

    // Hero: blue tunic, brown hair.
    makeTexture(this, 'player', 32, 32, (g) => {
      g.fillStyle(0x000000, 0.25).fillEllipse(16, 30, 18, 5);
      g.fillStyle(0x3b2f4a, 1).fillRect(11, 24, 4, 6).fillRect(17, 24, 4, 6);
      g.fillStyle(0xc0392b, 1).fillRect(8, 14, 16, 10); // cape
      g.fillStyle(0x3d7bd9, 1).fillRect(10, 14, 12, 11);
      g.fillStyle(0x6b4423, 1).fillRect(10, 20, 12, 2);
      g.fillStyle(0xf2c9a0, 1).fillCircle(16, 9, 7);
      g.fillStyle(0x6b3e1e, 1).fillRect(9, 2, 14, 5).fillRect(9, 2, 3, 9);
      g.fillStyle(0x222222, 1).fillRect(15, 9, 2, 2).fillRect(20, 9, 2, 2);
    });

    // Elder: purple robe, white beard, staff with an ember.
    makeTexture(this, 'elder', 32, 32, (g) => {
      g.fillStyle(0x000000, 0.25).fillEllipse(16, 30, 18, 5);
      g.fillStyle(0x7b4bb3, 1).fillTriangle(16, 11, 6, 30, 26, 30);
      g.fillStyle(0x5e3590, 1).fillRect(9, 26, 14, 4);
      g.fillStyle(0xf2c9a0, 1).fillCircle(15, 9, 6);
      g.fillStyle(0xdddddd, 1).fillRect(9, 3, 12, 4);
      g.fillStyle(0xf4f4f4, 1).fillTriangle(10, 11, 20, 11, 15, 21);
      g.fillStyle(0x222222, 1).fillRect(12, 8, 2, 2).fillRect(17, 8, 2, 2);
      g.fillStyle(0x8b5a2b, 1).fillRect(26, 6, 3, 25);
      g.fillStyle(0xffb347, 1).fillCircle(27, 5, 4);
      g.fillStyle(0xfff1c1, 1).fillCircle(27, 5, 2);
    });

    // Small white dot, tinted orange for the floating embers.
    makeTexture(this, 'ember', 6, 6, (g) => {
      g.fillStyle(0xffffff, 1).fillCircle(3, 3, 3);
    });

    this.scene.start('Menu');
  }
}
