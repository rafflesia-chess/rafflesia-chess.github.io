/** Joins the page with the engine, the logo and chess.js into site/, and writes site/board.css with the board colours, the arrow and
 * the marks of mcanzi.de's palette (or of the file PALETTE names): node tools/site.js [folder of the engine, ../rafflesia by default] */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const engine = process.argv[2] || "../rafflesia";
const FILES = {
  "page": ".",
  [`${engine}/rafflesia.js`]: "rafflesia.js",
  [`${engine}/rafflesia-net.js`]: "rafflesia-net.js",
  [`${engine}/clock.js`]: "clock.js",
  [`${engine}/logo.svg`]: "logo.svg",
  "node_modules/chess.js/dist/esm/chess.js": "chess.js",
  "node_modules/chess.js/LICENSE": "licences/chess.js.txt",
};

rmSync("site", { recursive: true, force: true });
mkdirSync("site");
for (const [from, to] of Object.entries(FILES)) cpSync(from, `site/${to}`, { recursive: true });

const PALETTE = "https://mcanzi.de/css/palette.css", THEMED = ["board-light", "board-dark", "board-arrow"];
const page = ["page/style.css", "page/js/board.js", "page/js/play.js"].map((f) => readFileSync(f, "utf8")).join("\n");
const used = new Set([...page.matchAll(/(?:--|one\(")((?:board|mark)-[\w-]+)/g)].map(([, name]) => name)
  .concat([...page.matchAll(/\{ name: "(\w+)", sign:/g)].flatMap(([, name]) => [`mark-${name}`, `mark-${name}-at`])));
const palette = process.env.PALETTE ? readFileSync(process.env.PALETTE, "utf8") : await fetch(PALETTE).then((r) => {
  if (!r.ok) throw new Error(`${PALETTE}: ${r.status}`);
  return r.text();
});
const block = (selector) => {
  const body = palette.match(new RegExp(`${selector}\\s*\\{([^}]*)\\}`))?.[1] || "";
  return [...body.matchAll(/--((?:board|mark)-[\w-]+)\s*:\s*([^;]+)(?:;|$)/g)].filter(([, name]) => !/^board-(top|bottom)$/.test(name));
};
const green = block(":root"), purple = block(':root\\[data-theme="?twilight"?\\]');
for (const [theme, found, needed] of [["green", green, used], ["purple", purple, THEMED]]) {
  const missing = [...needed].filter((name) => !found.some(([, n]) => n === name));
  if (missing.length) throw new Error(`The palette has no ${missing.map((n) => `--${n}`).join(", ")} for the ${theme} board.`);
}
const rules = (found) => found.map(([, name, value]) => `  --${name}: ${value.trim()};`).join("\n");
writeFileSync("site/board.css", `:root {\n${rules(green)}\n}\n:root[data-board="purple"] {\n${rules(purple)}\n}\n`);
