/* Четвёртая волна: прилагательные и глаголы (A2–B1). */

const EXTRA_TOPICS_7 = {
  A2: [
    {
      id: 'adjetivos-concordancia',
      icon: '🎨',
      title: 'Прилагательные: согласование',
      es: 'Adjetivos: concordancia y posición',
      goal: 'Согласовывать прилагательные с существительными и ставить их в правильное место.',
      minutes: 13,
      theory: [
        {
          title: 'Род и число',
          html: `<p>Прилагательное согласуется с существительным в роде и числе:</p>
            <table class="mini-table">
              <tr><th></th><th>м. р. ед.</th><th>ж. р. ед.</th><th>м. р. мн.</th><th>ж. р. мн.</th></tr>
              <tr><td>alto</td><td>alto</td><td>alta</td><td>altos</td><td>altas</td></tr>
              <tr><td>interesante</td><td>interesante</td><td>interesante</td><td>interesantes</td><td>interesantes</td></tr>
              <tr><td>feliz</td><td>feliz</td><td>feliz</td><td>felices</td><td>felices</td></tr>
            </table>
            <p>Прилагательные на <b>-e</b> и согласную не меняются по роду, но получают <b>-s</b> во множественном числе.</p>`,
          examples: [
            { es: 'La casa es blanca.', ru: 'Дом белый.' },
            { es: 'Los libros son nuevos.', ru: 'Книги новые.' },
            { es: 'Una persona feliz.', ru: 'Счастливый человек.' }
          ]
        },
        {
          title: 'Место и краткие формы',
          html: `<p>Обычно прилагательное стоит <b>после</b> существительного: <i>un coche rojo</i>. Но некоторые ставятся перед: <i>un buen libro</i>, <i>una gran ciudad</i>.</p>
            <p>Перед существительным мужского рода единственного числа: <b>bueno → buen</b>, <b>malo → mal</b>, <b>primero → primer</b>, <b>tercero → tercer</b>, <b>grande → gran</b> (в значении «великий»).</p>`,
          examples: [
            { es: 'Es un buen estudiante.', ru: 'Он хороший студент.' },
            { es: 'Es una gran ciudad.', ru: 'Это большой/великий город.' },
            { es: 'Es el primer día.', ru: 'Это первый день.' }
          ]
        }
      ],
      vocab: [
        { es: 'alto', ru: 'высокий', pos: 'прил.' },
        { es: 'bajo', ru: 'низкий', pos: 'прил.' },
        { es: 'guapo', ru: 'красивый', pos: 'прил.' },
        { es: 'feo', ru: 'некрасивый', pos: 'прил.' },
        { es: 'simpático', ru: 'милый, приятный', pos: 'прил.' },
        { es: 'antipático', ru: 'неприятный', pos: 'прил.' },
        { es: 'tranquilo', ru: 'спокойный', pos: 'прил.' },
        { es: 'nervioso', ru: 'нервный', pos: 'прил.' },
        { es: 'contento', ru: 'довольный', pos: 'прил.' },
        { es: 'triste', ru: 'грустный', pos: 'прил.' },
        { es: 'nuevo', ru: 'новый', pos: 'прил.' },
        { es: 'viejo', ru: 'старый', pos: 'прил.' },
        { es: 'joven', ru: 'молодой', pos: 'прил.' },
        { es: 'grande', ru: 'большой', pos: 'прил.' },
        { es: 'pequeño', ru: 'маленький', pos: 'прил.' },
        { es: 'bueno', ru: 'хороший', pos: 'прил.' },
        { es: 'malo', ru: 'плохой', pos: 'прил.' },
        { es: 'difícil', ru: 'сложный', pos: 'прил.' },
        { es: 'fácil', ru: 'лёгкий', pos: 'прил.' },
        { es: 'interesante', ru: 'интересный', pos: 'прил.' },
        { es: 'aburrido', ru: 'скучный', pos: 'прил.' },
        { es: 'divertido', ru: 'весёлый', pos: 'прил.' },
        { es: 'español', ru: 'испанский', pos: 'прил.' },
        { es: 'mexicano', ru: 'мексиканский', pos: 'прил.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'La casa es ___ .',
          options: ['blanco', 'blanca', 'blancos', 'blancas'],
          answer: 1,
          why: 'Casa — женский род: la casa blanca.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Los libros son ___ . (новые)',
          answers: ['nuevos'],
          hint: 'Libros — мужской род, мн. ч.',
          why: 'Los libros son nuevos.'
        },
        {
          type: 'choice',
          prompt: 'Выберите правильный вариант: un ___ problema',
          options: ['grande', 'gran', 'grandes', 'gran problema'],
          answer: 1,
          why: 'Перед существительным мужского рода единственного числа grande → gran.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Mi hermano es ___ . (высокий)',
          answers: ['alto'],
          hint: 'Мужской род.',
          why: 'Mi hermano es alto.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Это очень красивый город.»',
          words: ['Es', 'una', 'ciudad', 'muy', 'bonita.'],
          answer: 'Es una ciudad muy bonita.',
          why: 'Bonita согласуется с ciudad; muy ставится перед прилагательным.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Это интересная книга.»',
          answers: ['Es un libro interesante', 'Es un libro interesante.', 'Es una novela interesante', 'Es una novela interesante.'],
          hint: 'Interesante не меняется по роду.',
          why: 'Es un libro interesante / una novela interesante.'
        }
      ]
    },
    {
      id: 'adjetivos-grados',
      icon: '📐',
      title: 'Прилагательные: степени и предлоги',
      es: 'Adjetivos: grados y preposiciones',
      goal: 'Сравнивать, усиливать прилагательные и использовать их с предлогами.',
      minutes: 14,
      theory: [
        {
          title: 'Сравнение и превосходная степень',
          html: `<p><b>más / menos + прилагательное + que</b>; <b>tan + прилагательное + como</b>; превосходная: <b>el / la más + прилагательное</b>.</p>
            <p>Неправильные: <b>mejor</b> (лучше), <b>peor</b> (хуже), <b>mayor</b> (старше), <b>menor</b> (младше).</p>
            <p>Абсолютная степень: <b>-ísimo</b>: <i>altísimo, dificilísimo, carísimo</i>.</p>`,
          examples: [
            { es: 'Este examen es más difícil que el anterior.', ru: 'Этот экзамен сложнее предыдущего.' },
            { es: 'Es el mejor restaurante de la ciudad.', ru: 'Это лучший ресторан в городе.' },
            { es: 'El hotel era carísimo.', ru: 'Отель был очень дорогим.' }
          ]
        },
        {
          title: 'Прилагательное + предлог',
          html: `<p>Некоторые прилагательные требуют определённый предлог:</p>
            <ul>
              <li><b>orgulloso de</b> — гордый чем-то;</li>
              <li><b>interesado en</b> — заинтересованный в;</li>
              <li><b>lleno de</b> — полный чего-то;</li>
              <li><b>harto de</b> — сытый по горло;</li>
              <li><b>parecido a</b> — похожий на;</li>
              <li><b>capaz de</b> — способный на.</li>
            </ul>`,
          examples: [
            { es: 'Estoy orgulloso de mi hermano.', ru: 'Я горжусь своим братом.' },
            { es: 'La sala está llena de gente.', ru: 'Зал полон людей.' },
            { es: 'Es capaz de hacerlo.', ru: 'Он способен это сделать.' }
          ]
        }
      ],
      vocab: [
        { es: 'mejor', ru: 'лучший, лучше', pos: 'прил.' },
        { es: 'peor', ru: 'худший, хуже', pos: 'прил.' },
        { es: 'mayor', ru: 'старший, больше', pos: 'прил.' },
        { es: 'menor', ru: 'младший, меньше', pos: 'прил.' },
        { es: 'altísimo', ru: 'очень высокий', pos: 'прил.' },
        { es: 'dificilísimo', ru: 'очень сложный', pos: 'прил.' },
        { es: 'carísimo', ru: 'очень дорогой', pos: 'прил.' },
        { es: 'orgulloso de', ru: 'гордый чем-то', pos: 'прил. + предлог' },
        { es: 'interesado en', ru: 'заинтересованный в', pos: 'прил. + предлог' },
        { es: 'lleno de', ru: 'полный чего-то', pos: 'прил. + предлог' },
        { es: 'harto de', ru: 'сытый по горло', pos: 'прил. + предлог' },
        { es: 'parecido a', ru: 'похожий на', pos: 'прил. + предлог' },
        { es: 'capaz de', ru: 'способный на', pos: 'прил. + предлог' },
        { es: 'satisfecho con', ru: 'довольный чем-то', pos: 'прил. + предлог' },
        { es: 'agradecido por', ru: 'благодарный за', pos: 'прил. + предлог' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте слово: Este examen es ___ difícil que el anterior.',
          answers: ['más'],
          hint: 'Сравнение «более».',
          why: 'Más difícil que — сложнее, чем.'
        },
        {
          type: 'choice',
          prompt: 'Es el ___ restaurante de la ciudad.',
          options: ['mejor', 'más bueno', 'buenísimo', 'mayor'],
          answer: 0,
          why: 'Лучший ресторан — el mejor restaurante.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: El hotel era ___ . (очень дорогой)',
          answers: ['carísimo'],
          hint: 'Абсолютная степень от caro.',
          why: 'Caro → carísimo.'
        },
        {
          type: 'choice',
          prompt: 'Estoy orgulloso ___ mi hermano.',
          options: ['de', 'en', 'a', 'con'],
          answer: 0,
          why: 'Orgulloso de — гордиться кем-то.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Это самый красивый город в стране.»',
          words: ['Es', 'la', 'ciudad', 'más', 'bonita', 'del', 'país.'],
          answer: 'Es la ciudad más bonita del país.',
          why: 'Превосходная степень: la más bonita de…'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я очень доволен результатом.»',
          answers: ['Estoy muy satisfecho con el resultado', 'Estoy muy satisfecho con el resultado.', 'Estoy muy contento con el resultado', 'Estoy muy contento con el resultado.'],
          hint: 'Satisfecho con / contento con.',
          why: 'Estoy muy satisfecho / contento con el resultado.'
        }
      ]
    }
  ],
  B1: [
    {
      id: 'verbos-movimiento',
      icon: '🚶',
      title: 'Глаголы движения',
      es: 'Los verbos de movimiento',
      goal: 'Не путать ir/venir, llevar/traer, llegar/salir и описывать маршрут.',
      minutes: 14,
      theory: [
        {
          title: 'Туда и сюда',
          html: `<ul>
              <li><b>ir</b> — идти/ехать <i>от говорящего</i>: <i>Voy a casa.</i></li>
              <li><b>venir</b> — приходить <i>к говорящему</i>: <i>Ven aquí.</i></li>
              <li><b>llevar</b> — нести/везти <i>туда</i>: <i>Llevo el libro a la escuela.</i></li>
              <li><b>traer</b> — приносить <i>сюда</i>: <i>Trae el libro aquí.</i></li>
            </ul>`,
          examples: [
            { es: 'Voy al centro.', ru: 'Я иду в центр.' },
            { es: 'Ven a mi casa.', ru: 'Приходи ко мне домой.' },
            { es: 'Lleva estos documentos a la oficina.', ru: 'Отнеси эти документы в офис.' }
          ]
        },
        {
          title: 'Прибытие, уход и маршрут',
          html: `<p><b>llegar</b> — прибывать, <b>salir</b> — уходить/уезжать, <b>volver/regresar</b> — возвращаться, <b>subir</b> — подниматься, <b>bajar</b> — спускаться, <b>entrar</b> — входить, <b>cruzar</b> — переходить, <b>seguir</b> — продолжать, <b>girar</b> — поворачивать.</p>
            <p><b>ir a</b> + место, <b>ir en</b> + транспорт, <b>venir de</b> + место.</p>`,
          examples: [
            { es: 'El tren llega a las ocho.', ru: 'Поезд прибывает в восемь.' },
            { es: 'Salgo de casa a las siete.', ru: 'Я выхожу из дома в семь.' },
            { es: 'Gira a la derecha y sigue todo recto.', ru: 'Поверни направо и иди прямо.' }
          ]
        }
      ],
      vocab: [
        { es: 'ir', ru: 'идти, ехать', pos: 'глагол' },
        { es: 'venir', ru: 'приходить', pos: 'глагол' },
        { es: 'llevar', ru: 'нести, везти туда', pos: 'глагол' },
        { es: 'traer', ru: 'приносить сюда', pos: 'глагол' },
        { es: 'llegar', ru: 'прибывать', pos: 'глагол' },
        { es: 'salir', ru: 'выходить, уезжать', pos: 'глагол' },
        { es: 'volver', ru: 'возвращаться', pos: 'глагол' },
        { es: 'regresar', ru: 'возвращаться', pos: 'глагол' },
        { es: 'caminar', ru: 'идти пешком', pos: 'глагол' },
        { es: 'andar', ru: 'ходить, двигаться', pos: 'глагол' },
        { es: 'conducir', ru: 'водить', pos: 'глагол' },
        { es: 'subir', ru: 'подниматься', pos: 'глагол' },
        { es: 'bajar', ru: 'спускаться', pos: 'глагол' },
        { es: 'entrar', ru: 'входить', pos: 'глагол' },
        { es: 'cruzar', ru: 'переходить', pos: 'глагол' },
        { es: 'seguir', ru: 'продолжать, следовать', pos: 'глагол' },
        { es: 'girar', ru: 'поворачивать', pos: 'глагол' },
        { es: 'viajar', ru: 'путешествовать', pos: 'глагол' },
        { es: 'quedarse', ru: 'оставаться', pos: 'возвратный' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: '___ aquí, por favor. (ко мне)',
          options: ['Ven', 'Ve', 'Lleva', 'Sal'],
          answer: 0,
          why: 'Ven — приходи сюда, к говорящему.'
        },
        {
          type: 'choice',
          prompt: '___ estos libros a la biblioteca. (туда)',
          options: ['Trae', 'Lleva', 'Ven', 'Llega'],
          answer: 1,
          why: 'Llevar — нести туда, от говорящего.'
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
          prompt: 'El tren ___ a las ocho.',
          options: ['sale', 'llega', 'viene', 'sube'],
          answer: 1,
          why: 'Поезд прибывает: llega.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Я еду на вокзал на метро.»',
          words: ['Voy', 'a', 'la', 'estación', 'en', 'metro.'],
          answer: 'Voy a la estación en metro.',
          why: 'Ir a + место, ir en + транспорт.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я иду домой.»',
          answers: ['Voy a casa', 'Voy a casa.', 'Me voy a casa', 'Me voy a casa.'],
          hint: 'Ir a casa.',
          why: 'Voy a casa.'
        }
      ]
    },
    {
      id: 'verbos-modales',
      icon: '🎚️',
      title: 'Модальные глаголы',
      es: 'Los verbos modales',
      goal: 'Выражать возможность, обязанность, желание и запрет.',
      minutes: 14,
      theory: [
        {
          title: 'Poder, deber, querer, saber',
          html: `<ul>
              <li><b>poder + инф.</b> — мочь, иметь возможность: <i>Puedo ayudar.</i></li>
              <li><b>deber + инф.</b> — быть должным (морально): <i>Debes descansar.</i></li>
              <li><b>querer + инф.</b> — хотеть: <i>Quiero aprender.</i></li>
              <li><b>saber + инф.</b> — уметь: <i>Sé nadar.</i></li>
            </ul>
            <p><b>Tener que</b> — личная обязанность, <b>hay que</b> — общая необходимость.</p>`,
          examples: [
            { es: 'No puedo venir hoy.', ru: 'Я не могу прийти сегодня.' },
            { es: 'Debes beber más agua.', ru: 'Тебе нужно пить больше воды.' },
            { es: 'Sé conducir.', ru: 'Я умею водить.' }
          ]
        },
        {
          title: 'Нюансы и вежливость',
          html: `<p><b>Deber</b> — моральный долг, <b>tener que</b> — конкретная необходимость. <b>No debes</b> — «не следует», <b>no tienes que</b> — «не обязан».</p>
            <p>Вежливость: <b>¿Podrías…?</b>, <b>¿Podría…?</b>, <b>Me gustaría…</b></p>
            <p><b>Preferir, intentar, conseguir, evitar</b> + инфинитив.</p>`,
          examples: [
            { es: 'No debes fumar aquí.', ru: 'Здесь не следует курить.' },
            { es: 'No tienes que venir.', ru: 'Ты не обязан приходить.' },
            { es: '¿Podrías ayudarme?', ru: 'Не мог бы ты помочь?' }
          ]
        }
      ],
      vocab: [
        { es: 'poder', ru: 'мочь', pos: 'глагол' },
        { es: 'deber', ru: 'быть должным', pos: 'глагол' },
        { es: 'querer', ru: 'хотеть', pos: 'глагол' },
        { es: 'saber', ru: 'уметь, знать', pos: 'глагол' },
        { es: 'tener que', ru: 'быть обязанным', pos: 'конструкция' },
        { es: 'hay que', ru: 'нужно, надо', pos: 'конструкция' },
        { es: 'necesitar', ru: 'нуждаться', pos: 'глагол' },
        { es: 'soler', ru: 'обычно делать', pos: 'глагол' },
        { es: 'intentar', ru: 'пытаться', pos: 'глагол' },
        { es: 'conseguir', ru: 'добиваться', pos: 'глагол' },
        { es: 'evitar', ru: 'избегать', pos: 'глагол' },
        { es: 'permitir', ru: 'разрешать', pos: 'глагол' },
        { es: 'prohibir', ru: 'запрещать', pos: 'глагол' },
        { es: 'preferir', ru: 'предпочитать', pos: 'глагол' },
        { es: 'esperar', ru: 'надеяться, ждать', pos: 'глагол' },
        { es: 'decidir', ru: 'решать', pos: 'глагол' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму poder: No ___ venir hoy. (yo)',
          answers: ['puedo'],
          hint: 'o → ue.',
          why: 'No puedo venir hoy.'
        },
        {
          type: 'choice',
          prompt: '___ estudiar para aprobar. (я должен)',
          options: ['Debo', 'Puedo', 'Quiero', 'Sé'],
          answer: 0,
          why: 'Debo estudiar — я должен учиться.'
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
          prompt: 'Что означает <b>Sé nadar</b>?',
          options: ['Я хочу плавать', 'Я умею плавать', 'Мне можно плавать', 'Я должен плавать'],
          answer: 1,
          why: 'Saber + инфинитив — уметь делать.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Мне нужно закончить проект.»',
          words: ['Tengo', 'que', 'terminar', 'el', 'proyecto.'],
          answer: 'Tengo que terminar el proyecto.',
          why: 'Tener que + инфинитив.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Мне нужно рано встать.»',
          answers: ['Tengo que levantarme temprano', 'Tengo que levantarme temprano.', 'Debo levantarme temprano', 'Debo levantarme temprano.'],
          hint: 'Tener que / deber + levantarse.',
          why: 'Tengo que / debo levantarme temprano.'
        }
      ]
    }
  ]
};
