import { execFileSync } from "node:child_process";
import { mkdir, copyFile, cp, writeFile } from "node:fs/promises";

const root = new URL("./", import.meta.url);
const out = new URL("public/", root);
const sites = ["egg", "shadow"];
for (const name of sites) {
  const cwd = new URL(name + "/", root);
  for (const command of [
    ["src/build.mjs"],
    ["scripts/check.mjs"],
    ["--check", "dist/js/app.js"],
  ]) {
    execFileSync(process.execPath, command, { cwd, stdio: "inherit" });
  }
}
await mkdir(out, { recursive: true });
await copyFile(new URL("index.html", root), new URL("index.html", out));
await writeFile(new URL(".nojekyll", out), "");
for (const name of sites) {
  await cp(new URL(name + "/dist/", root), new URL(name + "/", out), {
    recursive: true,
  });
}
