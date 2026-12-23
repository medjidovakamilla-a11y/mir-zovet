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
  ardian: { name: { ru: 'Ардиан', en: 'Ardian' } },
  kailan: { name: { ru: 'Кайлан', en: 'Kailan' } },
  rein: { name: { ru: 'Рэйн', en: 'Rein' } },
  lisan: { name: { ru: 'Лисан', en: 'Lisan' } },
  eirin: { name: { ru: 'Эйрин', en: 'Eirin' } },
  leia: { name: { ru: 'Лейа', en: 'Leia' } },
  mirena: { name: { ru: 'Сестра Мирена', en: 'Sister Mirena' } },
  novice: { name: { ru: 'Послушница', en: 'Novice' }, portrait: 'mirena' },
  ilva: { name: { ru: 'Мать Ильва', en: 'Mother Ilva' } },
  priest: { name: { ru: 'Жрец', en: 'Priest' }, noPortrait: true },
  priest2: { name: { ru: 'Второй жрец', en: 'Second priest' }, noPortrait: true },
  stranger: { name: { ru: 'Незнакомец', en: 'Stranger' }, portrait: 'neil' },
  hooded: { name: { ru: 'Человек в капюшоне', en: 'Hooded figure' }, noPortrait: true },
  red: { name: { ru: 'Рыжий наёмник', en: 'Red-haired mercenary' } },
  girl: { name: { ru: 'Девушка в кирасе', en: 'Girl in a cuirass' } },
  beard: { name: { ru: 'Бородач', en: 'Bearded man' } },
  hunter: { name: { ru: 'Охотник', en: 'Hunter' }, noPortrait: true },
  hunter2: { name: { ru: 'Второй охотник', en: 'Second hunter' }, noPortrait: true },
  mom: { name: { ru: 'Мама', en: 'Mum' }, noPortrait: true },
  ex: { name: { ru: 'Бывший', en: 'The ex' }, noPortrait: true },
  examiner: { name: { ru: 'Инна Викторовна', en: 'Inna Viktorovna' }, noPortrait: true },
  sonya: { name: { ru: 'Соня', en: 'Sonya' }, noPortrait: true },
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
  room: { label: { ru: 'комната Аделины, утро', en: 'Adelina’s room, morning' }, className: 'bg-room' },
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

// Love interests: one card each in the journal. A card opens the first time the
// character speaks. colour = their signature colour on the black-and-white world.
export const FAVOURITES = {
  neil: {
    colour: '#c8323a',
    role: { ru: 'Жрец Аквы', en: 'Priest of Aqua' },
    quote: { ru: 'Богам служат не в алтаре, а в людях.', en: 'The gods are served in people, not at the altar.' },
    bio: {
      ru: 'Встречает Аделину у портала. Тихий, но не слабый. Не верит в пророчества, но верит в людей.',
      en: 'He meets Adelina at the portal. Quiet, but not weak. He does not believe in prophecies, but he believes in people.',
    },
  },
  ardian: {
    colour: '#e0245e',
    role: { ru: 'Аристократ при дворе', en: 'A nobleman at court' },
    quote: { ru: 'Ты уверена, что мир стоит спасения?', en: 'Are you sure the world is worth saving?' },
    bio: {
      ru: 'Говорит так, будто каждое слово — изысканный яд. Смертельно опасен, но пьётся легко.',
      en: 'He speaks as if every word were a refined poison. Deadly, yet so easy to drink.',
    },
  },
  kailan: {
    colour: '#8fd3ff',
    role: { ru: 'Наследник трона', en: 'Heir to the throne' },
    quote: {
      ru: 'Если хочешь изменить мир — начни с трона. Или с того, кто на нём сидит.',
      en: 'If you want to change the world, start with the throne. Or with whoever sits on it.',
    },
    bio: {
      ru: 'Стратег и дипломат в золотой клетке: выбор за него всегда делают другие.',
      en: 'A strategist and diplomat in a golden cage: others always choose for him.',
    },
  },
  rein: {
    colour: '#ff8a3d',
    role: { ru: 'Паладин', en: 'Paladin' },
    quote: { ru: 'Честь — не слово, а образ жизни.', en: 'Honour is not a word. It is a way of life.' },
    bio: {
      ru: 'Стальной воин между хаосом и порядком. Не гладит по голове, но скажет правду, даже горькую.',
      en: 'A warrior of steel between chaos and order. He will not comfort you, but he will tell you the truth, however bitter.',
    },
  },
  lisan: {
    colour: '#a46bff',
    role: { ru: 'Верховный алхимик', en: 'High alchemist' },
    quote: { ru: 'Память — худший из ядов.', en: 'Memory is the worst of poisons.' },
    bio: {
      ru: 'Служит монарху, но на деле сам себе хозяин. Соединяет науку и магию.',
      en: 'He serves the monarch, but in truth answers only to himself. He joins science and magic.',
    },
  },
  eirin: {
    colour: '#3f9a62',
    role: { ru: 'Ведьма-отшельница', en: 'Hermit witch' },
    quote: { ru: 'Ты — их очередной мессия? Не трогай мои вещи.', en: 'You’re their latest messiah? Don’t touch my things.' },
    bio: {
      ru: 'Осколок умирающей эпохи. Никому не обязана — и именно поэтому опасна.',
      en: 'A shard of a dying age. She owes no one anything, and that is exactly why she is dangerous.',
    },
  },
  leia: {
    colour: '#b9c98f',
    role: { ru: 'Травница', en: 'Herbalist' },
    quote: {
      ru: 'Я знаю 37 способов остановить сердце. И 12 — чтобы заставить его снова биться.',
      en: 'I know 37 ways to stop a heart. And 12 to make it beat again.',
    },
    bio: {
      ru: 'С виду смешливая деревенская дурочка с настойками. Но взгляд — пугающе проницательный.',
      en: 'At first glance, a giggling village fool selling tinctures. But her eyes are frighteningly sharp.',
    },
  },
};
export const FAVOURITE_ORDER = ['neil', 'ardian', 'kailan', 'rein', 'lisan', 'eirin', 'leia'];
