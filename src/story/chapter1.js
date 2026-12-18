// Chapter 1 — «Мир, что зовёт меня».
// ЧЕРНОВИК: короткий пересказ сцен из дизайн-документа, чтобы проверить механики.
// Его заменит настоящий сценарий главы 1.
// How to write scenes: see the helpers in src/engine/dsl.js.

import {
  bg, n, say, think, choice, option, questions, ask, map, point,
  when, stat, flag, relic, achievement, unlock, fx, end,
} from '../engine/dsl.js';

// Neil's farewell depends on which trait is strongest after choices 1 and 2.
// A tie is decided by choice 2. (design-decisions.md, item 6)
function neilMood(state) {
  const picks = [state.flags.c1, state.flags.c2].filter(Boolean);
  const tally = {};
  for (const p of picks) tally[p] = (tally[p] ?? 0) + 1;
  const best = Math.max(...Object.values(tally));
  const top = Object.keys(tally).filter((k) => tally[k] === best);
  return top.length === 1 ? top[0] : state.flags.c2;
}

export const CHAPTER_1 = {
  title: { ru: 'Глава 1. Мир, что зовёт меня', en: 'Chapter 1. The World That Calls Me' },
  start: 'morning',
  scenes: {
    // 0. Утро до экзамена — что Аделина теряет (сцена утверждена автором 18.12.2026)
    morning: {
      title: { ru: 'Глава 1\nМир, что зовёт меня', en: 'Chapter 1\nThe World That Calls Me' },
      next: 'exam',
      nodes: [
        bg('room'),
        n('Будильник звонит в седьмой раз. Или в восьмой. Аделина перестала считать на пятом.',
          'The alarm goes off for the seventh time. Or the eighth. Adelina stopped counting at five.'),
        think('Нейропсихология. Сегодня. Отлично. Просто отлично.',
          'Neuropsychology. Today. Great. Just great.', 'irony'),
        n('С кухни пахнет подгоревшими тостами. Мамин голос пробивается сквозь дверь.',
          'The kitchen smells of burnt toast. Mum’s voice comes through the door.'),
        say('mom', 'Адель! Завтрак на столе! Я убегаю, ключи не забудь!',
          'Adel! Breakfast’s on the table! I’m off, don’t forget your keys!'),
        think('Тосты опять угольные. Стабильность — признак здоровой семьи. Так написано в учебнике. Кажется.',
          'Charcoal toast again. Stability is a sign of a healthy family. It says so in the textbook. I think.', 'irony'),
        n('Хлопает входная дверь. В квартире становится тихо.',
          'The front door slams. The flat goes quiet.'),
        n('Зеркало в прихожей. Бледная, круги под глазами. Тонкие косички, которые она заплетала в три часа ночи вместо двадцать седьмого билета. Жёлтая куртка, чёрный топ, серебряный крестик на цепочке.',
          'The hallway mirror. Pale, dark circles under her eyes. Thin braids she plaited at three in the morning instead of learning exam question twenty-seven. Yellow jacket, black top, a silver cross on a chain.'),
        think('Крестик я купила на распродаже, потому что красивый. Бог, если ты есть, — ничего личного.',
          'I bought the cross in a sale because it was pretty. God, if you exist, it’s nothing personal.', 'irony'),
        n('Шпаргалка, сложенная вчетверо, отправляется в рукав.',
          'A cheat sheet, folded in four, goes up her sleeve.'),
        n('Телефон вибрирует. Два сообщения.', 'Her phone buzzes. Two messages.'),
        say('mom', '«Удачи, доча! Ты всё знаешь, я верю. Позвони сразу после ❤️»',
          '“Good luck, sweetheart! You know it all, I believe in you. Call me right after ❤️”'),
        say('ex', '«Надо поговорить. Сегодня.»', '“We need to talk. Today.”'),
        think('Конечно. Именно сегодня.', 'Of course. Today of all days.', 'irony'),
        choice('c0',
          option('core', 'Написать бывшему: «Нет.»', 'Text the ex: “No.”', [
            think('Одно слово. Удивительно, как легко.', 'One word. Amazing how easy that was.'),
          ]),
          option('mask', 'Написать бывшему: «Конечно 🙂» — и не прийти', 'Text the ex: “Sure 🙂” — and never show up', [
            think('Улыбочка. Пусть ждёт.', 'A little smiley. Let him wait.', 'irony'),
          ]),
          option('absence', 'Удалить сообщение, не открывая', 'Delete it without opening', [
            think('Его нет. Меня тоже нет. Удобно.', 'He doesn’t exist. Neither do I. Convenient.'),
          ]),
        ),
        choice('mom',
          option(null, 'Ответить маме: «Люблю. Позвоню после.»', 'Reply to Mum: “Love you. I’ll call after.”', [
            flag('momReplied'),
          ]),
          option(null, '«Потом отвечу. После экзамена»', '“I’ll reply later. After the exam”', []),
        ),
        think('Метро. Сорок минут, чтобы выучить то, что не выучила за семестр.',
          'The metro. Forty minutes to learn what I didn’t learn all term.', 'irony'),
      ],
    },

    // 1. Экзамен — без выбора
    exam: {
      next: 'crossing',
      nodes: [
        bg('exam'),
        n('Аудитория 312. Сорок человек, одно открытое окно, и то заклинило. Пахнет маркерами и чужим страхом.',
          'Room 312. Forty people, one open window, and even that one is stuck. It smells of markers and other people’s fear.'),
        n('За кафедрой — Инна Викторовна. Высокая, в сером костюме, очки на цепочке. Говорят, за двадцать лет она никому не поставила «отлично».',
          'At the lectern stands Inna Viktorovna. Tall, grey suit, glasses on a chain. Rumour says she hasn’t given anyone top marks in twenty years.'),
        say('examiner', 'Телефоны на край стола. Экраном вниз. Если увижу чужой почерк в вашей работе — увидимся на пересдаче. Осенью.',
          'Phones on the edge of the desk. Screen down. If I see someone else’s handwriting in your paper, I’ll see you at the resit. In autumn.'),
        think('Осенью. Звучит как приговор.', 'In autumn. Sounds like a sentence.', 'irony'),
        n('Справа — Соня. Показывает скрещённые пальцы и одними губами: «Прорвёмся».',
          'Sonya sits to her right. She crosses her fingers and mouths: “We’ll make it.”'),
        n('Аделина тянет билет.', 'Adelina draws a question card.'),
        n('Билет 27. «Функциональные блоки мозга по Лурии».',
          'Card 27. “Luria’s functional units of the brain.”'),
        think('Двадцать седьмой. Тот самый, вместо которого я заплетала косички.',
          'Twenty-seven. The very one I braided my hair instead of learning.', 'shock'),
        think('Ладно. Я знаю ответ. Я точно знаю ответ…', 'Fine. I know the answer. I definitely know the answer…', 'fear'),
        n('Ручка зависает над листом. Минута. Пять. Лист остаётся белым.',
          'The pen hovers over the page. A minute. Five. The page stays white.'),
        say('examiner', 'Пятнадцать минут прошло. Кто-то уже пишет. Кто-то — нет.',
          'Fifteen minutes gone. Some of you are writing. Some of you aren’t.'),
        n('Её взгляд скользит по рядам и на секунду задерживается на Аделине.',
          'Her gaze sweeps the rows and rests on Adelina for a second.'),
        think('Не смотри на меня. Я камень. Я парта.', 'Don’t look at me. I’m a stone. I’m a desk.', 'fear'),
        say('adelina', 'Можно выйти?', 'May I step out?'),
        say('examiner', 'Пять минут. Время пошло.', 'Five minutes. Starting now.'),
        n('Шпаргалка в рукаве будто нагревается. Аделина выходит, не оглядываясь. Никто её не останавливает.',
          'The cheat sheet in her sleeve seems to grow warm. Adelina walks out without looking back. Nobody stops her.'),
        think('Пять минут. Целая вечность. Или ничего.', 'Five minutes. An eternity. Or nothing at all.', 'irony'),
        bg('restroom'),
        n('В туалете тихо. Только капает кран.',
          'The restroom is quiet. Only the tap is dripping.'),
        n('Потом кран перестаёт капать.', 'Then the tap stops dripping.'),
        fx('flicker'),
        n('Мигает лампа. И наступает полная тишина — такая, какой не бывает в здании, полном людей.',
          'The lamp flickers. Then comes total silence — the kind that never happens in a building full of people.'),
        n('Аделина открывает дверь кабинки.', 'Adelina opens the stall door.'),
      ],
    },

    // 2. Переход — выбор 1
    crossing: {
      next: 'neil',
      nodes: [
        bg('runes'),
        n('Каменный круг. Руны горят золотом. Вокруг — люди в капюшонах.',
          'A circle of stone. Runes burning gold. Hooded figures all around.'),
        say('hooded', 'Призванная. Ты пришла.', 'The Summoned. You have come.'),
        choice('c1',
          option('edge', 'Притвориться камнем', 'Pretend to be a stone', [
            n('Аделина замирает, надеясь, что её примут за ошибку.',
              'Adelina freezes, hoping they’ll take her for a mistake.'),
          ]),
          option('core', 'Сказать: «Пиздец.»', 'Say: “Fuck.”', [
            say('adelina', 'Пиздец.', 'Fuck.'),
            fx('silence'),
            n('Звук будто поглощается камнем. Лампа гаснет.',
              'The sound seems swallowed by the stone. A lamp goes out.'),
          ]),
          option('absence', 'Закрыть дверь обратно', 'Close the door again', [
            n('Аделина закрывает дверь. Галлюцинация. Стресс, недосып, экзамен.',
              'Adelina closes the door. A hallucination. Stress, no sleep, the exam.'),
            n('Она открывает дверь снова. Круг никуда не делся.',
              'She opens the door again. The circle is still there.'),
          ]),
        ),
      ],
    },

    // 3. Нэйль — выбор 2, меню вопросов, прощание по сумме характеристик
    neil: {
      next: 'corridor',
      nodes: [
        bg('temple'),
        n('Вперёд выходит жрец. Чёрная ряса, серебряный крест, волосы цвета крови. Лицо жёсткое, словно выточенное из мрамора.',
          'A priest steps forward. A black robe, a silver cross, hair the colour of blood. His face is hard, as if carved from marble.'),
        say('neil', 'Меня зовут Нэйль. Ты в Ларессе. Таких, как ты, здесь называют перешедшими.',
          'My name is Neil. You are in Laress. People like you are called the Crossed.'),
        say('neil', 'Пятый год мы проигрываем войну демонам. Богиня молчит больше ста лет. А месяц назад в Ардале прозвучало новое пророчество.',
          'For five years we have been losing the war against the demons. The goddess has been silent for over a century. And a month ago, in Ardal, a new prophecy was spoken.'),
        think('Отлично. Война, демоны, молчащая богиня. Верните меня на экзамен.',
          'Great. War, demons, a silent goddess. Take me back to the exam.', 'irony'),
        say('adelina', 'И что теперь? Я должна спасать мир?', 'So what now? I’m supposed to save the world?'),
        choice('c2',
          option('mask',
            '«Хочешь, чтобы я тебе поверила? Тогда объясни, что будет, если я откажусь»',
            '“You want me to believe you? Then tell me what happens if I refuse”', [
              n('Нэйль холодеет.', 'Neil turns cold.'),
              say('neil', 'Тогда ты станешь чужой. Для всех.', 'Then you will be a stranger. To everyone.', 'anger'),
            ]),
          option('core',
            '«Я ничего не понимаю… но если я здесь, значит, есть причина»',
            '“I don’t understand anything… but if I’m here, there must be a reason”', [
              n('Взгляд Нэйля теплеет.', 'Neil’s gaze softens.'),
              say('neil', 'Спрашивай.', 'Ask.'),
              questions({
                id: 'neil',
                options: [
                  ask('prophecy', 'О пророчестве', 'About the prophecy', [
                    say('neil', 'Церковь веками учила: «Герой победит Короля Демонов».',
                      'For centuries the Church taught: “A hero will defeat the Demon King.”'),
                    say('neil', 'Но умирающая пророчица в Ардале сказала иное: «Она войдёт в сердце мрака и встретит Короля Демонов. Один из них падёт».',
                      'But the dying prophetess of Ardal said otherwise: “She will enter the heart of darkness and meet the Demon King. One of them will fall.”'),
                  ]),
                  ask('demons', 'О демонах', 'About the demons', [
                    say('neil', 'Демоны — не чудовища. Они живут и дышат, как мы. И умеют притворяться своими. Пока не перестают.',
                      'Demons are not monsters. They live and breathe like us. And they can pass as one of us. Until they stop pretending.'),
                  ]),
                  ask('himself', '«А ты? Кто ты такой?»', '“And you? Who are you?”', [
                    say('neil', 'Старший жрец этого храма. Чудес не творю. Чиню крышу, лечу, хороню.',
                      'The senior priest of this temple. I work no miracles. I mend the roof, I heal, I bury.'),
                    n('Он смотрит на неё дольше, чем нужно.', 'He looks at her a moment longer than he needs to.'),
                  ]),
                ],
                onAll: [achievement('wordForWord')],
              }),
            ]),
          option('edge', 'Сделать вид, что её вырубает от шока', 'Pretend to faint from shock', [
            n('Аделина оседает и закатывает глаза. Нэйль долго молчит.',
              'Adelina sinks down and rolls her eyes back. Neil is silent for a long time.'),
          ]),
        ),
        when((s) => neilMood(s) === 'core', [
          n('У двери Нэйль оборачивается.', 'At the door, Neil turns around.'),
          say('neil', 'Жди до утра. Мы ещё встретимся.', 'Wait until morning. We will meet again.'),
        ], [
          when((s) => neilMood(s) === 'mask', [
            say('neil', 'Жди до утра. Доброй ночи, госпожа.', 'Wait until morning. Good night, my lady.'),
          ], [
            say('neil', 'Жди до утра.', 'Wait until morning.'),
            n('Он уходит, не оборачиваясь.', 'He leaves without looking back.'),
          ]),
        ]),
      ],
    },

    // 4. Коридор храма — выбор 3
    corridor: {
      next: 'town',
      nodes: [
        bg('corridor'),
        think('Ждать до утра? Нет уж.', 'Wait until morning? No way.'),
        n('Коридор, холодный камень, факелы. Навстречу — юная послушница. Увидев Аделину, она падает на колени.',
          'A corridor, cold stone, torches. A young novice comes towards her — and falls to her knees at the sight of Adelina.'),
        say('mirena', 'Ты пришла. Госпожа герой…', 'You came. Lady hero…'),
        choice('c3',
          option('core', '«Я не герой. Ты ошибаешься»', '“I’m not a hero. You’re wrong”', [
            n('Мирена растеряна. Кажется, разочарована.', 'Mirena is lost. Disappointed, it seems.'),
          ]),
          option('mask', '«Ты права. Я здесь, чтобы положить всему конец»', '“You’re right. I’m here to put an end to all of it”', [
            n('Мирена сияет. Аделина надевает «правильную» улыбку.',
              'Mirena beams. Adelina puts on the “right” smile.'),
          ]),
          option('understanding', '«Почему ты так уверена?»', '“Why are you so sure?”', [
            say('mirena', 'Не знаю… Просто чувствую. В Песне Воды сказано: «Когда Источник иссякнет, явится Она».',
              'I don’t know… I just feel it. The Song of Water says: “When the Source runs dry, She will come.”'),
          ]),
        ),
        say('mirena', 'Выход за часовней. Только будьте осторожны: в городе наёмники.',
          'The way out is behind the chapel. But be careful — there are mercenaries in town.'),
      ],
    },

    // 5. Город — выбор 4 на карте, встреча у леса во всех ветках
    town: {
      next: 'night',
      nodes: [
        bg('town'),
        n('Дома на склоне. Тишина — как после долгой болезни.',
          'Houses on a hillside. A silence like after a long illness.'),
        map({
          record: 'c4',
          title: { ru: 'Город на склоне', en: 'The hillside town' },
          points: [
            point('mercs', 'limit', 18.5, 63, 'Наёмники у колодца', 'Mercenaries by the well', [
              bg('town'),
              n('У колодца трое: рыжий с ножом, девушка в перекошенной кирасе, молчаливый бородач.',
                'Three by the well: a red-haired man with a knife, a girl in a crooked cuirass, a silent bearded man.'),
              say('red', 'Чего уставилась? Один вопрос — и проваливай.', 'What are you staring at? One question, then get lost.'),
              questions({
                id: 'mercs',
                max: 1,
                exit: false,
                options: [
                  ask('war', 'О войне', 'About the war', [
                    say('girl', 'Север стёрт, восток пал. Столица держится из принципа.',
                      'The north is wiped out, the east has fallen. The capital holds on out of spite.'),
                  ]),
                  ask('prophecy', 'О пророчестве', 'About the prophecy', [
                    say('red', 'Пророчества — для тех, кому нечем платить наёмникам.',
                      'Prophecies are for people who can’t afford mercenaries.'),
                  ]),
                  ask('demons', 'О демонах', 'About the demons', [
                    say('beard', 'Я год жил с одной. Потом она сожгла мою деревню. Вместе с братьями.',
                      'I lived with one for a year. Then she burned my village. My brothers with it.'),
                  ]),
                ],
              }),
            ]),
            point('walk', 'understanding', 50, 40, 'Прогуляться по городу', 'Walk around town', [
              bg('town'),
              n('Аделина идёт по пустой улице и слышит разговор охотников.',
                'Adelina walks down an empty street and overhears two hunters.'),
              say('hunter', 'С юга пришли чужие. Серые плащи, метки на рукавах. Кого-то ищут.',
                'Strangers came from the south. Grey cloaks, marks on their sleeves. Looking for someone.'),
              say('hunter2', 'Если бы не ведьма…', 'If it weren’t for the witch…'),
            ]),
            point('temple', 'edge', 74, 62, 'Вернуться в храм', 'Go back to the temple', [
              bg('altar'),
              n('Жрецов нет. Храм пуст. Аделина снова стоит перед тем же алтарём.',
                'No priests. The temple is empty. Adelina stands before the same altar again.'),
              n('В нише алтаря что-то есть: тёмный амулет, покрытый рунами.',
                'Something lies in a niche of the altar: a dark amulet covered in runes.'),
              relic('amulet'),
              flag('amulet'),
            ]),
          ],
        }),
        bg('forest'),
        n('По дороге назад Аделина замечает у кромки леса женщину. Та смотрит прямо на неё — и исчезает между деревьями.',
          'On the way back Adelina notices a woman at the forest edge. She looks straight at her — and vanishes among the trees.'),
        think('Ещё одна галлюцинация. Конечно.', 'Another hallucination. Of course.'),
      ],
    },

    // 6. Ночь в келье — выбор 5, амулет, открытие Понимания
    night: {
      next: 'end',
      nodes: [
        bg('cell'),
        n('Келья. Узкая кровать, одна свеча. Аделина думает о прожитом дне.',
          'A cell. A narrow bed, a single candle. Adelina thinks back over the day.'),
        when((s) => s.flags.momReplied,
          [think('Последнее, что я ей написала, — «люблю». Хоть что-то я сделала правильно.',
            'The last thing I wrote to her was “love you”. At least I got one thing right.', 'tears')],
          [think('Я так и не ответила маме. «Потом». Потом.',
            'I never replied to Mum. “Later.” Later.', 'tears')]),
        when((s) => s.flags.amulet, [
          n('Под подушкой амулет понемногу теплеет.', 'Under the pillow, the amulet is slowly growing warm.'),
          stat('distortion', 1, { silent: true }),
        ]),
        choice('c5',
          option('core', '«Если я здесь не случайно, значит, должна что-то изменить»',
            '“If I’m not here by accident, then I have to change something”', [
              n('Решимость понять свою роль.', 'Resolve to understand her role.'),
            ]),
          option('mask', '«Если я хочу выжить, мне придётся играть умнее»',
            '“If I want to survive, I’ll have to play smarter”', [
              think('Наблюдать. Скрывать эмоции. Не раскрываться раньше времени. И узнать, кто та женщина в лесу.',
                'Watch. Hide my feelings. Don’t show my hand too early. And find out who that woman in the forest was.'),
            ]),
          option('absence', '«Я не могу сейчас думать. Всё это слишком…»',
            '“I can’t think right now. It’s all too much…”', [
              n('Мысли гаснут одна за другой. Аделина отключается.',
                'Her thoughts go out one by one. Adelina switches off.'),
            ]),
        ),
        when((s) => s.stats.understanding > 0, [unlock('understanding')]),
      ],
    },

    end: {
      nodes: [end()],
    },
  },
};
