// Draws every picture that shows the instrument, from the instrument itself:  node trading/_src/pictures.mjs <address of /trading/>
// Run it after a change to how the instrument looks. Playwright comes from LAB_PLAYWRIGHT, by default ~/.100x.
import { createRequire } from "node:module";
import { existsSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { TOOLS } from "./tools.mjs";
const OUT = join(dirname(fileURLToPath(import.meta.url)), ".."),
  [base, only] = process.argv.slice(2); // a second word, cards, redraws the cards from the saved pictures
const here = dirname(fileURLToPath(import.meta.url)),
  mine = existsSync(join(here, "node_modules", "playwright")) ? here : join(homedir(), ".100x");
const { chromium } = createRequire(join(process.env.LAB_PLAYWRIGHT || mine, "package.json"))("playwright");
const b = await chromium.launch({
  channel: "chromium",
  args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist", "--mute-audio"],
});
const stop = setTimeout(() => {
  console.log("out of time");
  process.exit(2);
}, 80000);
const open = async (width, height, o = {}) => {
  const p = await (await b.newContext({ viewport: { width, height }, reducedMotion: "reduce", ...o })).newPage();
  await p.goto(base);
  await p.waitForSelector("html.ready", { timeout: 30000 });
  return p;
};
const save = (name, url) => {
  const d = Buffer.from(url.split(",")[1], "base64");
  writeFileSync(join(OUT, name), d);
  console.log(name, Math.round(d.length / 1024) + " KB");
  return url;
};
const phone = { deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  IDS = ["", "cost", "replay", "look", "test", "audit"],
  pics = {};

if (only === "cards") {
  const { readFileSync } = await import("node:fs"),
    got = (n) => "data:image/webp;base64," + readFileSync(join(OUT, "assets", n + ".webp")).toString("base64");
  pics.whole = got("instrument");
  for (let i = 1; i < 6; i++) pics[i] = got(IDS[i] + "-light");
} else
  await Promise.all([
    (async () => {
      const p = await open(1440, 900);
      for (const theme of ["light", "dark"])
        save(
          `assets/first-${theme}.webp`,
          await p.evaluate((theme) => __lab.picture(0, { opening: true, theme, clip: __lab.safe() }), theme),
        );
      await p.close();
      const w = await open(1440, 900);
      pics.whole = save("assets/instrument.webp", await w.evaluate(() => __lab.picture(0, { clip: __lab.safe() })));
      await w.close();
    })(),
    (async () => {
      const p = await open(390, 844, phone);
      for (const theme of ["light", "dark"])
        save(
          `assets/first-tall-${theme}.webp`,
          await p.evaluate((theme) => __lab.picture(0, { opening: true, theme, fades: false }), theme),
        );
      await p.close();
      const w = await open(390, 844, phone);
      save(
        "assets/instrument-tall.webp",
        await w.evaluate(() => __lab.picture(0, { clip: { l: 0, r: 390, t: 170, b: 720 } })),
      );
      await w.close();
    })(),
    (async () => {
      const p = await open(1040, 960, { deviceScaleFactor: 1 });
      for (let i = 1; i < 6; i++)
        for (const theme of ["light", "dark"]) {
          const u = save(
            `assets/${IDS[i]}-${theme}.webp`,
            await p.evaluate(
              ([i, theme]) =>
                __lab.picture(i, { theme, turn: -0.3, tilt: 0.62, safe: { l: 70, r: 970, t: 60, b: 880 } }),
              [i, theme],
            ),
          );
          if (theme === "light") pics[i] = u;
        }
      await p.close();
    })(),
  ]);
// the cards that a shared link shows
const card = async (dir, name, line, pic, wide) => {
  const p = await (await b.newContext({ viewport: { width: 1200, height: 630 } })).newPage();
  const html = `<!DOCTYPE html><link rel="stylesheet" href="${base}assets/type.css"><style>body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;font-family:Barlow;color:#17191b;background:radial-gradient(120% 90% at 50% 38%,#e4e6e6 0,#d9dbdb 46%,#c3c6c7 100%)}h1{font-weight:500;font-size:${wide ? 52 : 76}px;line-height:1;letter-spacing:-.025em;margin:0}p{margin:${wide ? "8px" : "14px"} 0 0;font-size:${wide ? 26 : 30}px;line-height:1.28;color:#4e5457}div{position:absolute;left:60px;${wide ? "top:28px" : "top:190px;width:430px"}}small{position:absolute;left:60px;top:48px;font-size:24px;font-weight:600}img{position:absolute;${wide ? "left:50%;top:118px;height:512px;transform:translateX(-50%)" : "right:-30px;top:-10px;width:710px"}}</style>${wide ? "" : "<small>Open source trading lab</small>"}<div><h1>${name}</h1><p>${line}</p></div><img src="${pic}">`;
  await p.route("**/card", (r) => r.fulfill({ contentType: "text/html", body: html }));
  await p.goto(base + "card");
  await p.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode()));
  });
  await p.screenshot({ path: join(OUT, dir, "og.jpg"), type: "jpeg", quality: 86 });
  await p.close();
};
await Promise.all([
  card("", "Open source trading lab", "Five free tools to check what a trade is really worth.", pics.whole, true),
  ...TOOLS.map((t, i) => card(t.slug, t.name, t.headline, pics[i + 1])),
]);
console.log("drew the pictures and " + (TOOLS.length + 1) + " cards");
clearTimeout(stop);
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]);
process.exit(0);
