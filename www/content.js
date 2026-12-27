/* Español C2 — курс испанского с нуля до C2.
   Контент: 7 уровней, 111 тем, 2900+ слов. Теория на русском, примеры и словарь на испанском. */

const COURSE = [
  {
    id: 'A0',
    name: 'Primeros pasos',
    ru: 'Первые шаги',
    desc: 'Алфавит, звуки, приветствия и база, без которой не начать.',
    color: '#e4572e',
    topics: [
      {
        id: 'alfabeto',
        icon: '🔤',
        title: 'Алфавит и звуки',
        es: 'El alfabeto y los sonidos',
        goal: 'Научиться читать по-испански почти без ошибок.',
        minutes: 12,
        theory: [
          {
            title: '27 букв и пять особых звуков',
            html: `<p>В испанском алфавите 27 букв: к латинскому добавлена <b>ñ</b> («нь»). Сочетания <b>ch</b>, <b>ll</b> и <b>rr</b> считаются двумя буквами, но читаются особым образом.</p>
              <table class="mini-table">
                <tr><td><b>h</b></td><td>всегда немая: <i>hola</i> → «ола»</td></tr>
                <tr><td><b>j</b></td><td>«х»: <i>José</i> → «хосэ»</td></tr>
                <tr><td><b>ll</b></td><td>«й» или мягкое «ль»: <i>llave</i></td></tr>
                <tr><td><b>ñ</b></td><td>«нь»: <i>España</i></td></tr>
                <tr><td><b>rr</b></td><td>раскатистая «р»: <i>perro</i></td></tr>
                <tr><td><b>v</b></td><td>близко к «б»: <i>vivir</i> → «бибир»</td></tr>
                <tr><td><b>c + e/i</b></td><td>«с» (в Испании — межзубное): <i>cine</i></td></tr>
                <tr><td><b>c + a/o/u</b></td><td>«к»: <i>casa</i></td></tr>
                <tr><td><b>g + e/i</b></td><td>«х»: <i>general</i></td></tr>
                <tr><td><b>gu + e/i</b></td><td>«г»: <i>guerra</i></td></tr>
                <tr><td><b>que / qui</b></td><td>«ке / ки»: <i>queso</i>, <i>quien</i></td></tr>
              </table>`,
            examples: [
              { es: 'Hola, ¿qué tal?', ru: 'Привет, как дела?' },
              { es: 'José vive en España.', ru: 'Хосе живёт в Испании.' },
              { es: 'La llave está en la mesa.', ru: 'Ключ на столе.' }
            ]
          },
          {
            title: 'Ударение и вопросительные знаки',
            html: `<p>Если слово заканчивается на <b>гласную</b>, <b>n</b> или <b>s</b>, ударение падает на предпоследний слог: <i>ca-sa</i>, <i>ha-blan</i>. Если на согласную — на последний: <i>ha-blar</i>, <i>ciu-dad</i>.</p>
              <p>Если слово не подчиняется правилу, ставится <b>тильда</b>: <i>café</i>, <i>teléfono</i>, <i>música</i>. Тильда также различает слова: <i>sí</i> («да») и <i>si</i> («если»).</p>
              <p>Вопросы и восклицания открываются перевёрнутым знаком: <b>¿Cómo estás?</b> <b>¡Qué bien!</b></p>`,
            examples: [
              { es: 'casa → ca-sa', ru: 'дом (ударение на «а»)' },
              { es: 'café → ca-fé', ru: 'кофе (тильда)' },
              { es: 'teléfono → te-lé-fo-no', ru: 'телефон (третий слог от конца)' },
              { es: '¿Cómo te llamas?', ru: 'Как тебя зовут?' }
            ]
          }
        ],
        vocab: [
          { es: 'hola', ru: 'привет', pos: 'междометие' },
          { es: 'adiós', ru: 'пока / до свидания', pos: 'междометие' },
          { es: 'gracias', ru: 'спасибо', pos: 'междометие' },
          { es: 'por favor', ru: 'пожалуйста (просьба)', pos: 'выражение' },
          { es: 'sí', ru: 'да', pos: 'наречие' },
          { es: 'no', ru: 'нет', pos: 'наречие' },
          { es: 'la letra', ru: 'буква', pos: 'сущ., ж. р.' },
          { es: 'la palabra', ru: 'слово', pos: 'сущ., ж. р.' },
          { es: 'el acento', ru: 'ударение', pos: 'сущ., м. р.' },
          { es: 'español', ru: 'испанский', pos: 'прил. / сущ.' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: 'Как читается буква «h» в слове <b>hola</b>?',
            options: ['Как «х»', 'Не читается', 'Как «г»', 'Как «й»'],
            answer: 1,
            why: 'В испанском h всегда немая. Hola звучит как «ола».'
          },
          {
            type: 'choice',
            prompt: 'Как звучит <b>ll</b> в слове <b>llave</b>?',
            options: ['«л»', '«й» или мягкое «ль»', '«льь» с паузой', '«в»'],
            answer: 1,
            why: 'Llave — «йаве» (в разных регионах — «льаве»).'
          },
          {
            type: 'translate',
            prompt: 'Напишите по-испански: «Испания».',
            answers: ['España'],
            hint: 'Не забудьте про ñ.',
            why: 'España пишется с ñ: Espa-ña.'
          },
          {
            type: 'order',
            prompt: 'Соберите вопрос «Как тебя зовут?»',
            words: ['¿Cómo', 'te', 'llamas?'],
            answer: '¿Cómo te llamas?',
            why: 'Порядок: вопросительное слово → возвратная частица → глагол.'
          },
          {
            type: 'choice',
            prompt: 'Где ударение в слове <b>teléfono</b>?',
            options: ['На последнем слоге', 'На втором с конца', 'На третьем с конца', 'Ударения нет'],
            answer: 2,
            why: 'Te-lé-fo-no: тильда стоит на третьем слоге от конца — это исключение из правила.'
          }
        ]
      },
      {
        id: 'saludos',
        icon: '👋',
        title: 'Приветствия и знакомство',
        es: 'Saludos y presentaciones',
        goal: 'Поздороваться, представиться и спросить собеседника о нём.',
        minutes: 10,
        theory: [
          {
            title: 'Приветствия по времени суток',
            html: `<table class="mini-table">
                <tr><td><b>Buenos días</b></td><td>доброе утро / добрый день (до обеда)</td></tr>
                <tr><td><b>Buenas tardes</b></td><td>добрый день / вечер (после обеда)</td></tr>
                <tr><td><b>Buenas noches</b></td><td>добрый вечер / спокойной ночи</td></tr>
                <tr><td><b>¿Qué tal?</b></td><td>как дела? (неформально)</td></tr>
                <tr><td><b>Mucho gusto</b></td><td>очень приятно</td></tr>
                <tr><td><b>Encantado / Encantada</b></td><td>рад(а) познакомиться</td></tr>
              </table>
              <p>Ответ на «¿Qué tal?»: <b>Bien, gracias</b>, <b>Muy bien</b>, <b>Así así</b> или <b>Mal</b>.</p>`,
            examples: [
              { es: 'Buenos días, ¿qué tal?', ru: 'Доброе утро, как дела?' },
              { es: 'Muy bien, gracias. ¿Y tú?', ru: 'Очень хорошо, спасибо. А ты?' },
              { es: 'Mucho gusto, me llamo Ana.', ru: 'Очень приятно, меня зовут Ана.' }
            ]
          },
          {
            title: 'Tú или usted?',
            html: `<p><b>Tú</b> — «ты» для друзей, семьи, сверстников. <b>Usted</b> — «вы» для незнакомых, старших, начальника. Глагол с <i>usted</i> стоит в форме 3-го лица единственного числа.</p>
              <p>Во множественном числе: <b>vosotros</b> — «вы» в Испании (друзья), <b>ustedes</b> — «вы» везде и всегда вежливо, а в Латинской Америке — вообще по умолчанию.</p>
              <p><b>Llamarse</b> — «называться»: <i>me llamo, te llamas, se llama</i>. <b>Ser de</b> — «быть откуда-то».</p>`,
            examples: [
              { es: '¿Cómo te llamas? — Me llamo Daniil.', ru: 'Как тебя зовут? — Меня зовут Даниил.' },
              { es: '¿Cómo se llama usted?', ru: 'Как вас зовут? (вежливо)' },
              { es: 'Soy de Rusia. ¿De dónde eres?', ru: 'Я из России. Откуда ты?' }
            ]
          }
        ],
        vocab: [
          { es: 'buenos días', ru: 'доброе утро', pos: 'выражение' },
          { es: 'buenas tardes', ru: 'добрый день', pos: 'выражение' },
          { es: 'buenas noches', ru: 'добрый вечер / спокойной ночи', pos: 'выражение' },
          { es: '¿qué tal?', ru: 'как дела?', pos: 'выражение' },
          { es: 'mucho gusto', ru: 'очень приятно', pos: 'выражение' },
          { es: 'me llamo', ru: 'меня зовут', pos: 'глагол + местоим.' },
          { es: '¿cómo te llamas?', ru: 'как тебя зовут?', pos: 'выражение' },
          { es: 'soy de', ru: 'я из', pos: 'глагол + предлог' },
          { es: '¿de dónde eres?', ru: 'откуда ты?', pos: 'выражение' },
          { es: 'hasta luego', ru: 'до скорого', pos: 'выражение' },
          { es: 'nos vemos', ru: 'увидимся', pos: 'выражение' },
          { es: 'encantado', ru: 'рад познакомиться', pos: 'прил.' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: 'Ты встречаешь друга утром. Что скажешь?',
            options: ['Buenas noches', 'Buenos días', 'Hasta luego', 'Mucho gusto'],
            answer: 1,
            why: 'Buenos días — доброе утро / день до обеда.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте форму глагола: Me ___ Ana. (llamarse)',
            answers: ['llamo'],
            hint: 'Форма для «yo».',
            why: 'Llamarse — возвратный глагол: me llamo, te llamas, se llama.'
          },
          {
            type: 'choice',
            prompt: 'Как вежливо спросить имя у незнакомого взрослого?',
            options: ['¿Cómo te llamas?', '¿Cómo se llama usted?', '¿Qué tal?', '¿De dónde eres?'],
            answer: 1,
            why: 'С usted используем форму 3-го лица: se llama. Вариант с tú — для друзей.'
          },
          {
            type: 'order',
            prompt: 'Соберите вопрос «Откуда ты?»',
            words: ['¿De', 'dónde', 'eres?'],
            answer: '¿De dónde eres?',
            why: 'Ser de + место: ¿De dónde eres? — «Откуда ты?»'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Меня зовут Ана.»',
            answers: ['Me llamo Ana', 'Me llamo Ana.'],
            hint: 'Возвратная форма llamarse.',
            why: 'Me llamo Ana — буквально «я называю себя Ана».'
          },
          {
            type: 'choice',
            prompt: 'Что ответить на «Mucho gusto»?',
            options: ['Encantado/a', 'Buenos días', 'No, gracias', 'Hasta mañana'],
            answer: 0,
            why: 'Encantado (мужчина) / Encantada (женщина) — «взаимно приятно».'
          }
        ]
      },
      {
        id: 'genero',
        icon: '📚',
        title: 'Род, артикли и число',
        es: 'Género, artículos y plural',
        goal: 'Правильно ставить el/la, un/una и образовывать множественное число.',
        minutes: 12,
        theory: [
          {
            title: 'Мужской и женский род',
            html: `<p>У каждого существительного есть род. Обычно слова на <b>-o</b> — мужского рода (<i>el libro</i>), на <b>-a</b> — женского (<i>la mesa</i>). Но есть исключения, которые надо запомнить:</p>
              <ul>
                <li><b>el día</b> — день, <b>el mapa</b> — карта, <b>el problema</b> — проблема, <b>el idioma</b> — язык;</li>
                <li><b>la mano</b> — рука, <b>la foto</b> — фотография, <b>la moto</b> — мотоцикл.</li>
              </ul>
              <p>Артикли: <b>el / la</b> (определённый), <b>un / una</b> (неопределённый).</p>`,
            examples: [
              { es: 'el libro / la mesa', ru: 'книга (м. р.) / стол (ж. р.)' },
              { es: 'un problema / una mano', ru: 'проблема / рука' },
              { es: 'El día es bonito.', ru: 'День прекрасный.' }
            ]
          },
          {
            title: 'Множественное число',
            html: `<p>Если слово заканчивается на гласную — добавляем <b>-s</b>: <i>libro → libros</i>. Если на согласную — <b>-es</b>: <i>ciudad → ciudades</i>. Если на <b>-z</b>, z меняется на c: <i>lápiz → lápices</i>.</p>
              <p>Артикли тоже меняются: <b>el → los</b>, <b>la → las</b>, <b>un → unos</b>, <b>una → unas</b>.</p>`,
            examples: [
              { es: 'el libro → los libros', ru: 'книга → книги' },
              { es: 'la ciudad → las ciudades', ru: 'город → города' },
              { es: 'el lápiz → los lápices', ru: 'карандаш → карандаши' }
            ]
          }
        ],
        vocab: [
          { es: 'el libro', ru: 'книга', pos: 'сущ., м. р.' },
          { es: 'la mesa', ru: 'стол', pos: 'сущ., ж. р.' },
          { es: 'el chico', ru: 'парень', pos: 'сущ., м. р.' },
          { es: 'la chica', ru: 'девушка', pos: 'сущ., ж. р.' },
          { es: 'el problema', ru: 'проблема', pos: 'сущ., м. р. (искл.)' },
          { es: 'la mano', ru: 'рука', pos: 'сущ., ж. р. (искл.)' },
          { es: 'el día', ru: 'день', pos: 'сущ., м. р. (искл.)' },
          { es: 'la ciudad', ru: 'город', pos: 'сущ., ж. р.' },
          { es: 'el amigo', ru: 'друг', pos: 'сущ., м. р.' },
          { es: 'la casa', ru: 'дом', pos: 'сущ., ж. р.' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: 'Выберите артикль: ___ problema',
            options: ['la', 'el', 'una', 'los'],
            answer: 1,
            why: 'Problema — исключение мужского рода: el problema.'
          },
          {
            type: 'fill',
            prompt: 'Образуйте множественное число: la ciudad → las ___',
            answers: ['ciudades'],
            hint: 'Слово заканчивается на согласную.',
            why: 'К согласной добавляем -es: ciudad → ciudades.'
          },
          {
            type: 'choice',
            prompt: 'Какого рода слово <b>mano</b>?',
            options: ['Мужского: el mano', 'Женского: la mano', 'Среднего', 'Род зависит от контекста'],
            answer: 1,
            why: 'Mano — исключение женского рода, хотя заканчивается на -o: la mano.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте артикль: ___ chicas son estudiantes.',
            answers: ['Las'],
            hint: 'Женский род, множественное число.',
            why: 'Chicas — женский род, множественное число → las.'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «Книги новые.»',
            words: ['Los', 'libros', 'son', 'nuevos.'],
            answer: 'Los libros son nuevos.',
            why: 'Артикль и прилагательное согласуются с существительным во множественном числе.'
          },
          {
            type: 'choice',
            prompt: 'Выберите правильный вариант: ___ mesa',
            options: ['un', 'una', 'el', 'los'],
            answer: 1,
            why: 'Mesa — женского рода, поэтому неопределённый артикль una.'
          }
        ]
      },
      {
        id: 'numeros',
        icon: '🔢',
        title: 'Числа и счёт',
        es: 'Los números y el conteo',
        goal: 'Считать до ста и использовать числа в возрасте, ценах и количестве.',
        minutes: 14,
        theory: [
          {
            title: 'Числа от 0 до 100',
            html: `<p>0–15 нужно запомнить: <b>cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez, once, doce, trece, catorce, quince</b>.</p>
              <p>16–19: <b>dieciséis, diecisiete, dieciocho, diecinueve</b>. Десятки: <b>veinte, treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa, cien</b>. Между десятком и единицей ставим <b>y</b>: <i>treinta y cinco</i>.</p>`,
            examples: [
              { es: 'veintiuno', ru: 'двадцать один' },
              { es: 'cuarenta y dos', ru: 'сорок два' },
              { es: 'cien libros', ru: 'сто книг' }
            ]
          },
          {
            title: 'Числа в жизни',
            html: `<p>Возраст: <i>Tengo veinte años.</i> Цена: <i>Cuesta treinta euros.</i> Количество: <i>Hay doce estudiantes.</i></p>
              <p>Номер телефона и адрес называют по цифрам: <i>dos, cero, uno…</i> Перед существительным число обычно ставится прямо: <i>tres libros</i>.</p>`,
            examples: [
              { es: 'Tengo veinte años.', ru: 'Мне двадцать лет.' },
              { es: 'Cuesta treinta euros.', ru: 'Это стоит тридцать евро.' },
              { es: 'Hay doce estudiantes en la clase.', ru: 'В классе двенадцать студентов.' }
            ]
          }
        ],
        vocab: [
          { es: 'uno', ru: 'один', pos: 'числительное' },
          { es: 'dos', ru: 'два', pos: 'числительное' },
          { es: 'tres', ru: 'три', pos: 'числительное' },
          { es: 'cuatro', ru: 'четыре', pos: 'числительное' },
          { es: 'cinco', ru: 'пять', pos: 'числительное' },
          { es: 'diez', ru: 'десять', pos: 'числительное' },
          { es: 'veinte', ru: 'двадцать', pos: 'числительное' },
          { es: 'cien', ru: 'сто', pos: 'числительное' },
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте число: Hay ___ libros. (5)',
            answers: ['cinco'],
            hint: 'Пять по-испански.',
            why: 'Cinco — пять. Hay cinco libros.'
          },
          {
            type: 'choice',
            prompt: 'Как сказать «20»?',
            options: ['doce', 'veinte', 'treinta', 'cien'],
            answer: 1,
            why: 'Veinte — двадцать.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте пропущенное слово: treinta y ___ = 35',
            answers: ['cinco'],
            hint: 'После десятка ставим y и единицу.',
            why: 'Treinta y cinco — тридцать пять.'
          },
          {
            type: 'choice',
            prompt: 'Что означает <b>cien</b>?',
            options: ['десять', 'двадцать', 'сто', 'тысяча'],
            answer: 2,
            why: 'Cien — сто.'
          },
          {
            type: 'listen',
            audio: 'ocho',
            prompt: 'Послушайте и выберите число.',
            options: ['seis', 'ocho', 'diez', 'once'],
            answer: 1,
            why: 'Ocho — восемь.'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «В классе двадцать студентов.»',
            words: ['Hay', 'veinte', 'estudiantes', 'en', 'la', 'clase.'],
            answer: 'Hay veinte estudiantes en la clase.',
            why: 'Hay + количество + существительное + место.'
          }
        ]
      }
    ]
  },
  {
    id: 'A1',
    name: 'Supervivencia',
    ru: 'Выживание',
    desc: 'Настоящее время, базовая лексика и первые полноценные диалоги.',
    color: '#f2a93b',
    topics: [
      {
        id: 'ser-estar',
        icon: '⚖️',
        title: 'Ser и estar',
        es: 'Ser y estar',
        goal: 'Понять главное различие испанских «быть» и перестать их путать.',
        minutes: 13,
        theory: [
          {
            title: 'Ser — сущность',
            html: `<p><b>Ser</b> описывает то, что стабильно и определяет человека или вещь:</p>
              <ul>
                <li>имя, происхождение, национальность: <i>Soy Ana. Soy de Rusia.</i></li>
                <li>профессия: <i>Es médico.</i></li>
                <li>постоянная характеристика: <i>El cielo es azul.</i></li>
                <li>время и дата: <i>Son las dos. Hoy es lunes.</i></li>
              </ul>`,
            examples: [
              { es: 'Soy estudiante.', ru: 'Я студент.' },
              { es: 'Madrid es la capital de España.', ru: 'Мадрид — столица Испании.' },
              { es: 'Son las cinco.', ru: 'Сейчас пять часов.' }
            ]
          },
          {
            title: 'Estar — состояние и место',
            html: `<p><b>Estar</b> нужен для временного состояния и местоположения:</p>
              <ul>
                <li>находиться где-то: <i>Estoy en casa.</i></li>
                <li>временное состояние: <i>Estoy cansado.</i></li>
                <li>эмоции: <i>Está contenta.</i></li>
                <li>с герундием — действие прямо сейчас: <i>Estoy estudiando.</i></li>
              </ul>
              <p>Некоторые прилагательные меняют смысл: <b>listo</b> с ser — «умный», с estar — «готовый»; <b>aburrido</b> — «скучный» / «скучающий»; <b>rico</b> — «богатый» / «вкусный».</p>`,
            examples: [
              { es: 'Estoy en el trabajo.', ru: 'Я на работе.' },
              { es: 'El café está caliente.', ru: 'Кофе горячий (сейчас).' },
              { es: '¿Estás listo?', ru: 'Ты готов?' }
            ]
          }
        ],
        vocab: [
          { es: 'ser', ru: 'быть (сущность)', pos: 'глагол' },
          { es: 'estar', ru: 'быть / находиться (состояние)', pos: 'глагол' },
          { es: 'cansado', ru: 'уставший', pos: 'прил.' },
          { es: 'contento', ru: 'довольный', pos: 'прил.' },
          { es: 'listo', ru: 'умный / готовый', pos: 'прил.' },
          { es: 'aburrido', ru: 'скучный / скучающий', pos: 'прил.' },
          { es: 'ocupado', ru: 'занятый', pos: 'прил.' },
          { es: 'en casa', ru: 'дома', pos: 'выражение' },
          { es: 'la universidad', ru: 'университет', pos: 'сущ., ж. р.' },
          { es: 'el trabajo', ru: 'работа', pos: 'сущ., м. р.' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: 'Madrid ___ en España.',
            options: ['es', 'está', 'son', 'están'],
            answer: 1,
            why: 'Местоположение города → estar: Madrid está en España.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте ser: Yo ___ médico.',
            answers: ['soy'],
            hint: 'Форма для «yo».',
            why: 'Профессия — характеристика → ser: soy médico.'
          },
          {
            type: 'choice',
            prompt: 'El café ___ caliente.',
            options: ['es', 'está', 'son', 'están'],
            answer: 1,
            why: 'Температура — временное состояние → estar: está caliente.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте estar: Nosotros ___ cansados.',
            answers: ['estamos'],
            hint: 'Форма для «nosotros».',
            why: 'Усталость — состояние → estamos cansados.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Я сейчас в университете.»',
            answers: ['Estoy en la universidad', 'Estoy en la universidad.'],
            hint: 'Местоположение → estar.',
            why: 'Estoy en la universidad — «я нахожусь в университете».'
          },
          {
            type: 'choice',
            prompt: 'Что значит <b>«¿Estás listo?»</b>',
            options: ['Ты умный?', 'Ты готов?', 'Ты свободен?', 'Ты уверен?'],
            answer: 1,
            why: 'С estar listo — «готовый». С ser listo — «умный».'
          }
        ]
      },
      {
        id: 'presente',
        icon: '💬',
        title: 'Presente: настоящее время',
        es: 'El presente de indicativo',
        goal: 'Спрягать правильные глаголы и говорить о привычках и фактах.',
        minutes: 14,
        theory: [
          {
            title: 'Три спряжения',
            html: `<p>Инфинитив заканчивается на <b>-ar</b>, <b>-er</b> или <b>-ir</b>. Отбрасываем окончание и прибавляем нужное:</p>
              <table class="mini-table">
                <tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
                <tr><td>yo</td><td>hablo</td><td>como</td><td>vivo</td></tr>
                <tr><td>tú</td><td>hablas</td><td>comes</td><td>vives</td></tr>
                <tr><td>él / ella / usted</td><td>habla</td><td>come</td><td>vive</td></tr>
                <tr><td>nosotros</td><td>hablamos</td><td>comemos</td><td>vivimos</td></tr>
                <tr><td>vosotros</td><td>habláis</td><td>coméis</td><td>vivís</td></tr>
                <tr><td>ellos / ustedes</td><td>hablan</td><td>comen</td><td>viven</td></tr>
              </table>
              <p>Личные местоимения обычно опускают: окончание уже показывает лицо.</p>`,
            examples: [
              { es: 'Hablo español un poco.', ru: 'Я немного говорю по-испански.' },
              { es: 'Comemos a las dos.', ru: 'Мы обедаем в два.' },
              { es: 'Viven en Madrid.', ru: 'Они живут в Мадриде.' }
            ]
          },
          {
            title: 'Вопрос и отрицание',
            html: `<p>Отрицание — <b>no</b> перед глаголом: <i>No trabajo los domingos.</i> Вопрос можно построить интонацией или поставить глагол перед подлежащим: <i>¿Hablas inglés?</i></p>
              <p>Presente используется для регулярных действий (<i>todos los días</i>), фактов и будущего с указанием времени: <i>Mañana trabajo.</i></p>`,
            examples: [
              { es: '¿Estudias español?', ru: 'Ты учишь испанский?' },
              { es: 'No vivo en el centro.', ru: 'Я не живу в центре.' },
              { es: 'Mañana comemos en casa.', ru: 'Завтра мы обедаем дома.' }
            ]
          }
        ],
        vocab: [
          { es: 'hablar', ru: 'говорить', pos: 'глагол -ar' },
          { es: 'comer', ru: 'есть, обедать', pos: 'глагол -er' },
          { es: 'vivir', ru: 'жить', pos: 'глагол -ir' },
          { es: 'trabajar', ru: 'работать', pos: 'глагол -ar' },
          { es: 'estudiar', ru: 'учиться, изучать', pos: 'глагол -ar' },
          { es: 'leer', ru: 'читать', pos: 'глагол -er' },
          { es: 'escribir', ru: 'писать', pos: 'глагол -ir' },
          { es: 'aprender', ru: 'учить, узнавать', pos: 'глагол -er' },
          { es: 'entender', ru: 'понимать', pos: 'глагол -er' },
          { es: 'los domingos', ru: 'по воскресеньям', pos: 'выражение' }
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте форму: Yo ___ español. (hablar)',
            answers: ['hablo'],
            hint: 'Окончание -o для «yo».',
            why: 'Hablar → hablo. Окончание -o у глаголов на -ar.'
          },
          {
            type: 'choice',
            prompt: 'Nosotros ___ en Moscú. (vivir)',
            options: ['vivo', 'vives', 'vivimos', 'viven'],
            answer: 2,
            why: 'Для nosotros у глаголов на -ir окончание -imos: vivimos.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте форму: Ella ___ un libro. (leer)',
            answers: ['lee'],
            hint: 'Третье лицо единственного числа.',
            why: 'Leer → lee. У глаголов на -er форма él/ella оканчивается на -e.'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «Я не работаю по воскресеньям.»',
            words: ['No', 'trabajo', 'los', 'domingos.'],
            answer: 'No trabajo los domingos.',
            why: 'No ставится перед глаголом, los domingos — «по воскресеньям».'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Мы учим испанский.»',
            answers: ['Aprendemos español', 'Aprendemos español.', 'Estudiamos español', 'Estudiamos español.'],
            hint: 'Aprender или estudiar.',
            why: 'Aprendemos / estudiamos español — обе формы верны.'
          },
          {
            type: 'choice',
            prompt: 'Как спросить «Ты говоришь по-английски?»',
            options: ['¿Hablas inglés?', '¿Hablo inglés?', '¿Hablan inglés?', '¿Hablamos inglés?'],
            answer: 0,
            why: 'Для tú у hablar окончание -as: ¿Hablas inglés?'
          }
        ]
      },
      {
        id: 'irregulares',
        icon: '🌀',
        title: 'Неправильные и возвратные',
        es: 'Irregulares y reflexivos',
        goal: 'Освоить самые частые исключения и рассказать о своём дне.',
        minutes: 15,
        theory: [
          {
            title: 'Чередование гласных',
            html: `<p>Во многих глаголах под ударением меняется корень:</p>
              <ul>
                <li><b>e → ie</b>: querer → quiero, pensar → pienso, empezar → empiezo;</li>
                <li><b>o → ue</b>: poder → puedo, dormir → duermo, volver → vuelvo;</li>
                <li><b>e → i</b>: pedir → pido, repetir → repito.</li>
              </ul>
              <p>В форме <i>nosotros</i> чередования нет: <i>podemos</i>, <i>queremos</i>.</p>
              <p>Самые нужные неправильные: <b>ir</b> (voy, vas, va, vamos, vais, van), <b>tener</b> (tengo, tienes, tiene…), <b>hacer</b> (hago…), <b>venir</b>, <b>saber</b>, <b>conocer</b>.</p>`,
            examples: [
              { es: 'Quiero aprender español.', ru: 'Я хочу учить испанский.' },
              { es: '¿Puedes ayudarme?', ru: 'Можешь мне помочь?' },
              { es: 'Tengo dos hermanos.', ru: 'У меня два брата.' }
            ]
          },
          {
            title: 'Возвратные глаголы',
            html: `<p>Действие возвращается на того, кто его совершает: <b>llamarse</b>, <b>levantarse</b>, <b>ducharse</b>, <b>despertarse</b>, <b>acostarse</b>. Частица ставится перед глаголом и меняется по лицам: <i>me, te, se, nos, os, se</i>.</p>
              <p>При инфинитиве частица может прикрепляться: <i>Quiero levantarme temprano.</i></p>`,
            examples: [
              { es: 'Me levanto a las siete.', ru: 'Я встаю в семь.' },
              { es: 'Ella se ducha por la mañana.', ru: 'Она принимает душ утром.' },
              { es: 'Nos acostamos tarde.', ru: 'Мы поздно ложимся.' }
            ]
          }
        ],
        vocab: [
          { es: 'querer', ru: 'хотеть, любить', pos: 'глагол (e→ie)' },
          { es: 'poder', ru: 'мочь', pos: 'глагол (o→ue)' },
          { es: 'tener', ru: 'иметь', pos: 'неправильный' },
          { es: 'hacer', ru: 'делать', pos: 'неправильный' },
          { es: 'ir', ru: 'идти, ехать', pos: 'неправильный' },
          { es: 'venir', ru: 'приходить', pos: 'неправильный' },
          { es: 'saber', ru: 'знать (факт)', pos: 'неправильный' },
          { es: 'conocer', ru: 'знать (быть знакомым)', pos: 'неправильный' },
          { es: 'levantarse', ru: 'вставать', pos: 'возвратный' },
          { es: 'ducharse', ru: 'принимать душ', pos: 'возвратный' },
          { es: 'despertarse', ru: 'просыпаться', pos: 'возвратный' },
          { es: 'acostarse', ru: 'ложиться спать', pos: 'возвратный' }
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте форму: Yo ___ ir al cine. (querer)',
            answers: ['quiero'],
            hint: 'Корень e → ie.',
            why: 'Querer → quiero: e меняется на ie под ударением.'
          },
          {
            type: 'choice',
            prompt: 'Ellos ___ a la playa. (ir)',
            options: ['van', 'vamos', 'va', 'vas'],
            answer: 0,
            why: 'Ir: voy, vas, va, vamos, vais, van. Для ellos — van.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте форму: Me ___ a las siete. (levantarse)',
            answers: ['levanto'],
            hint: 'Возвратная частица me + форма yo.',
            why: 'Levantarse → me levanto. Частица me, глагол в форме -o.'
          },
          {
            type: 'choice',
            prompt: 'Выберите правильный глагол: ___ Madrid. («Я знаком с Мадридом» / знаю город)',
            options: ['Sé', 'Conozco', 'Puedo', 'Tengo'],
            answer: 1,
            why: 'Conocer — быть знакомым с местом или человеком. Saber — знать факт или уметь.'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «Она принимает душ утром.»',
            words: ['Ella', 'se', 'ducha', 'por', 'la', 'mañana.'],
            answer: 'Ella se ducha por la mañana.',
            why: 'Возвратная частица se стоит перед глаголом ducha.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Я хочу учить испанский.»',
            answers: ['Quiero aprender español', 'Quiero aprender español.'],
            hint: 'Querer + инфинитив.',
            why: 'Quiero aprender español — после спряжённого глагола идёт инфинитив.'
          }
        ]
      },
      {
        id: 'gustar',
        icon: '🥘',
        title: 'Gustar и еда',
        es: 'Gustar y la comida',
        goal: 'Сказать, что нравится, и заказать еду в ресторане.',
        minutes: 13,
        theory: [
          {
            title: 'Как работает gustar',
            html: `<p>Буквально <b>me gusta</b> — «мне нравится». Подлежащее — то, что нравится, поэтому глагол согласуется с ним:</p>
              <ul>
                <li><b>Me gusta el café.</b> — мне нравится кофе (единственное число);</li>
                <li><b>Me gustan los libros.</b> — мне нравятся книги (множественное число).</li>
              </ul>
              <p>Косвенные местоимения: <b>me, te, le, nos, os, les</b>. Для уточнения: <i>A mí me gusta…, A ella le gusta…</i></p>
              <p>Так же работают <b>encantar</b> (очень нравиться), <b>interesar</b>, <b>doler</b> (болеть).</p>`,
            examples: [
              { es: 'Me gusta la comida española.', ru: 'Мне нравится испанская еда.' },
              { es: 'Nos gustan las tapas.', ru: 'Нам нравятся тапас.' },
              { es: 'A ella le encanta el flamenco.', ru: 'Ей очень нравится фламенко.' }
            ]
          },
          {
            title: 'В ресторане',
            html: `<p><b>La carta</b> — меню, <b>la cuenta</b> — счёт, <b>el camarero</b> — официант. Полезные фразы:</p>
              <ul>
                <li><b>Para mí, …</b> — мне, пожалуйста…</li>
                <li><b>Quisiera / Quiero pedir…</b> — я хотел(а) бы заказать…</li>
                <li><b>¿Me trae la cuenta, por favor?</b> — принесите счёт, пожалуйста.</li>
                <li><b>Está delicioso.</b> — очень вкусно.</li>
              </ul>
              <p>Слово <b>agua</b> женского рода, но для благозвучия: <b>el agua</b>, <b>un agua</b>.</p>`,
            examples: [
              { es: 'Para mí, paella y una agua, por favor.', ru: 'Мне паэлью и воду, пожалуйста.' },
              { es: '¿Me trae la cuenta?', ru: 'Принесите счёт?' },
              { es: 'La comida está deliciosa.', ru: 'Еда очень вкусная.' }
            ]
          }
        ],
        vocab: [
          { es: 'el pan', ru: 'хлеб', pos: 'сущ., м. р.' },
          { es: 'la carne', ru: 'мясо', pos: 'сущ., ж. р.' },
          { es: 'el pescado', ru: 'рыба', pos: 'сущ., м. р.' },
          { es: 'el arroz', ru: 'рис', pos: 'сущ., м. р.' },
          { es: 'la fruta', ru: 'фрукты', pos: 'сущ., ж. р.' },
          { es: 'la verdura', ru: 'овощи', pos: 'сущ., ж. р.' },
          { es: 'el agua', ru: 'вода', pos: 'сущ., ж. р. (el agua)' },
          { es: 'el vino', ru: 'вино', pos: 'сущ., м. р.' },
          { es: 'la cuenta', ru: 'счёт', pos: 'сущ., ж. р.' },
          { es: 'la carta', ru: 'меню', pos: 'сущ., ж. р.' },
          { es: 'pedir', ru: 'заказывать, просить', pos: 'глагол (e→i)' },
          { es: 'probar', ru: 'пробовать', pos: 'глагол (o→ue)' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: 'Me ___ los libros.',
            options: ['gusta', 'gustan', 'gusto', 'gustas'],
            answer: 1,
            why: 'Los libros — множественное число, поэтому gustan.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте форму: A ella le ___ el café.',
            answers: ['gusta'],
            hint: 'Кофе — единственное число.',
            why: 'El café — единственное число: le gusta el café.'
          },
          {
            type: 'order',
            prompt: 'Соберите фразу «Принесите счёт, пожалуйста.»',
            words: ['¿Me', 'trae', 'la', 'cuenta,', 'por', 'favor?'],
            answer: '¿Me trae la cuenta, por favor?',
            why: 'Traer → trae (usted). Вежливая просьба в ресторане.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Мне нравится испанская еда.»',
            answers: ['Me gusta la comida española', 'Me gusta la comida española.'],
            hint: 'Gustar + единственное число.',
            why: 'La comida — единственное число → gusta.'
          },
          {
            type: 'choice',
            prompt: 'Как правильно сказать «вода» с определённым артиклем?',
            options: ['la agua', 'el agua', 'los aguas', 'una agua'],
            answer: 1,
            why: 'Agua женского рода, но ударная «a» требует el: el agua. Во множественном числе — las aguas.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте форму: Yo ___ paella. (pedir)',
            answers: ['pido'],
            hint: 'Корень e → i.',
            why: 'Pedir → pido. В остальных формах, кроме nosotros/vosotros, e меняется на i.'
          }
        ]
      },
      {
        id: 'ciudad',
        icon: '🗺️',
        title: 'Город и направления',
        es: 'La ciudad y las direcciones',
        goal: 'Спросить дорогу, объяснить маршрут и описать район.',
        minutes: 12,
        theory: [
          {
            title: 'Hay или está?',
            html: `<p><b>Hay</b> — «есть, имеется» (неопределённый объект или количество): <i>Hay un banco aquí.</i> <b>Está / están</b> — «находится» (известный объект с артиклем): <i>El banco está en la esquina.</i></p>
              <p>Сравните: <i>Hay una farmacia cerca.</i> — «Здесь есть аптека.» / <i>La farmacia está cerca.</i> — «Аптека находится рядом.»</p>`,
            examples: [
              { es: 'Hay un museo en el centro.', ru: 'В центре есть музей.' },
              { es: 'El museo está cerca.', ru: 'Музей находится близко.' },
              { es: '¿Hay una estación de metro?', ru: 'Здесь есть станция метро?' }
            ]
          },
          {
            title: 'Предлоги места и маршрут',
            html: `<p><b>al lado de</b> — рядом с, <b>cerca de</b> — близко от, <b>lejos de</b> — далеко от, <b>delante de</b> — перед, <b>detrás de</b> — за, <b>enfrente de</b> — напротив, <b>entre</b> — между, <b>en la esquina</b> — на углу.</p>
              <p>Маршрут: <b>todo recto</b> — прямо, <b>gira a la derecha / izquierda</b> — поверни направо / налево, <b>cruza la calle</b> — перейди улицу, <b>sigue</b> — продолжай.</p>`,
            examples: [
              { es: 'El banco está al lado del supermercado.', ru: 'Банк рядом с супермаркетом.' },
              { es: 'Gira a la derecha en la esquina.', ru: 'Поверни направо на углу.' },
              { es: '¿Dónde está la estación?', ru: 'Где находится вокзал?' }
            ]
          }
        ],
        vocab: [
          { es: 'la calle', ru: 'улица', pos: 'сущ., ж. р.' },
          { es: 'la plaza', ru: 'площадь', pos: 'сущ., ж. р.' },
          { es: 'la estación', ru: 'вокзал, станция', pos: 'сущ., ж. р.' },
          { es: 'el mercado', ru: 'рынок', pos: 'сущ., м. р.' },
          { es: 'el museo', ru: 'музей', pos: 'сущ., м. р.' },
          { es: 'la farmacia', ru: 'аптека', pos: 'сущ., ж. р.' },
          { es: 'cerca', ru: 'близко', pos: 'наречие' },
          { es: 'lejos', ru: 'далеко', pos: 'наречие' },
          { es: 'a la derecha', ru: 'направо', pos: 'выражение' },
          { es: 'a la izquierda', ru: 'налево', pos: 'выражение' },
          { es: 'todo recto', ru: 'прямо', pos: 'выражение' },
          { es: 'cruzar', ru: 'переходить', pos: 'глагол' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: '___ un banco aquí.',
            options: ['Hay', 'Está', 'Es', 'Son'],
            answer: 0,
            why: 'Неопределённый объект («какой-то банк») → hay.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте слово: El museo está ___ de la plaza. (близко)',
            answers: ['cerca'],
            hint: 'Противоположность lejos.',
            why: 'Cerca de — «близко от». El museo está cerca de la plaza.'
          },
          {
            type: 'order',
            prompt: 'Соберите фразу «Поверни направо на углу.»',
            words: ['Gira', 'a', 'la', 'derecha', 'en', 'la', 'esquina.'],
            answer: 'Gira a la derecha en la esquina.',
            why: 'Girar + a la derecha. En la esquina — «на углу».'
          },
          {
            type: 'choice',
            prompt: 'Как спросить «Где находится вокзал?»',
            options: ['¿Dónde hay la estación?', '¿Dónde está la estación?', '¿Dónde es la estación?', '¿Dónde son la estación?'],
            answer: 1,
            why: 'Конкретный объект с артиклем → estar: ¿Dónde está la estación?'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Иди прямо и поверни налево.»',
            answers: ['Ve todo recto y gira a la izquierda', 'Ve todo recto y gira a la izquierda.', 'Sigue todo recto y gira a la izquierda', 'Sigue todo recto y gira a la izquierda.'],
            hint: 'Ir → ve; girar → gira.',
            why: 'Ve todo recto y gira a la izquierda. Второй вариант со sigue тоже верен.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте слово: El banco está ___ del supermercado. (напротив)',
            answers: ['enfrente'],
            hint: 'Начинается на en- и требует de.',
            why: 'Enfrente de — «напротив».'
          }
        ]
      }
    ]
  },
  {
    id: 'A2',
    name: 'Vida cotidiana',
    ru: 'Повседневная жизнь',
    desc: 'Прошлое, будущее и местоимения — чтобы рассказывать, а не только описывать.',
    color: '#2a9d8f',
    topics: [
      {
        id: 'perfecto',
        icon: '✅',
        title: 'Pretérito perfecto',
        es: 'Pretérito perfecto',
        goal: 'Говорить о недавних событиях и жизненном опыте.',
        minutes: 14,
        theory: [
          {
            title: 'Haber + participio',
            html: `<p>Время образуется из <b>haber</b> в настоящем и <b>причастия</b>: <i>he hablado</i> — «я поговорил / я говорил». Причастия: -ar → <b>-ado</b>, -er/-ir → <b>-ido</b>.</p>
              <table class="mini-table">
                <tr><td>yo</td><td>he</td><td>nosotros</td><td>hemos</td></tr>
                <tr><td>tú</td><td>has</td><td>vosotros</td><td>habéis</td></tr>
                <tr><td>él / ella / usted</td><td>ha</td><td>ellos / ustedes</td><td>han</td></tr>
              </table>
              <p>Неправильные причастия: <b>hecho</b> (hacer), <b>dicho</b> (decir), <b>visto</b> (ver), <b>escrito</b> (escribir), <b>puesto</b> (poner), <b>vuelto</b> (volver), <b>abierto</b> (abrir), <b>roto</b> (romper).</p>`,
            examples: [
              { es: 'Hoy he desayunado tarde.', ru: 'Сегодня я поздно позавтракал.' },
              { es: '¿Has estado alguna vez en España?', ru: 'Ты когда-нибудь был в Испании?' },
              { es: 'Todavía no hemos visto la película.', ru: 'Мы ещё не смотрели фильм.' }
            ]
          },
          {
            title: 'Маркеры и употребление',
            html: `<p>Perfecto любит слова <b>hoy</b>, <b>esta mañana</b>, <b>esta semana</b>, <b>ya</b>, <b>todavía no</b>, <b>alguna vez</b>, <b>nunca</b>, <b>últimamente</b>. С <i>ayer</i>, <i>la semana pasada</i> и конкретным прошлым обычно используют indefinido.</p>
              <p>В Испании perfecto часто обозначает действие в незавершённом периоде: <i>Esta mañana he trabajado mucho.</i> В Латинской Америке чаще скажут indefinido.</p>`,
            examples: [
              { es: 'Ya hemos comido.', ru: 'Мы уже поели.' },
              { es: 'Nunca he probado el pulpo.', ru: 'Я никогда не пробовал осьминога.' },
              { es: 'Esta semana he leído dos libros.', ru: 'На этой неделе я прочитал две книги.' }
            ]
          }
        ],
        vocab: [
          { es: 'hecho', ru: 'сделанный (hacer)', pos: 'причастие' },
          { es: 'dicho', ru: 'сказанный (decir)', pos: 'причастие' },
          { es: 'visto', ru: 'увиденный (ver)', pos: 'причастие' },
          { es: 'escrito', ru: 'написанный (escribir)', pos: 'причастие' },
          { es: 'puesto', ru: 'положенный (poner)', pos: 'причастие' },
          { es: 'vuelto', ru: 'возвращённый (volver)', pos: 'причастие' },
          { es: 'abierto', ru: 'открытый (abrir)', pos: 'причастие' },
          { es: 'roto', ru: 'сломанный (romper)', pos: 'причастие' },
          { es: 'ya', ru: 'уже', pos: 'наречие' },
          { es: 'todavía no', ru: 'ещё не', pos: 'выражение' },
          { es: 'alguna vez', ru: 'когда-нибудь', pos: 'выражение' },
          { es: 'nunca', ru: 'никогда', pos: 'наречие' }
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте форму haber: Hoy ___ comido paella.',
            answers: ['he'],
            hint: 'Форма для «yo».',
            why: 'Hoy he comido paella — «сегодня я поел паэлью».'
          },
          {
            type: 'choice',
            prompt: '¿___ visto la película? (ты)',
            options: ['Has', 'Ha', 'He', 'Hemos'],
            answer: 0,
            why: 'Для tú — has: ¿Has visto la película?'
          },
          {
            type: 'fill',
            prompt: 'Вставьте причастие: No he ___ la tarea. (hacer)',
            answers: ['hecho'],
            hint: 'Неправильное причастие.',
            why: 'Hacer → hecho. No he hecho la tarea — «я не сделал домашнее задание».'
          },
          {
            type: 'order',
            prompt: 'Соберите вопрос «Ты когда-нибудь был в Испании?»',
            words: ['¿Has', 'estado', 'alguna', 'vez', 'en', 'España?'],
            answer: '¿Has estado alguna vez en España?',
            why: 'Perfecto + alguna vez — типичная конструкция для опыта.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Я ещё не видел этот фильм.»',
            answers: ['No he visto esta película todavía', 'No he visto esta película todavía.', 'Todavía no he visto esta película', 'Todavía no he visto esta película.'],
            hint: 'Todavía no + perfecto.',
            why: 'Оба порядка верны: Todavía no he visto… / No he visto… todavía.'
          },
          {
            type: 'choice',
            prompt: 'Какое слово типично для <b>pretérito perfecto</b>?',
            options: ['ayer', 'la semana pasada', 'hoy', 'en 2019'],
            answer: 2,
            why: 'Hoy — незавершённый период, поэтому perfecto. Остальные маркеры тянут indefinido.'
          }
        ]
      },
      {
        id: 'indefinido',
        icon: '📅',
        title: 'Pretérito indefinido',
        es: 'Pretérito indefinido',
        goal: 'Рассказать о конкретных событиях в прошлом.',
        minutes: 16,
        theory: [
          {
            title: 'Правильные формы',
            html: `<p>Indefinido — законченное действие в прошлом: <i>Ayer trabajé mucho.</i></p>
              <table class="mini-table">
                <tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
                <tr><td>yo</td><td>hablé</td><td>comí</td><td>viví</td></tr>
                <tr><td>tú</td><td>hablaste</td><td>comiste</td><td>viviste</td></tr>
                <tr><td>él / ella</td><td>habló</td><td>comió</td><td>vivió</td></tr>
                <tr><td>nosotros</td><td>hablamos</td><td>comimos</td><td>vivimos</td></tr>
                <tr><td>vosotros</td><td>hablasteis</td><td>comisteis</td><td>vivisteis</td></tr>
                <tr><td>ellos</td><td>hablaron</td><td>comieron</td><td>vivieron</td></tr>
              </table>
              <p>Ударение в формах yo и él важно: <b>hablé</b> (я) и <b>habló</b> (он).</p>`,
            examples: [
              { es: 'Ayer hablé con María.', ru: 'Вчера я поговорил с Марией.' },
              { es: 'Comimos en un restaurante nuevo.', ru: 'Мы поели в новом ресторане.' },
              { es: 'Vivieron en Barcelona dos años.', ru: 'Они жили в Барселоне два года.' }
            ]
          },
          {
            title: 'Неправильные глаголы',
            html: `<p>Самые частые неправильные: <b>ser/ir → fui, fuiste, fue, fuimos, fuisteis, fueron</b>; <b>estar → estuve</b>; <b>tener → tuve</b>; <b>hacer → hice</b>; <b>poder → pude</b>; <b>querer → quise</b>; <b>venir → vine</b>; <b>decir → dije</b>; <b>traer → traje</b>; <b>saber → supe</b>.</p>
              <p>У глаголов на -ir с чередованием в 3-м лице e → i, o → u: <i>pedir → pidió</i>, <i>dormir → durmió</i>.</p>
              <p>Маркеры: <b>ayer, anoche, la semana pasada, el año pasado, en 2020, hace dos años, de repente</b>.</p>`,
            examples: [
              { es: 'Fui al cine con mis amigos.', ru: 'Я ходил в кино с друзьями.' },
              { es: 'Ella durmió ocho horas.', ru: 'Она проспала восемь часов.' },
              { es: 'La semana pasada visitamos el museo.', ru: 'На прошлой неделе мы посетили музей.' }
            ]
          }
        ],
        vocab: [
          { es: 'ayer', ru: 'вчера', pos: 'наречие' },
          { es: 'anoche', ru: 'вчера вечером', pos: 'наречие' },
          { es: 'la semana pasada', ru: 'на прошлой неделе', pos: 'выражение' },
          { es: 'el año pasado', ru: 'в прошлом году', pos: 'выражение' },
          { es: 'hace dos años', ru: 'два года назад', pos: 'выражение' },
          { es: 'de repente', ru: 'внезапно', pos: 'выражение' },
          { es: 'entonces', ru: 'тогда', pos: 'наречие' },
          { es: 'fui', ru: 'я пошёл / был', pos: 'ir/ser, indefinido' },
          { es: 'estuve', ru: 'я был (находился)', pos: 'estar, indefinido' },
          { es: 'tuve', ru: 'я имел', pos: 'tener, indefinido' },
          { es: 'hice', ru: 'я сделал', pos: 'hacer, indefinido' },
          { es: 'los deberes', ru: 'домашнее задание', pos: 'сущ., м. р., мн.' }
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте форму ir: Ayer ___ al cine.',
            answers: ['fui'],
            hint: 'Ir и ser имеют одинаковые формы в indefinido.',
            why: 'Ir → fui. Ayer fui al cine — «вчера я ходил в кино».'
          },
          {
            type: 'choice',
            prompt: 'Ellos ___ que salir temprano. (tener)',
            options: ['tuvieron', 'tenían', 'tienen', 'tuvimos'],
            answer: 0,
            why: 'Tener → tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте форму dormir: Ella ___ ocho horas.',
            answers: ['durmió'],
            hint: 'В 3-м лице o → u.',
            why: 'Dormir → durmió. Чередование o → u в 3-м лице единственного числа.'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «На прошлой неделе мы посетили музей.»',
            words: ['La', 'semana', 'pasada', 'visitamos', 'el', 'museo.'],
            answer: 'La semana pasada visitamos el museo.',
            why: 'Visitar в indefinido для nosotros совпадает с presente: visitamos. Контекст задаёт время.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Вчера я сделал домашнее задание.»',
            answers: ['Ayer hice los deberes', 'Ayer hice los deberes.', 'Ayer hice la tarea', 'Ayer hice la tarea.'],
            hint: 'Hacer → hice.',
            why: 'Ayer hice los deberes / la tarea — оба варианта естественны.'
          },
          {
            type: 'choice',
            prompt: 'Какой маркер требует <b>indefinido</b>, а не perfecto?',
            options: ['hoy', 'esta mañana', 'ayer', 'esta semana'],
            answer: 2,
            why: 'Ayer — законченный период, поэтому indefinido: ayer fui.'
          }
        ]
      },
      {
        id: 'imperfecto',
        icon: '🎞️',
        title: 'Imperfecto и контраст',
        es: 'El imperfecto',
        goal: 'Описывать фон, привычки и людей в прошлом.',
        minutes: 15,
        theory: [
          {
            title: 'Формы imperfecto',
            html: `<p>Imperfecto описывает процесс, привычку или фон, а не результат.</p>
              <table class="mini-table">
                <tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
                <tr><td>yo</td><td>hablaba</td><td>comía</td><td>vivía</td></tr>
                <tr><td>tú</td><td>hablabas</td><td>comías</td><td>vivías</td></tr>
                <tr><td>él / ella</td><td>hablaba</td><td>comía</td><td>vivía</td></tr>
                <tr><td>nosotros</td><td>hablábamos</td><td>comíamos</td><td>vivíamos</td></tr>
                <tr><td>vosotros</td><td>hablabais</td><td>comíais</td><td>vivíais</td></tr>
                <tr><td>ellos</td><td>hablaban</td><td>comían</td><td>vivían</td></tr>
              </table>
              <p>Только три неправильных: <b>ser → era</b>, <b>ir → iba</b>, <b>ver → veía</b>.</p>`,
            examples: [
              { es: 'Cuando era niño, jugaba al fútbol.', ru: 'Когда я был ребёнком, я играл в футбол.' },
              { es: 'Antes vivíamos en el campo.', ru: 'Раньше мы жили в деревне.' },
              { es: 'Mientras leía, escuchaba música.', ru: 'Пока я читал, я слушал музыку.' }
            ]
          },
          {
            title: 'Imperfecto против indefinido',
            html: `<p><b>Imperfecto</b> — «что было»: описание, привычка, возраст, время, фон. <b>Indefinido</b> — «что произошло»: конкретное событие, которое завершилось.</p>
              <p>Сравните: <i>Ayer leía en el parque cuando vi a Ana.</i> — «Вчера я читал в парке (фон), когда увидел Ану (событие)».</p>
              <p>Маркеры imperfecto: <b>antes, siempre, todos los días, de niño, mientras, solía + инфинитив</b>.</p>`,
            examples: [
              { es: 'De niño, tenía un perro.', ru: 'В детстве у меня была собака.' },
              { es: 'Todos los días desayunábamos juntos.', ru: 'Каждый день мы завтракали вместе.' },
              { es: 'Ayer vi a Ana en el parque.', ru: 'Вчера я увидел Ану в парке.' }
            ]
          }
        ],
        vocab: [
          { es: 'antes', ru: 'раньше', pos: 'наречие' },
          { es: 'siempre', ru: 'всегда', pos: 'наречие' },
          { es: 'todos los días', ru: 'каждый день', pos: 'выражение' },
          { es: 'mientras', ru: 'пока, в то время как', pos: 'союз' },
          { es: 'de niño', ru: 'в детстве', pos: 'выражение' },
          { es: 'solía', ru: 'обычно (делал)', pos: 'глагол + инф.' },
          { es: 'era', ru: 'был (ser)', pos: 'imperfecto' },
          { es: 'tenía', ru: 'имел', pos: 'imperfecto' },
          { es: 'vivía', ru: 'жил', pos: 'imperfecto' },
          { es: 'jugaba', ru: 'играл', pos: 'imperfecto' },
          { es: 'el campo', ru: 'деревня, сельская местность', pos: 'сущ., м. р.' },
          { es: 'el parque', ru: 'парк', pos: 'сущ., м. р.' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: 'Cuando era niño, ___ al parque todos los días.',
            options: ['jugaba', 'jugué', 'he jugado', 'juego'],
            answer: 0,
            why: 'Привычка в прошлом → imperfecto: jugaba.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте imperfecto: Mientras yo cocinaba, ella ___ un libro. (leer)',
            answers: ['leía'],
            hint: 'Фоновая ситуация в прошлом.',
            why: 'Leer → leía. Два одновременных процесса → imperfecto.'
          },
          {
            type: 'choice',
            prompt: 'Ayer ___ a Ana en el parque. (конкретное событие)',
            options: ['vi', 'veía', 'veo', 'he visto'],
            answer: 0,
            why: 'Конкретное завершённое событие → indefinido: vi.'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «Раньше мы жили в деревне.»',
            words: ['Antes', 'vivíamos', 'en', 'el', 'campo.'],
            answer: 'Antes vivíamos en el campo.',
            why: 'Antes — маркер imperfecto; vivíamos — «мы жили».'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Когда я был маленьким, я много читал.»',
            answers: ['Cuando era pequeño, leía mucho', 'Cuando era pequeño, leía mucho.', 'Cuando era pequeño leía mucho', 'Cuando era pequeño leía mucho.'],
            hint: 'Era + imperfecto.',
            why: 'Cuando era pequeño, leía mucho. Оба глагола в imperfecto.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте imperfecto: De niño, ___ un perro. (tener)',
            answers: ['tenía'],
            hint: 'Описание в детстве.',
            why: 'Tener → tenía. De niño, tenía un perro.'
          }
        ]
      },
      {
        id: 'futuro',
        icon: '🔮',
        title: 'Futuro y condicional',
        es: 'El futuro y el condicional',
        goal: 'Говорить о планах, прогнозах и вежливых просьбах.',
        minutes: 15,
        theory: [
          {
            title: 'Futuro simple',
            html: `<p>К инфинитиву прибавляем окончания: <b>-é, -ás, -á, -emos, -éis, -án</b>. Для всех трёх спряжений одинаково: <i>hablaré, comerás, vivirá</i>.</p>
              <p>Неправильные основы: <b>tendr-</b> (tener), <b>podr-</b>, <b>har-</b>, <b>dir-</b>, <b>querr-</b>, <b>saldr-</b>, <b>vendr-</b>, <b>sabr-</b>, <b>habr-</b>. Например: <i>tendré, podrás, hará</i>.</p>
              <p>Ближайшее будущее чаще выражают через <b>ir a + инфинитив</b>: <i>Voy a estudiar.</i></p>`,
            examples: [
              { es: 'Mañana iré a Madrid.', ru: 'Завтра я поеду в Мадрид.' },
              { es: 'Voy a estudiar español.', ru: 'Я собираюсь учить испанский.' },
              { es: 'Probablemente lloverá.', ru: 'Вероятно, будет дождь.' }
            ]
          },
          {
            title: 'Condicional',
            html: `<p>Condicional — «сделал бы». Окончания: <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>; основа та же, что у futuro: <i>hablaría, tendrías, podría</i>.</p>
              <p>Используется для вежливости (<i>¿Podrías ayudarme?</i>), желаний (<i>Me gustaría…</i>) и гипотез (<i>Yo no lo haría.</i>).</p>`,
            examples: [
              { es: '¿Podrías ayudarme?', ru: 'Не мог бы ты мне помочь?' },
              { es: 'Me gustaría reservar una mesa.', ru: 'Я хотел бы забронировать столик.' },
              { es: 'Yo no lo haría.', ru: 'Я бы этого не делал.' }
            ]
          }
        ],
        vocab: [
          { es: 'mañana', ru: 'завтра', pos: 'наречие' },
          { es: 'la próxima semana', ru: 'на следующей неделе', pos: 'выражение' },
          { es: 'dentro de', ru: 'через (о времени)', pos: 'предлог' },
          { es: 'quizás', ru: 'возможно', pos: 'наречие' },
          { es: 'probablemente', ru: 'вероятно', pos: 'наречие' },
          { es: 'seguramente', ru: 'наверняка', pos: 'наречие' },
          { es: 'tendré', ru: 'у меня будет', pos: 'tener, futuro' },
          { es: 'podré', ru: 'я смогу', pos: 'poder, futuro' },
          { es: 'haré', ru: 'я сделаю', pos: 'hacer, futuro' },
          { es: 'me gustaría', ru: 'мне хотелось бы', pos: 'выражение' },
          { es: 'podría', ru: 'я мог бы', pos: 'poder, condicional' },
          { es: 'si', ru: 'если', pos: 'союз' }
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте futuro: Mañana ___ a Madrid. (ir)',
            answers: ['iré'],
            hint: 'Ir + окончание futuro.',
            why: 'Ir → iré. Mañana iré a Madrid.'
          },
          {
            type: 'choice',
            prompt: 'Вежливая просьба: ¿___ ayudarme? (poder)',
            options: ['Podrías', 'Puedes', 'Podrás', 'Podías'],
            answer: 0,
            why: 'Condicional podrías смягчает просьбу: «Не мог бы ты помочь?»'
          },
          {
            type: 'fill',
            prompt: 'Вставьте futuro: Si tengo tiempo, ___ a viajar. (viajar)',
            answers: ['viajaré'],
            hint: 'Si + presente → futuro.',
            why: 'Si tengo tiempo, viajaré — «если будет время, я поеду».'
          },
          {
            type: 'order',
            prompt: 'Соберите фразу «Я хотел бы забронировать столик.»',
            words: ['Me', 'gustaría', 'reservar', 'una', 'mesa.'],
            answer: 'Me gustaría reservar una mesa.',
            why: 'Me gustaría + инфинитив — вежливое желание.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Наверное, завтра будет дождь.»',
            answers: ['Probablemente mañana lloverá', 'Probablemente mañana lloverá.', 'Seguramente mañana lloverá', 'Seguramente mañana lloverá.'],
            hint: 'Probablemente / seguramente + futuro.',
            why: 'Probablemente mañana lloverá. Llover в futuro — lloverá.'
          },
          {
            type: 'choice',
            prompt: 'Что значит <b>«Voy a estudiar»</b>?',
            options: ['Я учусь', 'Я собираюсь учиться', 'Я учился', 'Я хотел бы учиться'],
            answer: 1,
            why: 'Ir a + инфинитив — конструкция ближайшего будущего.'
          }
        ]
      },
      {
        id: 'pronombres',
        icon: '🔁',
        title: 'Местоимения объекта',
        es: 'Pronombres de objeto',
        goal: 'Заменять дополнения местоимениями и не терять порядок слов.',
        minutes: 16,
        theory: [
          {
            title: 'Прямое и косвенное дополнение',
            html: `<p><b>Прямое</b> (кого? что?): <b>me, te, lo, la, nos, os, los, las</b>. <b>Косвенное</b> (кому?): <b>me, te, le, nos, os, les</b>.</p>
              <ul>
                <li><i>¿El libro? Lo leo.</i> — Книгу? Я её читаю.</li>
                <li><i>¿La carta? La escribo.</i> — Письмо? Я его пишу.</li>
                <li><i>Le doy el libro a Juan.</i> — Я даю книгу Хуану.</li>
              </ul>
              <p>Если оба местоимения вместе, косвенное идёт первым, а <b>le/les → se</b>: <i>Se lo doy a Juan.</i></p>`,
            examples: [
              { es: '¿Los libros? Los compro mañana.', ru: 'Книги? Куплю их завтра.' },
              { es: 'Le explico la regla a Ana.', ru: 'Я объясняю правило Ане.' },
              { es: 'Se lo digo a María.', ru: 'Я говорю это Марии.' }
            ]
          },
          {
            title: 'Куда ставить местоимение',
            html: `<p>Перед спряжённым глаголом: <i>Lo veo.</i> После инфинитива, герундия и утвердительного императива — слитно: <i>Quiero verlo. Estoy leyéndolo. ¡Dímelo!</i> В отрицательном императиве — перед глаголом: <i>No me lo digas.</i></p>
              <p>При добавлении местоимения часто появляется тильда: <i>comprar → cómpralo</i>, <i>explicar → explícamelo</i>.</p>`,
            examples: [
              { es: 'Quiero comprarlo.', ru: 'Я хочу это купить.' },
              { es: 'Cómpramelo, por favor.', ru: 'Купи мне это, пожалуйста.' },
              { es: 'No me lo digas.', ru: 'Не говори мне этого.' }
            ]
          }
        ],
        vocab: [
          { es: 'lo', ru: 'его (прямое)', pos: 'местоимение' },
          { es: 'la', ru: 'её (прямое)', pos: 'местоимение' },
          { es: 'los', ru: 'их (м. р.)', pos: 'местоимение' },
          { es: 'las', ru: 'их (ж. р.)', pos: 'местоимение' },
          { es: 'le', ru: 'ему / ей (косвенное)', pos: 'местоимение' },
          { es: 'les', ru: 'им (косвенное)', pos: 'местоимение' },
          { es: 'se lo', ru: 'это ему / ей', pos: 'местоимения' },
          { es: 'me lo', ru: 'это мне', pos: 'местоимения' },
          { es: 'te lo', ru: 'это тебе', pos: 'местоимения' },
          { es: 'dáselo', ru: 'дай это ему / ей', pos: 'императив + местоим.' },
          { es: 'cómpralo', ru: 'купи это', pos: 'императив + местоим.' },
          { es: 'explícamelo', ru: 'объясни мне это', pos: 'императив + местоим.' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: '¿El libro? ___ leo.',
            options: ['Lo', 'La', 'Le', 'Los'],
            answer: 0,
            why: 'El libro — мужской род, прямое дополнение → lo.'
          },
          {
            type: 'fill',
            prompt: '¿La carta? ___ he escrito. (прямое дополнение)',
            answers: ['La'],
            hint: 'Carta — женский род.',
            why: 'La carta → la. Местоимение ставится перед haber: la he escrito.'
          },
          {
            type: 'fill',
            prompt: 'Le doy el libro a Juan. → ___ doy.',
            answers: ['Se lo'],
            hint: 'Косвенное le + прямое lo → se lo.',
            why: 'Le + lo → se lo. Se lo doy (a Juan).'
          },
          {
            type: 'order',
            prompt: 'Соберите фразу «Купи мне это, пожалуйста.»',
            words: ['Cómpramelo,', 'por', 'favor.'],
            answer: 'Cómpramelo, por favor.',
            why: 'Императив + косвенное me + прямое lo слитно: cómpramelo.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Я тебе это объясню.»',
            answers: ['Te lo explico', 'Te lo explico.', 'Te lo voy a explicar', 'Te lo voy a explicar.'],
            hint: 'Косвенное te + прямое lo перед глаголом.',
            why: 'Te lo explico. Порядок: косвенное → прямое → глагол.'
          },
          {
            type: 'choice',
            prompt: '¿A ella? ___ veo todos los días.',
            options: ['La', 'Le', 'Lo', 'Las'],
            answer: 0,
            why: 'A ella — прямое дополнение женского рода → la veo.'
          }
        ]
      }
    ]
  },
  {
    id: 'B1',
    name: 'Fluidez',
    ru: 'Свобода речи',
    desc: 'Сослагательное, императив и связки — учимся выражать мысль, а не только факт.',
    color: '#457b9d',
    topics: [
      {
        id: 'subjuntivo',
        icon: '🌫️',
        title: 'Subjuntivo presente',
        es: 'El subjuntivo presente',
        goal: 'Выражать желания, сомнения и необходимость.',
        minutes: 17,
        theory: [
          {
            title: 'Как образуется',
            html: `<p>Берём форму <b>yo</b> в presente, отбрасываем -o и прибавляем «противоположные» окончания: для -ar — <b>-e</b>, для -er/-ir — <b>-a</b>.</p>
              <table class="mini-table">
                <tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
                <tr><td>yo</td><td>hable</td><td>coma</td><td>viva</td></tr>
                <tr><td>tú</td><td>hables</td><td>comas</td><td>vivas</td></tr>
                <tr><td>él / ella</td><td>hable</td><td>coma</td><td>viva</td></tr>
                <tr><td>nosotros</td><td>hablemos</td><td>comamos</td><td>vivamos</td></tr>
                <tr><td>vosotros</td><td>habléis</td><td>comáis</td><td>viváis</td></tr>
                <tr><td>ellos</td><td>hablen</td><td>coman</td><td>vivan</td></tr>
              </table>
              <p>Неправильные: <b>sea, esté, vaya, tenga, haga, pueda, quiera, sepa, dé, venga</b>. Они наследуются от формы yo: tengo → tenga, hago → haga.</p>`,
            examples: [
              { es: 'Quiero que vengas.', ru: 'Я хочу, чтобы ты пришёл.' },
              { es: 'Es importante que practiques.', ru: 'Важно, чтобы ты практиковался.' },
              { es: 'No creo que sea difícil.', ru: 'Не думаю, что это сложно.' }
            ]
          },
          {
            title: 'Когда нужен subjuntivo',
            html: `<p>Subjuntivo — это не «время», а <b>наклонение</b>: говорящий выражает желание, сомнение, эмоцию, необходимость или будущую гипотезу.</p>
              <ul>
                <li>желание/просьба: <i>Quiero que…, espero que…, pido que…</i>;</li>
                <li>оценка: <i>Es importante / posible / mejor que…</i>;</li>
                <li>сомнение и отрицание: <i>No creo que…, dudo que…</i>;</li>
                <li>цель: <i>para que…</i>; время в будущем: <i>cuando llegues…</i>;</li>
                <li>после <b>ojalá</b>, <b>quizás</b>, <b>aunque</b> (если событие под вопросом).</li>
              </ul>
              <p>Если подлежащее одно, инфинитив: <i>Quiero aprender</i>, а не <i>Quiero que aprenda</i>.</p>`,
            examples: [
              { es: 'Espero que tengas un buen día.', ru: 'Надеюсь, у тебя будет хороший день.' },
              { es: 'Para que lo entiendas, te doy un ejemplo.', ru: 'Чтобы ты понял, дам пример.' },
              { es: 'Ojalá haga buen tiempo mañana.', ru: 'Надеюсь, завтра будет хорошая погода.' }
            ]
          }
        ],
        vocab: [
          { es: 'ojalá', ru: 'надеюсь, дай бог', pos: 'выражение' },
          { es: 'quizás', ru: 'возможно', pos: 'наречие' },
          { es: 'aunque', ru: 'хотя, даже если', pos: 'союз' },
          { es: 'para que', ru: 'чтобы', pos: 'союз' },
          { es: 'antes de que', ru: 'до того как', pos: 'союз' },
          { es: 'cuando', ru: 'когда', pos: 'союз' },
          { es: 'es posible que', ru: 'возможно, что', pos: 'выражение' },
          { es: 'es importante que', ru: 'важно, чтобы', pos: 'выражение' },
          { es: 'dudo que', ru: 'сомневаюсь, что', pos: 'выражение' },
          { es: 'no creo que', ru: 'не думаю, что', pos: 'выражение' },
          { es: 'el deseo', ru: 'желание', pos: 'сущ., м. р.' },
          { es: 'la duda', ru: 'сомнение', pos: 'сущ., ж. р.' }
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте subjuntivo: Espero que ___ mañana. (venir, tú)',
            answers: ['vengas'],
            hint: 'Venir → vengo → venga.',
            why: 'Espero que vengas — «надеюсь, ты придёшь».'
          },
          {
            type: 'choice',
            prompt: 'No creo que ___ razón.',
            options: ['tenga', 'tiene', 'tener', 'tuvo'],
            answer: 0,
            why: 'No creo que выражает сомнение → subjuntivo: tenga.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте subjuntivo: Para que ___ bien, habla despacio. (entender, tú)',
            answers: ['entiendas'],
            hint: 'Entender: e → ie.',
            why: 'Para que entiendas — «чтобы ты понял».'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «Надеюсь, завтра будет хорошая погода.»',
            words: ['Ojalá', 'haga', 'buen', 'tiempo', 'mañana.'],
            answer: 'Ojalá haga buen tiempo mañana.',
            why: 'Ojalá + subjuntivo: haga. Буквально «дай бог, чтобы…».'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Я хочу, чтобы ты выучил испанский.»',
            answers: ['Quiero que aprendas español', 'Quiero que aprendas español.', 'Quiero que estudies español', 'Quiero que estudies español.'],
            hint: 'Querer que + subjuntivo.',
            why: 'Разные подлежащие (я хочу — ты выучил) → que + subjuntivo: aprendas.'
          },
          {
            type: 'choice',
            prompt: 'В какой фразе нужен subjuntivo?',
            options: ['Creo que viene.', 'Es verdad que viene.', 'Espero que venga.', 'Sé que viene.'],
            answer: 2,
            why: 'Espero que выражает желание → venga. Остальные — уверенность, поэтому indicativo.'
          }
        ]
      },
      {
        id: 'imperativo',
        icon: '📢',
        title: 'Imperativo',
        es: 'El imperativo',
        goal: 'Давать советы, инструкции и команды — вежливо и не очень.',
        minutes: 14,
        theory: [
          {
            title: 'Утвердительный императив',
            html: `<p>Для <b>tú</b> форма совпадает с 3-м лицом presente: hablar → <b>habla</b>, comer → <b>come</b>, vivir → <b>vive</b>. Восемь исключений: <b>ven</b> (venir), <b>ve</b> (ir), <b>di</b> (decir), <b>haz</b> (hacer), <b>pon</b> (poner), <b>sal</b> (salir), <b>sé</b> (ser), <b>ten</b> (tener).</p>
              <p>Вежливо (usted): <b>hable, coma, viva</b>. Для nosotros: <b>hablemos</b>. Для vosotros: <b>hablad</b>.</p>
              <p>Отрицание для tú строится через subjuntivo: <b>no hables</b>, <b>no vengas</b>, <b>no hagas</b>.</p>`,
            examples: [
              { es: 'Habla más despacio, por favor.', ru: 'Говори помедленнее, пожалуйста.' },
              { es: 'No hagas eso.', ru: 'Не делай этого.' },
              { es: 'Hable usted con el director.', ru: 'Поговорите с директором.' }
            ]
          },
          {
            title: 'Местоимения при императиве',
            html: `<p>В утвердительной форме местоимение <b>прикрепляется</b> к глаголу: <i>dímelo</i>, <i>siéntate</i>, <i>cómpralo</i>. Часто появляется тильда, потому что ударение смещается.</p>
              <p>В отрицательной форме местоимение стоит <b>перед</b> глаголом: <i>no me lo digas</i>, <i>no te sientes</i>.</p>`,
            examples: [
              { es: 'Dímelo otra vez.', ru: 'Скажи мне это ещё раз.' },
              { es: 'Siéntate aquí.', ru: 'Сядь здесь.' },
              { es: 'No me lo digas.', ru: 'Не говори мне этого.' }
            ]
          }
        ],
        vocab: [
          { es: 'ven', ru: 'приди', pos: 'императив' },
          { es: 've', ru: 'иди', pos: 'императив' },
          { es: 'di', ru: 'скажи', pos: 'императив' },
          { es: 'haz', ru: 'сделай', pos: 'императив' },
          { es: 'pon', ru: 'положи', pos: 'императив' },
          { es: 'sal', ru: 'выйди', pos: 'императив' },
          { es: 'ten', ru: 'имей / держи', pos: 'императив' },
          { es: 'no hagas', ru: 'не делай', pos: 'отрицат. императив' },
          { es: 'siéntate', ru: 'сядь', pos: 'императив + местоим.' },
          { es: 'escúchame', ru: 'послушай меня', pos: 'императив + местоим.' },
          { es: 'perdóname', ru: 'прости меня', pos: 'императив + местоим.' },
          { es: 'dímelo', ru: 'скажи мне это', pos: 'императив + местоим.' }
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте императив: ___ aquí, por favor. (venir)',
            answers: ['Ven'],
            hint: 'Неправильная форма tú.',
            why: 'Venir → ven. Ven aquí — «иди сюда».'
          },
          {
            type: 'choice',
            prompt: 'No ___ tan rápido. (hablar, tú)',
            options: ['hables', 'habla', 'hablas', 'hablar'],
            answer: 0,
            why: 'Отрицательный императив для tú = subjuntivo: no hables.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте императив: ___ la tarea antes de cenar. (hacer)',
            answers: ['Haz'],
            hint: 'Неправильная форма tú.',
            why: 'Hacer → haz. Haz la tarea — «сделай домашнее задание».'
          },
          {
            type: 'order',
            prompt: 'Соберите фразу «Не говори мне этого.»',
            words: ['No', 'me', 'lo', 'digas.'],
            answer: 'No me lo digas.',
            why: 'Отрицательный императив: no + косвенное me + прямое lo + digas.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Сядь и послушай меня.»',
            answers: ['Siéntate y escúchame', 'Siéntate y escúchame.', 'Siéntate y escucha', 'Siéntate y escucha.'],
            hint: 'Sentarse → siéntate; escuchar → escúchame.',
            why: 'Siéntate y escúchame. Местоимения прикрепляются к утвердительному императиву.'
          },
          {
            type: 'choice',
            prompt: 'Как сказать «поверни направо»?',
            options: ['Gira a la derecha', 'Giras a la derecha', 'No gires a la derecha', 'Girar a la derecha'],
            answer: 0,
            why: 'Girar → gira (tú, утвердительный императив).'
          }
        ]
      },
      {
        id: 'por-para',
        icon: '🧭',
        title: 'Por и para',
        es: 'Por, para y preposiciones',
        goal: 'Перестать путать por/para и выучить глаголы с предлогами.',
        minutes: 15,
        theory: [
          {
            title: 'Por: причина, путь, обмен',
            html: `<p><b>Por</b> отвечает на вопросы «почему?», «через что?», «за сколько?»:</p>
              <ul>
                <li>причина: <i>Gracias por tu ayuda.</i></li>
                <li>движение через/по: <i>Paseamos por el centro.</i></li>
                <li>обмен и цена: <i>Lo compré por diez euros.</i></li>
                <li>длительность: <i>Estudié por dos horas.</i></li>
                <li>исполнитель в пассиве: <i>Escrito por Cervantes.</i></li>
                <li>части дня: <i>por la mañana</i>.</li>
              </ul>`,
            examples: [
              { es: 'Gracias por venir.', ru: 'Спасибо, что пришёл.' },
              { es: 'Caminamos por la playa.', ru: 'Мы гуляем по пляжу.' },
              { es: 'Lo hice por ti.', ru: 'Я сделал это ради тебя.' }
            ]
          },
          {
            title: 'Para: цель, адресат, срок',
            html: `<p><b>Para</b> отвечает на вопросы «зачем?», «для кого?», «к какому сроку?»:</p>
              <ul>
                <li>цель: <i>Estudio para aprender.</i></li>
                <li>адресат: <i>Este regalo es para ti.</i></li>
                <li>направление: <i>Salgo para Madrid.</i></li>
                <li>срок: <i>Es para mañana.</i></li>
                <li>мнение: <i>Para mí, es una buena idea.</i></li>
              </ul>
              <p>Глаголы с предлогами: <b>pensar en</b>, <b>depender de</b>, <b>soñar con</b>, <b>insistir en</b>, <b>confiar en</b>.</p>`,
            examples: [
              { es: 'Estudio español para trabajar en España.', ru: 'Я учу испанский, чтобы работать в Испании.' },
              { es: 'Este libro es para mi hermana.', ru: 'Эта книга для моей сестры.' },
              { es: 'Pienso en ti.', ru: 'Я думаю о тебе.' }
            ]
          }
        ],
        vocab: [
          { es: 'por', ru: 'по / из-за / за', pos: 'предлог' },
          { es: 'para', ru: 'для / чтобы', pos: 'предлог' },
          { es: 'a', ru: 'в / к', pos: 'предлог' },
          { es: 'de', ru: 'из / от', pos: 'предлог' },
          { es: 'en', ru: 'в / на', pos: 'предлог' },
          { es: 'con', ru: 'с', pos: 'предлог' },
          { es: 'sin', ru: 'без', pos: 'предлог' },
          { es: 'sobre', ru: 'на / о', pos: 'предлог' },
          { es: 'pensar en', ru: 'думать о', pos: 'глагол + предлог' },
          { es: 'depender de', ru: 'зависеть от', pos: 'глагол + предлог' },
          { es: 'soñar con', ru: 'мечтать о', pos: 'глагол + предлог' },
          { es: 'gracias por', ru: 'спасибо за', pos: 'выражение' }
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте предлог: Este regalo es ___ ti.',
            answers: ['para'],
            hint: 'Адресат подарка.',
            why: 'Para ti — «для тебя». Para указывает адресата.'
          },
          {
            type: 'choice',
            prompt: 'Gracias ___ ayudarme.',
            options: ['por', 'para', 'de', 'en'],
            answer: 0,
            why: 'Gracias por + инфинитив — «спасибо за то, что…».'
          },
          {
            type: 'fill',
            prompt: 'Вставьте предлог: Pienso ___ ti todos los días.',
            answers: ['en'],
            hint: 'Pensar + предлог.',
            why: 'Pensar en — «думать о».'
          },
          {
            type: 'choice',
            prompt: 'Voy ___ Madrid mañana.',
            options: ['a', 'por', 'para', 'de'],
            answer: 0,
            why: 'Ir a + место — «ехать в». Para тоже возможно, но с идеей направления/отправления; базовый вариант — a.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Я учу испанский, чтобы работать в Испании.»',
            answers: ['Estudio español para trabajar en España', 'Estudio español para trabajar en España.', 'Aprendo español para trabajar en España', 'Aprendo español para trabajar en España.'],
            hint: 'Para + инфинитив = цель.',
            why: 'Para trabajar — «чтобы работать». Цель → para.'
          },
          {
            type: 'choice',
            prompt: 'Какое выражение верно?',
            options: ['por la mañana', 'para la mañana', 'en la mañana', 'a la mañana'],
            answer: 0,
            why: 'Части суток: por la mañana / por la tarde / por la noche (в Испании).'
          }
        ]
      },
      {
        id: 'hipotesis',
        icon: '🎲',
        title: 'Condicional и гипотезы',
        es: 'Condicional e hipótesis',
        goal: 'Строить реальные и нереальные условия, давать советы.',
        minutes: 16,
        theory: [
          {
            title: 'Три типа условий',
            html: `<table class="mini-table">
                <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
                <tr><td>Реальное</td><td>si + presente → presente / futuro / imperativo</td><td><i>Si llueve, me quedo en casa.</i></td></tr>
                <tr><td>Нереальное (сейчас)</td><td>si + imperfecto de subjuntivo → condicional</td><td><i>Si tuviera dinero, viajaría.</i></td></tr>
                <tr><td>Нереальное (прошлое)</td><td>si + pluscuamperfecto de subjuntivo → condicional perfecto</td><td><i>Si hubiera sabido, habría venido.</i></td></tr>
              </table>
              <p>В нереальном условии формы <b>-ra</b> и <b>-se</b> взаимозаменяемы: <i>si tuviera / si tuviese</i>.</p>`,
            examples: [
              { es: 'Si tengo tiempo, te llamo.', ru: 'Если будет время, позвоню.' },
              { es: 'Si tuviera tiempo, te llamaría.', ru: 'Если бы у меня было время, я бы позвонил.' },
              { es: 'Si hubiera sabido, habría venido.', ru: 'Если бы я знал, я бы пришёл.' }
            ]
          },
          {
            title: 'Советы и вежливость',
            html: `<p><b>Deberías</b> + инфинитив — «тебе следует»; <b>tendrías que</b> — «тебе пришлось бы / стоило бы»; <b>¿Podrías…?</b> — вежливая просьба; <b>En tu lugar, yo…</b> — «на твоём месте я бы…».</p>
              <p>Condicional смягчает: <i>Me gustaría…</i>, <i>Sería mejor…</i>, <i>¿Te importaría…?</i></p>`,
            examples: [
              { es: 'Deberías descansar un poco.', ru: 'Тебе стоит немного отдохнуть.' },
              { es: 'En tu lugar, yo hablaría con ella.', ru: 'На твоём месте я бы поговорил с ней.' },
              { es: 'Sería mejor esperar.', ru: 'Было бы лучше подождать.' }
            ]
          }
        ],
        vocab: [
          { es: 'si', ru: 'если', pos: 'союз' },
          { es: 'deberías', ru: 'тебе следует', pos: 'condicional' },
          { es: 'podrías', ru: 'ты мог бы', pos: 'condicional' },
          { es: 'me gustaría', ru: 'мне хотелось бы', pos: 'выражение' },
          { es: 'en tu lugar', ru: 'на твоём месте', pos: 'выражение' },
          { es: 'tendrías que', ru: 'тебе стоило бы', pos: 'выражение' },
          { es: 'sería', ru: 'было бы', pos: 'ser, condicional' },
          { es: 'estaría', ru: 'был бы', pos: 'estar, condicional' },
          { es: 'haría', ru: 'сделал бы', pos: 'hacer, condicional' },
          { es: 'hubiera', ru: 'бы (в прошлом)', pos: 'haber, subjuntivo' },
          { es: 'el consejo', ru: 'совет', pos: 'сущ., м. р.' },
          { es: 'la condición', ru: 'условие', pos: 'сущ., ж. р.' }
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте imperfecto de subjuntivo: Si ___ dinero, viajaría. (tener)',
            answers: ['tuviera', 'tuviese'],
            hint: 'Tener → tuviera / tuviese.',
            why: 'Нереальное условие: si tuviera dinero, viajaría.'
          },
          {
            type: 'choice',
            prompt: 'Si llueve, ___ en casa.',
            options: ['me quedo', 'me quedaría', 'me quedara', 'me habría quedado'],
            answer: 0,
            why: 'Si + presente → presente: реальное условие. Me quedo en casa.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте инфинитив: Deberías ___ un poco. (descansar)',
            answers: ['descansar'],
            hint: 'Deberías + инфинитив.',
            why: 'Deberías descansar — «тебе стоит отдохнуть».'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «На твоём месте я бы поговорил с ней.»',
            words: ['Si', 'yo', 'fuera', 'tú,', 'hablaría', 'con', 'ella.'],
            answer: 'Si yo fuera tú, hablaría con ella.',
            why: 'Si + imperfecto de subjuntivo (fuera) → condicional (hablaría).'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Если бы я был тобой, я бы согласился.»',
            answers: ['Si yo fuera tú, aceptaría', 'Si yo fuera tú, aceptaría.', 'Si yo fuera tú, estaría de acuerdo', 'Si yo fuera tú, estaría de acuerdo.', 'Si fuera tú, aceptaría', 'Si fuera tú, aceptaría.'],
            hint: 'Fuera + aceptaría.',
            why: 'Si (yo) fuera tú, aceptaría / estaría de acuerdo.'
          },
          {
            type: 'choice',
            prompt: 'Какая форма идёт после <b>si + imperfecto de subjuntivo</b>?',
            options: ['presente', 'futuro', 'condicional', 'pretérito perfecto'],
            answer: 2,
            why: 'Si tuviera… → condicional: viajaría.'
          }
        ]
      },
      {
        id: 'estilo',
        icon: '🗣️',
        title: 'Косвенная речь и связки',
        es: 'Discurso indirecto y conectores',
        goal: 'Передавать чужие слова и связывать мысли в тексте.',
        minutes: 16,
        theory: [
          {
            title: 'Discurso indirecto',
            html: `<p>При переводе в косвенную речь меняются времена, местоимения и указатели времени:</p>
              <table class="mini-table">
                <tr><th>Прямая речь</th><th>Косвенная</th></tr>
                <tr><td>«Estoy cansado»</td><td>Dijo que <b>estaba</b> cansado.</td></tr>
                <tr><td>«He terminado»</td><td>Dijo que <b>había</b> terminado.</td></tr>
                <tr><td>«Vendré mañana»</td><td>Dijo que <b>vendría</b> al día siguiente.</td></tr>
              </table>
              <p>Вопрос без вопросительного слова → <b>si</b>: <i>Me preguntó si quería ir.</i> Просьба → <i>Me pidió que…</i> + subjuntivo.</p>`,
            examples: [
              { es: 'Dijo que estaba enfermo.', ru: 'Он сказал, что болен.' },
              { es: 'Me preguntó si quería ir.', ru: 'Он спросил, хочу ли я пойти.' },
              { es: 'Me pidió que esperara.', ru: 'Он попросил меня подождать.' }
            ]
          },
          {
            title: 'Связки для связного текста',
            html: `<p>Добавление: <b>además</b>, <b>asimismo</b>, <b>por otro lado</b>. Контраст: <b>sin embargo</b>, <b>no obstante</b>, <b>aunque</b>, <b>en cambio</b>. Причина: <b>ya que</b>, <b>porque</b>, <b>puesto que</b>. Следствие: <b>por lo tanto</b>, <b>así que</b>. Итог: <b>en definitiva</b>, <b>al fin y al cabo</b>.</p>
              <p>Ставьте запятую после связки в начале предложения: <i>Sin embargo, no estoy de acuerdo.</i></p>`,
            examples: [
              { es: 'Sin embargo, no estoy de acuerdo.', ru: 'Однако я не согласен.' },
              { es: 'No salimos ya que llovía.', ru: 'Мы не вышли, так как шёл дождь.' },
              { es: 'Por lo tanto, la idea es buena.', ru: 'Следовательно, идея хорошая.' }
            ]
          }
        ],
        vocab: [
          { es: 'decir que', ru: 'говорить, что', pos: 'конструкция' },
          { es: 'preguntar si', ru: 'спрашивать, ли', pos: 'конструкция' },
          { es: 'sin embargo', ru: 'однако', pos: 'связка' },
          { es: 'además', ru: 'кроме того', pos: 'связка' },
          { es: 'por lo tanto', ru: 'следовательно', pos: 'связка' },
          { es: 'ya que', ru: 'так как', pos: 'связка' },
          { es: 'mientras que', ru: 'в то время как', pos: 'связка' },
          { es: 'en cambio', ru: 'напротив, зато', pos: 'связка' },
          { es: 'según', ru: 'согласно', pos: 'предлог' },
          { es: 'a pesar de', ru: 'несмотря на', pos: 'выражение' },
          { es: 'al día siguiente', ru: 'на следующий день', pos: 'выражение' },
          { es: 'en aquel momento', ru: 'в тот момент', pos: 'выражение' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: 'Dijo: «Estoy cansado». → Dijo que ___ cansado.',
            options: ['estaba', 'estoy', 'estaría', 'había estado'],
            answer: 0,
            why: 'Настоящее в прямой речи переходит в imperfecto: estaba.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте форму: Me preguntó si ___ ir. (querer, yo)',
            answers: ['quería'],
            hint: 'Косвенная речь в прошлом → imperfecto.',
            why: 'Me preguntó si quería ir — «он спросил, хочу ли я пойти».'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «Однако я не согласен.»',
            words: ['Sin', 'embargo,', 'no', 'estoy', 'de', 'acuerdo.'],
            answer: 'Sin embargo, no estoy de acuerdo.',
            why: 'Sin embargo — «однако», связка контраста.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте связку: ___ que llovía, salimos. (несмотря на)',
            answers: ['A pesar de'],
            hint: 'Три слова: a + существительное + de.',
            why: 'A pesar de que llovía… — «несмотря на то, что шёл дождь».'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Он сказал, что придёт завтра.»',
            answers: ['Dijo que vendría mañana', 'Dijo que vendría mañana.', 'Dijo que vendría al día siguiente', 'Dijo que vendría al día siguiente.'],
            hint: 'Futuro → condicional.',
            why: 'Dijo que vendría mañana / al día siguiente.'
          },
          {
            type: 'choice',
            prompt: 'Какая связка означает «следовательно»?',
            options: ['sin embargo', 'por lo tanto', 'mientras que', 'a pesar de'],
            answer: 1,
            why: 'Por lo tanto — «следовательно, поэтому».'
          }
        ]
      }
    ]
  },
  {
    id: 'B2',
    name: 'Dominio',
    ru: 'Мастерство',
    desc: 'Сослагательное в прошлом, пассив, аргументация и живые выражения.',
    color: '#6d597a',
    topics: [
      {
        id: 'subjuntivo-imperfecto',
        icon: '🌊',
        title: 'Subjuntivo imperfecto',
        es: 'El subjuntivo imperfecto',
        goal: 'Говорить о нереальном, прошлых желаниях и вежливо просить.',
        minutes: 18,
        theory: [
          {
            title: 'Образование',
            html: `<p>Берём форму <b>ellos</b> в indefinido и заменяем <b>-ron</b> на <b>-ra</b>: <i>hablaron → hablara</i>, <i>comieron → comiera</i>, <i>vivieron → vivieran</i>. Вариант с <b>-se</b> равноправен: <i>hablase, comiese</i>.</p>
              <table class="mini-table">
                <tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
                <tr><td>yo</td><td>hablara</td><td>comiera</td><td>viviera</td></tr>
                <tr><td>tú</td><td>hablaras</td><td>comieras</td><td>vivieras</td></tr>
                <tr><td>él / ella</td><td>hablara</td><td>comiera</td><td>viviera</td></tr>
                <tr><td>nosotros</td><td>habláramos</td><td>comiéramos</td><td>viviéramos</td></tr>
                <tr><td>vosotros</td><td>hablarais</td><td>comierais</td><td>vivierais</td></tr>
                <tr><td>ellos</td><td>hablaran</td><td>comieran</td><td>vivieran</td></tr>
              </table>
              <p>Неправильные: <b>fuera, tuviera, hiciera, pudiera, quisiera, viniera, dijera, supiera, trajera, diera</b>.</p>`,
            examples: [
              { es: 'Si fuera rico, viajaría por el mundo.', ru: 'Если бы я был богат, путешествовал бы по миру.' },
              { es: 'Ojalá tuviera más tiempo.', ru: 'Вот бы у меня было больше времени.' },
              { es: 'Quisiera hacer una pregunta.', ru: 'Я хотел бы задать вопрос.' }
            ]
          },
          {
            title: 'Когда использовать',
            html: `<ul>
                <li><b>Нереальное условие:</b> <i>Si tuviera dinero, compraría…</i></li>
                <li><b>Желание в прошлом/настоящем:</b> <i>Ojalá vinieras.</i></li>
                <li><b>Эмоции и просьбы в прошлом:</b> <i>Me entristeció que te fueras.</i> / <i>Me pidió que esperara.</i></li>
                <li><b>Сравнение:</b> <i>Habla como si fuera español.</i></li>
                <li><b>Вежливость:</b> <i>Quisiera / Pudiera ser…</i></li>
              </ul>
              <p>Если главная часть в прошлом, зависимая тоже сдвигается: <i>Esperaba que llegaras.</i> Если главная в настоящем, возможен presente: <i>Espero que llegues.</i></p>`,
            examples: [
              { es: 'Me pidió que le ayudara.', ru: 'Он попросил меня помочь ему.' },
              { es: 'Actúa como si no pasara nada.', ru: 'Ведёт себя так, будто ничего не происходит.' },
              { es: 'Si hubiera sabido, habría venido.', ru: 'Если бы я знал, я бы пришёл.' }
            ]
          }
        ],
        vocab: [
          { es: 'fuera', ru: 'был бы (ser)', pos: 'subjuntivo imperf.' },
          { es: 'tuviera', ru: 'имел бы', pos: 'subjuntivo imperf.' },
          { es: 'hiciera', ru: 'сделал бы', pos: 'subjuntivo imperf.' },
          { es: 'pudiera', ru: 'мог бы', pos: 'subjuntivo imperf.' },
          { es: 'quisiera', ru: 'хотел бы', pos: 'subjuntivo imperf.' },
          { es: 'viniera', ru: 'пришёл бы', pos: 'subjuntivo imperf.' },
          { es: 'dijera', ru: 'сказал бы', pos: 'subjuntivo imperf.' },
          { es: 'supiera', ru: 'знал бы', pos: 'subjuntivo imperf.' },
          { es: 'como si', ru: 'как будто', pos: 'выражение' },
          { es: 'a menos que', ru: 'если только не', pos: 'союз' },
          { es: 'en caso de que', ru: 'в случае если', pos: 'союз' },
          { es: 'el arrepentimiento', ru: 'сожаление', pos: 'сущ., м. р.' }
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте imperfecto de subjuntivo: Si ___ rico, compraría una casa. (ser)',
            answers: ['fuera', 'fuese'],
            hint: 'Ser → fuera / fuese.',
            why: 'Si fuera rico, compraría… — нереальное условие.'
          },
          {
            type: 'choice',
            prompt: 'Ojalá ___ más tiempo.',
            options: ['tuviera', 'tengo', 'tendría', 'tenía'],
            answer: 0,
            why: 'Ojalá + subjuntivo imperfecto для нереального желания: tuviera.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте imperfecto de subjuntivo: Me pidió que ___ antes. (venir)',
            answers: ['viniera', 'viniese'],
            hint: 'Venir → viniera / viniese.',
            why: 'Просьба в прошлом → me pidió que viniera.'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «Если бы я знал, я бы пришёл.»',
            words: ['Si', 'hubiera', 'sabido,', 'habría', 'venido.'],
            answer: 'Si hubiera sabido, habría venido.',
            why: 'Past unreal: si + pluscuamperfecto de subjuntivo → condicional perfecto.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Я хотел бы, чтобы ты был здесь.»',
            answers: ['Me gustaría que estuvieras aquí', 'Me gustaría que estuvieras aquí.', 'Quisiera que estuvieras aquí', 'Quisiera que estuvieras aquí.'],
            hint: 'Estar → estuvieras.',
            why: 'Me gustaría / Quisiera que estuvieras aquí.'
          },
          {
            type: 'choice',
            prompt: 'Какая форма идёт после <b>como si</b>?',
            options: ['presente de indicativo', 'imperfecto de subjuntivo', 'futuro', 'pretérito perfecto'],
            answer: 1,
            why: 'Como si + imperfecto de subjuntivo: como si fuera español.'
          }
        ]
      },
      {
        id: 'pluscuamperfecto',
        icon: '⏳',
        title: 'Pluscuamperfecto',
        es: 'El pluscuamperfecto',
        goal: 'Говорить о том, что произошло раньше другого прошлого.',
        minutes: 15,
        theory: [
          {
            title: 'Had + participle',
            html: `<p><b>Había + participio</b> — «уже сделал» к моменту в прошлом. Формы haber в imperfecto: <b>había, habías, había, habíamos, habíais, habían</b>.</p>
              <p>Часто используется с <b>ya</b>, <b>todavía no</b>, <b>cuando</b>, <b>antes de que</b>: <i>Cuando llegué, ya habían salido.</i></p>
              <p>Условное совершенное: <b>habría + participio</b> — «сделал бы»: <i>Habría venido, pero estaba enfermo.</i></p>`,
            examples: [
              { es: 'Cuando llegué, ya habían salido.', ru: 'Когда я пришёл, они уже ушли.' },
              { es: 'Nunca había visto el mar.', ru: 'Я никогда раньше не видел моря.' },
              { es: 'Si lo hubiera sabido, habría venido.', ru: 'Если бы я знал, я бы пришёл.' }
            ]
          },
          {
            title: 'Порядок событий в прошлом',
            html: `<p>Три слоя прошлого:</p>
              <ul>
                <li><b>pluscuamperfecto</b> — самое раннее: <i>había comido</i>;</li>
                <li><b>indefinido</b> — событие: <i>llegué</i>;</li>
                <li><b>imperfecto</b> — фон: <i>llovía</i>.</li>
              </ul>
              <p><i>Cuando llegué, ya habían cenado y veían la tele.</i> — «Когда я пришёл, они уже поужинали и смотрели телевизор».</p>`,
            examples: [
              { es: 'Antes de que llegaras, ya habíamos cenado.', ru: 'До твоего прихода мы уже поужинали.' },
              { es: 'No había estudiado español antes.', ru: 'Раньше я не учил испанский.' },
              { es: 'Dijo que había estado en México.', ru: 'Он сказал, что был в Мексике.' }
            ]
          }
        ],
        vocab: [
          { es: 'había', ru: 'был (вспом. глагол)', pos: 'pluscuamperfecto' },
          { es: 'habías', ru: 'был (ты)', pos: 'pluscuamperfecto' },
          { es: 'habíamos', ru: 'были (мы)', pos: 'pluscuamperfecto' },
          { es: 'habían', ru: 'были (они)', pos: 'pluscuamperfecto' },
          { es: 'habría', ru: 'сделал бы', pos: 'condicional perfecto' },
          { es: 'antes de que', ru: 'до того как', pos: 'союз' },
          { es: 'después de que', ru: 'после того как', pos: 'союз' },
          { es: 'ya', ru: 'уже', pos: 'наречие' },
          { es: 'todavía no', ru: 'ещё не', pos: 'выражение' },
          { es: 'cuando', ru: 'когда', pos: 'союз' },
          { es: 'el pasado', ru: 'прошлое', pos: 'сущ., м. р.' },
          { es: 'la secuencia', ru: 'последовательность', pos: 'сущ., ж. р.' }
        ],
        exercises: [
          {
            type: 'fill',
            prompt: 'Вставьте pluscuamperfecto: Cuando llegué, ellos ya ___ . (salir)',
            answers: ['habían salido'],
            hint: 'Haber в imperfecto + salido.',
            why: 'Habían salido — «они уже ушли» к моменту прихода.'
          },
          {
            type: 'choice',
            prompt: 'No ___ nunca el mar antes de ese viaje.',
            options: ['había visto', 'he visto', 'vi', 'veía'],
            answer: 0,
            why: 'Опыт до другого прошлого события → pluscuamperfecto: había visto.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте condicional perfecto: Si lo hubiera sabido, ___ . (venir)',
            answers: ['habría venido'],
            hint: 'Habría + venido.',
            why: 'Si + pluscuamperfecto de subjuntivo → habría venido.'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «До твоего прихода мы уже поужинали.»',
            words: ['Antes', 'de', 'que', 'llegaras,', 'ya', 'habíamos', 'cenado.'],
            answer: 'Antes de que llegaras, ya habíamos cenado.',
            why: 'Antes de que + subjuntivo (llegaras); главное — pluscuamperfecto.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Я никогда раньше не был в Испании.»',
            answers: ['Nunca había estado en España antes', 'Nunca había estado en España antes.', 'Nunca antes había estado en España', 'Nunca antes había estado en España.'],
            hint: 'Nunca + pluscuamperfecto.',
            why: 'Nunca había estado en España (antes).'
          },
          {
            type: 'choice',
            prompt: 'Какая форма «стояла бы» раньше другого прошлого?',
            options: ['he hecho', 'hice', 'había hecho', 'haría'],
            answer: 2,
            why: 'Había hecho — pluscuamperfecto, действие до другого прошлого.'
          }
        ]
      },
      {
        id: 'pasiva',
        icon: '🏛️',
        title: 'Пассив и безличность',
        es: 'La voz pasiva y el se impersonal',
        goal: 'Строить формальные фразы, объявления и безличные конструкции.',
        minutes: 15,
        theory: [
          {
            title: 'Ser + participio',
            html: `<p>Страдательный залог: <b>ser + participio (+ por + исполнитель)</b>. Причастие согласуется с подлежащим: <i>La casa fue construida en 1990.</i> / <i>Las casas fueron construidas…</i></p>
              <p>Время выражается через ser: <i>es escrito, fue escrito, será escrito, ha sido escrito</i>.</p>
              <p>В разговорной речи пассив встречается реже, чем <b>se</b>-конструкции.</p>`,
            examples: [
              { es: 'La novela fue escrita por Cervantes.', ru: 'Роман был написан Сервантесом.' },
              { es: 'El edificio será inaugurado mañana.', ru: 'Здание откроют завтра.' },
              { es: 'La decisión ha sido tomada.', ru: 'Решение принято.' }
            ]
          },
          {
            title: 'Se pasiva и se impersonal',
            html: `<p><b>Pasiva refleja:</b> se + глагол в 3-м лице, согласуется с объектом: <i>Se venden pisos.</i> / <i>Se vende un piso.</i></p>
              <p><b>Impersonal se:</b> se + глагол в 3-м лице единственного числа, без подлежащего: <i>Se habla español.</i> / <i>Aquí se come bien.</i> / <i>No se puede fumar.</i></p>
              <p>Если объект — человек с предлогом <b>a</b>, используется impersonal se: <i>Se busca a los responsables.</i></p>`,
            examples: [
              { es: 'Se venden pisos en el centro.', ru: 'В центре продаются квартиры.' },
              { es: 'Aquí se habla español.', ru: 'Здесь говорят по-испански.' },
              { es: 'No se puede fumar.', ru: 'Курить нельзя.' }
            ]
          }
        ],
        vocab: [
          { es: 'fue construido', ru: 'был построен', pos: 'пассив' },
          { es: 'fueron escritos', ru: 'были написаны', pos: 'пассив' },
          { es: 'se vende', ru: 'продаётся', pos: 'pasiva refleja' },
          { es: 'se alquila', ru: 'сдаётся', pos: 'pasiva refleja' },
          { es: 'se habla', ru: 'говорят (на языке)', pos: 'impersonal se' },
          { es: 'se puede', ru: 'можно', pos: 'impersonal se' },
          { es: 'se dice', ru: 'говорят, говорится', pos: 'impersonal se' },
          { es: 'por', ru: 'кем (в пассиве)', pos: 'предлог' },
          { es: 'por parte de', ru: 'со стороны', pos: 'выражение' },
          { es: 'está hecho', ru: 'сделан', pos: 'estar + participio' },
          { es: 'el anuncio', ru: 'объявление', pos: 'сущ., м. р.' },
          { es: 'la norma', ru: 'правило, норма', pos: 'сущ., ж. р.' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: 'La casa ___ construida en 1990.',
            options: ['fue', 'era', 'estaba', 'había'],
            answer: 0,
            why: 'Пассив с конкретным событием → fue construida.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте глагол: Aquí se ___ español. (hablar)',
            answers: ['habla'],
            hint: 'Impersonal se + 3-е лицо ед. числа.',
            why: 'Se habla español — безличная конструкция «здесь говорят по-испански».'
          },
          {
            type: 'fill',
            prompt: 'Вставьте форму ser: Los libros ___ escritos por Cervantes.',
            answers: ['fueron'],
            hint: 'Множественное число, прошлое.',
            why: 'Los libros fueron escritos — причастие согласуется с подлежащим.'
          },
          {
            type: 'order',
            prompt: 'Соберите объявление «В центре продаются квартиры.»',
            words: ['Se', 'venden', 'pisos', 'en', 'el', 'centro.'],
            answer: 'Se venden pisos en el centro.',
            why: 'Pasiva refleja: se venden + множественное подлежащее pisos.'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Здесь говорят по-испански.»',
            answers: ['Aquí se habla español', 'Aquí se habla español.', 'Se habla español aquí', 'Se habla español aquí.'],
            hint: 'Impersonal se.',
            why: 'Aquí se habla español.'
          },
          {
            type: 'choice',
            prompt: 'В чём разница между <b>ser + participio</b> и <b>estar + participio</b>?',
            options: ['Нет разницы', 'Ser — действие/процесс, estar — результат/состояние', 'Estar — только для людей', 'Ser — только в прошлом'],
            answer: 1,
            why: 'La casa fue construida (действие) / La casa está construida (результат, состояние).'
          }
        ]
      },
      {
        id: 'argumentacion',
        icon: '⚖️',
        title: 'Аргументация и дебаты',
        es: 'Argumentar y debatir',
        goal: 'Высказывать мнение, соглашаться, возражать и строить связный текст.',
        minutes: 16,
        theory: [
          {
            title: 'Выражение мнения',
            html: `<p>Начало: <b>En mi opinión…</b>, <b>Desde mi punto de vista…</b>, <b>A mi parecer…</b>, <b>Estoy convencido de que…</b>.</p>
              <p>Согласие: <b>Estoy de acuerdo</b>, <b>Tienes razón</b>, <b>Exacto</b>. Частичное согласие: <b>Hasta cierto punto</b>, <b>En parte sí</b>. Возражение: <b>No estoy de acuerdo</b>, <b>Sin embargo…</b>, <b>No obstante…</b>.</p>
              <p>Осторожность: <b>Quizás</b>, <b>Probablemente</b>, <b>Puede que…</b> + subjuntivo, <b>Cabe destacar que…</b></p>`,
            examples: [
              { es: 'En mi opinión, es una buena idea.', ru: 'По моему мнению, это хорошая идея.' },
              { es: 'Estoy de acuerdo contigo.', ru: 'Я с тобой согласен.' },
              { es: 'Puede que tengas razón, pero…', ru: 'Возможно, ты прав, но…' }
            ]
          },
          {
            title: 'Структура аргумента',
            html: `<p>Сильное высказывание строится так:</p>
              <ul>
                <li><b>Por un lado…</b> — с одной стороны;</li>
                <li><b>Por otro lado…</b> — с другой стороны;</li>
                <li><b>Además…</b> — кроме того;</li>
                <li><b>Sin embargo / No obstante…</b> — однако;</li>
                <li><b>Por lo tanto…</b> — следовательно;</li>
                <li><b>En definitiva…</b> — в итоге.</li>
              </ul>
              <p>Полезно: <b>En cuanto a…</b> (что касается), <b>Al fin y al cabo</b> (в конечном счёте), <b>Cabe destacar que…</b> (стоит отметить).</p>`,
            examples: [
              { es: 'Por un lado, es caro; por otro, es muy útil.', ru: 'С одной стороны, это дорого; с другой — очень полезно.' },
              { es: 'En definitiva, la decisión es difícil.', ru: 'В итоге решение сложное.' },
              { es: 'En cuanto a la calidad, no hay duda.', ru: 'Что касается качества, сомнений нет.' }
            ]
          }
        ],
        vocab: [
          { es: 'en mi opinión', ru: 'по моему мнению', pos: 'выражение' },
          { es: 'desde mi punto de vista', ru: 'с моей точки зрения', pos: 'выражение' },
          { es: 'estoy de acuerdo', ru: 'я согласен', pos: 'выражение' },
          { es: 'no obstante', ru: 'однако', pos: 'связка' },
          { es: 'por un lado', ru: 'с одной стороны', pos: 'связка' },
          { es: 'por otro lado', ru: 'с другой стороны', pos: 'связка' },
          { es: 'en definitiva', ru: 'в итоге', pos: 'связка' },
          { es: 'asimismo', ru: 'равным образом, также', pos: 'связка' },
          { es: 'cabe destacar', ru: 'стоит отметить', pos: 'выражение' },
          { es: 'en cuanto a', ru: 'что касается', pos: 'выражение' },
          { es: 'sin duda', ru: 'без сомнения', pos: 'выражение' },
          { es: 'al fin y al cabo', ru: 'в конечном счёте', pos: 'выражение' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: 'Как начать фразу «По моему мнению…»?',
            options: ['En mi opinión…', 'Por mi opinión…', 'A mi opinión…', 'De mi opinión…'],
            answer: 0,
            why: 'Устойчивая конструкция: En mi opinión.'
          },
          {
            type: 'fill',
            prompt: 'Вставьте предлог: ___ mi punto de vista, es cierto.',
            answers: ['Desde'],
            hint: '«С моей точки зрения».',
            why: 'Desde mi punto de vista — «с моей точки зрения».'
          },
          {
            type: 'order',
            prompt: 'Соберите фразу «С одной стороны, это дорого; с другой — полезно.»',
            words: ['Por', 'un', 'lado,', 'es', 'caro;', 'por', 'otro,', 'es', 'útil.'],
            answer: 'Por un lado, es caro; por otro, es útil.',
            why: 'Классическая структура контраста: por un lado… por otro…'
          },
          {
            type: 'fill',
            prompt: 'Вставьте форму haber: No obstante, ___ otros problemas.',
            answers: ['hay'],
            hint: '«Есть» — форма hay.',
            why: 'No obstante, hay otros problemas — «однако есть другие проблемы».'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «С одной стороны…, с другой стороны…»',
            answers: ['Por un lado..., por otro lado...', 'Por un lado, por otro lado', 'Por un lado..., por otro...', 'Por un lado, por otro'],
            hint: 'Две связки.',
            why: 'Por un lado…, por otro lado… — стандартная пара.'
          },
          {
            type: 'choice',
            prompt: 'Какая связка подводит итог?',
            options: ['además', 'en definitiva', 'por ejemplo', 'asimismo'],
            answer: 1,
            why: 'En definitiva — «в итоге, в конечном счёте».'
          }
        ]
      },
      {
        id: 'falsos-amigos',
        icon: '🎭',
        title: 'Ложные друзья и идиомы',
        es: 'Falsos amigos y modismos',
        goal: 'Не попадаться в ловушки перевода и понимать живую речь.',
        minutes: 15,
        theory: [
          {
            title: 'Ложные друзья переводчика',
            html: `<table class="mini-table">
                <tr><th>Слово</th><th>Значение</th><th>Не путать с</th></tr>
                <tr><td><b>actual</b></td><td>текущий, нынешний</td><td>«актуальный» = relevante</td></tr>
                <tr><td><b>realizar</b></td><td>выполнять, осуществлять</td><td>«реализовать» = llevar a cabo</td></tr>
                <tr><td><b>constipado</b></td><td>простуженный</td><td>«констипация» — совсем другое</td></tr>
                <tr><td><b>embarazada</b></td><td>беременная</td><td>«embarrassed» = avergonzado</td></tr>
                <tr><td><b>éxito</b></td><td>успех</td><td>«exit» = salida</td></tr>
                <tr><td><b>asistir a</b></td><td>посещать</td><td>«assist» = ayudar</td></tr>
                <tr><td><b>contestar</b></td><td>отвечать</td><td>«contest» = concurso</td></tr>
                <tr><td><b>sopa</b></td><td>суп</td><td>«soap» = jabón</td></tr>
                <tr><td><b>copa</b></td><td>бокал, рюмка</td><td>«cup» = taza</td></tr>
                <tr><td><b>vaso</b></td><td>стакан</td><td>«vase» = jarrón</td></tr>
              </table>`,
            examples: [
              { es: 'La situación actual es difícil.', ru: 'Текущая ситуация сложная.' },
              { es: 'El proyecto fue un éxito.', ru: 'Проект был успешным.' },
              { es: 'Asistí a la conferencia.', ru: 'Я посетил конференцию.' }
            ]
          },
          {
            title: 'Идиомы, которые оживляют речь',
            html: `<ul>
                <li><b>Estar en las nubes</b> — витать в облаках;</li>
                <li><b>Costar un ojo de la cara</b> — стоить бешеных денег;</li>
                <li><b>Ponerse las botas</b> — наесться до отвала / разбогатеть;</li>
                <li><b>No tener pelos en la lengua</b> — говорить без обиняков;</li>
                <li><b>Ser pan comido</b> — быть проще простого;</li>
                <li><b>Estar hecho polvo</b> — быть без сил;</li>
                <li><b>Tomar el pelo</b> — разыгрывать, морочить голову.</li>
              </ul>
              <p>Регионально: в Испании <b>coger</b> — «брать», в Латинской Америке чаще <b>tomar</b>; <b>ordenador / computadora</b>, <b>coche / carro</b>.</p>`,
            examples: [
              { es: 'El examen fue pan comido.', ru: 'Экзамен был проще простого.' },
              { es: 'Me estás tomando el pelo.', ru: 'Ты меня разыгрываешь.' },
              { es: 'Después del viaje estoy hecho polvo.', ru: 'После поездки я без сил.' }
            ]
          }
        ],
        vocab: [
          { es: 'actual', ru: 'текущий, нынешний', pos: 'прил.' },
          { es: 'realizar', ru: 'выполнять', pos: 'глагол' },
          { es: 'constipado', ru: 'простуженный', pos: 'прил.' },
          { es: 'embarazada', ru: 'беременная', pos: 'прил.' },
          { es: 'éxito', ru: 'успех', pos: 'сущ., м. р.' },
          { es: 'asistir', ru: 'посещать', pos: 'глагол' },
          { es: 'contestar', ru: 'отвечать', pos: 'глагол' },
          { es: 'estar en las nubes', ru: 'витать в облаках', pos: 'идиома' },
          { es: 'costar un ojo de la cara', ru: 'стоить бешеных денег', pos: 'идиома' },
          { es: 'ser pan comido', ru: 'быть проще простого', pos: 'идиома' },
          { es: 'tomar el pelo', ru: 'разыгрывать', pos: 'идиома' },
          { es: 'estar hecho polvo', ru: 'быть без сил', pos: 'идиома' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: 'Что значит <b>actual</b>?',
            options: ['актуальный', 'текущий, нынешний', 'фактический', 'старый'],
            answer: 1,
            why: 'Actual = текущий. «Актуальный» чаще переводится как relevante.'
          },
          {
            type: 'fill',
            prompt: 'Дополните идиому: El examen fue pan ___ .',
            answers: ['comido'],
            hint: 'Причастие от comer.',
            why: 'Ser pan comido — «быть проще простого».'
          },
          {
            type: 'choice',
            prompt: 'Что значит <b>asistir a</b>?',
            options: ['помогать', 'посещать', 'настаивать', 'мешать'],
            answer: 1,
            why: 'Asistir a = посещать. «Помогать» — ayudar.'
          },
          {
            type: 'fill',
            prompt: 'Дополните фразу: Me estás ___ el pelo.',
            answers: ['tomando'],
            hint: 'Tomar в герундии.',
            why: 'Tomar el pelo — «морочить голову, разыгрывать».'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «Это стоит бешеных денег.»',
            answers: ['Cuesta un ojo de la cara', 'Cuesta un ojo de la cara.', 'Esto cuesta un ojo de la cara', 'Esto cuesta un ojo de la cara.'],
            hint: 'Идиома с «глазом» и «лицом».',
            why: 'Costar un ojo de la cara — буквально «стоить глаза с лица».'
          },
          {
            type: 'choice',
            prompt: 'Что значит <b>embarazada</b>?',
            options: ['смущённая', 'беременная', 'занятая', 'уставшая'],
            answer: 1,
            why: 'Embarazada — беременная. «Смущённый» — avergonzado.'
          }
        ]
      },
      {
        id: 'cultura',
        icon: '🌍',
        title: 'Культура и варианты',
        es: 'Cultura hispana',
        goal: 'Понимать различия Испании и Латинской Америки, традиции и регистры.',
        minutes: 14,
        theory: [
          {
            title: 'Испания и Латинская Америка',
            html: `<p>Испанский — официальный язык в 21 стране. Основные различия:</p>
              <ul>
                <li><b>vosotros / ustedes</b>: в Испании друзьям говорят vosotros, в Латинской Америке — ustedes;</li>
                <li><b>seseo</b>: в Латинской Америке z и c перед e/i произносят как «с», а не межзубно;</li>
                <li><b>voseo</b>: в Аргентине, Уругвае и некоторых других странах используют «vos» вместо «tú»;</li>
                <li>лексика: <b>ordenador / computadora</b>, <b>coche / carro</b>, <b>coger / tomar</b>;</li>
                <li>в Испании <b>vosotros</b>, но <b>ustedes</b> в формальном общении.</li>
              </ul>`,
            examples: [
              { es: '¿Vosotros venís a la fiesta?', ru: 'Вы придёте на праздник? (Испания)' },
              { es: '¿Ustedes vienen a la fiesta?', ru: 'Вы придёте на праздник? (Лат. Америка)' },
              { es: 'En México se dice «computadora».', ru: 'В Мексике говорят «computadora».' }
            ]
          },
          {
            title: 'Традиции и быт',
            html: `<p><b>La siesta</b> — послеобеденный отдых; <b>las tapas</b> — закуски к напитку; <b>la sobremesa</b> — разговор за столом после еды; <b>el flamenco</b> — музыка и танец Андалусии.</p>
              <p>Праздники: <b>Semana Santa</b> (Страстная неделя), <b>el Día de los Muertos</b> (1–2 ноября в Мексике), <b>la Tomatina</b>, <b>los Sanfermines</b>.</p>
              <p>В Испании едят поздно: обед около 14:00, ужин — 21:00–22:00. <b>Vale</b> — «ок» (Испания), <b>che</b> — обращение в Аргентине, <b>¡qué padre!</b> — «класс!» в Мексике.</p>`,
            examples: [
              { es: 'En España se cena tarde.', ru: 'В Испании ужинают поздно.' },
              { es: 'La sobremesa puede durar horas.', ru: 'Разговор за столом может длиться часами.' },
              { es: 'En México se celebra el Día de los Muertos.', ru: 'В Мексике празднуют День мёртвых.' }
            ]
          }
        ],
        vocab: [
          { es: 'la siesta', ru: 'послеобеденный отдых', pos: 'сущ., ж. р.' },
          { es: 'las tapas', ru: 'тапас, закуски', pos: 'сущ., ж. р., мн.' },
          { es: 'el flamenco', ru: 'фламенко', pos: 'сущ., м. р.' },
          { es: 'la corrida', ru: 'коррида', pos: 'сущ., ж. р.' },
          { es: 'el Día de los Muertos', ru: 'День мёртвых', pos: 'собств.' },
          { es: 'la Semana Santa', ru: 'Страстная неделя', pos: 'собств.' },
          { es: 'el mestizaje', ru: 'смешение культур', pos: 'сущ., м. р.' },
          { es: 'la sobremesa', ru: 'разговор после еды', pos: 'сущ., ж. р.' },
          { es: 'vale', ru: 'ок, хорошо', pos: 'разг.' },
          { es: 'che', ru: 'эй, друг (Аргентина)', pos: 'разг.' },
          { es: 'ustedes', ru: 'вы (мн.)', pos: 'местоимение' },
          { es: 'vos', ru: 'ты (Аргентина)', pos: 'местоимение' }
        ],
        exercises: [
          {
            type: 'choice',
            prompt: 'Что используют вместо <b>vosotros</b> в Латинской Америке?',
            options: ['tú', 'ustedes', 'vos', 'ellos'],
            answer: 1,
            why: 'В Латинской Америке форма ustedes используется и формально, и неформально.'
          },
          {
            type: 'choice',
            prompt: 'Что такое <b>seseo</b>?',
            options: ['Произношение z/c как «с»', 'Использование vos', 'Пропуск гласных', 'Ударение на последний слог'],
            answer: 0,
            why: 'Seseo — произношение z и c перед e/i как «s». Распространено в Латинской Америке.'
          },
          {
            type: 'fill',
            prompt: 'В Мексике вместо ordenador говорят ___ .',
            answers: ['computadora'],
            hint: 'Женский род, начинается на com-.',
            why: 'Computadora — компьютер (Лат. Америка).'
          },
          {
            type: 'order',
            prompt: 'Соберите предложение «В Испании ужинают поздно.»',
            words: ['En', 'España', 'se', 'cena', 'tarde.'],
            answer: 'En España se cena tarde.',
            why: 'Безличное se cena — «ужинают». Tarde — «поздно».'
          },
          {
            type: 'translate',
            prompt: 'Переведите: «В Испании обычно обедают около двух.»',
            answers: ['En España se suele comer sobre las dos', 'En España se suele comer sobre las dos.', 'En España normalmente se come a las dos', 'En España normalmente se come a las dos.'],
            hint: 'Soler + инфинитив или normalmente + presente.',
            why: 'En España se suele comer sobre las dos. Soler = «обычно делать».'
          },
          {
            type: 'choice',
            prompt: 'Что означает <b>vale</b> в Испании?',
            options: ['дорого', 'ок, хорошо', 'иди', 'пожалуйста'],
            answer: 1,
            why: 'Vale — универсальное разговорное «ок».'
          }
        ]
      }
    ]
  },
  {
    id: 'C1',
    name: 'Maestría',
    ru: 'Продвинутый',
    desc: 'Тонкая грамматика, стиль, связная речь и нюансы испанского.',
    color: '#1f7a8c',
    topics: []
  },
  {
    id: 'C2',
    name: 'Dominio pleno',
    ru: 'Владение',
    desc: 'Литературный и академический регистр, идиоматика и риторика.',
    color: '#9c3d54',
    topics: []
  }
];

/* Дополнительные темы подключаются файлами extratopics*.js. */
[typeof EXTRA_TOPICS !== 'undefined' ? EXTRA_TOPICS : null,
 typeof EXTRA_TOPICS_2 !== 'undefined' ? EXTRA_TOPICS_2 : null,
 typeof EXTRA_TOPICS_3 !== 'undefined' ? EXTRA_TOPICS_3 : null,
 typeof EXTRA_TOPICS_4 !== 'undefined' ? EXTRA_TOPICS_4 : null,
 typeof EXTRA_TOPICS_5 !== 'undefined' ? EXTRA_TOPICS_5 : null,
 typeof EXTRA_TOPICS_6 !== 'undefined' ? EXTRA_TOPICS_6 : null,
 typeof EXTRA_TOPICS_7 !== 'undefined' ? EXTRA_TOPICS_7 : null
].forEach(source => {
  if (!source) return;
  Object.keys(source).forEach(levelId => {
    const level = COURSE.find(item => item.id === levelId);
    if (level && Array.isArray(source[levelId])) {
      level.topics.push(...source[levelId]);
    }
  });
});

/* Дополнительные слова к существующим темам (порядковые, дни, позиции). */
if (typeof TOPIC_VOCAB_EXTENSIONS !== 'undefined') {
  Object.keys(TOPIC_VOCAB_EXTENSIONS).forEach(topicId => {
    const topic = COURSE.flatMap(level => level.topics).find(item => item.id === topicId);
    if (!topic) return;
    const keys = new Set(topic.vocab.map(word => String(word.es).toLowerCase()));
    TOPIC_VOCAB_EXTENSIONS[topicId].forEach(word => {
      const key = String(word.es).toLowerCase();
      if (keys.has(key)) return;
      keys.add(key);
      topic.vocab.push(word);
    });
  });
}

const LEVEL_META = {};
COURSE.forEach(level => {
  LEVEL_META[level.id] = level;
});

const ALL_TOPICS = [];
COURSE.forEach(level => {
  level.topics.forEach(topic => {
    ALL_TOPICS.push({
      ...topic,
      level: level.id,
      levelName: level.name,
      levelRu: level.ru,
      color: level.color
    });
  });
});

/* Словарь: один и тот же испанский термин хранится один раз.
   Тематические наборы из wordpacks.js расширяют его до 2000+ слов. */
const ALL_VOCAB = [];
const VOCAB_KEYS = new Set();

function registerVocab(entry) {
  const key = String(entry.es).toLowerCase();
  if (!key || VOCAB_KEYS.has(key)) return;
  VOCAB_KEYS.add(key);
  ALL_VOCAB.push({ ...entry, key });
}

ALL_TOPICS.forEach(topic => {
  topic.vocab.forEach(word => {
    registerVocab({
      ...word,
      topicId: topic.id,
      topicTitle: topic.title,
      level: topic.level
    });
  });
});

if (typeof WORD_PACKS !== 'undefined') {
  WORD_PACKS.forEach(pack => {
    pack.words.forEach(word => {
      registerVocab({
        es: word[0],
        ru: word[1],
        pos: word[2],
        level: pack.level,
        topicId: 'pack-' + pack.id,
        packId: pack.id,
        packTitle: pack.title,
        topicTitle: pack.title
      });
    });
  });
}
