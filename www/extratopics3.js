/* Третья волна тем — грамматический блок. Подключается перед content.js. */

const EXTRA_TOPICS_3 = {
  A0: [
    {
      id: 'pronombres-personales',
      icon: '🙋',
      title: 'Личные местоимения',
      es: 'Los pronombres personales',
      goal: 'Правильно использовать yo, tú, él/ella, nosotros и строить вопросы.',
      minutes: 12,
      theory: [
        {
          title: 'Кто действует',
          html: `<table class="mini-table">
              <tr><th>Лицо</th><th>Единственное</th><th>Множественное</th></tr>
              <tr><td>1-е</td><td>yo — я</td><td>nosotros / nosotras — мы</td></tr>
              <tr><td>2-е</td><td>tú — ты</td><td>vosotros / vosotras — вы (Испания)</td></tr>
              <tr><td>3-е</td><td>él — он, ella — она, usted — вы (вежл.)</td><td>ellos — они, ellas — они (ж.), ustedes — вы</td></tr>
            </table>
            <p>В испанском местоимение обычно <b>опускают</b>, потому что окончание глагола уже показывает лицо: <i>Hablo español.</i> Местоимение нужно для контраста или ясности: <i>Yo hablo español, ella habla ruso.</i></p>`,
          examples: [
            { es: 'Yo soy estudiante.', ru: 'Я студент.' },
            { es: 'Nosotros vivimos en Moscú.', ru: 'Мы живём в Москве.' },
            { es: 'Usted es muy amable.', ru: 'Вы очень любезны (вежливо).' }
          ]
        },
        {
          title: 'Порядок слов и вопросы',
          html: `<p>Базовый порядок: <b>подлежащее + глагол + дополнение</b>. Отрицание — <b>no</b> перед глаголом: <i>No hablo inglés.</i></p>
            <p>Вопрос можно задать интонацией: <i>¿Hablas español?</i> Или поставить глагол перед подлежащим: <i>¿Vive ella en Madrid?</i> Вопросительные слова: <b>dónde, cuándo, cómo, qué, quién, por qué</b>.</p>`,
          examples: [
            { es: '¿Tú eres de Rusia?', ru: 'Ты из России?' },
            { es: 'Ella no trabaja hoy.', ru: 'Она сегодня не работает.' },
            { es: '¿Dónde viven ellos?', ru: 'Где они живут?' }
          ]
        }
      ],
      vocab: [
        { es: 'yo', ru: 'я', pos: 'местоимение' },
        { es: 'tú', ru: 'ты', pos: 'местоимение' },
        { es: 'él', ru: 'он', pos: 'местоимение' },
        { es: 'ella', ru: 'она', pos: 'местоимение' },
        { es: 'usted', ru: 'вы (вежл.)', pos: 'местоимение' },
        { es: 'nosotros', ru: 'мы', pos: 'местоимение' },
        { es: 'vosotros', ru: 'вы (мн., Испания)', pos: 'местоимение' },
        { es: 'ellos', ru: 'они', pos: 'местоимение' },
        { es: 'ellas', ru: 'они (жен.)', pos: 'местоимение' },
        { es: 'ustedes', ru: 'вы (мн.)', pos: 'местоимение' },
        { es: 'el sujeto', ru: 'подлежащее', pos: 'сущ., м. р.' },
        { es: 'el verbo', ru: 'глагол', pos: 'сущ., м. р.' },
        { es: 'la oración', ru: 'предложение', pos: 'сущ., ж. р.' },
        { es: 'el pronombre', ru: 'местоимение', pos: 'сущ., м. р.' },
        { es: 'la pregunta', ru: 'вопрос', pos: 'сущ., ж. р.' },
        { es: 'la respuesta', ru: 'ответ', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте местоимение: ___ soy estudiante.',
          answers: ['Yo'],
          hint: '1-е лицо единственного числа.',
          why: 'Yo soy estudiante — «я студент».'
        },
        {
          type: 'choice',
          prompt: 'Ella ___ española.',
          options: ['soy', 'eres', 'es', 'somos'],
          answer: 2,
          why: 'Ella — 3-е лицо единственного числа: es.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Мы учим испанский.»',
          words: ['Nosotros', 'estudiamos', 'español.'],
          answer: 'Nosotros estudiamos español.',
          why: 'Nosotros + estudiamos — «мы учим».'
        },
        {
          type: 'choice',
          prompt: 'Выберите вежливое «вы» для незнакомого человека:',
          options: ['tú', 'vosotros', 'usted', 'ellos'],
          answer: 2,
          why: 'Usted — вежливое «вы» в единственном числе.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте отрицание: ___ hablo inglés.',
          answers: ['No'],
          hint: 'Отрицание перед глаголом.',
          why: 'No hablo inglés — «я не говорю по-английски».'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Они живут в Мадриде.»',
          answers: ['Ellos viven en Madrid', 'Ellos viven en Madrid.', 'Ellas viven en Madrid', 'Ellas viven en Madrid.'],
          hint: 'Vivir → viven.',
          why: 'Ellos / ellas viven en Madrid.'
        },
        {
          type: 'choice',
          prompt: 'Какое местоимение означает «мы»?',
          options: ['vosotros', 'nosotros', 'ellos', 'ustedes'],
          answer: 1,
          why: 'Nosotros / nosotras — мы.'
        },
        {
          type: 'order',
          prompt: 'Соберите вопрос «Где ты живёшь?»',
          words: ['¿Dónde', 'vives?'],
          answer: '¿Dónde vives?',
          why: 'Dónde + глагол; vives — форма tú.'
        }
      ]
    },
    {
      id: 'articulos-contracciones',
      icon: '🔗',
      title: 'Артикли и al / del',
      es: 'Artículos y contracciones',
      goal: 'Разобраться с el/la/los/las, un/una и формами al/del.',
      minutes: 12,
      theory: [
        {
          title: 'Определённый и неопределённый артикль',
          html: `<table class="mini-table">
              <tr><th></th><th>м. р. ед.</th><th>ж. р. ед.</th><th>м. р. мн.</th><th>ж. р. мн.</th></tr>
              <tr><td>определённый</td><td>el</td><td>la</td><td>los</td><td>las</td></tr>
              <tr><td>неопределённый</td><td>un</td><td>una</td><td>unos</td><td>unas</td></tr>
            </table>
            <p><b>El / la</b> — конкретный предмет: <i>el libro</i> (та самая книга). <b>Un / una</b> — один из многих: <i>un libro</i> (какая-то книга).</p>
            <p>Исключения: <b>el problema</b>, <b>el día</b>, <b>el mapa</b>, <b>la mano</b>.</p>`,
          examples: [
            { es: 'El libro está en la mesa.', ru: 'Книга на столе.' },
            { es: 'Hay un libro y una revista.', ru: 'Есть книга и журнал.' },
            { es: 'Los problemas son difíciles.', ru: 'Проблемы сложные.' }
          ]
        },
        {
          title: 'Слияние a + el и de + el',
          html: `<p>Предлоги <b>a</b> и <b>de</b> сливаются с определённым артиклем мужского рода единственного числа:</p>
            <p><b>a + el = al</b>: <i>Voy al cine.</i> <b>de + el = del</b>: <i>Vengo del mercado.</i></p>
            <p>С остальными артиклями слияния нет: <i>a la escuela</i>, <i>de la casa</i>, <i>a los parques</i>. С местоимением <b>él</b> слияния тоже нет: <i>Hablamos de él.</i></p>`,
          examples: [
            { es: 'Voy al cine.', ru: 'Я иду в кино.' },
            { es: 'Vengo del trabajo.', ru: 'Я иду с работы.' },
            { es: 'Vamos a la playa.', ru: 'Мы идём на пляж.' }
          ]
        }
      ],
      vocab: [
        { es: 'el artículo', ru: 'артикль', pos: 'сущ., м. р.' },
        { es: 'definido', ru: 'определённый', pos: 'прил.' },
        { es: 'indefinido', ru: 'неопределённый', pos: 'прил.' },
        { es: 'el libro', ru: 'книга', pos: 'сущ., м. р.' },
        { es: 'la mesa', ru: 'стол', pos: 'сущ., ж. р.' },
        { es: 'los libros', ru: 'книги', pos: 'сущ., мн.' },
        { es: 'las mesas', ru: 'столы', pos: 'сущ., мн.' },
        { es: 'un', ru: 'один, какой-то (м. р.)', pos: 'артикль' },
        { es: 'una', ru: 'одна, какая-то (ж. р.)', pos: 'артикль' },
        { es: 'unos', ru: 'несколько (м. р.)', pos: 'артикль' },
        { es: 'unas', ru: 'несколько (ж. р.)', pos: 'артикль' },
        { es: 'al', ru: 'в + определённый артикль', pos: 'слитная форма' },
        { es: 'del', ru: 'из + определённый артикль', pos: 'слитная форма' },
        { es: 'la escuela', ru: 'школа', pos: 'сущ., ж. р.' },
        { es: 'el mercado', ru: 'рынок', pos: 'сущ., м. р.' },
        { es: 'el cine', ru: 'кино', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте слитную форму: Voy ___ cine.',
          answers: ['al'],
          hint: 'a + el.',
          why: 'a + el = al: voy al cine.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слитную форму: Vengo ___ mercado.',
          answers: ['del'],
          hint: 'de + el.',
          why: 'de + el = del: vengo del mercado.'
        },
        {
          type: 'choice',
          prompt: 'Выберите артикль: ___ problema',
          options: ['la', 'el', 'una', 'las'],
          answer: 1,
          why: 'Problema — исключение мужского рода: el problema.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте артикль: ___ casa es grande.',
          answers: ['La'],
          hint: 'Casa — женский род.',
          why: 'La casa es grande.'
        },
        {
          type: 'choice',
          prompt: 'Выберите правильный вариант: ___ mesa',
          options: ['un', 'una', 'unos', 'el'],
          answer: 1,
          why: 'Mesa — женский род: una mesa.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Я иду в школу.»',
          words: ['Voy', 'a', 'la', 'escuela.'],
          answer: 'Voy a la escuela.',
          why: 'С a la слияния нет: a la escuela.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я иду на пляж.»',
          answers: ['Voy a la playa', 'Voy a la playa.'],
          hint: 'ir a + la playa.',
          why: 'Voy a la playa — без слияния, так как playa женского рода.'
        },
        {
          type: 'choice',
          prompt: 'Какая форма верна?',
          options: ['a el cine', 'al cine', 'a la cine', 'del cine'],
          answer: 1,
          why: 'a + el = al; «в кино» — al cine.'
        }
      ]
    },
    {
      id: 'preposiciones-basicas',
      icon: '🧷',
      title: 'Базовые предлоги',
      es: 'Las preposiciones básicas',
      goal: 'Использовать a, de, en, con, sin, para, por и не путать их.',
      minutes: 13,
      theory: [
        {
          title: 'Где, куда, откуда',
          html: `<ul>
              <li><b>a</b> — направление «в, к»: <i>Voy a Madrid.</i></li>
              <li><b>en</b> — место «в, на»: <i>Vivo en Madrid.</i></li>
              <li><b>de</b> — происхождение «из, от»: <i>Soy de Rusia.</i></li>
              <li><b>desde</b> — «с, от» (начало): <i>Desde aquí.</i></li>
              <li><b>hasta</b> — «до»: <i>Hasta mañana.</i></li>
            </ul>
            <p>Запомните: <b>ir a</b> + место, <b>estar en</b> + место, <b>ser de</b> + происхождение.</p>`,
          examples: [
            { es: 'Voy a la Universidad.', ru: 'Я иду в университет.' },
            { es: 'Estoy en casa.', ru: 'Я дома.' },
            { es: 'Soy de Rusia.', ru: 'Я из России.' }
          ]
        },
        {
          title: 'С кем, без чего, для кого',
          html: `<ul>
              <li><b>con</b> — с: <i>Café con leche.</i></li>
              <li><b>sin</b> — без: <i>Sin azúcar.</i></li>
              <li><b>para</b> — для, чтобы: <i>Este regalo es para ti.</i></li>
              <li><b>por</b> — по, через, из-за: <i>Paseamos por el parque.</i></li>
              <li><b>entre</b> — между, <b>sobre</b> — на, о, <b>bajo</b> — под.</li>
            </ul>
            <p>Слияния: <b>a + el = al</b>, <b>de + el = del</b>.</p>`,
          examples: [
            { es: 'Un café con leche, por favor.', ru: 'Кофе с молоком, пожалуйста.' },
            { es: 'No puedo vivir sin música.', ru: 'Я не могу жить без музыки.' },
            { es: 'El libro está sobre la mesa.', ru: 'Книга на столе.' }
          ]
        }
      ],
      vocab: [
        { es: 'a', ru: 'в, к', pos: 'предлог' },
        { es: 'de', ru: 'из, от', pos: 'предлог' },
        { es: 'en', ru: 'в, на', pos: 'предлог' },
        { es: 'con', ru: 'с', pos: 'предлог' },
        { es: 'sin', ru: 'без', pos: 'предлог' },
        { es: 'para', ru: 'для, чтобы', pos: 'предлог' },
        { es: 'por', ru: 'по, через, из-за', pos: 'предлог' },
        { es: 'entre', ru: 'между', pos: 'предлог' },
        { es: 'hasta', ru: 'до', pos: 'предлог' },
        { es: 'desde', ru: 'с, от', pos: 'предлог' },
        { es: 'sobre', ru: 'на, о', pos: 'предлог' },
        { es: 'bajo', ru: 'под', pos: 'предлог' },
        { es: 'la casa', ru: 'дом', pos: 'сущ., ж. р.' },
        { es: 'el trabajo', ru: 'работа', pos: 'сущ., м. р.' },
        { es: 'el parque', ru: 'парк', pos: 'сущ., м. р.' },
        { es: 'el amigo', ru: 'друг', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Voy ___ Madrid.',
          answers: ['a'],
          hint: 'Направление.',
          why: 'Ir a Madrid — ехать в Мадрид.'
        },
        {
          type: 'choice',
          prompt: 'Vivo ___ Moscú.',
          options: ['a', 'en', 'de', 'con'],
          answer: 1,
          why: 'Место → en: vivo en Moscú.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Café ___ leche.',
          answers: ['con'],
          hint: '«С» молоком.',
          why: 'Café con leche — кофе с молоком.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>sin</b>?',
          options: ['с', 'без', 'для', 'под'],
          answer: 1,
          why: 'Sin — без: sin azúcar — без сахара.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Книга на столе.»',
          words: ['El', 'libro', 'está', 'sobre', 'la', 'mesa.'],
          answer: 'El libro está sobre la mesa.',
          why: 'Sobre — на, поверх.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я еду с другом.»',
          answers: ['Viajo con un amigo', 'Viajo con un amigo.', 'Voy con un amigo', 'Voy con un amigo.'],
          hint: 'con + amigo.',
          why: 'Viajo / voy con un amigo.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слитную форму: de + el = ___',
          answers: ['del'],
          hint: 'Одна форма.',
          why: 'De + el = del.'
        },
        {
          type: 'choice',
          prompt: 'Выберите правильный предлог: Este regalo es ___ ti.',
          options: ['para', 'por', 'en', 'sin'],
          answer: 0,
          why: 'Para ti — «для тебя».'
        }
      ]
    },
    {
      id: 'demostrativos',
      icon: '👉',
      title: 'Указательные местоимения',
      es: 'Los demostrativos',
      goal: 'Сказать «этот», «тот» и «вон тот», согласуя форму.',
      minutes: 12,
      theory: [
        {
          title: 'Три степени удалённости',
          html: `<table class="mini-table">
              <tr><th></th><th>близко</th><th>чуть дальше</th><th>далеко</th></tr>
              <tr><td>м. р. ед.</td><td>este</td><td>ese</td><td>aquel</td></tr>
              <tr><td>ж. р. ед.</td><td>esta</td><td>esa</td><td>aquella</td></tr>
              <tr><td>м. р. мн.</td><td>estos</td><td>esos</td><td>aquellos</td></tr>
              <tr><td>ж. р. мн.</td><td>estas</td><td>esas</td><td>aquellas</td></tr>
            </table>
            <p>Наречия места: <b>aquí</b> (здесь), <b>ahí</b> (там рядом), <b>allí</b> (там далеко).</p>`,
          examples: [
            { es: 'Este libro es mío.', ru: 'Эта книга моя.' },
            { es: 'Esa casa es bonita.', ru: 'Тот дом красивый.' },
            { es: 'Aquellos árboles son altos.', ru: 'Те деревья высокие.' }
          ]
        },
        {
          title: 'Средний род: esto, eso, aquello',
          html: `<p>Формы <b>esto, eso, aquello</b> не согласуются с существительным и обозначают «это / то» в целом:</p>
            <p><i>¿Qué es esto?</i> — Что это? <i>Eso es importante.</i> — Это важно.</p>
            <p>Указательные местоимения могут заменять существительное: <i>Prefiero este.</i> — Я предпочитаю этот.</p>`,
          examples: [
            { es: '¿Qué es esto?', ru: 'Что это?' },
            { es: 'Eso no es verdad.', ru: 'Это неправда.' },
            { es: 'Prefiero estos zapatos.', ru: 'Я предпочитаю эти туфли.' }
          ]
        }
      ],
      vocab: [
        { es: 'este', ru: 'этот', pos: 'указат.' },
        { es: 'esta', ru: 'эта', pos: 'указат.' },
        { es: 'estos', ru: 'эти (м. р.)', pos: 'указат.' },
        { es: 'estas', ru: 'эти (ж. р.)', pos: 'указат.' },
        { es: 'ese', ru: 'тот', pos: 'указат.' },
        { es: 'esa', ru: 'та', pos: 'указат.' },
        { es: 'esos', ru: 'те (м. р.)', pos: 'указат.' },
        { es: 'esas', ru: 'те (ж. р.)', pos: 'указат.' },
        { es: 'aquel', ru: 'тот (далеко)', pos: 'указат.' },
        { es: 'aquella', ru: 'та (далеко)', pos: 'указат.' },
        { es: 'aquellos', ru: 'те (далеко, м. р.)', pos: 'указат.' },
        { es: 'aquellas', ru: 'те (далеко, ж. р.)', pos: 'указат.' },
        { es: 'esto', ru: 'это (нейтр.)', pos: 'указат.' },
        { es: 'eso', ru: 'то (нейтр.)', pos: 'указат.' },
        { es: 'aquello', ru: 'то далёкое (нейтр.)', pos: 'указат.' },
        { es: 'aquí', ru: 'здесь', pos: 'наречие' },
        { es: 'ahí', ru: 'там (рядом)', pos: 'наречие' },
        { es: 'allí', ru: 'там (далеко)', pos: 'наречие' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Выберите форму: ___ libro es interesante.',
          options: ['Este', 'Esta', 'Estos', 'Estas'],
          answer: 0,
          why: 'Libro — мужской род единственного числа: este libro.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: ___ casa es grande. (эта)',
          answers: ['Esta'],
          hint: 'Casa — женский род.',
          why: 'Esta casa es grande.'
        },
        {
          type: 'choice',
          prompt: 'Какая форма означает «те (далеко, м. р. мн.)»?',
          options: ['esos', 'estos', 'aquellos', 'aquellas'],
          answer: 2,
          why: 'Aquellos — те вон там, мужской род, множественное число.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Эта рубашка красивая.»',
          words: ['Esta', 'camisa', 'es', 'bonita.'],
          answer: 'Esta camisa es bonita.',
          why: 'Camisa — женский род: esta camisa.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Тот дом далеко.»',
          answers: ['Aquella casa está lejos', 'Aquella casa está lejos.', 'Esa casa está lejos', 'Esa casa está lejos.'],
          hint: 'Дом — casa (ж. р.).',
          why: 'Aquella / esa casa está lejos.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: ___ zapatos son nuevos. (эти)',
          answers: ['Estos'],
          hint: 'Zapatos — мужской род, мн. ч.',
          why: 'Estos zapatos son nuevos.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>eso</b>?',
          options: ['это (нейтр.)', 'тот дом', 'здесь', 'далеко'],
          answer: 0,
          why: 'Eso — «то / это» в общем смысле, без согласования.'
        },
        {
          type: 'choice',
          prompt: 'Какое наречие означает «здесь»?',
          options: ['allí', 'ahí', 'aquí', 'lejos'],
          answer: 2,
          why: 'Aquí — здесь. Allí — там далеко.'
        }
      ]
    }
  ],
  A1: [
    {
      id: 'perifrasis',
      icon: '🧩',
      title: 'Конструкции с инфинитивом',
      es: 'Las perífrasis verbales',
      goal: 'Выражать будущее, обязанность, начало и конец действия.',
      minutes: 14,
      theory: [
        {
          title: 'Планы и обязанности',
          html: `<ul>
              <li><b>ir a + инфинитив</b> — ближайшее будущее: <i>Voy a estudiar.</i></li>
              <li><b>tener que + инфинитив</b> — личная обязанность: <i>Tengo que trabajar.</i></li>
              <li><b>deber + инфинитив</b> — моральный долг: <i>Debes descansar.</i></li>
              <li><b>hay que + инфинитив</b> — общая необходимость: <i>Hay que reciclar.</i></li>
            </ul>
            <p>После всех конструкций глагол стоит в <b>инфинитиве</b>, он не спрягается.</p>`,
          examples: [
            { es: 'Voy a llamar a mi madre.', ru: 'Я собираюсь позвонить маме.' },
            { es: 'Tengo que terminar el trabajo.', ru: 'Мне нужно закончить работу.' },
            { es: 'Hay que beber agua.', ru: 'Нужно пить воду.' }
          ]
        },
        {
          title: 'Начало, конец и привычка',
          html: `<ul>
              <li><b>empezar a</b> + инф. — начать: <i>Empezó a llover.</i></li>
              <li><b>terminar de</b> + инф. — закончить: <i>Terminé de comer.</i></li>
              <li><b>volver a</b> + инф. — снова: <i>Volvió a llamar.</i></li>
              <li><b>acabar de</b> + инф. — только что: <i>Acabo de llegar.</i></li>
              <li><b>soler</b> + инф. — обычно: <i>Suelo desayunar temprano.</i></li>
            </ul>`,
          examples: [
            { es: 'Acabo de terminar la tarea.', ru: 'Я только что закончил задание.' },
            { es: 'Suelo caminar por la mañana.', ru: 'Обычно я гуляю утром.' },
            { es: 'Volvemos a estudiar juntos.', ru: 'Мы снова учимся вместе.' }
          ]
        }
      ],
      vocab: [
        { es: 'ir a', ru: 'собираться (что-то делать)', pos: 'конструкция' },
        { es: 'tener que', ru: 'быть должным', pos: 'конструкция' },
        { es: 'deber', ru: 'быть должным (морально)', pos: 'глагол' },
        { es: 'hay que', ru: 'нужно, надо', pos: 'конструкция' },
        { es: 'querer', ru: 'хотеть', pos: 'глагол' },
        { es: 'poder', ru: 'мочь', pos: 'глагол' },
        { es: 'empezar a', ru: 'начинать', pos: 'конструкция' },
        { es: 'terminar de', ru: 'заканчивать', pos: 'конструкция' },
        { es: 'volver a', ru: 'снова (делать)', pos: 'конструкция' },
        { es: 'soler', ru: 'обычно (делать)', pos: 'глагол' },
        { es: 'acabar de', ru: 'только что (сделать)', pos: 'конструкция' },
        { es: 'estar a punto de', ru: 'вот-вот (сделать)', pos: 'конструкция' },
        { es: 'la perífrasis', ru: 'конструкция', pos: 'сущ., ж. р.' },
        { es: 'el infinitivo', ru: 'инфинитив', pos: 'сущ., м. р.' },
        { es: 'la obligación', ru: 'обязанность', pos: 'сущ., ж. р.' },
        { es: 'el futuro', ru: 'будущее', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Voy ___ estudiar.',
          answers: ['a'],
          hint: 'Ir a + инфинитив.',
          why: 'Voy a estudiar — я собираюсь учиться.'
        },
        {
          type: 'choice',
          prompt: 'Tengo ___ trabajar hoy.',
          options: ['que', 'de', 'a', 'en'],
          answer: 0,
          why: 'Tener que + инфинитив — быть должным.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Hay ___ reciclar más.',
          answers: ['que'],
          hint: 'Общая необходимость.',
          why: 'Hay que reciclar — нужно перерабатывать.'
        },
        {
          type: 'choice',
          prompt: 'Acabo ___ llegar a casa.',
          options: ['de', 'a', 'que', 'en'],
          answer: 0,
          why: 'Acabar de + инфинитив — только что сделать.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Мне нужно закончить работу.»',
          words: ['Tengo', 'que', 'terminar', 'el', 'trabajo.'],
          answer: 'Tengo que terminar el trabajo.',
          why: 'Tener que + инфинитив terminar.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Мне нужно учиться.»',
          answers: ['Tengo que estudiar', 'Tengo que estudiar.', 'Debo estudiar', 'Debo estudiar.'],
          hint: 'Tener que / deber + инфинитив.',
          why: 'Tengo que estudiar / debo estudiar.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>soler</b> + инфинитив?',
          options: ['начинать', 'обычно делать', 'заканчивать', 'мочь'],
          answer: 1,
          why: 'Soler + инфинитив — иметь привычку: suelo desayunar.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Volvemos ___ leer el texto.',
          answers: ['a'],
          hint: 'Volver a + инфинитив.',
          why: 'Volver a leer — снова читать.'
        }
      ]
    },
    {
      id: 'comparativos',
      icon: '⚖️',
      title: 'Сравнения и превосходная степень',
      es: 'Comparativos y superlativos',
      goal: 'Сравнивать предметы и людей, называть самый лучший вариант.',
      minutes: 13,
      theory: [
        {
          title: 'Сравнительная степень',
          html: `<ul>
              <li><b>más + прилагательное + que</b> — более … чем: <i>Madrid es más grande que Toledo.</i></li>
              <li><b>menos + прилагательное + que</b> — менее … чем: <i>Es menos caro que el otro.</i></li>
              <li><b>tan + прилагательное + como</b> — такой же … как: <i>Es tan alto como su padre.</i></li>
            </ul>
            <p>С существительными: <b>más / menos + существительное + que</b>; <b>tanto/a/os/as + существительное + como</b>.</p>
            <p>Неправильные: <b>mejor</b> (лучше), <b>peor</b> (хуже), <b>mayor</b> (старше), <b>menor</b> (младше).</p>`,
          examples: [
            { es: 'Este libro es más interesante que ese.', ru: 'Эта книга интереснее той.' },
            { es: 'Ella es tan simpática como su hermana.', ru: 'Она такая же милая, как её сестра.' },
            { es: 'Mi coche es mejor que el tuyo.', ru: 'Моя машина лучше твоей.' }
          ]
        },
        {
          title: 'Превосходная степень',
          html: `<p><b>el / la / los / las + más + прилагательное</b> — самый …: <i>Es el mejor restaurante de la ciudad.</i></p>
            <p>«В» для превосходной степени — <b>de</b>: <i>el más alto de la clase</i>. Неправильные сохраняются: <i>el mejor</i>, <i>el peor</i>, <i>el mayor</i>.</p>`,
          examples: [
            { es: 'Es la ciudad más bonita del país.', ru: 'Это самый красивый город в стране.' },
            { es: 'Es el peor día de mi vida.', ru: 'Это худший день в моей жизни.' },
            { es: 'Son los mejores estudiantes de la clase.', ru: 'Они лучшие студенты в классе.' }
          ]
        }
      ],
      vocab: [
        { es: 'más', ru: 'более, больше', pos: 'наречие' },
        { es: 'menos', ru: 'менее, меньше', pos: 'наречие' },
        { es: 'tan', ru: 'такой (же)', pos: 'наречие' },
        { es: 'tanto', ru: 'столько', pos: 'наречие' },
        { es: 'como', ru: 'как', pos: 'союз' },
        { es: 'que', ru: 'чем', pos: 'союз' },
        { es: 'mejor', ru: 'лучше', pos: 'прил./наречие' },
        { es: 'peor', ru: 'хуже', pos: 'прил./наречие' },
        { es: 'mayor', ru: 'старше, больше', pos: 'прил.' },
        { es: 'menor', ru: 'младше, меньше', pos: 'прил.' },
        { es: 'el más', ru: 'самый', pos: 'выражение' },
        { es: 'el menos', ru: 'наименее', pos: 'выражение' },
        { es: 'el mejor', ru: 'лучший', pos: 'выражение' },
        { es: 'el peor', ru: 'худший', pos: 'выражение' },
        { es: 'la diferencia', ru: 'разница', pos: 'сущ., ж. р.' },
        { es: 'la comparación', ru: 'сравнение', pos: 'сущ., ж. р.' },
        { es: 'el superlativo', ru: 'превосходная степень', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте слово: Madrid es ___ grande que Toledo.',
          answers: ['más'],
          hint: '«Более большой».',
          why: 'Más grande que — больше, чем.'
        },
        {
          type: 'choice',
          prompt: 'Ella es ___ alta como su madre.',
          options: ['más', 'tan', 'menos', 'que'],
          answer: 1,
          why: 'Tan alta como — такая же высокая, как.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Es el ___ libro de la biblioteca. (лучший)',
          answers: ['mejor'],
          hint: 'Неправильная форма.',
          why: 'El mejor libro — лучшая книга.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Эта машина дороже той.»',
          words: ['Este', 'coche', 'es', 'más', 'caro', 'que', 'ese.'],
          answer: 'Este coche es más caro que ese.',
          why: 'Más caro que — дороже, чем.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Она выше меня.»',
          answers: ['Ella es más alta que yo', 'Ella es más alta que yo.', 'Es más alta que yo', 'Es más alta que yo.'],
          hint: 'más alta que…',
          why: 'Ella es más alta que yo.'
        },
        {
          type: 'choice',
          prompt: 'Выберите «менее»:',
          options: ['más', 'menos', 'tan', 'tanto'],
          answer: 1,
          why: 'Menos — менее, меньше.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Es el ___ rápido de todos. (самый)',
          answers: ['más'],
          hint: 'Превосходная степень: el + …',
          why: 'El más rápido — самый быстрый.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>peor</b>?',
          options: ['лучше', 'хуже', 'больше', 'меньше'],
          answer: 1,
          why: 'Peor — хуже. Mejor — лучше.'
        }
      ]
    },
    {
      id: 'adverbios-cantidad',
      icon: '📏',
      title: 'Muy, mucho, poco',
      es: 'Adverbios de cantidad',
      goal: 'Не путать muy и mucho и правильно говорить о количестве.',
      minutes: 12,
      theory: [
        {
          title: 'Muy или mucho?',
          html: `<p><b>Muy</b> стоит перед <b>прилагательным или наречием</b>: <i>muy alto</i>, <i>muy bien</i>. Форма не меняется.</p>
            <p><b>Mucho</b> стоит после <b>глагола</b> или перед <b>существительным</b> и согласуется с ним: <i>Trabajo mucho.</i> <i>Muchos libros.</i></p>
            <p>Сравните: <i>Es muy caro</i> (очень дорогой) / <i>Cuesta mucho</i> (стоит много).</p>`,
          examples: [
            { es: 'Es muy interesante.', ru: 'Это очень интересно.' },
            { es: 'Tengo muchos amigos.', ru: 'У меня много друзей.' },
            { es: 'Estudio mucho.', ru: 'Я много учусь.' }
          ]
        },
        {
          title: 'Poco, bastante, demasiado',
          html: `<ul>
              <li><b>poco / poca / pocos / pocas</b> — мало: <i>poco tiempo</i>.</li>
              <li><b>bastante</b> — достаточно: <i>bastante difícil</i>.</li>
              <li><b>demasiado / demasiada / demasiados / demasiadas</b> — слишком: <i>demasiado caro</i>.</li>
              <li><b>un poco de</b> + сущ. — немного: <i>un poco de agua</i>.</li>
              <li><b>tan / tanto</b> — такой / столько: <i>tan alto</i>, <i>tanto trabajo</i>.</li>
            </ul>`,
          examples: [
            { es: 'Tengo poco tiempo.', ru: 'У меня мало времени.' },
            { es: 'Es demasiado caro.', ru: 'Это слишком дорого.' },
            { es: 'Quiero un poco de agua.', ru: 'Я хочу немного воды.' }
          ]
        }
      ],
      vocab: [
        { es: 'muy', ru: 'очень', pos: 'наречие' },
        { es: 'mucho', ru: 'много', pos: 'наречие' },
        { es: 'mucha', ru: 'много (ж. р.)', pos: 'наречие' },
        { es: 'muchos', ru: 'много (м. р. мн.)', pos: 'наречие' },
        { es: 'muchas', ru: 'много (ж. р. мн.)', pos: 'наречие' },
        { es: 'poco', ru: 'мало', pos: 'наречие' },
        { es: 'poca', ru: 'мало (ж. р.)', pos: 'наречие' },
        { es: 'pocos', ru: 'мало (м. р. мн.)', pos: 'наречие' },
        { es: 'pocas', ru: 'мало (ж. р. мн.)', pos: 'наречие' },
        { es: 'bastante', ru: 'достаточно', pos: 'наречие' },
        { es: 'demasiado', ru: 'слишком', pos: 'наречие' },
        { es: 'demasiada', ru: 'слишком (ж. р.)', pos: 'наречие' },
        { es: 'tan', ru: 'такой', pos: 'наречие' },
        { es: 'tanto', ru: 'столько', pos: 'наречие' },
        { es: 'un poco', ru: 'немного', pos: 'выражение' },
        { es: 'nada', ru: 'ничего', pos: 'наречие' },
        { es: 'casi', ru: 'почти', pos: 'наречие' },
        { es: 'suficiente', ru: 'достаточно', pos: 'прил.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Es ___ alto.',
          options: ['muy', 'mucho', 'muchos', 'poco'],
          answer: 0,
          why: 'Перед прилагательным → muy: muy alto.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Tengo ___ libros. (много)',
          answers: ['muchos'],
          hint: 'Libros — мужской род, мн. ч.',
          why: 'Muchos libros — много книг.'
        },
        {
          type: 'choice',
          prompt: 'Trabajo ___ .',
          options: ['muy', 'mucho', 'mucha', 'tan'],
          answer: 1,
          why: 'После глагола → mucho: trabajo mucho.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Hay ___ agua. (много)',
          answers: ['mucha'],
          hint: 'Agua — женский род.',
          why: 'Mucha agua — много воды.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Это слишком дорого.»',
          words: ['Es', 'demasiado', 'caro.'],
          answer: 'Es demasiado caro.',
          why: 'Demasiado + прилагательное.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «У меня мало времени.»',
          answers: ['Tengo poco tiempo', 'Tengo poco tiempo.'],
          hint: 'Poco + tiempo.',
          why: 'Tengo poco tiempo.'
        },
        {
          type: 'choice',
          prompt: 'Выберите «такой» перед прилагательным:',
          options: ['tanto', 'tan', 'muy', 'mucho'],
          answer: 1,
          why: 'Tan + прилагательное: tan difícil.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Quiero un poco ___ agua.',
          answers: ['de'],
          hint: 'Un poco + …',
          why: 'Un poco de agua — немного воды.'
        }
      ]
    },
    {
      id: 'reflexivos',
      icon: '🪞',
      title: 'Возвратные глаголы',
      es: 'Los verbos reflexivos',
      goal: 'Понять me/te/se/nos и рассказать о ежедневных действиях.',
      minutes: 13,
      theory: [
        {
          title: 'Частицы и спряжение',
          html: `<p>Возвратные глаголы показывают, что действие направлено на самого говорящего. Частицы: <b>me, te, se, nos, os, se</b>.</p>
            <p><i>levantarse</i>: me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan.</p>
            <p>Частица стоит <b>перед</b> спряжённым глаголом: <i>Me ducho.</i> С инфинитивом может прикрепляться: <i>Quiero ducharme.</i></p>`,
          examples: [
            { es: 'Me levanto a las siete.', ru: 'Я встаю в семь.' },
            { es: 'Ella se viste rápidamente.', ru: 'Она быстро одевается.' },
            { es: 'Quiero acostarme temprano.', ru: 'Я хочу рано лечь.' }
          ]
        },
        {
          title: 'Смысл меняется',
          html: `<p>Некоторые глаголы без частицы значат одно, с частицей — другое:</p>
            <ul>
              <li><b>ir</b> — идти / <b>irse</b> — уходить;</li>
              <li><b>quedar</b> — оставаться / <b>quedarse</b> — остаться где-то;</li>
              <li><b>poner</b> — класть / <b>ponerse</b> — надевать;</li>
              <li><b>llamar</b> — звать / <b>llamarse</b> — называться.</li>
            </ul>
            <p>Взаимное действие: <i>Se quieren.</i> — Они любят друг друга.</p>`,
          examples: [
            { es: 'Me voy ahora.', ru: 'Я ухожу сейчас.' },
            { es: 'Me pongo el abrigo.', ru: 'Я надеваю пальто.' },
            { es: 'Se llaman Ana y Luis.', ru: 'Их зовут Ана и Луис.' }
          ]
        }
      ],
      vocab: [
        { es: 'me', ru: 'меня, мне (возвр.)', pos: 'местоимение' },
        { es: 'te', ru: 'тебя, тебе (возвр.)', pos: 'местоимение' },
        { es: 'se', ru: 'себя, себе (возвр.)', pos: 'местоимение' },
        { es: 'nos', ru: 'нас, нам (возвр.)', pos: 'местоимение' },
        { es: 'os', ru: 'вас (возвр.)', pos: 'местоимение' },
        { es: 'levantarse', ru: 'вставать', pos: 'возвратный' },
        { es: 'ducharse', ru: 'принимать душ', pos: 'возвратный' },
        { es: 'vestirse', ru: 'одеваться', pos: 'возвратный' },
        { es: 'acostarse', ru: 'ложиться спать', pos: 'возвратный' },
        { es: 'despertarse', ru: 'просыпаться', pos: 'возвратный' },
        { es: 'sentirse', ru: 'чувствовать себя', pos: 'возвратный' },
        { es: 'llamarse', ru: 'называться', pos: 'возвратный' },
        { es: 'quedarse', ru: 'оставаться', pos: 'возвратный' },
        { es: 'irse', ru: 'уходить', pos: 'возвратный' },
        { es: 'ponerse', ru: 'надевать', pos: 'возвратный' },
        { es: 'quitarse', ru: 'снимать', pos: 'возвратный' },
        { es: 'el pronombre reflexivo', ru: 'возвратное местоимение', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте частицу: Yo ___ levanto a las siete.',
          answers: ['me'],
          hint: '1-е лицо.',
          why: 'Me levanto — я встаю.'
        },
        {
          type: 'choice',
          prompt: 'Ella ___ ducha por la mañana.',
          options: ['me', 'te', 'se', 'nos'],
          answer: 2,
          why: 'Ella → se ducha.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте частицу: Nosotros ___ acostamos tarde.',
          answers: ['nos'],
          hint: '1-е лицо мн. ч.',
          why: 'Nos acostamos — мы ложимся.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Я одеваюсь утром.»',
          words: ['Me', 'visto', 'por', 'la', 'mañana.'],
          answer: 'Me visto por la mañana.',
          why: 'Vestirse → me visto.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Они просыпаются рано.»',
          answers: ['Se despiertan temprano', 'Se despiertan temprano.', 'Ellos se despiertan temprano', 'Ellos se despiertan temprano.'],
          hint: 'Despertarse, ellos.',
          why: 'Se despiertan temprano.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>irse</b>?',
          options: ['идти', 'уходить', 'приходить', 'оставаться'],
          answer: 1,
          why: 'Ir — идти, irse — уходить.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте частицу: ¿Cómo ___ llamas?',
          answers: ['te'],
          hint: 'Вопрос к tú.',
          why: '¿Cómo te llamas? — как тебя зовут?'
        },
        {
          type: 'choice',
          prompt: 'Какая фраза означает «Они любят друг друга»?',
          options: ['Se quieren.', 'Me quieren.', 'Te quieren.', 'Nos quieren.'],
          answer: 0,
          why: 'Se quieren — взаимное действие: они любят друг друга.'
        }
      ]
    }
  ],
  A2: [
    {
      id: 'perfecto-indefinido',
      icon: '⏱️',
      title: 'Perfecto vs indefinido',
      es: 'Perfecto o indefinido',
      goal: 'Выбирать между «he hecho» и «hice» по маркерам времени.',
      minutes: 15,
      theory: [
        {
          title: 'Когда perfecto',
          html: `<p><b>Pretérito perfecto</b> (he + participio) — действие в <b>незавершённом</b> периоде или опыт:</p>
            <ul>
              <li><b>hoy, esta mañana, esta semana, este año</b>;</li>
              <li><b>ya, todavía no, alguna vez, nunca, últimamente</b>;</li>
              <li>результат важен сейчас: <i>He perdido las llaves.</i></li>
            </ul>`,
          examples: [
            { es: 'Hoy he trabajado mucho.', ru: 'Сегодня я много работал.' },
            { es: '¿Has estado alguna vez en España?', ru: 'Ты когда-нибудь был в Испании?' },
            { es: 'Todavía no he terminado.', ru: 'Я ещё не закончил.' }
          ]
        },
        {
          title: 'Когда indefinido',
          html: `<p><b>Pretérito indefinido</b> (hablé, comí, viví) — <b>завершённое</b> действие в конкретный момент прошлого:</p>
            <ul>
              <li><b>ayer, anoche, la semana pasada, el año pasado</b>;</li>
              <li><b>en 2020, hace dos años, el lunes</b>;</li>
              <li>последовательность событий: <i>Llegué, cené y me acosté.</i></li>
            </ul>
            <p>В Испании сегодняшние события чаще в perfecto, в Латинской Америке — в indefinido.</p>`,
          examples: [
            { es: 'Ayer fui al cine.', ru: 'Вчера я ходил в кино.' },
            { es: 'La semana pasada visitamos el museo.', ru: 'На прошлой неделе мы посетили музей.' },
            { es: 'Anoche dormí mal.', ru: 'Вчера вечером я плохо спал.' }
          ]
        }
      ],
      vocab: [
        { es: 'hoy', ru: 'сегодня', pos: 'наречие' },
        { es: 'esta mañana', ru: 'сегодня утром', pos: 'выражение' },
        { es: 'esta semana', ru: 'на этой неделе', pos: 'выражение' },
        { es: 'ya', ru: 'уже', pos: 'наречие' },
        { es: 'todavía no', ru: 'ещё не', pos: 'выражение' },
        { es: 'alguna vez', ru: 'когда-нибудь', pos: 'выражение' },
        { es: 'nunca', ru: 'никогда', pos: 'наречие' },
        { es: 'ayer', ru: 'вчера', pos: 'наречие' },
        { es: 'anoche', ru: 'вчера вечером', pos: 'наречие' },
        { es: 'la semana pasada', ru: 'на прошлой неделе', pos: 'выражение' },
        { es: 'el año pasado', ru: 'в прошлом году', pos: 'выражение' },
        { es: 'hace dos años', ru: 'два года назад', pos: 'выражение' },
        { es: 'el pretérito perfecto', ru: 'перфект', pos: 'выражение' },
        { es: 'el pretérito indefinido', ru: 'простое прошедшее', pos: 'выражение' },
        { es: 'el marcador temporal', ru: 'временной маркер', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Hoy ___ comido paella.',
          options: ['he', 'has', 'ha', 'hemos'],
          answer: 0,
          why: 'Hoy → perfecto, 1-е лицо: he comido.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму ir: Ayer ___ al cine.',
          answers: ['fui'],
          hint: 'Indefinido, 1-е лицо.',
          why: 'Ayer fui al cine.'
        },
        {
          type: 'choice',
          prompt: '¿Has estado ___ en España?',
          options: ['ayer', 'alguna vez', 'la semana pasada', 'en 2020'],
          answer: 1,
          why: 'Опыт → perfecto + alguna vez.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: La semana pasada ___ el museo. (visitar, nosotros)',
          answers: ['visitamos'],
          hint: 'Indefinido, nosotros.',
          why: 'La semana pasada visitamos el museo.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Я ещё не закончил.»',
          words: ['Todavía', 'no', 'he', 'terminado.'],
          answer: 'Todavía no he terminado.',
          why: 'Todavía no + perfecto.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я уже видел этот фильм.»',
          answers: ['Ya he visto esta película', 'Ya he visto esta película.', 'Ya he visto la película', 'Ya he visto la película.'],
          hint: 'Ya + perfecto.',
          why: 'Ya he visto esta película.'
        },
        {
          type: 'choice',
          prompt: 'Какой маркер требует indefinido?',
          options: ['hoy', 'esta semana', 'anoche', 'todavía no'],
          answer: 2,
          why: 'Anoche — законченный период, indefinido.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму dormir: Anoche ___ mal. (yo)',
          answers: ['dormí'],
          hint: 'Indefinido, 1-е лицо.',
          why: 'Anoche dormí mal.'
        }
      ]
    },
    {
      id: 'imperfecto-indefinido',
      icon: '🎬',
      title: 'Imperfecto vs indefinido',
      es: 'Imperfecto o indefinido',
      goal: 'Различать фон и событие в прошлом, рассказывать истории.',
      minutes: 15,
      theory: [
        {
          title: 'Фон и привычка',
          html: `<p><b>Imperfecto</b> описывает фон, привычку, состояние, возраст и время:</p>
            <ul>
              <li><b>antes, siempre, todos los días, de niño, mientras</b>;</li>
              <li>описание: <i>La casa era grande y tenía un jardín.</i></li>
              <li>одновременные процессы: <i>Mientras leía, escuchaba música.</i></li>
            </ul>`,
          examples: [
            { es: 'Cuando era niño, jugaba al fútbol.', ru: 'В детстве я играл в футбол.' },
            { es: 'Todos los días desayunábamos juntos.', ru: 'Каждый день мы завтракали вместе.' },
            { es: 'Mientras cocinaba, hablaba por teléfono.', ru: 'Пока готовил, говорил по телефону.' }
          ]
        },
        {
          title: 'Событие и результат',
          html: `<p><b>Indefinido</b> — конкретное завершённое событие, которое двигает историю:</p>
            <p><i>Ayer leía en el parque cuando vi a Ana.</i> — «Вчера я читал в парке (фон), когда увидел Ану (событие)».</p>
            <p>Маркеры события: <b>de repente, entonces, ayer, de pronto, una vez</b>.</p>`,
          examples: [
            { es: 'Ayer vi a Ana en el parque.', ru: 'Вчера я увидел Ану в парке.' },
            { es: 'De repente, empezó a llover.', ru: 'Внезапно начался дождь.' },
            { es: 'Entonces decidimos volver.', ru: 'Тогда мы решили вернуться.' }
          ]
        }
      ],
      vocab: [
        { es: 'antes', ru: 'раньше', pos: 'наречие' },
        { es: 'siempre', ru: 'всегда', pos: 'наречие' },
        { es: 'todos los días', ru: 'каждый день', pos: 'выражение' },
        { es: 'mientras', ru: 'пока', pos: 'союз' },
        { es: 'de niño', ru: 'в детстве', pos: 'выражение' },
        { es: 'solía', ru: 'обычно (делал)', pos: 'глагол' },
        { es: 'era', ru: 'был (ser)', pos: 'imperfecto' },
        { es: 'tenía', ru: 'имел', pos: 'imperfecto' },
        { es: 'vivía', ru: 'жил', pos: 'imperfecto' },
        { es: 'jugaba', ru: 'играл', pos: 'imperfecto' },
        { es: 'de repente', ru: 'внезапно', pos: 'выражение' },
        { es: 'entonces', ru: 'тогда', pos: 'наречие' },
        { es: 'ayer', ru: 'вчера', pos: 'наречие' },
        { es: 'anoche', ru: 'вчера вечером', pos: 'наречие' },
        { es: 'una vez', ru: 'однажды', pos: 'выражение' }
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
          prompt: 'Вставьте форму ver: Ayer ___ a Ana en el parque.',
          answers: ['vi'],
          hint: 'Конкретное событие.',
          why: 'Ayer vi a Ana — indefinido.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте imperfecto: Mientras ___ , sonó el teléfono. (leer, yo)',
          answers: ['leía'],
          hint: 'Фоновое действие.',
          why: 'Mientras leía, sonó el teléfono.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Раньше мы жили в деревне.»',
          words: ['Antes', 'vivíamos', 'en', 'el', 'campo.'],
          answer: 'Antes vivíamos en el campo.',
          why: 'Antes + imperfecto: vivíamos.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Вчера я встретил друга.»',
          answers: ['Ayer encontré a un amigo', 'Ayer encontré a un amigo.', 'Ayer me encontré con un amigo', 'Ayer me encontré con un amigo.'],
          hint: 'Конкретное событие → indefinido.',
          why: 'Ayer encontré / me encontré con un amigo.'
        },
        {
          type: 'choice',
          prompt: 'Какая форма описывает фон?',
          options: ['llegó', 'veía', 'vi', 'decidió'],
          answer: 1,
          why: 'Veía — imperfecto, описание/фон.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте imperfecto: De niño ___ un perro. (tener)',
          answers: ['tenía'],
          hint: 'Описание в детстве.',
          why: 'De niño tenía un perro.'
        },
        {
          type: 'choice',
          prompt: 'После <b>de repente</b> обычно идёт…',
          options: ['imperfecto', 'indefinido', 'futuro', 'subjuntivo'],
          answer: 1,
          why: 'De repente — внезапное событие → indefinido.'
        }
      ]
    },
    {
      id: 'relativos',
      icon: '🔍',
      title: 'Относительные местоимения',
      es: 'Las oraciones relativas',
      goal: 'Соединять предложения с помощью que, donde, quien и cuyo.',
      minutes: 14,
      theory: [
        {
          title: 'Que — универсальное «который»',
          html: `<p><b>Que</b> относится к людям и предметам: <i>El libro que leo es interesante.</i> <i>La chica que trabaja aquí es mi amiga.</i></p>
            <p><b>Quien / quienes</b> используется после предлогов и чаще для людей: <i>El hombre con quien hablo es mi jefe.</i></p>
            <p><b>Donde</b> — «где, куда»: <i>La ciudad donde vivo es pequeña.</i> <b>Cuando</b> — «когда»: <i>El día cuando nos conocimos.</i></p>`,
          examples: [
            { es: 'La casa que compramos es grande.', ru: 'Дом, который мы купили, большой.' },
            { es: 'La ciudad donde vivo es pequeña.', ru: 'Город, где я живу, маленький.' },
            { es: 'El hombre con quien hablo es mi jefe.', ru: 'Человек, с которым я говорю, — мой начальник.' }
          ]
        },
        {
          title: 'Cuyo и el que',
          html: `<p><b>Cuyo / cuya / cuyos / cuyas</b> — «чей, которого»: <i>El escritor cuyo libro leí es famoso.</i> Форма согласуется с предметом обладания, а не с владельцем.</p>
            <p><b>El que / la que / los que / las que</b> — «тот, который»: <i>El que llegue primero gana.</i></p>`,
          examples: [
            { es: 'La casa cuya puerta es roja está vacía.', ru: 'Дом, дверь которого красная, пуст.' },
            { es: 'El que estudia aprueba.', ru: 'Тот, кто учится, сдаёт.' },
            { es: 'Las que hablan son mis primas.', ru: 'Те, кто говорит, — мои двоюродные сёстры.' }
          ]
        }
      ],
      vocab: [
        { es: 'que', ru: 'который, что', pos: 'относит.' },
        { es: 'quien', ru: 'кто, который', pos: 'относит.' },
        { es: 'quienes', ru: 'кто, которые', pos: 'относит.' },
        { es: 'donde', ru: 'где, куда', pos: 'относит.' },
        { es: 'cuando', ru: 'когда', pos: 'относит.' },
        { es: 'cuyo', ru: 'чей (м. р.)', pos: 'относит.' },
        { es: 'cuya', ru: 'чей (ж. р.)', pos: 'относит.' },
        { es: 'el que', ru: 'тот, который', pos: 'относит.' },
        { es: 'la que', ru: 'та, которая', pos: 'относит.' },
        { es: 'los que', ru: 'те, которые', pos: 'относит.' },
        { es: 'las que', ru: 'те, которые (ж. р.)', pos: 'относит.' },
        { es: 'el cual', ru: 'который', pos: 'относит.' },
        { es: 'el relativo', ru: 'относительное местоимение', pos: 'сущ., м. р.' },
        { es: 'la oración relativa', ru: 'относительное предложение', pos: 'выражение' },
        { es: 'el antecedente', ru: 'антецедент', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте местоимение: El libro ___ leo es interesante.',
          answers: ['que'],
          hint: 'Универсальное «который».',
          why: 'El libro que leo — книга, которую я читаю.'
        },
        {
          type: 'choice',
          prompt: 'La ciudad ___ vivo es pequeña.',
          options: ['que', 'donde', 'quien', 'cuya'],
          answer: 1,
          why: 'Место → donde: la ciudad donde vivo.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте местоимение: El hombre ___ me ayudó es mi vecino.',
          answers: ['que'],
          hint: 'Для людей тоже можно que.',
          why: 'El hombre que me ayudó.'
        },
        {
          type: 'choice',
          prompt: 'Выберите форму после предлога: El amigo con ___ viajo es español.',
          options: ['que', 'quien', 'cuyo', 'donde'],
          answer: 1,
          why: 'После предлога для человека — quien: con quien.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Дом, который мы купили, большой.»',
          words: ['La', 'casa', 'que', 'compramos', 'es', 'grande.'],
          answer: 'La casa que compramos es grande.',
          why: 'Que связывает casa и compramos.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Человек, который работает здесь.»',
          answers: ['El hombre que trabaja aquí', 'El hombre que trabaja aquí.', 'La persona que trabaja aquí', 'La persona que trabaja aquí.'],
          hint: 'que + trabaja.',
          why: 'El hombre que trabaja aquí.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: El escritor ___ libro leí es famoso.',
          answers: ['cuyo'],
          hint: 'Libro — мужской род.',
          why: 'Cuyo libro — книга которого.'
        },
        {
          type: 'choice',
          prompt: 'Какая форма означает «тот, который»?',
          options: ['el que', 'quien', 'donde', 'cuya'],
          answer: 0,
          why: 'El que — тот, который.'
        }
      ]
    },
    {
      id: 'marcadores-tiempo',
      icon: '📅',
      title: 'Маркеры времени',
      es: 'Los marcadores temporales',
      goal: 'Правильно использовать ya, todavía, desde, hace и durante.',
      minutes: 14,
      theory: [
        {
          title: 'Ya и todavía',
          html: `<ul>
              <li><b>ya</b> — уже: <i>Ya he comido.</i></li>
              <li><b>todavía no</b> — ещё не: <i>Todavía no he terminado.</i></li>
              <li><b>todavía</b> — всё ещё: <i>Todavía vivo aquí.</i></li>
            </ul>
            <p>С perfecto: <i>Ya he visto la película.</i> С настоящим: <i>Ya entiendo.</i></p>`,
          examples: [
            { es: 'Ya he terminado la tarea.', ru: 'Я уже закончил задание.' },
            { es: 'Todavía no he visto la película.', ru: 'Я ещё не видел фильм.' },
            { es: 'Todavía trabajo en la misma empresa.', ru: 'Я всё ещё работаю в той же компании.' }
          ]
        },
        {
          title: 'Desde, hace, durante',
          html: `<ul>
              <li><b>desde</b> + момент — «с»: <i>Vivo aquí desde 2020.</i></li>
              <li><b>desde hace</b> + период — «уже»: <i>Vivo aquí desde hace dos años.</i></li>
              <li><b>hace</b> + период — «назад»: <i>Llegué hace dos años.</i></li>
              <li><b>durante</b> + период — «в течение»: <i>Estudié durante tres horas.</i></li>
            </ul>`,
          examples: [
            { es: 'Estudio español desde hace un año.', ru: 'Я учу испанский уже год.' },
            { es: 'Llegué a Madrid hace dos años.', ru: 'Я приехал в Мадрид два года назад.' },
            { es: 'Trabajé durante todo el verano.', ru: 'Я работал всё лето.' }
          ]
        }
      ],
      vocab: [
        { es: 'ya', ru: 'уже', pos: 'наречие' },
        { es: 'todavía', ru: 'всё ещё', pos: 'наречие' },
        { es: 'todavía no', ru: 'ещё не', pos: 'выражение' },
        { es: 'desde', ru: 'с, от', pos: 'предлог' },
        { es: 'hace', ru: 'назад, тому назад', pos: 'глагол' },
        { es: 'durante', ru: 'в течение', pos: 'предлог' },
        { es: 'antes', ru: 'до, раньше', pos: 'наречие' },
        { es: 'después', ru: 'после', pos: 'наречие' },
        { es: 'últimamente', ru: 'в последнее время', pos: 'наречие' },
        { es: 'recientemente', ru: 'недавно', pos: 'наречие' },
        { es: 'actualmente', ru: 'в настоящее время', pos: 'наречие' },
        { es: 'en aquel entonces', ru: 'в то время', pos: 'выражение' },
        { es: 'siempre', ru: 'всегда', pos: 'наречие' },
        { es: 'nunca', ru: 'никогда', pos: 'наречие' },
        { es: 'a veces', ru: 'иногда', pos: 'выражение' },
        { es: 'por fin', ru: 'наконец', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Vivo aquí ___ 2020.',
          answers: ['desde'],
          hint: 'С какого момента.',
          why: 'Desde 2020 — с 2020 года.'
        },
        {
          type: 'choice',
          prompt: 'Llegué a España ___ dos años.',
          options: ['desde', 'hace', 'durante', 'ya'],
          answer: 1,
          why: 'Hace dos años — два года назад.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: He estudiado ___ tres horas.',
          answers: ['durante'],
          hint: 'В течение периода.',
          why: 'Durante tres horas — в течение трёх часов.'
        },
        {
          type: 'choice',
          prompt: 'Выберите правильный вариант: ___ no he terminado.',
          options: ['Ya', 'Todavía', 'Siempre', 'Nunca'],
          answer: 1,
          why: 'Todavía no — ещё не.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Я ещё не закончил.»',
          words: ['Todavía', 'no', 'he', 'terminado.'],
          answer: 'Todavía no he terminado.',
          why: 'Todavía no + perfecto.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я живу здесь два года.»',
          answers: ['Vivo aquí desde hace dos años', 'Vivo aquí desde hace dos años.', 'Llevo dos años viviendo aquí', 'Llevo dos años viviendo aquí.'],
          hint: 'Desde hace / llevar + период.',
          why: 'Vivo aquí desde hace dos años / llevo dos años viviendo aquí.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Vivo aquí desde ___ dos años.',
          answers: ['hace'],
          hint: 'Desde + … + период.',
          why: 'Desde hace dos años — уже два года.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>últimamente</b>?',
          options: ['в последнее время', 'в прошлом году', 'завтра', 'редко'],
          answer: 0,
          why: 'Últimamente — в последнее время.'
        }
      ]
    }
  ],
  B1: [
    {
      id: 'subjuntivo-indicativo',
      icon: '🎚️',
      title: 'Subjuntivo или indicativo',
      es: 'Subjuntivo o indicativo',
      goal: 'Понять, когда говорить о факте, а когда — о сомнении и желании.',
      minutes: 17,
      theory: [
        {
          title: 'Indicativo: реальность и уверенность',
          html: `<p><b>Indicativo</b> — факт, уверенность, объективная информация:</p>
            <ul>
              <li><b>Creo que</b>, <b>pienso que</b>, <b>es verdad que</b>, <b>está claro que</b>;</li>
              <li><b>cuando</b> + реальное будущее/настоящее;</li>
              <li><b>aunque</b> + известный факт;</li>
              <li><b>porque</b> + причина.</li>
            </ul>`,
          examples: [
            { es: 'Creo que tiene razón.', ru: 'Думаю, он прав.' },
            { es: 'Es verdad que es difícil.', ru: 'Правда, что это сложно.' },
            { es: 'Aunque llueve, salimos.', ru: 'Хотя идёт дождь, мы выходим.' }
          ]
        },
        {
          title: 'Subjuntivo: сомнение, желание, оценка',
          html: `<p><b>Subjuntivo</b> нужен после:</p>
            <ul>
              <li><b>no creo que</b>, <b>dudo que</b>, <b>es posible que</b>;</li>
              <li><b>quiero que</b>, <b>espero que</b>, <b>ojalá</b>;</li>
              <li><b>es importante que</b>, <b>es necesario que</b>, <b>me alegra que</b>;</li>
              <li><b>para que</b>, <b>antes de que</b>;</li>
              <li><b>aunque</b> + гипотеза/будущее.</li>
            </ul>
            <p>Одно подлежащее → инфинитив: <i>Quiero aprender</i>, а не <i>Quiero que aprenda</i>.</p>`,
          examples: [
            { es: 'No creo que tenga razón.', ru: 'Не думаю, что он прав.' },
            { es: 'Quiero que vengas.', ru: 'Хочу, чтобы ты пришёл.' },
            { es: 'Es importante que estudies.', ru: 'Важно, чтобы ты учился.' }
          ]
        }
      ],
      vocab: [
        { es: 'el indicativo', ru: 'изъявительное наклонение', pos: 'сущ., м. р.' },
        { es: 'el subjuntivo', ru: 'сослагательное наклонение', pos: 'сущ., м. р.' },
        { es: 'la certeza', ru: 'уверенность', pos: 'сущ., ж. р.' },
        { es: 'la duda', ru: 'сомнение', pos: 'сущ., ж. р.' },
        { es: 'el deseo', ru: 'желание', pos: 'сущ., м. р.' },
        { es: 'la emoción', ru: 'эмоция', pos: 'сущ., ж. р.' },
        { es: 'la necesidad', ru: 'необходимость', pos: 'сущ., ж. р.' },
        { es: 'la opinión', ru: 'мнение', pos: 'сущ., ж. р.' },
        { es: 'el hecho', ru: 'факт', pos: 'сущ., м. р.' },
        { es: 'la posibilidad', ru: 'возможность', pos: 'сущ., ж. р.' },
        { es: 'quizás', ru: 'возможно', pos: 'наречие' },
        { es: 'tal vez', ru: 'может быть', pos: 'выражение' },
        { es: 'aunque', ru: 'хотя, даже если', pos: 'союз' },
        { es: 'es posible que', ru: 'возможно, что', pos: 'выражение' },
        { es: 'no creo que', ru: 'не думаю, что', pos: 'выражение' },
        { es: 'es importante que', ru: 'важно, чтобы', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Creo que ___ razón.',
          options: ['tiene', 'tenga', 'tener', 'tuviera'],
          answer: 0,
          why: 'Creo que + уверенность → indicativo: tiene.'
        },
        {
          type: 'choice',
          prompt: 'No creo que ___ razón.',
          options: ['tiene', 'tenga', 'tener', 'tuvo'],
          answer: 1,
          why: 'No creo que + сомнение → subjuntivo: tenga.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте subjuntivo: Es importante que ___ todos los días. (estudiar, tú)',
          answers: ['estudies'],
          hint: '-ar → -es.',
          why: 'Es importante que estudies.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте indicativo: Es verdad que ___ difícil. (ser)',
          answers: ['es'],
          hint: 'Es verdad que — уверенность.',
          why: 'Es verdad que es difícil.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Хотя идёт дождь, мы выходим.»',
          words: ['Aunque', 'llueve,', 'salimos.'],
          answer: 'Aunque llueve, salimos.',
          why: 'Aunque + факт → indicativo.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я хочу, чтобы ты пришёл.»',
          answers: ['Quiero que vengas', 'Quiero que vengas.'],
          hint: 'Querer que + subjuntivo.',
          why: 'Quiero que vengas.'
        },
        {
          type: 'choice',
          prompt: 'В каком случае нужен subjuntivo?',
          options: ['Es verdad que viene.', 'Creo que viene.', 'Dudo que venga.', 'Sé que viene.'],
          answer: 2,
          why: 'Dudo que выражает сомнение → venga.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте subjuntivo: Dudo que ___ hoy. (venir, él)',
          answers: ['venga'],
          hint: 'Venir → venga.',
          why: 'Dudo que venga — сомневаюсь, что он придёт.'
        }
      ]
    },
    {
      id: 'condicionales',
      icon: '🧭',
      title: 'Условные предложения',
      es: 'Las oraciones condicionales',
      goal: 'Строить реальные и нереальные условия трёх типов.',
      minutes: 17,
      theory: [
        {
          title: 'Три типа условий',
          html: `<table class="mini-table">
              <tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
              <tr><td>Реальное</td><td>si + presente → presente / futuro / imperativo</td><td><i>Si llueve, me quedo.</i></td></tr>
              <tr><td>Нереальное сейчас</td><td>si + imperfecto de subjuntivo → condicional</td><td><i>Si tuviera dinero, viajaría.</i></td></tr>
              <tr><td>Нереальное в прошлом</td><td>si + pluscuamperfecto de subjuntivo → condicional perfecto</td><td><i>Si hubiera sabido, habría venido.</i></td></tr>
            </table>
            <p><b>A menos que</b> + subjuntivo — «если только не»; <b>siempre que</b> + subjuntivo — «при условии что».</p>`,
          examples: [
            { es: 'Si tengo tiempo, te llamo.', ru: 'Если будет время, позвоню.' },
            { es: 'Si tuviera tiempo, te llamaría.', ru: 'Если бы у меня было время, я бы позвонил.' },
            { es: 'Si hubiera sabido, habría venido.', ru: 'Если бы я знал, я бы пришёл.' }
          ]
        },
        {
          title: 'Советы и вежливость',
          html: `<p><b>Si yo fuera tú</b> — «на твоём месте». <b>Deberías</b> / <b>tendrías que</b> + инфинитив — совет. <b>¿Podrías…?</b> — вежливая просьба.</p>
            <p>В нереальном условии формы <b>-ra</b> и <b>-se</b> равноправны: <i>si tuviera / si tuviese</i>.</p>`,
          examples: [
            { es: 'Si yo fuera tú, hablaría con ella.', ru: 'На твоём месте я бы поговорил с ней.' },
            { es: 'Deberías descansar.', ru: 'Тебе стоит отдохнуть.' },
            { es: '¿Podrías ayudarme?', ru: 'Не мог бы ты помочь?' }
          ]
        }
      ],
      vocab: [
        { es: 'si', ru: 'если', pos: 'союз' },
        { es: 'entonces', ru: 'тогда', pos: 'наречие' },
        { es: 'la condición', ru: 'условие', pos: 'сущ., ж. р.' },
        { es: 'la consecuencia', ru: 'следствие', pos: 'сущ., ж. р.' },
        { es: 'el presente', ru: 'настоящее', pos: 'сущ., м. р.' },
        { es: 'el futuro', ru: 'будущее', pos: 'сущ., м. р.' },
        { es: 'el condicional', ru: 'условное наклонение', pos: 'сущ., м. р.' },
        { es: 'el imperfecto de subjuntivo', ru: 'имперфект субхунтива', pos: 'выражение' },
        { es: 'el pluscuamperfecto', ru: 'плюсквамперфект', pos: 'сущ., м. р.' },
        { es: 'el condicional perfecto', ru: 'условное совершенное', pos: 'выражение' },
        { es: 'a menos que', ru: 'если только не', pos: 'союз' },
        { es: 'siempre que', ru: 'при условии что', pos: 'союз' },
        { es: 'en caso de que', ru: 'в случае если', pos: 'союз' },
        { es: 'deberías', ru: 'тебе следует', pos: 'глагол' },
        { es: 'podrías', ru: 'ты мог бы', pos: 'глагол' },
        { es: 'en tu lugar', ru: 'на твоём месте', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте imperfecto de subjuntivo: Si ___ tiempo, viajaría. (tener)',
          answers: ['tuviera', 'tuviese'],
          hint: 'Tener → tuviera / tuviese.',
          why: 'Si tuviera tiempo, viajaría.'
        },
        {
          type: 'choice',
          prompt: 'Si llueve, ___ en casa.',
          options: ['me quedo', 'me quedaría', 'me quedara', 'me habría quedado'],
          answer: 0,
          why: 'Si + presente → presente: me quedo.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте futuro: Si ___ , aprobarás el examen. (estudiar, tú)',
          answers: ['estudias'],
          hint: 'Si + presente.',
          why: 'Si estudias, aprobarás.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте condicional perfecto: Si hubiera sabido, ___ . (venir)',
          answers: ['habría venido'],
          hint: 'Habría + participio.',
          why: 'Si hubiera sabido, habría venido.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Если бы я был богат, купил бы дом.»',
          words: ['Si', 'fuera', 'rico,', 'compraría', 'una', 'casa.'],
          answer: 'Si fuera rico, compraría una casa.',
          why: 'Si + imperfecto de subjuntivo → condicional.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Если бы я был тобой, я бы согласился.»',
          answers: ['Si yo fuera tú, aceptaría', 'Si yo fuera tú, aceptaría.', 'Si fuera tú, aceptaría', 'Si fuera tú, aceptaría.'],
          hint: 'Si + fuera + condicional.',
          why: 'Si (yo) fuera tú, aceptaría.'
        },
        {
          type: 'choice',
          prompt: 'После <b>a menos que</b> нужен…',
          options: ['indicativo', 'subjuntivo', 'инфинитив', 'futuro'],
          answer: 1,
          why: 'A menos que + subjuntivo: a menos que llueva.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте imperfecto de subjuntivo: Si ___ , te ayudaría. (poder, yo)',
          answers: ['pudiera', 'pudiese'],
          hint: 'Poder → pudiera / pudiese.',
          why: 'Si pudiera, te ayudaría.'
        }
      ]
    },
    {
      id: 'verbos-preposicionales',
      icon: '🧲',
      title: 'Глаголы с предлогами',
      es: 'Verbos con preposición',
      goal: 'Запомнить, какой предлог требует глагол, и не терять его.',
      minutes: 15,
      theory: [
        {
          title: 'Глагол + предлог',
          html: `<p>В испанском предлог часто закреплён за глаголом и меняет смысл:</p>
            <ul>
              <li><b>pensar en</b> — думать о;</li>
              <li><b>soñar con</b> — мечтать о;</li>
              <li><b>depender de</b> — зависеть от;</li>
              <li><b>insistir en</b> — настаивать на;</li>
              <li><b>confiar en</b> — доверять;</li>
              <li><b>contar con</b> — рассчитывать на.</li>
            </ul>`,
          examples: [
            { es: 'Pienso en ti.', ru: 'Я думаю о тебе.' },
            { es: 'Depende de ti.', ru: 'Зависит от тебя.' },
            { es: 'Sueño con viajar.', ru: 'Я мечтаю путешествовать.' }
          ]
        },
        {
          title: 'Отношения и чувства',
          html: `<ul>
              <li><b>casarse con</b> — жениться/выйти замуж за;</li>
              <li><b>enamorarse de</b> — влюбиться в;</li>
              <li><b>acordarse de</b> — помнить о;</li>
              <li><b>olvidarse de</b> — забыть о;</li>
              <li><b>preocuparse por</b> — беспокоиться о;</li>
              <li><b>alegrarse de</b> — радоваться чему-то;</li>
              <li><b>tener ganas de</b> — хотеть чего-то.</li>
            </ul>
            <p>Местоимение ставится перед глаголом: <i>Me acuerdo de ti.</i></p>`,
          examples: [
            { es: 'Me acuerdo de tu cumpleaños.', ru: 'Я помню о твоём дне рождения.' },
            { es: 'Se preocupa por sus hijos.', ru: 'Он беспокоится о своих детях.' },
            { es: 'Tengo ganas de verte.', ru: 'Мне хочется тебя увидеть.' }
          ]
        }
      ],
      vocab: [
        { es: 'pensar en', ru: 'думать о', pos: 'глагол + предлог' },
        { es: 'soñar con', ru: 'мечтать о', pos: 'глагол + предлог' },
        { es: 'depender de', ru: 'зависеть от', pos: 'глагол + предлог' },
        { es: 'insistir en', ru: 'настаивать на', pos: 'глагол + предлог' },
        { es: 'confiar en', ru: 'доверять', pos: 'глагол + предлог' },
        { es: 'casarse con', ru: 'жениться на / выйти замуж за', pos: 'глагол + предлог' },
        { es: 'enamorarse de', ru: 'влюбляться в', pos: 'глагол + предлог' },
        { es: 'acordarse de', ru: 'помнить о', pos: 'возвратный + предлог' },
        { es: 'olvidarse de', ru: 'забывать о', pos: 'возвратный + предлог' },
        { es: 'preocuparse por', ru: 'беспокоиться о', pos: 'возвратный + предлог' },
        { es: 'alegrarse de', ru: 'радоваться чему-то', pos: 'возвратный + предлог' },
        { es: 'contar con', ru: 'рассчитывать на', pos: 'глагол + предлог' },
        { es: 'creer en', ru: 'верить в', pos: 'глагол + предлог' },
        { es: 'tener ganas de', ru: 'хотеть чего-то', pos: 'выражение' },
        { es: 'el régimen preposicional', ru: 'предложное управление', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Pienso ___ ti.',
          answers: ['en'],
          hint: 'Pensar + …',
          why: 'Pensar en ti — думать о тебе.'
        },
        {
          type: 'choice',
          prompt: 'Depende ___ ti.',
          options: ['en', 'de', 'con', 'por'],
          answer: 1,
          why: 'Depender de — зависеть от.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Sueño ___ viajar.',
          answers: ['con'],
          hint: 'Soñar + …',
          why: 'Soñar con viajar — мечтать о путешествии.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Me acuerdo ___ ti.',
          answers: ['de'],
          hint: 'Acordarse + …',
          why: 'Acordarse de — помнить о.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Я доверяю своим друзьям.»',
          words: ['Confío', 'en', 'mis', 'amigos.'],
          answer: 'Confío en mis amigos.',
          why: 'Confiar en — доверять.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я интересуюсь историей.»',
          answers: ['Me intereso por la historia', 'Me intereso por la historia.', 'Me interesa la historia', 'Me interesa la historia.'],
          hint: 'Interesarse por.',
          why: 'Me intereso por la historia.'
        },
        {
          type: 'choice',
          prompt: 'Выберите правильный предлог: Se casó ___ su novia.',
          options: ['con', 'de', 'en', 'por'],
          answer: 0,
          why: 'Casarse con alguien — жениться на ком-то.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Tengo ganas ___ verte.',
          answers: ['de'],
          hint: 'Tener ganas + …',
          why: 'Tener ganas de verte — хотеть тебя увидеть.'
        }
      ]
    },
    {
      id: 'discurso-indirecto',
      icon: '💬',
      title: 'Косвенная речь',
      es: 'El discurso indirecto',
      goal: 'Передавать чужие слова, вопросы и просьбы без кавычек.',
      minutes: 16,
      theory: [
        {
          title: 'Сдвиг времён',
          html: `<table class="mini-table">
              <tr><th>Прямая речь</th><th>Косвенная</th></tr>
              <tr><td>«Estoy cansado»</td><td>Dijo que <b>estaba</b> cansado.</td></tr>
              <tr><td>«He terminado»</td><td>Dijo que <b>había</b> terminado.</td></tr>
              <tr><td>«Vendré mañana»</td><td>Dijo que <b>vendría</b> al día siguiente.</td></tr>
            </table>
            <p>Меняются также местоимения и указатели времени/места: <i>hoy → aquel día</i>, <i>ayer → el día anterior</i>, <i>aquí → allí</i>.</p>`,
          examples: [
            { es: 'Dijo que estaba cansado.', ru: 'Он сказал, что устал.' },
            { es: 'Dijo que había terminado.', ru: 'Он сказал, что закончил.' },
            { es: 'Dijo que vendría al día siguiente.', ru: 'Он сказал, что придёт на следующий день.' }
          ]
        },
        {
          title: 'Вопросы и просьбы',
          html: `<p>Вопрос без вопросительного слова → <b>si</b>: <i>Me preguntó si quería ir.</i></p>
            <p>Вопрос с вопросительным словом сохраняет его: <i>Me preguntó dónde vivía.</i></p>
            <p>Просьба/приказ → <b>pedir que</b> + subjuntivo: <i>Me pidió que esperara.</i></p>`,
          examples: [
            { es: 'Me preguntó si quería ir.', ru: 'Он спросил, хочу ли я пойти.' },
            { es: 'Me preguntó dónde vivía.', ru: 'Он спросил, где я живу.' },
            { es: 'Me pidió que esperara.', ru: 'Он попросил меня подождать.' }
          ]
        }
      ],
      vocab: [
        { es: 'decir que', ru: 'говорить, что', pos: 'конструкция' },
        { es: 'preguntar si', ru: 'спрашивать, ли', pos: 'конструкция' },
        { es: 'pedir que', ru: 'просить, чтобы', pos: 'конструкция' },
        { es: 'explicar que', ru: 'объяснять, что', pos: 'конструкция' },
        { es: 'contestar que', ru: 'отвечать, что', pos: 'конструкция' },
        { es: 'añadir que', ru: 'добавлять, что', pos: 'конструкция' },
        { es: 'el discurso directo', ru: 'прямая речь', pos: 'выражение' },
        { es: 'el discurso indirecto', ru: 'косвенная речь', pos: 'выражение' },
        { es: 'el verbo introductorio', ru: 'вводящий глагол', pos: 'выражение' },
        { es: 'el cambio de tiempo', ru: 'сдвиг времени', pos: 'выражение' },
        { es: 'el pronombre', ru: 'местоимение', pos: 'сущ., м. р.' },
        { es: 'el lugar', ru: 'место', pos: 'сущ., м. р.' },
        { es: 'el momento', ru: 'момент', pos: 'сущ., м. р.' },
        { es: 'al día siguiente', ru: 'на следующий день', pos: 'выражение' },
        { es: 'la semana anterior', ru: 'неделей ранее', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Dijo: «Estoy cansado». → Dijo que ___ cansado.',
          options: ['estaba', 'estoy', 'estaría', 'había estado'],
          answer: 0,
          why: 'Настоящее → imperfecto: estaba.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Me preguntó si ___ ir. (querer, yo)',
          answers: ['quería'],
          hint: 'Косвенная речь в прошлом → imperfecto.',
          why: 'Me preguntó si quería ir.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте subjuntivo: Me pidió que ___ . (esperar, yo)',
          answers: ['esperara', 'esperase'],
          hint: 'Pedir que + imperfecto de subjuntivo.',
          why: 'Me pidió que esperara.'
        },
        {
          type: 'choice',
          prompt: '«Vendré mañana» → Dijo que ___ al día siguiente.',
          options: ['vendría', 'vendrá', 'viene', 'vino'],
          answer: 0,
          why: 'Futuro → condicional: vendría.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Он сказал, что живёт в Мадриде.»',
          words: ['Dijo', 'que', 'vivía', 'en', 'Madrid.'],
          answer: 'Dijo que vivía en Madrid.',
          why: 'Vivo → vivía при передаче в прошлом.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Он спросил, где я живу.»',
          answers: ['Preguntó dónde vivía', 'Preguntó dónde vivía.', 'Me preguntó dónde vivía', 'Me preguntó dónde vivía.'],
          hint: 'Preguntar dónde + imperfecto.',
          why: 'Preguntó dónde vivía.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Contestó que ___ ocupado. (estar, él)',
          answers: ['estaba'],
          hint: 'Estar → imperfecto.',
          why: 'Contestó que estaba ocupado.'
        },
        {
          type: 'choice',
          prompt: 'Как передать «ayer» в косвенной речи?',
          options: ['ayer', 'el día anterior', 'mañana', 'al día siguiente'],
          answer: 1,
          why: 'Ayer → el día anterior.'
        }
      ]
    }
  ],
  B2: [
    {
      id: 'subjuntivo-perfecto',
      icon: '✅',
      title: 'Subjuntivo perfecto',
      es: 'El subjuntivo perfecto',
      goal: 'Говорить о завершённых действиях с оттенком сомнения или желания.',
      minutes: 16,
      theory: [
        {
          title: 'Haya + participio',
          html: `<p>Формы: <b>haya, hayas, haya, hayamos, hayáis, hayan</b> + причастие. Это subjuntivo для действия, которое уже завершилось к моменту речи или к другому действию.</p>
            <p><i>Espero que hayas terminado.</i> — Надеюсь, ты закончил. <i>No creo que haya llegado.</i> — Не думаю, что он пришёл.</p>
            <p>Причастия: hablado, comido, vivido; неправильные: hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto.</p>`,
          examples: [
            { es: 'Espero que hayas aprobado el examen.', ru: 'Надеюсь, ты сдал экзамен.' },
            { es: 'No creo que haya sido fácil.', ru: 'Не думаю, что это было легко.' },
            { es: 'Ojalá hayan llegado bien.', ru: 'Надеюсь, они добрались хорошо.' }
          ]
        },
        {
          title: 'Когда использовать',
          html: `<ul>
              <li>эмоция/желание о завершённом: <b>me alegra que hayas venido</b>;</li>
              <li>сомнение о прошлом: <b>dudo que haya dicho la verdad</b>;</li>
              <li>после <b>después de que</b>, <b>antes de que</b> — о будущем завершении;</li>
              <li>с <b>ojalá</b>, <b>quizás</b>, <b>es posible que</b>.</li>
            </ul>
            <p>Сравните: <i>Espero que vengas</i> (придёшь) / <i>Espero que hayas venido</i> (уже пришёл).</p>`,
          examples: [
            { es: 'Me alegra que hayas venido.', ru: 'Я рад, что ты пришёл.' },
            { es: 'Dudo que haya dicho la verdad.', ru: 'Сомневаюсь, что он сказал правду.' },
            { es: 'Después de que hayas terminado, hablaremos.', ru: 'После того как закончишь, поговорим.' }
          ]
        }
      ],
      vocab: [
        { es: 'haya', ru: 'был (subj. perfecto)', pos: 'вспом. глагол' },
        { es: 'hayas', ru: 'был (ты)', pos: 'вспом. глагол' },
        { es: 'hayamos', ru: 'были (мы)', pos: 'вспом. глагол' },
        { es: 'hayáis', ru: 'были (вы)', pos: 'вспом. глагол' },
        { es: 'hayan', ru: 'были (они)', pos: 'вспом. глагол' },
        { es: 'el participio', ru: 'причастие', pos: 'сущ., м. р.' },
        { es: 'el subjuntivo perfecto', ru: 'совершенный субхунтив', pos: 'выражение' },
        { es: 'la acción terminada', ru: 'завершённое действие', pos: 'выражение' },
        { es: 'la experiencia', ru: 'опыт', pos: 'сущ., ж. р.' },
        { es: 'el resultado', ru: 'результат', pos: 'сущ., м. р.' },
        { es: 'todavía no', ru: 'ещё не', pos: 'выражение' },
        { es: 'ya', ru: 'уже', pos: 'наречие' },
        { es: 'antes de que', ru: 'до того как', pos: 'союз' },
        { es: 'después de que', ru: 'после того как', pos: 'союз' },
        { es: 'ojalá', ru: 'надеюсь, дай бог', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: Espero que ___ ya. (llegar, él)',
          answers: ['haya llegado'],
          hint: 'Haya + participio.',
          why: 'Espero que haya llegado — надеюсь, он уже пришёл.'
        },
        {
          type: 'choice',
          prompt: 'No creo que ___ verdad.',
          options: ['sea', 'haya sido', 'fue', 'era'],
          answer: 1,
          why: 'Сомнение о завершённом прошлом → haya sido.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Es posible que ___ el trabajo. (terminar, ella)',
          answers: ['haya terminado'],
          hint: 'Haya + participio.',
          why: 'Es posible que haya terminado.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Надеюсь, ты сдал экзамен.»',
          words: ['Ojalá', 'hayas', 'aprobado', 'el', 'examen.'],
          answer: 'Ojalá hayas aprobado el examen.',
          why: 'Ojalá + subjuntivo perfecto.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Надеюсь, ты уже поел.»',
          answers: ['Espero que ya hayas comido', 'Espero que ya hayas comido.', 'Ojalá ya hayas comido', 'Ojalá ya hayas comido.'],
          hint: 'Haber в subjuntivo + comido.',
          why: 'Espero que ya hayas comido.'
        },
        {
          type: 'choice',
          prompt: 'После <b>después de que</b> о будущем нужен…',
          options: ['indicativo', 'subjuntivo', 'инфинитив', 'pretérito'],
          answer: 1,
          why: 'Después de que + subjuntivo: después de que hayas terminado.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Dudo que ___ esa película. (ver, tú)',
          answers: ['hayas visto'],
          hint: 'Haya + visto.',
          why: 'Dudo que hayas visto esa película.'
        },
        {
          type: 'choice',
          prompt: 'Какая конструкция верна?',
          options: ['haya + participio', 'haber + infinitivo', 'hay + participio', 'he + gerundio'],
          answer: 0,
          why: 'Subjuntivo perfecto: haya + participio.'
        }
      ]
    },
    {
      id: 'futuro-perfecto',
      icon: '⌛',
      title: 'Futuro perfecto',
      es: 'El futuro perfecto',
      goal: 'Говорить о действии, которое завершится к будущему моменту.',
      minutes: 15,
      theory: [
        {
          title: 'Habré + participio',
          html: `<p>Формы: <b>habré, habrás, habrá, habremos, habréis, habrán</b> + причастие.</p>
            <p>Обозначает действие, которое <b>уже завершится</b> к определённому будущему моменту: <i>Para mañana habré terminado el proyecto.</i></p>
            <p>Маркеры: <b>para entonces, dentro de, antes de, para el lunes, a las cinco</b>.</p>`,
          examples: [
            { es: 'Para el viernes habré terminado el informe.', ru: 'К пятнице я закончу отчёт.' },
            { es: 'Dentro de un año habré ahorrado suficiente.', ru: 'Через год я накоплю достаточно.' },
            { es: 'Para entonces ya habremos salido.', ru: 'К тому времени мы уже уйдём.' }
          ]
        },
        {
          title: 'Предположение о прошлом',
          html: `<p><b>Futuro perfecto</b> также выражает <b>предположение</b>: <i>Habrá salido.</i> — «Наверное, он уже ушёл». <i>Habrán llegado tarde.</i> — «Вероятно, они приехали поздно».</p>
            <p>В этом значении близко к <b>probablemente</b> + прошедшее.</p>`,
          examples: [
            { es: 'Habrá salido ya.', ru: 'Наверное, он уже ушёл.' },
            { es: 'Habrán llegado tarde.', ru: 'Вероятно, они приехали поздно.' },
            { es: '¿Habrá terminado el examen?', ru: 'Он уже сдал экзамен, как думаешь?' }
          ]
        }
      ],
      vocab: [
        { es: 'habré', ru: 'я сделаю (к тому времени)', pos: 'вспом. глагол' },
        { es: 'habrás', ru: 'ты сделаешь', pos: 'вспом. глагол' },
        { es: 'habrá', ru: 'он/она сделает', pos: 'вспом. глагол' },
        { es: 'habremos', ru: 'мы сделаем', pos: 'вспом. глагол' },
        { es: 'habrán', ru: 'они сделают', pos: 'вспом. глагол' },
        { es: 'el futuro perfecto', ru: 'будущее совершенное', pos: 'выражение' },
        { es: 'la suposición', ru: 'предположение', pos: 'сущ., ж. р.' },
        { es: 'el plazo', ru: 'срок', pos: 'сущ., м. р.' },
        { es: 'para entonces', ru: 'к тому времени', pos: 'выражение' },
        { es: 'dentro de', ru: 'через', pos: 'предлог' },
        { es: 'antes de', ru: 'до', pos: 'предлог' },
        { es: 'probablemente', ru: 'вероятно', pos: 'наречие' },
        { es: 'seguramente', ru: 'наверняка', pos: 'наречие' },
        { es: 'ya', ru: 'уже', pos: 'наречие' },
        { es: 'el proyecto', ru: 'проект', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: Para mañana ___ el proyecto. (terminar, yo)',
          answers: ['habré terminado'],
          hint: 'Habré + participio.',
          why: 'Para mañana habré terminado el proyecto.'
        },
        {
          type: 'choice',
          prompt: '«Habrá llegado ya» означает…',
          options: ['Он уже пришёл (точно).', 'Наверное, он уже пришёл.', 'Он придёт завтра.', 'Он не придёт.'],
          answer: 1,
          why: 'Futuro perfecto может выражать предположение.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Dentro de un año ___ suficiente. (ahorrar, yo)',
          answers: ['habré ahorrado'],
          hint: 'Habré + participio.',
          why: 'Dentro de un año habré ahorrado suficiente.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «К тому времени мы уже закончим.»',
          words: ['Para', 'entonces', 'habremos', 'terminado.'],
          answer: 'Para entonces habremos terminado.',
          why: 'Habremos + terminado.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «К пятнице я уже сдам экзамен.»',
          answers: ['Para el viernes ya habré aprobado el examen', 'Para el viernes ya habré aprobado el examen.', 'Para el viernes habré aprobado el examen', 'Para el viernes habré aprobado el examen.'],
          hint: 'Para + срок; habré aprobado.',
          why: 'Para el viernes ya habré aprobado el examen.'
        },
        {
          type: 'choice',
          prompt: 'Какая форма верна?',
          options: ['haber terminado', 'habré terminado', 'he terminar', 'habría terminar'],
          answer: 1,
          why: 'Futuro perfecto: habré + participio.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: ¿___ terminado para las cinco? (tú)',
          answers: ['Habrás'],
          hint: 'Tú + futuro perfecto.',
          why: '¿Habrás terminado para las cinco?'
        },
        {
          type: 'choice',
          prompt: 'Для чего используется futuro perfecto?',
          options: ['Действие завершится к будущему моменту', 'Привычка в прошлом', 'Просьба', 'Сомнение в настоящем'],
          answer: 0,
          why: 'Habré terminado — завершу к определённому моменту.'
        }
      ]
    },
    {
      id: 'condicional-compuesto',
      icon: '🕰️',
      title: 'Condicional compuesto',
      es: 'El condicional compuesto',
      goal: 'Говорить о нереализованных возможностях и сожалениях.',
      minutes: 16,
      theory: [
        {
          title: 'Habría + participio',
          html: `<p>Формы: <b>habría, habrías, habría, habríamos, habríais, habrían</b> + причастие.</p>
            <p>Обозначает результат, который <b>не произошёл</b> в прошлом: <i>Habría estudiado más.</i> — «Я бы учился больше» (но не учился).</p>
            <p>Часто в паре с <b>si + pluscuamperfecto de subjuntivo</b>: <i>Si hubiera sabido, habría venido.</i></p>`,
          examples: [
            { es: 'Si lo hubiera sabido, habría venido.', ru: 'Если бы я знал, я бы пришёл.' },
            { es: 'Habría estudiado más.', ru: 'Я бы больше учился.' },
            { es: 'No habría hecho eso.', ru: 'Я бы этого не сделал.' }
          ]
        },
        {
          title: 'Сожаление и вежливость',
          html: `<p>Condicional compuesto выражает сожаление о прошлом: <i>Habría querido ir, pero no pude.</i> — «Я бы хотел пойти, но не смог».</p>
            <p>С <b>si</b> формы <b>hubiera / hubiese</b> равноправны: <i>Si hubiese llamado, habríamos hablado.</i></p>`,
          examples: [
            { es: 'Habría querido ir, pero no pude.', ru: 'Я бы хотел пойти, но не смог.' },
            { es: 'Si hubieras llamado, te habría ayudado.', ru: 'Если бы ты позвонил, я бы помог.' },
            { es: 'Habríamos llegado antes.', ru: 'Мы бы приехали раньше.' }
          ]
        }
      ],
      vocab: [
        { es: 'habría', ru: 'сделал бы (я/он)', pos: 'вспом. глагол' },
        { es: 'habrías', ru: 'сделал бы (ты)', pos: 'вспом. глагол' },
        { es: 'habríamos', ru: 'сделали бы (мы)', pos: 'вспом. глагол' },
        { es: 'habrían', ru: 'сделали бы (они)', pos: 'вспом. глагол' },
        { es: 'el condicional compuesto', ru: 'условное совершенное', pos: 'выражение' },
        { es: 'el arrepentimiento', ru: 'сожаление', pos: 'сущ., м. р.' },
        { es: 'la hipótesis', ru: 'гипотеза', pos: 'сущ., ж. р.' },
        { es: 'el pasado', ru: 'прошлое', pos: 'сущ., м. р.' },
        { es: 'la consecuencia', ru: 'следствие', pos: 'сущ., ж. р.' },
        { es: 'si hubiera', ru: 'если бы (я/он)', pos: 'выражение' },
        { es: 'si hubiese', ru: 'если бы (альт. форма)', pos: 'выражение' },
        { es: 'el resultado', ru: 'результат', pos: 'сущ., м. р.' },
        { es: 'la oportunidad', ru: 'возможность', pos: 'сущ., ж. р.' },
        { es: 'habría querido', ru: 'хотел бы', pos: 'выражение' },
        { es: 'no habría hecho', ru: 'не сделал бы', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: Si lo hubiera sabido, ___ . (venir, yo)',
          answers: ['habría venido'],
          hint: 'Habría + participio.',
          why: 'Si hubiera sabido, habría venido.'
        },
        {
          type: 'choice',
          prompt: '«Habría estudiado más» выражает…',
          options: ['реальное будущее', 'сожаление о прошлом', 'привычку', 'приказ'],
          answer: 1,
          why: 'Condicional compuesto — нереализованное прошлое/сожаление.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Si hubieras llamado, te ___ . (ayudar, yo)',
          answers: ['habría ayudado'],
          hint: 'Habría + participio.',
          why: 'Si hubieras llamado, te habría ayudado.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Мы бы приехали раньше.»',
          words: ['Habríamos', 'llegado', 'antes.'],
          answer: 'Habríamos llegado antes.',
          why: 'Habríamos + participio.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я бы этого не сделал.»',
          answers: ['No habría hecho eso', 'No habría hecho eso.', 'Yo no habría hecho eso', 'Yo no habría hecho eso.'],
          hint: 'Habría + hecho.',
          why: 'No habría hecho eso.'
        },
        {
          type: 'choice',
          prompt: 'Какая форма образует condicional compuesto?',
          options: ['habría + participio', 'había + participio', 'he + participio', 'habré + infinitivo'],
          answer: 0,
          why: 'Habría + participio: habría venido.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Si hubiéramos salido antes, ___ a tiempo. (llegar, nosotros)',
          answers: ['habríamos llegado'],
          hint: 'Habríamos + participio.',
          why: 'Si hubiéramos salido antes, habríamos llegado a tiempo.'
        },
        {
          type: 'choice',
          prompt: 'Какая пара форм равноправна после <b>si</b>?',
          options: ['hubiera / hubiese', 'habría / habré', 'he / había', 'haya / había'],
          answer: 0,
          why: 'Si hubiera / hubiese sabido — равноправные формы.'
        }
      ]
    },
    {
      id: 'verbos-cambio',
      icon: '🔄',
      title: 'Глаголы изменения',
      es: 'Los verbos de cambio',
      goal: 'Различать ponerse, volverse, hacerse, quedarse и convertirse.',
      minutes: 16,
      theory: [
        {
          title: 'Пять способов «стать»',
          html: `<ul>
              <li><b>ponerse</b> + прилагательное — временное состояние/эмоция: <i>Se puso rojo.</i></li>
              <li><b>volverse</b> + прилагательное — постепенное/устойчивое изменение, часто негативное: <i>Se volvió arrogante.</i></li>
              <li><b>hacerse</b> + профессия/религия/идеология — стать кем-то: <i>Se hizo médico.</i></li>
              <li><b>llegar a ser</b> — добиться, стать в результате усилий: <i>Llegó a ser director.</i></li>
              <li><b>convertirse en</b> — превратиться в: <i>Se convirtió en un gran artista.</i></li>
            </ul>`,
          examples: [
            { es: 'Se puso nervioso antes del examen.', ru: 'Он занервничал перед экзаменом.' },
            { es: 'Se hizo médico después de muchos años.', ru: 'Он стал врачом через много лет.' },
            { es: 'Se convirtió en un referente del arte.', ru: 'Он стал ориентиром в искусстве.' }
          ]
        },
        {
          title: 'Quedarse и другие нюансы',
          html: `<p><b>Quedarse</b> + прилагательное — «остаться/стать» в результате: <i>Se quedó sorprendido.</i> — «Он был удивлён». <b>Quedarse con</b> — оставить себе.</p>
            <p><b>Ponerse</b> — часто эмоции: <i>se puso triste, contento, rojo</i>. <b>Volverse</b> — характер: <i>se volvió serio</i>.</p>`,
          examples: [
            { es: 'Se quedó sorprendido al verla.', ru: 'Он удивился, увидев её.' },
            { es: 'Se volvió muy serio con los años.', ru: 'С годами он стал очень серьёзным.' },
            { es: 'Me puse contento con la noticia.', ru: 'Я обрадовался новости.' }
          ]
        }
      ],
      vocab: [
        { es: 'ponerse', ru: 'становиться (временно)', pos: 'возвратный' },
        { es: 'volverse', ru: 'становиться (постепенно)', pos: 'возвратный' },
        { es: 'hacerse', ru: 'становиться кем-то', pos: 'возвратный' },
        { es: 'llegar a ser', ru: 'добиться, стать', pos: 'конструкция' },
        { es: 'convertirse en', ru: 'превратиться в', pos: 'возвратный' },
        { es: 'quedarse', ru: 'остаться, стать', pos: 'возвратный' },
        { es: 'el cambio', ru: 'изменение', pos: 'сущ., м. р.' },
        { es: 'el estado', ru: 'состояние', pos: 'сущ., м. р.' },
        { es: 'la emoción', ru: 'эмоция', pos: 'сущ., ж. р.' },
        { es: 'la profesión', ru: 'профессия', pos: 'сущ., ж. р.' },
        { es: 'la fama', ru: 'слава', pos: 'сущ., ж. р.' },
        { es: 'rico', ru: 'богатый', pos: 'прил.' },
        { es: 'pobre', ru: 'бедный', pos: 'прил.' },
        { es: 'famoso', ru: 'известный', pos: 'прил.' },
        { es: 'nervioso', ru: 'нервный', pos: 'прил.' },
        { es: 'rojo', ru: 'красный', pos: 'прил.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Se ___ rojo cuando lo vio.',
          options: ['hizo', 'puso', 'volvió', 'convirtió'],
          answer: 1,
          why: 'Ponerse + эмоция/цвет: se puso rojo.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Se ___ médico. (hacerse)',
          answers: ['hizo'],
          hint: 'Профессия → hacerse.',
          why: 'Se hizo médico — он стал врачом.'
        },
        {
          type: 'choice',
          prompt: 'Con los años, se ___ muy serio.',
          options: ['hizo', 'puso', 'volvió', 'quedó'],
          answer: 2,
          why: 'Постепенное изменение характера → volverse: se volvió serio.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Se ___ en un gran artista. (convertirse)',
          answers: ['convirtió'],
          hint: 'Convertirse en + существительное.',
          why: 'Se convirtió en un gran artista.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Он занервничал перед экзаменом.»',
          words: ['Se', 'puso', 'nervioso', 'antes', 'del', 'examen.'],
          answer: 'Se puso nervioso antes del examen.',
          why: 'Ponerse nervioso — занервничать.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Он стал врачом.»',
          answers: ['Se hizo médico', 'Se hizo médico.', 'Llegó a ser médico', 'Llegó a ser médico.'],
          hint: 'Hacerse + профессия.',
          why: 'Se hizo médico.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>llegar a ser</b>?',
          options: ['временно стать', 'добиться и стать', 'превратиться', 'остаться'],
          answer: 1,
          why: 'Llegar a ser — стать в результате усилий.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Se ___ sorprendido al verla. (quedarse)',
          answers: ['quedó'],
          hint: 'Quedarse + прилагательное.',
          why: 'Se quedó sorprendido — он удивился.'
        }
      ]
    }
  ]
};
