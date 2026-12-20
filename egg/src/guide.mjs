const sections = [
  ["idea", "Идея"],
  ["logo", "Логотип"],
  ["palette", "Цвет"],
  ["type", "Шрифты"],
  ["graphics", "Графика"],
  ["layout", "Композиция"],
  ["photo", "Фотостиль"],
  ["objects", "Носители"],
  ["ui", "UI Kit"],
];
const palette = [
  ["#1B1918", "Графит", "Основа и тёмный текст"],
  ["#FAF3E6", "Молочный", "Светлый текст и бумага"],
  ["#FFB515", "Желток", "Действия и акценты"],
  ["#B2ABA0", "Тёплый серый", "Подписи на графите"],
  ["#494541", "Стальной", "Сетка и деления"],
];
const objects = [
  [
    "post",
    "Плакаты",
    "Еда накрывает записи, но обе части фразы остаются открытыми. В серии сохраняем масштаб заголовков и положение QR-кода.",
  ],
  [
    "shirt",
    "Футболка",
    "Вышивку собираем у ворота. Строчка повторяет его изгиб, а несколько стежков рядом напоминают крупинки соли.",
  ],
  [
    "bag",
    "Шоппер",
    "Растягиваем сетку до швов. Оставляем середину ячеек пустой. Мягкий брелок с маленькой ягодой уравновешивает строгие линии.",
  ],
  [
    "toast",
    "Тостер",
    "Повторяем рисунок сумки на плоской стороне. На молочной боковине роль желтка играет круглый регулятор.",
  ],
  [
    "mitt",
    "Прихватка",
    "Центр конфорки смещаем к краю ладони. Короткую надпись ставим на манжету, где она останется видна в руке.",
  ],
  [
    "cup",
    "Упаковка",
    "Дуги огибают стакан. Название и вкус читаются с одной стороны. Жёлтый полукруг показывает, где открывать крышку.",
  ],
  [
    "nap",
    "Салфетница",
    "Купол и салфетка складываются в знак. На жёлтой поверхности достаточно одного графитового слова.",
  ],
];
export function guide({ icon, picker, timetable }) {
  return `<article class="guide">
 <div class="wrap guide-hero"><h1>Стайлгайд<span>.</span></h1><p class="lead">Как расписание превращается в плиту, а перерыв на еду становится частью дня.</p><a class="button primary" href="assets/est-kit.zip" download>Скачать материалы</a></div>
 <nav class="chapters" aria-label="Содержание стайлгайда"><div class="wrap">${sections.map(([id, name]) => `<a href="#${id}">${name}</a>`).join("")}</div></nav>
 <section id="idea" class="wrap section"><div class="columns"><h2>Выбирай себя</h2><div><p>Между парами, проектами и дедлайнами студенту легко забыть про обед. ЕСТЬ помогает выбрать блюдо, которое можно приготовить за перерыв, даже когда на кухне есть только чайник.</p><p>Сетка расписания напоминает разметку варочной панели. Живой контур еды пересекает её линии. Так мы показываем, что у тебя есть место в собственном расписании.</p><p>Говорим на «ты» и предлагаем выбор. Вместо напоминания «Пора обедать» спрашиваем «Сколько у тебя времени?»</p></div></div>
 <img class="wide" src="assets/mood.webp" width="1672" height="941" alt="Фактура еды, сетка расписания, дуги, вышивка и брелок"></section>
 <section class="paper" id="logo"><div class="wrap section"><h2>Логотип</h2>
 <div class="logo-grid"><figure><div><img src="assets/logo.svg" alt="Основной логотип на графите"></div><a class="inline" href="assets/logo.svg" download>Светлый SVG</a></figure>
 <figure><div><img src="assets/logo-ink.svg" alt="Тёмная версия на молочном фоне"></div><a class="inline" href="assets/logo-ink.svg" download>Тёмный SVG</a></figure>
 <figure><div><img src="assets/mark.svg" alt="Знак в форме яичницы"></div><a class="inline" href="assets/mark.svg" download>Знак SVG</a></figure></div>
 <div class="guide-notes"><p>У знака и слова одна горизонтальная ось. Минимальная ширина полной версии на экране — 112 px. При меньшем размере оставляем только знак от 24 px.</p><p>Свободное поле со всех сторон равно диаметру желтка. Не растягиваем буквы, не отделяем желток от белка и не накладываем знак на пёстрый кадр.</p></div></div></section>
 <section id="palette" class="wrap section"><h2>Палитра</h2><div class="swatches">${palette.map(([hex, name, usage]) => `<button data-copy="${hex}" aria-label="Скопировать цвет ${name}, ${hex}"><span class="sample" style="background:${hex}"></span><strong>${name}</strong><span class="hex">${hex} ${icon("copy")}</span><small>${usage}</small></button>`).join("")}</div>
 <p class="measure">Графит занимает самую большую площадь. Рядом с жёлтым всегда есть молочный. На жёлтых кнопках текст графитовый. Красный появляется только в еде и маленьких деталях.</p></section>
 <section class="paper" id="type"><div class="wrap section"><h2>Шрифты</h2>
 <div class="spec"><div><b>Unbounded</b><p>Заголовки, 600–800. Кнопки, 550.<br>Короткие фразы в одну или две строки.</p></div><strong>Время есть</strong></div>
 <div class="spec"><div><b>Golos Text</b><p>Текст и навигация, 400–600.<br>От 16 px, интерлиньяж 140–150%.</p></div><p>Что поесть между парами?</p></div>
 <div class="spec"><div><b>PT Mono</b><p>Минуты, суммы, деления и температура.<br>Начертание Regular, от 14 px.</p></div><code>10 мин  ≈ 55 ₽  160°C</code></div>
 </div></section>
 <section id="graphics" class="wrap section"><h2>Фирменная графика</h2><div class="guide-notes"><div><div class="pattern"><img src="assets/pattern.svg" alt="Сетка расписания с шестью скруглёнными ячейками"></div><h3>Расписание</h3><p>На плоских поверхностях используем тонкую серую сетку. Выделяем четыре молочные и две жёлтые ячейки со скруглениями. Ячейки разной длины, большинство остаётся пустым.</p><a class="inline" href="assets/pattern.svg" download>Скачать паттерн SVG</a></div>
 <div><div class="pattern"><img src="assets/rings.svg" alt="Дуги конфорки и риски"></div><h3>Конфорка</h3><p>На изогнутых поверхностях используем дуги с общим центром. Жёлтая линия толще молочных. Деления идут по внешнему радиусу. Концы штрихов округляем.</p><a class="inline" href="assets/rings.svg" download>Скачать дуги SVG</a></div></div>
 <div class="food-art">${[1, 4, 2].map((id, i) => `<img loading="lazy" src="assets/dish-${id}.webp" alt="${["Паста", "Блины", "Овсянка"][i]}">`).join("")}</div>
 <h3>Еда в иллюстрациях</h3><p class="measure">Сохраняем неровные края, тёплые тени и заметные мазки. В одной композиции главное блюдо одно. Крупинки соли или пудры выходят за его контур. Клубника — маленький акцент.</p></section>
 <section id="layout" class="paper"><div class="wrap section"><h2>Композиция</h2><div class="layouts"><div><div class="schema"><strong>Время<br>есть.</strong>${timetable()}</div><h3>Экран</h3><p>По левому краю выравниваем заголовок, текст и действие. Справа иллюстрация пересекает сетку. На телефоне графика переходит под кнопку.</p></div>
 <div><div class="schema poster"><strong>Блин!</strong>${timetable().replace("egg.webp", "dish-4.webp")}<strong>Все планы<br>накрылись</strong></div><h3>Плакат</h3><p>Делим фразу между верхним и нижним полем. Середину занимает расписание. Блюдо входит с края и закрывает несколько ячеек.</p></div></div></div></section>
 <section id="photo" class="wrap section"><div class="columns"><h2>Фотостиль</h2><p>Снимаем в мягком боковом свете у окна. Молочная плитка, сталь и тёплые тени объединяют серию. Если в кадре несколько предметов, сохраняем общую перспективу и одно направление света.</p></div><img class="wide" loading="lazy" src="assets/scene.webp" width="1672" height="941" alt="Все четыре кухонных предмета в одной сцене"></section>
 <section id="objects" class="paper"><div class="wrap section"><h2>Носители</h2><div class="tabs" role="group" aria-label="Выбери носитель">${objects.map(([id, name], i) => `<button aria-pressed="${!i}" data-object="${id}">${name}</button>`).join("")}</div>
 ${objects.map(([id, name, desc], i) => `<figure data-figure="${id}" ${i ? "hidden" : ""}><img loading="lazy" class="wide" src="assets/${id}.webp" width="1672" height="941" alt="${name}"><figcaption>${desc}</figcaption></figure>`).join("")}</div></section>
 <section id="ui" class="wrap section"><h2>UI Kit</h2><p class="measure">На экране одно главное действие. Жёлтая заливка выделяет его среди контурных кнопок. Подпись и форма меняются вместе с состоянием элемента.</p>
 <div class="ui-row">${picker}<a class="button outline" href="recipes.html">Все рецепты</a><button class="button outline" disabled>Недоступно</button>
 <button class="button outline" data-demo aria-label="Яичница на тосте" aria-pressed="false">${icon("heart")}<span>В избранное</span></button></div>
 <div class="ui-row"><form class="filters" action="recipes.html"><label>Поиск<span class="search">${icon("search")}<input type="search" name="q" placeholder="Блюдо или продукт"></span></label><label>Время<select name="time"><option value="10">До 10 минут</option><option value="20">До 20 минут</option><option value="30">До 30 минут</option></select></label><button class="button primary">Найти</button></form></div>
 <div class="ui-row"><div class="meta"><span>${icon("clock")} 10 мин</span><span>≈ 55 ₽</span><span>Сковорода</span></div></div></section></article>`;
}
