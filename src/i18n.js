// All game text in English and Russian.
// To change a line, edit it here. Lists ([...]) are shown one by one in a dialog.

const STRINGS = {
  en: {
    subtitle: 'A tale of the fading flame',
    newGame: 'New Game',
    continue: 'Continue',
    language: 'Language: English',
    version: 'v0.2 · early prototype',
    controlsKeys: 'Arrows / WASD — move   ·   E / Space — talk   ·   Esc — menu',
    controlsTouch: 'On-screen arrows — move   ·   A — talk',
    menu: 'Menu',
    locationVillage: 'Ashford Village',
    promptTalk: '{key} talk',
    promptLook: '{key} look',

    elderName: 'Elder Bram',
    elderIntro: [
      'Ah, a traveller! Welcome to Ashford, the last village of Emberfall.',
      'Long ago, the Great Ember kept our land warm and safe. Now its flame is fading...',
      'Every night, monsters creep out of Thornwood Forest. Our people are afraid.',
      'Rest here for now. When you are ready, the road east leads to the forest.',
    ],
    elderRepeat: [
      'The road east leads to Thornwood Forest. Be careful out there, traveller.',
    ],
    homeName: 'Your home',
    homeLines: ['Home, sweet home. The game saves your progress automatically.'],
    shopName: 'General store',
    shopLines: ['The door is locked. A note says: "Back soon!"'],
    wellName: 'Old well',
    wellLines: ['The water is cold and clear. You feel refreshed.'],
    signName: 'Signpost',
    signLines: [
      'East: Thornwood Forest.',
      'Fallen trees block the road... (coming in the next update)',
    ],
  },

  ru: {
    subtitle: 'Сказание об угасающем пламени',
    newGame: 'Новая игра',
    continue: 'Продолжить',
    language: 'Язык: Русский',
    version: 'v0.2 · ранний прототип',
    controlsKeys: 'Стрелки / WASD — идти   ·   E / Пробел — говорить   ·   Esc — меню',
    controlsTouch: 'Стрелки на экране — идти   ·   A — говорить',
    menu: 'Меню',
    locationVillage: 'Деревня Эшфорд',
    promptTalk: '{key} говорить',
    promptLook: '{key} смотреть',

    elderName: 'Старейшина Брам',
    elderIntro: [
      'А, путник! Добро пожаловать в Эшфорд — последнюю деревню Эмберфолла.',
      'Давным-давно Великое Пламя согревало и защищало нашу землю. Теперь оно угасает...',
      'Каждую ночь из Тернового леса выходят чудовища. Люди боятся.',
      'Отдохни пока. Когда будешь готов, дорога на восток приведёт тебя в лес.',
    ],
    elderRepeat: [
      'Дорога на восток ведёт в Терновый лес. Будь осторожен, путник.',
    ],
    homeName: 'Твой дом',
    homeLines: ['Дом, милый дом. Игра сохраняет прогресс автоматически.'],
    shopName: 'Лавка',
    shopLines: ['Дверь заперта. На записке: «Скоро вернусь!»'],
    wellName: 'Старый колодец',
    wellLines: ['Вода холодная и чистая. Ты чувствуешь прилив сил.'],
    signName: 'Указатель',
    signLines: [
      'Восток: Терновый лес.',
      'Дорогу завалило деревьями... (откроется в следующем обновлении)',
    ],
  },
};

const LANG_KEY = 'emberfall.lang';

function detectLang() {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === 'en' || stored === 'ru') return stored;
  } catch { /* storage unavailable */ }
  return (navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en';
}

let lang = detectLang();

export const getLang = () => lang;

export function toggleLang() {
  lang = lang === 'en' ? 'ru' : 'en';
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* ignore */ }
  return lang;
}

export function t(key) {
  return STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
}

export const FONT = '"Trebuchet MS", "Segoe UI", Verdana, sans-serif';
