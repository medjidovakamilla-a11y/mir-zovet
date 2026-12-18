import { FONT } from '../i18n.js';

// Dialog box with a typewriter effect.
// open(name, lines, onClose) → call next() to finish/advance a line.
export default class Dialog {
  constructor(scene, { atTop = false } = {}) {
    this.scene = scene;
    this.isOpen = false;

    const W = scene.scale.width;
    const H = scene.scale.height;
    const w = W - 80;
    const h = 150;
    const x = 40;
    const y = atTop ? 20 : H - h - 20;

    const bg = scene.add.graphics();
    bg.fillStyle(0x1b1426, 0.94).fillRoundedRect(x, y, w, h, 12);
    bg.lineStyle(3, 0xff9a3c, 1).strokeRoundedRect(x, y, w, h, 12);

    this.nameText = scene.add.text(x + 24, y + 14, '', {
      fontFamily: FONT, fontSize: '22px', fontStyle: 'bold', color: '#ffb347',
    });
    this.bodyText = scene.add.text(x + 24, y + 50, '', {
      fontFamily: FONT, fontSize: '22px', color: '#f4eee6',
      wordWrap: { width: w - 80 }, lineSpacing: 6,
    });
    this.arrow = scene.add.text(x + w - 34, y + h - 36, '▼', {
      fontFamily: FONT, fontSize: '20px', color: '#ffb347',
    });
    scene.tweens.add({ targets: this.arrow, alpha: 0.2, duration: 450, yoyo: true, repeat: -1 });

    this.container = scene.add.container(0, 0, [bg, this.nameText, this.bodyText, this.arrow])
      .setDepth(1000)
      .setVisible(false);
  }

  open(name, lines, onClose) {
    this.lines = Array.isArray(lines) ? lines : [lines];
    this.index = 0;
    this.onClose = onClose;
    this.nameText.setText(name);
    this.container.setVisible(true);
    this.isOpen = true;
    this.showLine();
  }

  showLine() {
    this.full = this.lines[this.index];
    this.shown = 0;
    this.bodyText.setText('');
    this.arrow.setVisible(false);
    this.timer?.remove();
    this.timer = this.scene.time.addEvent({
      delay: 22,
      loop: true,
      callback: () => {
        this.shown += 1;
        this.bodyText.setText(this.full.slice(0, this.shown));
        if (this.shown >= this.full.length) this.finishLine();
      },
    });
  }

  finishLine() {
    this.timer?.remove();
    this.timer = null;
    this.bodyText.setText(this.full);
    this.arrow.setVisible(true);
  }

  next() {
    if (!this.isOpen) return;
    if (this.timer) {
      this.finishLine();
      return;
    }
    this.index += 1;
    if (this.index < this.lines.length) this.showLine();
    else this.close();
  }

  close() {
    this.timer?.remove();
    this.timer = null;
    this.container.setVisible(false);
    this.isOpen = false;
    const cb = this.onClose;
    this.onClose = null;
    cb?.();
  }
}
