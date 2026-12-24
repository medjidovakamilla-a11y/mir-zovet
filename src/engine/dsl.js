// Small helpers for writing scenes. Every text is given in Russian, then English.
//
//   bg('temple')                          change background
//   n('Текст', 'Text')                    narration
//   say('neil', 'Реплика', 'Line')        a character speaks
//   say('neil', 'Реплика', 'Line', 'anger')   …with a mood: shows portraits/neil-anger.png
//   think('Мысль', 'Thought', 'irony')    Adelina's inner voice (italic), mood optional
//   act('adelina', 'closed', 'Она закрывает глаза.', 'She closes her eyes.')  narration + that face
//   moods: Adelina — irony, fear, anger, tears, shock, closed (eyes shut); Neil — cold, warm, anger, surprise
//   fateful(choice(...))                  the same choice with a «choose wisely» plaque above it
//   outfit('robe')                        Adelina changes clothes: portraits/adelina-robe(-<mood>).png; outfit(null) back
//   choice('c1', option(...), ...)        a choice; 'c1' remembers which trait was picked
//   option('core', 'Текст', 'Text', [...])  one option: trait +1, then the nodes inside run
//   onlyIf(s => s.flags.amulet, option(...))  an option shown only when the test passes
//   questions({...})                      a menu of questions (see chapter1.js)
//   map({...})                            the town map with clickable points
//   when(state => ..., [...], [...])      branch on traits / flags
//   stat('distortion', 1, { silent: true })
//   flag('amulet') · relic('amulet') · achievement('wordForWord')
//   bond('neil', 1)                      a love interest warms to Adelina (hearts on the card)
//   unlock('understanding') · fx('flicker') · pause(800) · jump('sceneId') · end()

export const bg = (id) => ({ type: 'bg', id });
export const n = (ru, en) => ({ type: 'say', who: null, text: { ru, en } });
export const say = (who, ru, en, mood) => ({ type: 'say', who, text: { ru, en }, mood });
// act('adelina', 'closed', 'Она закрывает глаза.', '…') — narration that shows that face with that mood
export const act = (focus, mood, ru, en) => ({ type: 'say', who: null, focus, text: { ru, en }, mood });
export const think = (ru, en, mood) => ({ type: 'say', who: 'adelina', thought: true, text: { ru, en }, mood });

export const choice = (record, ...options) => ({ type: 'choice', record, options });
export const option = (stat, ru, en, then = []) => ({ stat, text: { ru, en }, then });
// onlyIf(s => s.flags.amulet, option(...)) — the option is shown only when the test passes
export const onlyIf = (test, opt) => ({ ...opt, test });
// fateful(choice(...)) — shows the plaque «Выбирайте с умом…» above the options
export const fateful = (node) => ({ ...node, fateful: true });
export const outfit = (id) => ({ type: 'outfit', id });

export const questions = (cfg) => ({ type: 'questions', ...cfg });
export const ask = (id, ru, en, then = []) => ({ id, text: { ru, en }, then });

export const map = (cfg) => ({ type: 'map', ...cfg });
export const point = (id, stat, x, y, ru, en, then = []) => ({ id, stat, x, y, label: { ru, en }, then });

export const when = (test, then, otherwise = []) => ({ type: 'if', test, then, else: otherwise });
export const stat = (name, add = 1, opts = {}) => ({ type: 'stat', name, add, ...opts });
export const flag = (name, value = true) => ({ type: 'flag', name, value });
export const relic = (id) => ({ type: 'relic', id });
export const achievement = (id) => ({ type: 'achievement', id });
export const unlock = (name) => ({ type: 'unlock', name });
export const fx = (name) => ({ type: 'fx', name });
export const pause = (ms) => ({ type: 'pause', ms });
export const jump = (to) => ({ type: 'jump', to });
export const end = () => ({ type: 'end' });
export const bond = (who, add = 1) => ({ type: 'bond', who, add });
