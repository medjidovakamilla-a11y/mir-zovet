// Chapter 2 — пишется вместе с автором, сцена за сценой (план: docs/chapter2-plan.md).
// Выборы главы 2 записываются под именами ch2_*, чтобы не путаться с c1–c6 главы 1.

import {
  bg, n, say, think, choice, option, onlyIf, when, stat, flag, fx, pause, end, act, fateful, outfit,
} from '../engine/dsl.js';

const replied = (s) => !!s.flags.momReplied;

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
        act('adelina', 'closed', 'На секунду — всего на одну — ей кажется, что она дома и сейчас мама крикнет: «Адель, завтрак!»',
          'For a second — just one — she thinks she’s at home and Mum is about to shout: “Adel, breakfast!”'),
        act('adelina', 'tears', 'Никто не кричит.', 'No one shouts.'),
        when(replied, [
          think('«Люблю. Позвоню после». Я обещала. Значит, надо найти дорогу назад. Хотя бы чтобы позвонить.',
            '“Love you. I’ll call after.” I promised. So I have to find the way back. If only to make that call.'),
        ], [
          act('adelina', 'closed', 'Глаза опухли после ночи. Голова тяжёлая, как после температуры.',
            'Her eyes are swollen from the night. Her head is heavy, as if after a fever.'),
          think('Даже если я найду дорогу домой — что я ей скажу? «Прости, я решила ответить потом»?',
            'Even if I find the way home — what do I tell her? “Sorry, I decided to reply later”?', 'tears'),
        ]),
        when((s) => s.flags.phoneTried, [
          n('Телефон: 2%, связи нет. Под маминым «Позвони сразу после ❤️» — её собственное «Мам, со мной всё хорошо». И красный значок: «Не доставлено».',
            'The phone: 2%, no signal. Under Mum’s “Call me right after ❤️” is her own “Mum, I’m fine”. And a red icon: “Not delivered”.'),
          think('Может, и хорошо, что не доставлено. Это была бы неправда.', 'Maybe it’s good it wasn’t delivered. It would have been a lie.', 'tears'),
          n('Аделина выключает телефон.', 'Adelina switches the phone off.'),
        ], [
          when((s) => s.flags.phone === 'edge', [
            n('Телефон всю ночь пролежал выключенным. Она включает его ровно на секунду: одиннадцать процентов, связи нет, мамино «Позвони сразу после ❤️».',
              'The phone lay switched off all night. She turns it on for exactly one second: eleven per cent, no signal, Mum’s “Call me right after ❤️”.'),
            n('И снова выключает. Одиннадцать процентов — как глоток воды в пустыне. Его надо беречь.',
              'And switches it off again. Eleven per cent is like a sip of water in a desert. It has to last.'),
          ], [
            n('Телефон в кармане: 2%, связи нет. Всю ночь он искал сеть и почти умер. Мамино сообщение так и висит на экране.',
              'The phone in her pocket: 2%, no signal. It searched for a network all night and nearly died. Mum’s last message still sits on the screen.'),
            think('Надо было выключить его ещё вчера. Ещё одно «потом».', 'I should have switched it off yesterday. Another “later”.', 'anger'),
          ]),
        ]),
        when((s) => s.flags.neilCandle, [
          n('На столе — его свеча, догоревшая до конца, и корка хлеба.',
            'On the table is his candle, burnt right down, and a crust of bread.'),
          think('Злой, колючий — и всё-таки оставил свет. Кто ты такой, Нэйль?', 'Cross and prickly — and still he left me a light. Who are you, Neil?'),
        ], [
          when((s) => (s.bond?.neil ?? 0) <= 0, [
            n('Дверь так и не заперта.', 'The door is still unlocked.'),
            think('Не пленница. Но и не гостья.', 'Not a prisoner. But not a guest either.', 'irony'),
          ]),
        ]),
        when((s) => s.flags.amulet, [
          when((s) => s.flags.amuletLeft, [
            think('Я его не брала. А он всё равно со мной.', 'I didn’t take it. And still it’s with me.', 'fear'),
          ]),
          n('Амулет под подушкой холодный — как будто ночью ничего не было. Слишком холодный.',
            'The amulet under her pillow is cold — as if nothing had happened in the night. Too cold.'),
          n('Она прячет его за пояс, под ткань. Оставить здесь страшнее.', 'She tucks it into her waistband, under the cloth. Leaving it here would be more frightening.'),
        ]),
        when((s) => s.flags.c4f === 'absence', [
          think('Та рыжая у леса. Мне показалось. Конечно, показалось.', 'That red-haired woman by the forest. I imagined her. Of course I did.', 'fear'),
        ]),
        n('Стук. В дверь заглядывает Мирена с охапкой серой ткани. Сияет.',
          'A knock. Mirena peeks in with an armful of grey cloth. She’s beaming.'),
        when((s) => s.flags.c3a === 'absence', [
          n('Она мнётся у порога, будто не уверена, что ей тут рады.', 'She hovers at the threshold, as if unsure she’s welcome.'),
        ]),
        say('mirena', 'Доброе утро, госпожа герой!', 'Good morning, lady hero!', 'warm'),
        when((s) => s.flags.c3 === 'mask', [
          say('mirena', 'Я всю ночь молилась, чтобы у тебя всё получилось. Ты же обещала — со всем разберёшься!',
            'I prayed all night for it to go well for you. You promised — you’d handle everything!'),
          think('Обещала. Вчера. Языком. Зачем я это ляпнула?', 'I did promise. Yesterday. With my mouth. Why did I say that?', 'fear'),
        ]),
        when((s) => s.flags.c3 === 'core', [
          say('mirena', 'Я помню, ты сказала, что ты не героиня. Я всё равно за тебя молилась.',
            'I remember you said you’re not a heroine. I prayed for you anyway.'),
          think('Её не переубедить. И почему-то от этого теплее.', 'There’s no talking her out of it. And somehow that’s warming.'),
        ]),
        when((s) => s.flags.c3 === 'understanding', [
          say('mirena', 'Я думала про твой вопрос. Почему я уверена. Наверное… мне просто очень нужно, чтобы кто-то пришёл.',
            'I thought about your question. Why I’m so sure. I think… I just really need someone to come.'),
          think('Честно. Честнее, чем вся их Песнь Воды.', 'Honest. More honest than their whole Song of Water.'),
        ]),
        say('mirena', 'Ты слышала ночью? Вода в чаше стала красной. А к рассвету — снова прозрачная. Мать Ильва велела никому не говорить.',
          'Did you hear in the night? The water in the bowl turned red. And by dawn it was clear again. Mother Ilva told us not to tell anyone.', 'fear'),
        say('mirena', 'Сегодня испытание.', 'The trial is today.', 'fear'),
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
            outfit('robe'),
            act('adelina', null, 'Грубая шерсть колется и пахнет чужим мылом. В мутном оконном стекле — незнакомая послушница с её лицом.',
              'The rough wool itches and smells of someone else’s soap. In the cloudy window glass, a stranger in a novice’s robe wears her face.'),
            think('Хотят видеть героиню — увидят. Костюм выдали, роль тоже.',
              'They want to see a heroine — they’ll see one. They handed me the costume, and the part.', 'irony'),
            say('mirena', 'Ты как настоящая сестра!', 'You look like a real sister!'),
          ]),
          option('core', 'Остаться в своих брюках', 'Stay in her own trousers', [
            say('adelina', 'Спасибо. Но я пойду в своём.', 'Thank you. But I’ll go in my own clothes.'),
            n('Крестик она на всякий случай прячет под топ.', 'Just in case, she tucks the cross under her top.'),
            say('mirena', 'Мать Ильва будет… удивлена.', 'Mother Ilva will be… surprised.'),
            think('Отлично. Пусть хоть кто-то здесь удивится, кроме меня.',
              'Great. Let someone here be surprised besides me for once.', 'irony'),
          ]),
          option('understanding', 'Надеть рясу, но крестик оставить поверх', 'Put on the robe, but wear her cross over it', [
            outfit('robe-cross'),
            act('adelina', null, 'Ряса колется и пахнет чужим мылом. Аделина вытаскивает цепочку поверх ворота. Серебряный крестик ложится на серую шерсть.',
              'The robe itches and smells of someone else’s soap. Adelina pulls the chain out over the collar. The silver cross settles on the grey wool.'),
            act('mirena', 'fear', 'Мирена замирает, глядя на крестик. Вчера, в полутёмном коридоре, она его не разглядела.', 'Mirena freezes, staring at the cross. Yesterday, in the dim corridor, she didn’t make it out.'),
            say('mirena', 'У отца Нэйля такой же… Он прячет его под рясой.', 'Father Neil has one just like it… He keeps it hidden under his robe.', 'fear'),
            say('mirena', 'Спрячь его, пожалуйста. Здесь носят каплю, а не крест.',
              'Just don’t tell Mother Ilva. Here we wear the drop, not the cross.'),
            think('Нет. Это единственное, что у меня осталось своего.', 'No. It’s the only thing of my own I have left.', 'anger'),
            think('А у Нэйля, значит, свои секреты. Интересно.', 'And Neil has secrets of his own, then. Interesting.'),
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
        n('В центре — каменная чаша с водой из Источника, вокруг неё горят свечи. Жрецы стоят полукругом.',
          'In the centre is a stone bowl of water from the Source, ringed with burning candles. The priests stand in a half-circle.'),
        n('Впереди — седая женщина, прямая, как свеча. Глаза человека, который давно не ждёт чудес.',
          'In front is a grey-haired woman, straight as a candle. The eyes of someone who stopped expecting miracles long ago.'),
        think('Мать Ильва. Даже без представления понятно.', 'Mother Ilva. No introduction needed.'),
        n('Нэйль стоит у стены, в тени.', 'Neil stands by the wall, in the shadow.'),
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
          act('neil', 'surprise', 'Нэйль бледнеет.', 'Neil goes pale.'),
          think('Так. Кажется, я только что кого-то подставила.', 'Right. I think I just got someone in trouble.', 'fear'),
        ]),
        when((s) => (s.bond?.neil ?? 0) >= 1, [
          act('neil', 'warm', 'Он едва заметно кивает ей. Губы шевелятся беззвучно: «Ты справишься».',
            'He gives her a barely visible nod. His lips move without a sound: “You’ll manage.”'),
        ], [
          act('neil', 'cold', 'Он смотрит мимо неё.', 'He looks past her.'),
        ]),
        say('ilva', 'Положи ладони на края чаши. Вода узнает ту, кого ждала.',
          'Place your palms on the rim of the bowl. The water will know the one it has waited for.'),
        act('adelina', 'closed', 'Камень холодный. Аделина закрывает глаза и ждёт.', 'The stone is cold. Adelina closes her eyes and waits.'),
        pause(900),
        n('Вода не двигается. Ни ряби, ни света.', 'The water doesn’t move. Not a ripple, not a glimmer.'),
        n('Жрецы переглядываются. Кто-то шепчет.', 'The priests exchange glances. Someone whispers.'),
        say('ilva', 'Вода молчит. Как и богиня.', 'The water is silent. Like the goddess.'),
        when((s) => (s.flags.asked_neil ?? []).includes('goddess'), [
          think('Нэйль говорил: богиня молчит сто лет. Похоже, не врал.', 'Neil said the goddess has been silent for a hundred years. Looks like he wasn’t lying.'),
        ]),
        when(replied, [
          think('Мама бы сказала: «Ты всё знаешь, я верю». Ладно, мам. Держусь.',
            'Mum would say: “You know it all, I believe in you.” All right, Mum. I’m holding on.'),
        ], [
          think('Конечно, молчит. Даже вода знает, кто я. Та, что «ответит потом».',
            'Of course it’s silent. Even the water knows who I am. The one who’ll “reply later”.', 'tears'),
        ]),
        fateful(choice('ch2_trial',
          option('mask', 'Я чувствую тепло… Вода меня узнала', 'I feel warmth… The water knows me', [
            say('adelina', 'Я чувствую тепло… Вода меня узнала.', 'I feel warmth… The water knows me.', 'irony'),
            n('Жрецы облегчённо выдыхают. Кто-то даже улыбается.', 'The priests sigh with relief. Someone even smiles.'),
            say('ilva', 'Правда?', 'Truly?'),
            n('Аделина выдерживает её взгляд.', 'Adelina holds her gaze.'),
            n('Нэйль смотрит на неё долго. Он верит поступкам, а не словам.',
              'Neil looks at her for a long time. He believes deeds, not words.'),
          ]),
          option('core', 'Я не ваша героиня. Вода это знает, и я тоже', 'I’m not your heroine. The water knows it, and so do I', [
            say('adelina', 'Я не ваша героиня. Вода это знает. И я тоже.', 'I’m not your heroine. The water knows it. And so do I.', 'anger'),
            n('По залу проходит ропот.', 'A murmur runs through the hall.'),
            say('ilva', 'Честность. Редкая вещь в этих стенах.', 'Honesty. A rare thing within these walls.'),
          ]),
          onlyIf((s) => s.flags.amulet, option('limit', 'Опустить руки в воду', 'Plunge her hands into the water', [
            n('Амулет под одеждой вспыхивает жаром. Раньше, чем она успевает подумать, ладони уходят под воду.',
              'The amulet under her clothes flares hot. Before she can think, her hands slip under the water.'),
            say('priest', 'Нельзя!..', 'You mustn’t!..'),
            stat('distortion', 1, { silent: true }),
            flag('waterDark'),
            fx('flicker'),
            n('Вода чернеет, как чернила. Свечи гаснут разом.', 'The water turns black as ink. The candles go out all at once.'),
            say('ilva', 'Довольно!', 'Enough!', 'anger'),
            n('Тишина. Потом — очень тихо:', 'Silence. Then, very quietly:'),
            say('ilva', 'Такого не было сто лет.', 'This hasn’t happened in a hundred years.', 'fear'),
            act('adelina', 'shock', 'Руки мокрые до локтей. Вода с них капает чёрная, как смола.',
              'Her arms are wet to the elbows. The water dripping from them is black as pitch.'),
          ])),
        )),
        when((s) => s.flags.ch2_trial === 'mask', [
          say('ilva', 'Запомни, девочка: паладины чуют ложь, как собаки — кровь.', 'Remember, girl: paladins smell a lie the way dogs smell blood.', 'cold'),
          think('Прекрасно. Минус одна стратегия.', 'Wonderful. One strategy down.', 'fear'),
          flag('liedToWater'),
        ]),
        when((s) => s.flags.ch2_trial === 'core', [
          when((s) => (s.bond?.neil ?? 0) >= 1, [
            n('Нэйль у стены едва заметно выдыхает. Кажется, он ждал именно этого.', 'By the wall, Neil lets out a barely audible breath. It seems he was waiting for exactly this.'),
          ], [
            n('Нэйль у стены не шевелится. Но впервые смотрит прямо на неё.', 'By the wall, Neil doesn’t move. But for the first time he looks straight at her.'),
          ]),
          flag('honestTrial'),
        ]),
        say('ilva', 'Испытание не окончено. Из столицы едет паладин. Пусть решает Церковь.',
          'The trial is not over. A paladin is riding from the capital. Let the Church decide.'),
        n('Со двора доносится стук копыт.', 'From the courtyard comes the sound of hooves.'),
      ],
    },

    end: {
      nodes: [end()],
    },
  },
};
