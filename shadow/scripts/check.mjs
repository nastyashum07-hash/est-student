import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import { recipes } from "../src/recipes.mjs";

const root = new URL("../dist/", import.meta.url);
const pages = (await readdir(root)).filter((name) => name.endsWith(".html"));
const content = new Map(
  await Promise.all(
    pages.map(async (name) => [
      name,
      await readFile(new URL(name, root), "utf8"),
    ]),
  ),
);
const ids = new Map();
assert.equal(pages.length, recipes.length + 5);
for (const [name, html] of content) {
  const fields = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  ids.set(name, new Set(fields));
  assert.equal(ids.get(name).size, fields.length, name + " — повтор id");
  assert.equal((html.match(/<h1\b/g) || []).length, 1, name + " — один h1");
  assert.match(html, /<html lang="ru"/);
  assert.match(html, /<meta name="viewport"/);
  assert.match(html, /<title>.+?<\/title>/);
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g))
    assert.match(tag, /\salt="/);
}
async function checkResource(url) {
  assert.ok(
    url.href.startsWith(root.href),
    "Ресурс за пределами сайта " + url.href,
  );
  assert.ok((await stat(url)).size > 0, "Пустой файл " + url.href);
}
for (const [name, html] of content) {
  for (const [, link] of html.matchAll(/\s(?:href|src|action)="([^"]+)"/g)) {
    const url = new URL(link, new URL(name, root));
    await checkResource(url);
    if (url.hash)
      assert.ok(
        ids.get(url.pathname.split("/").pop())?.has(url.hash.slice(1)),
        name + " — нет якоря " + link,
      );
  }
}
const css = new URL("css/main.css", root);
for (const [, link] of (await readFile(css, "utf8")).matchAll(
  /url\(["']?([^"')]+)["']?\)/g,
)) {
  if (!link.startsWith("data:")) await checkResource(new URL(link, css));
}
assert.equal(new Set(recipes.map((recipe) => recipe.id)).size, recipes.length);
for (const recipe of recipes) {
  assert.ok(content.has(recipe.id + ".html"));
  assert.ok(
    content.get("recipes.html").includes('data-id="' + recipe.id + '"'),
  );
  assert.ok(
    recipe.minutes > 0 &&
      recipe.price > 0 &&
      recipe.steps.length &&
      recipe.ingredients.length,
  );
}
console.log(
  "Проверены страницы, якоря, ресурсы и данные рецептов. Страниц — " +
    pages.length,
);
