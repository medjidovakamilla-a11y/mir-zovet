// Interface text in Russian and English. Story text lives in src/story/.

const UI = {
  ru: {
    title: 'Мир, что зовёт меня',
    subtitle: 'Тёмное фэнтези · визуальная новелла',
    newGame: 'Новая игра',
    newGameConfirm: 'Начать заново? Сохранение сотрётся.',
    newGameYes: 'Да, начать заново',
    newGameNo: 'Нет, назад',
    continue: 'Продолжить',
    language: 'Язык: Русский',
    draftNote: 'Черновая версия. Текст сцен — временный, по пересказу дизайн-документа.',
    journal: 'Дневник',
    log: 'Журнал',
    menu: 'Меню',
    close: 'Закрыть',
    cards: 'Персонажи',
    cardToast: 'Новая карточка',
    notMet: 'Ещё не встречен',
    back: 'Назад',
    stats: 'Характеристики',
    relics: 'Реликвии',
    achievements: 'Достижения',
    empty: 'Пока пусто',
    locked: 'Ещё не открыто',
    thoughts: 'Аделина · мысли',
    achievementToast: 'Достижение',
    relicToast: 'Новая реликвия',
    statUnlocked: 'Новый стат открыт: ПОНИМАНИЕ',
    statUnlockedSub: 'Вы начали видеть не только мир — но и себя в нём.',
    chapterEnd: 'Конец главы',
    chapterSummary: 'Кем Аделина стала за этот день',
    comingSoon: 'Продолжение — скоро',
    nextChapter: 'Дальше: глава 2 →',
    toMenu: 'В меню',
    noMoreQuestions: 'Больше вопросов нет',
    bond: 'Отношение к Аделине',
    bondToast: 'запомнит это',
    rotate: 'Поверните телефон горизонтально',
    placeholderBg: 'временный фон',
    mapHint: 'Куда пойти?',
  },
  en: {
    title: 'The World That Calls Me',
    subtitle: 'Dark fantasy · visual novel',
    newGame: 'New Game',
    newGameConfirm: 'Start over? Your save will be erased.',
    newGameYes: 'Yes, start over',
    newGameNo: 'No, go back',
    continue: 'Continue',
    language: 'Language: English',
    draftNote: 'Draft build. Scene text is temporary, retold from the design document.',
    journal: 'Journal',
    log: 'Log',
    menu: 'Menu',
    close: 'Close',
    cards: 'Characters',
    cardToast: 'New card',
    notMet: 'Not met yet',
    back: 'Back',
    stats: 'Traits',
    relics: 'Relics',
    achievements: 'Achievements',
    empty: 'Nothing yet',
    locked: 'Not unlocked yet',
    thoughts: 'Adelina · thoughts',
    achievementToast: 'Achievement',
    relicToast: 'New relic',
    statUnlocked: 'New trait unlocked: UNDERSTANDING',
    statUnlockedSub: 'You have begun to see not only the world — but yourself in it.',
    chapterEnd: 'End of chapter',
    chapterSummary: 'Who Adelina became today',
    comingSoon: 'To be continued',
    nextChapter: 'Next: chapter 2 →',
    toMenu: 'Main menu',
    noMoreQuestions: 'No more questions',
    bond: 'How they feel about Adelina',
    bondToast: 'will remember that',
    rotate: 'Please turn your phone sideways',
    placeholderBg: 'placeholder background',
    mapHint: 'Where to go?',
  },
};

const LANG_KEY = 'mir.lang';

function detectLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'ru' || saved === 'en') return saved;
  } catch { /* storage unavailable */ }
  return (navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en';
}

let lang = detectLang();
const listeners = new Set();

export const getLang = () => lang;

export function toggleLang() {
  lang = lang === 'ru' ? 'en' : 'ru';
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* ignore */ }
  document.documentElement.lang = lang;
  listeners.forEach((fn) => fn(lang));
}

export const onLangChange = (fn) => listeners.add(fn);

/** Interface string by key. */
export const ui = (key) => UI[lang][key] ?? UI.ru[key] ?? key;

/** Story text: { ru, en } object (or plain string) → current language. */
export function tr(text) {
  if (text == null) return '';
  if (typeof text === 'string') return text;
  return text[lang] ?? text.ru ?? '';
}

document.documentElement.lang = lang;
