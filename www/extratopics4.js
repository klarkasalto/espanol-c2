/* Уровень C1 — продвинутая грамматика и стиль. */

const EXTRA_TOPICS_4 = {
  C1: [
    {
      id: 'subjuntivo-tiempos',
      icon: '🧭',
      title: 'Все времена subjuntivo',
      es: 'Los tiempos del subjuntivo',
      goal: 'Систематизировать presente, perfecto, imperfecto и pluscuamperfecto de subjuntivo.',
      minutes: 18,
      theory: [
        {
          title: 'Четыре формы',
          html: `<table class="mini-table">
              <tr><th>Время</th><th>Форма</th><th>Пример</th></tr>
              <tr><td>Presente</td><td>hable, coma, viva</td><td>Espero que vengas.</td></tr>
              <tr><td>Perfecto</td><td>haya + participio</td><td>Espero que hayas venido.</td></tr>
              <tr><td>Imperfecto</td><td>hablara / hablase</td><td>Esperaba que vinieras.</td></tr>
              <tr><td>Pluscuamperfecto</td><td>hubiera + participio</td><td>Esperaba que hubieras venido.</td></tr>
            </table>
            <p>Выбор зависит от <b>момента главного глагола</b> и от того, закончилось ли действие.</p>`,
          examples: [
            { es: 'Espero que llegues a tiempo.', ru: 'Надеюсь, ты придёшь вовремя.' },
            { es: 'Espero que hayas llegado bien.', ru: 'Надеюсь, ты добрался хорошо.' },
            { es: 'Esperaba que llegaras antes.', ru: 'Я надеялся, что ты придёшь раньше.' }
          ]
        },
        {
          title: 'Последовательность времён',
          html: `<p>Главный глагол в <b>настоящем/будущем</b> → subjuntivo presente или perfecto:</p>
            <p><i>Quiero que lo hagas. / Quiero que lo hayas hecho antes de las cinco.</i></p>
            <p>Главный глагол в <b>прошлом/condicional</b> → imperfecto или pluscuamperfecto de subjuntivo:</p>
            <p><i>Quería que lo hicieras. / Quería que lo hubieras hecho antes.</i></p>
            <p><b>Como si</b> всегда требует imperfecto/pluscuamperfecto: <i>Habla como si lo supiera.</i></p>`,
          examples: [
            { es: 'No creo que sea tan difícil.', ru: 'Не думаю, что это так сложно.' },
            { es: 'No creía que fuera tan difícil.', ru: 'Я не думал, что это так сложно.' },
            { es: 'Actúa como si no pasara nada.', ru: 'Ведёт себя так, будто ничего не происходит.' }
          ]
        }
      ],
      vocab: [
        { es: 'el subjuntivo presente', ru: 'настоящее субхунтива', pos: 'выражение' },
        { es: 'el subjuntivo perfecto', ru: 'совершенное субхунтива', pos: 'выражение' },
        { es: 'el imperfecto de subjuntivo', ru: 'имперфект субхунтива', pos: 'выражение' },
        { es: 'el pluscuamperfecto de subjuntivo', ru: 'плюсквамперфект субхунтива', pos: 'выражение' },
        { es: 'la secuencia', ru: 'последовательность', pos: 'сущ., ж. р.' },
        { es: 'la anterioridad', ru: 'предшествование', pos: 'сущ., ж. р.' },
        { es: 'la simultaneidad', ru: 'одновременность', pos: 'сущ., ж. р.' },
        { es: 'la posterioridad', ru: 'следование', pos: 'сущ., ж. р.' },
        { es: 'la hipótesis', ru: 'гипотеза', pos: 'сущ., ж. р.' },
        { es: 'el deseo', ru: 'желание', pos: 'сущ., м. р.' },
        { es: 'la duda', ru: 'сомнение', pos: 'сущ., ж. р.' },
        { es: 'como si', ru: 'как будто', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте форму: Espero que ya ___ . (llegar, tú)',
          answers: ['hayas llegado'],
          hint: 'Действие завершено к настоящему.',
          why: 'Espero que ya hayas llegado — надеюсь, ты уже пришёл.'
        },
        {
          type: 'choice',
          prompt: 'Si ___ dinero, viajaría más.',
          options: ['tengo', 'tuviera', 'tenga', 'habría tenido'],
          answer: 1,
          why: 'Si + imperfecto de subjuntivo → condicional: tuviera.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: No creo que ___ justo. (ser)',
          answers: ['sea'],
          hint: 'Сомнение, настоящее время.',
          why: 'No creo que sea justo.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Me habría gustado que ___ . (venir, tú)',
          answers: ['hubieras venido', 'hubieses venido'],
          hint: 'Сожаление о прошлом.',
          why: 'Me habría gustado que hubieras venido.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Надеюсь, ты уже закончил.»',
          words: ['Espero', 'que', 'ya', 'hayas', 'terminado.'],
          answer: 'Espero que ya hayas terminado.',
          why: 'Perfecto de subjuntivo для завершённого действия.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я не думал, что ты придёшь.»',
          answers: ['No creía que vinieras', 'No creía que vinieras.', 'No pensaba que vinieras', 'No pensaba que vinieras.'],
          hint: 'Прошлое + imperfecto de subjuntivo.',
          why: 'No creía / pensaba que vinieras.'
        }
      ]
    },
    {
      id: 'concordancia-tiempos',
      icon: '⛓️',
      title: 'Согласование времён',
      es: 'La concordancia temporal',
      goal: 'Согласовывать главное и придаточное предложение во времени.',
      minutes: 17,
      theory: [
        {
          title: 'Настоящее и прошлое',
          html: `<p>Если главный глагол в <b>настоящем</b>, придаточное может относиться к настоящему, прошлому или будущему:</p>
            <p><i>Creo que viene / ha venido / vendrá.</i></p>
            <p>В subjuntivo: <i>Espero que venga / haya venido / venga mañana.</i></p>
            <p>Если главный глагол в <b>прошлом</b>, настоящее и будущее сдвигаются в прошлое: <i>Esperaba que viniera / hubiera venido.</i></p>`,
          examples: [
            { es: 'Creo que está en casa.', ru: 'Думаю, он дома.' },
            { es: 'Creía que estaba en casa.', ru: 'Я думал, он дома.' },
            { es: 'Esperaba que hubiera llegado.', ru: 'Я надеялся, что он уже пришёл.' }
          ]
        },
        {
          title: 'Модальные глаголы и condicional',
          html: `<p><b>Puede que</b> + subjuntivo: <i>Puede que venga.</i> <b>Podía / podía haber</b> меняет время.</p>
            <p>После <b>condicional</b> обычно imperfecto de subjuntivo: <i>Sería mejor que lo hicieras.</i></p>
            <p>После <b>imperativo</b> — presente de subjuntivo: <i>Hazlo antes de que llegue.</i></p>`,
          examples: [
            { es: 'Sería mejor que lo pensaras.', ru: 'Было бы лучше, если бы ты это обдумал.' },
            { es: 'Hazlo antes de que llegue.', ru: 'Сделай это до его прихода.' },
            { es: 'Puede que ya se haya ido.', ru: 'Возможно, он уже ушёл.' }
          ]
        }
      ],
      vocab: [
        { es: 'la concordancia temporal', ru: 'согласование времён', pos: 'выражение' },
        { es: 'la oración principal', ru: 'главное предложение', pos: 'выражение' },
        { es: 'la oración subordinada', ru: 'придаточное предложение', pos: 'выражение' },
        { es: 'la anterioridad', ru: 'предшествование', pos: 'сущ., ж. р.' },
        { es: 'la simultaneidad', ru: 'одновременность', pos: 'сущ., ж. р.' },
        { es: 'la posterioridad', ru: 'следование', pos: 'сущ., ж. р.' },
        { es: 'el condicional', ru: 'условное наклонение', pos: 'сущ., м. р.' },
        { es: 'el imperativo', ru: 'повелительное наклонение', pos: 'сущ., м. р.' },
        { es: 'puede que', ru: 'возможно, что', pos: 'выражение' },
        { es: 'sería mejor que', ru: 'было бы лучше, чтобы', pos: 'выражение' },
        { es: 'antes de que', ru: 'до того как', pos: 'союз' },
        { es: 'después de que', ru: 'после того как', pos: 'союз' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'No creo que ___ ahora.',
          options: ['viene', 'venga', 'vendría', 'vino'],
          answer: 1,
          why: 'Главный глагол в настоящем, сомнение → venga.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: No creía que ___ verdad. (ser)',
          answers: ['fuera', 'fuese'],
          hint: 'Прошлое → imperfecto de subjuntivo.',
          why: 'No creía que fuera verdad.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Espero que ya ___ . (llegar, él)',
          answers: ['haya llegado'],
          hint: 'Завершённое действие к настоящему.',
          why: 'Espero que ya haya llegado.'
        },
        {
          type: 'choice',
          prompt: 'Esperaba que ___ antes.',
          options: ['llegue', 'llegara', 'haya llegado', 'llegará'],
          answer: 1,
          why: 'Esperaba (прошлое) → llegara.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Я сомневался, что это правда.»',
          words: ['Dudaba', 'que', 'fuera', 'verdad.'],
          answer: 'Dudaba que fuera verdad.',
          why: 'Dudar в прошлом → fuera.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я не думал, что ты придёшь.»',
          answers: ['No creía que vinieras', 'No creía que vinieras.', 'No pensaba que vinieras', 'No pensaba que vinieras.'],
          hint: 'No creía + imperfecto de subjuntivo.',
          why: 'No creía que vinieras.'
        }
      ]
    },
    {
      id: 'perifrasis-avanzadas',
      icon: '♾️',
      title: 'Перифразы: длительность и нюансы',
      es: 'Perífrasis verbales avanzadas',
      goal: 'Выражать длительность, начало, прерывание и повторение действия.',
      minutes: 17,
      theory: [
        {
          title: 'Длительность и процесс',
          html: `<ul>
              <li><b>seguir + gerundio</b> — продолжать: <i>Sigue trabajando.</i></li>
              <li><b>llevar + время + gerundio</b> — делать уже сколько-то: <i>Llevo dos horas esperando.</i></li>
              <li><b>ir + gerundio</b> — постепенно: <i>Va mejorando.</i></li>
              <li><b>estar + gerundio</b> — прямо сейчас: <i>Está lloviendo.</i></li>
            </ul>`,
          examples: [
            { es: 'Llevo tres años viviendo aquí.', ru: 'Я живу здесь уже три года.' },
            { es: 'La situación va mejorando.', ru: 'Ситуация постепенно улучшается.' },
            { es: 'Sigue insistiendo en su idea.', ru: 'Он продолжает настаивать на своей идее.' }
          ]
        },
        {
          title: 'Начало, конец, повтор',
          html: `<ul>
              <li><b>ponerse a</b> + инф. — начать: <i>Se puso a llorar.</i></li>
              <li><b>acabar de</b> + инф. — только что: <i>Acaba de salir.</i></li>
              <li><b>estar a punto de</b> + инф. — вот-вот: <i>Está a punto de empezar.</i></li>
              <li><b>dejar de</b> + инф. — перестать: <i>Dejó de fumar.</i></li>
              <li><b>volver a</b> + инф. — снова: <i>Volvió a llamar.</i></li>
              <li><b>terminar por</b> + инф. — в итоге сделать: <i>Terminó por aceptar.</i></li>
            </ul>`,
          examples: [
            { es: 'Se puso a estudiar a las ocho.', ru: 'Он начал заниматься в восемь.' },
            { es: 'Está a punto de terminar.', ru: 'Он вот-вот закончит.' },
            { es: 'Terminé por aceptar la oferta.', ru: 'В итоге я принял предложение.' }
          ]
        }
      ],
      vocab: [
        { es: 'seguir + gerundio', ru: 'продолжать делать', pos: 'конструкция' },
        { es: 'llevar + tiempo + gerundio', ru: 'делать уже сколько-то', pos: 'конструкция' },
        { es: 'ir + gerundio', ru: 'постепенно делать', pos: 'конструкция' },
        { es: 'estar a punto de', ru: 'вот-вот сделать', pos: 'конструкция' },
        { es: 'acabar de', ru: 'только что сделать', pos: 'конструкция' },
        { es: 'dejar de', ru: 'перестать делать', pos: 'конструкция' },
        { es: 'volver a', ru: 'снова делать', pos: 'конструкция' },
        { es: 'terminar por', ru: 'в итоге сделать', pos: 'конструкция' },
        { es: 'ponerse a', ru: 'начать делать', pos: 'конструкция' },
        { es: 'el gerundio', ru: 'герундий', pos: 'сущ., м. р.' },
        { es: 'la duración', ru: 'длительность', pos: 'сущ., ж. р.' },
        { es: 'la inminencia', ru: 'близость действия', pos: 'сущ., ж. р.' },
        { es: 'la interrupción', ru: 'прерывание', pos: 'сущ., ж. р.' },
        { es: 'la repetición', ru: 'повторение', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте герундий: Llevo dos horas ___ . (estudiar)',
          answers: ['estudiando'],
          hint: 'Llevar + время + gerundio.',
          why: 'Llevo dos horas estudiando.'
        },
        {
          type: 'choice',
          prompt: 'Sigue ___ aunque está cansado.',
          options: ['trabaja', 'trabajando', 'trabajar', 'trabajó'],
          answer: 1,
          why: 'Seguir + gerundio: sigue trabajando.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте глагол: Está a punto de ___ . (salir)',
          answers: ['salir'],
          hint: 'После estar a punto de — инфинитив.',
          why: 'Está a punto de salir.'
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
          prompt: 'Соберите предложение «Мы живём здесь уже годы.»',
          words: ['Llevamos', 'años', 'viviendo', 'aquí.'],
          answer: 'Llevamos años viviendo aquí.',
          why: 'Llevar + период + gerundio.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Я перестал курить.»',
          answers: ['Dejé de fumar', 'Dejé de fumar.', 'He dejado de fumar', 'He dejado de fumar.'],
          hint: 'Dejar de + инфинитив.',
          why: 'Dejé / he dejado de fumar.'
        }
      ]
    },
    {
      id: 'pasiva-avanzada',
      icon: '🏛️',
      title: 'Пассив и безличные конструкции',
      es: 'La pasiva avanzada',
      goal: 'Различать ser/estar + participio, pasiva refleja и impersonal se.',
      minutes: 18,
      theory: [
        {
          title: 'Ser, estar и se',
          html: `<table class="mini-table">
              <tr><th>Конструкция</th><th>Смысл</th><th>Пример</th></tr>
              <tr><td>ser + participio</td><td>действие</td><td>La ley fue aprobada.</td></tr>
              <tr><td>estar + participio</td><td>результат/состояние</td><td>La puerta está cerrada.</td></tr>
              <tr><td>se pasiva refleja</td><td>действие без агента</td><td>Se venden pisos.</td></tr>
              <tr><td>se impersonal</td><td>безличное действие</td><td>Se dice que…</td></tr>
            </table>
            <p>В пассиве агент вводится через <b>por</b>: <i>La novela fue escrita por Cervantes.</i></p>`,
          examples: [
            { es: 'El informe fue publicado ayer.', ru: 'Отчёт был опубликован вчера.' },
            { es: 'El informe está publicado.', ru: 'Отчёт опубликован (состояние).' },
            { es: 'Se rumorea que habrá cambios.', ru: 'Ходят слухи, что будут изменения.' }
          ]
        },
        {
          title: 'Безличность и формальный стиль',
          html: `<p><b>Se dice / se sabe / se considera / se espera</b> — типичные безличные обороты в прессе и науке.</p>
            <p><b>Se + глагол 3-го лица</b> согласуется с объектом в pasiva refleja: <i>Se aprobaron las leyes.</i> В impersonal — всегда единственное число: <i>Se aprobó las leyes</i> (разговорно) / нормативно <i>se aprobaron</i>.</p>
            <p><b>Uno / una</b> — обобщённое «ты/человек»: <i>Uno nunca sabe.</i></p>`,
          examples: [
            { es: 'Se espera una decisión mañana.', ru: 'Ожидается решение завтра.' },
            { es: 'Se considera un experto.', ru: 'Его считают экспертом.' },
            { es: 'Uno nunca sabe qué pasará.', ru: 'Никогда не знаешь, что случится.' }
          ]
        }
      ],
      vocab: [
        { es: 'la pasiva', ru: 'пассив', pos: 'сущ., ж. р.' },
        { es: 'la pasiva refleja', ru: 'пассив с se', pos: 'выражение' },
        { es: 'el impersonal', ru: 'безличная конструкция', pos: 'сущ., м. р.' },
        { es: 'el agente', ru: 'агент действия', pos: 'сущ., м. р.' },
        { es: 'el complemento agente', ru: 'дополнение-агент', pos: 'выражение' },
        { es: 'la voz activa', ru: 'активный залог', pos: 'выражение' },
        { es: 'la voz pasiva', ru: 'пассивный залог', pos: 'выражение' },
        { es: 'se dice', ru: 'говорят', pos: 'выражение' },
        { es: 'se rumorea', ru: 'ходят слухи', pos: 'выражение' },
        { es: 'se considera', ru: 'считается', pos: 'выражение' },
        { es: 'se espera', ru: 'ожидается', pos: 'выражение' },
        { es: 'el participio', ru: 'причастие', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'La ley ___ aprobada por el parlamento.',
          options: ['fue', 'estaba', 'se', 'era'],
          answer: 0,
          why: 'Пассив с действием: fue aprobada.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Se ___ que habrá cambios. (decir)',
          answers: ['dice'],
          hint: 'Безличное se + 3-е лицо.',
          why: 'Se dice que habrá cambios.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте причастие: Los datos ___ publicados ayer. (ser + publicar)',
          answers: ['fueron'],
          hint: 'Множественное число, прошлое.',
          why: 'Los datos fueron publicados ayer.'
        },
        {
          type: 'choice',
          prompt: 'Aquí se ___ español.',
          options: ['habla', 'hablan', 'hablar', 'hablado'],
          answer: 0,
          why: 'Impersonal se: se habla español.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Ходят слухи, что будут изменения.»',
          words: ['Se', 'rumorea', 'que', 'habrá', 'cambios.'],
          answer: 'Se rumorea que habrá cambios.',
          why: 'Se rumorea — безличный оборот.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Было решено отложить встречу.»',
          answers: ['Se decidió aplazar la reunión', 'Se decidió aplazar la reunión.', 'Se decidió posponer la reunión', 'Se decidió posponer la reunión.'],
          hint: 'Se + decidir в indefinido.',
          why: 'Se decidió aplazar / posponer la reunión.'
        }
      ]
    },
    {
      id: 'relativas-avanzadas',
      icon: '🔗',
      title: 'Сложные относительные предложения',
      es: 'Las relativas avanzadas',
      goal: 'Использовать cuyo, el cual, lo que и объяснительные придаточные.',
      minutes: 17,
      theory: [
        {
          title: 'Cuyo и el cual',
          html: `<p><b>Cuyo / cuya / cuyos / cuyas</b> — «чей»: форма согласуется с <b>предметом обладания</b>, а не с владельцем. <i>El autor cuyas obras leemos…</i></p>
            <p><b>El cual / la cual / los cuales / las cuales</b> — книжный вариант «который», особенно после предлогов: <i>La razón por la cual lo hizo…</i></p>`,
          examples: [
            { es: 'El escritor cuyas novelas leo es colombiano.', ru: 'Писатель, чьи романы я читаю, колумбиец.' },
            { es: 'La razón por la cual se fue no está clara.', ru: 'Причина, по которой он ушёл, неясна.' },
            { es: 'Los participantes, entre los cuales estaba Ana, protestaron.', ru: 'Участники, среди которых была Ана, протестовали.' }
          ]
        },
        {
          title: 'Lo que и объяснительные',
          html: `<p><b>Lo que</b> — «то, что»: <i>No entiendo lo que dices.</i> <b>Lo cual</b> — «что» для комментария ко всей фразе: <i>Llegó tarde, lo cual molestó a todos.</i></p>
            <p><b>Explicativas</b> выделяются запятыми и дают дополнительную информацию; <b>especificativas</b> уточняют без запятых.</p>`,
          examples: [
            { es: 'No entiendo lo que dices.', ru: 'Я не понимаю, что ты говоришь.' },
            { es: 'Llegó tarde, lo cual molestó a todos.', ru: 'Он опоздал, что всех разозлило.' },
            { es: 'Los alumnos que estudiaron aprobaron.', ru: 'Те ученики, которые учились, сдали.' }
          ]
        }
      ],
      vocab: [
        { es: 'la oración relativa', ru: 'относительное предложение', pos: 'выражение' },
        { es: 'el antecedente', ru: 'антецедент', pos: 'сущ., м. р.' },
        { es: 'explicativa', ru: 'объяснительная', pos: 'прил.' },
        { es: 'especificativa', ru: 'уточняющая', pos: 'прил.' },
        { es: 'cuyo', ru: 'чей', pos: 'относит.' },
        { es: 'el cual', ru: 'который (книжн.)', pos: 'относит.' },
        { es: 'lo que', ru: 'то, что', pos: 'относит.' },
        { es: 'lo cual', ru: 'что (о фразе)', pos: 'относит.' },
        { es: 'por la cual', ru: 'по которой', pos: 'выражение' },
        { es: 'entre los cuales', ru: 'среди которых', pos: 'выражение' },
        { es: 'el inciso', ru: 'вставка, оборот', pos: 'сущ., м. р.' },
        { es: 'la coma', ru: 'запятая', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте местоимение: El proyecto, ___ costó mucho, salió bien.',
          answers: ['que'],
          hint: 'Основное относительное.',
          why: 'El proyecto, que costó mucho…'
        },
        {
          type: 'choice',
          prompt: 'La razón ___ lo hizo no está clara.',
          options: ['por la que', 'cuyo', 'lo que', 'quien'],
          answer: 0,
          why: 'La razón por la que / por la cual — причина, по которой.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: El autor ___ obras leemos es famoso.',
          answers: ['cuyas'],
          hint: 'Obras — женский род, мн. ч.',
          why: 'Cuyas obras — чьи произведения.'
        },
        {
          type: 'choice',
          prompt: 'No entiendo ___ dices.',
          options: ['lo que', 'cuyo', 'el cual', 'quien'],
          answer: 0,
          why: 'Lo que dices — то, что ты говоришь.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Город, в котором я живу, приморский.»',
          words: ['La', 'ciudad', 'en', 'la', 'que', 'vivo', 'es', 'costera.'],
          answer: 'La ciudad en la que vivo es costera.',
          why: 'En la que — в котором (для места).'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Человек, с которым я работал, уехал.»',
          answers: ['El hombre con quien trabajé se fue', 'El hombre con quien trabajé se fue.', 'El hombre con el que trabajé se fue', 'El hombre con el que trabajé se fue.'],
          hint: 'con quien / con el que.',
          why: 'El hombre con quien / con el que trabajé se fue.'
        }
      ]
    },
    {
      id: 'discurso-indirecto-avanzado',
      icon: '🗣️',
      title: 'Косвенная речь: продвинутый уровень',
      es: 'El discurso indirecto avanzado',
      goal: 'Передавать чужие слова с изменением времён, модальности и указателей.',
      minutes: 18,
      theory: [
        {
          title: 'Сдвиг времён и модальности',
          html: `<table class="mini-table">
              <tr><th>Прямая речь</th><th>Косвенная</th></tr>
              <tr><td>«Lo haré»</td><td>Dijo que lo haría.</td></tr>
              <tr><td>«Puedo»</td><td>Dijo que podía.</td></tr>
              <tr><td>«Debes»</td><td>Dijo que debía / tenía que.</td></tr>
              <tr><td>«He visto»</td><td>Dijo que había visto.</td></tr>
            </table>
            <p>Меняются <b>местоимения</b>, <b>время</b>, <b>место</b> и <b>указатели</b>: hoy → aquel día, mañana → al día siguiente, aquí → allí.</p>`,
          examples: [
            { es: 'Dijo que lo haría al día siguiente.', ru: 'Он сказал, что сделает это на следующий день.' },
            { es: 'Aseguró que no había visto nada.', ru: 'Он утверждал, что ничего не видел.' },
            { es: 'Me advirtió que tuviera cuidado.', ru: 'Он предупредил меня, чтобы я был осторожен.' }
          ]
        },
        {
          title: 'Вопросы, просьбы, советы',
          html: `<p><b>Preguntó si</b> + imperfecto — общий вопрос. <b>Preguntó qué/dónde/cómo</b> — специальный.</p>
            <p><b>Me pidió / ordenó / aconsejó que</b> + imperfecto de subjuntivo: <i>Me pidió que esperara.</i></p>
            <p><b>Negó que</b> + subjuntivo: <i>Negó que fuera culpa suya.</i></p>`,
          examples: [
            { es: 'Me preguntó si podía ayudarle.', ru: 'Он спросил, могу ли я ему помочь.' },
            { es: 'Me pidió que esperara un momento.', ru: 'Он попросил меня подождать немного.' },
            { es: 'Negó que fuera culpa suya.', ru: 'Он отрицал, что это его вина.' }
          ]
        }
      ],
      vocab: [
        { es: 'advertir', ru: 'предупреждать', pos: 'глагол' },
        { es: 'asegurar', ru: 'утверждать', pos: 'глагол' },
        { es: 'afirmar', ru: 'заявлять', pos: 'глагол' },
        { es: 'negar', ru: 'отрицать', pos: 'глагол' },
        { es: 'insistir', ru: 'настаивать', pos: 'глагол' },
        { es: 'sugerir', ru: 'предлагать', pos: 'глагол' },
        { es: 'ordenar', ru: 'приказывать', pos: 'глагол' },
        { es: 'el discurso indirecto', ru: 'косвенная речь', pos: 'выражение' },
        { es: 'el cambio de tiempo', ru: 'сдвиг времени', pos: 'выражение' },
        { es: 'el demostrativo', ru: 'указательное местоимение', pos: 'сущ., м. р.' },
        { es: 'al día siguiente', ru: 'на следующий день', pos: 'выражение' },
        { es: 'el día anterior', ru: 'накануне', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Dijo: «Lo haré mañana». → Dijo que lo ___ al día siguiente.',
          options: ['haría', 'hará', 'hace', 'hizo'],
          answer: 0,
          why: 'Futuro → condicional: haría.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Me advirtió que ___ cuidado. (tener, yo)',
          answers: ['tuviera', 'tuviese'],
          hint: 'Advertir que + imperfecto de subjuntivo.',
          why: 'Me advirtió que tuviera cuidado.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Me preguntó si ___ ayudarle. (poder, yo)',
          answers: ['podía', 'podría'],
          hint: 'Косвенная речь в прошлом.',
          why: 'Me preguntó si podía / podría ayudarle.'
        },
        {
          type: 'choice',
          prompt: 'Как передать «aquí» в косвенной речи о прошлом?',
          options: ['aquí', 'allí', 'ahora', 'mañana'],
          answer: 1,
          why: 'Aquí → allí.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Он утверждал, что ничего не видел.»',
          words: ['Aseguró', 'que', 'no', 'había', 'visto', 'nada.'],
          answer: 'Aseguró que no había visto nada.',
          why: 'Perfecto → pluscuamperfecto: había visto.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Он попросил, чтобы я подождал.»',
          answers: ['Me pidió que esperara', 'Me pidió que esperara.', 'Me pidió que esperase', 'Me pidió que esperase.'],
          hint: 'Pedir que + imperfecto de subjuntivo.',
          why: 'Me pidió que esperara / esperase.'
        }
      ]
    },
    {
      id: 'conectores-avanzados',
      icon: '🌉',
      title: 'Продвинутые связки',
      es: 'Los conectores avanzados',
      goal: 'Связывать аргументы в связный текст и точно выражать отношения.',
      minutes: 17,
      theory: [
        {
          title: 'Контраст, причина, следствие',
          html: `<ul>
              <li>контраст: <b>sin embargo</b>, <b>no obstante</b>, <b>por el contrario</b>, <b>si bien</b>;</li>
              <li>причина: <b>dado que</b>, <b>puesto que</b>, <b>ya que</b>;</li>
              <li>следствие: <b>por consiguiente</b>, <b>de ahí que</b> + subjuntivo, <b>así pues</b>;</li>
              <li>добавление: <b>asimismo</b>, <b>a su vez</b>, <b>por añadidura</b>;</li>
              <li>итог: <b>en definitiva</b>, <b>al fin y al cabo</b>, <b>en suma</b>.</li>
            </ul>`,
          examples: [
            { es: 'No había pruebas; no obstante, lo condenaron.', ru: 'Доказательств не было; тем не менее его осудили.' },
            { es: 'Dado que llovía, cancelamos la excursión.', ru: 'Поскольку шёл дождь, мы отменили экскурсию.' },
            { es: 'De ahí que sea tan importante actuar ahora.', ru: 'Отсюда и важность действовать сейчас.' }
          ]
        },
        {
          title: 'Пунктуация и стиль',
          html: `<p>Вводные связки выделяются запятой: <i>Sin embargo, la decisión…</i> <b>De ahí que</b> требует subjuntivo: <i>De ahí que no viniera.</i></p>
            <p><b>En tanto que</b> — «в то время как / в качестве»; <b>a fin de que</b> — «чтобы» + subjuntivo; <b>con objeto de</b> — «с целью» + инфинитив.</p>`,
          examples: [
            { es: 'En tanto que director, tiene responsabilidad.', ru: 'Как директор, он несёт ответственность.' },
            { es: 'A fin de que todos entiendan, lo explicaré otra vez.', ru: 'Чтобы все поняли, объясню ещё раз.' },
            { es: 'En suma, la propuesta es viable.', ru: 'В итоге предложение жизнеспособно.' }
          ]
        }
      ],
      vocab: [
        { es: 'sin embargo', ru: 'однако', pos: 'связка' },
        { es: 'no obstante', ru: 'тем не менее', pos: 'связка' },
        { es: 'por el contrario', ru: 'напротив', pos: 'связка' },
        { es: 'si bien', ru: 'хотя', pos: 'связка' },
        { es: 'dado que', ru: 'поскольку', pos: 'связка' },
        { es: 'puesto que', ru: 'так как', pos: 'связка' },
        { es: 'por consiguiente', ru: 'следовательно', pos: 'связка' },
        { es: 'de ahí que', ru: 'отсюда следует, что', pos: 'связка' },
        { es: 'asimismo', ru: 'равным образом', pos: 'связка' },
        { es: 'en tanto que', ru: 'в то время как; в качестве', pos: 'связка' },
        { es: 'a fin de que', ru: 'с тем чтобы', pos: 'связка' },
        { es: 'en suma', ru: 'в итоге', pos: 'связка' },
        { es: 'la cohesión', ru: 'связность', pos: 'сущ., ж. р.' },
        { es: 'el conector', ru: 'связка', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте связку: ___ llovía, salimos. (хотя)',
          answers: ['Aunque', 'Si bien'],
          hint: 'Уступка.',
          why: 'Aunque / si bien llovía, salimos.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>por consiguiente</b>?',
          options: ['однако', 'следовательно', 'например', 'напротив'],
          answer: 1,
          why: 'Por consiguiente — следовательно.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте связку: ___ que no había pruebas, lo absolvieron.',
          answers: ['Dado', 'Puesto'],
          hint: '«Поскольку».',
          why: 'Dado / puesto que no había pruebas…'
        },
        {
          type: 'choice',
          prompt: 'После <b>a fin de que</b> нужен…',
          options: ['indicativo', 'subjuntivo', 'инфинитив', 'gerundio'],
          answer: 1,
          why: 'A fin de que + subjuntivo: a fin de que todos entiendan.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Тем не менее решение было спорным.»',
          words: ['No', 'obstante,', 'la', 'decisión', 'fue', 'controvertida.'],
          answer: 'No obstante, la decisión fue controvertida.',
          why: 'No obstante — «тем не менее».'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Тем не менее я согласен.»',
          answers: ['No obstante, estoy de acuerdo', 'No obstante, estoy de acuerdo.', 'Sin embargo, estoy de acuerdo', 'Sin embargo, estoy de acuerdo.'],
          hint: 'No obstante / sin embargo.',
          why: 'No obstante / sin embargo, estoy de acuerdo.'
        }
      ]
    },
    {
      id: 'valores-de-se',
      icon: '🔁',
      title: 'Все значения se',
      es: 'Los valores de se',
      goal: 'Различать возвратное, взаимное, пассивное и безличное se.',
      minutes: 18,
      theory: [
        {
          title: 'Шесть функций',
          html: `<ul>
              <li><b>возвратное</b>: <i>Se lava.</i> — он моется;</li>
              <li><b>взаимное</b>: <i>Se ayudan.</i> — они помогают друг другу;</li>
              <li><b>пассивное</b>: <i>Se venden pisos.</i> — продаются квартиры;</li>
              <li><b>безличное</b>: <i>Se dice que…</i> — говорят, что…;</li>
              <li><b>часть глагола</b>: <i>Se arrepiente.</i> — он раскаивается;</li>
              <li><b>этическое/дативное</b>: <i>Se le olvidó.</i> — он забыл.</li>
            </ul>`,
          examples: [
            { es: 'Se lava las manos.', ru: 'Он моет руки.' },
            { es: 'Se ayudan mutuamente.', ru: 'Они помогают друг другу.' },
            { es: 'Se venden pisos.', ru: 'Продаются квартиры.' }
          ]
        },
        {
          title: 'Пассив или безличное?',
          html: `<p>В <b>pasiva refleja</b> глагол согласуется с предметом: <i>Se vende un piso / Se venden pisos.</i></p>
            <p>В <b>impersonal se</b> объекта-подлежащего нет, глагол в 3-м лице единственного числа: <i>Se habla español. Se come bien.</i></p>
            <p>С людьми и предлогом <b>a</b> — безличное: <i>Se busca a los responsables.</i></p>`,
          examples: [
            { es: 'Se alquila una habitación.', ru: 'Сдаётся комната.' },
            { es: 'Se alquilan habitaciones.', ru: 'Сдаются комнаты.' },
            { es: 'Se busca a los culpables.', ru: 'Ищут виновных.' }
          ]
        }
      ],
      vocab: [
        { es: 'el reflexivo', ru: 'возвратное', pos: 'сущ., м. р.' },
        { es: 'el recíproco', ru: 'взаимное', pos: 'сущ., м. р.' },
        { es: 'el pasivo', ru: 'пассивное', pos: 'сущ., м. р.' },
        { es: 'el impersonal', ru: 'безличное', pos: 'сущ., м. р.' },
        { es: 'el pronominal', ru: 'местоименный глагол', pos: 'сущ., м. р.' },
        { es: 'el dativo ético', ru: 'этический датив', pos: 'выражение' },
        { es: 'la pasiva refleja', ru: 'пассив с se', pos: 'выражение' },
        { es: 'mutuamente', ru: 'взаимно', pos: 'наречие' },
        { es: 'el valor', ru: 'значение', pos: 'сущ., м. р.' },
        { es: 'la función', ru: 'функция', pos: 'сущ., ж. р.' },
        { es: 'se vende', ru: 'продаётся', pos: 'выражение' },
        { es: 'se busca', ru: 'ищут / ищется', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Se ___ pisos en el centro.',
          options: ['vende', 'venden', 'vender', 'vendido'],
          answer: 1,
          why: 'Pasiva refleja: se venden pisos (согласование с pisos).'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Se ___ francés aquí. (hablar)',
          answers: ['habla'],
          hint: 'Impersonal se.',
          why: 'Se habla francés aquí.'
        },
        {
          type: 'choice',
          prompt: 'Какое значение у <b>se ayudan</b>?',
          options: ['возвратное', 'взаимное', 'пассивное', 'безличное'],
          answer: 1,
          why: 'Se ayudan — они помогают друг другу.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: A Juan se le ___ las llaves. (perder)',
          answers: ['perdieron'],
          hint: 'Множественное число: las llaves.',
          why: 'Se le perdieron las llaves — он потерял ключи.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Они помогают друг другу.»',
          words: ['Se', 'ayudan', 'mutuamente.'],
          answer: 'Se ayudan mutuamente.',
          why: 'Взаимное se + mutuamente.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Здесь продают книги.»',
          answers: ['Aquí se venden libros', 'Aquí se venden libros.', 'Se venden libros aquí', 'Se venden libros aquí.'],
          hint: 'Pasiva refleja с множественным объектом.',
          why: 'Aquí se venden libros.'
        }
      ]
    },
    {
      id: 'ser-estar-avanzado',
      icon: '🎭',
      title: 'Ser и estar: тонкие различия',
      es: 'Ser y estar: matices',
      goal: 'Понять, как прилагательные меняют смысл с ser и estar.',
      minutes: 17,
      theory: [
        {
          title: 'Прилагательные с двумя смыслами',
          html: `<table class="mini-table">
              <tr><th>Прилагательное</th><th>с ser</th><th>с estar</th></tr>
              <tr><td>listo</td><td>умный</td><td>готовый</td></tr>
              <tr><td>vivo</td><td>сообразительный</td><td>живой</td></tr>
              <tr><td>seguro</td><td>безопасный / надёжный</td><td>уверенный</td></tr>
              <tr><td>rico</td><td>богатый</td><td>вкусный</td></tr>
              <tr><td>aburrido</td><td>скучный</td><td>скучающий</td></tr>
              <tr><td>interesado</td><td>корыстный</td><td>заинтересованный</td></tr>
              <tr><td>despierto</td><td>смышлёный</td><td>проснувшийся</td></tr>
            </table>`,
          examples: [
            { es: 'Es una persona muy lista.', ru: 'Он очень умный человек.' },
            { es: '¿Estás listo para salir?', ru: 'Ты готов выйти?' },
            { es: 'El café está muy rico.', ru: 'Кофе очень вкусный.' }
          ]
        },
        {
          title: 'Кратковременность и оценка',
          html: `<p><b>Estar</b> часто подчёркивает временное состояние или результат: <i>La fruta está verde.</i> — фрукт незрелый. <b>Ser</b> — характеристику: <i>Es una fruta verde.</i> — это зелёный фрукт (сорт/цвет).</p>
            <p><b>Estar + participio</b> — результат: <i>La puerta está cerrada.</i> <b>Ser + participio</b> — действие: <i>La puerta fue cerrada.</i></p>`,
          examples: [
            { es: 'La uva está verde.', ru: 'Виноград незрелый.' },
            { es: 'Es una uva verde.', ru: 'Это зелёный виноград.' },
            { es: 'El tribunal está reunido.', ru: 'Суд собрался (сейчас).' }
          ]
        }
      ],
      vocab: [
        { es: 'listo', ru: 'умный / готовый', pos: 'прил.' },
        { es: 'vivo', ru: 'сообразительный / живой', pos: 'прил.' },
        { es: 'seguro', ru: 'надёжный / уверенный', pos: 'прил.' },
        { es: 'rico', ru: 'богатый / вкусный', pos: 'прил.' },
        { es: 'aburrido', ru: 'скучный / скучающий', pos: 'прил.' },
        { es: 'interesado', ru: 'корыстный / заинтересованный', pos: 'прил.' },
        { es: 'despierto', ru: 'смышлёный / проснувшийся', pos: 'прил.' },
        { es: 'verde', ru: 'зелёный / незрелый', pos: 'прил.' },
        { es: 'maduro', ru: 'зрелый', pos: 'прил.' },
        { es: 'grave', ru: 'серьёзный / тяжёлый', pos: 'прил.' },
        { es: 'orgulloso', ru: 'гордый', pos: 'прил.' },
        { es: 'celoso', ru: 'ревнивый', pos: 'прил.' },
        { es: 'el matiz', ru: 'оттенок значения', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Juan es muy ___ : siempre encuentra soluciones.',
          options: ['listo', 'preparado', 'cerrado', 'aburrido'],
          answer: 0,
          why: 'Ser listo — быть умным.'
        },
        {
          type: 'choice',
          prompt: '¿___ listo para salir?',
          options: ['Eres', 'Estás', 'Tienes', 'Está'],
          answer: 1,
          why: 'Estar listo — быть готовым.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: La fruta está ___ . (спелая)',
          answers: ['madura'],
          hint: 'Женский род.',
          why: 'La fruta está madura — фрукт спелый.'
        },
        {
          type: 'choice',
          prompt: 'El café ___ muy rico.',
          options: ['es', 'está', 'son', 'están'],
          answer: 1,
          why: 'Вкус — временное качество → está rico.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Я уверен, что он придёт.»',
          words: ['Estoy', 'seguro', 'de', 'que', 'vendrá.'],
          answer: 'Estoy seguro de que vendrá.',
          why: 'Estar seguro de que — быть уверенным.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Он умный, но сейчас не готов.»',
          answers: ['Es listo, pero no está listo', 'Es listo, pero no está listo.', 'Es inteligente, pero no está listo', 'Es inteligente, pero no está listo.'],
          hint: 'ser listo / estar listo.',
          why: 'Es listo, pero no está listo.'
        }
      ]
    },
    {
      id: 'preposiciones-avanzadas',
      icon: '🧩',
      title: 'Предлоги и устойчивые сочетания',
      es: 'Preposiciones avanzadas',
      goal: 'Запомнить предложное управление глаголов и книжные обороты.',
      minutes: 17,
      theory: [
        {
          title: 'Глагол + предлог',
          html: `<ul>
              <li><b>insistir en</b>, <b>incurrir en</b>, <b>reparar en</b>;</li>
              <li><b>prescindir de</b>, <b>constar de</b>, <b>depender de</b>;</li>
              <li><b>contar con</b>, <b>cumplir con</b>;</li>
              <li><b>atenerse a</b>, <b>hacer caso a</b>;</li>
              <li><b>oler a</b>, <b>saber a</b> — пахнуть/быть на вкус.</li>
            </ul>`,
          examples: [
            { es: 'Insistió en pagar la cuenta.', ru: 'Он настоял на том, чтобы оплатить счёт.' },
            { es: 'El curso consta de seis módulos.', ru: 'Курс состоит из шести модулей.' },
            { es: 'Huele a café recién hecho.', ru: 'Пахнет свежесваренным кофе.' }
          ]
        },
        {
          title: 'Книжные предложные обороты',
          html: `<ul>
              <li><b>a pesar de</b> — несмотря на;</li>
              <li><b>en cuanto a</b> — что касается;</li>
              <li><b>con respecto a</b> / <b>en relación con</b> — относительно;</li>
              <li><b>a través de</b> — через;</li>
              <li><b>por medio de</b> — посредством;</li>
              <li><b>de acuerdo con</b> — согласно.</li>
            </ul>`,
          examples: [
            { es: 'A pesar de la lluvia, salimos.', ru: 'Несмотря на дождь, мы вышли.' },
            { es: 'En cuanto a mí, prefiero esperar.', ru: 'Что касается меня, я предпочитаю подождать.' },
            { es: 'De acuerdo con el informe, la situación mejora.', ru: 'Согласно отчёту, ситуация улучшается.' }
          ]
        }
      ],
      vocab: [
        { es: 'insistir en', ru: 'настаивать на', pos: 'глагол + предлог' },
        { es: 'incurrir en', ru: 'совершать (ошибку)', pos: 'глагол + предлог' },
        { es: 'reparar en', ru: 'замечать', pos: 'глагол + предлог' },
        { es: 'prescindir de', ru: 'обходиться без', pos: 'глагол + предлог' },
        { es: 'constar de', ru: 'состоять из', pos: 'глагол + предлог' },
        { es: 'contar con', ru: 'рассчитывать на', pos: 'глагол + предлог' },
        { es: 'atenerse a', ru: 'придерживаться', pos: 'глагол + предлог' },
        { es: 'oler a', ru: 'пахнуть чем-то', pos: 'глагол + предлог' },
        { es: 'saber a', ru: 'быть на вкус', pos: 'глагол + предлог' },
        { es: 'a pesar de', ru: 'несмотря на', pos: 'выражение' },
        { es: 'en cuanto a', ru: 'что касается', pos: 'выражение' },
        { es: 'con respecto a', ru: 'относительно', pos: 'выражение' },
        { es: 'a través de', ru: 'через, сквозь', pos: 'выражение' },
        { es: 'por medio de', ru: 'посредством', pos: 'выражение' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте предлог: Insistió ___ venir con nosotros.',
          answers: ['en'],
          hint: 'Insistir + …',
          why: 'Insistir en — настаивать на.'
        },
        {
          type: 'choice',
          prompt: 'Prescindimos ___ esa ayuda.',
          options: ['en', 'de', 'con', 'a'],
          answer: 1,
          why: 'Prescindir de — обходиться без.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте предлог: El curso consta ___ seis módulos.',
          answers: ['de'],
          hint: 'Constar + …',
          why: 'Constar de — состоять из.'
        },
        {
          type: 'choice',
          prompt: 'Huele ___ café.',
          options: ['a', 'de', 'en', 'con'],
          answer: 0,
          why: 'Oler a — пахнуть чем-то.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте предлог: En cuanto ___ mí, prefiero esperar.',
          answers: ['a'],
          hint: 'En cuanto + …',
          why: 'En cuanto a mí — что касается меня.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Несмотря на дождь, мы вышли.»',
          answers: ['A pesar de la lluvia, salimos', 'A pesar de la lluvia, salimos.', 'A pesar de la lluvia salimos', 'A pesar de la lluvia salimos.'],
          hint: 'A pesar de + существительное.',
          why: 'A pesar de la lluvia, salimos.'
        }
      ]
    },
    {
      id: 'lo-nominalizacion',
      icon: '⚪',
      title: 'Lo + прилагательное и номинализация',
      es: 'Lo + adjetivo y nominalización',
      goal: 'Субстантивировать прилагательные и целые идеи через lo.',
      minutes: 16,
      theory: [
        {
          title: 'Lo важное, lo mejor',
          html: `<p><b>Lo + прилагательное мужского рода</b> создаёт абстрактное существительное: <i>lo importante</i> — важное, <i>lo difícil</i> — сложное, <i>lo mejor</i> — лучшее.</p>
            <p><b>Lo que</b> — «то, что»: <i>Lo que dices es cierto.</i> <b>Lo de</b> — «то, что связано с»: <i>Lo de ayer fue raro.</i></p>
            <p><b>El hecho de que</b> + subjuntivo — «тот факт, что»: <i>El hecho de que haya venido es importante.</i></p>`,
          examples: [
            { es: 'Lo importante es participar.', ru: 'Важно участие.' },
            { es: 'No entiendo lo que quieres.', ru: 'Я не понимаю, чего ты хочешь.' },
            { es: 'Lo de ayer fue muy extraño.', ru: 'То, что было вчера, очень странно.' }
          ]
        },
        {
          title: 'Абстракция и стиль',
          html: `<p>Номинализация делает речь книжнее: <i>la importancia de…</i>, <i>la dificultad de…</i>, <i>el desarrollo de…</i>.</p>
            <p>Сравните: <i>Es difícil aprender</i> → <i>la dificultad de aprender</i>. В академическом стиле чаще используют существительные, но не перегружайте текст.</p>`,
          examples: [
            { es: 'La dificultad del examen sorprendió a todos.', ru: 'Сложность экзамена всех удивила.' },
            { es: 'El desarrollo del proyecto llevó meses.', ru: 'Разработка проекта заняла месяцы.' },
            { es: 'Lo mejor de todo fue la gente.', ru: 'Лучше всего были люди.' }
          ]
        }
      ],
      vocab: [
        { es: 'lo importante', ru: 'важное', pos: 'выражение' },
        { es: 'lo mejor', ru: 'лучшее', pos: 'выражение' },
        { es: 'lo peor', ru: 'худшее', pos: 'выражение' },
        { es: 'lo difícil', ru: 'сложное', pos: 'выражение' },
        { es: 'lo de', ru: 'то, что связано с', pos: 'выражение' },
        { es: 'lo que', ru: 'то, что', pos: 'выражение' },
        { es: 'lo cual', ru: 'что (о фразе)', pos: 'выражение' },
        { es: 'el hecho de que', ru: 'тот факт, что', pos: 'выражение' },
        { es: 'la nominalización', ru: 'номинализация', pos: 'сущ., ж. р.' },
        { es: 'el adjetivo sustantivado', ru: 'субстантивированное прилагательное', pos: 'выражение' },
        { es: 'el neutro', ru: 'средний род', pos: 'сущ., м. р.' },
        { es: 'la abstracción', ru: 'абстракция', pos: 'сущ., ж. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте слово: ___ importante es participar.',
          answers: ['Lo'],
          hint: 'Средний артикль.',
          why: 'Lo importante es participar.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>lo de ayer</b>?',
          options: ['вчерашняя вещь', 'то, что было вчера', 'завтра', 'вчера утром'],
          answer: 1,
          why: 'Lo de + время/событие — то, что связано с этим.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте слово: No entiendo ___ que quieres.',
          answers: ['lo'],
          hint: 'Lo que — то, что.',
          why: 'No entiendo lo que quieres.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Лучше всего — подождать.»',
          words: ['Lo', 'mejor', 'es', 'esperar.'],
          answer: 'Lo mejor es esperar.',
          why: 'Lo mejor — лучшее.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «То, что случилось, было странно.»',
          answers: ['Lo que pasó fue extraño', 'Lo que pasó fue extraño.', 'Lo que ocurrió fue extraño', 'Lo que ocurrió fue extraño.'],
          hint: 'Lo que + pasó.',
          why: 'Lo que pasó / ocurrió fue extraño.'
        },
        {
          type: 'choice',
          prompt: 'Какая форма верна?',
          options: ['lo difícil', 'el difícil', 'la difícil', 'los difícil'],
          answer: 0,
          why: 'Абстрактное «сложное» → lo difícil.'
        }
      ]
    },
    {
      id: 'registro-formal',
      icon: '✉️',
      title: 'Формальный регистр',
      es: 'El registro formal',
      goal: 'Писать письма, заявления и официальные сообщения.',
      minutes: 16,
      theory: [
        {
          title: 'Структура письма',
          html: `<p>Начало: <b>Estimado señor / Estimada señora</b>, <b>Distinguido/a…</b>, <b>A quien corresponda</b>.</p>
            <p>Цель: <b>Me dirijo a usted para…</b>, <b>El motivo de esta carta es…</b>, <b>Le escribo en relación con…</b>.</p>
            <p>Просьба: <b>Le agradecería que</b> + subjuntivo, <b>Le solicito que</b> + subjuntivo, <b>¿Sería posible…?</b></p>
            <p>Конец: <b>Atentamente</b>, <b>Cordialmente</b>, <b>Quedo a su disposición</b>.</p>`,
          examples: [
            { es: 'Estimado señor: me dirijo a usted para solicitar información.', ru: 'Уважаемый господин, обращаюсь к вам за информацией.' },
            { es: 'Le agradecería que me enviara los documentos.', ru: 'Буду благодарен, если вы пришлёте документы.' },
            { es: 'Quedo a su disposición. Atentamente, Ana López.', ru: 'Остаюсь в вашем распоряжении. С уважением, Ана Лопес.' }
          ]
        },
        {
          title: 'Вежливость и дистанция',
          html: `<p>Формальный стиль использует <b>usted / ustedes</b>, condicional и subjuntivo: <i>¿Podría indicarme…? Le agradecería que…</i></p>
            <p>Избегайте разговорных слов (<i>vale, guay, un montón</i>), уменьшительных и восклицаний. Тон — нейтральный и точный.</p>`,
          examples: [
            { es: '¿Podría indicarme el plazo de entrega?', ru: 'Не могли бы вы указать срок сдачи?' },
            { es: 'Adjunto mi currículum para su consideración.', ru: 'Прилагаю резюме на ваше рассмотрение.' },
            { es: 'Le agradezco de antemano su atención.', ru: 'Заранее благодарю за внимание.' }
          ]
        }
      ],
      vocab: [
        { es: 'estimado', ru: 'уважаемый', pos: 'прил.' },
        { es: 'distinguido', ru: 'многоуважаемый', pos: 'прил.' },
        { es: 'dirigirse a', ru: 'обращаться к', pos: 'возвратный + предлог' },
        { es: 'agradecer', ru: 'благодарить', pos: 'глагол' },
        { es: 'solicitar', ru: 'запрашивать', pos: 'глагол' },
        { es: 'adjuntar', ru: 'прилагать', pos: 'глагол' },
        { es: 'atentamente', ru: 'с уважением', pos: 'наречие' },
        { es: 'cordialmente', ru: 'сердечно', pos: 'наречие' },
        { es: 'quedarse a disposición', ru: 'оставаться в распоряжении', pos: 'выражение' },
        { es: 'el destinatario', ru: 'получатель', pos: 'сущ., м. р.' },
        { es: 'el remitente', ru: 'отправитель', pos: 'сущ., м. р.' },
        { es: 'el asunto', ru: 'тема письма', pos: 'сущ., м. р.' },
        { es: 'la solicitud', ru: 'заявление, запрос', pos: 'сущ., ж. р.' },
        { es: 'el saludo', ru: 'приветствие', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Как начать официальное письмо?',
          options: ['¡Hola!', 'Estimado señor:', '¿Qué tal?', 'Oye:'],
          answer: 1,
          why: 'Estimado señor / Estimada señora — официальное обращение.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте форму: Le ___ que me enviara la información. (agradecer)',
          answers: ['agradecería'],
          hint: 'Condicional вежливости.',
          why: 'Le agradecería que… — вежливая просьба.'
        },
        {
          type: 'choice',
          prompt: 'Какое завершение письма формальное?',
          options: ['Atentamente', 'Chao', 'Nos vemos', 'Un abrazo'],
          answer: 0,
          why: 'Atentamente — «с уважением».'
        },
        {
          type: 'order',
          prompt: 'Соберите фразу «Обращаюсь к вам, чтобы запросить информацию.»',
          words: ['Me', 'dirijo', 'a', 'usted', 'para', 'solicitar', 'información.'],
          answer: 'Me dirijo a usted para solicitar información.',
          why: 'Dirigirse a usted para + инфинитив.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Благодарю за внимание.»',
          answers: ['Le agradezco su atención', 'Le agradezco su atención.', 'Gracias por su atención', 'Gracias por su atención.'],
          hint: 'Agradecer + внимание.',
          why: 'Le agradezco su atención.'
        },
        {
          type: 'choice',
          prompt: 'Какая форма более формальная?',
          options: ['¿Me pasas el informe?', '¿Podría enviarme el informe?', 'Dame el informe.', 'Pásame eso.'],
          answer: 1,
          why: '¿Podría…? — вежливая форма с condicional.'
        }
      ]
    },
    {
      id: 'argumentacion-c1',
      icon: '⚖️',
      title: 'Аргументация C1',
      es: 'La argumentación avanzada',
      goal: 'Строить развёрнутый аргумент с тезисом, контраргументом и выводом.',
      minutes: 17,
      theory: [
        {
          title: 'Структура текста',
          html: `<p>Сильный аргумент: <b>введение</b> → <b>тезис</b> → <b>аргументы</b> → <b>контраргумент</b> → <b>опровержение</b> → <b>вывод</b>.</p>
            <p>Фразы: <b>En primer lugar</b>, <b>además</b>, <b>por otra parte</b>, <b>sin embargo</b>, <b>no obstante</b>, <b>en consecuencia</b>, <b>en definitiva</b>.</p>
            <p>Осторожность: <b>cabe destacar que</b>, <b>conviene señalar que</b>, <b>parece razonable pensar que</b>.</p>`,
          examples: [
            { es: 'En primer lugar, hay que considerar el coste.', ru: 'Прежде всего, нужно учесть стоимость.' },
            { es: 'Por otra parte, la medida tiene ventajas.', ru: 'С другой стороны, у меры есть преимущества.' },
            { es: 'En definitiva, la propuesta merece discusión.', ru: 'В итоге предложение заслуживает обсуждения.' }
          ]
        },
        {
          title: 'Контраргумент и опровержение',
          html: `<p>Введите возражение: <b>Quienes defienden lo contrario sostienen que…</b>, <b>Es cierto que…, pero…</b>, <b>Si bien es verdad que…, no lo es menos que…</b></p>
            <p>Опровергайте не человека, а аргумент: <b>Esta objeción no tiene en cuenta que…</b>, <b>Los datos, sin embargo, indican que…</b>.</p>`,
          examples: [
            { es: 'Es cierto que es caro, pero a largo plazo resulta rentable.', ru: 'Да, это дорого, но в долгосрочной перспективе выгодно.' },
            { es: 'Quienes se oponen alegan falta de tiempo.', ru: 'Противники ссылаются на нехватку времени.' },
            { es: 'Esta objeción no tiene en cuenta los datos recientes.', ru: 'Это возражение не учитывает свежие данные.' }
          ]
        }
      ],
      vocab: [
        { es: 'la tesis', ru: 'тезис', pos: 'сущ., ж. р.' },
        { es: 'el argumento', ru: 'аргумент', pos: 'сущ., м. р.' },
        { es: 'el contraargumento', ru: 'контраргумент', pos: 'сущ., м. р.' },
        { es: 'la evidencia', ru: 'доказательство', pos: 'сущ., ж. р.' },
        { es: 'la conclusión', ru: 'вывод', pos: 'сущ., ж. р.' },
        { es: 'la introducción', ru: 'введение', pos: 'сущ., ж. р.' },
        { es: 'el desarrollo', ru: 'основная часть', pos: 'сущ., м. р.' },
        { es: 'la postura', ru: 'позиция', pos: 'сущ., ж. р.' },
        { es: 'la refutación', ru: 'опровержение', pos: 'сущ., ж. р.' },
        { es: 'el matiz', ru: 'нюанс', pos: 'сущ., м. р.' },
        { es: 'la retórica', ru: 'риторика', pos: 'сущ., ж. р.' },
        { es: 'la persuasión', ru: 'убеждение', pos: 'сущ., ж. р.' },
        { es: 'la fuente', ru: 'источник', pos: 'сущ., ж. р.' },
        { es: 'el dato', ru: 'данные', pos: 'сущ., м. р.' }
      ],
      exercises: [
        {
          type: 'fill',
          prompt: 'Вставьте слово: ___ mi punto de vista, es una buena idea.',
          answers: ['Desde'],
          hint: '«С моей точки зрения».',
          why: 'Desde mi punto de vista…'
        },
        {
          type: 'choice',
          prompt: 'Какая связка вводит контраст?',
          options: ['además', 'sin embargo', 'por ejemplo', 'asimismo'],
          answer: 1,
          why: 'Sin embargo — однако.'
        },
        {
          type: 'fill',
          prompt: 'Вставьте глагол: Cabe ___ que la medida es controvertida. (подчеркнуть)',
          answers: ['destacar'],
          hint: 'Cabe + инфинитив.',
          why: 'Cabe destacar que… — стоит отметить, что…'
        },
        {
          type: 'order',
          prompt: 'Соберите фразу «С одной стороны, это полезно; с другой — дорого.»',
          words: ['Por', 'un', 'lado,', 'es', 'útil;', 'por', 'otro,', 'es', 'caro.'],
          answer: 'Por un lado, es útil; por otro, es caro.',
          why: 'Парная конструкция аргументации.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «С одной стороны…, с другой стороны…»',
          answers: ['Por un lado..., por otro lado...', 'Por un lado, por otro lado', 'Por un lado..., por otro...', 'Por un lado, por otro'],
          hint: 'Две связки.',
          why: 'Por un lado…, por otro lado…'
        },
        {
          type: 'choice',
          prompt: 'Какая фраза подводит итог?',
          options: ['en primer lugar', 'en definitiva', 'por ejemplo', 'además'],
          answer: 1,
          why: 'En definitiva — в итоге.'
        }
      ]
    },
    {
      id: 'modismos-c1',
      icon: '🎭',
      title: 'Идиомы C1',
      es: 'Modismos avanzados',
      goal: 'Понимать и использовать распространённые разговорные выражения.',
      minutes: 16,
      theory: [
        {
          title: 'Бытовые идиомы',
          html: `<ul>
              <li><b>estar en el quinto pino</b> — быть очень далеко;</li>
              <li><b>no pegar ojo</b> — не сомкнуть глаз;</li>
              <li><b>meter la pata</b> — оплошать;</li>
              <li><b>echar una mano</b> — помочь;</li>
              <li><b>ir al grano</b> — перейти к делу;</li>
              <li><b>estar hasta las narices</b> — быть сытым по горло.</li>
            </ul>`,
          examples: [
            { es: 'No pegué ojo en toda la noche.', ru: 'Я всю ночь не сомкнул глаз.' },
            { es: 'Metí la pata en la reunión.', ru: 'Я оплошал на встрече.' },
            { es: 'Vamos al grano, por favor.', ru: 'Давайте перейдём к делу, пожалуйста.' }
          ]
        },
        {
          title: 'Характер и отношения',
          html: `<ul>
              <li><b>ser uña y carne</b> — быть не разлей вода;</li>
              <li><b>dar en el clavo</b> — попасть в точку;</li>
              <li><b>estar de mala leche</b> — быть в плохом настроении;</li>
              <li><b>ponerse las botas</b> — наесться до отвала / разбогатеть;</li>
              <li><b>tener manga ancha</b> — быть снисходительным;</li>
              <li><b>ser pan comido</b> — быть проще простого.</li>
            </ul>`,
          examples: [
            { es: 'Son uña y carne desde niños.', ru: 'Они не разлей вода с детства.' },
            { es: 'Diste en el clavo con tu comentario.', ru: 'Ты попал в точку своим замечанием.' },
            { es: 'El examen fue pan comido.', ru: 'Экзамен был проще простого.' }
          ]
        }
      ],
      vocab: [
        { es: 'estar en el quinto pino', ru: 'быть очень далеко', pos: 'идиома' },
        { es: 'no pegar ojo', ru: 'не сомкнуть глаз', pos: 'идиома' },
        { es: 'meter la pata', ru: 'оплошать', pos: 'идиома' },
        { es: 'echar una mano', ru: 'помочь', pos: 'идиома' },
        { es: 'ir al grano', ru: 'перейти к делу', pos: 'идиома' },
        { es: 'estar hasta las narices', ru: 'быть сытым по горло', pos: 'идиома' },
        { es: 'ser uña y carne', ru: 'быть не разлей вода', pos: 'идиома' },
        { es: 'dar en el clavo', ru: 'попасть в точку', pos: 'идиома' },
        { es: 'estar de mala leche', ru: 'быть в плохом настроении', pos: 'идиома' },
        { es: 'ponerse las botas', ru: 'наесться до отвала', pos: 'идиома' },
        { es: 'tener manga ancha', ru: 'быть снисходительным', pos: 'идиома' },
        { es: 'ser pan comido', ru: 'быть проще простого', pos: 'идиома' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'Что означает <b>no pegar ojo</b>?',
          options: ['не смотреть', 'не сомкнуть глаз', 'не помогать', 'не понимать'],
          answer: 1,
          why: 'No pegar ojo — не спать, не сомкнуть глаз.'
        },
        {
          type: 'fill',
          prompt: 'Дополните идиому: Me echó una ___ con la mudanza.',
          answers: ['mano'],
          hint: '«Помог».',
          why: 'Echar una mano — помочь.'
        },
        {
          type: 'choice',
          prompt: 'Что означает <b>meter la pata</b>?',
          options: ['оплошать', 'помочь', 'попасть в точку', 'перейти к делу'],
          answer: 0,
          why: 'Meter la pata — совершить промах.'
        },
        {
          type: 'fill',
          prompt: 'Дополните идиому: Vamos al ___ , por favor.',
          answers: ['grano'],
          hint: '«К делу».',
          why: 'Ir al grano — перейти к делу.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «Он мне помог.»',
          answers: ['Me echó una mano', 'Me echó una mano.', 'Me ayudó', 'Me ayudó.'],
          hint: 'Идиома со «рукой».',
          why: 'Me echó una mano / me ayudó.'
        },
        {
          type: 'order',
          prompt: 'Соберите предложение «Он живёт очень далеко.»',
          words: ['Está', 'en', 'el', 'quinto', 'pino.'],
          answer: 'Está en el quinto pino.',
          why: 'Estar en el quinto pino — быть очень далеко.'
        }
      ]
    },
    {
      id: 'variedades-espanol',
      icon: '🌎',
      title: 'Варианты испанского',
      es: 'Las variedades del español',
      goal: 'Различать испанский Испании и Латинской Америки.',
      minutes: 16,
      theory: [
        {
          title: 'Испания и Латинская Америка',
          html: `<ul>
              <li><b>vosotros</b> — «вы» в Испании; <b>ustedes</b> — в Латинской Америке и формально везде;</li>
              <li><b>seseo</b> — z и c перед e/i читаются как «s» в Латинской Америке;</li>
              <li><b>voseo</b> — «vos» вместо «tú» в Аргентине, Уругвае, Парагвае;</li>
              <li>лексика: <b>coche / carro</b>, <b>ordenador / computadora</b>, <b>móvil / celular</b>.</li>
            </ul>`,
          examples: [
            { es: '¿Vosotros venís? (España)', ru: 'Вы придёте? (Испания)' },
            { es: '¿Ustedes vienen? (Latinoamérica)', ru: 'Вы придёте? (Лат. Америка)' },
            { es: 'En Argentina se usa «vos».', ru: 'В Аргентине используют «vos».' }
          ]
        },
        {
          title: 'Регистры и регионы',
          html: `<p><b>El castellano</b> — официальное название испанского; <b>el español</b> — общее. Регионы: <b>rioplatense</b>, <b>caribeño</b>, <b>andino</b>, <b>mexicano</b>.</p>
            <p>Не существует «неправильного» варианта: есть нормы и регистры. В академическом тексте лучше придерживаться выбранной нормы.</p>`,
          examples: [
            { es: 'El español rioplatense tiene entonación propia.', ru: 'У риоплатского испанского особая интонация.' },
            { es: 'En España se dice «vale»; en México, «órale».', ru: 'В Испании говорят «vale», в Мексике — «órale».' },
            { es: 'El léxico cambia de una región a otra.', ru: 'Лексика меняется от региона к региону.' }
          ]
        }
      ],
      vocab: [
        { es: 'la variedad', ru: 'вариант языка', pos: 'сущ., ж. р.' },
        { es: 'el dialecto', ru: 'диалект', pos: 'сущ., м. р.' },
        { es: 'el seseo', ru: 'сесео', pos: 'сущ., м. р.' },
        { es: 'el voseo', ru: 'восео', pos: 'сущ., м. р.' },
        { es: 'el leísmo', ru: 'леизм', pos: 'сущ., м. р.' },
        { es: 'vosotros', ru: 'вы (Испания)', pos: 'местоимение' },
        { es: 'ustedes', ru: 'вы (Лат. Америка)', pos: 'местоимение' },
        { es: 'el acento', ru: 'акцент', pos: 'сущ., м. р.' },
        { es: 'el léxico', ru: 'лексика', pos: 'сущ., м. р.' },
        { es: 'la región', ru: 'регион', pos: 'сущ., ж. р.' },
        { es: 'el castellano', ru: 'кастильский', pos: 'сущ., м. р.' },
        { es: 'rioplatense', ru: 'риоплатский', pos: 'прил.' },
        { es: 'caribeño', ru: 'карибский', pos: 'прил.' },
        { es: 'andino', ru: 'андский', pos: 'прил.' }
      ],
      exercises: [
        {
          type: 'choice',
          prompt: 'В Аргентине вместо <b>tú</b> часто используют…',
          options: ['vos', 'usted', 'vosotros', 'ellos'],
          answer: 0,
          why: 'Voseo: vos вместо tú в ряде стран Латинской Америки.'
        },
        {
          type: 'fill',
          prompt: 'В Мексике компьютер — computadora, в Испании — ___ .',
          answers: ['ordenador'],
          hint: 'Испанский вариант.',
          why: 'Ordenador (Испания) / computadora (Лат. Америка).'
        },
        {
          type: 'choice',
          prompt: 'Что такое <b>seseo</b>?',
          options: ['произношение z/c как «s»', 'использование vos', 'потеря гласных', 'удвоение согласных'],
          answer: 0,
          why: 'Seseo — произношение z и c перед e/i как «s».'
        },
        {
          type: 'fill',
          prompt: 'В Испании для друзей «вы» — ___ .',
          answers: ['vosotros'],
          hint: 'Множественное неформальное.',
          why: 'Vosotros — «вы» для друзей в Испании.'
        },
        {
          type: 'translate',
          prompt: 'Переведите: «В Латинской Америке используют ustedes.»',
          answers: ['En Latinoamérica se usa ustedes', 'En Latinoamérica se usa ustedes.', 'En América Latina se usa ustedes', 'En América Latina se usa ustedes.'],
          hint: 'Se usa — безличная конструкция.',
          why: 'En Latinoamérica se usa ustedes.'
        },
        {
          type: 'choice',
          prompt: 'Какая пара соответствует «машина»?',
          options: ['coche / carro', 'ordenador / computadora', 'móvil / celular', 'piso / departamento'],
          answer: 0,
          why: 'Coche (Испания) / carro (Лат. Америка).'
        }
      ]
    }
  ]
};
