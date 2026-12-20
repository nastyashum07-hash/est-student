"use strict";
const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const menu = one(".menu");
const nav = one("#nav");
function toggleNav(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
  if (open) one("a", nav).focus();
}
menu.addEventListener("click", () =>
  toggleNav(!nav.classList.contains("open")),
);
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggleNav(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggleNav(false);
    menu.focus();
  }
});
const modal = one("#picker");
all("[data-pick]").forEach((btn) =>
  btn.addEventListener("click", () => modal.showModal()),
);
if (modal) {
  one("[data-close]").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    const b = modal.getBoundingClientRect();
    if (
      e.clientX < b.left ||
      e.clientX > b.right ||
      e.clientY < b.top ||
      e.clientY > b.bottom
    )
      modal.close();
  });
  window.addEventListener("pageshow", () => modal.close());
}
let messageTimer;
function notify(text) {
  const toast = one("#status");
  toast.textContent = text;
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => (toast.textContent = ""), 2500);
}

const key = "est:favorites:v1";
function loadSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(ids)) return new Set(ids);
  } catch {
    /* Private browsing may prevent storage. */
  }
  return new Set();
}
let saved = loadSaved();
function updateSaved() {
  const counter = one("[data-count]");
  counter.textContent = saved.size;
  counter.hidden = !saved.size;
  all("[data-save]").forEach((button) => {
    const active = saved.has(button.dataset.save);
    button.setAttribute("aria-pressed", String(active));
    const title = one("h3", button.closest(".card") || document)?.textContent;
    const action = active ? "Убрать из избранного" : "В избранное";
    button.title = action;
    button.setAttribute(
      "aria-label",
      button.closest(".card") ? action + ". " + title : action,
    );
    const label = one("span", button);
    if (label) label.textContent = active ? "В избранном" : "В избранное";
  });
  if (one("[data-saved]")) {
    all(".card").forEach((card) => (card.hidden = !saved.has(card.dataset.id)));
    one("[data-empty]").hidden = !!one(".card:not([hidden])");
  }
}
all("[data-save]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const id = btn.dataset.save;
    const wasSaved = saved.has(id);
    if (wasSaved) saved.delete(id);
    else saved.add(id);
    try {
      localStorage.setItem(key, JSON.stringify([...saved]));
      notify(wasSaved ? "Рецепт удалён из избранного" : "Рецепт в избранном");
    } catch {
      notify(
        "Хранилище недоступно. Изменения сохранятся до закрытия страницы.",
      );
    }
    updateSaved();
  }),
);
updateSaved();
window.addEventListener("storage", () => {
  saved = loadSaved();
  updateSaved();
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    saved = loadSaved();
    updateSaved();
  }
});

const filter = one("[data-filters]");
if (filter) {
  const url = new URL(location.href);
  const normalise = (s) => s.trim().toLowerCase().replaceAll("ё", "е");
  const params = ["q", "tool", "time", "price"];
  const showResults = () => {
    const { q, time, price, tool } = Object.fromEntries(new FormData(filter));
    const words = normalise(q).split(/\s+/);
    let total = 0;
    all(".card").forEach((card) => {
      const data = card.dataset;
      card.hidden = Boolean(
        (time && +data.time > +time) ||
        (price && +data.price > +price) ||
        (tool && data.tool !== tool) ||
        !words.every((w) => normalise(data.name).includes(w)),
      );
      if (!card.hidden) total++;
    });
    one("[data-empty]").hidden = total > 0;
    one(".results").textContent = "Найдено рецептов: " + total;
    one(".caption").hidden = !total;
    const query = new URLSearchParams();
    for (const [k, v] of new FormData(filter)) {
      if (v) query.set(k, v);
    }
    url.search = query.toString();
    if (location.protocol !== "file:") history.replaceState(null, "", url);
  };
  params.forEach((k) => {
    const el = filter.elements.namedItem(k);
    el.value = url.searchParams.get(k) || "";
    if (el.selectedIndex === -1) el.selectedIndex = 0;
  });
  filter.addEventListener("input", showResults);
  filter.addEventListener("submit", (event) => {
    event.preventDefault();
    showResults();
  });
  filter.addEventListener("reset", () => queueMicrotask(showResults));
  one("[data-clear]").addEventListener("click", () => filter.reset());
  showResults();
}
const portion = one(".portion");
if (portion) {
  let count = 1;
  const [less, more] = all("button", portion);
  const forms = {
    ломтик: ["ломтик", "ломтика", "ломтиков"],
    ломтика: ["ломтик", "ломтика", "ломтиков"],
    листа: ["лист", "листа", "листьев"],
    зубчик: ["зубчик", "зубчика", "зубчиков"],
  };
  const russian = new Intl.PluralRules("ru");
  const plural = (n, options) =>
    options[{ one: 0, few: 1, many: 2 }[russian.select(n)] ?? 2];
  function change(by) {
    count = Math.min(6, Math.max(1, count + by));
    less.disabled = count === 1;
    more.disabled = count === 6;
    one("span", portion).textContent =
      count + " " + plural(count, ["порция", "порции", "порций"]);
    all("[data-qty]").forEach((q) => {
      const amount = +q.dataset.qty * count;
      q.textContent = amount.toLocaleString("ru");
      const unit = q.nextElementSibling;
      if (forms[unit.dataset.unit])
        unit.textContent = plural(amount, forms[unit.dataset.unit]);
    });
    one("[data-sum]").textContent =
      "Примерно " + count * Number(portion.dataset.price) + " ₽";
  }
  less.addEventListener("click", () => change(-1));
  more.addEventListener("click", () => change(1));
}
all("[data-object]").forEach((btn) =>
  btn.addEventListener("click", () => {
    all("[data-object]").forEach((b) =>
      b.setAttribute("aria-pressed", String(btn === b)),
    );
    all("[data-figure]").forEach(
      (f) => (f.hidden = f.dataset.figure !== btn.dataset.object),
    );
  }),
);
all("[data-copy]").forEach((btn) =>
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      notify("Скопировано " + btn.dataset.copy);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(one(".hex", btn));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      notify("Цвет выделен для копирования");
    }
  }),
);

// In the guide the control previews the two states without changing the user's collection.
const demo = one("[data-demo]");
if (demo) {
  const renderDemo = (active) => {
    demo.setAttribute("aria-pressed", String(active));
    one("span", demo).textContent = active ? "В избранном" : "В избранное";
    demo.setAttribute(
      "aria-label",
      active ? "Пример. Убрать из избранного" : "Пример. В избранное",
    );
  };
  renderDemo(false);
  demo.addEventListener("click", () =>
    renderDemo(demo.getAttribute("aria-pressed") !== "true"),
  );
}

const chapters = all(".chapters a");
if (chapters.length) {
  const track = one(".chapters");
  const sections = chapters.map((a) => one(a.hash));
  let last = -1;
  function updateAnchor() {
    const bottom =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2;
    const active = bottom
      ? sections.length - 1
      : sections.findLastIndex(
          (s) =>
            s.getBoundingClientRect().top <=
            Math.max(165, window.innerHeight * 0.23),
        );
    if (active === last) return;
    chapters[last]?.removeAttribute("aria-current");
    last = active;
    const target = chapters[active];
    if (!target) return;
    target.setAttribute("aria-current", "location");
    if (track.scrollWidth > track.clientWidth) {
      track.scrollLeft +=
        target.getBoundingClientRect().left +
        (target.offsetWidth - track.clientWidth) / 2;
    }
  }
  window.addEventListener("scroll", updateAnchor, { passive: true });
  updateAnchor();
}
