#!/usr/bin/env node
// Generates dist/sw.js with a complete precache manifest after Vite builds.
// Everything the app needs afterwards comes from the cache, including the WASM
// core, the worker chunk and PWA icons.

import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

const root = resolve(process.cwd());
const dist = resolve(root, "dist");
const templatePath = resolve(root, "scripts", "sw-template.js");
const outputPath = join(dist, "sw.js");

function walk(directory) {
  const result = [];
  for (const entry of readdirSync(directory)) {
    const full = join(directory, entry);
    const stats = statSync(full);
    if (stats.isDirectory()) result.push(...walk(full));
    else if (stats.isFile()) result.push(full);
  }
  return result;
}

const files = walk(dist)
  .filter((file) => {
    const name = relative(dist, file).split(sep).join("/");
    return (
      name !== "sw.js" &&
      !name.endsWith(".map") &&
      !name.endsWith(".DS_Store") &&
      !name.endsWith("~")
    );
  })
  .sort();

if (!files.some((file) => relative(dist, file) === "index.html")) {
  throw new Error("dist/index.html is missing; run Vite before generating sw.js");
}

const hash = createHash("sha256");
for (const file of files) {
  const name = relative(dist, file).split(sep).join("/");
  hash.update(name);
  hash.update(readFileSync(file));
  hash.update("\n");
}
const cacheName = `evihcra-web-${hash.digest("hex").slice(0, 16)}`;
const urls = files.map((file) => `./${relative(dist, file).split(sep).join("/")}`);

const template = readFileSync(templatePath, "utf8");
const serviceWorker = template
  .replaceAll("__CACHE_NAME__", JSON.stringify(cacheName))
  .replaceAll("__PRECACHE_URLS__", JSON.stringify(urls, null, 2));

writeFileSync(outputPath, serviceWorker, "utf8");
console.log(`Generated dist/sw.js (${cacheName}, ${urls.length} precached files)`);
