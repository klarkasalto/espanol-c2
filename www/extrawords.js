/* Дополнительная лексика для гарантированного покрытия в практике. */

function buildOrdinalWords() {
  const unitsEs = ['', 'primero', 'segundo', 'tercero', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno'];
  const unitsRu = ['', 'первый', 'второй', 'третий', 'четвёртый', 'пятый', 'шестой', 'седьмой', 'восьмой', 'девятый'];
  const teensEs = ['décimo', 'undécimo', 'duodécimo', 'decimotercero', 'decimocuarto', 'decimoquinto', 'decimosexto', 'decimoséptimo', 'decimoctavo', 'decimonoveno'];
  const teensRu = ['десятый', 'одиннадцатый', 'двенадцатый', 'тринадцатый', 'четырнадцатый', 'пятнадцатый', 'шестнадцатый', 'семнадцатый', 'восемнадцатый', 'девятнадцатый'];
  const tensEs = {
    2: 'vigésimo', 3: 'trigésimo', 4: 'cuadragésimo',
    5: 'quincuagésimo', 6: 'sexagésimo', 7: 'septuagésimo',
    8: 'octogésimo', 9: 'nonagésimo'
  };
  const tensRu = {
    2: 'двадцатый', 3: 'тридцатый', 4: 'сороковой',
    5: 'пятидесятый', 6: 'шестидесятый', 7: 'семидесятый',
    8: 'восьмидесятый', 9: 'девяностый'
  };

  const words = [];
  const add = (number, es, ru) => {
    words.push({
      es,
      ru: `${ru} (${number}-й)`,
      pos: 'порядковое числительное',
      required: true
    });
  };

  for (let i = 1; i <= 9; i++) add(i, unitsEs[i], unitsRu[i]);
  for (let i = 10; i <= 19; i++) add(i, teensEs[i - 10], teensRu[i - 10]);
  for (let tens = 2; tens <= 9; tens++) {
    add(tens * 10, tensEs[tens], tensRu[tens]);
    for (let unit = 1; unit <= 9; unit++) {
      const n = tens * 10 + unit;
      add(n, `${tensEs[tens]} ${unitsEs[unit]}`, `${tensRu[tens]} ${unitsRu[unit]}`);
    }
  }
  add(100, 'centésimo', 'сотый');
  return words;
}

const ORDINAL_WORDS = buildOrdinalWords();
const ordinalRange = (start, end) => ORDINAL_WORDS.slice(start - 1, end);

const TOPIC_VOCAB_EXTENSIONS = {
  numeros: [
    { es: 'cero', ru: 'ноль', pos: 'числительное' },
    { es: 'seis', ru: 'шесть', pos: 'числительное' },
    { es: 'siete', ru: 'семь', pos: 'числительное' },
    { es: 'ocho', ru: 'восемь', pos: 'числительное' },
    { es: 'nueve', ru: 'девять', pos: 'числительное' },
    { es: 'once', ru: 'одиннадцать', pos: 'числительное' },
    { es: 'doce', ru: 'двенадцать', pos: 'числительное' },
    { es: 'trece', ru: 'тринадцать', pos: 'числительное' },
    { es: 'catorce', ru: 'четырнадцать', pos: 'числительное' },
    { es: 'quince', ru: 'пятнадцать', pos: 'числительное' },
    { es: 'dieciséis', ru: 'шестнадцать', pos: 'числительное' },
    { es: 'diecisiete', ru: 'семнадцать', pos: 'числительное' },
    { es: 'dieciocho', ru: 'восемнадцать', pos: 'числительное' },
    { es: 'diecinueve', ru: 'девятнадцать', pos: 'числительное' },
    { es: 'treinta', ru: 'тридцать', pos: 'числительное' },
    { es: 'cuarenta', ru: 'сорок', pos: 'числительное' },
    { es: 'cincuenta', ru: 'пятьдесят', pos: 'числительное' },
    { es: 'sesenta', ru: 'шестьдесят', pos: 'числительное' },
    { es: 'setenta', ru: 'семьдесят', pos: 'числительное' },
    { es: 'ochenta', ru: 'восемьдесят', pos: 'числительное' },
    { es: 'noventa', ru: 'девяносто', pos: 'числительное' },
    { es: 'mil', ru: 'тысяча', pos: 'числительное' }
  ],
  'ordinales-1-20': ordinalRange(1, 20),
  'ordinales-21-40': ordinalRange(21, 40),
  'ordinales-41-60': ordinalRange(41, 60),
  'ordinales-61-80': ordinalRange(61, 80),
  'ordinales-81-100': ordinalRange(81, 100),
  'dias-fechas': [
    { es: 'lunes', ru: 'понедельник', pos: 'сущ., м. р.', required: true },
    { es: 'martes', ru: 'вторник', pos: 'сущ., м. р.', required: true },
    { es: 'miércoles', ru: 'среда', pos: 'сущ., м. р.', required: true },
    { es: 'jueves', ru: 'четверг', pos: 'сущ., м. р.', required: true },
    { es: 'viernes', ru: 'пятница', pos: 'сущ., м. р.', required: true },
    { es: 'sábado', ru: 'суббота', pos: 'сущ., м. р.', required: true },
    { es: 'domingo', ru: 'воскресенье', pos: 'сущ., м. р.', required: true }
  ],
  casa: [
    { es: 'debajo de', ru: 'под', pos: 'предлог', required: true },
    { es: 'delante de', ru: 'перед', pos: 'предлог', required: true },
    { es: 'detrás de', ru: 'за', pos: 'предлог', required: true },
    { es: 'entre', ru: 'между', pos: 'предлог', required: true },
    { es: 'enfrente de', ru: 'напротив', pos: 'предлог', required: true },
    { es: 'a la izquierda', ru: 'слева', pos: 'выражение', required: true },
    { es: 'a la derecha', ru: 'справа', pos: 'выражение', required: true },
    { es: 'cerca de', ru: 'рядом с, около', pos: 'предлог', required: true },
    { es: 'lejos de', ru: 'далеко от', pos: 'предлог', required: true },
    { es: 'sobre', ru: 'на, над', pos: 'предлог', required: true },
    { es: 'bajo', ru: 'под', pos: 'предлог', required: true }
  ]
};
