// Traits, characters, relics, achievements and backgrounds.
// Text comes from the design document «Мир, что зовёт меня».

export const STATS = {
  core: {
    icon: '◉',
    name: { ru: 'Ядро', en: 'Core' },
    hint: { ru: 'Будь собой — и сила будет с тобой.', en: 'Be yourself, and strength will be with you.' },
  },
  mask: {
    icon: '◑',
    name: { ru: 'Маска', en: 'Mask' },
    hint: {
      ru: 'Иногда нужно спрятаться за маской. Но слишком много лжи может стоить тебе себя.',
      en: 'Sometimes you need to hide behind a mask. But too many lies may cost you yourself.',
    },
  },
  edge: {
    icon: '◇',
    name: { ru: 'Грань', en: 'Edge' },
    hint: { ru: 'Сохраняй силы и не позволяй себе сгореть.', en: 'Save your strength and don’t let yourself burn out.' },
  },
  limit: {
    icon: '▲',
    name: { ru: 'Предел', en: 'Limit' },
    hint: { ru: 'Порой надо идти до конца. Но будь готова к последствиям.', en: 'Sometimes you must go all the way. But be ready for the consequences.' },
  },
  absence: {
    icon: '○',
    name: { ru: 'Отсутствие', en: 'Absence' },
    hint: {
      ru: 'Иногда лучше уйти в себя, чтобы не сломаться. Но не забудь вернуться.',
      en: 'Sometimes it’s better to withdraw so you don’t break. But don’t forget to come back.',
    },
  },
  understanding: {
    icon: '◎',
    name: { ru: 'Понимание', en: 'Understanding' },
    hint: { ru: 'Его нужно прокачивать, чтобы героиня сохранила рассудок.', en: 'Grow it to keep the heroine sane.' },
    lockedUntilUnlocked: true,
  },
  distortion: {
    icon: '✶',
    name: { ru: 'Искажение', en: 'Distortion' },
    hint: { ru: 'Мир не всегда таков, каким кажется.', en: 'The world is not always what it seems.' },
    hidden: true, // never shown to the player
  },
};

export const STAT_ORDER = ['core', 'mask', 'edge', 'limit', 'absence', 'understanding', 'distortion'];

// Portraits: public/portraits/<id>.png, moods as <id>-<mood>.png. Until a picture
// exists, a dark silhouette stands in. noPortrait: part of the background, no picture.
export const CHARACTERS = {
  adelina: { name: { ru: 'Аделина', en: 'Adelina' } },
  neil: { name: { ru: 'Нэйль', en: 'Neil' } },
  mirena: { name: { ru: 'Сестра Мирена', en: 'Sister Mirena' } },
  hooded: { name: { ru: 'Человек в капюшоне', en: 'Hooded figure' }, noPortrait: true },
  red: { name: { ru: 'Рыжий наёмник', en: 'Red-haired mercenary' } },
  girl: { name: { ru: 'Девушка в кирасе', en: 'Girl in a cuirass' } },
  beard: { name: { ru: 'Бородач', en: 'Bearded man' } },
  hunter: { name: { ru: 'Охотник', en: 'Hunter' }, noPortrait: true },
  hunter2: { name: { ru: 'Второй охотник', en: 'Second hunter' }, noPortrait: true },
};

export const RELICS = {
  amulet: {
    icon: '⟡',
    name: { ru: 'Неизвестная реликвия', en: 'Unknown relic' },
    text: { ru: 'Тёмный амулет с рунами. Найден в нише алтаря.', en: 'A dark amulet covered in runes. Found in a niche by the altar.' },
  },
};

export const ACHIEVEMENTS = {
  wordForWord: {
    icon: '❦',
    name: { ru: 'Слово за слово', en: 'Word for Word' },
    text: { ru: 'Задать Нэйлю все три вопроса.', en: 'Ask Neil all three questions.' },
  },
};

// Backgrounds. A picture saved as public/bg/<id>.jpg (e.g. bg/exam.jpg) replaces
// the CSS placeholder automatically. To use another file name, add image: 'bg/…'.
export const BACKGROUNDS = {
  title: { label: { ru: 'титул', en: 'title' }, className: 'bg-title' },
  exam: { label: { ru: 'аудитория, экзамен', en: 'exam hall' }, className: 'bg-exam' },
  restroom: { label: { ru: 'туалет университета', en: 'university restroom' }, className: 'bg-restroom' },
  runes: { label: { ru: 'каменный круг с рунами', en: 'stone circle of runes' }, className: 'bg-runes' },
  temple: { label: { ru: 'зал храма', en: 'temple hall' }, className: 'bg-temple' },
  corridor: { label: { ru: 'коридор храма', en: 'temple corridor' }, className: 'bg-corridor' },
  town: { label: { ru: 'город на склоне', en: 'hillside town' }, className: 'bg-town' },
  altar: { label: { ru: 'пустой храм, алтарь', en: 'empty temple, altar' }, className: 'bg-altar' },
  forest: { label: { ru: 'кромка леса', en: 'forest edge' }, className: 'bg-forest' },
  cell: { label: { ru: 'келья, свеча', en: 'cell, candle' }, className: 'bg-cell' },
  map: { label: { ru: 'карта города', en: 'town map' }, className: 'bg-map' },
};
