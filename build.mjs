import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import {
  copyFile,
  cp,
  mkdir,
  readFile,
  readdir,
  stat,
  writeFile,
} from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = new URL("./", import.meta.url);
const out = new URL("public/", root);
const sites = ["egg", "shadow"];

// The two website projects can still be opened independently from their dist folders.
function buildProject(name) {
  const cwd = new URL(name + "/", root);
  for (const command of [
    ["src/build.mjs"],
    ["scripts/check.mjs"],
    ["--check", "dist/js/app.js"],
  ])
    execFileSync(process.execPath, command, { cwd, stdio: "inherit" });
}

// In production, each guide has a dedicated origin-relative directory and local assets.
// The hash is intentionally left outside the match to preserve UI Kit deep links.
function publicLinks(html, name, isGuide) {
  return html.replace(
    /(href|action)="([a-z-]+[.]html)(?=["?#])/g,
    (_, attr, page) => {
      let path = page;
      if (page === "styleguide.html")
        path = isGuide ? "./" : `../${name}-guide/`;
      else if (isGuide) path = `../${name}/${page}`;
      return `${attr}="${path}`;
    },
  );
}

async function publish(name) {
  const source = new URL(name + "/dist/", root);
  const site = new URL(name + "/", out);
  const guide = new URL(name + "-guide/", out);
  await cp(source, site, { recursive: true });
  await mkdir(guide, { recursive: true });
  for (const group of ["css", "js", "fonts", "assets"]) {
    await cp(new URL(group, source), new URL(group, guide), {
      recursive: true,
    });
  }
  for (const file of await readdir(source)) {
    if (!file.endsWith(".html")) continue;
    const isGuide = file === "styleguide.html";
    const sourceHTML = await readFile(new URL(file, source), "utf8");
    const page = isGuide ? new URL("index.html", guide) : new URL(file, site);
    await writeFile(page, publicLinks(sourceHTML, name, isGuide));
  }
  // Existing bookmarks keep working, including fragments.
  await writeFile(
    new URL("styleguide.html", site),
    `<!doctype html><html lang="ru"><meta charset="utf-8"><title>ЕСТЬ · Стайлгайд</title>
    <script>location.replace("../${name}-guide/"+location.search+location.hash)</script>
    <a href="../${name}-guide/">Открыть стайлгайд</a></html>`,
  );
}

async function validateLinks() {
  const pages = new Map();
  for (const relative of await readdir(out, { recursive: true })) {
    if (!relative.endsWith(".html")) continue;
    const url = new URL(relative, out);
    pages.set(url.pathname, await readFile(url, "utf8"));
  }
  for (const [path, html] of pages) {
    for (const [, value] of html.matchAll(/(?:href|src|action)="([^"]+)"/g)) {
      const dest = new URL(value, new URL("file://" + path));
      if (dest.pathname.endsWith("/")) dest.pathname += "index.html";
      assert(dest.pathname.startsWith(out.pathname));
      assert((await stat(fileURLToPath(dest))).size > 0, value);
      if (dest.hash)
        assert(
          pages.get(dest.pathname)?.includes(`id="${dest.hash.slice(1)}"`),
          value,
        );
    }
  }
  console.log(`Проверены файлы и ссылки. HTML-страниц — ${pages.size}`);
}

sites.forEach(buildProject);
await mkdir(out, { recursive: true });
await copyFile(new URL("index.html", root), new URL("index.html", out));
await writeFile(new URL(".nojekyll", out), "");
for (const site of sites) await publish(site);
await validateLinks();
