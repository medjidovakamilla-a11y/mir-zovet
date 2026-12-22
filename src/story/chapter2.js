// Chapter 2 — пишется вместе с автором, сцена за сценой (план: docs/chapter2-plan.md).
// Выборы главы 2 записываются под именами ch2_*, чтобы не путаться с c1–c6 главы 1.

import {
  bg, n, say, think, choice, option, when, end,
} from '../engine/dsl.js';

export const CHAPTER_2 = {
  title: { ru: 'Глава 2. Испытание водой', en: 'Chapter 2. Trial by Water' },
  soon: { ru: 'Следующая сцена — «Святилище» — пишется', en: 'The next scene, “The Sanctuary”, is being written' },
  start: 'dawn',
  scenes: {
    // 1. Рассвет в келье — выбор 1 (одежда)
    dawn: {
      title: { ru: 'Глава 2\nИспытание водой', en: 'Chapter 2\nTrial by Water' },
      next: 'end',
      nodes: [
        bg('cell'),
        when((s) => s.flags.c5 === 'core', [
          n('Аделина открывает глаза сразу — будто кто-то позвал.', 'Adelina opens her eyes at once — as if someone had called her.'),
          think('Ладно. День второй. Посмотрим, кто кого.', 'Fine. Day two. Let’s see who wins.', 'irony'),
        ]),
        when((s) => s.flags.c5 === 'mask', [
          n('Сначала она не двигается. Слушает: шаги за дверью, голоса, сколько их.',
            'At first she doesn’t move. She listens: footsteps beyond the door, voices, how many.'),
          think('Не показывай, что проснулась, пока не поймёшь, где ты.', 'Don’t show you’re awake until you know where you are.'),
        ]),
        when((s) => s.flags.c5 === 'absence', [
          n('Она долго не открывает глаза. Рука по привычке ищет телефон на тумбочке. Тумбочки нет.',
            'For a long time she keeps her eyes shut. Her hand reaches for the phone on the bedside table out of habit. There is no bedside table.'),
          think('Нет. Нет-нет-нет. Пусть это будет сон.', 'No. No, no, no. Let this be a dream.', 'tears'),
        ]),
        n('Серый свет через ставню. Каменный потолок. Запах ладана.',
          'Grey light through the shutter. A stone ceiling. The smell of incense.'),
        n('На секунду — всего на одну — ей кажется, что она дома и сейчас мама крикнет: «Адель, завтрак!»',
          'For a second — just one — she thinks she’s at home and Mum is about to shout: “Adel, breakfast!”'),
        n('Никто не кричит.', 'No one shouts.'),
        n('Телефон в кармане: 2%, связи нет. Последнее сообщение от мамы так и висит на экране. Аделина выключает телефон — сберечь заряд. Зачем, она сама не знает.',
          'The phone in her pocket: 2%, no signal. Mum’s last message still sits on the screen. Adelina switches the phone off to save the battery. Why, she doesn’t know herself.'),
        when((s) => s.flags.neilPast, [
          n('На столе — его свеча, догоревшая до конца, и корка хлеба.',
            'On the table is his candle, burnt right down, and a crust of bread.'),
          think('Он правда остался бы, если бы я попросила?', 'Would he really have stayed if I’d asked?'),
        ], [
          when((s) => (s.bond?.neil ?? 0) <= 0, [
            n('Дверь так и не заперта.', 'The door is still unlocked.'),
            think('Не пленница. Но и не гостья.', 'Not a prisoner. But not a guest either.', 'irony'),
          ]),
        ]),
        when((s) => s.flags.amulet, [
          n('Амулет под подушкой холодный — как будто ночью ничего не было. Слишком холодный.',
            'The amulet under her pillow is cold — as if nothing had happened in the night. Too cold.'),
        ]),
        n('Стук. В дверь заглядывает Мирена с охапкой серой ткани. Сияет.',
          'A knock. Mirena peeks in with an armful of grey cloth. She’s beaming.'),
        say('mirena', 'Доброе утро, госпожа герой! Я принесла одежду. Сегодня испытание, мать Ильва уже в святилище.',
          'Good morning, lady hero! I brought you clothes. The trial is today; Mother Ilva is already in the sanctuary.'),
        say('mirena', 'Говорят, из столицы кто-то едет. Говорят — за тобой.',
          'They say someone is coming from the capital. They say — for you.'),
        n('Она кладёт на кровать рясу послушницы: простую, серую, с капелькой Аквы у ворота.',
          'She lays a novice’s robe on the bed: plain, grey, with Aqua’s water drop at the collar.'),
        choice('ch2_clothes',
          option('mask', 'Надеть рясу', 'Put on the robe', [
            think('Хотят видеть героиню — увидят. Костюм выдали, роль тоже.',
              'They want to see a heroine — they’ll see one. They handed me the costume, and the part.', 'irony'),
            say('mirena', 'Ты как настоящая сестра!', 'You look like a real sister!'),
          ]),
          option('core', 'Остаться в своих брюках', 'Stay in her own trousers', [
            say('adelina', 'Спасибо. Но я пойду в своём.', 'Thank you. But I’ll go in my own clothes.'),
            say('mirena', 'Мать Ильва будет… удивлена.', 'Mother Ilva will be… surprised.'),
            think('Отлично. Пусть хоть кто-то здесь удивится, кроме меня.',
              'Great. Let someone here be surprised besides me for once.', 'irony'),
          ]),
          option('understanding', 'Надеть рясу, но крестик оставить поверх', 'Put on the robe, but wear her cross over it', [
            n('Мирена замирает, глядя на крестик.', 'Mirena freezes, staring at the cross.'),
            say('mirena', 'У отца Нэйля такой же…', 'Father Neil has one just like it…'),
            say('mirena', 'Только не говори матери Ильве. Здесь носят каплю, а не крест.',
              'Just don’t tell Mother Ilva. Here we wear the drop, not the cross.'),
            think('Значит, у Нэйля свои секреты. Интересно.', 'So Neil has secrets of his own. Interesting.'),
          ]),
        ),
        n('Коридор. Колокол бьёт один раз.', 'The corridor. A bell tolls once.'),
        say('mirena', 'Это за тобой.', 'That’s for you.'),
        n('Аделина идёт к святилищу.', 'Adelina walks towards the sanctuary.'),
      ],
    },

    end: {
      nodes: [end()],
    },
  },
};
