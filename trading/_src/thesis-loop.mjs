// Copies a finished build of naimkatiman/thesis-loop into trading/thesis-loop/, replay only.
//   node trading/_src/thesis-loop.mjs path/to/thesis-loop
// Needs esbuild, found the same way as in bundle.mjs. og.jpg in the folder is kept: it is a picture of the first screen.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const from = resolve(process.argv[2] ?? join(here, "..", "..", "..", "thesis-loop"));
const tools = process.env.LAB_TOOLS || (existsSync(join(here, "node_modules", "esbuild")) ? here : join(here, "..", "..", "..", "_tools"));
const { build } = createRequire(join(tools, "package.json"))("esbuild");
const dist = join(from, "dist"), out = join(here, "..", "thesis-loop"), URL = "https://naimkatiman.github.io/trading/thesis-loop/";
execFileSync(process.execPath, [join(from, "scripts", "build.mjs"), "--page"], { cwd: from }); // no live prices and no AI key

for (const d of ["data", "fonts"]) mkdirSync(join(out, d), { recursive: true });
await build({
  entryPoints: ["app.js", "worker.js", "style.css"].map((f) => join(dist, f)),
  outdir: out, bundle: true, minify: true, format: "esm", target: "es2022", legalComments: "none", external: ["*.woff2"],
});
for (const f of ["icon.svg", "fonts/overpass.woff2", "data/prices.json", "data/events.json", "data/opening.json", "data/recorded-ai.json"]) copyFileSync(join(dist, f), join(out, f));

const swap = (s, a, b) => { if (!s.includes(a)) throw new Error(`index.html has changed: ${a}`); return s.replace(a, b); };
const say = "Trading agents that research, build, test, practise and learn, and never trade without your yes. A free replay on recorded crypto prices, with paper money only.";
let page = readFileSync(join(dist, "index.html"), "utf8").replace(/<meta name="claude:search"[^>]*>\n/, "");
page = swap(page, "<title>Thesis Loop</title>", "<title>Thesis Loop: does your trading idea stay above water?</title>");
page = page.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${say}">
<link rel="canonical" href="${URL}">
<meta property="og:title" content="Thesis Loop"><meta property="og:description" content="${say}"><meta property="og:type" content="website"><meta property="og:url" content="${URL}"><meta property="og:image" content="${URL}og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="A 3D survey map of one trading idea, standing in water"><meta name="twitter:card" content="summary_large_image">`);
page = swap(page, "Coin Metrics</a>, CC BY-NC 4.0.", 'Coin Metrics</a>, reduced to one a day and used under <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>, for non-commercial use only. <a href="licences.txt">All licences</a>.');
writeFileSync(join(out, "index.html"), page);

const git = (...a) => execFileSync("git", ["-C", from, ...a], { encoding: "utf8" }).trim();
writeFileSync(join(out, "VERSION.txt"), `Built from github.com/naimkatiman/thesis-loop at ${git("log", "-1", "--format=%h %cs")}${git("status", "--porcelain") ? ", with changes that are not committed" : ""}\n`);
writeFileSync(join(out, "licences.txt"), `Thesis Loop uses this work by others.

Prices (data/prices.json): Coin Metrics community data, https://github.com/coinmetrics/data
Creative Commons Attribution-NonCommercial 4.0 International, https://creativecommons.org/licenses/by-nc/4.0/
Changed: reduced to one reference price a day for six markets. No commercial use. Coin Metrics does not endorse this page.

Events (data/events.json): facts retold in our own words, each with a link to its source.

Overpass (fonts/overpass.woff2), SIL Open Font License 1.1:

${readFileSync(join(dist, "fonts", "OFL.txt"), "utf8")}
Thesis Loop itself:

${readFileSync(join(from, "LICENSE"), "utf8")}`);
