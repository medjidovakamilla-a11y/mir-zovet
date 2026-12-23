// Chapter 2 — пишется вместе с автором, сцена за сценой (план: docs/chapter2-plan.md).
// Выборы главы 2 записываются под именами ch2_*, чтобы не путаться с c1–c6 главы 1.

import {
  bg, n, say, think, choice, option, onlyIf, when, stat, flag, fx, pause, end,
} from '../engine/dsl.js';

export const CHAPTER_2 = {
  title: { ru: 'Глава 2. Испытание водой', en: 'Chapter 2. Trial by Water' },
  soon: { ru: 'Следующая сцена — «Приезд Рэйна» — пишется', en: 'The next scene, “Rein Arrives”, is being written' },
  start: 'dawn',
  scenes: {
    // 1. Рассвет в келье — выбор 1 (одежда)
    dawn: {
      title: { ru: 'Глава 2\nИспытание водой', en: 'Chapter 2\nTrial by Water' },
      next: 'sanctuary',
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
        when((s) => s.flags.phoneTried, [
          n('Телефон: 2%, связи нет. Под маминым «Позвони сразу после ❤️» — её собственное «Мам, со мной всё хорошо». И красный значок: «Не доставлено».',
            'The phone: 2%, no signal. Under Mum’s “Call me right after ❤️” is her own “Mum, I’m fine”. And a red icon: “Not delivered”.'),
          think('Может, и хорошо, что не доставлено. Это была бы неправда.', 'Maybe it’s good it wasn’t delivered. It would have been a lie.', 'tears'),
          n('Аделина выключает телефон.', 'Adelina switches the phone off.'),
        ], [
          n('Телефон в кармане: 2%, связи нет. Последнее сообщение от мамы так и висит на экране. Аделина выключает телефон — сберечь заряд. Зачем, она сама не знает.',
            'The phone in her pocket: 2%, no signal. Mum’s last message still sits on the screen. Adelina switches the phone off to save the battery. Why, she doesn’t know herself.'),
        ]),
        when((s) => s.flags.neilCandle, [
          n('На столе — его свеча, догоревшая до конца, и корка хлеба.',
            'On the table is his candle, burnt right down, and a crust of bread.'),
          think('Злой, колючий — и всё-таки оставил свет. Кто ты такой, отец Нэйль?', 'Cross and prickly — and still he left me a light. Who are you, Father Neil?'),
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
        say('mirena', 'Доброе утро, госпожа герой!', 'Good morning, lady hero!'),
        say('mirena', 'Ты слышала ночью? Вода в чаше стала красной. А к рассвету — снова прозрачная. Мать Ильва велела никому не говорить.',
          'Did you hear in the night? The water in the bowl turned red. And by dawn it was clear again. Mother Ilva told us not to tell anyone.', 'fear'),
        say('mirena', 'Сегодня испытание.', 'The trial is today.'),
        when((s) => s.flags.miraSilent, [
          say('mirena', 'А я никому не сказала, куда ты ушла. До самого вечера!', 'And I didn’t tell anyone where you went. Right till evening!'),
          n('Она говорит это с гордостью. Будто ужин, которого её лишили, того стоил.',
            'She says it proudly. As if the supper she lost was worth it.'),
        ]),
        say('mirena', 'Говорят, из столицы кто-то едет. За тобой.', 'They say someone is coming from the capital. For you.'),
        n('На кровать ложится ряса послушницы: простая, серая, с капелькой Аквы у ворота.',
          'A novice’s robe lands on the bed: plain, grey, with Aqua’s water drop at the collar.'),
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

    // 2. Святилище — испытание чашей, выбор 2
    sanctuary: {
      next: 'end',
      nodes: [
        bg('corridor'),
        when((s) => s.flags.missedProphecy, [
          n('У двери святилища двое жрецов. Шепчутся и не замечают её.',
            'Two priests stand at the sanctuary door. They’re whispering and don’t notice her.'),
          say('priest', '…сказано, что она откроет дверь мраку.', '…it is said that she will open the door to the dark.'),
          say('priest2', 'Не «откроет», а «войдёт». И один из них падёт.', 'Not “open” — “enter”. And one of them will fall.'),
          say('priest', 'Кто «один»? Она или Король?', 'Which “one”? Her, or the King?'),
          n('Они замечают её и замолкают.', 'They notice her and fall silent.'),
          think('Отлично. Меня тут обсуждают, как прогноз погоды на конец света.',
            'Great. They discuss me like a weather forecast for the end of the world.', 'irony'),
        ]),
        bg('altar'),
        n('Круглый зал. Свет падает сверху, сквозь отверстие в куполе.',
          'A round hall. Light falls from above, through an opening in the dome.'),
        n('В центре — каменная чаша с водой из Источника. Вокруг неё полукругом стоят жрецы.',
          'In the centre is a stone bowl of water from the Source. The priests stand around it in a half-circle.'),
        n('Впереди — седая женщина, прямая, как свеча. Глаза человека, который давно не ждёт чудес.',
          'In front is a grey-haired woman, straight as a candle. The eyes of someone who stopped expecting miracles long ago.'),
        think('Мать Ильва. Даже без представления понятно.', 'Mother Ilva. No introduction needed.'),
        when((s) => s.flags.ch2_clothes === 'mask', [
          say('ilva', 'Хорошо. Ты понимаешь, где находишься.', 'Good. You understand where you are.'),
        ]),
        when((s) => s.flags.ch2_clothes === 'core', [
          n('Ильва медленно оглядывает её брюки.', 'Ilva slowly looks over her trousers.'),
          say('ilva', 'Странные одежды. Впрочем, перешедшим простительно.', 'Strange clothes. Still, those who cross over are forgiven.'),
        ]),
        when((s) => s.flags.ch2_clothes === 'understanding', [
          n('Взгляд Ильвы задерживается на крестике. Потом медленно переходит на Нэйля.',
            'Ilva’s gaze lingers on the cross. Then it slowly moves to Neil.'),
          n('Нэйль бледнеет.', 'Neil goes pale.'),
          think('Так. Кажется, я только что кого-то подставила.', 'Right. I think I just got someone in trouble.', 'fear'),
        ]),
        n('Нэйль стоит у стены, в тени.', 'Neil stands by the wall, in the shadow.'),
        when((s) => (s.bond?.neil ?? 0) >= 1, [
          n('Он едва заметно кивает ей. Губы шевелятся беззвучно: «Ты справишься».',
            'He gives her a barely visible nod. His lips move without a sound: “You’ll manage.”'),
        ], [
          n('Он смотрит мимо неё.', 'He looks past her.'),
        ]),
        say('ilva', 'Положи ладони на края чаши. Вода узнает ту, кого ждала.',
          'Place your palms on the rim of the bowl. The water will know the one it has waited for.'),
        n('Камень холодный. Аделина ждёт.', 'The stone is cold. Adelina waits.'),
        pause(900),
        n('Вода не двигается. Ни ряби, ни света.', 'The water doesn’t move. Not a ripple, not a glimmer.'),
        n('Жрецы переглядываются. Кто-то шепчет.', 'The priests exchange glances. Someone whispers.'),
        say('ilva', 'Вода молчит. Как и богиня.', 'The water is silent. Like the goddess.'),
        choice('ch2_trial',
          option('mask', 'Я чувствую тепло… Вода меня узнала', 'I feel warmth… The water knows me', [
            n('Жрецы облегчённо выдыхают. Кто-то даже улыбается.', 'The priests sigh with relief. Someone even smiles.'),
            say('ilva', 'Правда?', 'Truly?'),
            n('Аделина выдерживает её взгляд.', 'Adelina holds her gaze.'),
            n('Нэйль смотрит на неё долго. Он верит поступкам, а не словам.',
              'Neil looks at her for a long time. He believes deeds, not words.'),
          ]),
          option('core', 'Я не ваша героиня. Вода это знает, и я тоже', 'I’m not your heroine. The water knows it, and so do I', [
            n('По залу проходит ропот.', 'A murmur runs through the hall.'),
            say('ilva', 'Честность. Редкая вещь в этих стенах.', 'Honesty. A rare thing within these walls.'),
          ]),
          onlyIf((s) => s.flags.amulet, option('limit', 'Опустить руки в воду', 'Plunge her hands into the water', [
            n('Амулет в кармане вспыхивает жаром. Раньше, чем она успевает подумать, ладони уходят под воду.',
              'The amulet in her pocket flares hot. Before she can think, her hands slip under the water.'),
            say('priest', 'Нельзя!..', 'You mustn’t!..'),
            stat('distortion', 1, { silent: true }),
            flag('waterDark'),
            fx('flicker'),
            n('Вода чернеет, как чернила. Свечи гаснут разом.', 'The water turns black as ink. The candles go out all at once.'),
            say('ilva', 'Довольно!', 'Enough!'),
            n('Тишина. Потом — очень тихо:', 'Silence. Then, very quietly:'),
            say('ilva', 'Такого не было сто лет.', 'This hasn’t happened in a hundred years.'),
          ])),
        ),
        say('ilva', 'Испытание не окончено. Из столицы едет паладин. Пусть решает церковь.',
          'The trial is not over. A paladin is riding from the capital. Let the Church decide.'),
        n('Со двора доносится стук копыт.', 'From the courtyard comes the sound of hooves.'),
      ],
    },

    end: {
      nodes: [end()],
    },
  },
};
