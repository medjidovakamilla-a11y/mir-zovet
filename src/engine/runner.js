import { STATS, FAVOURITES } from '../data/meta.js';
import { saveGame } from './state.js';

class Jump {
  constructor(to) { this.to = to; }
}

const NO_MORE_QUESTIONS = { ru: 'Больше вопросов нет', en: 'No more questions' };

// Plays scenes node by node. The game is saved at the start of every scene.
export class Runner {
  constructor(story, state, view, { hasNext = false } = {}) {
    this.story = story;
    this.hasNext = hasNext;
    this.state = state;
    this.view = view;
    this.stopped = false;
  }

  stop() {
    this.stopped = true;
  }

  async play(sceneId) {
    let id = sceneId;
    while (id && !this.stopped) {
      const scene = this.story.scenes[id];
      if (!scene) throw new Error(`Unknown scene: ${id}`);
      this.state.scene = id;
      saveGame(this.state);
      if (scene.title) await this.view.showCaption(scene.title);
      let next = scene.next ?? null;
      try {
        await this.run(scene.nodes);
      } catch (e) {
        if (!(e instanceof Jump)) throw e;
        next = e.to;
      }
      id = next;
    }
  }

  async run(nodes) {
    for (const node of nodes) await this.exec(node);
  }

  addStat(name, amount = 1, silent = false) {
    const S = this.state;
    S.stats[name] = (S.stats[name] ?? 0) + amount;
    const meta = STATS[name];
    const invisible = meta?.hidden || (meta?.lockedUntilUnlocked && !S.unlocked[name]);
    if (!silent && !invisible) this.view.toastStat(name, amount);
  }

  async exec(node) {
    if (this.stopped) throw new Jump(null);
    const S = this.state;
    const V = this.view;
    switch (node.type) {
      case 'bg':
        V.setBackground(node.id);
        break;
      case 'say':
        if (FAVOURITES[node.who] && !S.met?.[node.who]) {
          S.met = { ...S.met, [node.who]: true };
          V.toastCard(node.who);
        }
        await V.say(node.who, node.text, { thought: node.thought, mood: node.mood, focus: node.focus });
        break;
      case 'outfit':
        S.outfit = node.id;
        V.refreshPortrait('adelina');
        break;
      case 'choice': {
        const shown = node.options.filter((o) => !o.test || o.test(S));
        const i = await V.choose(shown.map((o) => ({ text: o.text })), { fateful: node.fateful });
        const opt = shown[i];
        if (node.record) S.flags[node.record] = opt.stat ?? null;
        if (opt.stat) this.addStat(opt.stat);
        await this.run(opt.then);
        break;
      }
      case 'questions': {
        const key = `asked_${node.id}`;
        S.flags[key] ??= [];
        const asked = S.flags[key];
        const max = node.max ?? node.options.length;
        while (asked.length < max) {
          const left = node.options.filter((o) => !asked.includes(o.id));
          if (!left.length) break;
          const items = left.map((o) => ({ text: o.text }));
          const canLeave = node.exit !== false;
          if (canLeave) items.push({ text: NO_MORE_QUESTIONS, exit: true });
          const i = await V.choose(items);
          if (canLeave && i === items.length - 1) break;
          asked.push(left[i].id);
          await this.run(left[i].then);
        }
        if (node.onAll && asked.length === node.options.length) await this.run(node.onAll);
        break;
      }
      case 'map': {
        const i = await V.showMap(node);
        const p = node.points[i];
        if (node.record) S.flags[node.record] = p.id;
        if (p.stat) this.addStat(p.stat);
        await this.run(p.then);
        break;
      }
      case 'if':
        await this.run(node.test(S) ? node.then : node.else);
        break;
      case 'stat':
        this.addStat(node.name, node.add, node.silent);
        break;
      case 'bond':
        S.bond = { ...S.bond, [node.who]: (S.bond?.[node.who] ?? 0) + node.add };
        if (node.add > 0) V.toastBond(node.who);
        break;
      case 'flag':
        S.flags[node.name] = node.value;
        break;
      case 'relic':
        if (!S.relics.includes(node.id)) {
          S.relics.push(node.id);
          V.toastRelic(node.id);
        }
        break;
      case 'achievement':
        if (!S.achievements.includes(node.id)) {
          S.achievements.push(node.id);
          V.toastAchievement(node.id);
        }
        break;
      case 'unlock':
        if (!S.unlocked[node.name]) {
          S.unlocked[node.name] = true;
          await V.showUnlock(node.name);
        }
        break;
      case 'fx':
        await V.fx(node.name);
        break;
      case 'pause':
        await new Promise((r) => setTimeout(r, node.ms));
        break;
      case 'jump':
        throw new Jump(node.to);
      case 'end':
        await V.showChapterEnd(S, this.story, this.hasNext);
        if (this.hasNext) {
          S.chapter += 1;
          S.scene = null;
          saveGame(S);
        }
        throw new Jump(null);
      default:
        console.warn('Unknown node', node);
    }
  }
}
