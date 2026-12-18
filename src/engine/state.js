import { STAT_ORDER } from '../data/meta.js';

const SAVE_KEY = 'mir.save.v1';

export function newState() {
  return {
    chapter: 1,
    scene: null,
    stats: Object.fromEntries(STAT_ORDER.map((s) => [s, 0])),
    unlocked: { understanding: false },
    met: {},
    bond: {},
    flags: {},
    relics: [],
    achievements: [],
  };
}

const clone = (o) => JSON.parse(JSON.stringify(o));

export function saveGame(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ ...clone(state), savedAt: Date.now() }));
  } catch { /* storage unavailable */ }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return { ...newState(), ...JSON.parse(raw) };
  } catch {
    return null;
  }
}

export const hasSave = () => loadGame() !== null;

export function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
}

export { clone };
