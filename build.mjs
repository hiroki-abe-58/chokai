// src/ から chokai.css、icons/*.svg、brand/*.svg、preview/index.html を作る: node build.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { aliasOf } from "./src/alias-rules.mjs";
import { ALIASES } from "./src/aliases.mjs";
import { BRAND, inlineLogo } from "./src/brand.mjs";
import { ICONS } from "./src/icons.mjs";

const at = (path) => new URL(path, import.meta.url);
const read = (path) => readFileSync(at(path), "utf8").trim();
const write = (path, text) => writeFileSync(at(path), `${text}\n`);

const names = ICONS.map((icon) => icon.name);
const duplicated = names.filter((name, i) => names.indexOf(name) !== i);
if (duplicated.length) throw new Error(`アイコン名が重複しています: ${duplicated.join(", ")}`);
const orphans = Object.keys(ALIASES).filter((name) => !names.includes(name));
if (orphans.length) throw new Error(`別名の付け先がありません: ${orphans.join(", ")}`);

mkdirSync(at("icons"), { recursive: true });
mkdirSync(at("brand"), { recursive: true });
for (const { name, svg } of ICONS) write(`icons/${name}.svg`, svg);
for (const [file, svg] of Object.entries(BRAND)) write(`brand/${file}`, svg);

const values = [...new Set(ICONS.flatMap((icon) => icon.css))].sort();
if (new Set(values.map((rule) => rule.split(" ")[0])).size !== values.length) throw new Error("違う値が同じクラス名になりました");
const css = `${read("src/base.css")}\n\n/* ---- 動きの値。アイコンの間で使い回す ---- */\n${values.join("\n")}`;
write("chokai.css", css);

const svgOf = (name) => ICONS.find((icon) => icon.name === name).svg;
const material = ["notifications", "notifications_off"]
  .map((name, i) => read(`preview/material/${name}.svg`).replace("<svg", `<svg class="m m${i}"`))
  .join("");
const cssBytes = Buffer.byteLength(css);
const svgBytes = Buffer.byteLength(ICONS.map((icon) => icon.svg).join(""));

const slots = {
  "/*CSS*/": css,
  "/*ICONS*/": JSON.stringify(ICONS.map(({ css: _, ...icon }) => ({ ...icon, alias: aliasOf(icon.name) }))),
  "<!--LOGO-->": inlineLogo,
  "<!--FAVICON-->": `data:image/svg+xml,${encodeURIComponent(BRAND["favicon.svg"])}`,
  "<!--MATERIAL-->": material,
  "<!--BELL-->": svgOf("bell"),
  "<!--COPY-->": svgOf("copy"),
  "<!--CSS_SIZE-->": (cssBytes / 1000).toFixed(0),
  "<!--SVG_SIZE-->": (svgBytes / ICONS.length / 1000).toFixed(1),
  "<!--TOTAL-->": ((cssBytes + svgBytes) / 1e6).toFixed(1),
  "<!--COUNT-->": ICONS.length.toLocaleString("en-US"),
};
const html = Object.entries(slots).reduce(
  (page, [slot, value]) => page.replaceAll(slot, () => value),
  read("preview/template.html"),
);
write("preview/index.html", html);
console.log(`${ICONS.length} icons, icons ${svgBytes} bytes, css ${cssBytes} bytes`);
