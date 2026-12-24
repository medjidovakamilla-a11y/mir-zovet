import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/lora/400.css';
import '@fontsource/lora/400-italic.css';
import './style.css';

import { ui, toggleLang, onLangChange } from './i18n.js';
import { View, preloadPortraits } from './engine/view.js';
import { Runner } from './engine/runner.js';
import { newState, loadGame, hasSave, clearSave } from './engine/state.js';
import { CHAPTERS } from './story/index.js';

const view = new View();
const title = document.querySelector('#title');
const hud = document.querySelector('#hud');
let confirmNew = false;
let playing = false;
let runner = null;

function renderHud() {
  hud.replaceChildren(
    hudButton(ui('journal'), () => view.openPanel('journal')),
    hudButton(ui('log'), () => view.openPanel('log')),
    hudButton(ui('language').includes('English') ? 'EN' : 'RU', () => toggleLang()),
    hudButton(ui('menu'), () => showTitle()),
  );
}

function hudButton(label, onClick) {
  const b = document.createElement('button');
  b.className = 'hud-btn';
  b.textContent = label;
  b.addEventListener('click', (e) => { e.stopPropagation(); onClick(); });
  return b;
}

function renderTitle() {
  const box = document.createElement('div');
  box.className = 'title-box';
  const h1 = document.createElement('h1');
  h1.textContent = ui('title');
  const sub = document.createElement('div');
  sub.className = 'title-sub';
  sub.textContent = ui('subtitle');
  const line = document.createElement('div');
  line.className = 'title-line';
  const menu = document.createElement('div');
  menu.className = 'title-menu';

  const startNew = () => { confirmNew = false; clearSave(); start(newState()); };
  if (confirmNew) {
    // A clear question with two answers, so the first click never looks like nothing happened.
    const ask = document.createElement('div');
    ask.className = 'title-ask';
    ask.textContent = ui('newGameConfirm');
    menu.append(
      ask,
      menuButton(ui('newGameYes'), startNew),
      menuButton(ui('newGameNo'), () => { confirmNew = false; renderTitle(); }),
    );
  } else {
    if (hasSave()) menu.append(menuButton(ui('continue'), () => start(loadGame())));
    menu.append(menuButton(ui('newGame'), () => {
      if (hasSave()) { confirmNew = true; renderTitle(); return; }
      startNew();
    }));
    menu.append(menuButton(ui('language'), () => toggleLang()));
  }

  const note = document.createElement('div');
  note.className = 'title-note';
  note.textContent = ui('draftNote');

  box.append(h1, sub, line, menu, note);
  title.replaceChildren(box);
}

function menuButton(label, onClick) {
  const b = document.createElement('button');
  b.className = 'title-btn';
  b.textContent = label;
  b.addEventListener('click', onClick);
  return b;
}

function showTitle() {
  playing = false;
  runner?.stop();
  view.reset();
  view.setBackground('title');
  hud.hidden = true;
  confirmNew = false;
  renderTitle();
  title.hidden = false;
}

async function start(state) {
  title.hidden = true;
  hud.hidden = false;
  view.reset();
  view.state = state;
  playing = true;
  runner?.stop();
  const index = Math.min(Math.max((state.chapter ?? 1) - 1, 0), CHAPTERS.length - 1);
  const chapter = CHAPTERS[index];
  const current = new Runner(chapter, state, view, { hasNext: index < CHAPTERS.length - 1 });
  runner = current;
  try {
    await current.play(state.scene ?? chapter.start);
  } catch (e) {
    console.error(e);
  }
  if (runner !== current || current.stopped) return;
  // The chapter ended: go on to the next one, or back to the title after the last.
  if (state.chapter - 1 > index && CHAPTERS[state.chapter - 1]) start(state);
  else showTitle();
}

onLangChange(() => {
  renderHud();
  if (!title.hidden) renderTitle();
});

renderHud();
showTitle();
preloadPortraits();

// For testing in the browser console.
window.__mir = { view };
