import Phaser from 'phaser';
import { VILLAGE } from '../maps/village.js';
import { TILE, TILE_INDEX, SOLID_TILES } from '../tiles.js';
import { t, toggleLang, getLang, FONT } from '../i18n.js';
import { loadGame, saveGame } from '../save.js';
import Dialog from '../ui/Dialog.js';
import TouchControls from '../ui/TouchControls.js';

const SPEED = 130;        // hero walking speed (pixels per second)
const ZOOM = 2;           // how close the camera is
const TALK_RANGE = 44;    // how near you must stand to talk / look
const AUTOSAVE_MS = 4000;

// Dialog text for each NPC/object id: [name key, lines key].
const OBJECT_TEXT = {
  home: ['homeName', 'homeLines'],
  shop: ['shopName', 'shopLines'],
  well: ['wellName', 'wellLines'],
  sign: ['signName', 'signLines'],
};

const tileCenter = (n) => n * TILE + TILE / 2;

export default class VillageScene extends Phaser.Scene {
  constructor() {
    super('Village');
  }

  init(data) {
    const saved = data?.load ? loadGame() : null;
    this.gameState = saved ?? {
      x: tileCenter(VILLAGE.start.x),
      y: tileCenter(VILLAGE.start.y),
      flags: {},
    };
    this.gameState.flags ??= {};
  }

  create() {
    this.isTouch = this.sys.game.device.input.touch;
    this.actionQueued = false;
    this.lastSave = 0;
    this.dirty = false;

    // Two cameras: a zoomed one for the world, and a flat one for buttons and text.
    this.uiCam = this.cameras.add(0, 0, this.scale.width, this.scale.height);
    const world = (obj) => { this.uiCam.ignore(obj); return obj; };
    const ui = (obj) => { this.cameras.main.ignore(obj); return obj; };

    // --- World ---
    const grid = VILLAGE.map.map((row) => [...row].map((ch) => TILE_INDEX[ch] ?? 0));
    const map = this.make.tilemap({ data: grid, tileWidth: TILE, tileHeight: TILE });
    const tileset = map.addTilesetImage('tiles', 'tiles', TILE, TILE, 0, 0);
    const layer = world(map.createLayer(0, tileset, 0, 0));
    layer.setCollision(SOLID_TILES);
    const worldW = map.widthInPixels;
    const worldH = map.heightInPixels;
    this.physics.world.setBounds(0, 0, worldW, worldH);

    this.player = world(this.physics.add.sprite(this.gameState.x, this.gameState.y, 'player'));
    this.player.body.setSize(18, 12).setOffset(7, 19);
    this.player.setCollideWorldBounds(true);
    this.physics.add.collider(this.player, layer);

    this.interactables = [];
    for (const npc of VILLAGE.npcs) {
      const sprite = world(this.physics.add.image(tileCenter(npc.x), tileCenter(npc.y), npc.sprite));
      sprite.body.setSize(20, 12).setOffset(6, 19);
      sprite.setImmovable(true);
      sprite.body.pushable = false;
      sprite.setDepth(sprite.y);
      this.physics.add.collider(this.player, sprite);
      this.interactables.push({ id: npc.id, kind: 'npc', x: sprite.x, y: sprite.y, sprite });
    }
    for (const obj of VILLAGE.objects) {
      this.interactables.push({ id: obj.id, kind: 'object', x: tileCenter(obj.x), y: tileCenter(obj.y) });
    }

    // Quest marker over the elder until you have talked to him.
    const elder = this.interactables.find((i) => i.id === 'elder');
    if (elder && !this.gameState.flags.metElder) {
      this.marker = world(this.add.text(elder.x, elder.y - 26, '!', {
        fontFamily: FONT, fontSize: '18px', fontStyle: 'bold', color: '#ffe066',
        stroke: '#5a1e00', strokeThickness: 4,
      }).setOrigin(0.5).setDepth(5000));
      this.tweens.add({ targets: this.marker, y: elder.y - 31, duration: 500, yoyo: true, repeat: -1 });
    }

    const cam = this.cameras.main;
    cam.setZoom(ZOOM).setBounds(0, 0, worldW, worldH).setRoundPixels(true);
    cam.startFollow(this.player, true, 0.12, 0.12);
    cam.fadeIn(400, 0, 0, 0);

    // --- Interface ---
    const labelStyle = { fontFamily: FONT, fontSize: '20px', color: '#f4eee6', backgroundColor: '#1b1426cc', padding: { x: 12, y: 6 } };
    this.locationText = ui(this.add.text(16, 14, '', labelStyle).setDepth(800));

    this.langButton = ui(this.add.text(this.scale.width - 16, 14, '', labelStyle)
      .setOrigin(1, 0).setDepth(800).setInteractive({ useHandCursor: true }));
    this.langButton.setData('uiButton', true);
    this.langButton.on('pointerdown', () => this.switchLanguage());

    this.menuButton = ui(this.add.text(0, 14, '', labelStyle)
      .setOrigin(1, 0).setDepth(800).setInteractive({ useHandCursor: true }));
    this.menuButton.setData('uiButton', true);
    this.menuButton.on('pointerdown', () => this.toMenu());

    this.prompt = ui(this.add.text(0, 0, '', {
      fontFamily: FONT, fontSize: '18px', color: '#1b1426', backgroundColor: '#ffb347', padding: { x: 8, y: 4 },
    }).setOrigin(0.5, 1).setDepth(850).setVisible(false));

    this.hint = ui(this.add.text(this.scale.width / 2, 70, '', {
      fontFamily: FONT, fontSize: '18px', color: '#f4eee6', backgroundColor: '#1b1426cc', padding: { x: 12, y: 6 },
    }).setOrigin(0.5).setDepth(800));
    this.tweens.add({ targets: this.hint, alpha: 0, delay: 6000, duration: 1200 });

    this.dialog = new Dialog(this, { atTop: this.isTouch });
    ui(this.dialog.container);

    if (this.isTouch) {
      this.touch = new TouchControls(this, () => { this.actionQueued = true; });
      this.touch.objects.forEach(ui);
    }

    // Tap anywhere to continue a dialog.
    this.input.on('pointerdown', (_p, over) => {
      if (this.dialog.isOpen && !over.some((o) => o.getData?.('uiButton'))) this.actionQueued = true;
    });

    this.keys = this.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT');
    // Key events (not polling), so even a very quick tap is never missed.
    const kb = this.input.keyboard;
    ['keydown-E', 'keydown-SPACE', 'keydown-ENTER'].forEach((ev) => kb.on(ev, () => { this.actionQueued = true; }));
    kb.on('keydown-L', () => this.switchLanguage());
    kb.on('keydown-ESC', () => { if (!this.dialog.isOpen) this.toMenu(); });

    // Save when the player switches tabs or closes the page.
    this.onHide = () => { if (document.visibilityState === 'hidden') this.save(); };
    document.addEventListener('visibilitychange', this.onHide);
    this.events.once('shutdown', () => document.removeEventListener('visibilitychange', this.onHide));

    this.refreshTexts();
  }

  refreshTexts() {
    this.locationText.setText(t(VILLAGE.nameKey));
    this.langButton.setText(getLang() === 'en' ? '🌐 EN' : '🌐 RU');
    this.menuButton.setText('☰ ' + t('menu'));
    this.menuButton.setX(this.langButton.x - this.langButton.width - 10);
    this.hint.setText(this.isTouch ? t('controlsTouch') : t('controlsKeys'));
  }

  switchLanguage() {
    if (this.dialog.isOpen) return;
    toggleLang();
    this.refreshTexts();
  }

  takeAction() {
    const queued = this.actionQueued;
    this.actionQueued = false;
    return queued;
  }

  update(time) {
    const action = this.takeAction();
    const k = this.keys;

    if (this.dialog.isOpen) {
      this.player.setVelocity(0, 0);
      this.player.setAngle(0);
      this.prompt.setVisible(false);
      if (action) this.dialog.next();
      return;
    }

    const touch = this.touch?.state ?? {};
    const left = k.LEFT.isDown || k.A.isDown || touch.left;
    const right = k.RIGHT.isDown || k.D.isDown || touch.right;
    const up = k.UP.isDown || k.W.isDown || touch.up;
    const down = k.DOWN.isDown || k.S.isDown || touch.down;

    const move = new Phaser.Math.Vector2((right ? 1 : 0) - (left ? 1 : 0), (down ? 1 : 0) - (up ? 1 : 0));
    const moving = move.lengthSq() > 0;
    move.normalize().scale(SPEED);
    this.player.setVelocity(move.x, move.y);
    if (move.x !== 0) this.player.setFlipX(move.x < 0);
    this.player.setAngle(moving ? Math.sin(time / 70) * 6 : 0);
    this.player.setDepth(this.player.y);
    if (moving) this.dirty = true;

    const near = this.nearestInteractable();
    this.updatePrompt(near);
    if (action && near) this.interact(near);

    if (this.dirty && time - this.lastSave > AUTOSAVE_MS) {
      this.save();
      this.lastSave = time;
    }
  }

  nearestInteractable() {
    let best = null;
    let bestDist = TALK_RANGE;
    for (const it of this.interactables) {
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, it.x, it.y);
      if (d < bestDist) { best = it; bestDist = d; }
    }
    return best;
  }

  updatePrompt(near) {
    if (!near) { this.prompt.setVisible(false); return; }
    const cam = this.cameras.main;
    const key = this.isTouch ? 'A' : 'E';
    this.prompt.setText(t(near.kind === 'npc' ? 'promptTalk' : 'promptLook').replace('{key}', `[${key}]`));
    this.prompt.setPosition((near.x - cam.worldView.x) * cam.zoom, (near.y - 20 - cam.worldView.y) * cam.zoom);
    this.prompt.setVisible(true);
  }

  interact(it) {
    if (it.id === 'elder') {
      it.sprite.setFlipX(this.player.x < it.x);
      const first = !this.gameState.flags.metElder;
      this.dialog.open(t('elderName'), t(first ? 'elderIntro' : 'elderRepeat'), () => {
        this.gameState.flags.metElder = true;
        this.marker?.destroy();
        this.marker = null;
        this.save();
      });
      return;
    }
    const text = OBJECT_TEXT[it.id];
    if (text) this.dialog.open(t(text[0]), t(text[1]));
  }

  save() {
    if (!this.player) return;
    saveGame({
      area: VILLAGE.id,
      x: Math.round(this.player.x),
      y: Math.round(this.player.y),
      flags: this.gameState.flags,
    });
    this.dirty = false;
  }

  toMenu() {
    this.input.keyboard.removeAllListeners();
    this.save();
    this.scene.start('Menu');
  }
}
