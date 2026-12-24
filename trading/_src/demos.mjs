// Puts the tools' own static builds where this site can open them. Rebuild when a tool changes:
//   mini-bloomberg:   npm ci --ignore-scripts && npm run build:demo        makes dist/
//   mini-hedge-fund:  python fund.py --demo --export OUT --data-dir TMP --no-browser    three times, for a history to show
//   node trading/_src/demos.mjs <mini-bloomberg checkout> <mini-hedge-fund checkout> <OUT>
import { cpSync, readFileSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), ".."),
  [mb, mhf, out] = process.argv.slice(2);
if (!out) throw new Error("three folders needed, see the top of this file");
const rev = (dir) => execFileSync("git", ["-C", dir, "log", "-1", "--format=%h %cs"]).toString().trim();
const put = (from, slug, dir) => {
  const to = join(root, slug, "demo");
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
  writeFileSync(join(to, "VERSION.txt"), `Built from github.com/naimkatiman/${slug} at ${rev(dir)}\n`);
  return to;
};

const a = put(join(mb, "dist"), "mini-bloomberg", mb);
// Its service worker clears every cache of the origin it runs on. Here it would share that origin with the other tools, so it stays out.
rmSync(join(a, "sw.js"), { force: true });
const js = readdirSync(join(a, "assets"))
  .filter((f) => f.endsWith(".js"))
  .map((f) => join(a, "assets", f))
  .find((f) => readFileSync(f, "utf8").includes("serviceWorker"));
if (!js) throw new Error("the service worker line was not found, look before you publish");
const text = readFileSync(js, "utf8"),
  cut = text.replace(/[`"']serviceWorker[`"']\s*in navigator\s*&&/, "!1&&");
if (cut === text) throw new Error("the service worker line has changed, look before you publish");
writeFileSync(js, cut);

const h = put(out, "mini-hedge-fund", mhf);
// An export says it updates every hour. This copy is saved once, on made-up prices, so its banner says that instead.
const app = join(h, "static", "app.js"),
  before = readFileSync(app, "utf8");
const after = before
  .replace('"A public track record.", "This paper fund has traded on its own since "', '"An example on made-up prices.", "This copy was saved on "')
  .replace('", updated every hour. Paper money only', '" and does not update. Paper money only');
if (!after.includes("An example on made-up prices.") || !after.includes('" and does not update.') || after.includes("updated every hour"))
  throw new Error("the banner of the hedge fund demo has changed, look before you publish");
writeFileSync(app, after);
console.log("two demos in place");
