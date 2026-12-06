/** Joins the page with the engine, the logo, chess.js and the fonts into site/: node tools/site.js [folder of the engine, ../rafflesia by default] */
import { cpSync, mkdirSync, rmSync } from "node:fs";

const engine = process.argv[2] || "../rafflesia";
const FILES = {
  "page": ".",
  [`${engine}/rafflesia.js`]: "rafflesia.js",
  [`${engine}/clock.js`]: "clock.js",
  [`${engine}/logo.svg`]: "logo.svg",
  "node_modules/chess.js/dist/esm/chess.js": "chess.js",
  "node_modules/chess.js/LICENSE": "licences/chess.js.txt",
  "node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2": "fonts/fraunces.woff2",
  "node_modules/@fontsource-variable/fraunces/LICENSE": "licences/fraunces.txt",
  "node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2": "fonts/figtree.woff2",
  "node_modules/@fontsource-variable/figtree/LICENSE": "licences/figtree.txt",
};

rmSync("site", { recursive: true, force: true });
mkdirSync("site");
for (const [from, to] of Object.entries(FILES)) cpSync(from, `site/${to}`, { recursive: true });
