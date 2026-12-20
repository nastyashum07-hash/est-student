import { writeFile } from "node:fs/promises";
import { recipes } from "./recipes.mjs";
import { guide } from "./guide.mjs";

const icons = {
  heart:
    '<path d="M20.6 5.6a5.4 5.4 0 0 0-7.6 0L12 6.7l-1-1.1a5.4 5.4 0 0 0-7.6 7.7L12 21l8.6-7.7a5.4 5.4 0 0 0 0-7.7Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  sliders:
    '<path d="M3 7h3m4 0h11M3 17h11m4 0h3"/><circle cx="8" cy="7" r="2.2"/><circle cx="16" cy="17" r="2.2"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  close: '<path d="M5 5l14 14M5 19 19 5"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  check: '<path d="m4 13 5 5L20 6"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M14 5V3H3v12h2"/>',
};
export function icon(id) {
  return `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`;
}
const links = [
  ["index", "Главная"],
  ["recipes", "Рецепты"],
  ["about", "О сервисе"],
  ["styleguide", "Стайлгайд"],
];
const logo =
  '<a class="brand" href="index.html" aria-label="ЕСТЬ, главная"><img src="assets/logo.svg" width="165" height="41" alt="ЕСТЬ"></a>';
const allRecipes =
  '<a class="button outline" href="recipes.html">Все рецепты</a>';
const picker = `<button class="button primary" data-pick>${icon("sliders")}Подобрать рецепт</button>`;
const intro =
  "Студенческий сервис простых рецептов. Подбери блюдо под свой перерыв, бюджет и продукты, которые есть дома.";
const disclaimer =
  '<p class="caption">Цены примерные, за одну порцию. Стоимость зависит от магазина и сезона.</p>';

function filterForm(dialog = false) {
  const fields = [
    [
      "time",
      "Время",
      [
        ["", "Любое"],
        ["10", "До 10 минут"],
        ["15", "До 15 минут"],
        ["20", "До 20 минут"],
        ["30", "До 30 минут"],
      ],
    ],
    [
      "price",
      "Бюджет",
      [
        ["", "Любой"],
        ["60", "До 60 ₽"],
        ["100", "До 100 ₽"],
        ["150", "До 150 ₽"],
      ],
    ],
    [
      "tool",
      "Что есть под рукой",
      [
        ["", "Всё"],
        ["Чайник", "Чайник"],
        ["Сковорода", "Сковорода"],
        ["Кастрюля", "Кастрюля"],
      ],
    ],
  ];
  return `<form class="filters" action="recipes.html" data-${dialog ? "wizard" : "filters"}>
 ${dialog ? "" : `<label>Поиск<span class="search">${icon("search")}<input name="q" type="search" placeholder="Блюдо или продукт" autocomplete="off"></span></label>`}
 ${fields.map(([key, label, options]) => `<label>${label}<select name="${key}">${options.map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>`).join("")}
 ${dialog ? '<button class="button primary" type="submit">Показать рецепты</button>' : '<button type="reset" class="reset">Сбросить</button>'}
 </form>`;
}
function fav(r, large = false) {
  return `<button type="button" data-save="${r.id}" class="save ${large ? "button outline" : ""}" aria-label="В избранное. ${r.title}" aria-pressed="false">${icon("heart")}${large ? "<span>В избранное</span>" : ""}</button>`;
}
function cards(items) {
  return `<div class="cards">${items
    .map(
      (
        r,
      ) => `<article class="card" data-id="${r.id}" data-time="${r.minutes}" data-price="${r.price}" data-tool="${r.tool}" data-name="${r.title} ${r.ingredients.map((i) => i[0]).join(" ")}">
 <a href="${r.id}.html"><div class="card-picture"><img loading="lazy" src="assets/dish-${recipes.indexOf(r)}.webp" width="512" height="512" alt=""></div>
 <h3>${r.title}</h3><div class="meta"><span>${icon("clock")} ${r.minutes} мин</span><span>≈ ${r.price} ₽</span><span>${r.tool}</span></div></a>
 ${fav(r)}</article>`,
    )
    .join("")}</div>`;
}
function section(title, items) {
  return `<section class="paper"><div class="wrap section"><div class="heading"><h2>${title}</h2>${allRecipes}</div>${cards(items)}${disclaimer}</div></section>`;
}
function timetable() {
  return `<div class="schedule" aria-hidden="true">
 <div class="slot"><span>09:00</span>Пары<span>160°C</span></div>
 <div class="slot"><span>11:00</span>Проект<span>220°C</span></div>
 <div class="slot"><span>14:00</span>Лекция<span>180°C</span></div>
 <div class="slot"><span>16:00</span>Семинар<span>120°C</span></div>
 <div class="slot"><span>18:00</span>Дедлайн<span>250°C</span></div>
 <img class="hero-egg" fetchpriority="high" src="assets/egg.webp" alt=""/>
 </div>`;
}
function layout(id, title, body, description = intro) {
  const nav = links
    .map(
      ([k, name]) =>
        `<a href="${k}.html" ${id === k ? 'aria-current="page"' : ""}>${name}</a>`,
    )
    .join("");
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | ЕСТЬ</title>
 <meta name="description" content="${description}"><meta name="theme-color" content="#1b1918">
 <link rel="icon" href="assets/mark.svg" type="image/svg+xml">
 <link rel="preload" href="fonts/unbounded-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
 <link rel="stylesheet" href="css/main.css"><script defer src="js/app.js"></script></head>
 <body class="page-${id}"><a class="skip" href="#main">К содержанию</a>
 <header><div class="wrap bar">${logo}
 <nav aria-label="Основное меню" id="nav">${nav}</nav>
 <a class="saved-link" href="saved.html" aria-label="Избранное" ${id === "saved" ? 'aria-current="page"' : ""}>${icon("heart")}<span>Избранное</span><b hidden data-count></b></a>
 <button class="menu" aria-controls="nav" aria-label="Меню" aria-expanded="false">${icon("menu")}${icon("close")}</button>
 </div></header>
 <main id="main">${body}</main>
 <footer><div class="wrap bar">${logo}<nav aria-label="Разделы сайта">${nav}</nav><a class="top" href="#main">Наверх</a></div></footer>
 <div id="status" role="status"></div>
 ${body.includes("data-pick") ? `<dialog id="picker" aria-labelledby="question"><button data-close aria-label="Закрыть">${icon("close")}</button><h2 id="question">Что приготовим?</h2>${filterForm(true)}</dialog>` : ""}
 </body></html>`;
}
async function page(id, title, html, description) {
  await writeFile(
    new URL("../dist/" + id + ".html", import.meta.url),
    layout(id, title, html, description),
  );
}
await page(
  "index",
  "Рецепты между парами",
  `
<section class="hero"><div class="wrap hero-inner"><div class="hero-copy"><h1>Время<br><em>есть</em><i>.</i></h1>
<p>Подберём рецепт на перерыв между парами. Учитываем время, бюджет и то, что есть под рукой.</p>${picker}</div>${timetable()}</div></section>
${section("За 10 минут", [recipes[0], recipes[2], recipes[3]])}
<section class="split"><div class="split-copy"><h2>Ты тоже есть в расписании</h2><p>Когда пары заканчиваются за десять минут до семинара, сложно придумать, что поесть. Мы собрали простые блюда, которые можно приготовить даже в общежитии.</p><a href="about.html" class="button outline">О сервисе</a></div><img loading="lazy" src="assets/cup.webp" alt="Стакан овсянки с бананом «По пути»"></section>`,
);
await page(
  "recipes",
  "Все рецепты",
  `<section class="paper"><div class="wrap section list"><h1>Рецепты</h1>${filterForm()}<p class="results" role="status"></p>${cards(recipes)}
<div data-empty class="empty" hidden><h2>Ничего не нашлось</h2><p>Попробуй другой продукт или увеличь время на готовку.</p><button class="button dark" data-clear>Сбросить фильтры</button></div>${disclaimer}</div></section>`,
);

await page(
  "saved",
  "Избранное",
  `<section class="paper"><div class="wrap section list" data-saved><h1>Избранное</h1>
<p class="lead">Здесь хранятся рецепты, которые ты отмечаешь сердечком.</p>${cards(recipes)}
<div class="empty" data-empty hidden><img src="assets/egg.webp" alt="" width="160"><h2>Пока здесь пусто</h2><p>Нажми на сердечко у рецепта, чтобы вернуться к нему позже.</p>${allRecipes}</div></div></section>`,
);
for (const [i, r] of recipes.entries()) {
  await page(
    r.id,
    r.title,
    `<section class="paper"><div class="wrap detail">
 <div class="food-shot"><img width="512" height="512" src="assets/dish-${i}.webp" alt="${r.title}"></div>
 <div class="food-copy"><a href="recipes.html" class="inline">Все рецепты</a><h1>${r.title}</h1><div class="meta"><span>${icon("clock")}${r.minutes} мин</span><span>≈ ${r.price} ₽ за порцию</span><span>${r.tool}</span></div><p>${r.note}</p>${fav(r, true)}</div></div></section>
 <section class="wrap section method"><div><h2>Продукты</h2>
 <div class="portion" data-price="${r.price}"><button aria-label="Убрать порцию" disabled>−</button><span aria-live="polite">1 порция</span><button aria-label="Добавить порцию">+</button></div>
 <ul>${r.ingredients.map(([name, qty, unit]) => `<li><span>${name}</span><span>${qty ? `<b data-qty="${qty}">${qty.toLocaleString("ru")}</b> ` : ""}<span data-unit="${unit}">${unit}</span></span></li>`).join("")}</ul>
 <p data-sum>Примерно ${r.price} ₽</p></div>
 <div><h2>Как готовить</h2><ol>${r.steps.map((step) => `<li>${step}</li>`).join("")}</ol></div></section>
 ${section(
   "Ещё рецепты",
   [1, 2, 3].map((j) => recipes[(i + j) % recipes.length]),
 )}`,
    r.note,
  );
}
await page(
  "about",
  "О сервисе",
  `<div class="wrap section story"><h1>Ты тоже есть<br>в расписании<span>.</span></h1><p class="lead">ЕСТЬ помогает студентам находить время на еду. От короткого перекуса перед лекцией до ужина после последней пары.</p></div>
<img class="wide" src="assets/shirt.webp" alt="Студентка в кампусе в футболке «время есть»">
<section class="paper"><div class="wrap section columns"><h2>Как это <br>работает</h2><div><p>Укажи время на готовку и бюджет на порцию. Если на общей кухне занята плита, выбери в фильтре чайник. Найдутся и завтрак, и салат.</p><p>В рецепте можно пересчитать продукты на несколько человек. Отметь любимые блюда сердечком, и они останутся под рукой в этом браузере.</p>${picker}</div></div></section>
<section class="split"><img loading="lazy" src="assets/scene.webp" alt="Фирменные вещи на кухне"><div class="split-copy"><h2>Почему яичница?</h2><p>В плотном расписании еде редко достаётся своя ячейка. У нас она сама занимает место. Белок пересекает границы сетки, а жёлтый круг напоминает о перерыве.</p><a class="button outline" href="styleguide.html">Стайлгайд</a></div></section>`,
);
await page(
  "styleguide",
  "Стайлгайд",
  guide({ icon, picker, timetable }),
  "Логотип, цвета, типографика, графика и правила оформления носителей ЕСТЬ.",
);
