/* Темы «Время», «Дни и даты» и пять групп порядковых числительных. */

const EXTRA_TOPICS_6 = {
  A0: [
    {
      id: 'horas',
      icon: '🕒',
      title: 'Время и часы',
      es: 'La hora y los horarios',
      goal: 'Спрашивать и говорить время, обсуждать расписание.',
      minutes: 12,
      theory: [
        {
          title: 'Который час?',
          html: `<p><b>¿Qué hora es?</b> — Который час? <b>Es la una.</b> (один час) / <b>Son las dos.</b> (два часа).</p>
            <p><b>y cuarto</b> — и пятнадцать, <b>y media</b> — и тридцать, <b>menos cuarto</b> — без пятнадцати. <i>Son las siete y media.</i></p>
            <p>Время суток: <b>de la mañana</b>, <b>de la tarde</b>, <b>de la noche</b>. Вопрос о событии: <b>¿A qué hora…?</b></p>`,
          examples: [
            { es: 'Son las tres y media.', ru: 'Половина четвёртого.' },
            { es: 'Es la una y cuarto.', ru: 'Четверть второго.' },
            { es: 'Son las nueve menos cuarto.', ru: 'Без пятнадцати девять.' }
          ]
        },
        {
          title: 'Расписание и пунктуальность',
          html: `<p><b>La hora</b>, <b>el minuto</b>, <b>el reloj</b>, <b>el horario</b>. <b>¿A qué hora empieza?</b> — Во сколько начинается?</p>
            <p><b>Temprano</b> — рано, <b>tarde</b> — поздно, <b>puntual</b> — пунктуальный. <i>La clase empieza a las nueve.</i></p>`,
          examples: [
            { es: '¿A qué hora empieza la clase?', ru: 'Во сколько начинается урок?' },
            { es: 'La reunión es a las diez de la mañana.', ru: 'Встреча в десять утра.' },
            { es: 'Siempre llego puntual.', ru: 'Я всегда прихожу вовремя.' }
          ]
        }
      ],
      vocab: [
        { es: 'la hora', ru: 'час, время', pos: 'сущ., ж. р.' },
        { es: 'el minuto', ru: 'минута', pos: 'сущ., м. р.' },
        { es: 'el cuarto', ru: 'четверть', pos: 'сущ., м. р.' },
        { es: 'la media', ru: 'половина', pos: 'сущ., ж. р.' },
        { es: 'el reloj', ru: 'часы', pos: 'сущ., м. р.' },
        { es: 'la mañana', ru: 'утро', pos: 'сущ., ж. р.' },
        { es: 'la tarde', ru: 'день, вечер', pos: 'сущ., ж. р.' },
        { es: 'la noche', ru: 'ночь, вечер', pos: 'сущ., ж. р.' },
        { es: 'el mediodía', ru: 'полдень', pos: 'сущ., м. р.' },
        { es: 'la medianoche', ru: 'полночь', pos: 'сущ., ж. р.' },
        { es: 'temprano', ru: 'рано', pos: 'наречие' },
        { es: 'tarde', ru: 'поздно', pos: 'наречие' },
        { es: 'puntual', ru: 'пунктуальный', pos: 'прил.' },
        { es: 'el horario', ru: 'расписание', pos: 'сущ., м. р.' },
        { es: 'la cita', ru: 'встреча, приём', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Как сказать «3:30»?',
          options: ['Son las tres y cuarto', 'Son las tres y media', 'Son las tres menos cuarto', 'Es la una y media'],
          answer: 1,
          why: 'Y media — половина. Son las tres y media.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Es la ___ . (один час)',
          answers: ['una'],
          hint: 'Для одного часа используется женский род.',
          why: 'Es la una — «сейчас час».'
        },
        {
          type: 'choice',
          prompt: 'Как сказать «8:45»?',
          options: ['Son las ocho y cuarto', 'Son las nueve menos cuarto', 'Son las ocho y media', 'Es la nueve menos cuarto'],
          answer: 1,
          why: '8:45 = без пятнадцати девять: son las nueve menos cuarto.'
        },
        {
          type: 'order',
          prompt: 'Соберите вопрос «Во сколько начинается урок?»',
          words: ['¿A', 'qué', 'hora', 'empieza', 'la', 'clase?'],
          answer: '¿A qué hora empieza la clase?',
          why: '¿A qué hora…? — во сколько?'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Сейчас 2:15.»',
          answers: ['Son las dos y cuarto', 'Son las dos y cuarto.'],
          hint: 'Son las + число + y cuarto.',
          why: 'Son las dos y cuarto.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>puntual</b>?',
          options: ['поздний', 'пунктуальный', 'ранний', 'свободный'],
          answer: 1,
          why: 'Puntual — приходящий вовремя.'
        }
      ]
    },
    {
      id: 'dias-fechas',
      icon: '📅',
      title: 'Дни недели и даты',
      es: 'Los días y las fechas',
      goal: 'Называть дни недели, месяцы и даты.',
      minutes: 13,
      theory: [
        {
          title: 'Дни недели',
          html: `<p><b>lunes, martes, miércoles, jueves, viernes, sábado, domingo</b> — пишутся со строчной буквы.</p>
            <p><b>¿Qué día es hoy?</b> — Какой сегодня день? <b>Hoy es lunes.</b> <b>El lunes</b> — в понедельник. Выходные: <b>el fin de semana</b>.</p>`,
          examples: [
            { es: 'Hoy es miércoles.', ru: 'Сегодня среда.' },
            { es: 'El sábado voy al cine.', ru: 'В субботу я иду в кино.' },
            { es: 'El domingo descanso.', ru: 'В воскресенье я отдыхаю.' }
          ]
        },
        {
          title: 'Месяцы и дата',
          html: `<p>Месяцы: <b>enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre</b>.</p>
            <p>Дата: <b>el primero de mayo</b>, <b>el dos de mayo</b>. Вопрос: <b>¿A cuántos estamos?</b> — Какое сегодня число?</p>
            <p><b>Mi cumpleaños es el cinco de marzo.</b></p>`,
          examples: [
            { es: 'Es el primero de septiembre.', ru: 'Первое сентября.' },
            { es: 'Mi cumpleaños es el cinco de marzo.', ru: 'Мой день рождения — 5 марта.' },
            { es: 'Estamos a veinte de junio.', ru: 'Сегодня двадцатое июня.' }
          ]
        }
      ],
      vocab: [
        { es: 'enero', ru: 'январь', pos: 'сущ., м. р.' },
        { es: 'febrero', ru: 'февраль', pos: 'сущ., м. р.' },
        { es: 'marzo', ru: 'март', pos: 'сущ., м. р.' },
        { es: 'abril', ru: 'апрель', pos: 'сущ., м. р.' },
        { es: 'mayo', ru: 'май', pos: 'сущ., м. р.' },
        { es: 'junio', ru: 'июнь', pos: 'сущ., м. р.' },
        { es: 'julio', ru: 'июль', pos: 'сущ., м. р.' },
        { es: 'agosto', ru: 'август', pos: 'сущ., м. р.' },
        { es: 'septiembre', ru: 'сентябрь', pos: 'сущ., м. р.' },
        { es: 'octubre', ru: 'октябрь', pos: 'сущ., м. р.' },
        { es: 'noviembre', ru: 'ноябрь', pos: 'сущ., м. р.' },
        { es: 'diciembre', ru: 'декабрь', pos: 'сущ., м. р.' },
        { es: 'el mes', ru: 'месяц', pos: 'сущ., м. р.' },
        { es: 'el año', ru: 'год', pos: 'сущ., м. р.' },
        { es: 'la fecha', ru: 'дата', pos: 'сущ., ж. р.' },
        { es: 'el cumpleaños', ru: 'день рождения', pos: 'сущ., м. р.' },
        { es: 'la semana', ru: 'неделя', pos: 'сущ., ж. р.' },
        { es: 'el fin de semana', ru: 'выходные', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте день недели: Hoy es ___ . (среда)',
          answers: ['miércoles'],
          hint: 'Середина недели.',
          why: 'Hoy es miércoles.'
        },
        {
          type: 'choice',
          prompt: 'Какой день идёт после <b>jueves</b>?',
          options: ['miércoles', 'viernes', 'sábado', 'martes'],
          answer: 1,
          why: 'Порядок: lunes, martes, miércoles, jueves, viernes…'
        },
        {
          type: 'choice',
          prompt: 'Какой месяц идёт после <b>marzo</b>?',
          options: ['mayo', 'abril', 'junio', 'febrero'],
          answer: 1,
          why: 'Marzo → abril.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Es el ___ de mayo. (1 мая)',
          answers: ['primero'],
          hint: 'Первое число — особая форма.',
          why: 'El primero de mayo.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Мой день рождения — 5 марта.»',
          words: ['Mi', 'cumpleaños', 'es', 'el', 'cinco', 'de', 'marzo.'],
          answer: 'Mi cumpleaños es el cinco de marzo.',
          why: 'Дата: el + число + de + месяц.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Сегодня вторник.»',
          answers: ['Hoy es martes', 'Hoy es martes.'],
          hint: 'Hoy es + день.',
          why: 'Hoy es martes.'
        }
      ]
    },
    {
      id: 'ordinales-1-20',
      icon: '🥇',
      title: 'Порядковые 1–20',
      es: 'Los ordinales 1–20',
      goal: 'Называть первые двадцать порядковых числительных.',
      minutes: 12,
      theory: [
        {
          title: '1–10',
          html: `<p><b>primero, segundo, tercero, cuarto, quinto, sexto, séptimo, octavo, noveno, décimo</b>.</p>
            <p>Перед существительным мужского рода <b>primero</b> и <b>tercero</b> → <b>primer</b>, <b>tercer</b>: <i>el primer día</i>, <i>el tercer piso</i>.</p>`,
          examples: [
            { es: 'Es el primer día de clase.', ru: 'Это первый день занятий.' },
            { es: 'Vivo en el tercer piso.', ru: 'Я живу на четвёртом этаже (третий по счёту).' },
            { es: 'Es mi décimo cumpleaños.', ru: 'Это мой десятый день рождения.' }
          ]
        },
        {
          title: '11–20',
          html: `<p><b>undécimo, duodécimo, decimotercero, decimocuarto, decimoquinto, decimosexto, decimoséptimo, decimoctavo, decimonoveno, vigésimo</b>.</p>
            <p>Формы 11–19 начинаются с <b>décimo-</b> (кроме undécimo/duodécimo).</p>`,
          examples: [
            { es: 'Es el undécimo capítulo.', ru: 'Это одиннадцатая глава.' },
            { es: 'Hoy es mi decimoquinto día aquí.', ru: 'Сегодня мой пятнадцатый день здесь.' },
            { es: 'Es la vigésima vez.', ru: 'Это двадцатый раз.' }
          ]
        }
      ],
      vocab: [],
      exercises: [
        {
          type: 'choice',
          prompt: 'Как сказать «десятый»?',
          options: ['noveno', 'décimo', 'undécimo', 'vigésimo'],
          answer: 1,
          why: 'Décimo — десятый.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Es el ___ día. (первый, перед сущ. м. р.)',
          answers: ['primer'],
          hint: 'Короткая форма перед существительным.',
          why: 'Primer día — первый день.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>decimoquinto</b>?',
          options: ['пятый', 'пятнадцатый', 'пятидесятый', 'двадцать пятый'],
          answer: 1,
          why: 'Decimoquinto — пятнадцатый.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Это двадцатый раз.»',
          answers: ['Es la vigésima vez', 'Es la vigésima vez.', 'Es la veinteava vez', 'Es la veinteava vez.'],
          hint: 'Vigésimo/a + vez.',
          why: 'Es la vigésima vez.'
        }
      ]
    },
    {
      id: 'ordinales-21-40',
      icon: '🥈',
      title: 'Порядковые 21–40',
      es: 'Los ordinales 21–40',
      goal: 'Образовывать порядковые от двадцать первого до сорокового.',
      minutes: 12,
      theory: [
        {
          title: 'Десятки и единицы',
          html: `<p><b>vigésimo</b> (20-й), <b>trigésimo</b> (30-й), <b>cuadragésimo</b> (40-й).</p>
            <p>21–29: <b>vigésimo primero</b>, <b>vigésimo segundo</b>… 31–39: <b>trigésimo primero</b>, <b>trigésimo segundo</b>…</p>
            <p>Пишутся двумя словами, первая часть не меняется.</p>`,
          examples: [
            { es: 'Es mi vigésimo primero cumpleaños.', ru: 'Это мой двадцать первый день рождения.' },
            { es: 'Vivimos en el trigésimo piso.', ru: 'Мы живём на тридцатом этаже.' },
            { es: 'Es la cuadragésima página.', ru: 'Это сороковая страница.' }
          ]
        },
        {
          title: 'Согласование',
          html: `<p>Порядковое согласуется с существительным: <b>vigésima primera vez</b>, <b>trigésimo segundo día</b>.</p>`,
          examples: [
            { es: 'Es la vigésima primera vez.', ru: 'Это двадцать первый раз.' },
            { es: 'El trigésimo segundo día.', ru: 'Тридцать второй день.' },
            { es: 'La cuadragésima primera página.', ru: 'Сорок первая страница.' }
          ]
        }
      ],
      vocab: [],
      exercises: [
        {
          type: 'choice',
          prompt: 'Как сказать «31-й»?',
          options: ['trigésimo primero', 'treinta y uno', 'vigésimo primero', 'cuadragésimo primero'],
          answer: 0,
          why: '31-й = trigésimo primero.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Es la ___ vez. (двадцать первый раз, ж. р.)',
          answers: ['vigésima primera'],
          hint: 'Vigésima + primera.',
          why: 'Vigésima primera vez.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>cuadragésimo</b>?',
          options: ['четырнадцатый', 'сороковой', 'четырёхсотый', 'тридцатый'],
          answer: 1,
          why: 'Cuadragésimo — сороковой.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Это тридцать второй день.»',
          answers: ['Es el trigésimo segundo día', 'Es el trigésimo segundo día.', 'Es el trigésimo segundo dia', 'Es el trigésimo segundo dia.'],
          hint: 'Trigésimo segundo + día.',
          why: 'Es el trigésimo segundo día.'
        }
      ]
    },
    {
      id: 'ordinales-41-60',
      icon: '🥉',
      title: 'Порядковые 41–60',
      es: 'Los ordinales 41–60',
      goal: 'Образовывать порядковые от сорок первого до шестидесятого.',
      minutes: 12,
      theory: [
        {
          title: '41–59',
          html: `<p><b>cuadragésimo primero</b> (41-й), <b>cuadragésimo segundo</b>… <b>quincuagésimo</b> (50-й), <b>quincuagésimo primero</b> (51-й)…</p>
            <p>Помните: <b>quincuagésimo</b> — пятидесятый, не « cinquenta ».</p>`,
          examples: [
            { es: 'Es la cuadragésima primera página.', ru: 'Это сорок первая страница.' },
            { es: 'Hoy es su quincuagésimo cumpleaños.', ru: 'Сегодня его пятидесятый день рождения.' },
            { es: 'Es el quincuagésimo noveno día.', ru: 'Это пятьдесят девятый день.' }
          ]
        },
        {
          title: '60-й',
          html: `<p><b>sexagésimo</b> — шестидесятый. <b>sexagésimo primero</b> — шестьдесят первый.</p>`,
          examples: [
            { es: 'Es la sexagésima vez.', ru: 'Это шестидесятый раз.' },
            { es: 'El sexagésimo primer día.', ru: 'Шестьдесят первый день.' },
            { es: 'La sexagésima primera página.', ru: 'Шестьдесят первая страница.' }
          ]
        }
      ],
      vocab: [],
      exercises: [
        {
          type: 'choice',
          prompt: 'Как сказать «50-й»?',
          options: ['cuadragésimo', 'quincuagésimo', 'sexagésimo', 'cincuenta'],
          answer: 1,
          why: 'Quincuagésimo — пятидесятый.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Es la ___ vez. (сорок первый раз, ж. р.)',
          answers: ['cuadragésima primera'],
          hint: 'Cuadragésima + primera.',
          why: 'Cuadragésima primera vez.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>sexagésimo</b>?',
          options: ['шестидесятый', 'шестнадцатый', 'пятидесятый', 'сороковой'],
          answer: 0,
          why: 'Sexagésimo — шестидесятый.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Это пятьдесят девятый день.»',
          answers: ['Es el quincuagésimo noveno día', 'Es el quincuagésimo noveno día.'],
          hint: 'Quincuagésimo + noveno.',
          why: 'Es el quincuagésimo noveno día.'
        }
      ]
    },
    {
      id: 'ordinales-61-80',
      icon: '🏅',
      title: 'Порядковые 61–80',
      es: 'Los ordinales 61–80',
      goal: 'Образовывать порядковые от шестьдесят первого до восьмидесятого.',
      minutes: 12,
      theory: [
        {
          title: '61–79',
          html: `<p><b>sexagésimo primero</b> (61-й), <b>sexagésimo segundo</b>… <b>septuagésimo</b> (70-й), <b>septuagésimo primero</b>…</p>
            <p>Не путайте <b>septuagésimo</b> (70-й) и <b>séptimo</b> (7-й).</p>`,
          examples: [
            { es: 'Es el sexagésimo primero.', ru: 'Это шестьдесят первый.' },
            { es: 'La septuagésima página.', ru: 'Семидесятая страница.' },
            { es: 'El septuagésimo noveno día.', ru: 'Семьдесят девятый день.' }
          ]
        },
        {
          title: '80-й',
          html: `<p><b>octogésimo</b> — восьмидесятый. <b>octogésimo primero</b> — восемьдесят первый.</p>`,
          examples: [
            { es: 'Es la octogésima vez.', ru: 'Это восьмидесятый раз.' },
            { es: 'El octogésimo primer día.', ru: 'Восемьдесят первый день.' },
            { es: 'La octogésima primera página.', ru: 'Восемьдесят первая страница.' }
          ]
        }
      ],
      vocab: [],
      exercises: [
        {
          type: 'choice',
          prompt: 'Как сказать «70-й»?',
          options: ['séptimo', 'septuagésimo', 'sexagésimo', 'octogésimo'],
          answer: 1,
          why: 'Septuagésimo — семидесятый; séptimo — седьмой.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Es la ___ vez. (восьмидесятый раз, ж. р.)',
          answers: ['octogésima'],
          hint: 'Octogésimo → octogésima.',
          why: 'Octogésima vez.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>sexagésimo primero</b>?',
          options: ['шестьдесят первый', 'шестнадцатый', 'семидесятый', 'восемьдесят первый'],
          answer: 0,
          why: 'Sexagésimo primero — шестьдесят первый.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Это семьдесят девятый день.»',
          answers: ['Es el septuagésimo noveno día', 'Es el septuagésimo noveno día.'],
          hint: 'Septuagésimo + noveno.',
          why: 'Es el septuagésimo noveno día.'
        }
      ]
    },
    {
      id: 'ordinales-81-100',
      icon: '🏆',
      title: 'Порядковые 81–100',
      es: 'Los ordinales 81–100',
      goal: 'Образовывать порядковые от восемьдесят первого до сотого.',
      minutes: 12,
      theory: [
        {
          title: '81–99',
          html: `<p><b>octogésimo primero</b> (81-й)… <b>nonagésimo</b> (90-й), <b>nonagésimo primero</b>… <b>nonagésimo noveno</b> (99-й).</p>`,
          examples: [
            { es: 'Es el octogésimo primero.', ru: 'Это восемьдесят первый.' },
            { es: 'La nonagésima página.', ru: 'Девяностая страница.' },
            { es: 'El nonagésimo noveno día.', ru: 'Девяносто девятый день.' }
          ]
        },
        {
          title: '100-й',
          html: `<p><b>centésimo</b> — сотый. <b>centésima vez</b> — сотый раз.</p>`,
          examples: [
            { es: 'Es la centésima vez.', ru: 'Это сотый раз.' },
            { es: 'El centésimo día.', ru: 'Сотый день.' },
            { es: 'La centésima página.', ru: 'Сотая страница.' }
          ]
        }
      ],
      vocab: [],
      exercises: [
        {
          type: 'choice',
          prompt: 'Как сказать «90-й»?',
          options: ['noveno', 'nonagésimo', 'noventa', 'centésimo'],
          answer: 1,
          why: 'Nonagésimo — девяностый.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Es la ___ vez. (сотая, ж. р.)',
          answers: ['centésima'],
          hint: 'Centésimo → centésima.',
          why: 'Centésima vez.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>octogésimo primero</b>?',
          options: ['восемьдесят первый', 'восемнадцатый', 'девяносто первый', 'сотый'],
          answer: 0,
          why: 'Octogésimo primero — восемьдесят первый.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Это девяносто девятый день.»',
          answers: ['Es el nonagésimo noveno día', 'Es el nonagésimo noveno día.'],
          hint: 'Nonagésimo + noveno.',
          why: 'Es el nonagésimo noveno día.'
        }
      ]
    }
  ]
};
