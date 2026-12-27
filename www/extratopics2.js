/* Вторая волна дополнительных тем. Подключается перед content.js. */

const EXTRA_TOPICS_2 = {
  A0: [
    {
      id: 'animales',
      icon: '🐾',
      title: 'Животные и питомцы',
      es: 'Los animales y las mascotas',
      goal: 'Рассказать о питомце, его привычках и любимых животных.',
      minutes: 11,
      theory: [
        {
          title: 'Домашние и дикие животные',
          html: `<p><b>La mascota</b> — домашний питомец. <b>El animal doméstico</b> живёт с человеком, <b>el animal salvaje</b> — дикое животное.</p>
            <p>С питомцами используем <b>tener</b>: <i>Tengo un perro.</i> «У меня есть собака». Для наличия чего-то — <b>hay</b>: <i>Hay muchos animales en el zoo.</i></p>
            <p>Прилагательные согласуются: <i>un perro pequeño</i>, <i>una gata negra</i>, <i>animales salvajes</i>.</p>`,
          examples: [
            { es: 'Tengo un gato y dos peces.', ru: 'У меня есть кот и две рыбы.' },
            { es: 'Mi mascota es muy simpática.', ru: 'Мой питомец очень милый.' },
            { es: 'En el zoo hay animales salvajes.', ru: 'В зоопарке есть дикие животные.' }
          ]
        },
        {
          title: 'Что делают животные',
          html: `<p>Полезные глаголы: <b>comer</b> (есть), <b>beber</b> (пить), <b>dormir</b> (спать, o → ue), <b>jugar</b> (играть, u → ue), <b>ladrar</b> (лаять), <b>maullar</b> (мяукать), <b>volar</b> (летать).</p>
            <p>Вопрос о питомце: <b>¿Tienes mascota?</b> — У тебя есть питомец? <b>¿Cómo se llama?</b> — Как его зовут?</p>`,
          examples: [
            { es: 'El perro ladra por la noche.', ru: 'Собака лает ночью.' },
            { es: 'El gato duerme en el sofá.', ru: 'Кот спит на диване.' },
            { es: 'Los pájaros vuelan.', ru: 'Птицы летают.' }
          ]
        }
      ],
      vocab: [
        { es: 'el animal', ru: 'животное', pos: 'сущ., м. р.' },
        { es: 'la mascota', ru: 'домашний питомец', pos: 'сущ., ж. р.' },
        { es: 'el perro', ru: 'собака', pos: 'сущ., м. р.' },
        { es: 'el gato', ru: 'кот', pos: 'сущ., м. р.' },
        { es: 'el pájaro', ru: 'птица', pos: 'сущ., м. р.' },
        { es: 'el pez', ru: 'рыба', pos: 'сущ., м. р.' },
        { es: 'el conejo', ru: 'кролик', pos: 'сущ., м. р.' },
        { es: 'el hámster', ru: 'хомяк', pos: 'сущ., м. р.' },
        { es: 'la tortuga', ru: 'черепаха', pos: 'сущ., ж. р.' },
        { es: 'el caballo', ru: 'лошадь', pos: 'сущ., м. р.' },
        { es: 'la vaca', ru: 'корова', pos: 'сущ., ж. р.' },
        { es: 'el cerdo', ru: 'свинья', pos: 'сущ., м. р.' },
        { es: 'la oveja', ru: 'овца', pos: 'сущ., ж. р.' },
        { es: 'la gallina', ru: 'курица', pos: 'сущ., ж. р.' },
        { es: 'el pato', ru: 'утка', pos: 'сущ., м. р.' },
        { es: 'el ratón', ru: 'мышь', pos: 'сущ., м. р.' },
        { es: 'el león', ru: 'лев', pos: 'сущ., м. р.' },
        { es: 'el tigre', ru: 'тигр', pos: 'сущ., м. р.' },
        { es: 'el elefante', ru: 'слон', pos: 'сущ., м. р.' },
        { es: 'el oso', ru: 'медведь', pos: 'сущ., м. р.' },
        { es: 'el lobo', ru: 'волк', pos: 'сущ., м. р.' },
        { es: 'el zorro', ru: 'лиса', pos: 'сущ., м. р.' },
        { es: 'el mono', ru: 'обезьяна', pos: 'сущ., м. р.' },
        { es: 'el delfín', ru: 'дельфин', pos: 'сущ., м. р.' },
        { es: 'la mariposa', ru: 'бабочка', pos: 'сущ., ж. р.' },
        { es: 'la abeja', ru: 'пчела', pos: 'сущ., ж. р.' },
        { es: 'salvaje', ru: 'дикий', pos: 'прил.' },
        { es: 'doméstico', ru: 'домашний', pos: 'прил.' },
        { es: 'ladrar', ru: 'лаять', pos: 'глагол' },
        { es: 'maullar', ru: 'мяукать', pos: 'глагол' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Tengo ___ perro.',
          options: ['un', 'una', 'unos', 'unas'],
          answer: 0,
          why: 'Perro — мужской род, единственное число: un perro.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму dormir: El gato ___ en el sofá.',
          answers: ['duerme'],
          hint: 'o → ue.',
          why: 'Dormir → duerme: кот спит.'
        },
        {
          type: 'choice',
          prompt: 'Me ___ los animales.',
          options: ['gusta', 'gustan', 'gusto', 'gustas'],
          answer: 1,
          why: 'Los animales — множественное число: me gustan.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Мой питомец очень милый.»',
          words: ['Mi', 'mascota', 'es', 'muy', 'simpática.'],
          answer: 'Mi mascota es muy simpática.',
          why: 'Mascota — женский род: simpática.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «У меня есть кошка.»',
          answers: ['Tengo un gato', 'Tengo un gato.', 'Tengo una gata', 'Tengo una gata.'],
          hint: 'Tener + gato.',
          why: 'Tengo un gato / una gata.'
        },
        {
          type: 'choice',
          prompt: 'Что делает собака?',
          options: ['maúlla', 'ladra', 'vuela', 'nada'],
          answer: 1,
          why: 'Ladrar — лаять. Maullar — мяукать (кошка).'
        }
      ]
    },
    {
      id: 'comida-diaria',
      icon: '🍽️',
      title: 'Еда и приёмы пищи',
      es: 'La comida y las comidas',
      goal: 'Назвать продукты, рассказать о завтраке и заказать еду.',
      minutes: 12,
      theory: [
        {
          title: 'Приёмы пищи и продукты',
          html: `<p><b>El desayuno</b> — завтрак, <b>el almuerzo</b> — обед, <b>la cena</b> — ужин, <b>la merienda</b> — полдник.</p>
            <p>Продукты: <b>el pan</b>, <b>la leche</b>, <b>el queso</b>, <b>el huevo</b>, <b>la carne</b>, <b>el pescado</b>, <b>el arroz</b>, <b>la fruta</b>, <b>la verdura</b>.</p>
            <p><b>Tener hambre</b> — быть голодным, <b>tener sed</b> — хотеть пить.</p>`,
          examples: [
            { es: 'En el desayuno tomo pan y leche.', ru: 'На завтрак я ем хлеб и пью молоко.' },
            { es: 'Tengo hambre y sed.', ru: 'Я голоден и хочу пить.' },
            { es: 'La cena está lista.', ru: 'Ужин готов.' }
          ]
        },
        {
          title: 'Заказ еды',
          html: `<p><b>Quiero / Quisiera</b> + существительное — «я хочу / хотел бы». <b>Pedir</b> — заказывать. <b>Para mí, …</b> — «мне, пожалуйста…».</p>
            <p><b>La cuenta</b> — счёт, <b>el menú</b> — меню, <b>el camarero</b> — официант. <b>Hay</b> — «есть»: <i>¿Hay sopa?</i></p>`,
          examples: [
            { es: 'Quiero una ensalada y agua.', ru: 'Я хочу салат и воду.' },
            { es: '¿Me trae la cuenta, por favor?', ru: 'Принесите счёт, пожалуйста.' },
            { es: 'Para mí, arroz con pollo.', ru: 'Мне рис с курицей.' }
          ]
        }
      ],
      vocab: [
        { es: 'el desayuno', ru: 'завтрак', pos: 'сущ., м. р.' },
        { es: 'el almuerzo', ru: 'обед', pos: 'сущ., м. р.' },
        { es: 'la cena', ru: 'ужин', pos: 'сущ., ж. р.' },
        { es: 'la merienda', ru: 'полдник', pos: 'сущ., ж. р.' },
        { es: 'el pan', ru: 'хлеб', pos: 'сущ., м. р.' },
        { es: 'la leche', ru: 'молоко', pos: 'сущ., ж. р.' },
        { es: 'el queso', ru: 'сыр', pos: 'сущ., м. р.' },
        { es: 'el huevo', ru: 'яйцо', pos: 'сущ., м. р.' },
        { es: 'la carne', ru: 'мясо', pos: 'сущ., ж. р.' },
        { es: 'el pollo', ru: 'курица', pos: 'сущ., м. р.' },
        { es: 'el pescado', ru: 'рыба', pos: 'сущ., м. р.' },
        { es: 'el arroz', ru: 'рис', pos: 'сущ., м. р.' },
        { es: 'la pasta', ru: 'макароны', pos: 'сущ., ж. р.' },
        { es: 'la sopa', ru: 'суп', pos: 'сущ., ж. р.' },
        { es: 'la ensalada', ru: 'салат', pos: 'сущ., ж. р.' },
        { es: 'la fruta', ru: 'фрукты', pos: 'сущ., ж. р.' },
        { es: 'la verdura', ru: 'овощи', pos: 'сущ., ж. р.' },
        { es: 'el agua', ru: 'вода', pos: 'сущ., ж. р.' },
        { es: 'el café', ru: 'кофе', pos: 'сущ., м. р.' },
        { es: 'el té', ru: 'чай', pos: 'сущ., м. р.' },
        { es: 'el zumo', ru: 'сок', pos: 'сущ., м. р.' },
        { es: 'el postre', ru: 'десерт', pos: 'сущ., м. р.' },
        { es: 'la tarta', ru: 'торт', pos: 'сущ., ж. р.' },
        { es: 'el helado', ru: 'мороженое', pos: 'сущ., м. р.' },
        { es: 'tener hambre', ru: 'быть голодным', pos: 'выражение' },
        { es: 'tener sed', ru: 'хотеть пить', pos: 'выражение' },
        { es: 'pedir', ru: 'заказывать, просить', pos: 'глагол' },
        { es: 'querer', ru: 'хотеть', pos: 'глагол' },
        { es: 'la cuenta', ru: 'счёт', pos: 'сущ., ж. р.' },
        { es: 'el menú', ru: 'меню', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте слово: Tengo ___ . (я голоден)',
          answers: ['hambre'],
          hint: 'Tener + …',
          why: 'Tener hambre — быть голодным.'
        },
        {
          type: 'choice',
          prompt: '___ un café, por favor.',
          options: ['Quiero', 'Quiere', 'Quieres', 'Quieren'],
          answer: 0,
          why: 'От первого лица: quiero — «я хочу».'
        },
        {
          type: 'choice',
          prompt: '¿Qué ___ en el desayuno? (ты ешь)',
          options: ['comes', 'como', 'come', 'comemos'],
          answer: 0,
          why: 'Comer → comes для tú.'
        },
        {
          type: 'order',
          prompt: 'Соберите фразу «Я хочу салат и воду.»',
          words: ['Quiero', 'una', 'ensalada', 'y', 'agua.'],
          answer: 'Quiero una ensalada y agua.',
          why: 'Quiero + существительные.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я хочу чай.»',
          answers: ['Quiero un té', 'Quiero un té.', 'Quiero té', 'Quiero té.'],
          hint: 'Querer + té.',
          why: 'Quiero un té / quiero té.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>la cuenta</b>?',
          options: ['меню', 'счёт', 'официант', 'десерт'],
          answer: 1,
          why: 'La cuenta — счёт. El menú — меню.'
        }
      ]
    }
  ],
  A1: [
    {
      id: 'profesiones',
      icon: '👩‍⚕️',
      title: 'Профессии и работа',
      es: 'Las profesiones',
      goal: 'Назвать профессию, место работы и рассказать, чем занимаешься.',
      minutes: 13,
      theory: [
        {
          title: 'Профессии и ser',
          html: `<p>Профессия с <b>ser</b> обычно без артикля: <i>Soy ingeniero. Ella es profesora.</i> Но с определением артикль нужен: <i>Es una profesora muy buena.</i></p>
            <p>Многие профессии имеют мужскую и женскую форму: <i>el médico / la médica</i>, <i>el profesor / la profesora</i>, <i>el dependiente / la dependienta</i>.</p>`,
          examples: [
            { es: 'Mi padre es médico.', ru: 'Мой отец — врач.' },
            { es: 'Soy estudiante de ingeniería.', ru: 'Я студент инженерного факультета.' },
            { es: 'Ella es una abogada excelente.', ru: 'Она отличный адвокат.' }
          ]
        },
        {
          title: 'Где и кем работать',
          html: `<p><b>Trabajar en</b> + место: <i>Trabajo en un hospital.</i> <b>Trabajar de</b> + профессия: <i>Trabajo de camarero.</i></p>
            <p>Вопрос: <b>¿A qué te dedicas?</b> — Чем ты занимаешься? <b>¿Dónde trabajas?</b> — Где ты работаешь?</p>
            <p><b>Tener que</b> + инфинитив — «должен»: <i>Tengo que trabajar el sábado.</i></p>`,
          examples: [
            { es: 'Trabajo en una escuela.', ru: 'Я работаю в школе.' },
            { es: 'Trabaja de cocinero en un restaurante.', ru: 'Он работает поваром в ресторане.' },
            { es: '¿A qué te dedicas?', ru: 'Чем ты занимаешься?' }
          ]
        }
      ],
      vocab: [
        { es: 'la profesión', ru: 'профессия', pos: 'сущ., ж. р.' },
        { es: 'el médico', ru: 'врач', pos: 'сущ., м. р.' },
        { es: 'la médica', ru: 'врач (женщина)', pos: 'сущ., ж. р.' },
        { es: 'el profesor', ru: 'преподаватель', pos: 'сущ., м. р.' },
        { es: 'la profesora', ru: 'преподавательница', pos: 'сущ., ж. р.' },
        { es: 'el ingeniero', ru: 'инженер', pos: 'сущ., м. р.' },
        { es: 'la ingeniera', ru: 'инженер (женщина)', pos: 'сущ., ж. р.' },
        { es: 'el abogado', ru: 'адвокат', pos: 'сущ., м. р.' },
        { es: 'la abogada', ru: 'адвокатесса', pos: 'сущ., ж. р.' },
        { es: 'el cocinero', ru: 'повар', pos: 'сущ., м. р.' },
        { es: 'la cocinera', ru: 'повариха', pos: 'сущ., ж. р.' },
        { es: 'el camarero', ru: 'официант', pos: 'сущ., м. р.' },
        { es: 'la camarera', ru: 'официантка', pos: 'сущ., ж. р.' },
        { es: 'el dependiente', ru: 'продавец', pos: 'сущ., м. р.' },
        { es: 'la dependienta', ru: 'продавщица', pos: 'сущ., ж. р.' },
        { es: 'el conductor', ru: 'водитель', pos: 'сущ., м. р.' },
        { es: 'la conductora', ru: 'водительница', pos: 'сущ., ж. р.' },
        { es: 'el policía', ru: 'полицейский', pos: 'сущ., м. р.' },
        { es: 'el bombero', ru: 'пожарный', pos: 'сущ., м. р.' },
        { es: 'el periodista', ru: 'журналист', pos: 'сущ., м. р.' },
        { es: 'la periodista', ru: 'журналистка', pos: 'сущ., ж. р.' },
        { es: 'el artista', ru: 'художник, артист', pos: 'сущ., м. р.' },
        { es: 'el científico', ru: 'учёный', pos: 'сущ., м. р.' },
        { es: 'la científica', ru: 'учёная', pos: 'сущ., ж. р.' },
        { es: 'el agricultor', ru: 'фермер', pos: 'сущ., м. р.' },
        { es: 'la agricultora', ru: 'фермерша', pos: 'сущ., ж. р.' },
        { es: 'el empresario', ru: 'предприниматель', pos: 'сущ., м. р.' },
        { es: 'la empresaria', ru: 'предпринимательница', pos: 'сущ., ж. р.' },
        { es: 'trabajar de', ru: 'работать кем-то', pos: 'выражение' },
        { es: 'dedicarse a', ru: 'заниматься чем-то', pos: 'возвратный' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте слово: Soy ___ . (врач, мужчина)',
          answers: ['médico'],
          hint: 'Мужская форма.',
          why: 'Soy médico — «я врач».'
        },
        {
          type: 'choice',
          prompt: 'Mi madre es ___ .',
          options: ['profesor', 'profesora', 'profesores', 'profesoras'],
          answer: 1,
          why: 'Madre — женский род: profesora.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Trabajo ___ un hospital.',
          answers: ['en'],
          hint: '«В» месте.',
          why: 'Trabajar en un hospital — работать в больнице.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Мой брат — инженер.»',
          words: ['Mi', 'hermano', 'es', 'ingeniero.'],
          answer: 'Mi hermano es ingeniero.',
          why: 'Профессия с ser без артикля.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Она работает в школе.»',
          answers: ['Ella trabaja en una escuela', 'Ella trabaja en una escuela.', 'Trabaja en una escuela', 'Trabaja en una escuela.'],
          hint: 'Trabajar en + escuela.',
          why: 'Ella trabaja en una escuela.'
        },
        {
          type: 'choice',
          prompt: 'Что значит <b>¿A qué te dedicas?</b>',
          options: ['Где ты живёшь?', 'Чем ты занимаешься?', 'Сколько тебе лет?', 'Как тебя зовут?'],
          answer: 1,
          why: 'Dedicarse a — заниматься; вопрос о профессии/занятии.'
        }
      ]
    },
    {
      id: 'descripcion',
      icon: '🧑‍🎤',
      title: 'Внешность и характер',
      es: 'La apariencia y el carácter',
      goal: 'Описать человека: внешность, волосы, глаза и характер.',
      minutes: 13,
      theory: [
        {
          title: 'Ser, tener, llevar',
          html: `<p><b>Ser</b> + прилагательное: <i>Es alto y simpático.</i> <b>Tener</b> + существительное: <i>Tiene el pelo largo y los ojos verdes.</i> <b>Llevar</b> + аксессуар: <i>Lleva gafas.</i></p>
            <p>Прилагательные согласуются с человеком: <i>Él es alto / Ella es alta</i>. Но <i>los ojos verdes</i>, <i>el pelo rubio</i> — с существительным.</p>`,
          examples: [
            { es: 'Mi hermana es alta y delgada.', ru: 'Моя сестра высокая и стройная.' },
            { es: 'Tiene el pelo rizado y los ojos marrones.', ru: 'У неё кудрявые волосы и карие глаза.' },
            { es: 'Mi abuelo lleva barba y gafas.', ru: 'У моего дедушки борода и очки.' }
          ]
        },
        {
          title: 'Характер',
          html: `<p>Черты характера: <b>simpático</b> (милый), <b>antipático</b> (неприятный), <b>tranquilo</b> (спокойный), <b>nervioso</b> (нервный), <b>divertido</b> (весёлый), <b>serio</b> (серьёзный), <b>tímido</b> (застенчивый).</p>
            <p><b>Parecer</b> — казаться: <i>Parece simpático.</i> <b>Parecerse a</b> — быть похожим на: <i>Me parezco a mi padre.</i></p>`,
          examples: [
            { es: 'Es muy divertido, pero un poco tímido.', ru: 'Он очень весёлый, но немного застенчивый.' },
            { es: 'Me parezco a mi madre.', ru: 'Я похож на свою маму.' },
            { es: 'Parece una persona tranquila.', ru: 'Он кажется спокойным человеком.' }
          ]
        }
      ],
      vocab: [
        { es: 'alto', ru: 'высокий', pos: 'прил.' },
        { es: 'bajo', ru: 'низкий', pos: 'прил.' },
        { es: 'delgado', ru: 'худой, стройный', pos: 'прил.' },
        { es: 'gordo', ru: 'полный', pos: 'прил.' },
        { es: 'guapo', ru: 'красивый', pos: 'прил.' },
        { es: 'feo', ru: 'некрасивый', pos: 'прил.' },
        { es: 'joven', ru: 'молодой', pos: 'прил.' },
        { es: 'mayor', ru: 'пожилой, старший', pos: 'прил.' },
        { es: 'el pelo', ru: 'волосы', pos: 'сущ., м. р.' },
        { es: 'rubio', ru: 'светлый, блондинистый', pos: 'прил.' },
        { es: 'moreno', ru: 'тёмный, смуглый', pos: 'прил.' },
        { es: 'pelirrojo', ru: 'рыжий', pos: 'прил.' },
        { es: 'largo', ru: 'длинный', pos: 'прил.' },
        { es: 'corto', ru: 'короткий', pos: 'прил.' },
        { es: 'liso', ru: 'гладкий, прямой', pos: 'прил.' },
        { es: 'rizado', ru: 'кудрявый', pos: 'прил.' },
        { es: 'los ojos', ru: 'глаза', pos: 'сущ., мн.' },
        { es: 'azul', ru: 'синий, голубой', pos: 'прил.' },
        { es: 'verde', ru: 'зелёный', pos: 'прил.' },
        { es: 'marrón', ru: 'коричневый, карий', pos: 'прил.' },
        { es: 'las gafas', ru: 'очки', pos: 'сущ., мн.' },
        { es: 'la barba', ru: 'борода', pos: 'сущ., ж. р.' },
        { es: 'el bigote', ru: 'усы', pos: 'сущ., м. р.' },
        { es: 'simpático', ru: 'милый, приятный', pos: 'прил.' },
        { es: 'antipático', ru: 'неприятный', pos: 'прил.' },
        { es: 'tranquilo', ru: 'спокойный', pos: 'прил.' },
        { es: 'nervioso', ru: 'нервный', pos: 'прил.' },
        { es: 'divertido', ru: 'весёлый', pos: 'прил.' },
        { es: 'serio', ru: 'серьёзный', pos: 'прил.' },
        { es: 'tímido', ru: 'застенчивый', pos: 'прил.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Ella ___ el pelo rubio.',
          options: ['es', 'tiene', 'está', 'lleva'],
          answer: 1,
          why: 'Волосы описываем через tener: tiene el pelo rubio.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Mi hermano es ___ . (высокий)',
          answers: ['alto'],
          hint: 'Мужской род.',
          why: 'Mi hermano es alto.'
        },
        {
          type: 'choice',
          prompt: 'Los ojos ___ verdes.',
          options: ['es', 'son', 'está', 'están'],
          answer: 1,
          why: 'Los ojos — множественное число: son verdes.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Моя подруга милая и весёлая.»',
          words: ['Mi', 'amiga', 'es', 'simpática', 'y', 'divertida.'],
          answer: 'Mi amiga es simpática y divertida.',
          why: 'Amiga — женский род: simpática, divertida.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «У неё длинные тёмные волосы.»',
          answers: ['Tiene el pelo largo y moreno', 'Tiene el pelo largo y moreno.', 'Tiene el pelo largo y oscuro', 'Tiene el pelo largo y oscuro.'],
          hint: 'Tener el pelo + прилагательные.',
          why: 'Tiene el pelo largo y moreno.'
        },
        {
          type: 'choice',
          prompt: 'Что значит <b>llevar gafas</b>?',
          options: ['снимать очки', 'носить очки', 'покупать очки', 'терять очки'],
          answer: 1,
          why: 'Llevar gafas — носить очки.'
        }
      ]
    }
  ],
  A2: [
    {
      id: 'fiestas',
      icon: '🎉',
      title: 'Праздники и традиции',
      es: 'Las fiestas y las tradiciones',
      goal: 'Рассказать о празднике, пригласить гостей и поздравить.',
      minutes: 14,
      theory: [
        {
          title: 'Праздники и даты',
          html: `<p><b>La fiesta</b> — праздник, <b>la celebración</b> — празднование, <b>celebrar</b> — праздновать. <b>El cumpleaños</b> — день рождения, <b>la boda</b> — свадьба, <b>el aniversario</b> — годовщина.</p>
            <p>Испанские праздники: <b>la Navidad</b>, <b>el Año Nuevo</b>, <b>la Semana Santa</b>, <b>el Carnaval</b>, <b>las Fallas</b>, <b>la Feria</b>.</p>
            <p>Дата: <b>el primero de mayo</b>, <b>el veinticinco de diciembre</b>.</p>`,
          examples: [
            { es: 'En España se celebra la Semana Santa.', ru: 'В Испании празднуют Страстную неделю.' },
            { es: 'Mi cumpleaños es el cinco de mayo.', ru: 'Мой день рождения — 5 мая.' },
            { es: 'La boda fue en junio.', ru: 'Свадьба была в июне.' }
          ]
        },
        {
          title: 'Приглашение и поздравление',
          html: `<p><b>Te invito a…</b> — приглашаю тебя… <b>¿Quieres venir?</b> — Хочешь прийти? <b>¡Felicidades!</b> — Поздравляю! <b>¡Feliz cumpleaños!</b> — С днём рождения!</p>
            <p><b>Traer</b> — приносить, <b>brindar</b> — поднимать тост, <b>los fuegos artificiales</b> — фейерверк.</p>`,
          examples: [
            { es: 'Te invito a mi fiesta de cumpleaños.', ru: 'Приглашаю тебя на мой день рождения.' },
            { es: '¡Felicidades! ¿Cuántos años cumples?', ru: 'Поздравляю! Сколько тебе исполняется?' },
            { es: 'Vamos a brindar por los novios.', ru: 'Давайте поднимем тост за молодожёнов.' }
          ]
        }
      ],
      vocab: [
        { es: 'la fiesta', ru: 'праздник, вечеринка', pos: 'сущ., ж. р.' },
        { es: 'la celebración', ru: 'празднование', pos: 'сущ., ж. р.' },
        { es: 'celebrar', ru: 'праздновать', pos: 'глагол' },
        { es: 'el cumpleaños', ru: 'день рождения', pos: 'сущ., м. р.' },
        { es: 'la boda', ru: 'свадьба', pos: 'сущ., ж. р.' },
        { es: 'el aniversario', ru: 'годовщина', pos: 'сущ., м. р.' },
        { es: 'la Navidad', ru: 'Рождество', pos: 'сущ., ж. р.' },
        { es: 'el Año Nuevo', ru: 'Новый год', pos: 'выражение' },
        { es: 'la Semana Santa', ru: 'Страстная неделя', pos: 'выражение' },
        { es: 'el Carnaval', ru: 'карнавал', pos: 'сущ., м. р.' },
        { es: 'la feria', ru: 'ярмарка', pos: 'сущ., ж. р.' },
        { es: 'el festival', ru: 'фестиваль', pos: 'сущ., м. р.' },
        { es: 'la procesión', ru: 'шествие', pos: 'сущ., ж. р.' },
        { es: 'los fuegos artificiales', ru: 'фейерверк', pos: 'выражение' },
        { es: 'el regalo', ru: 'подарок', pos: 'сущ., м. р.' },
        { es: 'la tarjeta', ru: 'открытка', pos: 'сущ., ж. р.' },
        { es: 'la tarta', ru: 'торт', pos: 'сущ., ж. р.' },
        { es: 'la vela', ru: 'свеча', pos: 'сущ., ж. р.' },
        { es: 'el globo', ru: 'воздушный шар', pos: 'сущ., м. р.' },
        { es: 'la invitación', ru: 'приглашение', pos: 'сущ., ж. р.' },
        { es: 'el invitado', ru: 'гость', pos: 'сущ., м. р.' },
        { es: 'brindar', ru: 'поднимать тост', pos: 'глагол' },
        { es: 'la música', ru: 'музыка', pos: 'сущ., ж. р.' },
        { es: 'el baile', ru: 'танец', pos: 'сущ., м. р.' },
        { es: 'el disfraz', ru: 'костюм', pos: 'сущ., м. р.' },
        { es: 'la tradición', ru: 'традиция', pos: 'сущ., ж. р.' },
        { es: 'la costumbre', ru: 'обычай', pos: 'сущ., ж. р.' },
        { es: 'la fecha', ru: 'дата', pos: 'сущ., ж. р.' },
        { es: 'el calendario', ru: 'календарь', pos: 'сущ., м. р.' },
        { es: 'la ceremonia', ru: 'церемония', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'En mi cumpleaños ___ una tarta.',
          options: ['hay', 'está', 'es', 'son'],
          answer: 0,
          why: 'Наличие предмета → hay: hay una tarta.'
        },
        {
          type: 'choice',
          prompt: 'La fiesta ___ en casa el sábado.',
          options: ['fue', 'era', 'es', 'está'],
          answer: 0,
          why: 'Конкретное событие в прошлом → fue (indefinido).'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: El año pasado ___ mi cumpleaños. (celebrar, yo)',
          answers: ['celebré'],
          hint: 'Indefinido, 1-е лицо.',
          why: 'Celebrar → celebré: «я отпраздновал».'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «В Испании празднуют Страстную неделю.»',
          words: ['En', 'España', 'se', 'celebra', 'la', 'Semana', 'Santa.'],
          answer: 'En España se celebra la Semana Santa.',
          why: 'Безличное se celebra — «празднуют».'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Мы пригласили друзей на праздник.»',
          answers: ['Invitamos a los amigos a la fiesta', 'Invitamos a los amigos a la fiesta.', 'Hemos invitado a los amigos a la fiesta', 'Hemos invitado a los amigos a la fiesta.'],
          hint: 'Invitar a alguien a algo.',
          why: 'Invitamos / hemos invitado a los amigos a la fiesta.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>los fuegos artificiales</b>?',
          options: ['свечи', 'фейерверк', 'угощение', 'костюмы'],
          answer: 1,
          why: 'Los fuegos artificiales — фейерверк.'
        }
      ]
    },
    {
      id: 'tecnologia-diaria',
      icon: '📱',
      title: 'Технологии каждый день',
      es: 'La tecnología cotidiana',
      goal: 'Говорить о гаджетах, приложениях и интернете.',
      minutes: 14,
      theory: [
        {
          title: 'Гаджеты и действия',
          html: `<p><b>El móvil</b>, <b>el ordenador</b>, <b>la tableta</b>, <b>la aplicación</b>, <b>la pantalla</b>. Глаголы: <b>descargar</b>, <b>instalar</b>, <b>usar</b>, <b>navegar</b>, <b>buscar</b>, <b>compartir</b>, <b>guardar</b>, <b>borrar</b>, <b>actualizar</b>.</p>
            <p>Perfecto для недавних действий: <i>He descargado una aplicación.</i> <i>He guardado las fotos.</i></p>`,
          examples: [
            { es: 'He descargado una aplicación nueva.', ru: 'Я скачал новое приложение.' },
            { es: 'Uso el móvil para trabajar.', ru: 'Я использую телефон для работы.' },
            { es: 'Comparto las fotos con mis amigos.', ru: 'Я делюсь фотографиями с друзьями.' }
          ]
        },
        {
          title: 'Для чего это нужно',
          html: `<p><b>Servir para</b> + инфинитив — «служить для»: <i>El móvil sirve para llamar.</i> <b>Sirve para</b> согласуется: <i>Las aplicaciones sirven para…</i></p>
            <p>Проблемы: <b>la batería está baja</b>, <b>no hay conexión</b>, <b>la contraseña es incorrecta</b>, <b>el wifi no funciona</b>.</p>
            <p><b>¿Puedes…?</b> — вежливая просьба: <i>¿Puedes conectarte?</i></p>`,
          examples: [
            { es: 'El móvil sirve para llamar y escribir.', ru: 'Телефон нужен, чтобы звонить и писать.' },
            { es: 'No hay conexión en el metro.', ru: 'В метро нет связи.' },
            { es: '¿Puedes conectarte al wifi?', ru: 'Можешь подключиться к вайфаю?' }
          ]
        }
      ],
      vocab: [
        { es: 'el móvil', ru: 'мобильный телефон', pos: 'сущ., м. р.' },
        { es: 'el ordenador', ru: 'компьютер', pos: 'сущ., м. р.' },
        { es: 'la tableta', ru: 'планшет', pos: 'сущ., ж. р.' },
        { es: 'internet', ru: 'интернет', pos: 'сущ.' },
        { es: 'la aplicación', ru: 'приложение', pos: 'сущ., ж. р.' },
        { es: 'la pantalla', ru: 'экран', pos: 'сущ., ж. р.' },
        { es: 'el teclado', ru: 'клавиатура', pos: 'сущ., м. р.' },
        { es: 'la batería', ru: 'батарея', pos: 'сущ., ж. р.' },
        { es: 'el cargador', ru: 'зарядка', pos: 'сущ., м. р.' },
        { es: 'la contraseña', ru: 'пароль', pos: 'сущ., ж. р.' },
        { es: 'la red', ru: 'сеть', pos: 'сущ., ж. р.' },
        { es: 'el wifi', ru: 'вайфай', pos: 'сущ., м. р.' },
        { es: 'el mensaje', ru: 'сообщение', pos: 'сущ., м. р.' },
        { es: 'la foto', ru: 'фотография', pos: 'сущ., ж. р.' },
        { es: 'el vídeo', ru: 'видео', pos: 'сущ., м. р.' },
        { es: 'la llamada', ru: 'звонок', pos: 'сущ., ж. р.' },
        { es: 'descargar', ru: 'скачивать', pos: 'глагол' },
        { es: 'instalar', ru: 'устанавливать', pos: 'глагол' },
        { es: 'usar', ru: 'использовать', pos: 'глагол' },
        { es: 'navegar', ru: 'просматривать интернет', pos: 'глагол' },
        { es: 'buscar', ru: 'искать', pos: 'глагол' },
        { es: 'compartir', ru: 'делиться', pos: 'глагол' },
        { es: 'guardar', ru: 'сохранять', pos: 'глагол' },
        { es: 'borrar', ru: 'удалять', pos: 'глагол' },
        { es: 'actualizar', ru: 'обновлять', pos: 'глагол' },
        { es: 'conectar', ru: 'подключать', pos: 'глагол' },
        { es: 'la tecnología', ru: 'технология', pos: 'сущ., ж. р.' },
        { es: 'la herramienta', ru: 'инструмент', pos: 'сущ., ж. р.' },
        { es: 'el robot', ru: 'робот', pos: 'сущ., м. р.' },
        { es: 'la inteligencia artificial', ru: 'искусственный интеллект', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте причастие: He ___ una aplicación. (descargar)',
          answers: ['descargado'],
          hint: 'Perfecto: haber + participio.',
          why: 'He descargado una aplicación.'
        },
        {
          type: 'choice',
          prompt: 'El móvil sirve ___ llamar.',
          options: ['para', 'por', 'de', 'en'],
          answer: 0,
          why: 'Servir para + инфинитив — «служить для».'
        },
        {
          type: 'fill',
          prompt: 'Вставьте глагол: ¿Puedes ___ el wifi? (подключить)',
          answers: ['conectar'],
          hint: 'После poder — инфинитив.',
          why: '¿Puedes conectar el wifi?'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Я пользуюсь компьютером каждый день.»',
          words: ['Uso', 'el', 'ordenador', 'todos', 'los', 'días.'],
          answer: 'Uso el ordenador todos los días.',
          why: 'Usar + el ordenador; todos los días — каждый день.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Мне нужно зарядить телефон.»',
          answers: ['Necesito cargar el móvil', 'Necesito cargar el móvil.', 'Tengo que cargar el móvil', 'Tengo que cargar el móvil.'],
          hint: 'Necesitar / tener que + cargar.',
          why: 'Necesito cargar / tengo que cargar el móvil.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>la contraseña</b>?',
          options: ['зарядка', 'пароль', 'экран', 'сообщение'],
          answer: 1,
          why: 'La contraseña — пароль.'
        }
      ]
    }
  ],
  B1: [
    {
      id: 'educacion',
      icon: '🎓',
      title: 'Образование и обучение',
      es: 'La educación y el aprendizaje',
      goal: 'Обсуждать учёбу, экзамены, стипендии и онлайн-образование.',
      minutes: 15,
      theory: [
        {
          title: 'Система образования',
          html: `<p><b>La enseñanza</b> — преподавание, <b>el aprendizaje</b> — обучение. Этапы: <b>la escuela</b>, <b>el instituto</b>, <b>la universidad</b>, <b>el máster</b>, <b>el doctorado</b>.</p>
            <p><b>La asignatura</b> — предмет, <b>la carrera</b> — специальность, <b>el título</b> — диплом, <b>la beca</b> — стипендия, <b>la matrícula</b> — зачисление/плата за учёбу.</p>`,
          examples: [
            { es: 'Estudio una carrera en la universidad.', ru: 'Я учусь в университете.' },
            { es: 'Quiero solicitar una beca.', ru: 'Я хочу подать заявку на стипендию.' },
            { es: 'He aprobado todos los exámenes.', ru: 'Я сдал все экзамены.' }
          ]
        },
        {
          title: 'Учёба и рекомендации',
          html: `<p><b>Es importante que</b> + subjuntivo: <i>Es importante que estudies todos los días.</i> <b>Es mejor que</b>, <b>conviene que</b> — тоже с subjuntivo.</p>
            <p>Полезные выражения: <b>tomar apuntes</b> (записывать), <b>hacer un examen</b>, <b>aprobar / suspender</b>, <b>entregar un trabajo</b>, <b>aprender de memoria</b>.</p>`,
          examples: [
            { es: 'Es importante que practiques cada día.', ru: 'Важно, чтобы ты практиковался каждый день.' },
            { es: 'Conviene que tomes apuntes en clase.', ru: 'Стоит записывать на уроках.' },
            { es: 'He entregado el trabajo final.', ru: 'Я сдал итоговую работу.' }
          ]
        }
      ],
      vocab: [
        { es: 'la educación', ru: 'образование', pos: 'сущ., ж. р.' },
        { es: 'la enseñanza', ru: 'преподавание', pos: 'сущ., ж. р.' },
        { es: 'el aprendizaje', ru: 'обучение', pos: 'сущ., м. р.' },
        { es: 'la escuela', ru: 'школа', pos: 'сущ., ж. р.' },
        { es: 'el instituto', ru: 'старшая школа', pos: 'сущ., м. р.' },
        { es: 'la universidad', ru: 'университет', pos: 'сущ., ж. р.' },
        { es: 'la carrera', ru: 'специальность, карьера', pos: 'сущ., ж. р.' },
        { es: 'la asignatura', ru: 'учебный предмет', pos: 'сущ., ж. р.' },
        { es: 'el título', ru: 'диплом', pos: 'сущ., м. р.' },
        { es: 'la beca', ru: 'стипендия', pos: 'сущ., ж. р.' },
        { es: 'el examen', ru: 'экзамен', pos: 'сущ., м. р.' },
        { es: 'la nota', ru: 'оценка', pos: 'сущ., ж. р.' },
        { es: 'el profesorado', ru: 'преподавательский состав', pos: 'сущ., м. р.' },
        { es: 'el alumno', ru: 'ученик', pos: 'сущ., м. р.' },
        { es: 'el estudiante', ru: 'студент', pos: 'сущ., м. р.' },
        { es: 'la biblioteca', ru: 'библиотека', pos: 'сущ., ж. р.' },
        { es: 'el aula', ru: 'аудитория', pos: 'сущ., ж. р.' },
        { es: 'el horario', ru: 'расписание', pos: 'сущ., м. р.' },
        { es: 'la matrícula', ru: 'зачисление, плата за учёбу', pos: 'сущ., ж. р.' },
        { es: 'el curso', ru: 'курс, учебный год', pos: 'сущ., м. р.' },
        { es: 'la formación', ru: 'обучение, подготовка', pos: 'сущ., ж. р.' },
        { es: 'la práctica', ru: 'практика', pos: 'сущ., ж. р.' },
        { es: 'la teoría', ru: 'теория', pos: 'сущ., ж. р.' },
        { es: 'el conocimiento', ru: 'знание', pos: 'сущ., м. р.' },
        { es: 'la habilidad', ru: 'навык', pos: 'сущ., ж. р.' },
        { es: 'la investigación', ru: 'исследование', pos: 'сущ., ж. р.' },
        { es: 'la tesis', ru: 'диссертация', pos: 'сущ., ж. р.' },
        { es: 'el máster', ru: 'магистратура', pos: 'сущ., м. р.' },
        { es: 'la asistencia', ru: 'посещаемость', pos: 'сущ., ж. р.' },
        { es: 'el esfuerzo', ru: 'усилие', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте subjuntivo: Es importante que ___ todos los días. (estudiar, tú)',
          answers: ['estudies'],
          hint: '-ar → -es для tú.',
          why: 'Es importante que estudies.'
        },
        {
          type: 'choice',
          prompt: 'Después de la carrera, hice un ___ .',
          options: ['máster', 'examen', 'aula', 'horario'],
          answer: 0,
          why: 'Máster — магистратура после основной специальности.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте причастие: He ___ mucho este año. (aprender)',
          answers: ['aprendido'],
          hint: 'Perfecto: haber + participio.',
          why: 'He aprendido mucho este año.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Образование — ключ к будущему.»',
          words: ['La', 'educación', 'es', 'clave', 'para', 'el', 'futuro.'],
          answer: 'La educación es clave para el futuro.',
          why: 'Clave para — ключ к.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я хочу получить стипендию.»',
          answers: ['Quiero conseguir una beca', 'Quiero conseguir una beca.', 'Quiero obtener una beca', 'Quiero obtener una beca.'],
          hint: 'Conseguir / obtener una beca.',
          why: 'Quiero conseguir una beca.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>la asignatura</b>?',
          options: ['стипендия', 'учебный предмет', 'диплом', 'расписание'],
          answer: 1,
          why: 'La asignatura — учебный предмет. La beca — стипендия.'
        }
      ]
    },
    {
      id: 'publicidad',
      icon: '📢',
      title: 'Реклама и потребление',
      es: 'La publicidad y el consumo',
      goal: 'Понимать рекламные тексты и обсуждать потребительские привычки.',
      minutes: 15,
      theory: [
        {
          title: 'Реклама и маркетинг',
          html: `<p><b>La publicidad</b> — реклама, <b>el anuncio</b> — рекламный ролик/объявление, <b>la campaña</b> — кампания, <b>el eslogan</b> — слоган, <b>la marca</b> — бренд.</p>
            <p>Глаголы: <b>influir en</b> (влиять на), <b>convencer</b> (убеждать), <b>persuadir</b> (склонять), <b>engañar</b> (обманывать), <b>consumir</b> (потреблять).</p>`,
          examples: [
            { es: 'La publicidad influye en nuestras decisiones.', ru: 'Реклама влияет на наши решения.' },
            { es: 'El eslogan es muy fácil de recordar.', ru: 'Слоган очень легко запомнить.' },
            { es: 'No creo que esta oferta sea real.', ru: 'Не думаю, что это предложение настоящее.' }
          ]
        },
        {
          title: 'Критическое отношение',
          html: `<p>Сомнение → subjuntivo: <b>No creo que</b>, <b>dudo que</b>, <b>es posible que</b>. <i>No creo que el anuncio sea verdad.</i></p>
            <p>Полезно: <b>comparar precios</b>, <b>leer la letra pequeña</b>, <b>evitar compras impulsivas</b>, <b>ser consumidor responsable</b>.</p>`,
          examples: [
            { es: 'No creo que el anuncio sea verdad.', ru: 'Не думаю, что реклама правдива.' },
            { es: 'Es importante que los consumidores se informen.', ru: 'Важно, чтобы потребители информировались.' },
            { es: 'La campaña fue un éxito.', ru: 'Кампания имела успех.' }
          ]
        }
      ],
      vocab: [
        { es: 'la publicidad', ru: 'реклама', pos: 'сущ., ж. р.' },
        { es: 'el anuncio', ru: 'реклама, объявление', pos: 'сущ., м. р.' },
        { es: 'la marca', ru: 'бренд', pos: 'сущ., ж. р.' },
        { es: 'el producto', ru: 'товар', pos: 'сущ., м. р.' },
        { es: 'el consumidor', ru: 'потребитель', pos: 'сущ., м. р.' },
        { es: 'el consumo', ru: 'потребление', pos: 'сущ., м. р.' },
        { es: 'consumir', ru: 'потреблять', pos: 'глагол' },
        { es: 'comprar', ru: 'покупать', pos: 'глагол' },
        { es: 'vender', ru: 'продавать', pos: 'глагол' },
        { es: 'el precio', ru: 'цена', pos: 'сущ., м. р.' },
        { es: 'la oferta', ru: 'предложение, скидка', pos: 'сущ., ж. р.' },
        { es: 'la rebaja', ru: 'скидка', pos: 'сущ., ж. р.' },
        { es: 'el descuento', ru: 'скидка', pos: 'сущ., м. р.' },
        { es: 'la promoción', ru: 'акция', pos: 'сущ., ж. р.' },
        { es: 'el eslogan', ru: 'слоган', pos: 'сущ., м. р.' },
        { es: 'la imagen', ru: 'образ, изображение', pos: 'сущ., ж. р.' },
        { es: 'el mensaje', ru: 'сообщение', pos: 'сущ., м. р.' },
        { es: 'el medio', ru: 'средство, канал', pos: 'сущ., м. р.' },
        { es: 'la campaña', ru: 'кампания', pos: 'сущ., ж. р.' },
        { es: 'el mercado', ru: 'рынок', pos: 'сущ., м. р.' },
        { es: 'la demanda', ru: 'спрос', pos: 'сущ., ж. р.' },
        { es: 'la calidad', ru: 'качество', pos: 'сущ., ж. р.' },
        { es: 'la moda', ru: 'мода', pos: 'сущ., ж. р.' },
        { es: 'influir', ru: 'влиять', pos: 'глагол' },
        { es: 'convencer', ru: 'убеждать', pos: 'глагол' },
        { es: 'persuadir', ru: 'склонять, убеждать', pos: 'глагол' },
        { es: 'engañar', ru: 'обманывать', pos: 'глагол' },
        { es: 'la competencia', ru: 'конкуренция', pos: 'сущ., ж. р.' },
        { es: 'el patrocinio', ru: 'спонсорство', pos: 'сущ., м. р.' },
        { es: 'las redes sociales', ru: 'социальные сети', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: La publicidad ___ en nuestras decisiones. (influir)',
          answers: ['influye'],
          hint: '3-е лицо единственного числа.',
          why: 'La publicidad influye en… — реклама влияет.'
        },
        {
          type: 'choice',
          prompt: 'No creo que el anuncio ___ verdad.',
          options: ['es', 'sea', 'fue', 'era'],
          answer: 1,
          why: 'No creo que → subjuntivo: sea.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте subjuntivo: Es importante que los consumidores ___ . (informarse)',
          answers: ['se informen'],
          hint: 'Ellos, возвратная частица se.',
          why: 'Es importante que se informen — «чтобы информировались».'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Кампания имела успех.»',
          words: ['La', 'campaña', 'fue', 'un', 'éxito.'],
          answer: 'La campaña fue un éxito.',
          why: 'Ser un éxito — иметь успех; fue — indefinido.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Реклама убеждает нас покупать больше.»',
          answers: ['La publicidad nos convence de comprar más', 'La publicidad nos convence de comprar más.', 'La publicidad nos persuade para comprar más', 'La publicidad nos persuade para comprar más.'],
          hint: 'Convencer de + инфинитив.',
          why: 'La publicidad nos convence de comprar más.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>el eslogan</b>?',
          options: ['скидка', 'слоган', 'потребитель', 'бренд'],
          answer: 1,
          why: 'El eslogan — слоган.'
        }
      ]
    }
  ],
  B2: [
    {
      id: 'globalizacion',
      icon: '🌐',
      title: 'Глобализация и общество',
      es: 'La globalización y la sociedad',
      goal: 'Обсуждать глобальные процессы, их плюсы, минусы и последствия.',
      minutes: 17,
      theory: [
        {
          title: 'Глобальная экономика',
          html: `<p><b>La globalización</b> — глобализация. <b>El comercio internacional</b>, <b>las exportaciones</b>, <b>las importaciones</b>, <b>las multinacionales</b>, <b>la inversión extranjera</b>.</p>
            <p>Последствия: <b>el crecimiento</b>, <b>la desigualdad</b>, <b>la pobreza</b>, <b>la explotación laboral</b>, <b>la contaminación</b>.</p>`,
          examples: [
            { es: 'La globalización ha creado oportunidades y desigualdades.', ru: 'Глобализация создала возможности и неравенство.' },
            { es: 'Muchos productos son fabricados en otros países.', ru: 'Многие товары производятся в других странах.' },
            { es: 'Las multinacionales dominan el mercado internacional.', ru: 'Транснациональные компании доминируют на международном рынке.' }
          ]
        },
        {
          title: 'Культура, миграция и дебаты',
          html: `<p><b>La identidad cultural</b>, <b>la diversidad</b>, <b>la integración</b>, <b>la migración</b>, <b>los derechos laborales</b>.</p>
            <p>Аргументация: <b>por un lado… por otro lado</b>, <b>sin embargo</b>, <b>por lo tanto</b>, <b>en definitiva</b>. Сомнение: <b>es posible que</b> + subjuntivo, <b>no es cierto que</b> + subjuntivo.</p>`,
          examples: [
            { es: 'Por un lado, crea empleo; por otro, aumenta la desigualdad.', ru: 'С одной стороны, создаёт рабочие места; с другой — усиливает неравенство.' },
            { es: 'Es necesario que los países cooperen.', ru: 'Необходимо, чтобы страны сотрудничали.' },
            { es: 'La diversidad cultural es una riqueza.', ru: 'Культурное разнообразие — это богатство.' }
          ]
        }
      ],
      vocab: [
        { es: 'la globalización', ru: 'глобализация', pos: 'сущ., ж. р.' },
        { es: 'global', ru: 'глобальный', pos: 'прил.' },
        { es: 'la economía global', ru: 'мировая экономика', pos: 'выражение' },
        { es: 'el comercio', ru: 'торговля', pos: 'сущ., м. р.' },
        { es: 'la exportación', ru: 'экспорт', pos: 'сущ., ж. р.' },
        { es: 'la importación', ru: 'импорт', pos: 'сущ., ж. р.' },
        { es: 'exportar', ru: 'экспортировать', pos: 'глагол' },
        { es: 'importar', ru: 'импортировать', pos: 'глагол' },
        { es: 'la multinacional', ru: 'транснациональная компания', pos: 'сущ., ж. р.' },
        { es: 'la inversión', ru: 'инвестиция', pos: 'сущ., ж. р.' },
        { es: 'la desigualdad', ru: 'неравенство', pos: 'сущ., ж. р.' },
        { es: 'la pobreza', ru: 'бедность', pos: 'сущ., ж. р.' },
        { es: 'la riqueza', ru: 'богатство', pos: 'сущ., ж. р.' },
        { es: 'el desarrollo', ru: 'развитие', pos: 'сущ., м. р.' },
        { es: 'el país', ru: 'страна', pos: 'сущ., м. р.' },
        { es: 'la frontera', ru: 'граница', pos: 'сущ., ж. р.' },
        { es: 'la cultura', ru: 'культура', pos: 'сущ., ж. р.' },
        { es: 'la identidad', ru: 'идентичность', pos: 'сущ., ж. р.' },
        { es: 'la diversidad', ru: 'разнообразие', pos: 'сущ., ж. р.' },
        { es: 'la migración', ru: 'миграция', pos: 'сущ., ж. р.' },
        { es: 'el migrante', ru: 'мигрант', pos: 'сущ., м. р.' },
        { es: 'la integración', ru: 'интеграция', pos: 'сущ., ж. р.' },
        { es: 'la tecnología', ru: 'технология', pos: 'сущ., ж. р.' },
        { es: 'la comunicación', ru: 'коммуникация', pos: 'сущ., ж. р.' },
        { es: 'la red', ru: 'сеть', pos: 'сущ., ж. р.' },
        { es: 'el mercado internacional', ru: 'международный рынок', pos: 'выражение' },
        { es: 'la competencia', ru: 'конкуренция', pos: 'сущ., ж. р.' },
        { es: 'la sostenibilidad', ru: 'устойчивость', pos: 'сущ., ж. р.' },
        { es: 'la explotación', ru: 'эксплуатация', pos: 'сущ., ж. р.' },
        { es: 'los derechos laborales', ru: 'трудовые права', pos: 'выражение' },
        { es: 'el consumidor', ru: 'потребитель', pos: 'сущ., м. р.' },
        { es: 'el impacto', ru: 'влияние, воздействие', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте причастие: La globalización ha ___ oportunidades. (crear)',
          answers: ['creado'],
          hint: 'Perfecto: haber + participio.',
          why: 'Ha creado oportunidades — создала возможности.'
        },
        {
          type: 'choice',
          prompt: 'Muchos productos ___ en China.',
          options: ['son fabricados', 'fabrican', 'son fabricar', 'están fabricar'],
          answer: 0,
          why: 'Пассив: ser + participio → son fabricados.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте subjuntivo: Es necesario que los países ___ . (cooperar)',
          answers: ['cooperen'],
          hint: 'Ellos, -ar → -en.',
          why: 'Es necesario que cooperen.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «У глобализации есть плюсы и минусы.»',
          words: ['La', 'globalización', 'tiene', 'ventajas', 'y', 'desventajas.'],
          answer: 'La globalización tiene ventajas y desventajas.',
          why: 'Tener ventajas y desventajas — иметь плюсы и минусы.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Глобализация влияет на культуру.»',
          answers: ['La globalización influye en la cultura', 'La globalización influye en la cultura.', 'La globalización afecta a la cultura', 'La globalización afecta a la cultura.'],
          hint: 'Influir en / afectar a.',
          why: 'La globalización influye en la cultura.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>la desigualdad</b>?',
          options: ['равенство', 'неравенство', 'разнообразие', 'бедность'],
          answer: 1,
          why: 'La desigualdad — неравенство. La igualdad — равенство.'
        }
      ]
    },
    {
      id: 'psicologia',
      icon: '🧠',
      title: 'Психология и личность',
      es: 'La psicología y la personalidad',
      goal: 'Обсуждать эмоции, привычки, стресс и психологическое благополучие.',
      minutes: 17,
      theory: [
        {
          title: 'Психика и поведение',
          html: `<p><b>La mente</b> — разум, <b>el comportamiento</b> / <b>la conducta</b> — поведение, <b>la personalidad</b> — личность, <b>la emoción</b> — эмоция, <b>el pensamiento</b> — мышление.</p>
            <p><b>La autoestima</b> — самооценка, <b>la resiliencia</b> — устойчивость, <b>la empatía</b> — эмпатия, <b>el autocontrol</b> — самоконтроль.</p>`,
          examples: [
            { es: 'La psicología estudia el comportamiento humano.', ru: 'Психология изучает поведение человека.' },
            { es: 'La empatía mejora las relaciones.', ru: 'Эмпатия улучшает отношения.' },
            { es: 'Tener una buena autoestima es importante.', ru: 'Важно иметь хорошую самооценку.' }
          ]
        },
        {
          title: 'Стресс и терапия',
          html: `<p><b>El estrés</b>, <b>la ansiedad</b>, <b>la depresión</b>, <b>el trauma</b>, <b>la terapia</b>, <b>el terapeuta</b>. <b>Cuidar la salud mental</b> — заботиться о психическом здоровье.</p>
            <p>Рекомендации: <b>Es importante que</b> + subjuntivo, <b>conviene</b> + инфинитив, <b>deberías</b> + инфинитив. <i>Es importante que descanses. Deberías hablar con un profesional.</i></p>`,
          examples: [
            { es: 'Es importante que cuidemos la salud mental.', ru: 'Важно заботиться о психическом здоровье.' },
            { es: 'Se ha demostrado que el estrés afecta al cuerpo.', ru: 'Доказано, что стресс влияет на тело.' },
            { es: 'Deberías hablar con un terapeuta.', ru: 'Тебе стоит поговорить с терапевтом.' }
          ]
        }
      ],
      vocab: [
        { es: 'la psicología', ru: 'психология', pos: 'сущ., ж. р.' },
        { es: 'la mente', ru: 'разум', pos: 'сущ., ж. р.' },
        { es: 'el comportamiento', ru: 'поведение', pos: 'сущ., м. р.' },
        { es: 'la conducta', ru: 'поведение', pos: 'сущ., ж. р.' },
        { es: 'la personalidad', ru: 'личность', pos: 'сущ., ж. р.' },
        { es: 'la emoción', ru: 'эмоция', pos: 'сущ., ж. р.' },
        { es: 'el pensamiento', ru: 'мышление', pos: 'сущ., м. р.' },
        { es: 'la memoria', ru: 'память', pos: 'сущ., ж. р.' },
        { es: 'la atención', ru: 'внимание', pos: 'сущ., ж. р.' },
        { es: 'la motivación', ru: 'мотивация', pos: 'сущ., ж. р.' },
        { es: 'la autoestima', ru: 'самооценка', pos: 'сущ., ж. р.' },
        { es: 'el estrés', ru: 'стресс', pos: 'сущ., м. р.' },
        { es: 'la ansiedad', ru: 'тревожность', pos: 'сущ., ж. р.' },
        { es: 'la depresión', ru: 'депрессия', pos: 'сущ., ж. р.' },
        { es: 'la terapia', ru: 'терапия', pos: 'сущ., ж. р.' },
        { es: 'el terapeuta', ru: 'терапевт', pos: 'сущ., м. р.' },
        { es: 'el paciente', ru: 'пациент', pos: 'сущ., м. р.' },
        { es: 'el trauma', ru: 'травма', pos: 'сущ., м. р.' },
        { es: 'el miedo', ru: 'страх', pos: 'сущ., м. р.' },
        { es: 'la felicidad', ru: 'счастье', pos: 'сущ., ж. р.' },
        { es: 'el bienestar', ru: 'благополучие', pos: 'сущ., м. р.' },
        { es: 'la resiliencia', ru: 'устойчивость', pos: 'сущ., ж. р.' },
        { es: 'la empatía', ru: 'эмпатия', pos: 'сущ., ж. р.' },
        { es: 'la inteligencia emocional', ru: 'эмоциональный интеллект', pos: 'выражение' },
        { es: 'el hábito', ru: 'привычка', pos: 'сущ., м. р.' },
        { es: 'la rutina', ru: 'рутина', pos: 'сущ., ж. р.' },
        { es: 'el autocontrol', ru: 'самоконтроль', pos: 'сущ., м. р.' },
        { es: 'la cognición', ru: 'познание', pos: 'сущ., ж. р.' },
        { es: 'el inconsciente', ru: 'бессознательное', pos: 'сущ., м. р.' },
        { es: 'la percepción', ru: 'восприятие', pos: 'сущ., ж. р.' },
        { es: 'la actitud', ru: 'отношение, установка', pos: 'сущ., ж. р.' },
        { es: 'el vínculo', ru: 'связь, привязанность', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте subjuntivo: Es importante que ___ la salud mental. (cuidar, nosotros)',
          answers: ['cuidemos'],
          hint: 'Nosotros, -ar → -emos.',
          why: 'Es importante que cuidemos la salud mental.'
        },
        {
          type: 'choice',
          prompt: 'La terapia puede ___ mucho.',
          options: ['ayudar', 'ayuda', 'ayudando', 'ayudado'],
          answer: 0,
          why: 'После puede — инфинитив: puede ayudar.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте причастие: Se ha ___ que el estrés afecta al cuerpo. (demostrar)',
          answers: ['demostrado'],
          hint: 'Perfecto: haber + participio.',
          why: 'Se ha demostrado que… — было доказано, что…'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Эмпатия улучшает отношения.»',
          words: ['La', 'empatía', 'mejora', 'las', 'relaciones.'],
          answer: 'La empatía mejora las relaciones.',
          why: 'Mejorar — улучшать; relaciones — отношения.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Психология изучает поведение человека.»',
          answers: ['La psicología estudia el comportamiento humano', 'La psicología estudia el comportamiento humano.', 'La psicología estudia la conducta humana', 'La psicología estudia la conducta humana.'],
          hint: 'Estudiar + comportamiento humano.',
          why: 'La psicología estudia el comportamiento / la conducta humana.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>la autoestima</b>?',
          options: ['самоконтроль', 'самооценка', 'эмпатия', 'мотивация'],
          answer: 1,
          why: 'La autoestima — самооценка. El autocontrol — самоконтроль.'
        }
      ]
    }
  ]
};
