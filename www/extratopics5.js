/* Уровень C2 — литературный, академический и риторический испанский. */

const EXTRA_TOPICS_5 = {
  C2: [
    {
      id: 'subjuntivo-pluscuamperfecto',
      icon: '🌑',
      title: 'Pluscuamperfecto de subjuntivo',
      es: 'El pluscuamperfecto de subjuntivo',
      goal: 'Выражать нереальные желания и сожаления о прошлом.',
      minutes: 18,
      theory: [
        {
          title: 'Hubiera / hubiese + participio',
          html: `<p>Формы: <b>hubiera / hubiese, hubieras / hubieses, hubiera / hubiese, hubiéramos / hubiésemos, hubierais / hubieseis, hubieran / hubiesen</b> + participio.</p>
            <p>Употребляется для действия, которое <b>не произошло</b> или завершилось до другого прошлого:</p>
            <p><i>Ojalá hubiera aceptado.</i> — Жаль, что я не согласился. <i>Actuó como si no hubiera pasado nada.</i></p>`,
          examples: [
            { es: 'Si hubiera sabido, habría venido.', ru: 'Если бы я знал, я бы пришёл.' },
            { es: 'Ojalá hubiéramos salido antes.', ru: 'Жаль, что мы не вышли раньше.' },
            { es: 'Habló como si hubiera estado allí.', ru: 'Он говорил так, будто был там.' }
          ]
        },
        {
          title: 'Сожаление и оценка',
          html: `<p>После <b>me habría gustado que</b>, <b>habría preferido que</b>, <b>fue una pena que</b> — pluscuamperfecto de subjuntivo для прошлого:</p>
            <p><i>Me habría gustado que me lo hubieras dicho.</i></p>
            <p>После <b>como si</b> — если действие относится к прошлому: <i>como si lo hubiera visto</i>.</p>`,
          examples: [
            { es: 'Me habría gustado que me lo hubieras dicho.', ru: 'Я бы хотел, чтобы ты мне это сказал.' },
            { es: 'Fue una pena que no hubieras venido.', ru: 'Жаль, что ты не пришёл.' },
            { es: 'Lo recordaba como si hubiera ocurrido ayer.', ru: 'Он помнил это так, будто это случилось вчера.' }
          ]
        }
      ],
      vocab: [
        { es: 'hubiera', ru: 'бы (я/он)', pos: 'вспом. глагол' },
        { es: 'hubiese', ru: 'бы (альт. форма)', pos: 'вспом. глагол' },
        { es: 'hubiéramos', ru: 'бы (мы)', pos: 'вспом. глагол' },
        { es: 'hubieran', ru: 'бы (они)', pos: 'вспом. глагол' },
        { es: 'el pluscuamperfecto de subjuntivo', ru: 'плюсквамперфект субхунтива', pos: 'выражение' },
        { es: 'el arrepentimiento', ru: 'сожаление', pos: 'сущ., м. р.' },
        { es: 'el deseo frustrado', ru: 'несбывшееся желание', pos: 'выражение' },
        { es: 'como si', ru: 'как будто', pos: 'выражение' },
        { es: 'ojalá', ru: 'если бы только', pos: 'выражение' },
        { es: 'habría preferido', ru: 'я бы предпочёл', pos: 'выражение' },
        { es: 'fue una pena que', ru: 'было жаль, что', pos: 'выражение' },
        { es: 'el pasado no realizado', ru: 'нереализованное прошлое', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: Si ___ , habría venido. (saber, yo)',
          answers: ['hubiera sabido', 'hubiese sabido'],
          hint: 'Pluscuamperfecto de subjuntivo.',
          why: 'Si hubiera sabido, habría venido.'
        },
        {
          type: 'choice',
          prompt: 'Ojalá ___ antes.',
          options: ['llegue', 'llegara', 'hubiera llegado', 'habría llegado'],
          answer: 2,
          why: 'Сожаление о прошлом → hubiera llegado.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Actuó como si no ___ nada. (pasar)',
          answers: ['hubiera pasado', 'hubiese pasado'],
          hint: 'Como si + прошлое.',
          why: 'Como si no hubiera pasado nada.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: No creo que ___ tan difícil. (ser)',
          answers: ['hubiera sido', 'hubiese sido'],
          hint: 'Сомнение о прошлом.',
          why: 'No creo que hubiera sido tan difícil.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Если бы у меня было время, я бы пошёл.»',
          words: ['Si', 'hubiera', 'tenido', 'tiempo,', 'habría', 'ido.'],
          answer: 'Si hubiera tenido tiempo, habría ido.',
          why: 'Si + pluscuamperfecto → condicional compuesto.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я бы хотел, чтобы ты мне это сказал.»',
          answers: ['Me habría gustado que me lo hubieras dicho', 'Me habría gustado que me lo hubieras dicho.', 'Me habría gustado que me lo hubieses dicho', 'Me habría gustado que me lo hubieses dicho.'],
          hint: 'Me habría gustado que + pluscuamperfecto.',
          why: 'Me habría gustado que me lo hubieras dicho.'
        }
      ]
    },
    {
      id: 'condicionales-mixtos',
      icon: '🔀',
      title: 'Смешанные условия',
      es: 'Los condicionales mixtos',
      goal: 'Соединять прошлое условие с настоящим результатом и наоборот.',
      minutes: 18,
      theory: [
        {
          title: 'Прошлое → настоящее',
          html: `<p><b>Si + pluscuamperfecto de subjuntivo → condicional simple</b>: прошлое условие, результат сейчас.</p>
            <p><i>Si hubiera estudiado medicina, ahora sería médico.</i> — «Если бы я учил медицину, сейчас был бы врачом».</p>
            <p>Формула: <b>si hubiera/hubiese + participio … ahora/ hoy + condicional</b>.</p>`,
          examples: [
            { es: 'Si hubiera aceptado el trabajo, ahora viviría en Madrid.', ru: 'Если бы я принял работу, сейчас жил бы в Мадриде.' },
            { es: 'Si no hubiera perdido el tren, estaría allí.', ru: 'Если бы я не опоздал на поезд, был бы там.' },
            { es: 'Si hubiéramos invertido, seríamos ricos.', ru: 'Если бы мы инвестировали, были бы богаты.' }
          ]
        },
        {
          title: 'Настоящее → прошлое',
          html: `<p><b>Si + imperfecto de subjuntivo → condicional compuesto</b>: нынешнее условие, прошлый результат.</p>
            <p><i>Si fuera más valiente, le habría dicho la verdad.</i> — «Если бы я был смелее, я бы сказал ему правду».</p>
            <p>Выбор зависит от того, к какому времени относится <b>результат</b>, а не условие.</p>`,
          examples: [
            { es: 'Si fuera más organizado, habría terminado antes.', ru: 'Если бы я был организованнее, закончил бы раньше.' },
            { es: 'Si no tuviera miedo, habría aceptado la oferta.', ru: 'Если бы я не боялся, принял бы предложение.' },
            { es: 'Si supiera conducir, habría alquilado un coche.', ru: 'Если бы я умел водить, взял бы машину напрокат.' }
          ]
        }
      ],
      vocab: [
        { es: 'el condicional mixto', ru: 'смешанное условие', pos: 'выражение' },
        { es: 'el resultado', ru: 'результат', pos: 'сущ., м. р.' },
        { es: 'la causa', ru: 'причина', pos: 'сущ., ж. р.' },
        { es: 'el pasado', ru: 'прошлое', pos: 'сущ., м. р.' },
        { es: 'el presente', ru: 'настоящее', pos: 'сущ., м. р.' },
        { es: 'ahora', ru: 'сейчас', pos: 'наречие' },
        { es: 'en aquel momento', ru: 'в тот момент', pos: 'выражение' },
        { es: 'si hubiera', ru: 'если бы (прошлое)', pos: 'выражение' },
        { es: 'si tuviera', ru: 'если бы имел (сейчас)', pos: 'выражение' },
        { es: 'habría hecho', ru: 'сделал бы', pos: 'выражение' },
        { es: 'sería', ru: 'был бы', pos: 'выражение' },
        { es: 'estarías', ru: 'был бы (ты)', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: Si hubiera estudiado, ahora ___ médico. (ser)',
          answers: ['sería'],
          hint: 'Прошлое условие → результат сейчас.',
          why: 'Si hubiera estudiado, ahora sería médico.'
        },
        {
          type: 'choice',
          prompt: 'Si tuviera dinero, ___ comprado la casa.',
          options: ['habría', 'sería', 'estaría', 'había'],
          answer: 0,
          why: 'Настоящее условие → прошлый результат: habría comprado.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Si hubieras venido, ___ aquí. (estar, tú)',
          answers: ['estarías'],
          hint: 'Прошлое условие → результат сейчас.',
          why: 'Si hubieras venido, estarías aquí.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Si no hubiera perdido el tren, ___ ayer. (llegar, yo)',
          answers: ['habría llegado'],
          hint: 'Прошлое условие → прошлый результат.',
          why: 'Si no hubiera perdido el tren, habría llegado ayer.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Если бы я знал, сейчас был бы там.»',
          words: ['Si', 'lo', 'hubiera', 'sabido,', 'ahora', 'estaría', 'allí.'],
          answer: 'Si lo hubiera sabido, ahora estaría allí.',
          why: 'Прошлое условие + настоящее следствие.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Если бы я знал, я бы уже закончил.»',
          answers: ['Si lo hubiera sabido, ya habría terminado', 'Si lo hubiera sabido, ya habría terminado.', 'Si lo hubiese sabido, ya habría terminado', 'Si lo hubiese sabido, ya habría terminado.'],
          hint: 'Si + pluscuamperfecto → condicional compuesto.',
          why: 'Si lo hubiera sabido, ya habría terminado.'
        }
      ]
    },
    {
      id: 'estilo-literario',
      icon: '📖',
      title: 'Литературный стиль',
      es: 'El estilo literario',
      goal: 'Создавать атмосферу, описывать сцены и выстраивать повествование.',
      minutes: 18,
      theory: [
        {
          title: 'Фон и событие',
          html: `<p>В повествовании <b>imperfecto</b> создаёт фон, <b>indefinido</b> двигает сюжет, <b>pluscuamperfecto</b> отсылает к более раннему прошлому.</p>
            <p><i>La casa era silenciosa. La lluvia golpeaba los cristales. De pronto, alguien llamó a la puerta.</i></p>
            <p>Детали: звук, свет, запах, движение. Вместо «было страшно» — показывайте: <i>le temblaban las manos</i>.</p>`,
          examples: [
            { es: 'El cielo parecía una lámina de plomo.', ru: 'Небо казалось свинцовой пластиной.' },
            { es: 'Cuando llegó, ya había anochecido.', ru: 'Когда он пришёл, уже стемнело.' },
            { es: 'De pronto, todo quedó en silencio.', ru: 'Внезапно всё стихло.' }
          ]
        },
        {
          title: 'Образность и ритм',
          html: `<p>Средства: <b>metáfora</b>, <b>símil</b>, <b>personificación</b>, <b>hipérbole</b>, <b>ironía</b>. Ритм создаётся длиной фраз и повторами.</p>
            <p><b>Como si</b> + subjuntivo добавляет атмосферу: <i>Como si el tiempo se hubiera detenido.</i></p>`,
          examples: [
            { es: 'El viento susurraba secretos entre los árboles.', ru: 'Ветер шептал секреты среди деревьев.' },
            { es: 'Su voz era un río lento y profundo.', ru: 'Его голос был медленной глубокой рекой.' },
            { es: 'Todo ocurrió como si fuera un sueño.', ru: 'Всё произошло так, будто это был сон.' }
          ]
        }
      ],
      vocab: [
        { es: 'la metáfora', ru: 'метафора', pos: 'сущ., ж. р.' },
        { es: 'el símil', ru: 'сравнение', pos: 'сущ., м. р.' },
        { es: 'la personificación', ru: 'олицетворение', pos: 'сущ., ж. р.' },
        { es: 'la hipérbole', ru: 'гипербола', pos: 'сущ., ж. р.' },
        { es: 'la atmósfera', ru: 'атмосфера', pos: 'сущ., ж. р.' },
        { es: 'el narrador', ru: 'рассказчик', pos: 'сущ., м. р.' },
        { es: 'el punto de vista', ru: 'точка зрения', pos: 'выражение' },
        { es: 'la escena', ru: 'сцена', pos: 'сущ., ж. р.' },
        { es: 'el ritmo', ru: 'ритм', pos: 'сущ., м. р.' },
        { es: 'el detalle', ru: 'деталь', pos: 'сущ., м. р.' },
        { es: 'el símbolo', ru: 'символ', pos: 'сущ., м. р.' },
        { es: 'la ambientación', ru: 'атмосфера места', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'La casa ___ silenciosa; de repente, alguien ___ a la puerta.',
          options: ['era / llamó', 'fue / llamaba', 'estaba / llamaba', 'es / llamó'],
          answer: 0,
          why: 'Фон → imperfecto (era), событие → indefinido (llamó).'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Cuando llegó, ya ___ . (anochecer)',
          answers: ['había anochecido'],
          hint: 'Действие до другого прошлого.',
          why: 'Cuando llegó, ya había anochecido.'
        },
        {
          type: 'choice',
          prompt: 'Какое время создаёт фон в повествовании?',
          options: ['indefinido', 'imperfecto', 'futuro', 'imperativo'],
          answer: 1,
          why: 'Imperfecto описывает фон, обстановку, привычки.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: El cielo ___ una lámina de plomo. (parecer)',
          answers: ['parecía'],
          hint: 'Описание в прошлом.',
          why: 'El cielo parecía una lámina de plomo.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Дождь стучал по стёклам, пока она читала.»',
          words: ['La', 'lluvia', 'golpeaba', 'los', 'cristales', 'mientras', 'ella', 'leía.'],
          answer: 'La lluvia golpeaba los cristales mientras ella leía.',
          why: 'Два одновременных фоновых действия → imperfecto.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Когда она вошла, все замолчали.»',
          answers: ['Cuando entró, todos callaron', 'Cuando entró, todos callaron.', 'Cuando ella entró, todos callaron', 'Cuando ella entró, todos callaron.'],
          hint: 'Событие → indefinido.',
          why: 'Cuando entró, todos callaron.'
        }
      ]
    },
    {
      id: 'cohesion-textual',
      icon: '🧵',
      title: 'Связность текста',
      es: 'La cohesión textual',
      goal: 'Связывать абзацы и избегать повторов на уровне C2.',
      minutes: 17,
      theory: [
        {
          title: 'Механизмы связности',
          html: `<ul>
              <li><b>повтор</b> ключевого слова или синонима;</li>
              <li><b>местоимения</b> и указательные: <i>este, aquel, ello</i>;</li>
              <li><b>эллипсис</b> — пропуск понятного элемента;</li>
              <li><b>лексические цепочки</b>: problema → dificultad → obstáculo;</li>
              <li><b>связки</b>: sin embargo, además, por consiguiente.</li>
            </ul>`,
          examples: [
            { es: 'La propuesta es arriesgada. Sin embargo, merece consideración.', ru: 'Предложение рискованное. Тем не менее оно заслуживает рассмотрения.' },
            { es: 'Este problema tiene varias causas. La primera es económica.', ru: 'У этой проблемы несколько причин. Первая — экономическая.' },
            { es: 'No asistió; ello sorprendió a todos.', ru: 'Он не пришёл; это всех удивило.' }
          ]
        },
        {
          title: 'Абзац и логика',
          html: `<p>Один абзац — одна мысль. Начинайте с тезиса, развивайте аргументом, завершайте выводом или переходом.</p>
            <p>Избегайте цепочек одинаковых конструкций. Чередуйте длинные и короткие фразы, используйте <b>dado que</b>, <b>en consecuencia</b>, <b>en este sentido</b>, <b>por otra parte</b>.</p>`,
          examples: [
            { es: 'En este sentido, la medida resulta insuficiente.', ru: 'В этом смысле мера оказывается недостаточной.' },
            { es: 'Por otra parte, conviene analizar el contexto.', ru: 'С другой стороны, стоит проанализировать контекст.' },
            { es: 'En consecuencia, la hipótesis queda confirmada.', ru: 'Следовательно, гипотеза подтверждается.' }
          ]
        }
      ],
      vocab: [
        { es: 'la cohesión', ru: 'связность', pos: 'сущ., ж. р.' },
        { es: 'la coherencia', ru: 'логичность', pos: 'сущ., ж. р.' },
        { es: 'el párrafo', ru: 'абзац', pos: 'сущ., м. р.' },
        { es: 'la elipsis', ru: 'эллипсис', pos: 'сущ., ж. р.' },
        { es: 'el sinónimo', ru: 'синоним', pos: 'сущ., м. р.' },
        { es: 'la referencia', ru: 'отсылка', pos: 'сущ., ж. р.' },
        { es: 'la cadena léxica', ru: 'лексическая цепочка', pos: 'выражение' },
        { es: 'en este sentido', ru: 'в этом смысле', pos: 'связка' },
        { es: 'por otra parte', ru: 'с другой стороны', pos: 'связка' },
        { es: 'en consecuencia', ru: 'следовательно', pos: 'связка' },
        { es: 'dado que', ru: 'поскольку', pos: 'связка' },
        { es: 'el tema', ru: 'тема', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Какое слово лучше связывает «No asistió; ___ sorprendió a todos»?',
          options: ['ello', 'él', 'aquella', 'quien'],
          answer: 0,
          why: 'Ello отсылает ко всей предыдущей ситуации.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте связку: La medida es caro. ___ , puede ser necesaria. (однако)',
          answers: ['Sin embargo', 'No obstante'],
          hint: 'Контраст.',
          why: 'Sin embargo / no obstante, puede ser necesaria.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: ___ que no había datos, decidieron esperar. (поскольку)',
          answers: ['Dado', 'Puesto'],
          hint: 'Причина.',
          why: 'Dado / puesto que no había datos…'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «В этом смысле мера недостаточна.»',
          words: ['En', 'este', 'sentido,', 'la', 'medida', 'es', 'insuficiente.'],
          answer: 'En este sentido, la medida es insuficiente.',
          why: 'Связка en este sentido.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Следовательно, гипотеза подтверждается.»',
          answers: ['En consecuencia, la hipótesis se confirma', 'En consecuencia, la hipótesis se confirma.', 'Por consiguiente, la hipótesis se confirma', 'Por consiguiente, la hipótesis se confirma.'],
          hint: 'En consecuencia / por consiguiente.',
          why: 'En consecuencia, la hipótesis se confirma.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>elipsis</b>?',
          options: ['пропуск понятного элемента', 'повтор слова', 'синоним', 'вводное слово'],
          answer: 0,
          why: 'Elipsis — пропуск элемента, который понятен из контекста.'
        }
      ]
    },
    {
      id: 'nominalizacion-c2',
      icon: '🏗️',
      title: 'Номинализация и академический стиль',
      es: 'La nominalización',
      goal: 'Превращать действия в абстрактные существительные и писать в академическом регистре.',
      minutes: 17,
      theory: [
        {
          title: 'От глагола к существительному',
          html: `<p>Номинализация делает текст плотнее и формальнее:</p>
            <p><i>aumentar → el aumento</i>, <i>aplicar → la aplicación</i>, <i>crecer → el crecimiento</i>, <i>decidir → la decisión</i>, <i>implementar → la implementación</i>.</p>
            <p><i>El aumento de los precios provocó malestar.</i> вместо <i>Los precios aumentaron y eso provocó malestar.</i></p>`,
          examples: [
            { es: 'La aplicación de la ley fue inmediata.', ru: 'Применение закона было немедленным.' },
            { es: 'El crecimiento económico se desaceleró.', ru: 'Экономический рост замедлился.' },
            { es: 'La toma de decisiones requiere datos fiables.', ru: 'Принятие решений требует надёжных данных.' }
          ]
        },
        {
          title: 'Мера и ясность',
          html: `<p>Слишком много номинализаций делают текст тяжёлым. Чередуйте их с глаголами. Полезные модели:</p>
            <p><b>el hecho de que</b> + subjuntivo, <b>la posibilidad de</b> + инф., <b>la necesidad de</b> + инф., <b>la puesta en marcha de</b>.</p>`,
          examples: [
            { es: 'La necesidad de reducir emisiones es urgente.', ru: 'Необходимость сокращать выбросы срочна.' },
            { es: 'La puesta en marcha del proyecto llevó meses.', ru: 'Запуск проекта занял месяцы.' },
            { es: 'El hecho de que haya consenso facilita el acuerdo.', ru: 'То, что есть консенсус, облегчает соглашение.' }
          ]
        }
      ],
      vocab: [
        { es: 'la nominalización', ru: 'номинализация', pos: 'сущ., ж. р.' },
        { es: 'el aumento', ru: 'рост, увеличение', pos: 'сущ., м. р.' },
        { es: 'la aplicación', ru: 'применение', pos: 'сущ., ж. р.' },
        { es: 'el crecimiento', ru: 'рост', pos: 'сущ., м. р.' },
        { es: 'la decisión', ru: 'решение', pos: 'сущ., ж. р.' },
        { es: 'la implementación', ru: 'внедрение', pos: 'сущ., ж. р.' },
        { es: 'la puesta en marcha', ru: 'запуск', pos: 'выражение' },
        { es: 'la toma de decisiones', ru: 'принятие решений', pos: 'выражение' },
        { es: 'la necesidad de', ru: 'необходимость', pos: 'выражение' },
        { es: 'la posibilidad de', ru: 'возможность', pos: 'выражение' },
        { es: 'el hecho de que', ru: 'тот факт, что', pos: 'выражение' },
        { es: 'el registro académico', ru: 'академический регистр', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте существительное: La ___ de la ley fue inmediata. (aplicar)',
          answers: ['aplicación'],
          hint: 'Aplicar → …',
          why: 'La aplicación de la ley.'
        },
        {
          type: 'choice',
          prompt: 'Какая номинализация от <b>crecer</b>?',
          options: ['el crecimiento', 'la crecida', 'el creciente', 'la crez'],
          answer: 0,
          why: 'Crecer → el crecimiento.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте существительное: El ___ económico se desaceleró. (crecer)',
          answers: ['crecimiento'],
          hint: 'Экономический рост.',
          why: 'El crecimiento económico.'
        },
        {
          type: 'order',
          prompt: 'Соберите фразу «Принятие решений требует данных.»',
          words: ['La', 'toma', 'de', 'decisiones', 'requiere', 'datos.'],
          answer: 'La toma de decisiones requiere datos.',
          why: 'Toma de decisiones — принятие решений.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Внедрение технологии заняло годы.»',
          answers: ['La implementación de la tecnología llevó años', 'La implementación de la tecnología llevó años.', 'La implementación tecnológica llevó años', 'La implementación tecnológica llevó años.'],
          hint: 'La implementación de…',
          why: 'La implementación de la tecnología llevó años.'
        },
        {
          type: 'choice',
          prompt: 'Какая конструкция требует subjuntivo?',
          options: ['la posibilidad de + инф.', 'el hecho de que + …', 'la necesidad de + инф.', 'la puesta en marcha de + сущ.'],
          answer: 1,
          why: 'El hecho de que + subjuntivo: el hecho de que haya consenso.'
        }
      ]
    },
    {
      id: 'ironia-humor',
      icon: '🎭',
      title: 'Ирония и юмор',
      es: 'La ironía y el humor',
      goal: 'Понимать скрытый смысл, сарказм и языковую игру.',
      minutes: 16,
      theory: [
        {
          title: 'Ирония и сарказм',
          html: `<p><b>Ironía</b> говорит противоположное буквальному смыслу, часто с оценкой. <b>Sarcasmo</b> — более резкая, насмешливая форма.</p>
            <p>Маркеры: <b>claro, por supuesto, vaya, menuda, qué puntual</b> + контекст. Тон и ситуация важнее слов.</p>
            <p><i>¡Qué puntual! Llegó dos horas tarde.</i> — «Как вовремя!» (опоздал на два часа).</p>`,
          examples: [
            { es: '¡Qué puntual! Llegó dos horas tarde.', ru: 'Ну очень пунктуально! Опоздал на два часа.' },
            { es: 'Claro, tú siempre tienes razón.', ru: 'Ну конечно, ты всегда прав.' },
            { es: 'Menuda sorpresa…', ru: 'Вот так сюрприз…' }
          ]
        },
        {
          title: 'Гипербола и недосказанность',
          html: `<p><b>Hipérbole</b> преувеличивает: <i>Te lo he dicho un millón de veces.</i> <b>Understatement</b> преуменьшает: <i>No está mal.</i> — «Неплохо» (на самом деле хорошо).</p>
            <p><b>Juego de palabras</b> строится на двусмысленности. В испанском много игр с <i>ser/estar</i>, <i>por/para</i> и регистром.</p>`,
          examples: [
            { es: 'No está mal el resultado.', ru: 'Результат неплох (возможно, очень хорош).' },
            { es: 'Te lo he dicho un millón de veces.', ru: 'Я говорил тебе миллион раз.' },
            { es: 'Vaya día…', ru: 'Ну и денёк…' }
          ]
        }
      ],
      vocab: [
        { es: 'la ironía', ru: 'ирония', pos: 'сущ., ж. р.' },
        { es: 'el sarcasmo', ru: 'сарказм', pos: 'сущ., м. р.' },
        { es: 'la hipérbole', ru: 'гипербола', pos: 'сущ., ж. р.' },
        { es: 'el doble sentido', ru: 'двусмысленность', pos: 'выражение' },
        { es: 'la indirecta', ru: 'намёк', pos: 'сущ., ж. р.' },
        { es: 'el tono', ru: 'тон', pos: 'сущ., м. р.' },
        { es: 'menuda', ru: 'вот так, ну и', pos: 'разг.' },
        { es: 'vaya', ru: 'ну и', pos: 'разг.' },
        { es: 'claro', ru: 'конечно', pos: 'наречие' },
        { es: 'por supuesto', ru: 'разумеется', pos: 'выражение' },
        { es: 'no está mal', ru: 'неплохо', pos: 'выражение' },
        { es: 'el juego de palabras', ru: 'игра слов', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: '«¡Qué puntual! Llegó dos horas tarde». Это…',
          options: ['комплимент', 'ирония', 'приказ', 'вопрос'],
          answer: 1,
          why: 'Смысл противоположен буквальному — ирония.'
        },
        {
          type: 'fill',
          prompt: 'Дополните: ___ sorpresa… (ну и)',
          answers: ['Menuda'],
          hint: 'Разговорное усиление.',
          why: 'Menuda sorpresa — «вот так сюрприз».'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>No está mal</b> в оценке?',
          options: ['очень плохо', 'неплохо, довольно хорошо', 'идеально', 'скучно'],
          answer: 1,
          why: 'Understatement: «неплохо» может означать «хорошо».'
        },
        {
          type: 'order',
          prompt: 'Соберите фразу «Ну конечно, ты всегда прав.»',
          words: ['Claro,', 'tú', 'siempre', 'tienes', 'razón.'],
          answer: 'Claro, tú siempre tienes razón.',
          why: 'Claro может звучать иронично в зависимости от тона.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Это просто смешно.» (иронично)',
          answers: ['Es de risa', 'Es de risa.', 'Es para reírse', 'Es para reírse.'],
          hint: 'Разговорная ирония.',
          why: 'Es de risa / es para reírse — «это смешно/абсурдно».'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>el doble sentido</b>?',
          options: ['прямой смысл', 'двусмысленность', 'громкий голос', 'вежливость'],
          answer: 1,
          why: 'Doble sentido — двойной смысл, двусмысленность.'
        }
      ]
    },
    {
      id: 'lenguaje-coloquial',
      icon: '💬',
      title: 'Разговорный язык',
      es: 'El lenguaje coloquial',
      goal: 'Понимать разговорную лексику и выбирать правильный регистр.',
      minutes: 16,
      theory: [
        {
          title: 'Разговорные слова',
          html: `<p>В неформальной речи: <b>tío / tía</b> (друг/подруга), <b>curro</b> (работа), <b>pasta</b> (деньги), <b>molar</b> (нравиться), <b>flipar</b> (обалдеть), <b>quedar</b> (встречаться), <b>estar liado</b> (быть занятым), <b>cutre</b> (убогий), <b>guay</b> (классный).</p>
            <p>Это не «плохой» испанский, а другой регистр. В официальном тексте такие слова неуместны.</p>`,
          examples: [
            { es: 'Me mola tu chaqueta.', ru: 'Мне нравится твоя куртка.' },
            { es: 'Estoy liado con el curro.', ru: 'Я завален работой.' },
            { es: 'Quedamos a las ocho, ¿vale?', ru: 'Встретимся в восемь, ок?' }
          ]
        },
        {
          title: 'Региональные маркеры',
          html: `<p>В Испании: <b>vale, tío, molar, pasta</b>. В Мексике: <b>órale, chido, lana</b>. В Аргентине: <b>che, laburo, plata, re</b>.</p>
            <p>Понимание региона важно для аудирования. В переводе сохраняйте регистр, а не буквальные слова.</p>`,
          examples: [
            { es: '¡Qué chido! (México)', ru: 'Как круто! (Мексика)' },
            { es: 'Che, ¿vamos? (Argentina)', ru: 'Эй, пойдём? (Аргентина)' },
            { es: 'Es re difícil. (Argentina)', ru: 'Это очень сложно.' }
          ]
        }
      ],
      vocab: [
        { es: 'el tío', ru: 'парень, друг (разг.)', pos: 'разг.' },
        { es: 'la tía', ru: 'девушка (разг.)', pos: 'разг.' },
        { es: 'el curro', ru: 'работа (разг.)', pos: 'разг.' },
        { es: 'la pasta', ru: 'деньги (разг.)', pos: 'разг.' },
        { es: 'molar', ru: 'нравиться (разг.)', pos: 'глагол' },
        { es: 'flipar', ru: 'обалдевать', pos: 'глагол' },
        { es: 'quedar', ru: 'встречаться, договариваться', pos: 'глагол' },
        { es: 'estar liado', ru: 'быть занятым', pos: 'выражение' },
        { es: 'cutre', ru: 'убогий', pos: 'прил.' },
        { es: 'guay', ru: 'классный', pos: 'прил.' },
        { es: 'chido', ru: 'классный (Мексика)', pos: 'прил.' },
        { es: 'la lana', ru: 'деньги (Мексика)', pos: 'разг.' },
        { es: 'el laburo', ru: 'работа (Аргентина)', pos: 'разг.' },
        { es: 'la plata', ru: 'деньги (Аргентина)', pos: 'разг.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Что означает <b>molar</b>?',
          options: ['нравиться', 'работать', 'мешать', 'платить'],
          answer: 0,
          why: 'Molar — нравиться: me mola.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Estoy ___ con el trabajo. (занят)',
          answers: ['liado'],
          hint: 'Разговорное «занят».',
          why: 'Estar liado — быть занятым.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>la pasta</b> в Испании?',
          options: ['макароны', 'деньги', 'работа', 'встреча'],
          answer: 1,
          why: 'Pasta — разговорное «деньги» (и «макароны»).'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Встретимся в восемь.»',
          words: ['Quedamos', 'a', 'las', 'ocho.'],
          answer: 'Quedamos a las ocho.',
          why: 'Quedar — договариваться о встрече.'
        },
        {
          type: 'translate',
          prompt: 'Переведите разговорно: «Это круто.»',
          answers: ['Mola', 'Mola.', 'Está guay', 'Está guay.', 'Es guay', 'Es guay.'],
          hint: 'Molar / guay.',
          why: 'Mola / está guay — «это круто».'
        },
        {
          type: 'choice',
          prompt: 'Где говорят <b>che</b>?',
          options: ['в Испании', 'в Аргентине', 'в Мексике', 'в Колумбии'],
          answer: 1,
          why: 'Che — аргентинское обращение.'
        }
      ]
    },
    {
      id: 'textos-academicos',
      icon: '📑',
      title: 'Академический текст',
      es: 'Los textos académicos',
      goal: 'Писать объективно, точно и с опорой на источники.',
      minutes: 18,
      theory: [
        {
          title: 'Структура и стиль',
          html: `<p>Академический текст: <b>título, resumen, introducción, metodología, resultados, discusión, conclusiones, referencias</b>.</p>
            <p>Стиль: объективность, безличные конструкции (<i>se observó, se analizaron los datos</i>), номинализации, осторожные формулировки (<i>los resultados sugieren</i>, <i>parece probable</i>).</p>`,
          examples: [
            { es: 'El presente estudio analiza el impacto de la medida.', ru: 'Настоящее исследование анализирует влияние меры.' },
            { es: 'Los resultados indican una mejora significativa.', ru: 'Результаты указывают на значительное улучшение.' },
            { es: 'Se aplicó una metodología mixta.', ru: 'Была применена смешанная методология.' }
          ]
        },
        {
          title: 'Ссылки и осторожность',
          html: `<p>Фразы: <b>según los autores</b>, <b>de acuerdo con la literatura</b>, <b>cabe señalar que</b>, <b>conviene distinguir entre</b>, <b>los datos no permiten concluir que</b>.</p>
            <p>Не выдавайте корреляцию за причинность: <i>los datos sugieren una relación, pero no demuestran causalidad</i>.</p>`,
          examples: [
            { es: 'Según los autores, la muestra es representativa.', ru: 'Согласно авторам, выборка репрезентативна.' },
            { es: 'Cabe señalar que el tamaño de la muestra es limitado.', ru: 'Следует отметить, что размер выборки ограничен.' },
            { es: 'Los datos no permiten concluir una relación causal.', ru: 'Данные не позволяют сделать вывод о причинной связи.' }
          ]
        }
      ],
      vocab: [
        { es: 'el resumen', ru: 'аннотация', pos: 'сущ., м. р.' },
        { es: 'la metodología', ru: 'методология', pos: 'сущ., ж. р.' },
        { es: 'los resultados', ru: 'результаты', pos: 'сущ., мн.' },
        { es: 'la discusión', ru: 'обсуждение', pos: 'сущ., ж. р.' },
        { es: 'las conclusiones', ru: 'выводы', pos: 'сущ., мн.' },
        { es: 'las referencias', ru: 'библиография', pos: 'сущ., мн.' },
        { es: 'la muestra', ru: 'выборка', pos: 'сущ., ж. р.' },
        { es: 'la variable', ru: 'переменная', pos: 'сущ., ж. р.' },
        { es: 'el sesgo', ru: 'смещение, предвзятость', pos: 'сущ., м. р.' },
        { es: 'la causalidad', ru: 'причинность', pos: 'сущ., ж. р.' },
        { es: 'la correlación', ru: 'корреляция', pos: 'сущ., ж. р.' },
        { es: 'cabe señalar', ru: 'следует отметить', pos: 'выражение' },
        { es: 'de acuerdo con', ru: 'согласно', pos: 'выражение' },
        { es: 'la evidencia', ru: 'доказательство', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: Los resultados ___ una mejora. (indicar)',
          answers: ['indican'],
          hint: 'Множественное число.',
          why: 'Los resultados indican una mejora.'
        },
        {
          type: 'choice',
          prompt: 'Какая фраза подходит для академического текста?',
          options: ['Yo creo que sí.', 'Cabe señalar que…', '¡Qué guay!', 'Pues nada.'],
          answer: 1,
          why: 'Cabe señalar que — «следует отметить».'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Se ___ un análisis cuantitativo. (realizar)',
          answers: ['realizó'],
          hint: 'Безличное se + indefinido.',
          why: 'Se realizó un análisis cuantitativo.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Исследование было проведено в 2025 году.»',
          words: ['El', 'estudio', 'se', 'llevó', 'a', 'cabo', 'en', '2025.'],
          answer: 'El estudio se llevó a cabo en 2025.',
          why: 'Llevar a cabo — проводить.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Данные подтверждают гипотезу.»',
          answers: ['Los datos confirman la hipótesis', 'Los datos confirman la hipótesis.', 'Los datos apoyan la hipótesis', 'Los datos apoyan la hipótesis.'],
          hint: 'Confirmar / apoyar.',
          why: 'Los datos confirman / apoyan la hipótesis.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>el sesgo</b>?',
          options: ['выборка', 'смещение', 'вывод', 'источник'],
          answer: 1,
          why: 'El sesgo — систематическое смещение/предвзятость.'
        }
      ]
    },
    {
      id: 'debate-c2',
      icon: '🎤',
      title: 'Дебаты и риторика',
      es: 'El debate y la retórica',
      goal: 'Вести дискуссию, уступать и опровергать без агрессии.',
      minutes: 18,
      theory: [
        {
          title: 'Уступка и опровержение',
          html: `<p>Уступка: <b>Si bien es cierto que…, no lo es menos que…</b>, <b>Es innegable que…, sin embargo…</b>, <b>Concedo que…</b></p>
            <p>Опровержение: <b>Me veo obligado a discrepar</b>, <b>Esa objeción no tiene en cuenta…</b>, <b>Los datos apuntan en otra dirección</b>.</p>
            <p>Риторический вопрос: <b>¿Acaso no es evidente que…?</b></p>`,
          examples: [
            { es: 'Si bien es cierto que cuesta, no lo es menos que es necesario.', ru: 'Хотя это дорого, не менее верно и то, что это необходимо.' },
            { es: 'Me veo obligado a discrepar.', ru: 'Я вынужден не согласиться.' },
            { es: '¿Acaso no es evidente que hay que actuar?', ru: 'Разве не очевидно, что нужно действовать?' }
          ]
        },
        {
          title: 'Убеждение и этика',
          html: `<p>Сильная речь: чёткий тезис, 2–3 аргумента, данные, контраргумент, вывод. Избегайте <b>falacias</b>: атака на личность, ложная дилемма, обобщение.</p>
            <p>Смягчение: <b>quizás, cabe la posibilidad, en cierto modo, hasta cierto punto</b>.</p>`,
          examples: [
            { es: 'Hasta cierto punto, comparto tu preocupación.', ru: 'В определённой степени я разделяю твою обеспокоенность.' },
            { es: 'Cabe la posibilidad de que haya otras soluciones.', ru: 'Возможно, есть другие решения.' },
            { es: 'No confundamos el debate con un ataque personal.', ru: 'Не будем путать дебаты с личной атакой.' }
          ]
        }
      ],
      vocab: [
        { es: 'la retórica', ru: 'риторика', pos: 'сущ., ж. р.' },
        { es: 'la concesión', ru: 'уступка', pos: 'сущ., ж. р.' },
        { es: 'la refutación', ru: 'опровержение', pos: 'сущ., ж. р.' },
        { es: 'la falacia', ru: 'логическая ошибка', pos: 'сущ., ж. р.' },
        { es: 'la premisa', ru: 'посылка', pos: 'сущ., ж. р.' },
        { es: 'la conclusión', ru: 'вывод', pos: 'сущ., ж. р.' },
        { es: 'el matiz', ru: 'нюанс', pos: 'сущ., м. р.' },
        { es: 'la postura', ru: 'позиция', pos: 'сущ., ж. р.' },
        { es: 'el argumento', ru: 'аргумент', pos: 'сущ., м. р.' },
        { es: 'la evidencia', ru: 'доказательство', pos: 'сущ., ж. р.' },
        { es: 'me veo obligado a', ru: 'я вынужден', pos: 'выражение' },
        { es: 'hasta cierto punto', ru: 'до определённой степени', pos: 'выражение' },
        { es: 'cabe la posibilidad', ru: 'есть возможность', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте слово: Si bien es cierto que es caro, no lo es ___ que es útil. (менее)',
          answers: ['menos'],
          hint: 'Парная уступка.',
          why: 'Si bien…, no lo es menos que…'
        },
        {
          type: 'choice',
          prompt: 'Какая фраза выражает вежливое несогласие?',
          options: ['Me veo obligado a discrepar.', 'Estás equivocado.', 'No tienes ni idea.', 'Cállate.'],
          answer: 0,
          why: 'Me veo obligado a discrepar — вежливое несогласие.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте глагол: Cabe ___ que existan otras soluciones. (допустить)',
          answers: ['la posibilidad'],
          hint: 'Cabe la posibilidad de que…',
          why: 'Cabe la posibilidad de que existan otras soluciones.'
        },
        {
          type: 'order',
          prompt: 'Соберите вопрос «Разве это не очевидно?»',
          words: ['¿Acaso', 'no', 'es', 'evidente?'],
          answer: '¿Acaso no es evidente?',
          why: 'Риторический вопрос с acaso.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я вынужден не согласиться.»',
          answers: ['Me veo obligado a discrepar', 'Me veo obligado a discrepar.', 'Me veo obligada a discrepar', 'Me veo obligada a discrepar.'],
          hint: 'Me veo obligado a + инфинитив.',
          why: 'Me veo obligado/a a discrepar.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>falacia</b>?',
          options: ['сильный аргумент', 'логическая ошибка', 'риторический вопрос', 'вывод'],
          answer: 1,
          why: 'Falacia — логическая ошибка в рассуждении.'
        }
      ]
    },
    {
      id: 'prensa-c2',
      icon: '🗞️',
      title: 'Пресса и медийный анализ',
      es: 'La prensa avanzada',
      goal: 'Анализировать заголовки, источники и медийную подачу.',
      minutes: 17,
      theory: [
        {
          title: 'Заголовок и подача',
          html: `<p><b>El titular</b> часто опускает глаголы и использует номинализации: <i>«Aumento de la tensión en la región»</i>. <b>La entradilla</b> — лид, краткое изложение.</p>
            <p>Модальность: <b>según fuentes</b>, <b>al parecer</b>, <b>presuntamente</b>, <b>supuestamente</b> — маркеры неуверенности или дистанции.</p>`,
          examples: [
            { es: 'Según fuentes oficiales, la reunión fue tensa.', ru: 'По данным официальных источников, встреча была напряжённой.' },
            { es: 'El sospechoso, presuntamente implicado, niega los hechos.', ru: 'Подозреваемый, предположительно причастный, отрицает факты.' },
            { es: 'Al parecer, la medida se aplazará.', ru: 'По-видимому, мера будет отложена.' }
          ]
        },
        {
          title: 'Предвзятость и язык',
          html: `<p>Анализ: какие источники цитируются, какие слова выбраны (<i>régimen / gobierno</i>, <i>manifestantes / alborotadores</i>), что вынесено в заголовок.</p>
            <p><b>Sensacionalismo</b> преувеличивает; <b>prensa seria</b> отделяет факт от мнения. <i>Opinión</i> и <i>noticia</i> — разные жанры.</p>`,
          examples: [
            { es: 'El artículo mezcla información y opinión.', ru: 'Статья смешивает информацию и мнение.' },
            { es: 'El titular es sensacionalista.', ru: 'Заголовок сенсационный.' },
            { es: 'Conviene contrastar varias fuentes.', ru: 'Стоит сверять несколько источников.' }
          ]
        }
      ],
      vocab: [
        { es: 'el titular', ru: 'заголовок', pos: 'сущ., м. р.' },
        { es: 'la entradilla', ru: 'лид', pos: 'сущ., ж. р.' },
        { es: 'la fuente', ru: 'источник', pos: 'сущ., ж. р.' },
        { es: 'la noticia', ru: 'новость', pos: 'сущ., ж. р.' },
        { es: 'la opinión', ru: 'мнение', pos: 'сущ., ж. р.' },
        { es: 'el editorial', ru: 'редакционная статья', pos: 'сущ., м. р.' },
        { es: 'la columna', ru: 'колонка', pos: 'сущ., ж. р.' },
        { es: 'el reportaje', ru: 'репортаж', pos: 'сущ., м. р.' },
        { es: 'la entrevista', ru: 'интервью', pos: 'сущ., ж. р.' },
        { es: 'el sensacionalismo', ru: 'сенсационность', pos: 'сущ., м. р.' },
        { es: 'presuntamente', ru: 'предположительно', pos: 'наречие' },
        { es: 'al parecer', ru: 'по-видимому', pos: 'выражение' },
        { es: 'contrastar', ru: 'сверять', pos: 'глагол' },
        { es: 'la credibilidad', ru: 'достоверность', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Что такое <b>el titular</b>?',
          options: ['заголовок', 'лид', 'источник', 'редакция'],
          answer: 0,
          why: 'El titular — заголовок; la entradilla — лид.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: Según ___ oficiales, la reunión fue tensa.',
          answers: ['fuentes'],
          hint: 'Источники.',
          why: 'Según fuentes oficiales…'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Se ___ que la medida se aplazará. (informar)',
          answers: ['informó'],
          hint: 'Безличное se + indefinido.',
          why: 'Se informó de que la medida se aplazará.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Стоит сверять несколько источников.»',
          words: ['Conviene', 'contrastar', 'varias', 'fuentes.'],
          answer: 'Conviene contrastar varias fuentes.',
          why: 'Convenir + инфинитив.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «По данным источников, ситуация ухудшается.»',
          answers: ['Según fuentes, la situación empeora', 'Según fuentes, la situación empeora.', 'Según las fuentes, la situación empeora', 'Según las fuentes, la situación empeora.'],
          hint: 'Según fuentes…',
          why: 'Según fuentes, la situación empeora.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>sensacionalismo</b>?',
          options: ['достоверность', 'сенсационность', 'объективность', 'аналитика'],
          answer: 1,
          why: 'Sensacionalismo — преувеличенная подача ради эффекта.'
        }
      ]
    },
    {
      id: 'literatura-c2',
      icon: '📚',
      title: 'Анализ литературы',
      es: 'El análisis literario',
      goal: 'Обсуждать тему, символы, рассказчика и структуру произведения.',
      minutes: 18,
      theory: [
        {
          title: 'Элементы анализа',
          html: `<p><b>El tema</b>, <b>el argumento</b>, <b>los personajes</b>, <b>el narrador</b>, <b>el punto de vista</b>, <b>el símbolo</b>, <b>la estructura</b>, <b>el estilo</b>.</p>
            <p>Типы рассказчика: <b>omnisciente</b>, <b>testigo</b>, <b>protagonista</b>, <b>poco fiable</b>.</p>`,
          examples: [
            { es: 'La novela explora el tema de la memoria.', ru: 'Роман исследует тему памяти.' },
            { es: 'El narrador omnisciente conoce los pensamientos de todos.', ru: 'Всеведущий рассказчик знает мысли всех.' },
            { es: 'El símbolo del río representa el paso del tiempo.', ru: 'Символ реки олицетворяет течение времени.' }
          ]
        },
        {
          title: 'Язык анализа',
          html: `<p>Полезно: <b>la obra gira en torno a</b>, <b>se estructura en</b>, <b>el autor recurre a</b>, <b>se aprecia una crítica a</b>, <b>el tono es</b>, <b>el desenlace</b>.</p>
            <p>Не пересказывайте сюжет — анализируйте, как он создаёт смысл.</p>`,
          examples: [
            { es: 'La obra se estructura en tres partes.', ru: 'Произведение делится на три части.' },
            { es: 'El autor recurre a la ironía.', ru: 'Автор прибегает к иронии.' },
            { es: 'Se aprecia una crítica a la sociedad de la época.', ru: 'Прослеживается критика общества эпохи.' }
          ]
        }
      ],
      vocab: [
        { es: 'el tema', ru: 'тема', pos: 'сущ., м. р.' },
        { es: 'el argumento', ru: 'сюжет', pos: 'сущ., м. р.' },
        { es: 'el personaje', ru: 'персонаж', pos: 'сущ., м. р.' },
        { es: 'el narrador omnisciente', ru: 'всеведущий рассказчик', pos: 'выражение' },
        { es: 'el punto de vista', ru: 'точка зрения', pos: 'выражение' },
        { es: 'el símbolo', ru: 'символ', pos: 'сущ., м. р.' },
        { es: 'la estructura', ru: 'структура', pos: 'сущ., ж. р.' },
        { es: 'el desenlace', ru: 'развязка', pos: 'сущ., м. р.' },
        { es: 'girar en torno a', ru: 'вращаться вокруг', pos: 'выражение' },
        { es: 'recurrir a', ru: 'прибегать к', pos: 'глагол + предлог' },
        { es: 'el tono', ru: 'тон', pos: 'сущ., м. р.' },
        { es: 'la crítica', ru: 'критика', pos: 'сущ., ж. р.' },
        { es: 'la metáfora', ru: 'метафора', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Какой рассказчик знает всё о персонажах?',
          options: ['testigo', 'omnisciente', 'protagonista', 'poco fiable'],
          answer: 1,
          why: 'Narrador omnisciente — всеведущий.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: El símbolo ___ el paso del tiempo. (representar)',
          answers: ['representa'],
          hint: '3-е лицо единственного числа.',
          why: 'El símbolo representa el paso del tiempo.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: La obra se ___ en tres partes. (estructurar)',
          answers: ['estructura'],
          hint: 'Pasiva refleja.',
          why: 'La obra se estructura en tres partes.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Роман исследует тему памяти.»',
          words: ['La', 'novela', 'explora', 'el', 'tema', 'de', 'la', 'memoria.'],
          answer: 'La novela explora el tema de la memoria.',
          why: 'Explorar el tema de…'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Автор прибегает к иронии.»',
          answers: ['El autor recurre a la ironía', 'El autor recurre a la ironía.', 'El autor utiliza la ironía', 'El autor utiliza la ironía.'],
          hint: 'Recurrir a.',
          why: 'El autor recurre a la ironía.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>el desenlace</b>?',
          options: ['завязка', 'развязка', 'эпиграф', 'персонаж'],
          answer: 1,
          why: 'El desenlace — развязка, финал.'
        }
      ]
    },
    {
      id: 'cine-teatro-c2',
      icon: '🎬',
      title: 'Кино и театр: критика',
      es: 'La crítica de cine y teatro',
      goal: 'Оценивать постановку, игру, сценарий и режиссуру.',
      minutes: 17,
      theory: [
        {
          title: 'Киноязык',
          html: `<p><b>La puesta en escena</b>, <b>el plano</b>, <b>el montaje</b>, <b>la banda sonora</b>, <b>el guion</b>, <b>el ritmo</b>, <b>la interpretación</b>.</p>
            <p>Оценка: <b>convincente</b>, <b>flojo</b>, <b>logrado</b>, <b>pretencioso</b>, <b>emotivo</b>, <b>sobrecargado</b>.</p>`,
          examples: [
            { es: 'La puesta en escena es sobria y eficaz.', ru: 'Постановка сдержанная и эффективная.' },
            { es: 'La actuación del protagonista resulta convincente.', ru: 'Игра главного героя убедительна.' },
            { es: 'El montaje pierde ritmo en la segunda parte.', ru: 'Монтаж теряет ритм во второй части.' }
          ]
        },
        {
          title: 'Театр и зритель',
          html: `<p><b>El escenario</b>, <b>el decorado</b>, <b>el vestuario</b>, <b>la iluminación</b>, <b>el público</b>, <b>la butaca</b>. В театре важны <b>presencia escénica</b> и <b>directo</b>.</p>
            <p>Рецензия: краткое содержание без спойлеров → анализ → рекомендация.</p>`,
          examples: [
            { es: 'El decorado crea una atmósfera opresiva.', ru: 'Декорации создают гнетущую атмосферу.' },
            { es: 'La iluminación subraya el conflicto.', ru: 'Освещение подчёркивает конфликт.' },
            { es: 'El público respondió con entusiasmo.', ru: 'Публика отреагировала с воодушевлением.' }
          ]
        }
      ],
      vocab: [
        { es: 'la puesta en escena', ru: 'постановка', pos: 'выражение' },
        { es: 'el plano', ru: 'кадр, план', pos: 'сущ., м. р.' },
        { es: 'el montaje', ru: 'монтаж', pos: 'сущ., м. р.' },
        { es: 'la banda sonora', ru: 'саундтрек', pos: 'выражение' },
        { es: 'el guion', ru: 'сценарий', pos: 'сущ., м. р.' },
        { es: 'la interpretación', ru: 'игра, исполнение', pos: 'сущ., ж. р.' },
        { es: 'el decorado', ru: 'декорации', pos: 'сущ., м. р.' },
        { es: 'el vestuario', ru: 'костюмы', pos: 'сущ., м. р.' },
        { es: 'la iluminación', ru: 'освещение', pos: 'сущ., ж. р.' },
        { es: 'convincente', ru: 'убедительный', pos: 'прил.' },
        { es: 'logrado', ru: 'удачный', pos: 'прил.' },
        { es: 'pretencioso', ru: 'претенциозный', pos: 'прил.' },
        { es: 'el ritmo', ru: 'ритм', pos: 'сущ., м. р.' },
        { es: 'el estreno', ru: 'премьера', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Что такое <b>la puesta en escena</b>?',
          options: ['сценарий', 'постановка', 'саундтрек', 'касса'],
          answer: 1,
          why: 'Puesta en escena — режиссёрская постановка.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: La actuación ___ convincente. (ser)',
          answers: ['fue', 'es'],
          hint: 'Оценка в прошлом или настоящем.',
          why: 'La actuación fue / es convincente.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: El director ___ crear tensión. (lograr)',
          answers: ['logra', 'logró'],
          hint: 'Настоящее или прошлое.',
          why: 'El director logra / logró crear tensión.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Фильм производит сильное впечатление.»',
          words: ['La', 'película', 'causa', 'una', 'fuerte', 'impresión.'],
          answer: 'La película causa una fuerte impresión.',
          why: 'Causar una impresión — производить впечатление.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Монтаж теряет ритм во второй части.»',
          answers: ['El montaje pierde ritmo en la segunda parte', 'El montaje pierde ritmo en la segunda parte.', 'El montaje pierde el ritmo en la segunda parte', 'El montaje pierde el ritmo en la segunda parte.'],
          hint: 'Perder ritmo.',
          why: 'El montaje pierde ritmo en la segunda parte.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>pretencioso</b>?',
          options: ['убедительный', 'претенциозный', 'скучный', 'удачный'],
          answer: 1,
          why: 'Pretencioso — претенциозный, с претензией.'
        }
      ]
    },
    {
      id: 'ciencia-c2',
      icon: '🧪',
      title: 'Наука: язык и аргументация',
      es: 'El lenguaje científico',
      goal: 'Обсуждать исследования, данные, причинность и ограничения.',
      minutes: 18,
      theory: [
        {
          title: 'Данные и выводы',
          html: `<p>Фразы: <b>los datos sugieren</b>, <b>los resultados indican</b>, <b>se observó una tendencia</b>, <b>cabe interpretar</b>, <b>los hallazgos apuntan a</b>.</p>
            <p>Осторожность: <b>podría deberse a</b>, <b>no se puede descartar</b>, <b>la muestra es limitada</b>.</p>`,
          examples: [
            { es: 'Los datos sugieren una relación entre ambas variables.', ru: 'Данные указывают на связь между обеими переменными.' },
            { es: 'No se puede descartar un sesgo de selección.', ru: 'Нельзя исключить смещение выборки.' },
            { es: 'Los hallazgos apuntan a una causa común.', ru: 'Результаты указывают на общую причину.' }
          ]
        },
        {
          title: 'Корреляция, причинность, этика',
          html: `<p><b>Correlación no implica causalidad</b> — корреляция не означает причинность. <b>Variable independiente</b>, <b>variable dependiente</b>, <b>grupo de control</b>, <b>ensayo aleatorizado</b>.</p>
            <p>Этика: <b>consentimiento informado</b>, <b>comité de ética</b>, <b>confidencialidad</b>.</p>`,
          examples: [
            { es: 'La correlación no implica causalidad.', ru: 'Корреляция не означает причинность.' },
            { es: 'El estudio incluyó un grupo de control.', ru: 'Исследование включало контрольную группу.' },
            { es: 'Se obtuvo el consentimiento informado de los participantes.', ru: 'Было получено информированное согласие участников.' }
          ]
        }
      ],
      vocab: [
        { es: 'los hallazgos', ru: 'результаты, находки', pos: 'сущ., мн.' },
        { es: 'la variable independiente', ru: 'независимая переменная', pos: 'выражение' },
        { es: 'la variable dependiente', ru: 'зависимая переменная', pos: 'выражение' },
        { es: 'el grupo de control', ru: 'контрольная группа', pos: 'выражение' },
        { es: 'el ensayo aleatorizado', ru: 'рандомизированное испытание', pos: 'выражение' },
        { es: 'la causalidad', ru: 'причинность', pos: 'сущ., ж. р.' },
        { es: 'la correlación', ru: 'корреляция', pos: 'сущ., ж. р.' },
        { es: 'el sesgo', ru: 'смещение', pos: 'сущ., м. р.' },
        { es: 'la muestra', ru: 'выборка', pos: 'сущ., ж. р.' },
        { es: 'el consentimiento informado', ru: 'информированное согласие', pos: 'выражение' },
        { es: 'la confidencialidad', ru: 'конфиденциальность', pos: 'сущ., ж. р.' },
        { es: 'descartar', ru: 'исключать', pos: 'глагол' },
        { es: 'apuntar a', ru: 'указывать на', pos: 'глагол + предлог' },
        { es: 'la evidencia', ru: 'доказательство', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: Los datos ___ una relación entre variables. (sugerir)',
          answers: ['sugieren'],
          hint: 'Множественное число.',
          why: 'Los datos sugieren una relación.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>correlación no implica causalidad</b>?',
          options: ['связь не доказывает причину', 'причина всегда есть', 'данные недостоверны', 'корреляция невозможна'],
          answer: 0,
          why: 'Связь между явлениями не обязательно означает причинную связь.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Se ___ una tendencia clara. (observar)',
          answers: ['observó'],
          hint: 'Безличное se + indefinido.',
          why: 'Se observó una tendencia clara.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Исследование показывает связь.»',
          words: ['El', 'estudio', 'muestra', 'una', 'relación.'],
          answer: 'El estudio muestra una relación.',
          why: 'Mostrar una relación — показывать связь.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Нельзя исключить смещение.»',
          answers: ['No se puede descartar un sesgo', 'No se puede descartar un sesgo.', 'No se puede descartar el sesgo', 'No se puede descartar el sesgo.'],
          hint: 'No se puede descartar…',
          why: 'No se puede descartar un sesgo.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>el grupo de control</b>?',
          options: ['контрольная группа', 'эксперимент', 'выборка', 'гипотеза'],
          answer: 0,
          why: 'Grupo de control — контрольная группа.'
        }
      ]
    },
    {
      id: 'economia-c2',
      icon: '📊',
      title: 'Экономика: продвинутый уровень',
      es: 'El lenguaje económico avanzado',
      goal: 'Анализировать экономические процессы и меры правительства.',
      minutes: 18,
      theory: [
        {
          title: 'Процессы и меры',
          html: `<p><b>La inflación</b>, <b>la recesión</b>, <b>la austeridad</b>, <b>el estímulo</b>, <b>el déficit</b>, <b>la deuda pública</b>, <b>el poder adquisitivo</b>.</p>
            <p><b>La economía se desacelera / se contrae / se recupera</b>. Меры: <b>subir/bajar los tipos de interés</b>, <b>reducir el gasto</b>, <b>aumentar los impuestos</b>.</p>`,
          examples: [
            { es: 'La inflación erosiona el poder adquisitivo.', ru: 'Инфляция подрывает покупательную способность.' },
            { es: 'El gobierno aplicó medidas de austeridad.', ru: 'Правительство ввело меры жёсткой экономии.' },
            { es: 'La economía se está desacelerando.', ru: 'Экономика замедляется.' }
          ]
        },
        {
          title: 'Аргументация и последствия',
          html: `<p>Связки: <b>por un lado… por otro</b>, <b>en consecuencia</b>, <b>a largo plazo</b>, <b>a corto plazo</b>, <b>si bien</b>, <b>no obstante</b>.</p>
            <p>Нюансы: <b>la desigualdad</b>, <b>la sostenibilidad</b>, <b>el crecimiento inclusivo</b>, <b>el coste social</b>.</p>`,
          examples: [
            { es: 'A corto plazo, la medida reduce el déficit.', ru: 'В краткосрочной перспективе мера сокращает дефицит.' },
            { es: 'A largo plazo, podría aumentar la desigualdad.', ru: 'В долгосрочной перспективе она может усилить неравенство.' },
            { es: 'No obstante, el coste social es elevado.', ru: 'Тем не менее социальная цена высока.' }
          ]
        }
      ],
      vocab: [
        { es: 'la recesión', ru: 'рецессия', pos: 'сущ., ж. р.' },
        { es: 'la austeridad', ru: 'жёсткая экономия', pos: 'сущ., ж. р.' },
        { es: 'el estímulo', ru: 'стимулирование', pos: 'сущ., м. р.' },
        { es: 'el déficit', ru: 'дефицит', pos: 'сущ., м. р.' },
        { es: 'la deuda pública', ru: 'государственный долг', pos: 'выражение' },
        { es: 'el poder adquisitivo', ru: 'покупательная способность', pos: 'выражение' },
        { es: 'los tipos de interés', ru: 'процентные ставки', pos: 'выражение' },
        { es: 'el gasto público', ru: 'государственные расходы', pos: 'выражение' },
        { es: 'los impuestos', ru: 'налоги', pos: 'сущ., мн.' },
        { es: 'la desigualdad', ru: 'неравенство', pos: 'сущ., ж. р.' },
        { es: 'la sostenibilidad', ru: 'устойчивость', pos: 'сущ., ж. р.' },
        { es: 'el crecimiento inclusivo', ru: 'инклюзивный рост', pos: 'выражение' },
        { es: 'el coste social', ru: 'социальная цена', pos: 'выражение' },
        { es: 'a largo plazo', ru: 'в долгосрочной перспективе', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: La inflación ___ el poder adquisitivo. (erosionar)',
          answers: ['erosiona'],
          hint: '3-е лицо единственного числа.',
          why: 'La inflación erosiona el poder adquisitivo.'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>medidas de austeridad</b>?',
          options: ['стимулирующие меры', 'меры жёсткой экономии', 'налоговая реформа', 'субсидии'],
          answer: 1,
          why: 'Austeridad — сокращение расходов, жёсткая экономия.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: El gobierno ___ reformas económicas. (implementar)',
          answers: ['implementó', 'implementa'],
          hint: 'Прошлое или настоящее.',
          why: 'El gobierno implementó / implementa reformas.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Экономика замедляется.»',
          words: ['La', 'economía', 'se', 'está', 'desacelerando.'],
          answer: 'La economía se está desacelerando.',
          why: 'Estar + gerundio — процесс.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «В долгосрочной перспективе это может усилить неравенство.»',
          answers: ['A largo plazo, podría aumentar la desigualdad', 'A largo plazo, podría aumentar la desigualdad.', 'A largo plazo podría aumentar la desigualdad', 'A largo plazo podría aumentar la desigualdad.'],
          hint: 'A largo plazo + poder + инф.',
          why: 'A largo plazo, podría aumentar la desigualdad.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>el déficit</b>?',
          options: ['профицит', 'дефицит', 'долг', 'налог'],
          answer: 1,
          why: 'El déficit — дефицит; superávit — профицит.'
        }
      ]
    }
  ]
};
