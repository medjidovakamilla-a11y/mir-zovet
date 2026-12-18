import { FONT } from '../i18n.js';

// On-screen arrows and an "A" button for phones and tablets.
export default class TouchControls {
  constructor(scene, onAction) {
    this.state = { up: false, down: false, left: false, right: false };
    const H = scene.scale.height;
    const W = scene.scale.width;
    const objects = [];
    const pads = [];

    const cx = 120;
    const cy = H - 120;
    const off = 62;
    const dirs = [
      ['up', 0, -1, '▲'],
      ['down', 0, 1, '▼'],
      ['left', -1, 0, '◀'],
      ['right', 1, 0, '▶'],
    ];

    for (const [dir, dx, dy, label] of dirs) {
      const pad = scene.add.circle(cx + dx * off, cy + dy * off, 34, 0xffffff, 0.16)
        .setStrokeStyle(2, 0xffffff, 0.35)
        .setInteractive();
      pad.dir = dir;
      const text = scene.add.text(pad.x, pad.y, label, { fontFamily: FONT, fontSize: '24px', color: '#ffffff' })
        .setOrigin(0.5).setAlpha(0.75);
      pad.on('pointerdown', (p) => this.press(pad, p));
      pad.on('pointerover', (p) => { if (p.isDown) this.press(pad, p); });
      pad.on('pointerout', () => this.release(pad));
      pads.push(pad);
      objects.push(pad, text);
    }

    const actionBtn = scene.add.circle(W - 110, H - 110, 46, 0xff9a3c, 0.3)
      .setStrokeStyle(3, 0xffb347, 0.7)
      .setInteractive();
    const actionText = scene.add.text(actionBtn.x, actionBtn.y, 'A', {
      fontFamily: FONT, fontSize: '34px', fontStyle: 'bold', color: '#ffffff',
    }).setOrigin(0.5);
    actionBtn.on('pointerdown', () => {
      actionBtn.setFillStyle(0xff9a3c, 0.6);
      onAction();
    });
    actionBtn.on('pointerup', () => actionBtn.setFillStyle(0xff9a3c, 0.3));
    actionBtn.on('pointerout', () => actionBtn.setFillStyle(0xff9a3c, 0.3));
    objects.push(actionBtn, actionText);

    scene.input.on('pointerup', (p) => {
      pads.forEach((pad) => { if (pad.pointerId === p.id) this.release(pad); });
    });

    objects.forEach((o) => o.setDepth(900));
    this.objects = objects;
  }

  press(pad, pointer) {
    pad.pointerId = pointer.id;
    this.state[pad.dir] = true;
    pad.setFillStyle(0xffffff, 0.4);
  }

  release(pad) {
    pad.pointerId = undefined;
    this.state[pad.dir] = false;
    pad.setFillStyle(0xffffff, 0.16);
  }
}
