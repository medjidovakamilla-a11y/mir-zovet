import { ui, tr, onLangChange } from '../i18n.js';
import { STATS, STAT_ORDER, CHARACTERS, RELICS, ACHIEVEMENTS, BACKGROUNDS, FAVOURITES, FAVOURITE_ORDER } from '../data/meta.js';

const $ = (sel) => document.querySelector(sel);

function el(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text != null) e.textContent = text;
  return e;
}

const TYPE_MS = 22;

// Pictures are found by file name, so new art needs no code changes:
//   public/bg/<background id>.jpg           e.g. bg/exam.jpg
//   public/portraits/<character id>.png     e.g. portraits/neil.png
//   public/portraits/<id>-<mood>.png        e.g. portraits/adelina-irony.png
const imageCache = new Map();
function probe(url) {
  if (!imageCache.has(url)) {
    imageCache.set(url, new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = url;
    }));
  }
  return imageCache.get(url);
}

// Portraits that exist, loaded in the background at the start so faces never flash as silhouettes.
const PRELOAD = [
  'adelina', 'adelina-anger', 'adelina-tears', 'adelina-fear', 'adelina-closed', 'adelina-shock',
  'adelina-robe', 'adelina-robe-cross', 'neil', 'neil-anger', 'mirena', 'ilva', 'red', 'girl', 'beard',
];
export function preloadPortraits() {
  PRELOAD.forEach((id, i) => setTimeout(() => probe(`portraits/${id}.png`), i * 150));
}

// Everything the player sees: background, text box, choices, map, panels.
export class View {
  constructor() {
    this.stage = $('#stage');
    this.bg = $('#bg');
    this.bgLabel = $('#bg-label');
    this.caption = $('#caption');
    this.textbox = $('#textbox');
    this.speaker = $('#speaker');
    this.text = $('#text');
    this.nextMark = $('#next');
    this.choices = $('#choices');
    this.mapLayer = $('#map');
    this.toasts = $('#toasts');
    this.panel = $('#panel');
    this.overlay = $('#overlay');
    this.slots = { left: $('#portrait-left'), right: $('#portrait-right') };

    this.state = null;
    this.log = [];
    this.current = null;
    this.waiting = null;
    this.typing = null;
    this.choiceItems = null;
    this.mapData = null;
    this.panelKind = null;
    this.panelTab = 'cards';
    this.cardOpen = null;

    this.stage.addEventListener('click', (e) => {
      if (e.target.closest('#hud, #choices, #panel, #map, #overlay, #title, button')) return;
      this.advance();
    });
    document.addEventListener('keydown', (e) => this.onKey(e));
    onLangChange(() => this.rerender());
    window.addEventListener('resize', () => this.fit());
    this.fit();
  }

  // Keep a 16:9 stage that fills the window.
  fit() {
    const w = Math.min(window.innerWidth, (window.innerHeight * 16) / 9);
    const h = (w * 9) / 16;
    this.stage.style.width = `${w}px`;
    this.stage.style.height = `${h}px`;
    this.stage.style.setProperty('--u', `${w / 100}px`);
  }

  onKey(e) {
    if (e.key === 'Escape' && this.panelKind) { this.closePanel(); return; }
    if (this.panelKind || !$('#title').hidden) return;
    if (this.choiceItems && /^[1-9]$/.test(e.key)) {
      const i = Number(e.key) - 1;
      if (i < this.choiceItems.length) this.choiceResolve(i);
      return;
    }
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (this.overlayResolve) { this.overlayResolve(); return; }
      this.advance();
    }
  }

  reset() {
    this.log = [];
    this.current = null;
    this.waiting = null;
    clearInterval(this.typing);
    this.typing = null;
    this.textbox.hidden = true;
    this.choices.hidden = true;
    this.mapLayer.hidden = true;
    this.overlay.hidden = true;
    this.overlayResolve = null;
    this.overlayRender = null;
    this.choiceItems = null;
    this.mapData = null;
    this.clearPortraits();
    this.closePanel();
  }

  // ---------- Background ----------
  setBackground(id) {
    const def = BACKGROUNDS[id] ?? {};
    this.bgId = id;
    this.bgHasImage = false;
    this.bg.className = `bg ${def.className ?? ''}`;
    this.bg.style.backgroundImage = '';
    this.bg.classList.remove('bg-in');
    void this.bg.offsetWidth; // restart fade-in
    this.bg.classList.add('bg-in');
    this.renderBgLabel();
    this.clearPortraits();
    const url = def.image ?? `bg/${id}.jpg`;
    probe(url).then((ok) => {
      if (!ok || this.bgId !== id) return;
      this.bgHasImage = true;
      this.bg.className = 'bg bg-in bg-image';
      this.bg.style.backgroundImage = `url("${url}")`;
      this.renderBgLabel();
    });
  }

  renderBgLabel() {
    const def = BACKGROUNDS[this.bgId];
    const show = def && !this.bgHasImage && this.bgId !== 'title';
    this.bgLabel.hidden = !show;
    if (show) this.bgLabel.textContent = `${ui('placeholderBg')}: ${tr(def.label)}`;
  }

  // ---------- Portraits: Adelina on the left, whoever she talks to on the right ----------
  showPortrait(id, mood) {
    const c = id ? CHARACTERS[id] : null;
    if (!c || c.noPortrait) {
      Object.values(this.slots).forEach((s) => s.classList.add('dim'));
      return;
    }
    const pid = c.portrait ?? id; // e.g. the unnamed 'stranger' already shows Neil's face
    const slot = pid === 'adelina' ? this.slots.left : this.slots.right;
    const dress = pid === 'adelina' ? (this.state?.outfit ?? '') : '';
    const key = `${pid}|${dress}|${mood ?? ''}`;
    if (slot.dataset.key !== key) this.fillSlot(slot, pid, mood, key, dress);
    Object.values(this.slots).forEach((s) => s.classList.toggle('dim', s !== slot));
  }

  // Adelina changed clothes while on screen: redraw her at once in the new outfit.
  refreshPortrait(id) {
    const slot = id === 'adelina' ? this.slots.left : this.slots.right;
    if (slot.hidden || slot.dataset.id !== id) return;
    const [, , mood] = (slot.dataset.key ?? '').split('|');
    const dress = this.state?.outfit ?? '';
    this.fillSlot(slot, id, mood || null, `${id}|${dress}|${mood ?? ''}`, dress);
  }

  // Pictures to try, best first: outfit + mood, outfit, (robe for robe-cross), mood, plain.
  portraitUrls(id, mood, dress) {
    const bases = [];
    if (dress) {
      bases.push(`${id}-${dress}`);
      if (dress.includes('-')) bases.push(`${id}-${dress.split('-')[0]}`);
    }
    bases.push(id);
    const urls = [];
    for (const b of bases) {
      if (mood) urls.push(`portraits/${b}-${mood}.png`);
      urls.push(`portraits/${b}.png`);
    }
    return urls;
  }

  fillSlot(slot, id, mood, key, dress = '') {
    const sameCharacter = slot.dataset.id === id;
    slot.dataset.key = key;
    slot.dataset.id = id;
    slot.hidden = false;
    if (!sameCharacter) {
      slot.replaceChildren(el('div', 'silhouette'));
      slot.classList.remove('enter');
      void slot.offsetWidth;
      slot.classList.add('enter');
    }
    const urls = this.portraitUrls(id, mood, dress);
    (async () => {
      for (const url of urls) {
        // eslint-disable-next-line no-await-in-loop
        if (await probe(url)) {
          if (slot.dataset.key !== key) return;
          const old = slot.querySelector('img:last-of-type');
          if (old && old.getAttribute('src') === url) return;
          const img = el('img');
          img.src = url;
          img.alt = '';
          if (sameCharacter && old) {
            // A change of face: the new expression fades in over the old one.
            img.className = 'mood-in';
            img.addEventListener('animationend', () => {
              slot.querySelectorAll('img').forEach((o) => { if (o !== img) o.remove(); });
              img.className = '';
            }, { once: true });
            slot.append(img);
          } else {
            slot.replaceChildren(img);
          }
          return;
        }
      }
      if (slot.dataset.key === key && !slot.querySelector('.silhouette')) slot.replaceChildren(el('div', 'silhouette'));
    })();
  }

  clearPortraits() {
    for (const slot of Object.values(this.slots)) {
      slot.hidden = true;
      slot.dataset.key = '';
      slot.dataset.id = '';
      slot.classList.remove('dim');
      slot.replaceChildren();
    }
  }

  showCaption(title) {
    this.captionText = title;
    this.caption.textContent = tr(title);
    this.caption.classList.remove('show');
    void this.caption.offsetWidth;
    this.caption.classList.add('show');
    return new Promise((r) => setTimeout(r, 2200));
  }

  // ---------- Text ----------
  say(who, text, { thought = false, mood = null, focus = null } = {}) {
    this.current = { who, text, thought };
    // focus: narration that keeps one face lit, e.g. «Она закрывает глаза» with eyes shut
    this.showPortrait(thought ? 'adelina' : (who ?? focus), mood);
    this.log.push(this.current);
    if (this.log.length > 300) this.log.shift();
    this.textbox.hidden = false;
    this.renderSpeaker();
    this.typeText(tr(text));
    return new Promise((resolve) => { this.waiting = resolve; });
  }

  renderSpeaker() {
    const c = this.current;
    if (!c) return;
    let name = '';
    if (c.thought) name = ui('thoughts');
    else if (c.who) name = tr(CHARACTERS[c.who]?.name) || c.who;
    this.speaker.textContent = name;
    this.speaker.hidden = !name;
    this.text.classList.toggle('thought', c.thought);
    this.text.classList.toggle('narration', !c.who);
  }

  typeText(full) {
    clearInterval(this.typing);
    this.fullText = full;
    this.nextMark.classList.remove('show');
    let i = 0;
    this.text.textContent = '';
    this.typing = setInterval(() => {
      i += 1;
      this.text.textContent = full.slice(0, i);
      if (i >= full.length) this.finishTyping();
    }, TYPE_MS);
  }

  finishTyping() {
    clearInterval(this.typing);
    this.typing = null;
    this.text.textContent = this.fullText ?? '';
    if (this.waiting) this.nextMark.classList.add('show');
  }

  advance() {
    if (this.panelKind || this.choiceItems || this.mapData) return;
    if (this.typing) { this.finishTyping(); return; }
    if (this.waiting) {
      const resolve = this.waiting;
      this.waiting = null;
      this.nextMark.classList.remove('show');
      resolve();
    }
  }

  // ---------- Choices ----------
  choose(items, { fateful = false } = {}) {
    if (this.typing) this.finishTyping();
    this.nextMark.classList.remove('show');
    this.choiceItems = items;
    this.choiceFateful = fateful;
    return new Promise((resolve) => {
      this.choiceResolve = (i) => {
        this.choiceItems = null;
        this.choices.hidden = true;
        this.choices.replaceChildren();
        resolve(i);
      };
      this.renderChoices();
      this.choices.hidden = false;
    });
  }

  renderChoices() {
    if (!this.choiceItems) return;
    const buttons = this.choiceItems.map((item, i) => {
      const b = el('button', `choice${item.exit ? ' exit' : ''}`);
      b.append(el('span', 'choice-num', String(i + 1)), el('span', 'choice-text', tr(item.text)));
      b.addEventListener('click', () => this.choiceResolve(i));
      return b;
    });
    const warn = this.choiceFateful
      ? [el('div', 'choice-warn', tr({
        ru: 'Выбирайте с умом: от этого зависит дальнейшая судьба героини.',
        en: 'Choose wisely: the heroine’s fate depends on it.',
      }))]
      : [];
    this.choices.replaceChildren(...warn, ...buttons);
  }

  // ---------- Map ----------
  showMap(map) {
    this.textbox.hidden = true;
    this.setBackground(map.bg ?? 'map');
    this.mapData = map;
    return new Promise((resolve) => {
      this.mapResolve = (i) => {
        this.mapData = null;
        this.mapLayer.hidden = true;
        this.mapLayer.replaceChildren();
        resolve(i);
      };
      this.renderMap();
      this.mapLayer.hidden = false;
    });
  }

  renderMap() {
    if (!this.mapData) return;
    const title = el('div', 'map-title', tr(this.mapData.title));
    const hint = el('div', 'map-hint', ui('mapHint'));
    const points = this.mapData.points.map((p, i) => {
      const b = el('button', 'map-point');
      b.style.left = `${p.x}%`;
      b.style.top = `${p.y}%`;
      b.append(el('span', 'map-dot'), el('span', 'map-label', tr(p.label)));
      b.addEventListener('click', () => this.mapResolve(i));
      return b;
    });
    this.mapLayer.replaceChildren(title, hint, ...points);
  }

  // ---------- Toasts ----------
  toast(icon, title, sub = '') {
    const t = el('div', 'toast');
    t.append(el('span', 'toast-icon', icon));
    const body = el('div', 'toast-body');
    body.append(el('div', 'toast-title', title));
    if (sub) body.append(el('div', 'toast-sub', sub));
    t.append(body);
    this.toasts.append(t);
    setTimeout(() => t.classList.add('out'), 2600);
    setTimeout(() => t.remove(), 3200);
  }

  toastStat(name, amount) {
    const s = STATS[name];
    this.toast(s.icon, `${tr(s.name)} ${amount > 0 ? '+' : ''}${amount}`);
  }

  toastRelic(id) {
    const r = RELICS[id];
    this.toast(r.icon, ui('relicToast'), tr(r.name));
  }

  toastAchievement(id) {
    const a = ACHIEVEMENTS[id];
    this.toast(a.icon, ui('achievementToast'), tr(a.name));
  }

  // ---------- Full-screen moments ----------
  showOverlay(build) {
    return new Promise((resolve) => {
      const render = () => this.overlay.replaceChildren(...build(() => done()));
      let finished = false;
      const done = () => {
        // One click can reach both a button and its box: act only once, and
        // never close a newer overlay that has opened in the meantime.
        if (finished) return;
        finished = true;
        if (this.overlayResolve === done) {
          this.overlay.hidden = true;
          this.overlayResolve = null;
          this.overlayRender = null;
        }
        resolve();
      };
      this.overlayRender = render;
      this.overlayResolve = done;
      render();
      this.overlay.hidden = false;
    });
  }

  showUnlock(name) {
    return this.showOverlay((done) => {
      const box = el('div', 'unlock');
      box.append(
        el('div', 'unlock-icon', STATS[name].icon),
        el('div', 'unlock-title', ui('statUnlocked')),
        el('div', 'unlock-sub', ui('statUnlockedSub')),
      );
      const btn = el('button', 'btn', '▼');
      btn.addEventListener('click', done);
      box.append(btn);
      box.addEventListener('click', done);
      return [box];
    });
  }

  showChapterEnd(state, story, hasNext = false) {
    this.textbox.hidden = true;
    return this.showOverlay((done) => {
      const box = el('div', 'chapter-end');
      box.append(
        el('div', 'end-kicker', ui('chapterEnd')),
        el('div', 'end-title', tr(story.title)),
        el('div', 'end-summary', ui('chapterSummary')),
        this.statsList(state),
      );
      if (!hasNext) box.append(el('div', 'end-soon', story.soon ? tr(story.soon) : ui('comingSoon')));
      const btn = el('button', 'btn', hasNext ? ui('nextChapter') : ui('toMenu'));
      btn.addEventListener('click', done);
      box.append(btn);
      return [box];
    });
  }

  statsList(state) {
    const list = el('div', 'stats-list');
    for (const key of STAT_ORDER) {
      const s = STATS[key];
      if (s.hidden) continue;
      const locked = s.lockedUntilUnlocked && !state.unlocked[key];
      const row = el('div', `stat-row${locked ? ' locked' : ''}`);
      row.append(
        el('span', 'stat-icon', locked ? '?' : s.icon),
        el('span', 'stat-name', locked ? '???' : tr(s.name)),
        el('span', 'stat-value', locked ? '' : String(state.stats[key] ?? 0)),
      );
      row.title = locked ? ui('locked') : tr(s.hint);
      const hint = el('div', 'stat-hint', locked ? ui('locked') : tr(s.hint));
      const wrap = el('div', 'stat-wrap');
      wrap.append(row, hint);
      list.append(wrap);
    }
    return list;
  }

  // ---------- Panels: journal and log ----------
  openPanel(kind) {
    this.panelKind = kind;
    this.renderPanel();
    this.panel.hidden = false;
  }

  closePanel() {
    this.panelKind = null;
    this.panel.hidden = true;
    this.panel.replaceChildren();
  }

  renderPanel() {
    if (!this.panelKind) return;
    const box = el('div', 'panel-box');
    const head = el('div', 'panel-head');
    const close = el('button', 'btn small', ui('close'));
    close.addEventListener('click', () => this.closePanel());

    if (this.panelKind === 'journal') {
      const tabs = el('div', 'tabs');
      for (const tab of ['cards', 'stats', 'relics', 'achievements']) {
        const b = el('button', `tab${this.panelTab === tab ? ' active' : ''}`, ui(tab));
        b.addEventListener('click', () => { this.panelTab = tab; this.cardOpen = null; this.renderPanel(); });
        tabs.append(b);
      }
      head.append(tabs, close);
      box.append(head, this.journalBody());
    } else {
      head.append(el('div', 'panel-title', ui('log')), close);
      const body = el('div', 'panel-body log');
      for (const entry of this.log) {
        const row = el('div', `log-row${entry.thought ? ' thought' : ''}`);
        let name = '';
        if (entry.thought) name = ui('thoughts');
        else if (entry.who) name = tr(CHARACTERS[entry.who]?.name);
        if (name) row.append(el('div', 'log-name', name));
        row.append(el('div', 'log-text', tr(entry.text)));
        body.append(row);
      }
      box.append(head, body);
      requestAnimationFrame(() => { body.scrollTop = body.scrollHeight; });
    }
    this.panel.replaceChildren(box);
  }

  journalBody() {
    const S = this.state;
    const body = el('div', 'panel-body');
    if (this.panelTab === 'cards') {
      body.append(this.cardOpen ? this.cardDetail(this.cardOpen) : this.cardGrid(S));
    } else if (this.panelTab === 'stats') {
      body.append(this.statsList(S));
    } else {
      const ids = this.panelTab === 'relics' ? S.relics : S.achievements;
      const table = this.panelTab === 'relics' ? RELICS : ACHIEVEMENTS;
      if (!ids.length) body.append(el('div', 'empty', ui('empty')));
      for (const id of ids) {
        const item = table[id];
        const row = el('div', 'item-row');
        row.append(el('span', 'item-icon', item.icon));
        const text = el('div');
        text.append(el('div', 'item-name', tr(item.name)), el('div', 'item-text', tr(item.text)));
        row.append(text);
        body.append(row);
      }
    }
    return body;
  }

  // ---------- Character cards ----------
  cardGrid(S) {
    const grid = el('div', 'card-grid');
    for (const id of FAVOURITE_ORDER) {
      const met = !!S.met?.[id];
      const card = el(met ? 'button' : 'div', `fav-card${met ? '' : ' locked'}`);
      card.style.setProperty('--c', FAVOURITES[id].colour);
      const pic = el('div', 'fav-pic');
      if (met) {
        const img = el('img');
        img.src = `portraits/${id}.png`;
        img.alt = '';
        img.onerror = () => img.replaceWith(el('div', 'silhouette'));
        pic.append(img);
      } else {
        pic.append(el('div', 'silhouette'));
      }
      card.append(pic, el('div', 'fav-name', met ? tr(CHARACTERS[id].name) : '???'),
        el('div', 'fav-role', met ? tr(FAVOURITES[id].role) : ui('notMet')));
      if (met) card.addEventListener('click', () => { this.cardOpen = id; this.renderPanel(); });
      grid.append(card);
    }
    return grid;
  }

  cardDetail(id) {
    const f = FAVOURITES[id];
    const bond = Math.max(0, Math.min(5, this.state?.bond?.[id] ?? 0));
    const hearts = el('div', 'fav-hearts', '♥'.repeat(bond) + '♡'.repeat(5 - bond));
    hearts.title = ui('bond');
    const wrap = el('div', 'fav-detail');
    wrap.style.setProperty('--c', f.colour);
    const pic = el('div', 'fav-pic big');
    const img = el('img');
    img.src = `portraits/${id}.png`;
    img.alt = '';
    pic.append(img);
    const text = el('div', 'fav-text');
    const back = el('button', 'btn small', `← ${ui('back')}`);
    back.addEventListener('click', () => { this.cardOpen = null; this.renderPanel(); });
    text.append(
      el('div', 'fav-name big', tr(CHARACTERS[id].name)),
      el('div', 'fav-role', tr(f.role)),
      hearts,
      el('div', 'fav-quote', `«${tr(f.quote)}»`),
      el('div', 'fav-bio', tr(f.bio)),
      back,
    );
    wrap.append(pic, text);
    return wrap;
  }

  toastBond(id) {
    this.toast('♥', tr(CHARACTERS[id].name), ui('bondToast'));
  }

  toastCard(id) {
    this.toast('❦', ui('cardToast'), tr(CHARACTERS[id].name));
  }

  // ---------- Effects ----------
  async fx(name) {
    const cls = `fx-${name}`;
    this.stage.classList.add(cls);
    await new Promise((r) => setTimeout(r, name === 'silence' ? 1600 : 1200));
    this.stage.classList.remove(cls);
  }

  // ---------- Language switch ----------
  rerender() {
    this.renderSpeaker();
    if (this.current) {
      this.fullText = tr(this.current.text);
      if (this.typing) this.finishTyping();
      else this.text.textContent = this.fullText;
    }
    this.renderChoices();
    this.renderMap();
    this.renderBgLabel();
    if (this.captionText) this.caption.textContent = tr(this.captionText);
    if (this.panelKind) this.renderPanel();
    this.overlayRender?.();
  }
}
