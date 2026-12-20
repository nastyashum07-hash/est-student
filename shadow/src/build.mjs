import { writeFile } from "node:fs/promises";
import { recipes } from "./recipes.mjs";
import { graphics } from "./graphics.mjs";
import { guide } from "./guide.mjs";

const dist = new URL("../dist/", import.meta.url);
const links = [
  ["index", "Главная"],
  ["recipes", "Рецепты"],
  ["about", "О сервисе"],
  ["styleguide", "Стайлгайд"],
];
const beasts = [
  [
    "wolf",
    "Волк",
    "Голоден как волк?",
    "Возьми паузу между парами. Подбери рецепт под свой бюджет и посчитай продукты на всю компанию.",
  ],
  [
    "raven",
    "Ворона",
    "Опять клюёшь носом?",
    "Хватит клевать по крошке. Выбери, что приготовить до следующей пары.",
  ],
  [
    "hedgehog",
    "Ёж",
    "Всё колется?",
    "Отложи макет и позови своих. На кухне хватит одного чайника, чтобы собрать обед на троих.",
  ],
];
const logo =
  '<a class="brand" href="index.html" aria-label="ЕСТЬ, главная"><img src="assets/logo.svg" alt="ЕСТЬ" width="116" height="59"></a>';
const note =
  "Для расчёта мы взяли примерные цены. В магазине стоимость продуктов может отличаться.";
const art = (item) =>
  `<div class="dish dish-${recipes.indexOf(item)}" aria-hidden="true"></div>`;

function shell(id, title, body, description) {
  const nav = links
    .map(
      ([url, label]) =>
        `<a href="${url}.html"${url === id ? ' aria-current="page"' : ""}>${label}</a>`,
    )
    .join("");
  return `<!doctype html>
<html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · ЕСТЬ</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#150f18">
<link rel="icon" href="assets/sign.svg" type="image/svg+xml">
<link rel="preload" href="fonts/golos-text-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/main.css"><script defer src="js/app.js"></script>
</head><body>
<a class="skip" href="#main">К содержанию</a>
<header><div class="wrap bar">${logo}
<button hidden class="switch" aria-expanded="false" aria-controls="links">Меню</button>
<nav id="links" aria-label="Основная навигация">${nav}</nav>
<a class="saved" href="saved.html"${id === "saved" ? ' aria-current="page"' : ""}>Избранное <span data-count>0</span></a>
</div></header>
<main id="main">${body}</main>
<footer><div class="wrap bar">${logo}<p>Студенческие рецепты</p>
<nav aria-label="Дополнительно"><a href="about.html">О сервисе</a><a href="styleguide.html#kit">UI Kit</a><a href="#main">Наверх</a></nav>
</div></footer></body></html>`;
}

function favorite(item) {
  return `<button type="button" class="bookmark" data-save="${item.id}" aria-pressed="false" aria-label="В избранное. ${item.title}"><svg width="21" height="25" viewBox="0 0 22 26" aria-hidden="true"><path d="M3 2H19V23L11 17L3 23Z" stroke="currentColor" stroke-width="2"/></svg></button>`;
}

function card(item) {
  return `<article class="card" data-id="${item.id}" data-price="${item.price}" data-minutes="${item.minutes}" data-tool="${item.tool}">
    <a href="${item.id}.html">${art(item)}
      <h3>${item.title}</h3>
      <p class="meta">${item.minutes} мин · ≈ ${item.price} ₽ · ${item.tool}</p>
    </a>${favorite(item)}
  </article>`;
}

function showcase() {
  const slides = beasts
    .map(
      ([id, name, phrase, copy], index) =>
        `<section class="scene" id="${id}" aria-label="${name}" ${index ? "hidden" : ""}>
      <div class="hero-copy"><h2>${phrase}</h2><p>${copy}</p>
      <a class="btn" href="recipes.html${index === 2 ? "?tool=Чайник" : index === 1 ? "?time=10" : ""}">Подобрать рецепт</a></div>
      <img class="beast" src="assets/${id}.svg" alt="Студент протягивает еду своей тени. Перед ним ${name.toLowerCase()}." width="665" height="650">
    </section>`,
    )
    .join("");
  return `<div class="hero"><div class="wrap">
    <h1 class="sr">ЕСТЬ. Рецепты для студентов</h1>
    <div aria-live="polite">${slides}</div>
    <div class="variants" role="group" aria-label="Выбери свою тень">${beasts
      .map(
        ([id, name], i) =>
          `<button type="button" data-beast="${id}" aria-controls="${id}" aria-pressed="${!i}">${name}</button>`,
      )
      .join("")}</div>
  </div></div>`;
}

const home = `${showcase()}
<section class="wrap space">
  <div class="split"><h2>Пока идёт перерыв</h2><a class="under" href="recipes.html">Все рецепты</a></div>
  <div class="grid">${[3, 5, 2].map((n) => card(recipes[n])).join("")}</div>
  <p class="hint">Время и цена указаны для одной порции. ${note}</p>
</section>
<section class="band"><div class="wrap duo"><img loading="lazy" src="assets/kit.webp" alt="Три порции в одной упаковке с разными зверями">
<div class="copy"><h2>Один проект.<br>Три зверя.</h2><p>Пока один правит текст, а второй собирает макет, третий может приготовить ужин. Начните со списка продуктов на троих.</p>
<a class="btn" href="pasta.html?n=3">Приготовить на троих</a></div></div></section>`;

const ranges = [
  [
    "time",
    "Время",
    [
      ["", "Любое"],
      ["10", "До 10 минут"],
      ["20", "До 20 минут"],
    ],
  ],
  [
    "price",
    "За порцию",
    [
      ["", "Любая цена"],
      ["60", "До 60 ₽"],
      ["100", "До 100 ₽"],
    ],
  ],
  [
    "tool",
    "На кухне",
    [
      ["", "Любая техника"],
      ...["Чайник", "Сковорода", "Кастрюля"].map((v) => [v, v]),
    ],
  ],
];
function select([id, label, options]) {
  return `<label>${label}<select name="${id}">${options
    .map(([key, text]) => `<option value="${key}">${text}</option>`)
    .join("")}</select></label>`;
}

function catalogue(saved) {
  return `<div class="wrap space" data-catalog="${saved ? "saved" : "all"}">
  <h1>${saved ? "Избранное" : "Что поесть?"}</h1>
  ${
    saved
      ? '<p class="lead">Твои рецепты на этом устройстве.</p>'
      : `<form id="filters">${ranges.map(select).join("")}<button class="under" type="reset">Сбросить</button></form>`
  }
  <p class="meta" aria-live="polite" id="found">${saved ? "" : "Рецептов — 6"}</p>
  <div class="grid">${recipes.map(card).join("")}</div>
  <div hidden id="empty">${saved ? '<h2>Что будем готовить?</h2><p>Добавь блюдо в избранное с помощью закладки.</p><a class="btn" href="recipes.html">Выбрать рецепт</a>' : '<h2>Ничего не нашлось</h2><p>Попробуй увеличить бюджет или дать себе ещё десять минут.</p><button class="btn" form="filters" type="reset">Сбросить фильтры</button>'}</div>
  <noscript>Без JavaScript доступны все рецепты. Для подбора и закладок включи JavaScript.</noscript>
  <p class="hint">Цена за одну порцию. ${note}</p></div>`;
}

function detail(item) {
  return `<section class="wrap space recipe" data-base="${item.price}">
  <div><a class="under" href="recipes.html">Все рецепты</a>
  <h1>${item.title}</h1><p class="lead">${item.note}</p>
  <p class="meta">${item.minutes} мин на порцию · ${item.tool}</p>
  <section class="shopping"><h2>Что купить</h2>
  <div class="counter"><span>Порции</span><button aria-label="Уменьшить" data-step="-1" disabled>−</button>
  <output id="portion">1</output><button aria-label="Увеличить" data-step="1">+</button></div>
  <ul>${item.ingredients
    .map(
      ([name, amount, unit]) =>
        `<li><span>${name}</span><b>${amount == null ? "" : `<span data-amount="${amount}">${amount.toLocaleString("ru-RU")}</span> `}${unit}</b></li>`,
    )
    .join("")}</ul>
  <div class="split"><strong aria-live="polite" id="cost">≈ ${item.price} ₽</strong><button class="under" data-copy>Скопировать список</button></div>
  <p class="hint">${note} Время на дополнительные порции зависит от размера посуды.</p></section></div>
  <div class="meal">${art(item)}${favorite(item)}</div>
  <section class="steps"><h2>Как готовить</h2><ol>${item.steps.map((text) => `<li>${text}</li>`).join("")}</ol>
  <a class="btn" href="recipes.html">Другие рецепты</a></section></section>`;
}

const about = `<section class="wrap space duo">
<div class="copy"><h1>У каждого своя тень</h1><p class="lead">Ты доделываешь проект. А за спиной уже вырос волк, который готов съесть весь макет.</p>
<p>Мы придумали голодного двойника, чтобы о перерыве было проще заговорить. Волк рычит, ворона торопит, ёж огрызается. Можно спросить у друзей, кто у них сегодня, и вместе решить, что приготовить.</p>
<a class="btn" href="recipes.html">Выбрать блюдо</a></div>
<img src="assets/glass.webp" alt="Студенты за общим столом. Над ними три огромные звериные тени."></section>
<section class="band"><div class="wrap space"><h2>Как устроен подбор</h2>
<div class="columns"><p>Укажи, сколько времени есть на перерыв и сколько готов потратить на порцию.</p><p>Выбери технику. Даже с одним чайником можно приготовить кускус с овощами.</p><p>В рецепте укажи число порций. Список продуктов и общая сумма пересчитаются автоматически.</p></div></div></section>`;

await graphics();
const pages = [
  [
    "index",
    "Голоден как волк?",
    home,
    "Рецепты для студентов. Выбери блюдо по бюджету, времени и технике на кухне.",
  ],
  [
    "recipes",
    "Рецепты",
    catalogue(false),
    "Подбор рецептов на компанию по времени, оборудованию и цене.",
  ],
  ["saved", "Избранное", catalogue(true), "Твои сохранённые рецепты."],
  [
    "about",
    "О сервисе",
    about,
    "Зачем студенту звериная тень и как накормить проектную команду.",
  ],
  [
    "styleguide",
    "Стайлгайд",
    guide({ select, ranges, card, recipes }),
    "Графика, UI Kit и правила применения айдентики «Звериная тень».",
  ],
  ...recipes.map((item) => [item.id, item.title, detail(item), item.note]),
];
await Promise.all(
  pages.map((page) =>
    writeFile(new URL(page[0] + ".html", dist), shell(...page)),
  ),
);
