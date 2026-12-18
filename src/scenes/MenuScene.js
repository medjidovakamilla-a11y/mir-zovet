import Phaser from 'phaser';
import { t, toggleLang, FONT } from '../i18n.js';
import { hasSave, clearSave } from '../save.js';

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super('Menu');
  }

  init(data) {
    this.selected = data?.selected ?? 0;
  }

  create() {
    const { width: W, height: H } = this.scale;
    const isTouch = this.sys.game.device.input.touch;

    // Rising embers.
    this.add.particles(0, 0, 'ember', {
      emitZone: { type: 'random', source: new Phaser.Geom.Rectangle(0, H + 10, W, 1) },
      lifespan: 7000,
      speedY: { min: -30, max: -80 },
      speedX: { min: -12, max: 12 },
      scale: { start: 1.2, end: 0 },
      alpha: { start: 0.9, end: 0 },
      tint: [0xff7a1a, 0xffb347, 0xff4d1a],
      frequency: 90,
      blendMode: 'ADD',
    });

    this.add.text(W / 2, 150, 'EMBERFALL', {
      fontFamily: FONT, fontSize: '88px', fontStyle: 'bold', color: '#ffb347',
      stroke: '#5a1e00', strokeThickness: 10,
    }).setOrigin(0.5).setShadow(0, 6, '#000000', 12, true, true);

    this.add.text(W / 2, 222, t('subtitle'), {
      fontFamily: FONT, fontSize: '24px', color: '#e9d8c4', fontStyle: 'italic',
    }).setOrigin(0.5);

    const items = [];
    if (hasSave()) items.push({ key: 'continue', action: () => this.startGame(true) });
    items.push({ key: 'newGame', action: () => this.startGame(false) });
    items.push({ key: 'language', action: () => this.switchLanguage() });
    this.items = items;
    this.selected = Phaser.Math.Clamp(this.selected, 0, items.length - 1);

    this.itemTexts = items.map((item, i) => {
      const text = this.add.text(W / 2, 310 + i * 52, t(item.key), {
        fontFamily: FONT, fontSize: '30px', color: '#f4eee6',
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });
      text.on('pointerover', () => { this.selected = i; this.refresh(); });
      text.on('pointerdown', () => { this.selected = i; this.activate(); });
      return text;
    });

    this.add.text(W / 2, H - 46, isTouch ? t('controlsTouch') : t('controlsKeys'), {
      fontFamily: FONT, fontSize: '17px', color: '#9c8fa8',
    }).setOrigin(0.5);
    this.add.text(W - 14, H - 12, t('version'), {
      fontFamily: FONT, fontSize: '14px', color: '#6c6078',
    }).setOrigin(1, 1);

    const kb = this.input.keyboard;
    kb.on('keydown-UP', () => this.move(-1));
    kb.on('keydown-W', () => this.move(-1));
    kb.on('keydown-DOWN', () => this.move(1));
    kb.on('keydown-S', () => this.move(1));
    kb.on('keydown-ENTER', () => this.activate());
    kb.on('keydown-SPACE', () => this.activate());
    kb.on('keydown-E', () => this.activate());

    this.refresh();
    this.cameras.main.fadeIn(400, 0, 0, 0);
  }

  move(dir) {
    this.selected = Phaser.Math.Wrap(this.selected + dir, 0, this.items.length);
    this.refresh();
  }

  refresh() {
    this.itemTexts.forEach((text, i) => {
      const active = i === this.selected;
      text.setText((active ? '▶  ' : '') + t(this.items[i].key) + (active ? '  ◀' : ''));
      text.setColor(active ? '#ffb347' : '#f4eee6');
    });
  }

  activate() {
    this.items[this.selected]?.action();
  }

  switchLanguage() {
    toggleLang();
    this.input.keyboard.removeAllListeners();
    this.scene.restart({ selected: this.selected });
  }

  startGame(load) {
    if (!load) clearSave();
    this.input.keyboard.removeAllListeners();
    this.cameras.main.fadeOut(300, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('Village', { load });
    });
  }
}
