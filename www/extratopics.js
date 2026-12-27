/* Дополнительные темы курса. Подключается перед content.js. */

const EXTRA_TOPICS = {
  A0: [
    {
      id: 'colores',
      icon: '🎨',
      title: 'Цвета, формы и размеры',
      es: 'Colores, formas y tamaños',
      goal: 'Описывать предметы по цвету, форме и размеру, согласуя прилагательные.',
      minutes: 11,
      theory: [
        {
          title: 'Прилагательное согласуется с существительным',
          html: `<p>В испанском прилагательное обычно стоит <b>после</b> существительного и согласуется с ним в роде и числе:</p>
            <p><i>el coche rojo / la casa roja / los coches rojos / las casas rojas</i>.</p>
            <p>Цвета на <b>-o</b> имеют четыре формы. Цвета на <b>-e</b> или согласную (verde, azul, gris) не меняются по роду, но получают <b>-s</b> во множественном числе: <i>ojos verdes</i>.</p>
            <p><b>Muy</b> + прилагательное = «очень»: <i>muy grande</i>. <b>Demasiado</b> = «слишком».</p>`,
          examples: [
            { es: 'La casa es blanca.', ru: 'Дом белый.' },
            { es: 'Los ojos son verdes.', ru: 'Глаза зелёные.' },
            { es: 'Es una ciudad muy bonita.', ru: 'Это очень красивый город.' }
          ]
        },
        {
          title: 'Формы и размеры',
          html: `<p>Полезные существительные: <b>el círculo</b> (круг), <b>el cuadrado</b> (квадрат), <b>el triángulo</b> (треугольник), <b>la línea</b> (линия).</p>
            <p>Размер и оценка: <b>grande</b> (большой), <b>pequeño</b> (маленький), <b>alto</b> (высокий), <b>bajo</b> (низкий), <b>largo</b> (длинный), <b>corto</b> (короткий), <b>bonito</b> (красивый), <b>feo</b> (некрасивый).</p>
            <p><b>Grande</b> перед существительным единственного числа превращается в <b>gran</b>: <i>un gran problema</i> — «большая проблема».</p>`,
          examples: [
            { es: 'El círculo es perfecto.', ru: 'Круг идеальный.' },
            { es: 'Es una mesa pequeña.', ru: 'Это маленький стол.' },
            { es: 'Tiene el pelo corto y negro.', ru: 'У него короткие чёрные волосы.' }
          ]
        }
      ],
      vocab: [
        { es: 'rojo', ru: 'красный', pos: 'прил.' },
        { es: 'azul', ru: 'синий', pos: 'прил.' },
        { es: 'verde', ru: 'зелёный', pos: 'прил.' },
        { es: 'amarillo', ru: 'жёлтый', pos: 'прил.' },
        { es: 'negro', ru: 'чёрный', pos: 'прил.' },
        { es: 'blanco', ru: 'белый', pos: 'прил.' },
        { es: 'gris', ru: 'серый', pos: 'прил.' },
        { es: 'marrón', ru: 'коричневый', pos: 'прил.' },
        { es: 'rosa', ru: 'розовый', pos: 'прил.' },
        { es: 'naranja', ru: 'оранжевый', pos: 'прил.' },
        { es: 'morado', ru: 'фиолетовый', pos: 'прил.' },
        { es: 'claro', ru: 'светлый', pos: 'прил.' },
        { es: 'oscuro', ru: 'тёмный', pos: 'прил.' },
        { es: 'el color', ru: 'цвет', pos: 'сущ., м. р.' },
        { es: 'el círculo', ru: 'круг', pos: 'сущ., м. р.' },
        { es: 'el cuadrado', ru: 'квадрат', pos: 'сущ., м. р.' },
        { es: 'el triángulo', ru: 'треугольник', pos: 'сущ., м. р.' },
        { es: 'la línea', ru: 'линия', pos: 'сущ., ж. р.' },
        { es: 'grande', ru: 'большой', pos: 'прил.' },
        { es: 'pequeño', ru: 'маленький', pos: 'прил.' },
        { es: 'alto', ru: 'высокий', pos: 'прил.' },
        { es: 'bajo', ru: 'низкий', pos: 'прил.' },
        { es: 'bonito', ru: 'красивый', pos: 'прил.' },
        { es: 'feo', ru: 'некрасивый', pos: 'прил.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'La casa ___ .',
          options: ['rojo', 'roja', 'rojos', 'rojas'],
          answer: 1,
          why: 'Casa — женский род, единственное число: la casa roja.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте цвет: El coche es ___ . (красный)',
          answers: ['rojo'],
          hint: 'Coche — мужской род.',
          why: 'El coche rojo: прилагательное согласуется с существительным.'
        },
        {
          type: 'choice',
          prompt: 'Выберите правильную форму: Los ojos son ___ .',
          options: ['verde', 'verdes', 'verda', 'verdo'],
          answer: 1,
          why: 'Verde не меняется по роду, но во множественном числе получает -s: verdes.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Это очень красивая машина.»',
          words: ['Es', 'un', 'coche', 'muy', 'bonito.'],
          answer: 'Es un coche muy bonito.',
          why: 'Muy ставится перед прилагательным, bonito согласуется с coche.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Дом маленький и белый.»',
          answers: ['La casa es pequeña y blanca', 'La casa es pequeña y blanca.'],
          hint: 'Casa — женский род.',
          why: 'La casa es pequeña y blanca. Оба прилагательных в женском роде.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>muy</b>?',
          options: ['слишком', 'очень', 'немного', 'совсем'],
          answer: 1,
          why: 'Muy — «очень». «Слишком» — demasiado.'
        }
      ]
    },
    {
      id: 'familia',
      icon: '👨‍👩‍👧',
      title: 'Семья и люди',
      es: 'La familia y las personas',
      goal: 'Рассказать о семье, возрасте и семейном положении.',
      minutes: 12,
      theory: [
        {
          title: 'Семья и притяжательные',
          html: `<p>Притяжательные прилагательные: <b>mi / mis</b> (мой), <b>tu / tus</b> (твой), <b>su / sus</b> (его, её, ваш), <b>nuestro / nuestra / nuestros / nuestras</b> (наш).</p>
            <p>Они согласуются не с владельцем, а с предметом: <i>mi hermano</i>, <i>mis hermanos</i>, <i>nuestra madre</i>.</p>
            <p><b>Tener</b> — «иметь»: <i>tengo, tienes, tiene, tenemos, tenéis, tienen</i>. Возраст выражается через tener: <i>Tengo veinte años.</i></p>`,
          examples: [
            { es: 'Mi hermana se llama Lucía.', ru: 'Мою сестру зовут Лусия.' },
            { es: 'Nuestros padres viven en Madrid.', ru: 'Наши родители живут в Мадриде.' },
            { es: 'Tengo un primo pequeño.', ru: 'У меня есть маленький двоюродный брат.' }
          ]
        },
        {
          title: 'Люди и семейное положение',
          html: `<p><b>Estar casado / soltero / separado / divorciado</b> — «быть женатым / холостым / жить отдельно / в разводе».</p>
            <p><b>El marido</b> — муж, <b>la mujer</b> — жена (и «женщина»), <b>el novio / la novia</b> — парень / девушка, жених / невеста.</p>
            <p>Слова <b>joven</b> (молодой) и <b>mayor</b> (старший, пожилой) не меняются по роду в единственном числе: <i>un hombre joven</i>, <i>una mujer joven</i>.</p>`,
          examples: [
            { es: '¿Estás casado o soltero?', ru: 'Ты женат или холост?' },
            { es: 'Mi abuela es mayor.', ru: 'Моя бабушка пожилая.' },
            { es: 'Su novia es muy simpática.', ru: 'Его девушка очень милая.' }
          ]
        }
      ],
      vocab: [
        { es: 'la familia', ru: 'семья', pos: 'сущ., ж. р.' },
        { es: 'la madre', ru: 'мать', pos: 'сущ., ж. р.' },
        { es: 'el padre', ru: 'отец', pos: 'сущ., м. р.' },
        { es: 'los padres', ru: 'родители', pos: 'сущ., мн.' },
        { es: 'el hijo', ru: 'сын', pos: 'сущ., м. р.' },
        { es: 'la hija', ru: 'дочь', pos: 'сущ., ж. р.' },
        { es: 'el hermano', ru: 'брат', pos: 'сущ., м. р.' },
        { es: 'la hermana', ru: 'сестра', pos: 'сущ., ж. р.' },
        { es: 'el abuelo', ru: 'дедушка', pos: 'сущ., м. р.' },
        { es: 'la abuela', ru: 'бабушка', pos: 'сущ., ж. р.' },
        { es: 'el tío', ru: 'дядя', pos: 'сущ., м. р.' },
        { es: 'la tía', ru: 'тётя', pos: 'сущ., ж. р.' },
        { es: 'el primo', ru: 'двоюродный брат', pos: 'сущ., м. р.' },
        { es: 'la prima', ru: 'двоюродная сестра', pos: 'сущ., ж. р.' },
        { es: 'el marido', ru: 'муж', pos: 'сущ., м. р.' },
        { es: 'la mujer', ru: 'жена; женщина', pos: 'сущ., ж. р.' },
        { es: 'el novio', ru: 'парень, жених', pos: 'сущ., м. р.' },
        { es: 'la novia', ru: 'девушка, невеста', pos: 'сущ., ж. р.' },
        { es: 'el bebé', ru: 'малыш', pos: 'сущ., м. р.' },
        { es: 'el niño', ru: 'ребёнок, мальчик', pos: 'сущ., м. р.' },
        { es: 'la niña', ru: 'девочка', pos: 'сущ., ж. р.' },
        { es: 'el amigo', ru: 'друг', pos: 'сущ., м. р.' },
        { es: 'la amiga', ru: 'подруга', pos: 'сущ., ж. р.' },
        { es: 'la gente', ru: 'люди', pos: 'сущ., ж. р.' },
        { es: 'joven', ru: 'молодой', pos: 'прил.' },
        { es: 'mayor', ru: 'старший, пожилой', pos: 'прил.' },
        { es: 'casado', ru: 'женатый', pos: 'прил.' },
        { es: 'soltero', ru: 'холостой', pos: 'прил.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте слово: Mi ___ es profesor. (отец)',
          answers: ['padre'],
          hint: 'Мужской род.',
          why: 'Mi padre es profesor.'
        },
        {
          type: 'choice',
          prompt: 'Выберите форму: ___ hermana se llama Ana.',
          options: ['Mi', 'Mis', 'Nuestro', 'Tus'],
          answer: 0,
          why: 'Hermana — единственное число: mi hermana.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Tengo dos ___ . (братья)',
          answers: ['hermanos'],
          hint: 'Множественное число от hermano.',
          why: 'Tengo dos hermanos — «у меня два брата».'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Моя семья большая.»',
          words: ['Mi', 'familia', 'es', 'grande.'],
          answer: 'Mi familia es grande.',
          why: 'Familia — женский род, grande не меняется.'
        },
        {
          type: 'choice',
          prompt: 'Выберите правильную форму: ___ casa es nueva. (наша)',
          options: ['Nuestro', 'Nuestra', 'Nuestros', 'Nuestras'],
          answer: 1,
          why: 'Casa — женский род: nuestra casa.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «У меня есть брат.»',
          answers: ['Tengo un hermano', 'Tengo un hermano.'],
          hint: 'Tener + существительное.',
          why: 'Tengo un hermano — «у меня есть брат».'
        }
      ]
    },
    {
      id: 'casa',
      icon: '🏠',
      title: 'Дом и мебель',
      es: 'La casa y los muebles',
      goal: 'Описать дом, комнаты и расположение предметов.',
      minutes: 12,
      theory: [
        {
          title: 'Комнаты и предметы',
          html: `<p>Дом: <b>la casa</b>, квартира: <b>el piso</b>. Комнаты: <b>el dormitorio</b> (спальня), <b>la cocina</b> (кухня), <b>el baño</b> (ванная), <b>el salón</b> (гостиная), <b>el comedor</b> (столовая).</p>
            <p>Мебель: <b>la mesa</b>, <b>la silla</b>, <b>la cama</b>, <b>el sofá</b>, <b>el armario</b>, <b>la nevera</b>, <b>la lámpara</b>.</p>
            <p>Части: <b>la puerta</b>, <b>la ventana</b>, <b>la pared</b>, <b>el suelo</b>.</p>`,
          examples: [
            { es: 'La cocina es pequeña pero cómoda.', ru: 'Кухня маленькая, но удобная.' },
            { es: 'Hay una mesa en el comedor.', ru: 'В столовой есть стол.' },
            { es: 'El armario está en el dormitorio.', ru: 'Шкаф находится в спальне.' }
          ]
        },
        {
          title: 'Hay, está и предлоги места',
          html: `<p><b>Hay</b> — «есть, имеется»: <i>Hay dos sillas.</i> <b>Está / están</b> — «находится»: <i>La lámpara está encima de la mesa.</i></p>
            <p>Предлоги: <b>al lado de</b> (рядом с), <b>encima de</b> (на), <b>debajo de</b> (под), <b>delante de</b> (перед), <b>detrás de</b> (за), <b>entre</b> (между), <b>enfrente de</b> (напротив), <b>cerca de</b> (около), <b>lejos de</b> (далеко от), <b>dentro de</b> (внутри), <b>fuera de</b> (снаружи), <b>arriba</b> (наверху), <b>abajo</b> (внизу), <b>a la izquierda</b> (слева), <b>a la derecha</b> (справа), <b>sobre</b> (над), <b>bajo</b> (под).</p>`,
          examples: [
            { es: 'Hay un espejo en el baño.', ru: 'В ванной есть зеркало.' },
            { es: 'La llave está dentro del armario.', ru: 'Ключ внутри шкафа.' },
            { es: 'El jardín está detrás de la casa.', ru: 'Сад за домом.' }
          ]
        }
      ],
      vocab: [
        { es: 'la casa', ru: 'дом', pos: 'сущ., ж. р.' },
        { es: 'el piso', ru: 'квартира', pos: 'сущ., м. р.' },
        { es: 'la habitación', ru: 'комната', pos: 'сущ., ж. р.' },
        { es: 'el dormitorio', ru: 'спальня', pos: 'сущ., м. р.' },
        { es: 'la cocina', ru: 'кухня', pos: 'сущ., ж. р.' },
        { es: 'el baño', ru: 'ванная', pos: 'сущ., м. р.' },
        { es: 'el salón', ru: 'гостиная', pos: 'сущ., м. р.' },
        { es: 'el comedor', ru: 'столовая', pos: 'сущ., м. р.' },
        { es: 'la puerta', ru: 'дверь', pos: 'сущ., ж. р.' },
        { es: 'la ventana', ru: 'окно', pos: 'сущ., ж. р.' },
        { es: 'la pared', ru: 'стена', pos: 'сущ., ж. р.' },
        { es: 'el suelo', ru: 'пол', pos: 'сущ., м. р.' },
        { es: 'la mesa', ru: 'стол', pos: 'сущ., ж. р.' },
        { es: 'la silla', ru: 'стул', pos: 'сущ., ж. р.' },
        { es: 'la cama', ru: 'кровать', pos: 'сущ., ж. р.' },
        { es: 'el sofá', ru: 'диван', pos: 'сущ., м. р.' },
        { es: 'el armario', ru: 'шкаф', pos: 'сущ., м. р.' },
        { es: 'la nevera', ru: 'холодильник', pos: 'сущ., ж. р.' },
        { es: 'el espejo', ru: 'зеркало', pos: 'сущ., м. р.' },
        { es: 'la lámpara', ru: 'лампа', pos: 'сущ., ж. р.' },
        { es: 'la llave', ru: 'ключ', pos: 'сущ., ж. р.' },
        { es: 'el jardín', ru: 'сад', pos: 'сущ., м. р.' },
        { es: 'el balcón', ru: 'балкон', pos: 'сущ., м. р.' },
        { es: 'la escalera', ru: 'лестница', pos: 'сущ., ж. р.' },
        { es: 'arriba', ru: 'наверху', pos: 'наречие', required: true },
        { es: 'abajo', ru: 'внизу', pos: 'наречие', required: true },
        { es: 'dentro', ru: 'внутри', pos: 'наречие', required: true },
        { es: 'fuera', ru: 'снаружи', pos: 'наречие', required: true },
        { es: 'al lado de', ru: 'рядом с', pos: 'предлог', required: true },
        { es: 'encima de', ru: 'на, сверху от', pos: 'предлог', required: true }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: '___ una mesa en la cocina.',
          options: ['Hay', 'Está', 'Es', 'Son'],
          answer: 0,
          why: 'Неопределённый предмет → hay: Hay una mesa.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте предлог: El libro está ___ la mesa. (на столе)',
          answers: ['sobre', 'encima de'],
          hint: '«На» или «сверху от».',
          why: 'Sobre / encima de la mesa — «на столе».'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: La cama está en el ___ . (спальня)',
          answers: ['dormitorio'],
          hint: 'Комната для сна.',
          why: 'La cama está en el dormitorio.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «В гостиной два стула.»',
          words: ['Hay', 'dos', 'sillas', 'en', 'el', 'salón.'],
          answer: 'Hay dos sillas en el salón.',
          why: 'Hay + количество + предмет + место.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Кухня рядом с гостиной.»',
          answers: ['La cocina está al lado del salón', 'La cocina está al lado del salón.'],
          hint: 'al lado de + el = al lado del.',
          why: 'La cocina está al lado del salón.'
        },
        {
          type: 'choice',
          prompt: 'Как сказать «под столом»?',
          options: ['encima de la mesa', 'debajo de la mesa', 'detrás de la mesa', 'delante de la mesa'],
          answer: 1,
          why: 'Debajo de — «под». Encima de — «на».'
        }
      ]
    }
  ],
  A1: [
    {
      id: 'ropa',
      icon: '👕',
      title: 'Одежда и покупки',
      es: 'La ropa y las compras',
      goal: 'Назвать одежду, выбрать размер и сделать покупку в магазине.',
      minutes: 13,
      theory: [
        {
          title: 'Указательные прилагательные',
          html: `<p><b>este / esta / estos / estas</b> — «этот / эта / эти» (близко). <b>ese / esa / esos / esas</b> — «тот / та / те» (чуть дальше). <b>aquel / aquella</b> — «тот вон там» (далеко).</p>
            <p>Они согласуются с существительным: <i>esta camisa</i>, <i>estos zapatos</i>, <i>aquellas botas</i>.</p>
            <p><b>Llevar</b> — «носить, быть одетым в»; <b>ponerse</b> — «надевать»; <b>probarse</b> — «примерять» (o → ue: me pruebo).</p>`,
          examples: [
            { es: 'Esta camisa es demasiado cara.', ru: 'Эта рубашка слишком дорогая.' },
            { es: 'Me pruebo los vaqueros.', ru: 'Я примеряю джинсы.' },
            { es: 'Llevo un abrigo negro.', ru: 'На мне чёрное пальто.' }
          ]
        },
        {
          title: 'В магазине',
          html: `<p><b>¿Cuánto cuesta?</b> — Сколько стоит? <b>¿Tiene otra talla?</b> — Есть другой размер? <b>Me lo llevo</b> — Беру.</p>
            <p><b>La talla</b> — размер одежды, <b>el probador</b> — примерочная, <b>la caja</b> — касса, <b>la rebaja</b> — скидка.</p>
            <p>Прилагательные: <b>barato</b> (дешёвый), <b>caro</b> (дорогой), <b>cómodo</b> (удобный), <b>estrecho</b> (узкий), <b>ancho</b> (широкий).</p>`,
          examples: [
            { es: '¿Cuánto cuesta esta falda?', ru: 'Сколько стоит эта юбка?' },
            { es: '¿Puedo probármelo?', ru: 'Можно это примерить?' },
            { es: 'Me lo llevo, gracias.', ru: 'Я это беру, спасибо.' }
          ]
        }
      ],
      vocab: [
        { es: 'la ropa', ru: 'одежда', pos: 'сущ., ж. р.' },
        { es: 'la camisa', ru: 'рубашка', pos: 'сущ., ж. р.' },
        { es: 'la camiseta', ru: 'футболка', pos: 'сущ., ж. р.' },
        { es: 'el pantalón', ru: 'брюки', pos: 'сущ., м. р.' },
        { es: 'los vaqueros', ru: 'джинсы', pos: 'сущ., мн.' },
        { es: 'la falda', ru: 'юбка', pos: 'сущ., ж. р.' },
        { es: 'el vestido', ru: 'платье', pos: 'сущ., м. р.' },
        { es: 'el jersey', ru: 'свитер', pos: 'сущ., м. р.' },
        { es: 'la chaqueta', ru: 'куртка', pos: 'сущ., ж. р.' },
        { es: 'el abrigo', ru: 'пальто', pos: 'сущ., м. р.' },
        { es: 'los zapatos', ru: 'туфли', pos: 'сущ., мн.' },
        { es: 'las zapatillas', ru: 'кроссовки', pos: 'сущ., мн.' },
        { es: 'los calcetines', ru: 'носки', pos: 'сущ., мн.' },
        { es: 'el sombrero', ru: 'шляпа', pos: 'сущ., м. р.' },
        { es: 'la bufanda', ru: 'шарф', pos: 'сущ., ж. р.' },
        { es: 'los guantes', ru: 'перчатки', pos: 'сущ., мн.' },
        { es: 'el cinturón', ru: 'ремень', pos: 'сущ., м. р.' },
        { es: 'la bolsa', ru: 'сумка, пакет', pos: 'сущ., ж. р.' },
        { es: 'el bolso', ru: 'сумочка', pos: 'сущ., м. р.' },
        { es: 'la talla', ru: 'размер', pos: 'сущ., ж. р.' },
        { es: 'el probador', ru: 'примерочная', pos: 'сущ., м. р.' },
        { es: 'barato', ru: 'дешёвый', pos: 'прил.' },
        { es: 'caro', ru: 'дорогой', pos: 'прил.' },
        { es: 'cómodo', ru: 'удобный', pos: 'прил.' },
        { es: 'estrecho', ru: 'узкий', pos: 'прил.' },
        { es: 'ancho', ru: 'широкий', pos: 'прил.' },
        { es: 'probarse', ru: 'примерять', pos: 'возвратный' },
        { es: 'llevar', ru: 'носить', pos: 'глагол' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Выберите форму: ___ camisa es bonita.',
          options: ['Este', 'Esta', 'Estos', 'Estas'],
          answer: 1,
          why: 'Camisa — женский род: esta camisa.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Me ___ los vaqueros. (probarse)',
          answers: ['pruebo'],
          hint: 'Корень o → ue.',
          why: 'Probarse → me pruebo: «я примеряю».'
        },
        {
          type: 'choice',
          prompt: 'Какое слово означает «туфли»?',
          options: ['los zapatos', 'los calcetines', 'los guantes', 'las zapatillas'],
          answer: 0,
          why: 'Los zapatos — туфли. Las zapatillas — кроссовки.'
        },
        {
          type: 'order',
          prompt: 'Соберите вопрос «Сколько стоит эта футболка?»',
          words: ['¿Cuánto', 'cuesta', 'esta', 'camiseta?'],
          answer: '¿Cuánto cuesta esta camiseta?',
          why: 'Cuesta — форма от costar для единственного числа.'
        },
        {
          type: 'choice',
          prompt: 'Что значит <b>llevar</b> в контексте одежды?',
          options: ['снимать', 'носить', 'стирать', 'покупать'],
          answer: 1,
          why: 'Llevar — «носить, быть одетым в». «Надевать» — ponerse.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я примеряю красное платье.»',
          answers: ['Me pruebo el vestido rojo', 'Me pruebo el vestido rojo.'],
          hint: 'Probarse + vestido rojo.',
          why: 'Me pruebo el vestido rojo. Pruebo — форма yo от probarse.'
        }
      ]
    },
    {
      id: 'tiempo',
      icon: '🌦️',
      title: 'Погода и времена года',
      es: 'El tiempo y las estaciones',
      goal: 'Говорить о погоде, сезонах и прогнозе.',
      minutes: 12,
      theory: [
        {
          title: 'Погода: устойчивые конструкции',
          html: `<p>Большинство фраз строится с <b>hacer</b>: <b>hace sol</b> (солнечно), <b>hace frío</b> (холодно), <b>hace calor</b> (жарко), <b>hace viento</b> (ветрено).</p>
            <p>Дождь и снег — отдельные глаголы: <b>llueve</b> (идёт дождь), <b>nieva</b> (идёт снег). Состояние неба: <b>está nublado</b> (облачно), <b>está despejado</b> (ясно).</p>
            <p>Вопрос: <b>¿Qué tiempo hace?</b> — Какая погода?</p>`,
          examples: [
            { es: 'Hoy hace mucho calor.', ru: 'Сегодня очень жарко.' },
            { es: 'Llueve y hace viento.', ru: 'Идёт дождь и ветрено.' },
            { es: 'Está nublado, pero no llueve.', ru: 'Облачно, но дождя нет.' }
          ]
        },
        {
          title: 'Сезоны и прогноз',
          html: `<p><b>la primavera</b> (весна), <b>el verano</b> (лето), <b>el otoño</b> (осень), <b>el invierno</b> (зима).</p>
            <p>Будущее: <b>ir a + инфинитив</b> — <i>Va a llover.</i> «Собирается дождь». Прогноз: <b>el pronóstico del tiempo</b>.</p>
            <p><b>El grado</b> — градус, <b>la temperatura</b> — температура. <i>Estamos a diez grados.</i></p>`,
          examples: [
            { es: 'En verano hace mucho calor.', ru: 'Летом очень жарко.' },
            { es: 'En invierno nieva en la montaña.', ru: 'Зимой в горах идёт снег.' },
            { es: 'Mañana va a llover.', ru: 'Завтра будет дождь.' }
          ]
        }
      ],
      vocab: [
        { es: 'el tiempo', ru: 'погода; время', pos: 'сущ., м. р.' },
        { es: 'hace sol', ru: 'солнечно', pos: 'выражение' },
        { es: 'hace frío', ru: 'холодно', pos: 'выражение' },
        { es: 'hace calor', ru: 'жарко', pos: 'выражение' },
        { es: 'hace viento', ru: 'ветрено', pos: 'выражение' },
        { es: 'llueve', ru: 'идёт дождь', pos: 'глагол' },
        { es: 'nieva', ru: 'идёт снег', pos: 'глагол' },
        { es: 'está nublado', ru: 'облачно', pos: 'выражение' },
        { es: 'la lluvia', ru: 'дождь', pos: 'сущ., ж. р.' },
        { es: 'la nieve', ru: 'снег', pos: 'сущ., ж. р.' },
        { es: 'el sol', ru: 'солнце', pos: 'сущ., м. р.' },
        { es: 'el viento', ru: 'ветер', pos: 'сущ., м. р.' },
        { es: 'la nube', ru: 'облако', pos: 'сущ., ж. р.' },
        { es: 'la tormenta', ru: 'гроза', pos: 'сущ., ж. р.' },
        { es: 'la primavera', ru: 'весна', pos: 'сущ., ж. р.' },
        { es: 'el verano', ru: 'лето', pos: 'сущ., м. р.' },
        { es: 'el otoño', ru: 'осень', pos: 'сущ., м. р.' },
        { es: 'el invierno', ru: 'зима', pos: 'сущ., м. р.' },
        { es: 'la temperatura', ru: 'температура', pos: 'сущ., ж. р.' },
        { es: 'el grado', ru: 'градус', pos: 'сущ., м. р.' },
        { es: 'el clima', ru: 'климат', pos: 'сущ., м. р.' },
        { es: 'húmedo', ru: 'влажный', pos: 'прил.' },
        { es: 'seco', ru: 'сухой', pos: 'прил.' },
        { es: 'cálido', ru: 'тёплый', pos: 'прил.' },
        { es: 'fresco', ru: 'прохладный', pos: 'прил.' },
        { es: 'el paraguas', ru: 'зонт', pos: 'сущ., м. р.' },
        { es: 'el cielo', ru: 'небо', pos: 'сущ., м. р.' },
        { es: 'el pronóstico', ru: 'прогноз', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: '___ frío hoy.',
          options: ['Hace', 'Está', 'Hay', 'Es'],
          answer: 0,
          why: 'Погода с существительным: hace frío.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте глагол: En verano ___ calor. (hacer)',
          answers: ['hace'],
          hint: 'Форма 3-го лица.',
          why: 'En verano hace calor.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>llueve</b>?',
          options: ['идёт снег', 'идёт дождь', 'светит солнце', 'дует ветер'],
          answer: 1,
          why: 'Llover → llueve: «идёт дождь».'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Зимой часто идёт снег.»',
          words: ['En', 'invierno', 'nieva', 'mucho.'],
          answer: 'En invierno nieva mucho.',
          why: 'Nieva — безличная форма «идёт снег».'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Завтра будет солнечно.»',
          answers: ['Mañana hará sol', 'Mañana hará sol.', 'Mañana va a hacer sol', 'Mañana va a hacer sol.'],
          hint: 'Hacer sol в будущем.',
          why: 'Mañana hará sol / va a hacer sol.'
        },
        {
          type: 'choice',
          prompt: 'Какое время года — <b>el otoño</b>?',
          options: ['весна', 'лето', 'осень', 'зима'],
          answer: 2,
          why: 'El otoño — осень.'
        }
      ]
    },
    {
      id: 'rutina',
      icon: '⏰',
      title: 'Распорядок дня',
      es: 'La rutina diaria',
      goal: 'Рассказать о своём дне, времени и привычках.',
      minutes: 13,
      theory: [
        {
          title: 'Возвратные глаголы в распорядке',
          html: `<p>Ежедневные действия часто возвратные: <b>despertarse</b> (просыпаться), <b>levantarse</b> (вставать), <b>ducharse</b> (принимать душ), <b>vestirse</b> (одеваться), <b>acostarse</b> (ложиться).</p>
            <p>Частица меняется по лицам: <i>me despierto, te despiertas, se despierta, nos despertamos</i>. Глаголы с чередованием сохраняют его: <i>me despierto</i> (e → ie), <i>me visto</i> (e → i), <i>me acuesto</i> (o → ue).</p>`,
          examples: [
            { es: 'Me despierto a las siete.', ru: 'Я просыпаюсь в семь.' },
            { es: 'Ella se ducha por la mañana.', ru: 'Она принимает душ утром.' },
            { es: 'Nos acostamos tarde.', ru: 'Мы поздно ложимся.' }
          ]
        },
        {
          title: 'Время и частота',
          html: `<p><b>antes de</b> + инфинитив — «до того как»: <i>antes de cenar</i>. <b>después de</b> + инфинитив — «после того как»: <i>después de comer</i>.</p>
            <p>Частота: <b>siempre</b>, <b>todos los días</b>, <b>a veces</b>, <b>nunca</b>, <b>casi siempre</b>, <b>de vez en cuando</b>.</p>
            <p><b>Temprano</b> — рано, <b>tarde</b> — поздно. <b>Por la mañana / tarde / noche</b>.</p>`,
          examples: [
            { es: 'Siempre desayuno antes de trabajar.', ru: 'Я всегда завтракаю перед работой.' },
            { es: 'A veces ceno tarde.', ru: 'Иногда я ужинаю поздно.' },
            { es: 'Después de cenar, veo la tele.', ru: 'После ужина я смотрю телевизор.' }
          ]
        }
      ],
      vocab: [
        { es: 'despertarse', ru: 'просыпаться', pos: 'возвратный' },
        { es: 'levantarse', ru: 'вставать', pos: 'возвратный' },
        { es: 'ducharse', ru: 'принимать душ', pos: 'возвратный' },
        { es: 'vestirse', ru: 'одеваться', pos: 'возвратный' },
        { es: 'desayunar', ru: 'завтракать', pos: 'глагол' },
        { es: 'almorzar', ru: 'обедать', pos: 'глагол' },
        { es: 'cenar', ru: 'ужинать', pos: 'глагол' },
        { es: 'cepillarse los dientes', ru: 'чистить зубы', pos: 'выражение' },
        { es: 'peinarse', ru: 'причёсываться', pos: 'возвратный' },
        { es: 'acostarse', ru: 'ложиться спать', pos: 'возвратный' },
        { es: 'dormirse', ru: 'засыпать', pos: 'возвратный' },
        { es: 'descansar', ru: 'отдыхать', pos: 'глагол' },
        { es: 'empezar', ru: 'начинать', pos: 'глагол' },
        { es: 'terminar', ru: 'заканчивать', pos: 'глагол' },
        { es: 'temprano', ru: 'рано', pos: 'наречие' },
        { es: 'tarde', ru: 'поздно', pos: 'наречие' },
        { es: 'siempre', ru: 'всегда', pos: 'наречие' },
        { es: 'nunca', ru: 'никогда', pos: 'наречие' },
        { es: 'a veces', ru: 'иногда', pos: 'выражение' },
        { es: 'todos los días', ru: 'каждый день', pos: 'выражение' },
        { es: 'antes de', ru: 'до, перед', pos: 'предлог' },
        { es: 'después de', ru: 'после', pos: 'предлог' },
        { es: 'la rutina', ru: 'распорядок', pos: 'сущ., ж. р.' },
        { es: 'el desayuno', ru: 'завтрак', pos: 'сущ., м. р.' },
        { es: 'el almuerzo', ru: 'обед', pos: 'сущ., м. р.' },
        { es: 'la cena', ru: 'ужин', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: Me ___ a las siete. (despertarse)',
          answers: ['despierto'],
          hint: 'e → ie.',
          why: 'Despertarse → me despierto.'
        },
        {
          type: 'choice',
          prompt: 'Ella ___ los dientes después de desayunar.',
          options: ['se cepilla', 'se cepillan', 'cepilla', 'me cepillo'],
          answer: 0,
          why: 'Cepillarse: ella se cepilla los dientes.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Nosotros ___ a las once. (acostarse)',
          answers: ['acostamos'],
          hint: 'o → ue только под ударением; в nosotros чередования нет.',
          why: 'Nos acostamos — «мы ложимся».'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «После ужина я смотрю телевизор.»',
          words: ['Después', 'de', 'cenar,', 'veo', 'la', 'tele.'],
          answer: 'Después de cenar, veo la tele.',
          why: 'Después de + инфинитив; veo la tele.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я встаю рано.»',
          answers: ['Me levanto temprano', 'Me levanto temprano.'],
          hint: 'Levantarse + temprano.',
          why: 'Me levanto temprano.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>a veces</b>?',
          options: ['всегда', 'никогда', 'иногда', 'каждый день'],
          answer: 2,
          why: 'A veces — иногда. Siempre — всегда, nunca — никогда.'
        }
      ]
    }
  ],
  A2: [
    {
      id: 'salud',
      icon: '🩺',
      title: 'Здоровье и тело',
      es: 'La salud y el cuerpo',
      goal: 'Назвать симптомы, объяснить врачу проблему и получить совет.',
      minutes: 14,
      theory: [
        {
          title: 'Doler и симптомы',
          html: `<p><b>Doler</b> работает как <b>gustar</b>: подлежащее — то, что болит. <i>Me duele la cabeza.</i> — «У меня болит голова». <i>Me duelen los pies.</i> — «У меня болят ноги».</p>
            <p>Конструкция <b>tener dolor de</b> + часть тела: <i>tengo dolor de garganta</i>. Другие симптомы: <b>tener fiebre</b>, <b>tener tos</b>, <b>estar mareado</b>, <b>sentirse mal</b>.</p>`,
          examples: [
            { es: 'Me duele el estómago.', ru: 'У меня болит живот.' },
            { es: 'Tengo dolor de cabeza y fiebre.', ru: 'У меня болит голова и есть температура.' },
            { es: 'Me siento mareado.', ru: 'Мне плохо / у меня кружится голова.' }
          ]
        },
        {
          title: 'У врача и в аптеке',
          html: `<p>Полезно: <b>Pedir una cita</b> (записаться на приём), <b>la receta</b> (рецепт), <b>la pastilla</b> (таблетка), <b>la farmacia</b> (аптека).</p>
            <p>Советы: <b>Debes</b> + инфинитив — «ты должен»; <b>Tienes que</b> + инфинитив — «тебе нужно»; <b>No debes</b> — «не следует». <i>Debes descansar. Tienes que tomar la medicina.</i></p>`,
          examples: [
            { es: 'Debes descansar y beber agua.', ru: 'Тебе нужно отдыхать и пить воду.' },
            { es: 'Tienes que tomar una pastilla cada ocho horas.', ru: 'Нужно принимать таблетку каждые восемь часов.' },
            { es: 'Voy a pedir una cita con el médico.', ru: 'Я запишусь к врачу.' }
          ]
        }
      ],
      vocab: [
        { es: 'la salud', ru: 'здоровье', pos: 'сущ., ж. р.' },
        { es: 'la enfermedad', ru: 'болезнь', pos: 'сущ., ж. р.' },
        { es: 'el dolor', ru: 'боль', pos: 'сущ., м. р.' },
        { es: 'doler', ru: 'болеть', pos: 'глагол (o→ue)' },
        { es: 'la cabeza', ru: 'голова', pos: 'сущ., ж. р.' },
        { es: 'el estómago', ru: 'живот, желудок', pos: 'сущ., м. р.' },
        { es: 'la garganta', ru: 'горло', pos: 'сущ., ж. р.' },
        { es: 'la espalda', ru: 'спина', pos: 'сущ., ж. р.' },
        { es: 'la fiebre', ru: 'температура', pos: 'сущ., ж. р.' },
        { es: 'la tos', ru: 'кашель', pos: 'сущ., ж. р.' },
        { es: 'el resfriado', ru: 'простуда', pos: 'сущ., м. р.' },
        { es: 'la gripe', ru: 'грипп', pos: 'сущ., ж. р.' },
        { es: 'la herida', ru: 'рана', pos: 'сущ., ж. р.' },
        { es: 'la medicina', ru: 'лекарство, медицина', pos: 'сущ., ж. р.' },
        { es: 'la pastilla', ru: 'таблетка', pos: 'сущ., ж. р.' },
        { es: 'la receta', ru: 'рецепт', pos: 'сущ., ж. р.' },
        { es: 'el médico', ru: 'врач', pos: 'сущ., м. р.' },
        { es: 'la enfermera', ru: 'медсестра', pos: 'сущ., ж. р.' },
        { es: 'el hospital', ru: 'больница', pos: 'сущ., м. р.' },
        { es: 'la farmacia', ru: 'аптека', pos: 'сущ., ж. р.' },
        { es: 'sano', ru: 'здоровый', pos: 'прил.' },
        { es: 'enfermo', ru: 'больной', pos: 'прил.' },
        { es: 'mareado', ru: 'чувствующий головокружение', pos: 'прил.' },
        { es: 'cansado', ru: 'уставший', pos: 'прил.' },
        { es: 'respirar', ru: 'дышать', pos: 'глагол' },
        { es: 'cuidarse', ru: 'заботиться о себе', pos: 'возвратный' },
        { es: 'sentirse', ru: 'чувствовать себя', pos: 'возвратный' },
        { es: 'mejorar', ru: 'улучшаться', pos: 'глагол' },
        { es: 'empeorar', ru: 'ухудшаться', pos: 'глагол' },
        { es: 'la cita', ru: 'приём, запись', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: Me ___ la cabeza. (doler)',
          answers: ['duele'],
          hint: 'La cabeza — единственное число.',
          why: 'Me duele la cabeza — «у меня болит голова».'
        },
        {
          type: 'choice',
          prompt: 'Как сказать «боль в горле»?',
          options: ['dolor de estómago', 'dolor de garganta', 'dolor de espalda', 'dolor de cabeza'],
          answer: 1,
          why: 'La garganta — горло: dolor de garganta.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте глагол: Debes ___ la medicina. (tomar)',
          answers: ['tomar'],
          hint: 'После deber — инфинитив.',
          why: 'Debes tomar la medicina — «тебе нужно принимать лекарство».'
        },
        {
          type: 'order',
          prompt: 'Соберите совет «Если плохо себя чувствуешь, иди к врачу.»',
          words: ['Si', 'te', 'sientes', 'mal,', 've', 'al', 'médico.'],
          answer: 'Si te sientes mal, ve al médico.',
          why: 'Si + presente; ve — императив от ir.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «У меня болит живот.»',
          answers: ['Me duele el estómago', 'Me duele el estómago.'],
          hint: 'Doler + el estómago.',
          why: 'Me duele el estómago.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>la receta</b>?',
          options: ['больница', 'рецепт', 'таблетка', 'прививка'],
          answer: 1,
          why: 'La receta — рецепт. La pastilla — таблетка.'
        }
      ]
    },
    {
      id: 'viajes',
      icon: '✈️',
      title: 'Путешествия и транспорт',
      es: 'Los viajes y el transporte',
      goal: 'Забронировать поездку, пройти аэропорт и объяснить маршрут.',
      minutes: 15,
      theory: [
        {
          title: 'В аэропорту и на вокзале',
          html: `<p><b>El billete</b> — билет, <b>el pasaporte</b> — паспорт, <b>la maleta</b> — чемодан, <b>el equipaje</b> — багаж, <b>la aduana</b> — таможня. Глаголы: <b>facturar</b> (сдавать багаж), <b>embarcar</b> (садиться на рейс), <b>reservar</b> (бронировать), <b>perder</b> (опоздать, потерять).</p>
            <p><b>¿A qué hora sale el tren?</b> — Во сколько отправляется поезд? <b>¿De qué andén?</b> — С какой платформы?</p>`,
          examples: [
            { es: 'Quiero reservar una habitación doble.', ru: 'Я хочу забронировать двухместный номер.' },
            { es: 'El vuelo sale a las diez.', ru: 'Рейс вылетает в десять.' },
            { es: 'He perdido mi equipaje.', ru: 'Я потерял свой багаж.' }
          ]
        },
        {
          title: 'Сравнения и советы',
          html: `<p>Сравнение: <b>más ... que</b> (более ... чем), <b>menos ... que</b> (менее ... чем), <b>tan ... como</b> (такой же ... как). Неправильные: <b>mejor</b> (лучше), <b>peor</b> (хуже).</p>
            <p>Советы: <b>Deberías</b> + инфинитив. <b>Es mejor</b> + инфинитив. <b>No olvides</b> + инфинитив.</p>`,
          examples: [
            { es: 'El tren es más barato que el avión.', ru: 'Поезд дешевле самолёта.' },
            { es: 'Es mejor reservar con antelación.', ru: 'Лучше бронировать заранее.' },
            { es: 'Deberías llevar menos equipaje.', ru: 'Тебе стоит взять меньше багажа.' }
          ]
        }
      ],
      vocab: [
        { es: 'el viaje', ru: 'поездка, путешествие', pos: 'сущ., м. р.' },
        { es: 'viajar', ru: 'путешествовать', pos: 'глагол' },
        { es: 'el avión', ru: 'самолёт', pos: 'сущ., м. р.' },
        { es: 'el aeropuerto', ru: 'аэропорт', pos: 'сущ., м. р.' },
        { es: 'el billete', ru: 'билет', pos: 'сущ., м. р.' },
        { es: 'el pasaporte', ru: 'паспорт', pos: 'сущ., м. р.' },
        { es: 'la maleta', ru: 'чемодан', pos: 'сущ., ж. р.' },
        { es: 'el equipaje', ru: 'багаж', pos: 'сущ., м. р.' },
        { es: 'la aduana', ru: 'таможня', pos: 'сущ., ж. р.' },
        { es: 'el tren', ru: 'поезд', pos: 'сущ., м. р.' },
        { es: 'la estación', ru: 'вокзал, станция', pos: 'сущ., ж. р.' },
        { es: 'el autobús', ru: 'автобус', pos: 'сущ., м. р.' },
        { es: 'el coche', ru: 'машина', pos: 'сущ., м. р.' },
        { es: 'el barco', ru: 'корабль', pos: 'сущ., м. р.' },
        { es: 'el hotel', ru: 'отель', pos: 'сущ., м. р.' },
        { es: 'la habitación', ru: 'номер, комната', pos: 'сущ., ж. р.' },
        { es: 'la reserva', ru: 'бронирование', pos: 'сущ., ж. р.' },
        { es: 'el destino', ru: 'место назначения', pos: 'сущ., м. р.' },
        { es: 'la playa', ru: 'пляж', pos: 'сущ., ж. р.' },
        { es: 'la montaña', ru: 'гора', pos: 'сущ., ж. р.' },
        { es: 'el mapa', ru: 'карта', pos: 'сущ., м. р.' },
        { es: 'la excursión', ru: 'экскурсия', pos: 'сущ., ж. р.' },
        { es: 'el turista', ru: 'турист', pos: 'сущ., м. р.' },
        { es: 'alojarse', ru: 'останавливаться, жить', pos: 'возвратный' },
        { es: 'reservar', ru: 'бронировать', pos: 'глагол' },
        { es: 'facturar', ru: 'сдавать багаж', pos: 'глагол' },
        { es: 'embarcar', ru: 'садиться на рейс', pos: 'глагол' },
        { es: 'perder', ru: 'терять, опаздывать', pos: 'глагол' },
        { es: 'llegar', ru: 'прибывать', pos: 'глагол' },
        { es: 'salir', ru: 'уезжать, выходить', pos: 'глагол' },
        { es: 'temprano', ru: 'рано', pos: 'наречие' },
        { es: 'tarde', ru: 'поздно', pos: 'наречие' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: ___ una habitación doble. (reservar, yo)',
          answers: ['reservo', 'quiero reservar'],
          hint: 'Простое настоящее или «хочу забронировать».',
          why: 'Reservo / quiero reservar una habitación doble.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>el billete de avión</b>?',
          options: ['посадочный талон', 'авиабилет', 'паспорт', 'чемодан'],
          answer: 1,
          why: 'Billete de avión — авиабилет.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму salir: El tren ___ a las ocho.',
          answers: ['sale'],
          hint: 'Третье лицо единственного числа.',
          why: 'El tren sale a las ocho — поезд отправляется в восемь.'
        },
        {
          type: 'order',
          prompt: 'Соберите фразу «Я хочу забронировать двухместный номер.»',
          words: ['Quiero', 'reservar', 'una', 'habitación', 'doble.'],
          answer: 'Quiero reservar una habitación doble.',
          why: 'Querer + инфинитив reservar.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Мы едем в Испанию на самолёте.»',
          answers: ['Viajamos a España en avión', 'Viajamos a España en avión.', 'Vamos a España en avión', 'Vamos a España en avión.'],
          hint: 'Viajar / ir + en avión.',
          why: 'Viajamos / vamos a España en avión.'
        },
        {
          type: 'choice',
          prompt: 'Какая сравнительная форма верна?',
          options: ['más caro que', 'más caro como', 'tan caro que', 'menos caro como'],
          answer: 0,
          why: 'Más + прилагательное + que — «более ... чем».'
        }
      ]
    },
    {
      id: 'trabajo',
      icon: '💼',
      title: 'Работа и профессии',
      es: 'El trabajo y las profesiones',
      goal: 'Рассказать о работе, опыте и пройти собеседование.',
      minutes: 14,
      theory: [
        {
          title: 'Профессии и рабочее место',
          html: `<p>Профессии: <b>el médico</b>, <b>la profesora</b>, <b>el ingeniero</b>, <b>la abogada</b>. С <b>ser</b> артикль обычно не нужен: <i>Soy ingeniero.</i></p>
            <p>Место работы: <b>la oficina</b>, <b>la empresa</b>, <b>el taller</b>, <b>el hospital</b>. Документы: <b>el contrato</b>, <b>el currículum</b>, <b>la entrevista</b>.</p>`,
          examples: [
            { es: 'Trabajo en una empresa internacional.', ru: 'Я работаю в международной компании.' },
            { es: 'Soy profesora de español.', ru: 'Я преподаватель испанского.' },
            { es: 'Tengo una entrevista mañana.', ru: 'Завтра у меня собеседование.' }
          ]
        },
        {
          title: 'Опыт и условия',
          html: `<p><b>He trabajado</b> — «я работал» (perfecto): опыт до настоящего момента. <b>Trabajo desde 2020</b> — «работаю с 2020 года».</p>
            <p><b>Tener que</b> + инфинитив — обязанность. <b>Ganar</b> — зарабатывать, <b>cobrar</b> — получать зарплату, <b>solicitar</b> — подавать заявку.</p>
            <p>Условия: <b>a tiempo completo</b> (полная занятость), <b>a tiempo parcial</b> (частичная), <b>el sueldo</b> (зарплата), <b>el horario</b> (график).</p>`,
          examples: [
            { es: 'He trabajado en tres países.', ru: 'Я работал в трёх странах.' },
            { es: 'Trabajo a tiempo completo.', ru: 'Я работаю полный день.' },
            { es: 'Quiero solicitar el puesto.', ru: 'Я хочу подать заявку на должность.' }
          ]
        }
      ],
      vocab: [
        { es: 'el trabajo', ru: 'работа', pos: 'сущ., м. р.' },
        { es: 'trabajar', ru: 'работать', pos: 'глагол' },
        { es: 'el empleo', ru: 'занятость, работа', pos: 'сущ., м. р.' },
        { es: 'el puesto', ru: 'должность', pos: 'сущ., м. р.' },
        { es: 'la empresa', ru: 'компания', pos: 'сущ., ж. р.' },
        { es: 'el jefe', ru: 'начальник', pos: 'сущ., м. р.' },
        { es: 'la jefa', ru: 'начальница', pos: 'сущ., ж. р.' },
        { es: 'el compañero', ru: 'коллега', pos: 'сущ., м. р.' },
        { es: 'el sueldo', ru: 'зарплата', pos: 'сущ., м. р.' },
        { es: 'el horario', ru: 'график', pos: 'сущ., м. р.' },
        { es: 'la reunión', ru: 'встреча, совещание', pos: 'сущ., ж. р.' },
        { es: 'el proyecto', ru: 'проект', pos: 'сущ., м. р.' },
        { es: 'el cliente', ru: 'клиент', pos: 'сущ., м. р.' },
        { es: 'la oficina', ru: 'офис', pos: 'сущ., ж. р.' },
        { es: 'el contrato', ru: 'контракт', pos: 'сущ., м. р.' },
        { es: 'la entrevista', ru: 'собеседование, интервью', pos: 'сущ., ж. р.' },
        { es: 'el currículum', ru: 'резюме', pos: 'сущ., м. р.' },
        { es: 'la experiencia', ru: 'опыт', pos: 'сущ., ж. р.' },
        { es: 'el título', ru: 'диплом', pos: 'сущ., м. р.' },
        { es: 'la carrera', ru: 'профессия, карьера', pos: 'сущ., ж. р.' },
        { es: 'contratar', ru: 'нанимать', pos: 'глагол' },
        { es: 'despedir', ru: 'увольнять', pos: 'глагол' },
        { es: 'ganar', ru: 'зарабатывать', pos: 'глагол' },
        { es: 'cobrar', ru: 'получать зарплату', pos: 'глагол' },
        { es: 'solicitar', ru: 'подавать заявку', pos: 'глагол' },
        { es: 'contratado', ru: 'нанятый', pos: 'прил.' },
        { es: 'autónomo', ru: 'самозанятый', pos: 'прил.' },
        { es: 'a tiempo completo', ru: 'полная занятость', pos: 'выражение' },
        { es: 'a tiempo parcial', ru: 'частичная занятость', pos: 'выражение' },
        { es: 'el paro', ru: 'безработица', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Trabajo ___ tiempo completo.',
          answers: ['a'],
          hint: 'Устойчивое выражение.',
          why: 'Trabajar a tiempo completo — работать полный день.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>solicitar un puesto</b>?',
          options: ['уволить с должности', 'подать заявку на должность', 'получить зарплату', 'уйти в отпуск'],
          answer: 1,
          why: 'Solicitar — подавать заявку; puesto — должность.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте причастие: He ___ aquí dos años. (trabajar)',
          answers: ['trabajado'],
          hint: 'Perfecto: haber + participio.',
          why: 'He trabajado aquí dos años.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Завтра у меня собеседование.»',
          words: ['Tengo', 'una', 'entrevista', 'de', 'trabajo', 'mañana.'],
          answer: 'Tengo una entrevista de trabajo mañana.',
          why: 'Entrevista de trabajo — собеседование.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я работаю в офисе.»',
          answers: ['Trabajo en una oficina', 'Trabajo en una oficina.', 'Trabajo en la oficina', 'Trabajo en la oficina.'],
          hint: 'Trabajar en + oficina.',
          why: 'Trabajo en una / la oficina.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>el sueldo</b>?',
          options: ['график', 'зарплата', 'должность', 'контракт'],
          answer: 1,
          why: 'El sueldo — зарплата. El horario — график.'
        }
      ]
    }
  ],
  B1: [
    {
      id: 'medio-ambiente',
      icon: '🌍',
      title: 'Экология и окружающая среда',
      es: 'El medio ambiente',
      goal: 'Обсуждать экологические проблемы, причины и решения.',
      minutes: 16,
      theory: [
        {
          title: 'Проблемы и причины',
          html: `<p>Лексика: <b>la contaminación</b> (загрязнение), <b>el cambio climático</b> (изменение климата), <b>el calentamiento global</b>, <b>la sequía</b> (засуха), <b>la inundación</b> (наводнение), <b>la especie en peligro de extinción</b> (вид под угрозой исчезновения).</p>
            <p>Причины: <b>debido a</b> (из-за), <b>a causa de</b> (по причине), <b>por culpa de</b> (по вине). Следствие: <b>por lo tanto</b> (следовательно), <b>como resultado</b> (в результате).</p>`,
          examples: [
            { es: 'La contaminación es un problema global.', ru: 'Загрязнение — глобальная проблема.' },
            { es: 'El cambio climático provoca sequías.', ru: 'Изменение климата вызывает засухи.' },
            { es: 'Muchas especies están en peligro.', ru: 'Многие виды находятся под угрозой.' }
          ]
        },
        {
          title: 'Решения и subjuntivo',
          html: `<p>После <b>es importante que</b>, <b>es necesario que</b>, <b>para que</b> используется subjuntivo: <i>Es importante que reciclemos. Para que el planeta sobreviva, debemos actuar.</i></p>
            <p>Полезные конструкции: <b>hay que</b> + инфинитив (надо), <b>se puede</b> + инфинитив (можно), <b>debemos</b> + инфинитив (мы должны).</p>
            <p>Решения: <b>reciclar</b>, <b>reducir</b>, <b>reutilizar</b>, <b>ahorrar energía</b>, <b>usar transporte público</b>.</p>`,
          examples: [
            { es: 'Es importante que reduzcamos el plástico.', ru: 'Важно, чтобы мы сократили пластик.' },
            { es: 'Hay que reciclar más.', ru: 'Нужно больше перерабатывать.' },
            { es: 'Se puede ahorrar energía en casa.', ru: 'Можно экономить энергию дома.' }
          ]
        }
      ],
      vocab: [
        { es: 'el medio ambiente', ru: 'окружающая среда', pos: 'сущ., м. р.' },
        { es: 'la contaminación', ru: 'загрязнение', pos: 'сущ., ж. р.' },
        { es: 'contaminar', ru: 'загрязнять', pos: 'глагол' },
        { es: 'el cambio climático', ru: 'изменение климата', pos: 'выражение' },
        { es: 'el calentamiento global', ru: 'глобальное потепление', pos: 'выражение' },
        { es: 'la energía', ru: 'энергия', pos: 'сущ., ж. р.' },
        { es: 'renovable', ru: 'возобновляемый', pos: 'прил.' },
        { es: 'el combustible', ru: 'топливо', pos: 'сущ., м. р.' },
        { es: 'el plástico', ru: 'пластик', pos: 'сущ., м. р.' },
        { es: 'la basura', ru: 'мусор', pos: 'сущ., ж. р.' },
        { es: 'reciclar', ru: 'перерабатывать', pos: 'глагол' },
        { es: 'el residuo', ru: 'отходы', pos: 'сущ., м. р.' },
        { es: 'el bosque', ru: 'лес', pos: 'сущ., м. р.' },
        { es: 'la selva', ru: 'тропический лес', pos: 'сущ., ж. р.' },
        { es: 'el río', ru: 'река', pos: 'сущ., м. р.' },
        { es: 'el mar', ru: 'море', pos: 'сущ., м. р.' },
        { es: 'el océano', ru: 'океан', pos: 'сущ., м. р.' },
        { es: 'la especie', ru: 'вид', pos: 'сущ., ж. р.' },
        { es: 'extinguirse', ru: 'вымирать', pos: 'возвратный' },
        { es: 'proteger', ru: 'защищать', pos: 'глагол' },
        { es: 'conservar', ru: 'сохранять', pos: 'глагол' },
        { es: 'reducir', ru: 'сокращать', pos: 'глагол' },
        { es: 'reutilizar', ru: 'использовать повторно', pos: 'глагол' },
        { es: 'el desarrollo sostenible', ru: 'устойчивое развитие', pos: 'выражение' },
        { es: 'la sequía', ru: 'засуха', pos: 'сущ., ж. р.' },
        { es: 'la inundación', ru: 'наводнение', pos: 'сущ., ж. р.' },
        { es: 'el aire', ru: 'воздух', pos: 'сущ., м. р.' },
        { es: 'el planeta', ru: 'планета', pos: 'сущ., м. р.' },
        { es: 'la Tierra', ru: 'Земля', pos: 'сущ., ж. р.' },
        { es: 'la huella de carbono', ru: 'углеродный след', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте subjuntivo: Es importante que ___ más. (reciclar, nosotros)',
          answers: ['reciclemos'],
          hint: 'Nosotros, -ar → -emos.',
          why: 'Es importante que reciclemos — «важно, чтобы мы перерабатывали».'
        },
        {
          type: 'choice',
          prompt: 'После <b>para que</b> обычно используется…',
          options: ['indicativo', 'subjuntivo', 'инфинитив всегда', 'прошедшее время'],
          answer: 1,
          why: 'Para que + subjuntivo: Para que lo entiendas…'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Se ___ reducir la contaminación. (poder)',
          answers: ['puede'],
          hint: 'Безличное se + 3-е лицо.',
          why: 'Se puede reducir — «можно сократить».'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Если мы не защитим планету, будут последствия.»',
          words: ['Si', 'no', 'protegemos', 'el', 'planeta,', 'habrá', 'consecuencias.'],
          answer: 'Si no protegemos el planeta, habrá consecuencias.',
          why: 'Si + presente → futuro.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Нужно сократить пластик.»',
          answers: ['Hay que reducir el plástico', 'Hay que reducir el plástico.', 'Debemos reducir el plástico', 'Debemos reducir el plástico.'],
          hint: 'Hay que / deber + инфинитив.',
          why: 'Hay que / debemos reducir el plástico.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>renovable</b>?',
          options: ['истощаемый', 'возобновляемый', 'загрязнённый', 'дорогой'],
          answer: 1,
          why: 'Energía renovable — возобновляемая энергия.'
        }
      ]
    },
    {
      id: 'medios',
      icon: '📰',
      title: 'СМИ и новости',
      es: 'Los medios y las noticias',
      goal: 'Обсуждать новости, источники и медиа, передавать чужие слова.',
      minutes: 15,
      theory: [
        {
          title: 'Пресса и новости',
          html: `<p><b>Los medios de comunicación</b> — СМИ. <b>La prensa</b> — пресса, <b>el periódico</b> — газета, <b>la revista</b> — журнал, <b>la noticia</b> — новость, <b>el titular</b> — заголовок, <b>el artículo</b> — статья.</p>
            <p>Глаголы: <b>publicar</b> (публиковать), <b>emitir</b> (транслировать), <b>difundir</b> (распространять), <b>informar</b> (информировать), <b>opinar</b> (высказывать мнение).</p>`,
          examples: [
            { es: 'El periódico publicó la noticia ayer.', ru: 'Газета опубликовала новость вчера.' },
            { es: 'La entrevista se emitió por la noche.', ru: 'Интервью транслировали вечером.' },
            { es: 'Según la revista, el proyecto es un éxito.', ru: 'Согласно журналу, проект успешен.' }
          ]
        },
        {
          title: 'Косвенная речь и оценка',
          html: `<p>Передача чужих слов: <b>Dijo que</b> + imperfecto. <i>Dijo que la noticia era falsa.</i> Вопрос: <b>Preguntó si</b> + imperfecto. <i>Preguntó si era verdad.</i></p>
            <p>Оценка источников: <b>veraz</b> (достоверный), <b>falso</b> (ложный), <b>fiable</b> (надёжный), <b>tendencioso</b> (тенденциозный). <b>Según</b> — «согласно».</p>`,
          examples: [
            { es: 'Dijo que la noticia era falsa.', ru: 'Он сказал, что новость ложная.' },
            { es: 'Me preguntó si había visto el debate.', ru: 'Он спросил, видел ли я дебаты.' },
            { es: 'Según la fuente, el dato es fiable.', ru: 'Согласно источнику, данные надёжны.' }
          ]
        }
      ],
      vocab: [
        { es: 'los medios', ru: 'СМИ', pos: 'сущ., мн.' },
        { es: 'la prensa', ru: 'пресса', pos: 'сущ., ж. р.' },
        { es: 'el periódico', ru: 'газета', pos: 'сущ., м. р.' },
        { es: 'la revista', ru: 'журнал', pos: 'сущ., ж. р.' },
        { es: 'la noticia', ru: 'новость', pos: 'сущ., ж. р.' },
        { es: 'el artículo', ru: 'статья', pos: 'сущ., м. р.' },
        { es: 'el titular', ru: 'заголовок', pos: 'сущ., м. р.' },
        { es: 'el periodista', ru: 'журналист', pos: 'сущ., м. р.' },
        { es: 'la entrevista', ru: 'интервью', pos: 'сущ., ж. р.' },
        { es: 'el reportaje', ru: 'репортаж', pos: 'сущ., м. р.' },
        { es: 'la radio', ru: 'радио', pos: 'сущ., ж. р.' },
        { es: 'la televisión', ru: 'телевидение', pos: 'сущ., ж. р.' },
        { es: 'el canal', ru: 'канал', pos: 'сущ., м. р.' },
        { es: 'el programa', ru: 'программа, передача', pos: 'сущ., м. р.' },
        { es: 'la publicidad', ru: 'реклама', pos: 'сущ., ж. р.' },
        { es: 'el anuncio', ru: 'объявление, реклама', pos: 'сущ., м. р.' },
        { es: 'la red social', ru: 'социальная сеть', pos: 'выражение' },
        { es: 'la información', ru: 'информация', pos: 'сущ., ж. р.' },
        { es: 'la fuente', ru: 'источник', pos: 'сущ., ж. р.' },
        { es: 'veraz', ru: 'достоверный', pos: 'прил.' },
        { es: 'falso', ru: 'ложный', pos: 'прил.' },
        { es: 'fiable', ru: 'надёжный', pos: 'прил.' },
        { es: 'tendencioso', ru: 'тенденциозный', pos: 'прил.' },
        { es: 'publicar', ru: 'публиковать', pos: 'глагол' },
        { es: 'emitir', ru: 'транслировать', pos: 'глагол' },
        { es: 'difundir', ru: 'распространять', pos: 'глагол' },
        { es: 'influir', ru: 'влиять', pos: 'глагол' },
        { es: 'informar', ru: 'информировать', pos: 'глагол' },
        { es: 'opinar', ru: 'высказывать мнение', pos: 'глагол' },
        { es: 'el debate', ru: 'дебаты', pos: 'сущ., м. р.' },
        { es: 'la audiencia', ru: 'аудитория', pos: 'сущ., ж. р.' },
        { es: 'la suscripción', ru: 'подписка', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте indefinido: El periodista ___ la noticia ayer. (publicar)',
          answers: ['publicó'],
          hint: '3-е лицо единственного числа.',
          why: 'Publicar → publicó: «опубликовал».'
        },
        {
          type: 'choice',
          prompt: 'Выберите пассив: «Новость была опубликована.»',
          options: ['La noticia publicó.', 'La noticia fue publicada.', 'La noticia está publicar.', 'La noticia se publicó ayer.'],
          answer: 1,
          why: 'Ser + participio: fue publicada. Вариант с se тоже возможен, но это pasiva refleja.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Es verdad que ___ mucha información. (haber)',
          answers: ['hay'],
          hint: 'Уверенность → indicativo.',
          why: 'Es verdad que hay mucha información.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Согласно прессе, дебаты были сложными.»',
          words: ['Según', 'la', 'prensa,', 'el', 'debate', 'fue', 'difícil.'],
          answer: 'Según la prensa, el debate fue difícil.',
          why: 'Según + существительное; fue — indefinido от ser.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Он сказал, что новость ложная.»',
          answers: ['Dijo que la noticia era falsa', 'Dijo que la noticia era falsa.', 'Dijo que la noticia fue falsa', 'Dijo que la noticia fue falsa.'],
          hint: 'Dijo que + imperfecto.',
          why: 'Dijo que la noticia era falsa.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>veraz</b>?',
          options: ['быстрый', 'достоверный', 'скучный', 'платный'],
          answer: 1,
          why: 'Veraz — правдивый, достоверный.'
        }
      ]
    },
    {
      id: 'relaciones',
      icon: '🤝',
      title: 'Отношения и общество',
      es: 'Las relaciones y la sociedad',
      goal: 'Говорить о чувствах, конфликтах и социальных связях.',
      minutes: 15,
      theory: [
        {
          title: 'Отношения и чувства',
          html: `<p><b>Llevarse bien / mal con alguien</b> — хорошо / плохо ладить с кем-то. <b>Enamorarse de</b> — влюбиться в. <b>Casarse con</b> — жениться / выйти замуж за. <b>Discutir</b> — ссориться, обсуждать.</p>
            <p>Чувства: <b>el cariño</b> (нежность), <b>la confianza</b> (доверие), <b>los celos</b> (ревность), <b>el respeto</b> (уважение).</p>`,
          examples: [
            { es: 'Me llevo muy bien con mis suegros.', ru: 'Я хорошо лажу с родителями супруга.' },
            { es: 'Se enamoraron hace dos años.', ru: 'Они влюбились два года назад.' },
            { es: 'La confianza es fundamental.', ru: 'Доверие принципиально важно.' }
          ]
        },
        {
          title: 'Subjuntivo и социальные темы',
          html: `<p>Эмоции и оценки требуют subjuntivo: <b>Me alegra que…</b>, <b>Me molesta que…</b>, <b>Es una pena que…</b>. <i>Me alegra que seáis felices.</i></p>
            <p>Уступка: <b>aunque</b> + indicativo (факт) / subjuntivo (гипотеза). <b>Sin embargo</b>, <b>por otro lado</b>, <b>en cambio</b> помогают строить рассуждение.</p>`,
          examples: [
            { es: 'Me alegra que tengas confianza en mí.', ru: 'Я рад, что ты мне доверяешь.' },
            { es: 'Aunque discutimos, nos apoyamos.', ru: 'Хотя мы ссоримся, мы поддерживаем друг друга.' },
            { es: 'Es una pena que no venga.', ru: 'Жаль, что он не придёт.' }
          ]
        }
      ],
      vocab: [
        { es: 'la relación', ru: 'отношения', pos: 'сущ., ж. р.' },
        { es: 'la pareja', ru: 'пара, партнёр', pos: 'сущ., ж. р.' },
        { es: 'el matrimonio', ru: 'брак', pos: 'сущ., м. р.' },
        { es: 'casarse', ru: 'жениться, выходить замуж', pos: 'возвратный' },
        { es: 'divorciarse', ru: 'разводиться', pos: 'возвратный' },
        { es: 'enamorarse', ru: 'влюбляться', pos: 'возвратный' },
        { es: 'el amor', ru: 'любовь', pos: 'сущ., м. р.' },
        { es: 'el cariño', ru: 'нежность, привязанность', pos: 'сущ., м. р.' },
        { es: 'la amistad', ru: 'дружба', pos: 'сущ., ж. р.' },
        { es: 'el conflicto', ru: 'конфликт', pos: 'сущ., м. р.' },
        { es: 'la confianza', ru: 'доверие', pos: 'сущ., ж. р.' },
        { es: 'los celos', ru: 'ревность', pos: 'сущ., мн.' },
        { es: 'respetar', ru: 'уважать', pos: 'глагол' },
        { es: 'apoyar', ru: 'поддерживать', pos: 'глагол' },
        { es: 'discutir', ru: 'ссориться, обсуждать', pos: 'глагол' },
        { es: 'perdonar', ru: 'прощать', pos: 'глагол' },
        { es: 'disculparse', ru: 'извиняться', pos: 'возвратный' },
        { es: 'el acuerdo', ru: 'соглашение', pos: 'сущ., м. р.' },
        { es: 'la convivencia', ru: 'совместная жизнь', pos: 'сущ., ж. р.' },
        { es: 'la familia política', ru: 'родня супруга', pos: 'выражение' },
        { es: 'el suegro', ru: 'свёкор, тесть', pos: 'сущ., м. р.' },
        { es: 'la suegra', ru: 'свекровь, тёща', pos: 'сущ., ж. р.' },
        { es: 'el cuñado', ru: 'шурин, деверь', pos: 'сущ., м. р.' },
        { es: 'la cuñada', ru: 'золовка, невестка', pos: 'сущ., ж. р.' },
        { es: 'soltero', ru: 'холостой', pos: 'прил.' },
        { es: 'casado', ru: 'женатый', pos: 'прил.' },
        { es: 'separado', ru: 'живущий отдельно', pos: 'прил.' },
        { es: 'la primera cita', ru: 'первое свидание', pos: 'выражение' },
        { es: 'la boda', ru: 'свадьба', pos: 'сущ., ж. р.' },
        { es: 'el compromiso', ru: 'обязательство, помолвка', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте subjuntivo: Espero que ___ bien con mis amigos. (llevarse, ellos)',
          answers: ['se lleven'],
          hint: 'Возвратная частица + форма ellos.',
          why: 'Espero que se lleven bien — «надеюсь, они хорошо ладят».'
        },
        {
          type: 'choice',
          prompt: 'После <b>Me alegra que…</b> нужен…',
          options: ['indicativo', 'subjuntivo', 'инфинитив', 'futuro'],
          answer: 1,
          why: 'Эмоция → subjuntivo: Me alegra que estés aquí.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Se ___ por el retraso. (disculparse, él)',
          answers: ['disculpó'],
          hint: 'Indefinido, 3-е лицо.',
          why: 'Se disculpó por el retraso — «он извинился за опоздание».'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Хотя мы ссоримся, мы поддерживаем друг друга.»',
          words: ['Aunque', 'discutimos,', 'nos', 'apoyamos.'],
          answer: 'Aunque discutimos, nos apoyamos.',
          why: 'Aunque + факт → indicativo; nos apoyamos — «поддерживаем друг друга».'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Мы хорошо ладим.»',
          answers: ['Nos llevamos bien', 'Nos llevamos bien.'],
          hint: 'Llevarse bien.',
          why: 'Nos llevamos bien — «мы хорошо ладим».'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>la confianza</b>?',
          options: ['ревность', 'доверие', 'ссора', 'свадьба'],
          answer: 1,
          why: 'La confianza — доверие. Los celos — ревность.'
        }
      ]
    }
  ],
  B2: [
    {
      id: 'economia',
      icon: '📈',
      title: 'Экономика и деньги',
      es: 'La economía y el dinero',
      goal: 'Обсуждать рынок, финансы, кризисы и личный бюджет.',
      minutes: 17,
      theory: [
        {
          title: 'Рынок и экономические показатели',
          html: `<p><b>La oferta y la demanda</b> — предложение и спрос. <b>La inflación</b> — инфляция, <b>la crisis</b> — кризис, <b>el crecimiento</b> — рост, <b>el desempleo</b> — безработица.</p>
            <p>Глаголы: <b>invertir</b> (инвестировать), <b>ahorrar</b> (экономить), <b>gastar</b> (тратить), <b>financiar</b> (финансировать), <b>consumir</b> (потреблять).</p>
            <p><b>La deuda</b> — долг, <b>el préstamo</b> — кредит, <b>el impuesto</b> — налог, <b>el presupuesto</b> — бюджет.</p>`,
          examples: [
            { es: 'La inflación reduce el poder de compra.', ru: 'Инфляция снижает покупательную способность.' },
            { es: 'La empresa invirtió en energías renovables.', ru: 'Компания инвестировала в возобновляемую энергетику.' },
            { es: 'El gobierno presentó el presupuesto anual.', ru: 'Правительство представило годовой бюджет.' }
          ]
        },
        {
          title: 'Гипотезы и последствия',
          html: `<p>Экономические прогнозы: <b>Es probable que</b> + subjuntivo, <b>puede que</b> + subjuntivo, <b>si</b> + presente → futuro. <i>Es probable que los precios suban. Si suben, la gente gastará menos.</i></p>
            <p>Причина и следствие: <b>debido a</b>, <b>por lo tanto</b>, <b>como consecuencia</b>, <b>por un lado… por otro lado</b>.</p>`,
          examples: [
            { es: 'Es probable que el desempleo aumente.', ru: 'Вероятно, безработица вырастет.' },
            { es: 'Si los precios suben, la gente ahorrará menos.', ru: 'Если цены вырастут, люди будут меньше экономить.' },
            { es: 'La crisis tuvo consecuencias sociales.', ru: 'Кризис имел социальные последствия.' }
          ]
        }
      ],
      vocab: [
        { es: 'la economía', ru: 'экономика', pos: 'сущ., ж. р.' },
        { es: 'económico', ru: 'экономический', pos: 'прил.' },
        { es: 'el mercado', ru: 'рынок', pos: 'сущ., м. р.' },
        { es: 'la oferta', ru: 'предложение', pos: 'сущ., ж. р.' },
        { es: 'la demanda', ru: 'спрос', pos: 'сущ., ж. р.' },
        { es: 'el precio', ru: 'цена', pos: 'сущ., м. р.' },
        { es: 'la inflación', ru: 'инфляция', pos: 'сущ., ж. р.' },
        { es: 'la crisis', ru: 'кризис', pos: 'сущ., ж. р.' },
        { es: 'el crecimiento', ru: 'рост', pos: 'сущ., м. р.' },
        { es: 'el producto', ru: 'продукт', pos: 'сущ., м. р.' },
        { es: 'la empresa', ru: 'компания', pos: 'сущ., ж. р.' },
        { es: 'la inversión', ru: 'инвестиция', pos: 'сущ., ж. р.' },
        { es: 'invertir', ru: 'инвестировать', pos: 'глагол' },
        { es: 'el beneficio', ru: 'прибыль', pos: 'сущ., м. р.' },
        { es: 'la pérdida', ru: 'убыток, потеря', pos: 'сущ., ж. р.' },
        { es: 'la deuda', ru: 'долг', pos: 'сущ., ж. р.' },
        { es: 'el préstamo', ru: 'кредит, заём', pos: 'сущ., м. р.' },
        { es: 'el banco', ru: 'банк', pos: 'сущ., м. р.' },
        { es: 'la cuenta', ru: 'счёт', pos: 'сущ., ж. р.' },
        { es: 'el impuesto', ru: 'налог', pos: 'сущ., м. р.' },
        { es: 'el salario', ru: 'зарплата', pos: 'сущ., м. р.' },
        { es: 'el desempleo', ru: 'безработица', pos: 'сущ., м. р.' },
        { es: 'el consumo', ru: 'потребление', pos: 'сущ., м. р.' },
        { es: 'consumir', ru: 'потреблять', pos: 'глагол' },
        { es: 'ahorrar', ru: 'экономить, копить', pos: 'глагол' },
        { es: 'gastar', ru: 'тратить', pos: 'глагол' },
        { es: 'financiar', ru: 'финансировать', pos: 'глагол' },
        { es: 'la bolsa', ru: 'биржа', pos: 'сущ., ж. р.' },
        { es: 'la moneda', ru: 'валюта, монета', pos: 'сущ., ж. р.' },
        { es: 'el tipo de cambio', ru: 'валютный курс', pos: 'выражение' },
        { es: 'la pobreza', ru: 'бедность', pos: 'сущ., ж. р.' },
        { es: 'la riqueza', ru: 'богатство', pos: 'сущ., ж. р.' },
        { es: 'la subvención', ru: 'субсидия', pos: 'сущ., ж. р.' },
        { es: 'el presupuesto', ru: 'бюджет', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте indefinido: La empresa ___ en tecnología. (invertir)',
          answers: ['invirtió'],
          hint: '3-е лицо, e → i.',
          why: 'Invertir → invirtió: «инвестировала».'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>la inflación</b>?',
          options: ['инфляция', 'инвестиция', 'прибыль', 'безработица'],
          answer: 0,
          why: 'La inflación — инфляция. La inversión — инвестиция.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте subjuntivo: Es probable que los precios ___ . (subir)',
          answers: ['suban'],
          hint: 'Ellos, -ir → -an.',
          why: 'Es probable que suban — «вероятно, цены вырастут».'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Кризис затронул тысячи семей.»',
          words: ['La', 'crisis', 'afectó', 'a', 'miles', 'de', 'familias.'],
          answer: 'La crisis afectó a miles de familias.',
          why: 'Afectar a + человек; miles de — тысячи.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Правительству следует снизить налоги.»',
          answers: ['El gobierno debería reducir los impuestos', 'El gobierno debería reducir los impuestos.', 'El gobierno tendría que reducir los impuestos', 'El gobierno tendría que reducir los impuestos.'],
          hint: 'Debería / tendría que + инфинитив.',
          why: 'El gobierno debería reducir los impuestos.'
        },
        {
          type: 'choice',
          prompt: 'Какая пара противоположна по смыслу?',
          options: ['ahorrar — gastar', 'invertir — financiar', 'oferta — demanda', 'beneficio — inversión'],
          answer: 0,
          why: 'Ahorrar (копить) — gastar (тратить).'
        }
      ]
    },
    {
      id: 'politica',
      icon: '🏛️',
      title: 'Право и политика',
      es: 'La política y el derecho',
      goal: 'Понимать общественно-политические тексты и говорить о правах.',
      minutes: 17,
      theory: [
        {
          title: 'Государство и институты',
          html: `<p><b>El Estado</b>, <b>el gobierno</b>, <b>el parlamento</b>, <b>el senado</b>, <b>el tribunal</b>, <b>la constitución</b>. <b>El ciudadano</b> — гражданин, <b>la ciudadanía</b> — гражданство.</p>
            <p>Выборы: <b>las elecciones</b>, <b>votar</b>, <b>el voto</b>, <b>el partido</b>. Права: <b>la libertad</b>, <b>la igualdad</b>, <b>la justicia</b>, <b>la seguridad</b>.</p>`,
          examples: [
            { es: 'El parlamento aprobó la reforma.', ru: 'Парламент одобрил реформу.' },
            { es: 'Los ciudadanos tienen derecho a votar.', ru: 'Граждане имеют право голосовать.' },
            { es: 'La constitución garantiza la igualdad.', ru: 'Конституция гарантирует равенство.' }
          ]
        },
        {
          title: 'Формальный регистр и пассив',
          html: `<p>В официальных текстах часто используется <b>se</b>: <i>Se aprobó la ley. Se dice que… Se debe respetar la norma.</i> Пассив: <b>ser + participio</b>: <i>La ley fue aprobada.</i></p>
            <p>Мнение и требование: <b>Es necesario que</b> + subjuntivo, <b>exigir que</b> + subjuntivo, <b>no es cierto que</b> + subjuntivo.</p>`,
          examples: [
            { es: 'La ley fue aprobada por el parlamento.', ru: 'Закон был одобрен парламентом.' },
            { es: 'Es necesario que haya más transparencia.', ru: 'Необходимо больше прозрачности.' },
            { es: 'Se dice que habrá una reforma.', ru: 'Говорят, будет реформа.' }
          ]
        }
      ],
      vocab: [
        { es: 'la política', ru: 'политика', pos: 'сущ., ж. р.' },
        { es: 'el gobierno', ru: 'правительство', pos: 'сущ., м. р.' },
        { es: 'el Estado', ru: 'государство', pos: 'сущ., м. р.' },
        { es: 'el presidente', ru: 'президент', pos: 'сущ., м. р.' },
        { es: 'el ministro', ru: 'министр', pos: 'сущ., м. р.' },
        { es: 'el parlamento', ru: 'парламент', pos: 'сущ., м. р.' },
        { es: 'el congreso', ru: 'конгресс', pos: 'сущ., м. р.' },
        { es: 'el senado', ru: 'сенат', pos: 'сущ., м. р.' },
        { es: 'el partido', ru: 'партия', pos: 'сущ., м. р.' },
        { es: 'la elección', ru: 'выборы', pos: 'сущ., ж. р.' },
        { es: 'votar', ru: 'голосовать', pos: 'глагол' },
        { es: 'el voto', ru: 'голос', pos: 'сущ., м. р.' },
        { es: 'la democracia', ru: 'демократия', pos: 'сущ., ж. р.' },
        { es: 'la ley', ru: 'закон', pos: 'сущ., ж. р.' },
        { es: 'el derecho', ru: 'право', pos: 'сущ., м. р.' },
        { es: 'el tribunal', ru: 'суд', pos: 'сущ., м. р.' },
        { es: 'el juez', ru: 'судья', pos: 'сущ., м. р.' },
        { es: 'la justicia', ru: 'справедливость, правосудие', pos: 'сущ., ж. р.' },
        { es: 'la policía', ru: 'полиция', pos: 'сущ., ж. р.' },
        { es: 'el ciudadano', ru: 'гражданин', pos: 'сущ., м. р.' },
        { es: 'la ciudadanía', ru: 'гражданство', pos: 'сущ., ж. р.' },
        { es: 'la constitución', ru: 'конституция', pos: 'сущ., ж. р.' },
        { es: 'el decreto', ru: 'указ', pos: 'сущ., м. р.' },
        { es: 'la reforma', ru: 'реформа', pos: 'сущ., ж. р.' },
        { es: 'la corrupción', ru: 'коррупция', pos: 'сущ., ж. р.' },
        { es: 'la libertad', ru: 'свобода', pos: 'сущ., ж. р.' },
        { es: 'la igualdad', ru: 'равенство', pos: 'сущ., ж. р.' },
        { es: 'la seguridad', ru: 'безопасность', pos: 'сущ., ж. р.' },
        { es: 'la frontera', ru: 'граница', pos: 'сущ., ж. р.' },
        { es: 'el inmigrante', ru: 'иммигрант', pos: 'сущ., м. р.' },
        { es: 'la manifestación', ru: 'демонстрация', pos: 'сущ., ж. р.' },
        { es: 'protestar', ru: 'протестовать', pos: 'глагол' },
        { es: 'aprobar', ru: 'одобрять', pos: 'глагол' },
        { es: 'derogar', ru: 'отменять (закон)', pos: 'глагол' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте причастие: La ley fue ___ por el parlamento. (aprobar)',
          answers: ['aprobada'],
          hint: 'La ley — женский род.',
          why: 'La ley fue aprobada — «закон был одобрен».'
        },
        {
          type: 'choice',
          prompt: 'После <b>es necesario que</b> нужен…',
          options: ['indicativo', 'subjuntivo', 'инфинитив', 'прошедшее время'],
          answer: 1,
          why: 'Es necesario que haya… — необходимость → subjuntivo.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте subjuntivo: Es necesario que ___ transparencia. (haber)',
          answers: ['haya'],
          hint: 'Haber → haya.',
          why: 'Es necesario que haya transparencia.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Государство должно гарантировать права.»',
          words: ['El', 'Estado', 'debe', 'garantizar', 'los', 'derechos.'],
          answer: 'El Estado debe garantizar los derechos.',
          why: 'Deber + инфинитив; garantizar — гарантировать.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Граждане имеют право голосовать.»',
          answers: ['Los ciudadanos tienen derecho a votar', 'Los ciudadanos tienen derecho a votar.', 'Los ciudadanos tienen el derecho a votar', 'Los ciudadanos tienen el derecho a votar.'],
          hint: 'Tener derecho a + инфинитив.',
          why: 'Los ciudadanos tienen derecho a votar.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>derogar</b>?',
          options: ['одобрять закон', 'отменять закон', 'голосовать', 'протестовать'],
          answer: 1,
          why: 'Derogar — отменять закон. Aprobar — одобрять.'
        }
      ]
    },
    {
      id: 'ciencia',
      icon: '🔬',
      title: 'Наука и технологии',
      es: 'La ciencia y la tecnología',
      goal: 'Говорить об исследованиях, открытиях и технологиях.',
      minutes: 17,
      theory: [
        {
          title: 'Наука и исследования',
          html: `<p><b>La investigación</b>, <b>el experimento</b>, <b>la hipótesis</b>, <b>la teoría</b>, <b>el dato</b>, <b>la prueba</b>. Глаголы: <b>investigar</b>, <b>demostrar</b>, <b>descubrir</b>, <b>comprobar</b>.</p>
            <p>Безличные конструкции: <b>se investiga</b>, <b>se demostró</b>, <b>se sabe que</b>. <i>Se demostró que la teoría era correcta.</i></p>`,
          examples: [
            { es: 'Los científicos descubrieron una nueva partícula.', ru: 'Учёные обнаружили новую частицу.' },
            { es: 'Se demostró que la hipótesis era correcta.', ru: 'Было доказано, что гипотеза верна.' },
            { es: 'La investigación continúa.', ru: 'Исследование продолжается.' }
          ]
        },
        {
          title: 'Технологии и будущее',
          html: `<p><b>La inteligencia artificial</b>, <b>el algoritmo</b>, <b>la máquina</b>, <b>el robot</b>, <b>la innovación</b>, <b>el avance</b>.</p>
            <p>Прогнозы: <b>Si</b> + presente → futuro; <b>Es probable que</b> + subjuntivo; <b>podría</b> + инфинитив. <i>Si la IA avanza, cambiará el mundo. Podría mejorar la medicina.</i></p>`,
          examples: [
            { es: 'La inteligencia artificial avanza rápido.', ru: 'Искусственный интеллект быстро развивается.' },
            { es: 'Si la tecnología mejora, viviremos más años.', ru: 'Если технологии улучшатся, мы будем жить дольше.' },
            { es: 'Es probable que surjan nuevos empleos.', ru: 'Вероятно, появятся новые профессии.' }
          ]
        }
      ],
      vocab: [
        { es: 'la ciencia', ru: 'наука', pos: 'сущ., ж. р.' },
        { es: 'científico', ru: 'научный; учёный', pos: 'прил. / сущ.' },
        { es: 'la investigación', ru: 'исследование', pos: 'сущ., ж. р.' },
        { es: 'investigar', ru: 'исследовать', pos: 'глагол' },
        { es: 'el experimento', ru: 'эксперимент', pos: 'сущ., м. р.' },
        { es: 'la teoría', ru: 'теория', pos: 'сущ., ж. р.' },
        { es: 'la hipótesis', ru: 'гипотеза', pos: 'сущ., ж. р.' },
        { es: 'el dato', ru: 'данные, факт', pos: 'сущ., м. р.' },
        { es: 'la prueba', ru: 'доказательство, тест', pos: 'сущ., ж. р.' },
        { es: 'demostrar', ru: 'доказывать', pos: 'глагол' },
        { es: 'descubrir', ru: 'открывать, обнаруживать', pos: 'глагол' },
        { es: 'el descubrimiento', ru: 'открытие', pos: 'сущ., м. р.' },
        { es: 'la tecnología', ru: 'технология', pos: 'сущ., ж. р.' },
        { es: 'el desarrollo', ru: 'развитие', pos: 'сущ., м. р.' },
        { es: 'la innovación', ru: 'инновация', pos: 'сущ., ж. р.' },
        { es: 'la inteligencia artificial', ru: 'искусственный интеллект', pos: 'выражение' },
        { es: 'el algoritmo', ru: 'алгоритм', pos: 'сущ., м. р.' },
        { es: 'la máquina', ru: 'машина, устройство', pos: 'сущ., ж. р.' },
        { es: 'el robot', ru: 'робот', pos: 'сущ., м. р.' },
        { es: 'la energía', ru: 'энергия', pos: 'сущ., ж. р.' },
        { es: 'la célula', ru: 'клетка', pos: 'сущ., ж. р.' },
        { es: 'el gen', ru: 'ген', pos: 'сущ., м. р.' },
        { es: 'el ADN', ru: 'ДНК', pos: 'сущ., м. р.' },
        { es: 'la vacuna', ru: 'вакцина', pos: 'сущ., ж. р.' },
        { es: 'el virus', ru: 'вирус', pos: 'сущ., м. р.' },
        { es: 'la bacteria', ru: 'бактерия', pos: 'сущ., ж. р.' },
        { es: 'el laboratorio', ru: 'лаборатория', pos: 'сущ., м. р.' },
        { es: 'el telescopio', ru: 'телескоп', pos: 'сущ., м. р.' },
        { es: 'el universo', ru: 'вселенная', pos: 'сущ., м. р.' },
        { es: 'la gravedad', ru: 'гравитация', pos: 'сущ., ж. р.' },
        { es: 'la materia', ru: 'материя', pos: 'сущ., ж. р.' },
        { es: 'la partícula', ru: 'частица', pos: 'сущ., ж. р.' },
        { es: 'el avance', ru: 'прогресс, продвижение', pos: 'сущ., м. р.' },
        { es: 'la ética', ru: 'этика', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте безличную форму: Se ___ nuevas vacunas. (investigar)',
          answers: ['investigan'],
          hint: 'Подразумевается множественное дополнение vacunas.',
          why: 'Se investigan nuevas vacunas — «исследуются новые вакцины».'
        },
        {
          type: 'choice',
          prompt: 'После <b>es probable que</b> нужен…',
          options: ['indicativo', 'subjuntivo', 'инфинитив', 'condicional'],
          answer: 1,
          why: 'Es probable que surjan nuevos empleos.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Si la IA ___ , cambiará el mundo. (avanzar)',
          answers: ['avanza'],
          hint: 'Si + presente.',
          why: 'Si la IA avanza, cambiará el mundo.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Учёные обнаружили новую частицу.»',
          words: ['Los', 'científicos', 'descubrieron', 'una', 'nueva', 'partícula.'],
          answer: 'Los científicos descubrieron una nueva partícula.',
          why: 'Descubrir → descubrieron (indefinido, ellos).'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Было доказано, что теория верна.»',
          answers: ['Se demostró que la teoría era correcta', 'Se demostró que la teoría era correcta.', 'Se demostró que la teoría fue correcta', 'Se demostró que la teoría fue correcta.'],
          hint: 'Se demostró que + imperfecto.',
          why: 'Se demostró que la teoría era correcta.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>la hipótesis</b>?',
          options: ['гипотеза', 'доказательство', 'открытие', 'лаборатория'],
          answer: 0,
          why: 'La hipótesis — гипотеза. La prueba — доказательство.'
        }
      ]
    },
    {
      id: 'arte',
      icon: '🎭',
      title: 'Искусство и литература',
      es: 'El arte y la literatura',
      goal: 'Описывать произведения, высказывать впечатления и обсуждать культуру.',
      minutes: 16,
      theory: [
        {
          title: 'Искусство и литература',
          html: `<p><b>El arte</b>, <b>la obra</b> (произведение), <b>la pintura</b> (живопись), <b>la escultura</b>, <b>la exposición</b>, <b>la galería</b>. Литература: <b>la novela</b>, <b>la poesía</b>, <b>el poema</b>, <b>el teatro</b>.</p>
            <p>Люди: <b>el artista</b>, <b>el poeta</b>, <b>el actor</b>, <b>el director</b>, <b>el crítico</b>.</p>`,
          examples: [
            { es: 'La novela fue escrita por una autora joven.', ru: 'Роман был написан молодой писательницей.' },
            { es: 'La exposición me pareció muy original.', ru: 'Выставка показалась мне очень оригинальной.' },
            { es: 'El actor interpretó un papel difícil.', ru: 'Актёр сыграл сложную роль.' }
          ]
        },
        {
          title: 'Впечатления и оценка',
          html: `<p><b>Me pareció</b> + прилагательное — «мне показалось». <b>Me llamó la atención</b> — «привлекло внимание». <b>Me emocionó</b> — «меня растрогало».</p>
            <p>Оценка: <b>creativo</b>, <b>original</b>, <b>emocionante</b>, <b>aburrido</b>, <b>profundo</b>, <b>conmovedor</b>. Мнение: <b>En mi opinión</b>, <b>desde mi punto de vista</b>.</p>`,
          examples: [
            { es: 'La película me emocionó mucho.', ru: 'Фильм меня очень растрогал.' },
            { es: 'En mi opinión, el guion es brillante.', ru: 'По моему мнению, сценарий блестящий.' },
            { es: 'Me llamó la atención el estilo del artista.', ru: 'Меня привлёк стиль художника.' }
          ]
        }
      ],
      vocab: [
        { es: 'el arte', ru: 'искусство', pos: 'сущ., м. р.' },
        { es: 'el artista', ru: 'художник, артист', pos: 'сущ., м. р.' },
        { es: 'la obra', ru: 'произведение', pos: 'сущ., ж. р.' },
        { es: 'la pintura', ru: 'живопись', pos: 'сущ., ж. р.' },
        { es: 'pintar', ru: 'рисовать, писать красками', pos: 'глагол' },
        { es: 'el cuadro', ru: 'картина', pos: 'сущ., м. р.' },
        { es: 'la escultura', ru: 'скульптура', pos: 'сущ., ж. р.' },
        { es: 'el museo', ru: 'музей', pos: 'сущ., м. р.' },
        { es: 'la galería', ru: 'галерея', pos: 'сущ., ж. р.' },
        { es: 'la exposición', ru: 'выставка', pos: 'сущ., ж. р.' },
        { es: 'el estilo', ru: 'стиль', pos: 'сущ., м. р.' },
        { es: 'el movimiento', ru: 'течение, движение', pos: 'сущ., м. р.' },
        { es: 'la novela', ru: 'роман', pos: 'сущ., ж. р.' },
        { es: 'el poeta', ru: 'поэт', pos: 'сущ., м. р.' },
        { es: 'la poesía', ru: 'поэзия', pos: 'сущ., ж. р.' },
        { es: 'el poema', ru: 'стихотворение', pos: 'сущ., м. р.' },
        { es: 'el teatro', ru: 'театр', pos: 'сущ., м. р.' },
        { es: 'la obra de teatro', ru: 'пьеса, спектакль', pos: 'выражение' },
        { es: 'el actor', ru: 'актёр', pos: 'сущ., м. р.' },
        { es: 'el director', ru: 'режиссёр, директор', pos: 'сущ., м. р.' },
        { es: 'la película', ru: 'фильм', pos: 'сущ., ж. р.' },
        { es: 'el guion', ru: 'сценарий', pos: 'сущ., м. р.' },
        { es: 'la música', ru: 'музыка', pos: 'сущ., ж. р.' },
        { es: 'el concierto', ru: 'концерт', pos: 'сущ., м. р.' },
        { es: 'el instrumento', ru: 'инструмент', pos: 'сущ., м. р.' },
        { es: 'la canción', ru: 'песня', pos: 'сущ., ж. р.' },
        { es: 'la letra', ru: 'текст песни', pos: 'сущ., ж. р.' },
        { es: 'la crítica', ru: 'критика, рецензия', pos: 'сущ., ж. р.' },
        { es: 'el éxito', ru: 'успех', pos: 'сущ., м. р.' },
        { es: 'la fama', ru: 'слава', pos: 'сущ., ж. р.' },
        { es: 'creativo', ru: 'творческий', pos: 'прил.' },
        { es: 'original', ru: 'оригинальный', pos: 'прил.' },
        { es: 'emocionante', ru: 'захватывающий', pos: 'прил.' },
        { es: 'la inspiración', ru: 'вдохновение', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте причастие: La novela fue ___ por una autora joven. (escribir)',
          answers: ['escrita'],
          hint: 'La novela — женский род.',
          why: 'La novela fue escrita — «роман был написан».'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>la obra de teatro</b>?',
          options: ['картина', 'пьеса, спектакль', 'роман', 'концерт'],
          answer: 1,
          why: 'La obra de teatro — пьеса или спектакль.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Es una película que ___ al público. (emocionar)',
          answers: ['emociona'],
          hint: 'La película — единственное число.',
          why: 'Una película que emociona al público.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Выставка показалась мне очень оригинальной.»',
          words: ['La', 'exposición', 'me', 'pareció', 'muy', 'original.'],
          answer: 'La exposición me pareció muy original.',
          why: 'Parecer → pareció; me pareció — «мне показалась».'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Мне очень понравился фильм.»',
          answers: ['La película me gustó mucho', 'La película me gustó mucho.', 'Me gustó mucho la película', 'Me gustó mucho la película.'],
          hint: 'Gustar в indefinido.',
          why: 'La película me gustó mucho.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>el guion</b>?',
          options: ['сценарий', 'актёр', 'зритель', 'критика'],
          answer: 0,
          why: 'El guion — сценарий. El actor — актёр.'
        }
      ]
    }
  ]
};
