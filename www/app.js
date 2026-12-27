/* Español C2 — application logic (vanilla JS, offline, localStorage) */

(() => {
  'use strict';

  const STORE_KEY = 'espanol_b2_state_v1';
  const INTERVALS = [0, 1, 3, 7, 16, 35];

  const DEFAULT_STATE = {
    version: 1,
    onboarded: false,
    xp: 0,
    dailyGoal: 50,
    streak: { count: 0, last: null },
    daily: { date: '', xp: 0 },
    activity: {},
    topics: {},
    words: {},
    answers: { correct: 0, wrong: 0 },
    settings: { theme: 'auto', hideTranslations: false }
  };

  const TIPS = [
    'Учите слова в контексте: проговаривайте целую фразу, а не отдельное слово.',
    'Пять минут каждый день лучше, чем два часа раз в неделю. Серия важнее объёма.',
    'Сначала вспомните перевод сами — только потом переворачивайте карточку.',
    'Говорите вслух. Даже наедине с собой произношение закрепляется быстрее.',
    'Ошибки — часть процесса: не возвращайтесь к теории бесконечно, идите в практику.',
    'Слушайте испанскую речь фоном: подкасты и песни тренируют ритм языка.',
    'Повторяйте слова перед сном — мозг закрепляет материал во время отдыха.',
    'Не переводите дословно. Ищите смысл и запоминайте готовые конструкции.'
  ];

  const ACHIEVEMENTS = [
    { id: 'first', icon: '🌱', title: 'Первый шаг', desc: 'Пройдена первая тема', test: s => completedCount() >= 1 },
    { id: 'streak3', icon: '🔥', title: 'На волне', desc: '3 дня подряд', test: s => s.streak.count >= 3 },
    { id: 'streak7', icon: '⚡', title: 'Неделя силы', desc: '7 дней подряд', test: s => s.streak.count >= 7 },
    { id: 'words50', icon: '📚', title: 'Словарный запас', desc: '50 слов в повторении', test: s => Object.keys(s.words).length >= 50 },
    { id: 'a2', icon: '🧭', title: 'Уровень A2', desc: 'Все темы A2 пройдены', test: () => levelDone('A2') },
    { id: 'b1', icon: '🚀', title: 'Уровень B1', desc: 'Все темы B1 пройдены', test: () => levelDone('B1') },
    { id: 'b2', icon: '🏆', title: 'B2 пройден', desc: 'Все темы B2 пройдены', test: () => levelDone('B2') },
    { id: 'c1', icon: '🎓', title: 'Уровень C1', desc: 'Все темы C1 пройдены', test: () => levelDone('C1') },
    { id: 'c2', icon: '👑', title: 'Уровень C2', desc: 'Пройден весь курс', test: () => completedCount() >= ALL_TOPICS.length },
    { id: 'perfect', icon: '💯', title: 'Идеально', desc: '100% в практике', test: s => Object.values(s.topics).some(t => t.bestScore === 100) }
  ];

  let state = loadState();
  let session = null;
  let sessionTimer = null;
  let reviewState = null;
  let dicQuery = '';
  let dicLevel = 'all';
  let dicLimit = 200;
  let grammarQuery = '';
  let grammarLevel = 'all';

  const GRAMMAR_TOPIC_IDS = [
    'genero', 'numeros', 'articulos-contracciones', 'preposiciones-basicas', 'demostrativos', 'pronombres-personales',
    'ser-estar', 'presente', 'irregulares', 'gustar', 'perifrasis', 'comparativos', 'adverbios-cantidad', 'reflexivos',
    'perfecto', 'indefinido', 'imperfecto', 'futuro', 'pronombres', 'perfecto-indefinido', 'imperfecto-indefinido',
    'relativos', 'marcadores-tiempo', 'subjuntivo', 'imperativo', 'por-para', 'hipotesis', 'estilo', 'subjuntivo-indicativo',
    'condicionales', 'verbos-preposicionales', 'discurso-indirecto', 'subjuntivo-imperfecto', 'pluscuamperfecto', 'pasiva',
    'argumentacion', 'subjuntivo-perfecto', 'futuro-perfecto', 'condicional-compuesto', 'verbos-cambio',
    'subjuntivo-tiempos', 'concordancia-tiempos', 'perifrasis-avanzadas', 'pasiva-avanzada', 'relativas-avanzadas',
    'discurso-indirecto-avanzado', 'conectores-avanzados', 'valores-de-se', 'ser-estar-avanzado', 'preposiciones-avanzadas',
    'lo-nominalizacion', 'registro-formal', 'argumentacion-c1', 'subjuntivo-pluscuamperfecto', 'condicionales-mixtos',
    'estilo-literario', 'cohesion-textual', 'nominalizacion-c2', 'textos-academicos', 'debate-c2'
  ];
  let obGoal = state.dailyGoal || 50;
  let toastTimer = null;

  const app = document.getElementById('app');
  const overlayRoot = document.getElementById('overlayRoot');
  const toastEl = document.getElementById('toast');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  /* ============================== utils ============================== */

  function esc(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function encodeText(value) {
    return encodeURIComponent(String(value));
  }

  function fold(value) {
    return String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function normalizeAnswer(value) {
    return fold(value)
      .replace(/[¿?¡!.,;:'"«»“”()\-–—]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function todayKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDaysKey(key, days) {
    const [y, m, d] = key.split('-').map(Number);
    const dt = new Date(y, m - 1, d + days);
    return todayKey(dt);
  }

  function dateFromKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function formatDateRu(key) {
    return dateFromKey(key).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
  }

  function getLevel(id) {
    return COURSE.find(level => level.id === id);
  }

  function getTopic(id) {
    return ALL_TOPICS.find(topic => topic.id === id);
  }

  function getVocabByKey(key) {
    return ALL_VOCAB.find(word => word.key === key);
  }

  function findWordExample(topic, wordEs) {
    const token = fold(wordEs)
      .replace(/^(el|la|los|las|un|una)\s+/, '')
      .split(/\s+/)[0];
    if (!token) return null;
    const examples = topic.theory.flatMap(section => section.examples || []);
    return examples.find(example => fold(example.es).includes(token)) || null;
  }

  function topicState(id) {
    if (!state.topics[id]) {
      state.topics[id] = { theoryRead: false, completed: false, bestScore: 0 };
    }
    return state.topics[id];
  }

  function isTopicDone(id) {
    return Boolean(state.topics[id] && state.topics[id].completed);
  }

  function topicWasStudied(id) {
    const progress = state.topics[id];
    return Boolean(progress && (progress.theoryRead || progress.completed));
  }

  function topicProgress(topic) {
    const s = state.topics[topic.id] || {};
    return (s.theoryRead ? 45 : 0) + (s.completed ? 55 : 0);
  }

  function completedCount() {
    return ALL_TOPICS.filter(topic => isTopicDone(topic.id)).length;
  }

  function levelDone(levelId) {
    const level = getLevel(levelId);
    return level.topics.every(topic => isTopicDone(topic.id));
  }

  function levelProgress(level) {
    const total = level.topics.reduce((sum, topic) => sum + topicProgress(topic), 0);
    return Math.round(total / level.topics.length);
  }

  function overallProgress() {
    const total = ALL_TOPICS.reduce((sum, topic) => sum + topicProgress(topic), 0);
    return Math.round(total / ALL_TOPICS.length);
  }

  function nextTopic() {
    return ALL_TOPICS.find(topic => !isTopicDone(topic.id)) || null;
  }

  function dueWords() {
    const today = todayKey();
    return Object.values(state.words).filter(word => word.due <= today && (word.box || 0) < 3);
  }

  function knownWords() {
    return Object.values(state.words).filter(word => (word.box || 0) >= 3);
  }

  function dailyXp() {
    return state.daily.date === todayKey() ? state.daily.xp : 0;
  }

  function isDark() {
    const theme = state.settings.theme;
    return theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('Не удалось сохранить прогресс', err);
    }
  }

  function loadState() {
    const base = JSON.parse(JSON.stringify(DEFAULT_STATE));
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      // Migration from the first version: keys used to be "LEVEL:word".
      const migratedWords = {};
      Object.values(saved.words || {}).forEach(word => {
        let key = word && word.key ? String(word.key) : '';
        if (key.includes(':')) key = key.slice(key.indexOf(':') + 1);
        if (!key && word && word.es) key = String(word.es).toLowerCase();
        if (!key || migratedWords[key]) return;
        migratedWords[key] = { ...word, key };
      });
      return {
        ...base,
        ...saved,
        streak: { ...base.streak, ...(saved.streak || {}) },
        daily: { ...base.daily, ...(saved.daily || {}) },
        answers: { ...base.answers, ...(saved.answers || {}) },
        settings: { ...base.settings, ...(saved.settings || {}) },
        activity: saved.activity || {},
        topics: saved.topics || {},
        words: migratedWords
      };
    } catch (err) {
      return base;
    }
  }

  function addXp(amount) {
    if (!amount || amount <= 0) return;
    const today = todayKey();
    state.xp += amount;
    if (state.daily.date !== today) state.daily = { date: today, xp: 0 };
    state.daily.xp += amount;
    state.activity[today] = (state.activity[today] || 0) + amount;
    if (state.streak.last !== today) {
      const yesterday = addDaysKey(today, -1);
      state.streak.count = state.streak.last === yesterday ? state.streak.count + 1 : 1;
      state.streak.last = today;
    }
    saveState();
  }

  function addWord(vocab) {
    if (!vocab || state.words[vocab.key]) return false;
    state.words[vocab.key] = {
      key: vocab.key,
      es: vocab.es,
      ru: vocab.ru,
      pos: vocab.pos,
      level: vocab.level,
      topicId: vocab.topicId,
      topicTitle: vocab.topicTitle || '',
      packTitle: vocab.packTitle || '',
      box: 0,
      due: todayKey(),
      seen: 0,
      last: null,
      added: todayKey()
    };
    saveState();
    return true;
  }

  function toggleWord(key) {
    if (state.words[key]) {
      delete state.words[key];
      saveState();
      return false;
    }
    const vocab = getVocabByKey(key);
    if (!vocab) return false;
    addWord(vocab);
    return true;
  }

  function addTopicWords(topic) {
    let added = 0;
    topic.vocab.forEach(word => {
      const vocab = getVocabByKey(word.es.toLowerCase()) ||
        ALL_VOCAB.find(v => v.topicId === topic.id && v.es === word.es);
      if (vocab && addWord(vocab)) added++;
    });
    return added;
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2300);
  }

  function applyTheme() {
    const dark = isDark();
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#141210' : '#fbf7f0');
  }

  /* ============================== audio ============================== */

  const ttsState = {
    nativeChecked: false,
    nativeAvailable: false,
    nativeLang: null,
    installPrompted: false
  };

  function isNativeApp() {
    return Boolean(
      window.Capacitor &&
      typeof window.Capacitor.isNativePlatform === 'function' &&
      window.Capacitor.isNativePlatform()
    );
  }

  function spanishVoices() {
    if (!('speechSynthesis' in window)) return [];
    return window.speechSynthesis.getVoices().filter(voice =>
      /^es([-_]|$)/i.test(voice.lang) || /spanish|español/i.test(voice.name)
    );
  }

  function bestSpanishVoice(voices) {
    const rank = voice => {
      const lang = String(voice.lang || '').toLowerCase();
      if (lang === 'es-es') return 0;
      if (lang === 'es-mx') return 1;
      if (lang.startsWith('es')) return 2;
      return 3;
    };
    return voices.slice().sort((a, b) => rank(a) - rank(b))[0] || null;
  }

  function waitForSpanishVoices(timeout = 1200) {
    return new Promise(resolve => {
      if (!('speechSynthesis' in window)) return resolve([]);
      const immediate = spanishVoices();
      if (immediate.length) return resolve(immediate);

      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        window.speechSynthesis.removeEventListener('voiceschanged', finish);
        resolve(spanishVoices());
      };
      window.speechSynthesis.addEventListener('voiceschanged', finish);
      setTimeout(finish, timeout);
    });
  }

  async function initNativeTts() {
    if (!isNativeApp() || !window.CapacitorTTS) return false;
    if (ttsState.nativeChecked) return ttsState.nativeAvailable;
    ttsState.nativeChecked = true;
    const plugin = window.CapacitorTTS;

    try {
      const { languages } = await plugin.getSupportedLanguages();
      const spanish = (languages || []).find(lang => /^es([-_]|$)/i.test(lang));
      if (spanish) {
        ttsState.nativeLang = spanish.replace('_', '-');
        ttsState.nativeAvailable = true;
        return true;
      }
    } catch (err) {
      // Продолжаем с проверкой конкретных локалей ниже.
    }

    for (const lang of ['es-ES', 'es-MX', 'es-AR']) {
      try {
        const { supported } = await plugin.isLanguageSupported({ lang });
        if (supported) {
          ttsState.nativeLang = lang;
          ttsState.nativeAvailable = true;
          return true;
        }
      } catch (err) {
        // Проверим следующий вариант.
      }
    }
    return false;
  }

  async function speakNative(text, plugin) {
    const ok = await initNativeTts();
    if (!ok) {
      showToast('В системе нет испанского голоса. Установите его в настройках синтеза речи.');
      if (!ttsState.installPrompted) {
        ttsState.installPrompted = true;
        try { await plugin.openInstall(); } catch (err) {}
      }
      // После установки голоса проверим движок снова при следующем нажатии.
      ttsState.nativeChecked = false;
      return false;
    }

    try {
      await plugin.stop();
      await plugin.speak({
        text,
        lang: ttsState.nativeLang || 'es-ES',
        rate: 0.9,
        pitch: 1,
        volume: 1,
        queueStrategy: 1
      });
      return true;
    } catch (err) {
      console.warn('Native TTS error', err);
      showToast('Не удалось запустить системную озвучку');
      return false;
    }
  }

  async function speakWeb(text) {
    if (!('speechSynthesis' in window)) {
      showToast('На этом устройстве нет синтеза речи');
      return;
    }
    const voices = await waitForSpanishVoices();
    const voice = bestSpanishVoice(voices);
    if (!voice) {
      showToast('Нет испанского голоса. Установите испанский язык в системе или браузере.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = voice.lang || 'es-ES';
      utterance.voice = voice;
      utterance.rate = 0.88;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      showToast('Не удалось воспроизвести звук');
    }
  }

  function cleanForSpeech(value) {
    return String(value || '')
      .replace(/[→←↑↓↔➜➡]/g, ', ')
      .replace(/[—–−]/g, ', ')
      .replace(/-/g, ' ')
      .replace(/[«»“”"]/g, ' ')
      .replace(/['()\[\]{}]/g, ' ')
      .replace(/[|\\*_=+<>#@~^&]/g, ' ')
      .replace(/\//g, ' ')
      .replace(/…/g, '.')
      .replace(/\s+/g, ' ')
      .replace(/\s+([,.;:!?])/g, '$1')
      .trim();
  }

  async function speak(text) {
    const clean = cleanForSpeech(text);
    if (!clean) return;

    if (isNativeApp() && window.CapacitorTTS) {
      const spoken = await speakNative(clean, window.CapacitorTTS);
      if (spoken) return;
      // Если нативный движок не сработал, пробуем Web Speech (только испанский голос).
      await speakWeb(clean);
      return;
    }

    await speakWeb(clean);
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }

  /* ============================== icons ============================== */

  const ICON = {
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5l4.5 4V5.5l-4.5 4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 4h11a1 1 0 0 1 1 1v16l-6.5-4.3L5.5 21V5a1 1 0 0 1 1-1z"/></svg>',
    bookmarkFill: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 3h11A1.5 1.5 0 0 1 19 4.5V21l-7-4.6L5 21V4.5A1.5 1.5 0 0 1 6.5 3z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.3 4.3L19 7"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10-6.5z"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.4 15.4 5 5"/></svg>'
  };

  /* ============================== shared markup ============================== */

  function topbar() {
    const dark = isDark();
    return `
      <header class="topbar">
        <a class="brand" href="#/home" style="text-decoration:none">
          <span class="brand-mark">es</span>
          <span>
            <span class="brand-title">Español C2</span>
            <span class="brand-sub">с нуля до C2</span>
          </span>
        </a>
        <div class="top-actions">
          <a class="streak-chip" href="#/stats" aria-label="Серия дней">
            <span class="flame">🔥</span>${state.streak.count}
          </a>
          <button class="icon-btn" data-action="toggle-theme" aria-label="Сменить тему">
            ${dark ? ICON.sun : ICON.moon}
          </button>
        </div>
      </header>`;
  }

  function pageHeader(title, subtitle) {
    return `
      <div class="page-header">
        <h1 class="page-title">${title}</h1>
        ${subtitle ? `<p class="page-sub">${subtitle}</p>` : ''}
      </div>`;
  }

  function greetingEs() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 20) return 'Buenas tardes';
    return 'Buenas noches';
  }

  function dateRu() {
    return new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  function wordOfDay() {
    const dayNumber = Math.floor(dateFromKey(todayKey()).getTime() / 86400000);
    return ALL_VOCAB[dayNumber % ALL_VOCAB.length];
  }

  function speakerButton(text, extraClass = '') {
    return `<button class="speak-btn ${extraClass}" data-action="speak" data-text="${encodeText(text)}" aria-label="Прослушать">${ICON.speaker}</button>`;
  }

  /* ============================== home ============================== */

  function renderHome() {
    const next = nextTopic();
    const progress = overallProgress();
    const done = completedCount();
    const totalWords = Object.keys(state.words).length;
    const due = dueWords().length;
    const daily = dailyXp();
    const goal = state.dailyGoal || 50;
    const goalPct = Math.min(100, Math.round(daily / goal * 100));
    const word = wordOfDay();
    const tip = TIPS[Math.floor(Date.now() / 86400000) % TIPS.length];

    const continueBlock = next ? `
      <a class="continue-card" href="#/topic/${next.id}">
        <div class="continue-icon">${next.icon}</div>
        <div class="continue-body">
          <div class="continue-kicker">Продолжить · ${next.level}</div>
          <div class="continue-title">${esc(next.title)}</div>
          <div class="continue-meta">${esc(next.es)} · ${next.minutes} мин</div>
        </div>
        <div class="continue-arrow">→</div>
      </a>` : `
      <a class="continue-card" href="#/review">
        <div class="continue-icon">🎧</div>
        <div class="continue-body">
          <div class="continue-kicker">Курс пройден</div>
          <div class="continue-title">Закрепите слова</div>
          <div class="continue-meta">${due} слов ждут повторения</div>
        </div>
        <div class="continue-arrow">→</div>
      </a>`;

    app.innerHTML = `
      ${topbar()}
      <main>
        <section class="hero">
          <div class="hero-top">
            <div class="hero-copy">
              <div class="eyebrow">${greetingEs()} · ${dateRu()}</div>
              <h1>Hola,<br><em>продолжаем?</em></h1>
              <p>${next
                ? `Следующая тема — «${esc(next.title)}». Один шаг, и ты ближе к C2.`
                : 'Весь курс пройден. Теперь главное — повторять слова и говорить.'}</p>
              <div class="hero-goal">
                <div class="hero-goal-label">Цель дня <b>${daily}/${goal} XP</b></div>
                <div class="hero-goal-track"><div class="hero-goal-fill" style="width:${goalPct}%"></div></div>
              </div>
              <div class="hero-actions">
                <a class="btn primary" href="${next ? `#/topic/${next.id}` : '#/review'}">${next ? 'Продолжить' : 'К повторению'} <span>→</span></a>
                <button class="btn ghost" data-action="start-quick">Быстрый тест</button>
              </div>
            </div>
            <div class="hero-ring" style="--p:${progress}" aria-label="Прогресс ${progress}%">
              <div class="hero-ring-inner">
                <div class="hero-ring-value">${progress}%</div>
                <div class="hero-ring-label">к C2</div>
              </div>
            </div>
          </div>
        </section>

        <div class="stats-strip">
          <div class="stat-card"><div class="stat-value">${state.streak.count}</div><div class="stat-label">дней подряд</div></div>
          <div class="stat-card"><div class="stat-value">${state.xp}</div><div class="stat-label">XP всего</div></div>
          <div class="stat-card"><div class="stat-value">${totalWords}</div><div class="stat-label">слов</div></div>
        </div>

        ${continueBlock}

        <div class="section-head">
          <h2>Твой путь</h2>
          <a class="link" href="#/course">Весь курс →</a>
        </div>
        <div class="level-path">
          ${COURSE.map(levelCard).join('')}
        </div>

        <div class="word-day">
          <div class="eyebrow">Слово дня</div>
          ${speakerButton(word.es)}
          <div class="word-day-es">${esc(word.es)}</div>
          <div class="word-day-ru">${esc(word.ru)} · ${esc(word.pos)}</div>
          <div style="margin-top:13px;position:relative;z-index:1">
            <button class="btn sm" style="background:rgba(255,255,255,.15);color:#fff" data-action="add-day-word" data-key="${esc(word.key)}">
              ${state.words[word.key] ? '✓ Уже в повторении' : '+ В повторение'}
            </button>
          </div>
        </div>

        <div class="section-head">
          <h2>Быстрый доступ</h2>
        </div>
        <div class="level-path" style="margin-bottom:26px">
          <a class="continue-card" style="margin:0" href="#/review">
            <div class="continue-icon">🎧</div>
            <div class="continue-body"><div class="continue-title">Повторение слов</div><div class="continue-meta">${due} к повторению · ${totalWords} всего</div></div>
            <div class="continue-arrow" style="background:var(--teal)">→</div>
          </a>
          <a class="continue-card" style="margin:0" href="#/dictionary">
            <div class="continue-icon">📖</div>
            <div class="continue-body"><div class="continue-title">Словарь курса</div><div class="continue-meta">${ALL_VOCAB.length} ${wordForm(ALL_VOCAB.length, 'слово', 'слова', 'слов')} с переводом и озвучкой</div></div>
            <div class="continue-arrow" style="background:var(--gold)">→</div>
          </a>
          <a class="continue-card" style="margin:0" href="#/grammar">
            <div class="continue-icon">📐</div>
            <div class="continue-body"><div class="continue-title">Грамматический справочник</div><div class="continue-meta">Правила, таблицы и примеры по уровням</div></div>
            <div class="continue-arrow" style="background:var(--teal)">→</div>
          </a>
          <a class="continue-card" style="margin:0" href="#/dele">
            <div class="continue-icon">🎓</div>
            <div class="continue-body"><div class="continue-title">DELE-тест</div><div class="continue-meta">20 вопросов · 20 минут · порог 60%</div></div>
            <div class="continue-arrow" style="background:var(--accent)">→</div>
          </a>
        </div>
      </main>`;
  }

  function levelCard(level) {
    const progress = levelProgress(level);
    const done = level.topics.filter(topic => isTopicDone(topic.id)).length;
    return `
      <a class="level-card" href="#/course/${level.id}" style="--lc:${level.color}">
        <div class="level-badge">${level.id}</div>
        <div class="level-body">
          <div class="level-name">${esc(level.ru)} <small>${done}/${level.topics.length}</small></div>
          <div class="level-desc">${esc(level.desc)}</div>
          <div class="level-track"><div class="level-fill" style="width:${progress}%"></div></div>
        </div>
      </a>`;
  }

  /* ============================== course ============================== */

  function renderCourse(filterLevel) {
    const selected = filterLevel && getLevel(filterLevel) ? filterLevel : 'all';
    const levels = selected === 'all' ? COURSE : COURSE.filter(level => level.id === selected);
    const total = ALL_TOPICS.length;
    const done = completedCount();

    app.innerHTML = `
      ${topbar()}
      ${pageHeader('Курс', `${ALL_TOPICS.length} ${wordForm(ALL_TOPICS.length, 'тема', 'темы', 'тем')} от алфавита до C2. Пройдено ${done} из ${total}.`)}
      <div class="chips-row">
        <a class="chip ${selected === 'all' ? 'active' : ''}" href="#/course">Все <span class="chip-count">${total}</span></a>
        ${COURSE.map(level => `
          <a class="chip ${selected === level.id ? 'active' : ''}" href="#/course/${level.id}">
            ${level.id} <span class="chip-count">${level.topics.length}</span>
          </a>`).join('')}
      </div>
      <main>
        ${levels.map(level => renderLevelSection(level)).join('')}
      </main>`;
  }

  function renderLevelSection(level) {
    const progress = levelProgress(level);
    const done = level.topics.filter(topic => isTopicDone(topic.id)).length;
    return `
      <section class="level-section">
        <div class="level-head" style="--lc:${level.color}">
          <div class="level-head-badge">${level.id}</div>
          <div class="level-head-body">
            <div class="level-head-title">${esc(level.ru)} <span>${esc(level.name)}</span></div>
            <div class="level-head-sub">${done} из ${level.topics.length} тем · ${esc(level.desc)}</div>
          </div>
          <div class="level-head-pct">${progress}%</div>
        </div>
        <div class="topic-list">
          ${level.topics.map((topic, index) => renderTopicCard(topic, level, index)).join('')}
        </div>
      </section>`;
  }

  function renderTopicCard(topic, level, index) {
    const ts = state.topics[topic.id];
    const progress = topicProgress(topic);
    const statusClass = ts && ts.completed ? 'done' : progress > 0 ? 'partial' : '';
    const statusInner = ts && ts.completed ? ICON.check : progress > 0 ? '•' : String(index + 1);
    const requiredCount = topic.vocab.filter(word => word.required).length;
    const maxTasks = Math.max(30, topic.exercises.length + requiredCount);
    const best = ts && ts.bestScore ? `${ts.bestScore}% лучший` : `до ${maxTasks} заданий`;
    return `
      <a class="topic-card" href="#/topic/${topic.id}" style="--lc:${level.color}">
        <div class="topic-icon">${topic.icon}</div>
        <div class="topic-info">
          <div class="topic-title">${esc(topic.title)}</div>
          <div class="topic-es">${esc(topic.es)}</div>
          <div class="topic-meta">
            <span>${topic.minutes} мин</span><span class="dot"></span><span>${best}</span>
          </div>
        </div>
        <div class="topic-status ${statusClass}">${statusInner}</div>
      </a>`;
  }

  /* ============================== topic ============================== */

  function renderTopic(id, tab) {
    const topic = getTopic(id);
    if (!topic) {
      location.hash = '#/course';
      return;
    }
    const level = getLevel(topic.level);
    const activeTab = ['theory', 'vocab', 'practice'].includes(tab) ? tab : 'theory';
    const progress = topicProgress(topic);
    const ts = state.topics[topic.id] || {};
    const index = level.topics.findIndex(item => item.id === topic.id);

    let body = '';
    if (activeTab === 'theory') body = renderTheory(topic, ts);
    else if (activeTab === 'vocab') body = renderTopicVocab(topic);
    else body = renderPracticeTab(topic, ts);

    app.innerHTML = `
      <section class="topic-hero" style="--lc:${level.color}" data-watermark="${level.id}">
        <div class="topic-back-row">
          <a class="back-btn" href="#/course/${level.id}">${ICON.arrowLeft} Курс</a>
          <span class="topic-level-pill">${level.id} · ${esc(level.ru)}</span>
        </div>
        <div class="topic-kicker">${topic.icon} Тема ${index + 1} из ${level.topics.length}</div>
        <h1 class="topic-h1">${esc(topic.title)}</h1>
        <div class="topic-es-title">${esc(topic.es)}</div>
        <p class="topic-goal">${esc(topic.goal)}</p>
        <div class="topic-progress-row">
          <div class="topic-progress-track"><div class="topic-progress-fill" style="width:${progress}%"></div></div>
          <span class="topic-progress-label">${progress}%</span>
        </div>
      </section>

      <div class="topic-tabs">
        <a class="topic-tab ${activeTab === 'theory' ? 'active' : ''}" href="#/topic/${topic.id}/theory">Теория</a>
        <a class="topic-tab ${activeTab === 'vocab' ? 'active' : ''}" href="#/topic/${topic.id}/vocab">Словарь</a>
        <a class="topic-tab ${activeTab === 'practice' ? 'active' : ''}" href="#/topic/${topic.id}/practice">Практика</a>
      </div>

      <main class="topic-body">${body}</main>`;
  }

  function renderTheory(topic, ts) {
    const cards = topic.theory.map(section => `
      <article class="theory-card">
        <h3>${esc(section.title)}</h3>
        <div class="theory-text">${section.html}</div>
        <div class="examples">
          ${section.examples.map(example => `
            <div class="example">
              ${speakerButton(example.es)}
              <div class="example-text">
                <div class="example-es">${esc(example.es)}</div>
                <div class="example-ru">${esc(example.ru)}</div>
              </div>
            </div>`).join('')}
        </div>
      </article>`).join('');

    return `
      ${cards}
      <div class="theory-footer">
        ${ts.theoryRead
          ? `<span class="read-badge">${ICON.check} Теория изучена</span>`
          : `<button class="btn soft sm" data-action="mark-read" data-id="${topic.id}">Изучено · +5 XP</button>`}
        <a class="btn primary sm" href="#/topic/${topic.id}/practice">К практике →</a>
      </div>
      <div class="tip-card" style="margin:14px 0 0">
        <b>Совет.</b> Прочитайте примеры вслух и нажмите на динамик, чтобы услышать произношение.
      </div>`;
  }

  function renderTopicVocab(topic) {
    const hide = state.settings.hideTranslations;
    const savedCount = topic.vocab.filter(v => state.words[v.es.toLowerCase()]).length;
    const allSaved = savedCount >= topic.vocab.length;
    return `
      <div class="vocab-toolbar">
        <div class="vocab-counter">${topic.vocab.length} слов темы · в повторении ${savedCount}</div>
        <button class="btn ghost sm" data-action="toggle-hide">${hide ? 'Показать переводы' : 'Скрыть переводы'}</button>
      </div>
      <button class="btn soft full" style="margin-bottom:11px" data-action="add-topic-words" data-id="${topic.id}" ${allSaved ? 'disabled' : ''}>
        ${allSaved ? '✓ Все слова темы в повторении' : '+ Добавить все слова темы'}
      </button>
      <div class="vocab-list ${hide ? 'hide-ru' : ''}">
        ${topic.vocab.map(word => {
          const key = word.es.toLowerCase();
          const saved = Boolean(state.words[key]);
          return `
            <div class="vocab-row" data-action="reveal-word">
              ${speakerButton(word.es)}
              <div class="vocab-main">
                <div class="vocab-es">${esc(word.es)}<span class="pos">${esc(word.pos)}</span></div>
                <div class="vocab-ru">${esc(word.ru)}</div>
              </div>
              <div class="vocab-actions">
                <button class="icon-mini ${saved ? 'saved' : ''}" data-action="toggle-save-word" data-key="${esc(key)}" aria-label="${saved ? 'Убрать из повторения' : 'Добавить в повторение'}">
                  ${saved ? ICON.bookmarkFill : ICON.bookmark}
                </button>
              </div>
            </div>`;
        }).join('')}
      </div>
      <div class="vocab-note">Нажмите на слово, чтобы открыть перевод, если он скрыт. Звёздочка добавляет слово в повторение.</div>`;
  }

  function renderPracticeTab(topic, ts) {
    const requiredCount = topic.vocab.filter(word => word.required).length;
    const practiceMax = Math.max(30, topic.exercises.length + requiredCount);
    return `
      <div class="practice-panel">
        <div class="practice-big-icon">🎯</div>
        <h3>Интенсивная практика</h3>
        <p>До ${practiceMax} заданий: грамматика темы, слова темы и повторение уже изученных тем. Слова из будущих тем не используются.</p>
        <div class="practice-facts">
          <div class="practice-fact"><b>до ${practiceMax}</b><span>заданий</span></div>
          <div class="practice-fact"><b>${ts.bestScore || 0}%</b><span>лучший</span></div>
          <div class="practice-fact"><b>до +${practiceMax * 3 + 15}</b><span>XP</span></div>
        </div>
        <button class="btn primary full" data-action="start-topic-practice" data-id="${topic.id}">Интенсив · до ${practiceMax}</button>
      </div>`;
  }

  /* ============================== review ============================== */

  function renderReview() {
    if (reviewState) {
      renderReviewSession();
      return;
    }
    const words = Object.values(state.words);
    const due = dueWords();
    const counts = { new: 0, learning: 0, known: 0 };
    words.forEach(word => {
      if (word.box === 0) counts.new++;
      else if (word.box < 3) counts.learning++;
      else counts.known++;
    });

    app.innerHTML = `
      ${topbar()}
      ${pageHeader('Повторение', 'Интервальное повторение: слова возвращаются именно тогда, когда вы почти начали их забывать.')}
      <section class="review-hero">
        <div class="review-hero-top">
          <div>
            <div class="eyebrow">Сегодня</div>
            <h2>${due.length ? `${due.length} ${wordForm(due.length, 'слово', 'слова', 'слов')} ${due.length === 1 ? 'ждёт' : 'ждут'}` : 'Всё повторено'}</h2>
            <p>${due.length ? 'Переверните карточку, вспомните перевод и оцените себя честно.' : 'Возвращайтесь завтра или добавьте новые слова из курса.'}</p>
          </div>
          <div class="review-due"><div><b>${due.length}</b><span>к повторению</span></div></div>
        </div>
        <div class="review-actions">
          <button class="btn" data-action="${due.length ? 'start-review' : 'start-review-all'}">${due.length ? 'Начать повторение' : 'Тренировать все'}</button>
          <button class="btn ghost-light" data-action="start-review-known">Выученные · ${counts.known}</button>
          <button class="btn ghost-light" data-action="start-review-all">Все, кроме выученных</button>
        </div>
      </section>

      <div class="deck-grid">
        <div class="deck-card new"><b>${counts.new}</b><span>Новые</span></div>
        <div class="deck-card learning"><b>${counts.learning}</b><span>Учу</span></div>
        <div class="deck-card known"><b>${counts.known}</b><span>Знаю</span></div>
      </div>

      ${words.length === 0 ? `
        <div class="review-empty">
          <div class="emoji">🌱</div>
          <h3>Пока пусто</h3>
          <p>Пройдите первую тему или добавьте слова из словаря — и они появятся здесь.</p>
          <a class="btn primary" href="#/course">Открыть курс</a>
        </div>` : ''}
    `;
  }

  function wordForm(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  function renderReviewSession() {
    if (reviewState.done) {
      renderReviewDone();
      return;
    }
    const key = reviewState.queue[reviewState.index];
    const word = state.words[key];
    if (!word) {
      reviewState.index++;
      if (reviewState.index >= reviewState.queue.length) reviewState.done = true;
      renderReviewSession();
      return;
    }
    const topic = getTopic(word.topicId);
    const topicTitle = word.topicTitle || word.packTitle || (topic ? topic.title : '');
    const total = reviewState.queue.length;
    const pct = Math.round(reviewState.index / total * 100);
    const example = topic ? findWordExample(topic, word.es) : null;

    app.innerHTML = `
      ${topbar()}
      <div class="topic-back-row" style="padding:8px 18px 0">
        <button class="back-btn" data-action="end-review">${ICON.arrowLeft} Выйти</button>
        <span class="pill">${reviewState.index + 1} / ${total}</span>
      </div>
      <div class="review-progress">
        <div class="review-progress-track"><div class="review-progress-fill" style="width:${pct}%"></div></div>
        <span class="review-progress-label">${pct}%</span>
      </div>

      <div class="flash-scene">
        <div class="flashcard ${reviewState.flipped ? 'flipped' : ''}" data-action="flip-card">
          <div class="flash-face flash-front">
            <div class="flash-tag">${esc(word.level)} · ${esc(word.pos)}</div>
            <div class="flash-word">${esc(word.es)}</div>
            <div style="margin-top:14px">${speakerButton(word.es)}</div>
            <div class="flash-hint">Нажмите, чтобы перевернуть</div>
          </div>
          <div class="flash-face flash-back">
            <div class="flash-tag">Перевод</div>
            <div class="flash-word">${esc(word.ru)}</div>
            <div class="flash-translation">${esc(word.es)}</div>
            ${example ? `<div class="flash-example">«${esc(example.es)}»</div>` : ''}
            <div class="flash-hint">${esc(topicTitle)}</div>
          </div>
        </div>
      </div>

      ${reviewState.flipped ? `
        <div class="rate-row">
          <button class="rate-btn again" data-action="rate-word" data-rate="again">Не помню <small>сегодня</small></button>
          <button class="rate-btn hard" data-action="rate-word" data-rate="hard">Смутно <small>завтра</small></button>
          <button class="rate-btn good" data-action="rate-word" data-rate="good">Помню <small>надолго</small></button>
        </div>` : `
        <div style="padding:0 16px">
          <button class="btn primary full" data-action="flip-card">Показать перевод</button>
        </div>`}

      <div class="tip-card" style="margin-bottom:26px">
        <b>Оценки.</b> «Не помню» — слово вернётся сегодня. «Смутно» — завтра. «Помню» — интервал вырастет до 3, 7, 16 или 35 дней.
      </div>`;
  }

  function renderReviewDone() {
    const c = reviewState.counts;
    const total = reviewState.queue.length;
    app.innerHTML = `
      ${topbar()}
      <div class="review-done">
        <div class="big">🎉</div>
        <h3>Повторение завершено</h3>
        <p>${total} ${wordForm(total, 'карточка', 'карточки', 'карточек')} · помню ${c.good} · смутно ${c.hard} · забыл ${c.again}</p>
        <div class="summary-stats">
          <div class="summary-stat"><b>${c.good}</b><span>помню</span></div>
          <div class="summary-stat"><b>${c.hard}</b><span>смутно</span></div>
          <div class="summary-stat"><b>${c.again}</b><span>забыл</span></div>
        </div>
        <button class="btn primary full" data-action="retry-review">Ещё раз</button>
        <button class="btn ghost full" style="margin-top:8px" data-action="end-review">К повторению</button>
      </div>`;
  }

  function startReview(all = false) {
    let queue = all
      ? Object.values(state.words).filter(word => (word.box || 0) < 3)
      : dueWords();
    if (!queue.length) {
      showToast('Нет новых или проблемных слов для повторения');
      return;
    }
    queue = shuffle(queue).sort((a, b) => all ? 0 : String(a.due).localeCompare(String(b.due)));
    reviewState = {
      queue: queue.slice(0, 20).map(word => word.key),
      index: 0,
      flipped: false,
      counts: { again: 0, hard: 0, good: 0 },
      done: false,
      all,
      known: false
    };
    renderRoute();
    window.scrollTo(0, 0);
  }

  function startReviewKnown() {
    const queue = shuffle(knownWords());
    if (!queue.length) {
      showToast('Выученных слов пока нет');
      return;
    }
    reviewState = {
      queue: queue.slice(0, 20).map(word => word.key),
      index: 0,
      flipped: false,
      counts: { again: 0, hard: 0, good: 0 },
      done: false,
      all: false,
      known: true
    };
    renderRoute();
    window.scrollTo(0, 0);
  }

  function rateWord(rate) {
    if (!reviewState || !reviewState.flipped) return;
    const key = reviewState.queue[reviewState.index];
    const word = state.words[key];
    if (!word) return;
    const today = todayKey();
    word.seen = (word.seen || 0) + 1;
    word.last = today;

    if (rate === 'again') {
      word.box = 0;
      word.due = today;
      reviewState.counts.again++;
    } else if (rate === 'hard') {
      word.box = Math.max(1, word.box || 1);
      word.due = addDaysKey(today, 1);
      reviewState.counts.hard++;
      addXp(1);
    } else {
      word.box = Math.min(5, (word.box || 0) + 1);
      word.due = addDaysKey(today, INTERVALS[word.box] || 1);
      reviewState.counts.good++;
      addXp(2);
    }
    saveState();

    reviewState.index++;
    reviewState.flipped = false;
    if (reviewState.index >= reviewState.queue.length) {
      reviewState.done = true;
    }
    renderReviewSession();
    window.scrollTo(0, 0);
  }

  function endReview() {
    reviewState = null;
    renderRoute();
    window.scrollTo(0, 0);
  }

  /* ============================== dictionary ============================== */

  function renderDictionary() {
    dicLimit = 200;
    app.innerHTML = `
      ${topbar()}
      ${pageHeader('Словарь', `${ALL_VOCAB.length} ${wordForm(ALL_VOCAB.length, 'слово', 'слова', 'слов')} курса. Ищите по-испански или по-русски, слушайте и добавляйте в повторение.`)}
      <div class="search-wrap">
        ${ICON.search}
        <input id="dicSearch" class="search-input" type="search" placeholder="Например: gracias или спасибо…" value="${esc(dicQuery)}" autocomplete="off">
        <button id="searchClear" class="search-clear ${dicQuery ? '' : 'hidden'}" data-action="clear-search" aria-label="Очистить">×</button>
      </div>
      <div class="dic-level-chips">
        <button class="chip ${dicLevel === 'all' ? 'active' : ''}" data-action="dic-level" data-level="all">Все</button>
        ${COURSE.map(level => `<button class="chip ${dicLevel === level.id ? 'active' : ''}" data-action="dic-level" data-level="${level.id}">${level.id}</button>`).join('')}
      </div>
      <div class="dictionary-meta">
        <span id="dicCount"></span>
        <span>${Object.keys(state.words).length} в повторении</span>
      </div>
      <div id="dicList" class="dic-list"></div>
      <div style="height:26px"></div>`;
    updateDicList();
  }

  function updateDicList() {
    const list = document.getElementById('dicList');
    const count = document.getElementById('dicCount');
    if (!list) return;
    const query = fold(dicQuery.trim());
    let words = ALL_VOCAB.filter(word => {
      if (dicLevel !== 'all' && word.level !== dicLevel) return false;
      if (!query) return true;
      return fold(word.es).includes(query) || fold(word.ru).includes(query);
    });
    const sortKey = word => fold(word.es).replace(/^[¿¡\s]+/, '');
    const rank = word => {
      if (!query) return 0;
      const es = fold(word.es);
      const ru = fold(word.ru);
      if (es === query || ru === query) return 0;
      if (es.startsWith(query) || ru.startsWith(query)) return 1;
      return 2;
    };
    words = words.slice().sort((a, b) => rank(a) - rank(b) || sortKey(a).localeCompare(sortKey(b), 'es'));

    if (count) count.textContent = `${words.length} ${wordForm(words.length, 'слово', 'слова', 'слов')}`;
    const clear = document.getElementById('searchClear');
    if (clear) clear.classList.toggle('hidden', !dicQuery);

    if (!words.length) {
      list.innerHTML = `<div class="dic-empty">Ничего не найдено. Попробуйте другое слово.</div>`;
      return;
    }

    const visible = words.slice(0, dicLimit);
    list.innerHTML = visible.map(word => {
      const saved = Boolean(state.words[word.key]);
      return `
        <button class="dic-row" data-action="open-word" data-key="${esc(word.key)}">
          <div class="dic-main">
            <div class="dic-es">${esc(word.es)} <span class="lv">${word.level}</span></div>
            <div class="dic-ru">${esc(word.ru)}</div>
          </div>
          <span class="dic-saved">${saved ? '★' : '＋'}</span>
        </button>`;
    }).join('');

    if (visible.length < words.length) {
      list.innerHTML += `
        <button class="dic-row dic-more" data-action="dic-more">
          Показать ещё · осталось ${words.length - visible.length}
        </button>`;
    }
  }

  /* ============================== stats ============================== */

  function renderStats() {
    const done = completedCount();
    const total = ALL_TOPICS.length;
    const words = Object.keys(state.words).length;
    const answers = state.answers;
    const totalAnswers = answers.correct + answers.wrong;
    const accuracy = totalAnswers ? Math.round(answers.correct / totalAnswers * 100) : 0;
    const unlocked = ACHIEVEMENTS.filter(a => a.test(state)).length;

    app.innerHTML = `
      ${topbar()}
      ${pageHeader('Прогресс', 'Серия, точность и достижения. Здесь видно, как накапливается язык.')}

      <section class="streak-card">
        <div class="eyebrow">Текущая серия</div>
        <div class="streak-main">
          <div class="streak-number">${state.streak.count}</div>
          <div class="streak-unit">${wordForm(state.streak.count, 'день', 'дня', 'дней')} подряд</div>
        </div>
        <p>${state.streak.count > 0
          ? `Сегодня ${dailyXp()} XP из цели ${state.dailyGoal}. Продолжайте — серия растёт.`
          : `Сделайте одно задание сегодня, чтобы начать серию. Цель — ${state.dailyGoal} XP.`}</p>
        <div class="heatmap">
          ${heatmapCells()}
        </div>
      </section>

      <div class="stats-grid">
        <div class="big-stat accent"><b>${state.xp}</b><span>XP всего</span></div>
        <div class="big-stat teal"><b>${words}</b><span>слов в повторении</span></div>
        <div class="big-stat gold"><b>${totalAnswers ? accuracy + '%' : '—'}</b><span>точность ответов</span></div>
        <div class="big-stat"><b>${done}/${total}</b><span>тем пройдено</span></div>
      </div>

      <div class="section-head">
        <h2>Уровни</h2>
        <span class="muted" style="font-size:11px;font-weight:700">${overallProgress()}% курса</span>
      </div>
      <div class="progress-list">
        ${COURSE.map(level => {
          const p = levelProgress(level);
          const d = level.topics.filter(topic => isTopicDone(topic.id)).length;
          return `
            <a class="progress-item" href="#/course/${level.id}" style="--lc:${level.color};text-decoration:none">
              <span class="badge">${level.id}</span>
              <span class="pbody">
                <span class="ptitle">${esc(level.ru)} <span>${d}/${level.topics.length} · ${p}%</span></span>
                <span class="ptrack"><span class="pfill" style="width:${p}%;display:block"></span></span>
              </span>
            </a>`;
        }).join('')}
      </div>

      <div class="section-head">
        <h2>Достижения</h2>
        <span class="muted" style="font-size:11px;font-weight:700">${unlocked} из ${ACHIEVEMENTS.length}</span>
      </div>
      <div class="achievements">
        ${ACHIEVEMENTS.map(a => {
          const isUnlocked = a.test(state);
          return `
            <div class="achievement ${isUnlocked ? 'unlocked' : 'locked'}">
              <div class="a-icon">${a.icon}</div>
              <div class="a-title">${a.title}</div>
              <div class="a-desc">${a.desc}</div>
            </div>`;
        }).join('')}
      </div>

      <div class="section-head">
        <h2>Ещё</h2>
      </div>
      <div class="settings-card" style="margin:0 16px 28px">
        <button class="settings-item" data-action="start-quick">
          <span class="si-left"><span class="si-icon">⚡</span> Быстрый тест</span>
          <span class="si-right">10 вопросов →</span>
        </button>
        <a class="settings-item" href="#/grammar" style="text-decoration:none">
          <span class="si-left"><span class="si-icon">📐</span> Грамматический справочник</span>
          <span class="si-right">правила →</span>
        </a>
        <a class="settings-item" href="#/dele" style="text-decoration:none">
          <span class="si-left"><span class="si-icon">🎓</span> DELE-тест</span>
          <span class="si-right">A1–C2 →</span>
        </a>
        <button class="settings-item" data-action="test-tts">
          <span class="si-left"><span class="si-icon">🔊</span> Проверить озвучку</span>
          <span class="si-right">Hola →</span>
        </button>
        <button class="settings-item" data-action="open-settings">
          <span class="si-left"><span class="si-icon">⚙️</span> Настройки</span>
          <span class="si-right">тема, цель дня →</span>
        </button>
        <a class="settings-item" href="#/dictionary" style="text-decoration:none">
          <span class="si-left"><span class="si-icon">📖</span> Словарь курса</span>
          <span class="si-right">${ALL_VOCAB.length} ${wordForm(ALL_VOCAB.length, 'слово', 'слова', 'слов')} →</span>
        </a>
      </div>`;
  }

  function heatmapCells() {
    const today = todayKey();
    const cells = [];
    for (let i = 27; i >= 0; i--) {
      const key = addDaysKey(today, -i);
      const xp = state.activity[key] || 0;
      let level = '';
      if (xp > 0) level = 'l1';
      if (xp >= 15) level = 'l2';
      if (xp >= 35) level = 'l3';
      if (xp >= 70) level = 'l4';
      const isToday = key === today;
      cells.push(`<span class="heat-cell ${level} ${isToday ? 'today' : ''}" title="${formatDateRu(key)} · ${xp} XP"></span>`);
    }
    return cells.join('');
  }

  /* ============================== DELE & grammar reference ============================== */

  function renderDele() {
    app.innerHTML = `
      ${topbar()}
      ${pageHeader('DELE-тест', 'Тренировочная тестовая часть: грамматика и лексика по уровням. 20 вопросов, 20 минут, порог 60%.')}
      <div class="topic-list" style="margin:0 16px">
        ${COURSE.map(level => `
          <button class="topic-card" data-action="start-dele" data-level="${level.id}" style="--lc:${level.color};width:100%;text-align:left;font-family:inherit">
            <div class="topic-icon" style="font-family:var(--font-display);font-weight:700;color:${level.color}">${level.id}</div>
            <div class="topic-info">
              <div class="topic-title">DELE ${level.id} · ${esc(level.ru)}</div>
              <div class="topic-es">${level.topics.length} ${wordForm(level.topics.length, 'тема', 'темы', 'тем')} уровня</div>
              <div class="topic-meta"><span>20 вопросов</span><span class="dot"></span><span>20 минут</span><span class="dot"></span><span>порог 60%</span></div>
            </div>
            <div class="topic-status">→</div>
          </button>`).join('')}
      </div>
      <div class="tip-card" style="margin-top:16px;margin-bottom:28px">
        <b>Это тренировочный тест.</b> Он проверяет грамматику и лексику уровня и не заменяет официальный экзамен DELE. В конце показывается результат и разбор ошибок.
      </div>`;
  }

  function grammarEntries() {
    return GRAMMAR_TOPIC_IDS.map(id => getTopic(id)).filter(Boolean);
  }

  function renderGrammar() {
    app.innerHTML = `
      ${topbar()}
      ${pageHeader('Грамматический справочник', 'Все ключевые правила курса в одном месте. Найдите тему по названию, уровню или грамматическому явлению.')}
      <div class="search-wrap">
        ${ICON.search}
        <input id="grammarSearch" class="search-input" type="search" placeholder="Например: subjuntivo, past tense, ser/estar…" value="${esc(grammarQuery)}" autocomplete="off">
      </div>
      <div class="dic-level-chips">
        <button class="chip ${grammarLevel === 'all' ? 'active' : ''}" data-action="grammar-level" data-level="all">Все</button>
        ${COURSE.map(level => `<button class="chip ${grammarLevel === level.id ? 'active' : ''}" data-action="grammar-level" data-level="${level.id}">${level.id}</button>`).join('')}
      </div>
      <div class="dictionary-meta">
        <span id="grammarCount"></span>
        <a class="save-all" href="#/course" style="text-decoration:none">Весь курс →</a>
      </div>
      <div id="grammarList" class="topic-list" style="margin:0 16px 26px"></div>`;
    updateGrammarList();
  }

  function updateGrammarList() {
    const list = document.getElementById('grammarList');
    const count = document.getElementById('grammarCount');
    if (!list) return;
    const query = fold(grammarQuery.trim());
    const entries = grammarEntries().filter(topic => {
      if (grammarLevel !== 'all' && topic.level !== grammarLevel) return false;
      if (!query) return true;
      const haystack = [topic.title, topic.es, topic.goal, ...topic.theory.map(section => section.title)].join(' ');
      return fold(haystack).includes(query);
    });
    if (count) count.textContent = `${entries.length} ${wordForm(entries.length, 'правило', 'правила', 'правил')}`;
    if (!entries.length) {
      list.innerHTML = '<div class="dic-empty" style="border:1px solid var(--line);border-radius:18px;background:var(--card)">Ничего не найдено. Попробуйте другой запрос.</div>';
      return;
    }
    list.innerHTML = entries.map(topic => {
      const firstSection = topic.theory[0];
      return `
        <a class="topic-card" href="#/topic/${topic.id}/theory" style="--lc:${topic.color}">
          <div class="topic-icon">${topic.icon}</div>
          <div class="topic-info">
            <div class="topic-title">${esc(topic.title)}</div>
            <div class="topic-es">${esc(topic.es)}</div>
            <div class="topic-meta"><span>${topic.level}</span><span class="dot"></span><span>${esc(firstSection ? firstSection.title : topic.goal)}</span></div>
          </div>
          <div class="topic-status">→</div>
        </a>`;
    }).join('');
  }

  /* ============================== settings & onboarding ============================== */

  function openSettings() {
    const theme = state.settings.theme;
    overlayRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="sheet" data-action="noop">
          <div class="sheet-handle"></div>
          <div class="sheet-head">
            <div>
              <h2 class="sheet-title">Настройки</h2>
              <p class="sheet-sub">Тема, цель и данные приложения</p>
            </div>
            <button class="sheet-close" data-action="close-modal" aria-label="Закрыть">×</button>
          </div>

          <div class="setting-group">
            <div class="setting-label">Тема оформления</div>
            <div class="theme-swatches">
              <button class="theme-swatch ${theme === 'light' ? 'active' : ''}" data-action="set-theme" data-theme="light">Светлая</button>
              <button class="theme-swatch ${theme === 'dark' ? 'active' : ''}" data-action="set-theme" data-theme="dark">Тёмная</button>
              <button class="theme-swatch ${theme === 'auto' ? 'active' : ''}" data-action="set-theme" data-theme="auto">Системная</button>
            </div>
          </div>

          <div class="setting-group">
            <div class="setting-label">Цель дня</div>
            <div class="seg">
              ${[20, 50, 100].map(goal => `
                <button class="${state.dailyGoal === goal ? 'active' : ''}" data-action="set-goal" data-goal="${goal}">${goal} XP</button>
              `).join('')}
            </div>
          </div>

          <div class="setting-group">
            <div class="setting-label">Словарь</div>
            <button class="settings-item" style="padding:12px 0" data-action="toggle-translations">
              <span class="si-left">Показывать переводы в темах</span>
              <span class="si-right">${state.settings.hideTranslations ? 'скрыты' : 'видны'}</span>
            </button>
            <button class="settings-item" style="padding:12px 0;border-bottom:none" data-action="test-tts">
              <span class="si-left">Проверить озвучку</span>
              <span class="si-right">Hola, ¿qué tal? →</span>
            </button>
            <p class="onboarding-note" style="text-align:left;margin:4px 0 0">На Android используется системный TTS. Если испанского голоса нет, приложение предложит его установить.</p>
          </div>

          <div class="setting-group">
            <div class="setting-label">Прогресс</div>
            <button class="danger-btn" data-action="reset-progress">Сбросить весь прогресс</button>
          </div>

          <p class="onboarding-note">Español C2 · ${COURSE.length} уровней · ${ALL_TOPICS.length} ${wordForm(ALL_TOPICS.length, 'тема', 'темы', 'тем')} · ${ALL_VOCAB.length} ${wordForm(ALL_VOCAB.length, 'слово', 'слова', 'слов')}<br>Работает офлайн. Прогресс хранится на устройстве.</p>
        </div>
      </div>`;
    document.body.classList.add('lock');
  }

  function closeModal() {
    overlayRoot.innerHTML = '';
    if (!session) document.body.classList.remove('lock');
  }

  function showOnboarding() {
    overlayRoot.innerHTML = `
      <div class="onboarding">
        <div class="onboarding-inner">
          <div class="onboarding-logo">es</div>
          <h1>Испанский<br><em>с нуля до C2</em></h1>
          <p class="onboarding-lead">${ALL_TOPICS.length} ${wordForm(ALL_TOPICS.length, 'тема', 'темы', 'тем')} с грамматикой, живыми примерами и упражнениями. ${ALL_VOCAB.length} ${wordForm(ALL_VOCAB.length, 'слово', 'слова', 'слов')} автоматически попадают в интервальное повторение.</p>

          <div class="onboarding-points">
            <div class="onboarding-point"><span class="op-icon">🧭</span> Понятный путь A0 → A1 → A2 → B1 → B2 → C1 → C2</div>
            <div class="onboarding-point"><span class="op-icon">🎯</span> Практика с объяснением каждой ошибки</div>
            <div class="onboarding-point"><span class="op-icon">🎧</span> Озвучка слов и фраз, словарь и повторение</div>
          </div>

          <div class="onboarding-goal">
            <div class="setting-label">Сколько XP в день?</div>
            <div class="goal-grid">
              ${[20, 50, 100].map(goal => `
                <button class="goal-option ${obGoal === goal ? 'active' : ''}" data-action="ob-goal" data-goal="${goal}">
                  <b>${goal}</b><span>${goal === 20 ? 'легко' : goal === 50 ? 'норма' : 'серьёзно'}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="onboarding-footer">
            <button class="btn primary full" data-action="ob-start">Начать учить испанский</button>
            <p class="onboarding-note">Цель можно изменить в настройках в любой момент.</p>
          </div>
        </div>
      </div>`;
  }

  function setGoal(goal) {
    state.dailyGoal = goal;
    obGoal = goal;
    saveState();
  }

  /* ============================== practice session ============================== */

  function buildVocabChoice(word, pool, direction, topicId) {
    const useRu = direction === 'ru-es';
    const field = useRu ? 'es' : 'ru';
    const correct = word[field];
    const seen = new Set([correct]);
    const distractors = [];
    for (const candidate of shuffle(pool)) {
      const value = candidate[field];
      if (!value || seen.has(value)) continue;
      seen.add(value);
      distractors.push(value);
      if (distractors.length === 3) break;
    }
    const options = shuffle([correct, ...distractors]);
    return {
      type: 'choice',
      prompt: useRu
        ? `Как сказать по-испански: <b>«${esc(word.ru)}»</b>?`
        : `Что означает <b>«${esc(word.es)}»</b>?`,
      options,
      answer: options.indexOf(correct),
      why: `${word.es} — ${word.ru}.`,
      topicId
    };
  }

  const ORDER_DECOYS = [
    'no', 'muy', 'también', 'siempre', 'nunca', 'porque', 'pero', 'ya',
    'aquí', 'mañana', 'con', 'sin', 'por', 'para', 'más', 'menos',
    'ahora', 'luego', 'así', 'bien', 'otro', 'nada', 'todo', 'casi',
    'cuando', 'donde'
  ];

  function prepareOrderExercise(exercise, pool = []) {
    if (!exercise || exercise.type !== 'order') return exercise;
    const used = new Set(exercise.words.map(word => String(word).toLowerCase()));
    const candidates = shuffle([
      ...pool.map(word => String(word.es || '').split(/\s+/)[0].toLowerCase()),
      ...ORDER_DECOYS
    ]).filter(word => word && /^[a-záéíóúüñ]+$/i.test(word) && !used.has(word));
    const decoys = [];
    for (const candidate of candidates) {
      if (decoys.length >= 2) break;
      if (decoys.some(word => word.toLowerCase() === candidate)) continue;
      decoys.push(candidate);
      used.add(candidate);
    }
    return {
      ...exercise,
      words: shuffle([...exercise.words, ...decoys]),
      decoys: decoys.length > 0
    };
  }

  function buildListenChoice(word, pool, field = 'ru') {
    const correct = word[field];
    const seen = new Set([correct]);
    const distractors = [];
    for (const candidate of shuffle(pool)) {
      const value = candidate[field];
      if (!value || seen.has(value)) continue;
      seen.add(value);
      distractors.push(value);
      if (distractors.length === 3) break;
    }
    const options = shuffle([correct, ...distractors]);
    return {
      type: 'listen',
      audio: word.es,
      prompt: field === 'ru' ? 'Что означает это слово?' : 'Какое слово вы услышали?',
      options,
      answer: options.indexOf(correct),
      why: `${word.es} — ${word.ru}.`
    };
  }

  function buildTopicItems(topic, intense = false) {
    const grammar = topic.exercises.map(exercise =>
      prepareOrderExercise({ ...exercise, topicId: topic.id }, topic.vocab)
    );
    const topicIndex = ALL_TOPICS.findIndex(item => item.id === topic.id);
    const topicWords = shuffle(topic.vocab.map(word =>
      getVocabByKey(word.es.toLowerCase()) || {
        es: word.es, ru: word.ru, pos: word.pos, key: word.es.toLowerCase()
      }
    ));
    const topicKeys = new Set(topicWords.map(word => word.key));
    const studiedTopicIds = new Set(
      ALL_TOPICS.slice(0, topicIndex + 1)
        .filter(item => item.id === topic.id || topicWasStudied(item.id))
        .map(item => item.id)
    );
    const allowedKeys = new Set(topicKeys);
    ALL_VOCAB.forEach(word => {
      if (studiedTopicIds.has(word.topicId) || state.words[word.key]) allowedKeys.add(word.key);
    });
    const allowedPool = ALL_VOCAB.filter(word => allowedKeys.has(word.key));
    const requiredWords = topic.vocab
      .filter(word => word.required)
      .map(word => getVocabByKey(word.es.toLowerCase()) || {
        es: word.es, ru: word.ru, pos: word.pos, key: word.es.toLowerCase()
      })
      .filter((word, index, list) => list.findIndex(item => item.key === word.key) === index);
    const requiredKeys = new Set(requiredWords.map(word => word.key));
    const usedDirections = new Set();
    const usedPrompts = new Set(grammar.map(exercise => exercise.prompt));
    const target = intense ? Math.max(30, grammar.length + requiredWords.length) : null;
    const items = [...grammar];

    const addVocabQuestion = (word, direction) => {
      const directionKey = word.key + '|' + direction;
      if (usedDirections.has(directionKey)) return false;
      usedDirections.add(directionKey);
      const pool = allowedPool.filter(candidate => candidate.key !== word.key);
      items.push(buildVocabChoice(
        word,
        pool.length >= 8 ? pool : topicWords,
        direction,
        topic.id
      ));
      return true;
    };

    const currentCount = intense ? 12 : 3;
    if (intense) {
      // Гарантируем вопрос на каждое обязательное слово (позиции, порядковые, дни).
      for (const word of requiredWords) {
        addVocabQuestion(word, usedDirections.size % 2 === 0 ? 'es-ru' : 'ru-es');
      }
    }

    let addedCurrent = 0;
    const currentLimit = intense ? Math.min(target, grammar.length + requiredWords.length + currentCount) : currentCount;
    for (const word of topicWords) {
      if (addedCurrent >= currentCount || items.length >= currentLimit) break;
      if (requiredKeys.has(word.key)) continue;
      const direction = usedDirections.size % 2 === 0 ? 'ru-es' : 'es-ru';
      if (addVocabQuestion(word, direction)) addedCurrent++;
    }

    if (!intense) return shuffle(items);

    const previousExercises = ALL_TOPICS.slice(0, Math.max(0, topicIndex))
      .filter(previous => topicWasStudied(previous.id))
      .flatMap(previous => previous.exercises.map(exercise => ({ ...exercise, topicId: previous.id })));
    const grammarSlots = Math.max(0, Math.min(9, target - items.length));
    const reviewGrammar = shuffle(previousExercises)
      .filter(exercise => !usedPrompts.has(exercise.prompt))
      .slice(0, grammarSlots);
    reviewGrammar.forEach(exercise => usedPrompts.add(exercise.prompt));
    items.push(...reviewGrammar);

    // Только изученная лексика: текущая тема, пройденные темы и слова из повторения.
    const reviewPool = allowedPool.filter(word => !topicKeys.has(word.key));
    for (const word of shuffle(reviewPool)) {
      if (items.length >= target) break;
      addVocabQuestion(word, usedDirections.size % 2 === 0 ? 'es-ru' : 'ru-es');
    }

    // Если изученных слов мало, повторяем слова текущей темы в обратном направлении.
    for (const word of topicWords) {
      if (items.length >= target) break;
      addVocabQuestion(word, usedDirections.size % 2 === 0 ? 'es-ru' : 'ru-es');
    }

    return shuffle(items.slice(0, target));
  }

  function buildDrillItems(topic) {
    const topicWords = shuffle(topic.vocab.map(word =>
      getVocabByKey(word.es.toLowerCase()) || {
        es: word.es, ru: word.ru, pos: word.pos, key: word.es.toLowerCase()
      }
    ));
    const topicKeys = new Set(topicWords.map(word => word.key));
    const allowedKeys = new Set(topicKeys);
    ALL_TOPICS
      .filter(item => topicWasStudied(item.id) || item.id === topic.id)
      .forEach(item => {
        ALL_VOCAB.filter(word => word.topicId === item.id).forEach(word => allowedKeys.add(word.key));
      });
    Object.keys(state.words).forEach(key => allowedKeys.add(key));
    const pool = ALL_VOCAB.filter(word => allowedKeys.has(word.key));
    return topicWords.slice(0, 12).map((word, index) =>
      buildVocabChoice(word, pool.length >= 8 ? pool : topicWords, index % 2 === 0 ? 'ru-es' : 'es-ru', topic.id)
    );
  }

  function buildQuickItems() {
    const saved = Object.values(state.words)
      .map(word => getVocabByKey(word.key))
      .filter(Boolean);
    const studiedTopicIds = new Set(
      ALL_TOPICS.filter(topic => topicWasStudied(topic.id)).map(topic => topic.id)
    );
    const learned = ALL_VOCAB.filter(word => studiedTopicIds.has(word.topicId));
    const pool = saved.length >= 6 ? saved : (learned.length ? learned : saved);
    if (!pool.length) return [];

    const allowedKeys = new Set(saved.map(word => word.key));
    learned.forEach(word => allowedKeys.add(word.key));
    const studyPool = ALL_VOCAB.filter(word => allowedKeys.has(word.key));
    const picked = shuffle(pool).slice(0, 8);
    const items = picked.map((word, index) =>
      buildVocabChoice(
        word,
        studyPool.length >= 8 ? studyPool : picked,
        index % 2 === 0 ? 'es-ru' : 'ru-es',
        word.topicId
      )
    );

    const doneTopics = ALL_TOPICS.filter(topic => isTopicDone(topic.id));
    if (doneTopics.length) {
      const extras = shuffle(doneTopics.flatMap(topic =>
        topic.exercises.map(exercise => prepareOrderExercise({ ...exercise, topicId: topic.id }, topic.vocab))
      )).slice(0, 3);
      items.push(...extras);
    }
    return shuffle(items).slice(0, 10);
  }

  function buildTopicExamItems(topic) {
    const grammar = topic.exercises.map(exercise =>
      prepareOrderExercise({ ...exercise, topicId: topic.id }, topic.vocab)
    );
    const words = shuffle(topic.vocab.map(word =>
      getVocabByKey(word.es.toLowerCase()) || {
        es: word.es, ru: word.ru, pos: word.pos, key: word.es.toLowerCase()
      }
    ));
    const pool = words.length >= 8 ? words : ALL_VOCAB.filter(word => word.level === topic.level);
    const vocabItems = [];
    for (const word of words) {
      vocabItems.push(buildVocabChoice(word, pool, 'es-ru', topic.id));
      vocabItems.push(buildVocabChoice(word, pool, 'ru-es', topic.id));
      vocabItems.push({
        type: 'translate',
        prompt: `Напишите по-испански: «${esc(word.ru)}»`,
        answers: [word.es],
        why: `${word.es} — ${word.ru}.`,
        topicId: topic.id
      });
      vocabItems.push(buildListenChoice(word, pool, 'ru'));
      vocabItems.push(buildListenChoice(word, pool, 'es'));
    }
    const vocabulary = shuffle(vocabItems).slice(0, Math.max(0, 50 - grammar.length));
    return shuffle([...grammar, ...vocabulary]).slice(0, 50);
  }

  function buildDeleItems(levelId) {
    const level = getLevel(levelId);
    if (!level) return [];
    const levelTopics = level.topics;
    const words = shuffle(levelTopics.flatMap(topic =>
      topic.vocab.map(word => ({
        ...(getVocabByKey(word.es.toLowerCase()) || {
          es: word.es, ru: word.ru, pos: word.pos, key: word.es.toLowerCase()
        }),
        topicId: topic.id
      }))
    ));
    const pool = words.length >= 8 ? words : ALL_VOCAB.filter(word => word.level === levelId);
    const grammar = shuffle(levelTopics.flatMap(topic =>
      topic.exercises.map(exercise =>
        prepareOrderExercise({ ...exercise, topicId: topic.id }, topic.vocab)
      )
    )).slice(0, 10);
    const vocabulary = words.slice(0, 10).map((word, index) => {
      if (index % 3 === 2) return buildListenChoice(word, pool, 'ru');
      return buildVocabChoice(word, pool, index % 2 === 0 ? 'es-ru' : 'ru-es', word.topicId);
    });
    return shuffle([...grammar, ...vocabulary]).slice(0, 20);
  }

  function startTopicExam(id) {
    const topic = getTopic(id);
    if (!topic) return;
    startSession({
      title: `Контрольный тест · ${topic.level} · ${topic.title}`,
      items: buildTopicExamItems(topic),
      source: 'topic-exam',
      topicId: id,
      exam: true,
      passThreshold: 1,
      restart: { kind: 'topic-exam', id }
    });
  }

  function startDele(levelId) {
    const level = getLevel(levelId);
    if (!level) return;
    const items = buildDeleItems(levelId);
    if (items.length < 5) {
      showToast('Для этого уровня пока недостаточно вопросов');
      return;
    }
    startSession({
      title: `DELE ${level.id} · грамматика и лексика`,
      items,
      source: 'dele',
      exam: true,
      passThreshold: 0.6,
      timeLimit: 20 * 60,
      deleLevel: level.id,
      restart: { kind: 'dele', level: level.id }
    });
  }

  function startTopicPractice(id, intense = true) {
    const topic = getTopic(id);
    if (!topic) return;
    startSession({
      title: `${topic.level} · ${topic.title}`,
      items: buildTopicItems(topic, intense),
      source: 'topic',
      topicId: id,
      restart: { kind: 'topic', id, intense }
    });
  }

  function startTopicFast(id) {
    startTopicPractice(id, false);
  }

  function startDrill(id) {
    const topic = getTopic(id);
    if (!topic) return;
    startSession({
      title: `Слова · ${topic.title}`,
      items: buildDrillItems(topic),
      source: 'drill',
      topicId: id,
      restart: { kind: 'drill', id }
    });
  }

  function startQuick() {
    const items = buildQuickItems();
    if (!items.length) {
      showToast('Пока нет вопросов — начните с первой темы');
      return;
    }
    startSession({
      title: 'Быстрый тест',
      items,
      source: 'quick',
      topicId: null,
      restart: { kind: 'quick' }
    });
  }

  function formatSessionTime(seconds) {
    const safe = Math.max(0, Number(seconds) || 0);
    const minutes = Math.floor(safe / 60);
    const rest = String(safe % 60).padStart(2, '0');
    return `${minutes}:${rest}`;
  }

  function clearSessionTimer() {
    if (sessionTimer) {
      clearInterval(sessionTimer);
      sessionTimer = null;
    }
  }

  function startSessionTimer() {
    clearSessionTimer();
    if (!session || !session.timeLimit) return;
    sessionTimer = setInterval(() => {
      if (!session || session.finished) {
        clearSessionTimer();
        return;
      }
      session.timeLeft = Math.max(0, session.timeLeft - 1);
      const timerEl = document.getElementById('sessionTimer');
      if (timerEl) timerEl.textContent = `⏱ ${formatSessionTime(session.timeLeft)}`;
      if (session.timeLeft <= 0) {
        clearSessionTimer();
        finishSession();
      }
    }, 1000);
  }

  function startSession(config) {
    session = {
      title: config.title,
      items: config.items,
      source: config.source,
      topicId: config.topicId || null,
      restart: config.restart,
      index: 0,
      correct: 0,
      wrong: 0,
      xp: 0,
      finished: false,
      exam: Boolean(config.exam),
      passThreshold: config.passThreshold != null ? config.passThreshold : null,
      timeLimit: config.timeLimit || null,
      timeLeft: config.timeLimit || null,
      deleLevel: config.deleLevel || null,
      enter: true,
      ui: freshUi(config.items[0])
    };
    document.body.classList.add('lock');
    renderSession();
    startSessionTimer();
  }

  function freshUi(item) {
    return {
      selected: null,
      input: '',
      built: [],
      checked: false,
      correct: false,
      revealed: false
    };
  }

  function currentItem() {
    return session ? session.items[session.index] : null;
  }

  function canCheck(item, ui) {
    if (!item || ui.checked) return false;
    if (item.type === 'choice' || item.type === 'listen') return ui.selected !== null;
    if (item.type === 'fill' || item.type === 'translate') return ui.input.trim().length > 0;
    if (item.type === 'order') return ui.built.length > 0;
    return false;
  }

  function updateChoiceSelection() {
    if (!session) return;
    const item = currentItem();
    if (!item) return;
    document.querySelectorAll('.option').forEach((option, index) => {
      const selected = index === session.ui.selected;
      option.classList.toggle('selected', selected);
      option.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    const check = document.getElementById('sessionCheckBtn');
    if (check) check.disabled = !canCheck(item, session.ui);
  }

  function typeLabel(type) {
    return {
      choice: 'Выбор варианта',
      fill: 'Заполните пропуск',
      order: 'Соберите фразу',
      translate: 'Перевод',
      listen: 'Аудирование'
    }[type] || 'Задание';
  }

  function renderSession() {
    if (!session) {
      overlayRoot.innerHTML = '';
      return;
    }
    if (session.finished) {
      renderSessionSummary();
      return;
    }
    const item = currentItem();
    const ui = session.ui;
    const total = session.items.length;
    const pct = Math.round(session.index / total * 100);
    const isLast = session.index === total - 1;
    const checkable = canCheck(item, ui);
    const metaRight = session.exam
      ? `${session.index + 1} / ${total}${session.timeLimit ? ` · <span id="sessionTimer" class="session-timer">⏱ ${formatSessionTime(session.timeLeft)}</span>` : ''}`
      : `${session.index + 1} / ${total} · <span class="session-xp">⭐ ${session.xp} XP</span>`;

    overlayRoot.innerHTML = `
      <div class="session${session.enter ? ' enter' : ''}">
        <div class="session-shell">
          <div class="session-top">
            <button class="session-close" data-action="close-session" aria-label="Закрыть">×</button>
            <div class="session-progress-wrap">
              <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
              <div class="session-progress-meta">
                <span>${esc(session.title)}</span>
                <span>${metaRight}</span>
              </div>
            </div>
          </div>

          <div class="session-body">
            <div class="session-inner">
              <div class="question-tag">${typeLabel(item.type)}</div>
              <h2 class="question-text">${item.prompt}</h2>
              ${renderAnswerArea(item, ui)}
              ${ui.checked && !session.exam ? renderFeedback(item, ui) : ''}
            </div>
          </div>

          <div class="session-footer">
            ${ui.checked
              ? `<button class="btn primary" data-action="next-question">${isLast ? 'К результатам' : 'Дальше'} →</button>`
              : `<button class="btn primary" id="sessionCheckBtn" data-action="check-answer" ${checkable ? '' : 'disabled'}>${session.exam ? 'Ответить' : 'Проверить'}</button>`}
          </div>
        </div>
      </div>`;

    session.enter = false;

    if (item.type === 'fill' || item.type === 'translate') {
      const input = document.getElementById('answerInput');
      if (input) setTimeout(() => input.focus({ preventScroll: true }), 80);
    }
  }

  function renderOrderArea(item, ui) {
    const builtWords = ui.built.map(index => item.words[index]);
    const used = new Set(ui.built);
    return `
      <div class="order-area">
        ${item.decoys ? '<div class="question-hint">Здесь есть лишние слова — выберите только те, что нужны для фразы.</div>' : ''}
        <div class="order-answer">
          ${builtWords.length
            ? builtWords.map((word, position) => `<button class="word-chip in-answer" data-action="word-remove" data-idx="${ui.built[position]}" ${ui.checked ? 'disabled' : ''}>${esc(word)}</button>`).join('')
            : '<span class="placeholder">Нажимайте на слова ниже, чтобы собрать фразу</span>'}
        </div>
        <div class="order-bank">
          ${item.words.map((word, index) => `
            <button class="word-chip ${used.has(index) ? 'used' : ''}" data-action="word-add" data-idx="${index}" ${(used.has(index) || ui.checked) ? 'disabled' : ''}>${esc(word)}</button>
          `).join('')}
        </div>
      </div>`;
  }

  function updateOrderState() {
    if (!session) return;
    const item = currentItem();
    if (!item || item.type !== 'order') return;
    const current = document.querySelector('.order-area');
    if (current) current.outerHTML = renderOrderArea(item, session.ui);
    const check = document.getElementById('sessionCheckBtn');
    if (check) check.disabled = !canCheck(item, session.ui);
  }

  function renderAnswerArea(item, ui) {
    if (item.type === 'choice') {
      return `<div class="answer-options">
        ${item.options.map((option, index) => {
          let cls = '';
          if (ui.checked) {
            if (index === item.answer) cls = 'correct';
            else if (ui.selected === index) cls = 'wrong';
          } else if (ui.selected === index) cls = 'selected';
          return `<button class="option ${cls}" data-action="pick-option" data-idx="${index}" aria-pressed="${ui.selected === index}" ${ui.checked ? 'disabled' : ''}>
            <span class="opt-letter">${String.fromCharCode(65 + index)}</span>
            <span>${esc(option)}</span>
          </button>`;
        }).join('')}
      </div>`;
    }

    if (item.type === 'fill' || item.type === 'translate') {
      return `
        <div class="fill-wrap">
          <input id="answerInput" class="fill-input ${ui.checked ? (ui.correct ? 'correct' : 'wrong') : ''}"
            type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false"
            placeholder="Введите ответ…" value="${esc(ui.input)}" ${ui.checked ? 'disabled' : ''}>
          ${item.hint ? `<div class="question-hint">Подсказка: ${esc(item.hint)}</div>` : ''}
        </div>`;
    }

    if (item.type === 'order') {
      return renderOrderArea(item, ui);
    }

    if (item.type === 'listen') {
      return `
        <div class="audio-box">
          <button class="audio-play" data-action="play-audio" data-text="${encodeText(item.audio)}" aria-label="Прослушать">${ICON.play}</button>
          <div class="audio-text">
            ${ui.revealed ? `<div class="audio-transcript">${esc(item.audio)}</div>` : 'Нажмите, чтобы услышать фразу'}
            <div style="margin-top:4px">${ui.revealed ? 'Теперь выберите перевод' : 'Можно прослушать несколько раз'}</div>
          </div>
          <button class="btn ghost" data-action="toggle-transcript">${ui.revealed ? 'Скрыть' : 'Показать текст'}</button>
        </div>
        <div class="answer-options">
          ${item.options.map((option, index) => {
            let cls = '';
            if (ui.checked) {
              if (index === item.answer) cls = 'correct';
              else if (ui.selected === index) cls = 'wrong';
            } else if (ui.selected === index) cls = 'selected';
            return `<button class="option ${cls}" data-action="pick-option" data-idx="${index}" ${ui.checked ? 'disabled' : ''}>
              <span class="opt-letter">${String.fromCharCode(65 + index)}</span>
              <span>${esc(option)}</span>
            </button>`;
          }).join('')}
        </div>`;
    }
    return '';
  }

  function correctAnswer(item) {
    if (item.type === 'choice' || item.type === 'listen') return item.options[item.answer];
    if (item.type === 'fill' || item.type === 'translate') return item.answers[0];
    if (item.type === 'order') return item.answer;
    return '';
  }

  function renderFeedback(item, ui) {
    return `
      <div class="feedback ${ui.correct ? 'ok' : 'bad'}">
        <b>${ui.correct ? '¡Correcto! Всё верно.' : 'Пока не точно.'}</b>
        <span>${item.why || ''}</span>
        ${!ui.correct ? `<span class="correct-answer">Правильный ответ: <b>${esc(correctAnswer(item))}</b></span>` : ''}
      </div>`;
  }

  function applyCheckedState(item) {
    const ui = session.ui;
    const exam = session.exam;

    if (item.type === 'choice' || item.type === 'listen') {
      document.querySelectorAll('.option').forEach((option, index) => {
        option.classList.remove('selected');
        option.disabled = true;
        if (exam) {
          if (index === ui.selected) option.classList.add('selected');
        } else {
          if (index === item.answer) option.classList.add('correct');
          else if (index === ui.selected) option.classList.add('wrong');
        }
      });
    } else if (item.type === 'fill' || item.type === 'translate') {
      const input = document.getElementById('answerInput');
      if (input) {
        if (!exam) input.classList.add(ui.correct ? 'correct' : 'wrong');
        input.disabled = true;
      }
    } else if (item.type === 'order') {
      document.querySelectorAll('[data-action="word-add"], [data-action="word-remove"]').forEach(button => {
        button.disabled = true;
      });
      const answer = document.querySelector('.order-answer');
      if (answer && !exam) answer.classList.add(ui.correct ? 'correct' : 'wrong');
    }

    if (!exam) {
      const inner = document.querySelector('.session-inner');
      if (inner) inner.insertAdjacentHTML('beforeend', renderFeedback(item, ui));
    }

    const footer = document.querySelector('.session-footer');
    if (footer) {
      const isLast = session.index === session.items.length - 1;
      footer.innerHTML = `<button class="btn primary" data-action="next-question">${isLast ? 'К результатам' : 'Дальше'} →</button>`;
    }

    const xp = document.querySelector('.session-xp');
    if (xp) xp.textContent = `⭐ ${session.xp} XP`;
  }

  function handleCheck() {
    if (!session || session.finished) return;
    const item = currentItem();
    const ui = session.ui;
    if (!item || ui.checked || !canCheck(item, ui)) return;

    let correct = false;
    if (item.type === 'choice' || item.type === 'listen') {
      correct = ui.selected === item.answer;
    } else if (item.type === 'fill' || item.type === 'translate') {
      const given = normalizeAnswer(ui.input);
      correct = item.answers.some(answer => normalizeAnswer(answer) === given);
    } else if (item.type === 'order') {
      correct = normalizeAnswer(ui.built.map(index => item.words[index]).join(' ')) === normalizeAnswer(item.answer);
    }

    ui.checked = true;
    ui.correct = correct;
    if (correct) {
      session.correct++;
      state.answers.correct++;
      if (!session.exam) {
        session.xp += 3;
        addXp(3);
      } else {
        saveState();
      }
    } else {
      session.wrong++;
      state.answers.wrong++;
      saveState();
    }
    applyCheckedState(item);
  }

  function nextQuestion() {
    if (!session || session.finished) return;
    if (session.index + 1 >= session.items.length) {
      finishSession();
      return;
    }
    session.index++;
    session.ui = freshUi(currentItem());
    renderSession();
    window.scrollTo(0, 0);
  }

  function finishSession() {
    if (!session || session.finished) return;
    clearSessionTimer();
    session.finished = true;
    const total = session.items.length;
    const score = total ? Math.round(session.correct / total * 100) : 0;
    const isTopicPractice = session.source === 'topic';
    const isTopicExam = session.source === 'topic-exam';
    let bonus = 0;
    let addedWords = 0;

    if (isTopicPractice || isTopicExam || session.source === 'drill') {
      const topic = getTopic(session.topicId);
      if (topic) {
        if (isTopicPractice || isTopicExam) {
          const ts = topicState(topic.id);
          ts.bestScore = Math.max(ts.bestScore || 0, score);
          if (isTopicPractice && score >= 60 && !ts.completed) {
            ts.completed = true;
            bonus = 15;
            session.xp += bonus;
            addXp(bonus);
          }
          if (isTopicExam && score === 100 && !ts.completed) {
            ts.completed = true;
            bonus = 15;
            session.xp += bonus;
            addXp(bonus);
          }
        }
        addedWords = addTopicWords(topic);
      }
    }

    if (session.exam && !session.xpAwarded) {
      const required = session.passThreshold != null ? session.passThreshold : 0.6;
      const examXp = (score / 100) >= required ? Math.round(score / 10) : 0;
      session.xp += examXp;
      session.xpAwarded = true;
      if (examXp) addXp(examXp);
    }

    saveState();
    renderSessionSummary(score, bonus, addedWords);
  }

  function renderSessionSummary(score, bonus, addedWords) {
    const total = session.items.length;
    const isTopic = session.source === 'topic';
    const isTopicExam = session.source === 'topic-exam';
    const isDele = session.source === 'dele';
    const topic = session.topicId ? getTopic(session.topicId) : null;
    const required = session.passThreshold != null ? session.passThreshold : 0.6;
    const passed = (score / 100) >= required;
    const next = isTopic && passed ? nextTopic() : null;

    let emoji = '💪';
    let title = 'Практика завершена';
    let text = 'Ошибки — это данные. Разберите объяснения и попробуйте ещё раз.';

    if (session.exam) {
      if (passed) {
        emoji = '🎓';
        title = isTopicExam ? 'Контрольный тест сдан' : `DELE ${session.deleLevel || ''}: тест сдан`;
        text = isTopicExam
          ? '50 из 50 без ошибок. Отличная работа!'
          : `Результат ${score}%. Порог пройден.`;
      } else {
        emoji = '📚';
        title = isTopicExam ? 'Контрольный тест не сдан' : `DELE ${session.deleLevel || ''}: тест не сдан`;
        text = isTopicExam
          ? 'Нужно ответить на все 50 вопросов без ошибок. Перечитайте теорию и попробуйте снова.'
          : `Нужно набрать ${Math.round(required * 100)}% или больше. Разберите ошибки и попробуйте снова.`;
      }
    } else if (score === 100) {
      emoji = '🏆'; title = 'Идеально!'; text = 'Все ответы верные. Отличная работа.';
    } else if (passed) {
      emoji = '🎉'; title = 'Тема закреплена'; text = isTopic ? 'Тема отмечена как пройденная. Слова добавлены в повторение.' : 'Хороший результат. Продолжайте в том же духе.';
    } else if (score >= 40) {
      emoji = '📈'; title = 'Уже близко'; text = 'Нужно ещё немного практики. Можно перечитать теорию и повторить.';
    }

    overlayRoot.innerHTML = `
      <div class="session">
        <div class="session-shell">
          <div class="session-top">
            <button class="session-close" data-action="close-session" aria-label="Закрыть">×</button>
            <div class="session-progress-wrap">
              <div class="session-progress-track"><div class="session-progress-fill" style="width:100%"></div></div>
              <div class="session-progress-meta"><span>${esc(session.title)}</span><span>готово</span></div>
            </div>
          </div>
          <div class="session-body">
            <div class="session-inner session-summary">
              <div class="summary-badge">${emoji}</div>
              <h2>${title}</h2>
              <p>${text}</p>
              <div class="summary-stats">
                <div class="summary-stat"><b>${score}%</b><span>результат</span></div>
                <div class="summary-stat"><b>${session.correct}/${total}</b><span>верно</span></div>
                <div class="summary-stat"><b>+${session.xp}</b><span>XP</span></div>
              </div>
              ${bonus ? `<div class="feedback ok" style="text-align:left"><b>Бонус за тему +${bonus} XP</b><span>${addedWords ? `В повторение добавлено ${addedWords} слов.` : 'Продолжайте практику.'}</span></div>` : ''}
              ${!bonus && addedWords ? `<div class="feedback ok" style="text-align:left"><b>Слова добавлены</b><span>${addedWords} слов из темы теперь в повторении.</span></div>` : ''}
              ${isTopic && topic && !passed ? `<div class="feedback bad" style="text-align:left"><b>Тема пока не засчитана</b><span>Нужно 60% или больше. Перечитайте теорию и попробуйте снова.</span></div>` : ''}
              ${next ? `<a class="btn dark full" style="margin-top:12px" href="#/topic/${next.id}" data-action="close-session">Следующая: ${esc(next.title)} →</a>` : ''}
            </div>
          </div>
          <div class="session-footer">
            <button class="btn primary" data-action="retry-session">Ещё раз</button>
            <button class="btn ghost" style="margin-top:8px" data-action="close-session">Завершить</button>
          </div>
        </div>
      </div>`;
  }

  function closeSession() {
    clearSessionTimer();
    session = null;
    overlayRoot.innerHTML = '';
    document.body.classList.remove('lock');
    renderRoute();
    window.scrollTo(0, 0);
  }

  function retrySession() {
    clearSessionTimer();
    const restart = session && session.restart;
    session = null;
    overlayRoot.innerHTML = '';
    if (!restart) {
      renderRoute();
      return;
    }
    if (restart.kind === 'topic') startTopicPractice(restart.id, restart.intense !== false);
    else if (restart.kind === 'drill') startDrill(restart.id);
    else if (restart.kind === 'topic-exam') startTopicExam(restart.id);
    else if (restart.kind === 'dele') startDele(restart.level);
    else startQuick();
  }

  /* ============================== modals ============================== */

  function openWordSheet(key) {
    const word = getVocabByKey(key);
    if (!word) return;
    const saved = Boolean(state.words[key]);
    const topic = getTopic(word.topicId);
    const contextTitle = word.packTitle || word.topicTitle || (topic ? topic.title : '');
    overlayRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="sheet" data-action="noop">
          <div class="sheet-handle"></div>
          <div class="sheet-head">
            <div class="word-sheet-word">
              <div>
                <h2 class="sheet-title">${esc(word.es)}</h2>
                <div class="word-sheet-pos">${esc(word.pos)} · ${word.level}${contextTitle ? ' · ' + esc(contextTitle) : ''}</div>
              </div>
            </div>
            <button class="sheet-close" data-action="close-modal" aria-label="Закрыть">×</button>
          </div>
          <div class="word-sheet-ru">${esc(word.ru)}</div>
          <div class="word-sheet-actions">
            <button class="btn primary full" data-action="toggle-save-word" data-key="${esc(key)}">
              ${saved ? '✓ В повторении' : '+ Добавить в повторение'}
            </button>
            <button class="btn ghost" data-action="speak" data-text="${encodeText(word.es)}" aria-label="Прослушать">${ICON.speaker}</button>
          </div>
          ${topic ? `<a class="btn ghost full" style="margin-top:8px" href="#/topic/${topic.id}/vocab" data-action="close-modal">Открыть тему «${esc(topic.title)}»</a>` : ''}
        </div>
      </div>`;
    document.body.classList.add('lock');
  }

  /* ============================== routing ============================== */

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean);
    return {
      view: parts[0] || 'home',
      arg: parts[1] || '',
      sub: parts[2] || ''
    };
  }

  function updateNav(view) {
    const map = { home: 'home', course: 'course', topic: 'course', review: 'review', dictionary: 'dictionary', stats: 'stats', grammar: 'course', dele: 'stats' };
    const active = map[view] || 'home';
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.nav === active);
    });
  }

  function renderRoute() {
    const route = parseRoute();
    if (session) {
      clearSessionTimer();
      session = null;
      overlayRoot.innerHTML = '';
      document.body.classList.remove('lock');
    }
    if (route.view !== 'review') reviewState = null;

    updateNav(route.view);
    applyTheme();

    switch (route.view) {
      case 'home':
        renderHome();
        break;
      case 'course':
        renderCourse(route.arg);
        break;
      case 'topic':
        renderTopic(route.arg, route.sub);
        break;
      case 'review':
        renderReview();
        break;
      case 'dictionary':
        renderDictionary();
        break;
      case 'grammar':
        renderGrammar();
        break;
      case 'dele':
        renderDele();
        break;
      case 'stats':
        renderStats();
        break;
      default:
        location.hash = '#/home';
        return;
    }
    window.scrollTo(0, 0);
  }

  /* ============================== events ============================== */

  document.addEventListener('click', event => {
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;

    switch (action) {
      case 'noop':
        return;

      case 'toggle-theme': {
        state.settings.theme = isDark() ? 'light' : 'dark';
        saveState();
        applyTheme();
        renderRoute();
        break;
      }

      case 'speak':
        event.preventDefault();
        speak(decodeURIComponent(actionEl.dataset.text || ''));
        break;

      case 'start-topic-practice':
        event.preventDefault();
        startTopicPractice(actionEl.dataset.id, true);
        break;

      case 'start-dele':
        event.preventDefault();
        startDele(actionEl.dataset.level);
        break;

      case 'add-topic-words': {
        const topic = getTopic(actionEl.dataset.id);
        if (!topic) break;
        const added = addTopicWords(topic);
        showToast(added
          ? `Добавлено в повторение: ${added} ${wordForm(added, 'слово', 'слова', 'слов')}`
          : 'Все слова этой темы уже в повторении');
        renderTopic(topic.id, 'vocab');
        break;
      }

      case 'start-quick':
        event.preventDefault();
        startQuick();
        break;

      case 'mark-read': {
        const id = actionEl.dataset.id;
        const ts = topicState(id);
        if (!ts.theoryRead) {
          ts.theoryRead = true;
          addXp(5);
          saveState();
          showToast('Теория изучена · +5 XP');
          renderTopic(id, 'theory');
        }
        break;
      }

      case 'toggle-hide':
        state.settings.hideTranslations = !state.settings.hideTranslations;
        saveState();
        renderRoute();
        break;

      case 'reveal-word':
        if (state.settings.hideTranslations) actionEl.classList.toggle('revealed');
        break;

      case 'toggle-save-word': {
        event.preventDefault();
        const key = actionEl.dataset.key;
        const saved = toggleWord(key);
        actionEl.classList.toggle('saved', saved);
        if (actionEl.classList.contains('icon-mini')) {
          actionEl.innerHTML = saved ? ICON.bookmarkFill : ICON.bookmark;
        } else {
          actionEl.textContent = saved ? '✓ В повторении' : '+ Добавить в повторение';
        }
        showToast(saved ? 'Слово в повторении' : 'Слово убрано из повторения');
        break;
      }

      case 'add-day-word': {
        const key = actionEl.dataset.key;
        const saved = toggleWord(key);
        actionEl.textContent = saved ? '✓ Уже в повторении' : '+ В повторение';
        showToast(saved ? 'Слово дня добавлено' : 'Слово убрано');
        break;
      }

      case 'start-review':
        startReview(false);
        break;

      case 'start-review-all':
        startReview(true);
        break;

      case 'start-review-known':
        startReviewKnown();
        break;

      case 'flip-card':
        if (reviewState && !reviewState.done) {
          reviewState.flipped = !reviewState.flipped;
          renderReviewSession();
        }
        break;

      case 'rate-word':
        rateWord(actionEl.dataset.rate);
        break;

      case 'end-review':
        endReview();
        break;

      case 'retry-review':
        if (reviewState && reviewState.known) startReviewKnown();
        else startReview(Boolean(reviewState && reviewState.all));
        break;

      case 'dic-level':
        dicLevel = actionEl.dataset.level;
        renderDictionary();
        break;

      case 'grammar-level':
        grammarLevel = actionEl.dataset.level;
        renderGrammar();
        break;

      case 'dic-more':
        dicLimit += 200;
        updateDicList();
        break;

      case 'clear-search':
        dicQuery = '';
        renderDictionary();
        break;

      case 'open-word':
        openWordSheet(actionEl.dataset.key);
        break;

      case 'close-modal':
        closeModal();
        break;

      case 'test-tts':
        speak('Hola, ¿qué tal? Me llamo Ana.');
        break;

      case 'open-settings':
        openSettings();
        break;

      case 'set-theme':
        state.settings.theme = actionEl.dataset.theme;
        saveState();
        applyTheme();
        openSettings();
        renderRoute();
        break;

      case 'set-goal':
        setGoal(Number(actionEl.dataset.goal));
        openSettings();
        renderRoute();
        break;

      case 'toggle-translations':
        state.settings.hideTranslations = !state.settings.hideTranslations;
        saveState();
        openSettings();
        renderRoute();
        break;

      case 'reset-progress': {
        if (!confirm('Сбросить весь прогресс, XP, слова и достижения? Это действие нельзя отменить.')) return;
        const settings = state.settings;
        const goal = state.dailyGoal;
        state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        state.onboarded = true;
        state.settings = settings;
        state.dailyGoal = goal;
        saveState();
        session = null;
        reviewState = null;
        closeModal();
        location.hash = '#/home';
        renderRoute();
        showToast('Прогресс сброшен');
        break;
      }

      case 'check-answer':
        handleCheck();
        break;

      case 'next-question':
        nextQuestion();
        break;

      case 'pick-option':
        if (session && !session.ui.checked) {
          session.ui.selected = Number(actionEl.dataset.idx);
          updateChoiceSelection();
        }
        break;

      case 'word-add':
        if (session && !session.ui.checked) {
          const index = Number(actionEl.dataset.idx);
          if (!session.ui.built.includes(index)) {
            session.ui.built.push(index);
            updateOrderState();
          }
        }
        break;

      case 'word-remove':
        if (session && !session.ui.checked) {
          const position = Number(actionEl.dataset.idx);
          session.ui.built = session.ui.built.filter(index => index !== position);
          updateOrderState();
        }
        break;

      case 'toggle-transcript':
        if (session) {
          session.ui.revealed = !session.ui.revealed;
          renderSession();
        }
        break;

      case 'play-audio':
        speak(decodeURIComponent(actionEl.dataset.text || ''));
        break;

      case 'close-session':
        closeSession();
        break;

      case 'retry-session':
        retrySession();
        break;

      case 'ob-goal': {
        obGoal = Number(actionEl.dataset.goal);
        document.querySelectorAll('.goal-option').forEach(option => {
          option.classList.toggle('active', Number(option.dataset.goal) === obGoal);
        });
        break;
      }

      case 'ob-start':
        state.onboarded = true;
        state.dailyGoal = obGoal;
        saveState();
        overlayRoot.innerHTML = '';
        document.body.classList.remove('lock');
        renderRoute();
        showToast('¡Vamos! Начнём с первой темы');
        break;

      default:
        break;
    }
  });

  document.addEventListener('input', event => {
    if (event.target.id === 'answerInput' && session) {
      session.ui.input = event.target.value;
      const button = document.getElementById('sessionCheckBtn');
      if (button) button.disabled = !canCheck(currentItem(), session.ui);
    }
    if (event.target.id === 'dicSearch') {
      dicQuery = event.target.value;
      dicLimit = 200;
      updateDicList();
    }
    if (event.target.id === 'grammarSearch') {
      grammarQuery = event.target.value;
      updateGrammarList();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (session) { closeSession(); return; }
      if (overlayRoot.querySelector('.modal-backdrop')) { closeModal(); return; }
    }

    if (session && !session.finished && event.key === 'Enter') {
      if (session.ui.checked) nextQuestion();
      else handleCheck();
      return;
    }

    if (reviewState && !reviewState.done && !session) {
      if (event.code === 'Space') {
        event.preventDefault();
        reviewState.flipped = !reviewState.flipped;
        renderReviewSession();
      } else if (reviewState.flipped && ['1', '2', '3'].includes(event.key)) {
        rateWord({ '1': 'again', '2': 'hard', '3': 'good' }[event.key]);
      }
    }
  });

  window.addEventListener('hashchange', () => {
    if (overlayRoot.querySelector('.modal-backdrop') || overlayRoot.querySelector('.onboarding')) return;
    renderRoute();
  });

  const media = window.matchMedia('(prefers-color-scheme: dark)');
  if (media.addEventListener) {
    media.addEventListener('change', () => {
      if (state.settings.theme === 'auto') {
        applyTheme();
        renderRoute();
      }
    });
  }

  /* ============================== boot ============================== */

  applyTheme();
  if (!location.hash) history.replaceState(null, '', '#/home');
  renderRoute();
  if (!state.onboarded) {
    showOnboarding();
    document.body.classList.add('lock');
  }
})();
