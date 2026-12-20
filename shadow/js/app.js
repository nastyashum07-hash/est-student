"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const query = new URLSearchParams(location.search);
const storeKey = "est.shadow.favorites.v1";
const catalog = $("[data-catalog]");
const filters = $("#filters");
const recipe = $(".recipe");
const favorites = loadFavorites();

function loadFavorites() {
  try {
    const ids = JSON.parse(localStorage.getItem(storeKey) || "[]");
    return new Set(
      Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [],
    );
  } catch {
    return new Set();
  }
}

function syncFavorites() {
  $("[data-count]").textContent = favorites.size;
  $$("[data-save]").forEach((button) => {
    const pressed = favorites.has(button.dataset.save);
    button.setAttribute("aria-pressed", String(pressed));
    button.setAttribute(
      "title",
      pressed ? "Убрать из избранного" : "Добавить в избранное",
    );
  });
}

function updateCatalog() {
  if (!catalog) return;
  const params = filters ? new FormData(filters) : null;
  let visible = 0;
  for (const card of $$(".card", catalog)) {
    const { id, minutes, price, tool } = card.dataset;
    const matches = params
      ? (!params.get("time") ||
          Number(minutes) <= Number(params.get("time"))) &&
        (!params.get("price") ||
          Number(price) <= Number(params.get("price"))) &&
        (!params.get("tool") || tool === params.get("tool"))
      : favorites.has(id);
    card.hidden = !matches;
    if (matches) visible++;
  }
  $("#found").textContent = visible ? `Рецептов — ${visible}` : "";
  $("#empty").hidden = visible > 0;
}

function setParams(params) {
  try {
    const target = new URL(location.href);
    target.search = params.toString();
    history.replaceState(null, "", target);
  } catch {
    // When opened as a local file the browser may refuse to rewrite the URL.
  }
}

function applyFilters() {
  const params = new URLSearchParams();
  for (const [key, value] of new FormData(filters)) {
    if (value) params.set(key, value);
  }
  setParams(params);
  updateCatalog();
}

if (filters) {
  for (const select of $$("select", filters)) {
    const value = query.get(select.name);
    if ([...select.options].some((option) => option.value === value))
      select.value = value;
  }
  filters.addEventListener("change", applyFilters);
  filters.addEventListener("reset", () => requestAnimationFrame(applyFilters));
}

for (const button of $$("[data-save]")) {
  button.addEventListener("click", () => {
    const { save: id } = button.dataset;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    try {
      localStorage.setItem(storeKey, JSON.stringify([...favorites]));
    } catch {
      button.title = "Хранение отключено. Закладки доступны до перезагрузки.";
    }
    syncFavorites();
    updateCatalog();
  });
}

function refresh() {
  favorites.clear();
  loadFavorites().forEach((id) => favorites.add(id));
  syncFavorites();
  updateCatalog();
}

window.addEventListener("storage", refresh);
window.addEventListener("pageshow", refresh);
syncFavorites();
updateCatalog();

const toggle = $(".switch");
function menu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Закрыть" : "Меню";
}
toggle.hidden = false;
toggle.addEventListener("click", () =>
  menu(toggle.getAttribute("aria-expanded") !== "true"),
);
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    toggle.getAttribute("aria-expanded") === "true"
  ) {
    menu(false);
    toggle.focus();
  }
});

const changeBeast = (id) => {
  $$(".scene").forEach((scene) => {
    scene.hidden = scene.id !== id;
  });
  $$("[data-beast]").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.beast === id)),
  );
};
$$("[data-beast]").forEach((b) =>
  b.addEventListener("click", () => changeBeast(b.dataset.beast)),
);

async function copyText(button, text) {
  const label = $("[data-hex]", button) || $("span", button) || button;
  if (button.dataset.feedback) return;
  const original = label.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.dataset.feedback = "true";
    label.textContent = "Скопировано";
    setTimeout(() => {
      label.textContent = original;
      delete button.dataset.feedback;
    }, 1700);
  } catch {
    window.prompt("Выдели и скопируй текст", text);
  }
}
$$("[data-hex]").forEach((b) =>
  b.addEventListener("click", () => copyText(b, b.dataset.hex)),
);

if (recipe) {
  const minus = $('[data-step="-1"]');
  const plus = $('[data-step="1"]');
  const format = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });
  const units = {
    ломтик: ["ломтик", "ломтика", "ломтиков"],
    ломтика: ["ломтик", "ломтика", "ломтиков"],
    зубчик: ["зубчик", "зубчика", "зубчиков"],
    листа: ["лист", "листа", "листьев"],
  };
  const quantity = $$("[data-amount]").map((label) => ({
    label,
    base: Number(label.dataset.amount),
    unit: label.nextSibling.textContent.trim(),
  }));
  function unitFor(amount, unit) {
    if (!units[unit]) return unit;
    const category = new Intl.PluralRules("ru-RU").select(amount);
    return units[unit][category === "one" ? 0 : category === "few" ? 1 : 2];
  }
  function show(n) {
    const portions = Math.max(1, Math.min(12, Math.trunc(n) || 1));
    $("#portion").value = portions;
    minus.disabled = portions === 1;
    plus.disabled = portions === 12;
    for (const { label, base, unit } of quantity) {
      const amount = base * portions;
      label.textContent = format.format(amount);
      label.nextSibling.textContent = " " + unitFor(amount, unit);
    }
    $("#cost").textContent =
      `≈ ${format.format(Number(recipe.dataset.base) * portions)} ₽`;
    const params = new URLSearchParams();
    if (portions > 1) params.set("n", portions);
    setParams(params);
  }
  for (const button of [minus, plus]) {
    button.addEventListener("click", () =>
      show(Number($("#portion").value) + Number(button.dataset.step)),
    );
  }
  show(Number(query.get("n")));
  const copy = $("[data-copy]");
  copy.addEventListener("click", () => {
    const heading = `${$("h1").textContent} · Порций — ${$("#portion").value}`;
    const lines = $$(".shopping li").map(
      (li) => `${$("span", li).textContent} — ${$("b", li).textContent}`,
    );
    copyText(copy, [heading, ...lines, $("#cost").textContent].join("\n"));
  });
}
