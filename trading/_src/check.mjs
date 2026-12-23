// Checks the page with real input:  node trading/_src/check.mjs <address of /trading/> [part ...]
// Parts: sums, hands, camera, start, phone, plain, tools, sizes, low, speed. Without a name all but speed run, two at a time; speed wants a quiet machine, so it runs alone.
// Playwright comes from LAB_PLAYWRIGHT (a folder with a package.json that has it), by default ~/.100x.
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { race, prices, gap, DAYS } from "./app/core/race.js";
import { statement, START, setCost, setLate, setChecked } from "./app/core/statement.js";
import { CALLS, POSTED_WINS, wins } from "./app/core/audit.js";

const [base, ...only] = process.argv.slice(2);
const ALL = ["sums", "hands", "camera", "start", "phone", "plain", "tools", "sizes", "low"],
  parts = only.length ? only : ALL;
let bad = 0;
const ok = (n, c, x = "") => {
  console.log((c ? "PASS " : "FAIL ") + n + (x === "" ? "" : "  [" + x + "]"));
  if (!c) bad++;
};
const here = dirname(fileURLToPath(import.meta.url)),
  mine = existsSync(join(here, "node_modules", "playwright")) ? here : join(homedir(), ".100x");
const { chromium } = createRequire(join(process.env.LAB_PLAYWRIGHT || mine, "package.json"))("playwright");
const GPU = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist", "--mute-audio"];
const browsers = [],
  browser = async (args = GPU) => {
    const b = await chromium.launch({ channel: "chromium", args });
    browsers.push(b);
    return b;
  };
const timer = setTimeout(
  async () => {
    console.log("FAIL out of time");
    await Promise.race([Promise.all(browsers.map((b) => b.close())), new Promise((r) => setTimeout(r, 2000))]);
    process.exit(2);
  },
  only.length ? 75000 : 240000,
);

const WIDE = { viewport: { width: 1440, height: 900 } },
  PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
// How tall the digits of each module stand, counted in lit pixels of a screenshot, past any dollar sign
async function lit(p) {
  await rest(p);
  await p.waitForTimeout(600);
  const png = (await p.screenshot()).toString("base64");
  return p.evaluate(async (png) => {
    const im = new Image();
    im.src = "data:image/png;base64," + png;
    await im.decode();
    const w = innerWidth,
      h = innerHeight,
      c = new OffscreenCanvas(w, h),
      g = c.getContext("2d");
    g.drawImage(im, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data,
      on = (x, y) => {
        const i = (y * w + x) * 4;
        return Math.min(d[i], d[i + 1], d[i + 2]) > 120;
      },
      V = __lab.view.cam.position.constructor;
    return __lab.modules.slice(1).map((m) => {
      const s = m.screen,
        from = { look: 0.8, test: 0.85, cost: 0.8, replay: 1.3, audit: 0.18 }[m.id];
      let best = 0;
      for (let u = from; u < from + 0.9; u += 0.01) {
        let lo = 1e9,
          hi = -1;
        for (let v = 0.12; v < 1.08; v += 0.004) {
          const q = s.mesh.localToWorld(new V(u - s.w / 2, 0, v - s.d / 2)).project(__lab.view.cam),
            x = Math.round(((q.x + 1) / 2) * w),
            y = Math.round(((1 - q.y) / 2) * h);
          if (on(x, y)) {
            lo = Math.min(lo, y);
            hi = Math.max(hi, y);
          }
        }
        best = Math.max(best, hi - lo + 1);
      }
      return best;
    });
  }, png);
}
// Real touches, in steps of a few pixels, and how far the view is from where it belongs
async function fingers(p) {
  const cdp = await p.context().newCDPSession(p),
    T = (type, ...pts) =>
      cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
  const swipe = async (a, b, steps = 8) => {
    await T("touchStart", a);
    for (let i = 1; i <= steps; i++) {
      await T("touchMove", [a[0] + ((b[0] - a[0]) * i) / steps, a[1] + ((b[1] - a[1]) * i) / steps]);
      await p.waitForTimeout(12);
    }
    await T("touchEnd");
  };
  return { T, swipe };
}
const fromHome = (p) =>
  p.evaluate(() => {
    const n = __lab.view.now(),
      h = __lab.view.homeView;
    return (
      Math.abs(n.tilt - h.tilt) +
      Math.abs(n.turn - h.turn) +
      Math.abs(n.dist / h.dist - 1) +
      n.target.distanceTo(h.target)
    );
  });
async function open(b, o = WIDE, { ready = true } = {}) {
  const c = await b.newContext(o),
    p = await c.newPage();
  p.errs = [];
  p.on("console", (m) => m.type() === "error" && p.errs.push(m.text()));
  p.on("pageerror", (e) => p.errs.push(String(e)));
  await p.goto(base);
  if (ready) {
    await p.waitForSelector("html.ready", { timeout: 30000 });
    await p.evaluate(() => __lab.settle());
  }
  return p;
}
const real = (p) => p.evaluate(() => __lab.sum().real),
  where = (p, id, dx) => p.evaluate(([i, d]) => __lab.where(i, d), [id, dx]),
  rest = (p) =>
    p.evaluate(() => {
      __lab.settle();
    });
const look = async (p, i) => {
  await p.evaluate((n) => __lab.focus(n, 0.01), i);
  await p.waitForFunction(() => !__lab.view.gliding);
  await p.waitForTimeout(60);
  await rest(p);
};
const drag = async (p, a, b, steps = 8) => {
  await p.mouse.move(...a);
  await p.mouse.down();
  await p.mouse.move(...b, { steps });
  await p.mouse.up();
};
const over = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

const PART = {
  async sums() {
    let least = Infinity,
      unnamed = 0;
    for (let s = 1; s <= 2000; s++) {
      const g = gap(race(prices(s)));
      if (g.usd < least) least = g.usd;
      if (g.usd > 0 && !g.ahead) unnamed++;
    }
    ok(
      "2000 races: every one that is not level to the cent names who is ahead",
      unnamed === 0,
      `smallest gap $${least.toFixed(2)}`,
    );
    const t = statement(setLate(setCost(setCost(setCost(START, "spread", 12), "slippage", 7), "fees", 11), 6));
    ok(
      "$30 of costs and 30 minutes late leave $38, as added up by hand",
      t.costs === 30 && t.late === 32 && t.real === 38,
      JSON.stringify(t),
    );
    const all = CALLS.reduce((s, _, i) => setChecked(s, i), START);
    ok("nine posted wins, three honest ones", POSTED_WINS === 9 && wins(all.checked) === 3);
    ok("a race has 250 days", race(prices(1)).hold.length === DAYS);
  },
  async hands() {
    const p = await open(await browser());
    ok("the opening settles on $38", (await real(p)) === 38);
    ok(
      "no control waits for a tool to be opened first: a fader moves in the first view",
      await (async () => {
        const a = await where(p, "spread");
        await drag(p, a, [a[0] + 60, a[1]]);
        return (await p.evaluate(() => __lab.state.spread)) > 12;
      })(),
      await p.evaluate(() => "spread $" + __lab.state.spread),
    );
    {
      await rest(p);
      const s0 = await p.evaluate(() => JSON.stringify(__lab.state));
      for (const id of ["spread", "late"]) await p.mouse.click(...(await where(p, id, 0.16)));
      ok(
        "a press beside the middle of a cap moves nothing",
        (await p.evaluate(() => JSON.stringify(__lab.state))) === s0,
      );
    }
    await look(p, 3);
    {
      const a = await where(p, "fees");
      await drag(p, a, [a[0] + 900, a[1] - 40]);
      ok(
        "a click on the track brings the fader there",
        await (async () => {
          const s0 = await p.evaluate(() => __lab.state.slippage),
            w = await where(p, "slippage");
          await p.mouse.click(w[0] + 160, w[1] + 4);
          return (await p.evaluate(() => __lab.state.slippage)) > s0 + 5;
        })(),
      );
      ok("a fader stops at its end", (await p.evaluate(() => __lab.state.fees)) === 40);
      await rest(p);
      const b = await where(p, "fees");
      await drag(p, b, [b[0] - 1200, b[1]]);
      ok("and at zero", (await p.evaluate(() => __lab.state.fees)) === 0);
      await rest(p);
      const r = await where(p, "reset");
      await p.mouse.click(...r);
      await p.waitForTimeout(80);
      ok(
        "the reset key clears the costs and nothing else",
        await p.evaluate(() => __lab.sum().costs === 0 && __lab.state.late === 6),
      );
    }
    await look(p, 4);
    {
      const a = await where(p, "late");
      await drag(p, a, [a[0] - 700, a[1]]);
      ok("the hairline goes back to on time: $100 again", (await real(p)) === 100, "$" + (await real(p)));
      await rest(p);
      const b = await where(p, "late");
      await drag(p, b, [b[0] + 900, b[1]]);
      ok(
        "and to 90 minutes late, where the stop is hit",
        (await p.evaluate(() => __lab.sum().late)) === 223,
        "late loss $" + (await p.evaluate(() => __lab.sum().late)),
      );
      await rest(p);
      await p.mouse.click(...(await where(p, "play")));
      await p.waitForTimeout(500);
      ok("play runs the trade", await p.evaluate(() => __lab.modules[4].tick(0.001)));
      await p.waitForFunction(() => __lab.modules[4].caps[0].text === "Again", null, { timeout: 8000 }).catch(() => {});
      ok("and leaves its result lit", await p.evaluate(() => __lab.modules[4].caps[0].text === "Again"));
    }
    await look(p, 1);
    {
      const m0 = await p.evaluate(() => __lab.modules[1].moves.slice()),
        a = await where(p, "post3");
      await drag(p, [a[0], a[1] - 8], [a[0], a[1] + 82]);
      const m1 = await p.evaluate(() => __lab.modules[1].moves.slice());
      ok(
        "a post goes down under the hand, alone",
        m1[3] < m0[3] && m1.every((v, i) => i === 3 || v === m0[i]),
        `${m0[3]} to ${m1[3]}`,
      );
      await rest(p);
      await p.mouse.click(...(await where(p, "newday")));
      await p.waitForTimeout(80);
      ok(
        "new day moves the whole market",
        await p.evaluate((o) => __lab.modules[1].moves.filter((v, i) => v !== o[i]).length > 8, m1),
      );
    }
    await look(p, 5);
    {
      await p.mouse.click(...(await where(p, "call2")));
      await p.waitForTimeout(60);
      ok("a call turns over", await p.evaluate(() => __lab.state.checked[2]));
      await rest(p);
      await p.mouse.click(...(await where(p, "all")));
      await p.waitForFunction(() => __lab.state.checked.every(Boolean), null, { timeout: 6000 });
      ok("check all turns every call", true);
    }
    await look(p, 2);
    {
      await p.mouse.click(...(await where(p, "hold")));
      await p.waitForTimeout(700);
      const said = () => p.locator('.hands[data-for="test"] output').textContent();
      await rest(p);
      await p.waitForTimeout(450);
      ok(
        "a race ends with a name and a gap in cents",
        /(Strategy|Holding) ended \$\d+\.\d\d ahead|Level/.test(await said()),
        await said(),
      );
    }
    await look(p, 3);
    ok(
      "the caption of a tool that changes it gives the real number",
      await p.evaluate(
        () =>
          [...document.querySelectorAll(".net b")].length === 2 &&
          [...document.querySelectorAll(".net b")].every(
            (b) => +b.textContent.replace("\u2212", "-").replace("$", "") === __lab.sum().real,
          ),
      ),
    );
    await p.locator("#cost [data-get]").click();
    await p.keyboard.press("Escape");
    const one = await p.evaluate(() => [document.querySelector("#cost .more").hidden, __lab.info().at]);
    await p.keyboard.press("Escape");
    const two = await p.evaluate(() => __lab.info().at);
    ok("Escape closes one thing at a time", one[0] && one[1] === 3 && two === -1, [...one, two].join(" "));
    ok(
      "the statement says what the machine says",
      await p.evaluate(() => {
        const n = (k) =>
            +document.querySelector(`[data-line=${k}]`).textContent.replace("\u2212", "-").replace("$", ""),
          s = __lab.sum();
        return n("real") === s.real && 100 + n("spread") + n("slippage") + n("fees") + n("late") === s.real;
      }),
    );
    ok(
      "the copied statement has the lines of the one on screen",
      await p.evaluate(() => {
        const t = document.querySelector(".paper").dataset.text;
        return [...document.querySelectorAll(".paper dl > div")].every((d) =>
          t.includes(d.children[0].textContent + " " + d.children[1].textContent),
        );
      }),
    );
    ok("no errors in the console", !p.errs.length, p.errs.join(" | ").slice(0, 300));
  },
  // the first seconds, with a visitor who does not wait
  async start() {
    const b = await browser(),
      cold = async () => {
        const c = await b.newContext(WIDE),
          p = await c.newPage();
        await p.goto(base);
        await p.waitForSelector("html.ready", { timeout: 30000 });
        return p;
      };
    {
      const p = await cold();
      await p.waitForTimeout(700);
      await p.evaluate(() => document.querySelector('[data-c="reset"]').click());
      await p.waitForTimeout(3200);
      ok(
        "Reset during the opening holds: no costs, only the late entry",
        (await real(p)) === 68,
        "$" + (await real(p)),
      );
      await p.close();
    }
    {
      // the story: at rest on $100, then one part after the other, each with its line; and once more on demand
      const p = await cold(),
        told = () =>
          p.evaluate(async () => {
            const seen = [];
            let still = null;
            const end = performance.now() + 9000;
            await new Promise((r) => setTimeout(r, 100));
            while (document.documentElement.classList.contains("opening") && performance.now() < end) {
              const t = document.querySelector(".hint .why").textContent;
              if (seen.at(-1) !== t) seen.push(t);
              if (seen.length === 2 && still === null) still = !__lab.view.gliding;
              await new Promise((r) => setTimeout(r, 30));
            }
            return { seen: seen.join(" "), still };
          }),
        a = await told();
      ok(
        "the opening names every part it takes, and the camera is at rest by then",
        a.seen ===
          "A trade is posted as a $100 win. Spread takes $12. Slippage takes $7. Fees take $11. Getting in 30 minutes late takes $32. $38 is left." &&
          a.still &&
          (await real(p)) === 38,
        a.seen,
      );
      await p.evaluate(() => {
        const f = document.querySelector('[data-c="fees"]');
        f.value = 0;
        f.dispatchEvent(new Event("input"));
      });
      const s0 = await p.evaluate(() => JSON.stringify(__lab.state));
      await p.mouse.click(...(await where(p, "run")));
      const c = await told();
      ok(
        "the key on the readout runs it again with the settings of the visitor, and puts them back",
        c.seen.includes("Spread takes $12. Slippage takes $7. Getting in 30 minutes late takes $32. $49 is left.") &&
          (await p.evaluate(() => JSON.stringify(__lab.state))) === s0,
        c.seen,
      );
      await p.close();
    }
    {
      const p = await cold();
      await p.waitForTimeout(400);
      await drag(p, [150, 700], [420, 640]);
      await p.waitForTimeout(700);
      ok(
        "a drag during the opening keeps its view and offers the way back",
        await p.locator(".whole-view").isVisible(),
      );
      await p.close();
    }
    {
      const p = await cold();
      await p.waitForTimeout(500);
      await p.evaluate(() => document.querySelector('[data-c="strategy"]').click());
      await p.waitForTimeout(800);
      await p.setViewportSize({ width: 390, height: 844 });
      await p.waitForTimeout(1800);
      const r = await p.evaluate(() => {
        const v = __lab.view,
          n = v.now(),
          h = v.homeView;
        return Math.abs(n.dist / h.dist - 1) + n.target.distanceTo(h.target);
      });
      ok("a window that turns during the opening is framed again", r < 0.05, r.toFixed(3));
      await p.evaluate(() => __lab.settle());
      ok("a race called during the opening is counted", (await p.evaluate(() => __lab.modules[2].score)) === 1);
      await p.close();
    }
    {
      const c = await b.newContext(WIDE),
        p = await c.newPage();
      await p.goto(base + "tradingrail/");
      await p.waitForSelector(".module.live", { timeout: 25000 });
      await p.locator(".lamp").click();
      await p.waitForTimeout(300);
      ok(
        "the module on a tool page follows the studio switch",
        (await p
          .frames()
          .find((f) => f.url().includes("only="))
          .evaluate(() => document.documentElement.dataset.studio)) === "dark",
      );
      await p.goto(base);
      await p.waitForSelector("html.ready");
      await p.waitForTimeout(3000);
      ok("a tool page does not use up the opening of this page", (await p.locator(".hint.on").count()) === 1);
      await p.close();
    }
    {
      const p = await cold();
      await p.evaluate(() => {
        __lab.settle();
        __lab.focus(3, 0.01);
        __lab.renderer.forceContextLoss();
      });
      await p.waitForTimeout(1200);
      const left = await p.evaluate(() => ({
        flat: document.documentElement.className,
        heading: getComputedStyle(document.querySelector(".title")).opacity,
        commands: [...document.querySelectorAll(".tools pre")].filter((e) => e.offsetHeight).length,
      }));
      ok(
        "without its graphics, a tool in view, the page shows its heading and the list",
        /\bflat\b/.test(left.flat) && left.heading === "1" && left.commands === 5,
        JSON.stringify(left),
      );
      await p.close();
    }
    {
      // a phone visitor who scrolls at once does not stop the opening
      const c = await b.newContext(PHONE),
        p = await c.newPage();
      await p.goto(base);
      await p.waitForSelector("html.ready", { timeout: 30000 });
      const { swipe } = await fingers(p);
      await p.waitForTimeout(900);
      await swipe([195, 600], [197, 420]);
      await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await p.waitForTimeout(3200);
      const off = await fromHome(p);
      ok("a scroll during the opening does not stop it half way", off < 0.02, off.toFixed(3));
      await p.close();
    }
    {
      // a font server that never answers holds the page up for three seconds and no longer
      const c = await b.newContext(WIDE),
        p = await c.newPage();
      await p.route("**/*.woff2", () => {});
      await p.goto(base, { waitUntil: "commit" });
      await p.locator(".still.light img").waitFor({ timeout: 5000 });
      const early = await p.evaluate(() => [
        document.documentElement.className,
        ...[".dock", "[data-statement]"].map((q) => getComputedStyle(document.querySelector(q)).visibility),
      ]);
      ok("no dead button while the page loads", early.join() === ",hidden,hidden", early.join(" "));
      const came = await p.waitForSelector("html.ready", { timeout: 9000 }).then(
        () => true,
        () => false,
      );
      ok("the page starts without its fonts", came);
      await p.close();
    }
  },
  async camera() {
    const p = await open(await browser()),
      now = () =>
        p.evaluate(() => {
          const n = __lab.view.now();
          return { x: n.target.x, z: n.target.z, d: n.dist, turn: n.turn, tilt: n.tilt };
        }),
      quiet = () => p.waitForTimeout(900);
    const size = await p.evaluate(() => {
      const c = __lab.corners(),
        x = c.map((q) => q[0]);
      return { wide: (Math.max(...x) - Math.min(...x)) / innerWidth, scale: __lab.info().scale };
    });
    ok("the instrument spans at least 75% of the window", size.wide >= 0.75, (size.wide * 100).toFixed(0) + "%");
    const tall = await lit(p);
    ok(
      "the digits of each module are at least 24 lit px tall in the first view",
      tall.length === 5 && tall.every((v) => v >= 24),
      tall.join(", ") + " px",
    );
    // the wheel leaves the first view like a drag does, and Escape goes back
    await p.mouse.move(1000, 500);
    for (let i = 0; i < 6; i++) {
      await p.mouse.wheel(0, -100);
      await p.waitForTimeout(30);
    }
    await p.waitForTimeout(700);
    const away = await p.evaluate(() => getComputedStyle(document.querySelector(".title")).opacity === "0");
    ok("after a zoom with the wheel the heading steps aside", away && (await p.locator(".whole-view").isVisible()));
    await p.keyboard.press("Escape");
    await p.waitForTimeout(1500);
    ok("and Escape goes back to the first view", (await fromHome(p)) < 0.02 && !(await p.locator(".roam").count()));
    const a = await now();
    await drag(p, [150, 700], [420, 640]);
    await quiet();
    const b = await now();
    ok("drag turns the view", Math.abs(b.turn - a.turn) > 0.2, (b.turn - a.turn).toFixed(2));
    // a hard drag into the limit must not play out after the way home
    for (const [from, to] of [
      [
        [150, 300],
        [150, 860],
      ],
      [
        [150, 860],
        [150, 200],
      ],
    ]) {
      await drag(p, from, to, 5);
      await p.keyboard.press("Escape");
      await p.waitForTimeout(2600);
      const off = await p.evaluate(() => Math.abs(__lab.view.now().tilt - __lab.view.homeView.tilt));
      ok("after a hard drag Escape brings the view home, and it stays", off < 0.02, off.toFixed(3));
    }
    // a drag that starts on a key, a track or the big readout turns the view and changes nothing
    {
      const s0 = await p.evaluate(() => JSON.stringify(__lab.state)),
        t = [];
      for (const id of ["statement", "newday", "reset", "call3"]) {
        await rest(p);
        await p.evaluate(() => __lab.focus(-1, 0.01));
        await p.waitForTimeout(80);
        const q = await where(p, id),
          n0 = await now();
        await drag(p, q, [q[0] + 160, q[1] + 12]);
        await p.waitForTimeout(250);
        t.push(Math.abs((await now()).turn - n0.turn) > 0.08);
      }
      ok(
        "a drag that starts on a key turns the view and presses nothing",
        t.every(Boolean) &&
          (await p.evaluate(() => JSON.stringify(__lab.state))) === s0 &&
          !(await p.locator(".paper.on").count()),
        t.join(" "),
      );
      await p.evaluate(() => __lab.focus(-1, 0.01));
      await p.waitForTimeout(80);
    }
    {
      const d0 = (await now()).d;
      await p.keyboard.down("Shift");
      await p.keyboard.down("Equal");
      await p.waitForTimeout(150);
      await p.keyboard.up("Shift");
      await p.keyboard.up("Equal");
      await p.waitForTimeout(300);
      const d1 = (await now()).d;
      await p.waitForTimeout(300);
      ok("letting go of Shift first does not leave the zoom running", d1 < d0 && Math.abs((await now()).d - d1) < 0.01);
      await p.evaluate(() => __lab.focus(-1, 0.01));
      await p.waitForTimeout(80);
      await drag(p, [150, 700], [420, 640]);
      await quiet();
    }
    b.d = (await now()).d;
    await p.mouse.move(860, 520);
    const u0 = await p.evaluate(() => __lab.under(860, 520));
    for (let i = 0; i < 6; i++) {
      await p.mouse.wheel(0, -240);
      await p.waitForTimeout(30);
    }
    await quiet();
    const c = await now();
    const u1 = await p.evaluate(() => __lab.under(860, 520)),
      slip = Math.hypot(u1[0] - u0[0], u1[1] - u0[1]);
    ok(
      "the wheel zooms, and what is under the pointer stays there",
      c.d < b.d * 0.75 && slip < 1,
      `${b.d.toFixed(0)} to ${c.d.toFixed(0)}, slipped ${slip.toFixed(2)} of a module 8 wide`,
    );
    await p.mouse.move(1380, 300);
    await p.mouse.down({ button: "right" });
    await p.mouse.move(1180, 420, { steps: 6 });
    await p.mouse.up({ button: "right" });
    await quiet();
    const d = await now();
    ok("right drag moves over the bench", Math.hypot(d.x - c.x, d.z - c.z) > 0.8);
    await p.keyboard.down("w");
    await p.waitForTimeout(350);
    await p.keyboard.up("w");
    const e = await now();
    ok("W moves ahead", Math.hypot(e.x - d.x, e.z - d.z) > 0.3);
    ok("this view belongs to no button", (await p.evaluate(() => __lab.info().at)) === -1);
    await p.mouse.move(700, 450);
    for (let i = 0; i < 25; i++) await p.keyboard.press("d", { delay: 30 });
    await quiet();
    const f = await now();
    ok(
      "the camera cannot leave the bench",
      Math.abs(f.x) <= 12.5 && Math.abs(f.z) <= 7.5,
      `${f.x.toFixed(1)}, ${f.z.toFixed(1)}`,
    );
    await p.locator(".dock button").nth(2).click();
    await p.waitForTimeout(1500);
    ok("the dock brings up TradingRail", (await p.locator("#cost.on").count()) === 1);
    const box = await p.locator("#cost").boundingBox(),
      share = (box.width * box.height) / (1440 * 900);
    ok("the caption covers at most 15% of the window", share <= 0.15, (share * 100).toFixed(1) + "%");
    {
      const s = [];
      for (const [i, id] of ["look", "test", "cost", "replay", "audit"].entries()) {
        await look(p, i + 1);
        await p.waitForTimeout(700);
        await p.locator(`#${id} [data-get]`).click();
        const o = await p.locator("#" + id).boundingBox();
        s.push((o.width * o.height) / (1440 * 900));
      }
      ok(
        "also with the start command open",
        Math.max(...s) <= 0.15,
        s.map((v) => (v * 100).toFixed(1)).join(", ") + "%",
      );
      await look(p, 3);
    }
    await p.keyboard.press("ArrowRight");
    await p.waitForTimeout(1400);
    ok("the arrow key goes to the next tool", (await p.locator("#replay.on").count()) === 1);
    await p.keyboard.press("Escape");
    await p.waitForTimeout(1400);
    ok("Escape returns to the whole instrument", (await p.locator(".cap.on").count()) === 0);
    await p.locator("nav [data-statement]").click();
    await p.waitForTimeout(500);
    ok(
      "the statement opens and takes the focus",
      await p.evaluate(() => document.activeElement.closest(".paper") !== null),
    );
    await p.keyboard.press("Escape");
    ok("and gives it back", await p.evaluate(() => document.activeElement.hasAttribute("data-statement")));
    await p.evaluate(() => __lab.settle());
    await p.mouse.move(720, 500);
    for (let i = 0; i < 8; i++) {
      await p.mouse.wheel(0, 240);
      await p.waitForTimeout(40);
    }
    ok(
      "past the furthest view the wheel scrolls to the list",
      await p
        .waitForFunction(() => scrollY > 60, null, { timeout: 3000 })
        .then(
          () => 1,
          () => 0,
        ),
    );
    await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await p.locator("[data-studio-switch]").click();
    ok("the dark studio switches on", await p.evaluate(() => document.documentElement.dataset.studio === "dark"));
    await p.locator(".dock button").nth(0).click();
    await p.waitForTimeout(1400);
    await p.locator("#look .try").click();
    const fr = await p
      .waitForFunction(
        () => document.querySelector(".booth.on:not(.wait) iframe")?.contentDocument?.body?.innerText.length > 40,
        null,
        { timeout: 15000 },
      )
      .then(
        () => 1,
        () => 0,
      );
    ok("the real tool opens over the instrument", fr);
    await p.keyboard.press("Escape");
    await p.waitForTimeout(700);
    ok("and closes again", !(await p.evaluate(() => document.querySelector(".booth").open)));
    await p.evaluate(() => __lab.focus(-1, 0.01));
    await p.locator('.bar a[href="#tools"]').click();
    await p.waitForTimeout(1500);
    ok("and All tools still leads to the list", (await p.evaluate(() => scrollY)) > 500);
    ok("no errors in the console", !p.errs.length, p.errs.join(" | ").slice(0, 300));
  },
  async phone() {
    const p = await open(await browser(), PHONE),
      { T, swipe } = await fingers(p);
    ok("no sideways scroll", (await over(p)) <= 0);
    ok(
      "the names in the bar stand in the order of the modules",
      await p.evaluate(() => {
        const z = [...document.querySelectorAll(".dock [data-go]")].map(
          (b) => __lab.modules[+b.dataset.go].root.position.z,
        );
        return z.every((v, i) => !i || v > z[i - 1]);
      }),
    );
    for (const w of [320, 360, 390]) {
      await p.setViewportSize({ width: w, height: 844 });
      const d = await p.evaluate(() =>
        [...document.querySelectorAll(".dock button")].map((e) => e.getBoundingClientRect()),
      );
      const box = await p.locator(".dock").boundingBox();
      ok(
        `at ${w} px the five names stand inside the bar, each at least 44 px wide`,
        d.every(
          (r, i) =>
            r.width >= 43.5 && r.left >= (i ? d[i - 1].right - 0.5 : box.x) && r.right <= box.x + box.width + 0.5,
        ),
      );
    }
    await p.waitForTimeout(400);
    await p.evaluate(() => __lab.focus(-1, 0.01));
    await p.waitForTimeout(100);
    ok(
      "the machine stands in one column, whole in its width",
      await p.evaluate(() => {
        const c = __lab.corners().map((q) => q[0]);
        return __lab.info().cols === 1 && Math.min(...c) >= -2 && Math.max(...c) <= innerWidth + 2;
      }),
    );
    {
      let went = 0;
      const spots = [
          [195, 250],
          [195, 330],
          [60, 560],
          [330, 560],
          [200, 640],
          await where(p, "spread"),
          await where(p, "fees"),
        ],
        s0 = await p.evaluate(() => JSON.stringify(__lab.state));
      for (const [x, y] of spots) {
        await swipe([x, y], [x + 4, y - 200], 40);
        await p.waitForTimeout(260);
        if ((await p.evaluate(() => scrollY)) > 60) went++;
        await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await p.waitForTimeout(120);
      }
      ok(
        "a thumb that swipes up scrolls the page, and changes nothing",
        went >= spots.length - 1 &&
          (await p.evaluate(() => JSON.stringify(__lab.state))) === s0 &&
          !(await p.locator(".paper.on").count()),
        `${went} of ${spots.length}`,
      );
      const off = await fromHome(p);
      ok("and leaves the view where it was", off < 0.001 && !(await p.locator(".roam").count()), off.toFixed(4));
      // with the page scrolled a little, a sideways drag from a key turns the view and does not throw it
      await p.evaluate(() => scrollTo({ top: 150, behavior: "instant" }));
      const v0 = await p.evaluate(() => __lab.view.now());
      await swipe([120, 130], [240, 136], 16);
      await p.waitForTimeout(500);
      const v1 = await p.evaluate(() => __lab.view.now());
      ok(
        "a sideways drag from the readout turns the view, also on a scrolled page",
        Math.abs(v1.turn - v0.turn) > 0.1 && Math.abs(v1.tilt - v0.tilt) < 0.1,
        `turn ${(v1.turn - v0.turn).toFixed(2)}, tilt ${(v1.tilt - v0.tilt).toFixed(2)}`,
      );
      await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    }
    await p.evaluate(() => __lab.focus(-1, 0.01));
    await p.waitForTimeout(150);
    const n0 = await where(p, "spread");
    await swipe(n0, [n0[0] + 60, n0[1]]);
    ok("on a phone a fader slides in the first view", (await p.evaluate(() => __lab.state.spread)) > 14);
    await p.waitForTimeout(500);
    const face = await where(p, "fees");
    await p.touchscreen.tap(face[0] - 110, face[1] + 22);
    await p.waitForTimeout(1500);
    ok("a tap on the face of a module brings it up", (await p.evaluate(() => __lab.info().at)) === 3);
    await p.evaluate(() => {
      __lab.focus(-1, 0.01);
    });
    await p.waitForTimeout(200);
    const out = async () => {
      await T("touchStart", [60, 500], [330, 500]);
      for (let i = 1; i <= 8; i++) {
        await T("touchMove", [60 + i * 13, 500], [330 - i * 13, 500]);
        await p.waitForTimeout(16);
      }
      await T("touchEnd");
      await p.waitForTimeout(700);
      await p.evaluate(() => __lab.settle());
    };
    await out();
    ok(
      "two fingers together show more of the machine",
      (await p.evaluate(() => __lab.info().scale)) < 30,
      "scale " + (await p.evaluate(() => Math.round(__lab.info().scale))),
    );
    const s1 = await p.evaluate(() => JSON.stringify(__lab.state));
    const f0 = await where(p, "spread");
    await swipe(f0, [f0[0] + 60, f0[1]]);
    ok(
      "in the far view a finger turns the machine and moves no control",
      (await p.evaluate(() => JSON.stringify(__lab.state))) === s1,
    );
    await p.waitForTimeout(700);
    await p.evaluate(() => {
      __lab.focus(-1, 0.01);
    });
    await p.waitForTimeout(150);
    await out();
    const m = await where(p, "fees");
    await p.touchscreen.tap(m[0], m[1]);
    await p.waitForTimeout(1500);
    ok(
      "and a tap there on a control brings its module up",
      (await p.evaluate(() => __lab.info().at)) === 3,
      "module " + (await p.evaluate(() => __lab.info().at)),
    );
    await look(p, 3);
    const f = await where(p, "fees");
    await swipe(f, [f[0] + 90, f[1]]);
    ok(
      "a thumb slides a fader",
      (await p.evaluate(() => __lab.state.fees)) > 20,
      "$" + (await p.evaluate(() => __lab.state.fees)),
    );
    const box = await p.locator("#cost").boundingBox(),
      share = (box.width * box.height) / (390 * 844);
    ok("the caption covers at most 28% of a phone", share <= 0.28, (share * 100).toFixed(1) + "%");
    const d0 = await p.evaluate(() => __lab.view.now().dist);
    await T("touchStart", [150, 300], [240, 300]);
    for (let i = 1; i <= 8; i++) {
      await T("touchMove", [150 + i * 5, 300], [240 - i * 5, 300]);
      await p.waitForTimeout(16);
    }
    await T("touchEnd");
    await p.waitForTimeout(500);
    ok(
      "two fingers zoom, also when one lands on a control",
      (await p.evaluate(() => __lab.view.now().dist)) > d0 * 1.1,
    );
    ok("and press nothing", !(await p.locator(".paper.on").count()));
    await p.evaluate(() => __lab.focus(-1, 0.01));
    await p.locator(".bar [data-statement]").tap();
    await p.waitForTimeout(500);
    ok("a phone opens the statement from the bar", await p.locator(".paper.on [data-line=real]").isVisible());
    await p.locator(".paper [data-close]").tap();
    await look(p, 3);
    await p.locator("#cost [data-get]").tap();
    ok("the start command is one tap away", await p.locator("#cost .cmd").isVisible());
    const shares = [];
    for (const [i, id] of [
      [1, "look"],
      [2, "test"],
      [3, "cost"],
      [4, "replay"],
      [5, "audit"],
    ]) {
      await look(p, i);
      await p.locator(`#${id} [data-get][aria-expanded=false]`).tap();
      const o = await p.locator("#" + id).boundingBox();
      shares.push((o.width * o.height) / (390 * 844));
    }
    ok(
      "with the start command open every caption covers at most 28%",
      Math.max(...shares) <= 0.28,
      shares.map((s) => (s * 100).toFixed(1)).join(", ") + "%",
    );
    const small = await p.evaluate(() =>
      [...document.querySelectorAll(".bar a,.bar button,.dock button,.cap.on .btn,.cap.on .cmd button")]
        .map((e) => [e.textContent.trim() || e.ariaLabel, e.getBoundingClientRect()])
        .filter(([, r]) => r.width && (r.height < 43.5 || r.width < 43.5))
        .map(([t, r]) => `${t} ${r.width | 0}x${r.height | 0}`),
    );
    ok("every target is at least 44 px", !small.length, small.join(", "));
    ok("no errors in the console", !p.errs.length, p.errs.join(" | ").slice(0, 300));
  },
  async plain() {
    const b = await browser(["--disable-gpu", "--disable-3d-apis"]),
      p = await open(b, WIDE, { ready: false });
    await p.waitForSelector("html.flat", { timeout: 8000 }).catch(() => {});
    const v = await p.evaluate(() => ({
      flat: document.documentElement.classList.contains("flat"),
      cmds: [...document.querySelectorAll(".tools pre")].filter((e) => e.offsetHeight).length,
      code: [...document.querySelectorAll('.tools a[href^="https://github.com/"]')].filter((e) => e.offsetHeight)
        .length,
      names: [...document.querySelectorAll(".tools h3")].filter((e) => e.offsetHeight).length,
    }));
    ok(
      "without WebGL all five names, commands and code links are there",
      v.flat && v.cmds === 5 && v.code === 5 && v.names === 5,
      JSON.stringify(v),
    );
    const q = await open(await browser(), { ...WIDE, reducedMotion: "reduce" });
    const at = () =>
        q.evaluate(() => {
          const v = __lab.view.now();
          return [v.target.x, v.target.z, v.dist, v.turn, v.tilt];
        }),
      gap = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
    const s0 = await at();
    await q.locator(".dock button").nth(3).click();
    await q.waitForTimeout(80);
    const s1 = await at();
    await q.waitForTimeout(300);
    const later = gap(s1, await at());
    ok(
      "reduced motion: the view jumps and does not glide",
      gap(s0, s1) > 1 && later < 0.001,
      `moved ${gap(s0, s1).toFixed(1)}, then ${later.toExponential(1)}`,
    );
    // by keyboard alone: from the dock into the module's own controls
    await q.locator(".dock button").nth(2).focus();
    await q.keyboard.press("Enter");
    await q.waitForTimeout(150);
    const seen = new Set();
    for (let i = 0; i < 40; i++) {
      await q.keyboard.press("Tab");
      const n = await q.evaluate(() => {
        const e = document.activeElement,
          r = e.getBoundingClientRect();
        return e.dataset?.c ? e.dataset.c + (r.height > 20 ? "" : ":hidden") : e.closest?.(".tools") ? "list" : "";
      });
      if (n) seen.add(n);
      if (n === "list") break;
    }
    ok(
      "Tab reaches every fader, in view",
      ["spread", "slippage", "fees", "reset", "list"].every((k) => seen.has(k)),
      [...seen].join(" "),
    );
    await q.locator('[data-c="spread"]').focus();
    const v0 = await q.evaluate(() => __lab.state.spread);
    await q.keyboard.press("ArrowRight");
    ok("an arrow key moves the fader by one dollar", (await q.evaluate(() => __lab.state.spread)) === v0 + 1);
    await q.waitForTimeout(60);
    const c1 = await where(q, "spread");
    await q.waitForTimeout(300);
    ok("reduced motion: the fader is there at once", Math.abs((await where(q, "spread"))[0] - c1[0]) < 0.01);
    await q.keyboard.press("Escape");
    ok(
      "Escape works from a fader and hands the focus to the dock",
      await q.evaluate(() => __lab.info().at === -1 && document.activeElement.dataset.go === "3"),
    );
    {
      const s = await b.newContext({ ...WIDE, javaScriptEnabled: false }),
        j = await s.newPage();
      await j.goto(base);
      ok(
        "without scripts the heading and the list are there, and no dead button",
        (await j.locator("h1").isVisible()) &&
          !(await j.locator(".dock").isVisible()) &&
          (await j.locator(".tools pre:visible").count()) === 5 &&
          (await j.locator("button:visible").count()) === 0,
      );
    }
    ok("no errors in the console", !q.errs.length, q.errs.join(" | ").slice(0, 300));
  },
  async tools() {
    const c = await (await browser()).newContext({ viewport: { width: 1440, height: 900 } }),
      seen = new Set();
    for (const [slug, id] of [
      ["mini-bloomberg", "look"],
      ["mini-hedge-fund", "test"],
      ["tradingrail", "cost"],
      ["holygrail", "replay"],
      ["tradeclaw", "audit"],
    ]) {
      const p = await c.newPage(),
        errs = [];
      p.on("pageerror", (e) => errs.push(String(e)));
      await p.goto(`${base}${slug}/`);
      const live = await p.waitForSelector(".module.live", { timeout: 20000 }).then(
          () => 1,
          () => 0,
        ),
        f = p.frames().find((x) => x.url().includes("only="));
      const pic = await p.evaluate(async (id) => {
        const b = await (await fetch(`../assets/${id}-light.webp`)).arrayBuffer();
        return [...new Uint8Array(await crypto.subtle.digest("SHA-256", b))].join();
      }, id);
      const own = !seen.has(pic);
      seen.add(pic);
      ok(
        `${slug}: its own picture, and its own module working over it`,
        live && own && f?.url().endsWith(id) && !errs.length,
        errs.join(" "),
      );
      if (id === "cost") {
        const r = await p.locator(".module iframe").boundingBox(),
          w = await f.evaluate(() => {
            __lab.settle();
            return __lab.where("spread");
          });
        await p.mouse.move(r.x + w[0], r.y + w[1]);
        await p.mouse.down();
        await p.mouse.move(r.x + w[0] + 70, r.y + w[1] - 18, { steps: 6 });
        await p.mouse.up();
        ok("a fader slides on the tool page", (await f.evaluate(() => __lab.state.spread)) > 14);
        await p.mouse.wheel(0, 300);
        await p.waitForTimeout(600);
        ok("and the wheel over it scrolls the page", (await p.evaluate(() => scrollY)) > 60);
      }
      await p.close();
    }
  },
  async sizes() {
    const b = await browser(),
      p = await open(b);
    for (const [w, h] of [
      [1920, 1080],
      [1280, 720],
      [1024, 768],
      [844, 390],
      [768, 1024],
      [430, 932],
      [360, 640],
    ]) {
      await p.setViewportSize({ width: w, height: h });
      await p
        .waitForFunction(
          ([w, h]) => {
            const c = document.querySelector("#bench");
            return Math.abs(c.width / c.height - w / h) < 0.01 && innerWidth === w;
          },
          [w, h],
          { timeout: 5000 },
        )
        .catch(() => {});
      await p.waitForTimeout(60);
      const r = await p.evaluate(() => {
        __lab.settle();
        const c = __lab.corners(),
          q = (s) => document.querySelector(s).getBoundingClientRect(),
          t = q(".title"),
          d = q(".dock");
        const x = c.map((v) => v[0]),
          y = c.map((v) => v[1]);
        return {
          over: document.documentElement.scrollWidth - innerWidth,
          l: Math.min(...x),
          r: Math.max(...x),
          t: Math.min(...y),
          b: Math.max(...y),
          title: t.bottom,
          dock: d.top,
          w: innerWidth,
        };
      });
      ok(
        `${w} by ${h}: ${w < 600 || h < 560 ? "the readout and the costs are" : "the whole instrument is"} in view and clear of the dock`,
        r.over <= 0 && r.l >= -2 && r.r <= w + 2 && r.b <= r.dock + 2 && r.t > 30,
        `x ${r.l | 0} to ${r.r | 0}, y ${r.t | 0} to ${r.b | 0}, dock ${r.dock | 0}`,
      );
    }
  },
  // a tool in view keeps its place above the caption while the window gets lower, and a phone on its side can be used
  async low() {
    const p = await open(await browser(), { viewport: { width: 1280, height: 900 } });
    await look(p, 3);
    const gap = () =>
      p.evaluate(() => {
        const b = __lab.where("reset");
        return document.querySelector("#cost").getBoundingClientRect().top - b[1];
      });
    for (let h = 880; h >= 600; h -= 20) {
      await p.setViewportSize({ width: 1280, height: h });
      await p.waitForTimeout(25);
    }
    await p.waitForTimeout(300);
    ok(
      "a tool in view stays clear of its caption while the window gets lower",
      (await gap()) > 60,
      (await gap()).toFixed(0) + " px",
    );
    const side = { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
    const q = await open(await browser(), side),
      { swipe } = await fingers(q),
      a = await where(q, "spread");
    await swipe(a, [a[0] + 60, a[1]]);
    const got = await q.evaluate(() => [__lab.state.spread, ...__lab.tall()].map((v) => Math.round(v)));
    ok("on a phone on its side a fader slides in the first view", got[0] > 14, "$" + got[0]);
    ok("and the number under the costs is at least 16 px tall", got[3] >= 16, got[3] + " px");
  },
  async speed() {
    const p = await open(await browser([...GPU, "--disable-frame-rate-limit", "--disable-gpu-vsync"]));
    const run = async (n, f) => {
      await p.evaluate(() => __lab.clear());
      await f();
      const fr = (await p.evaluate(() => __lab.info().frames)).sort((a, b) => a - b);
      const med = fr[fr.length >> 1],
        p95 = fr[Math.floor(fr.length * 0.95)];
      ok(
        `${n}: median frame at most 16.7 ms`,
        med <= 16.7,
        `median ${med?.toFixed(1)} ms, 95% ${p95?.toFixed(1)} ms, ${fr.length} frames, sharpness ${await p.evaluate(() => __lab.info().sharp)}`,
      );
    };
    const turn = async () => {
      await p.mouse.move(150, 600);
      await p.mouse.down();
      for (let i = 0; i < 90; i++) {
        await p.mouse.move(150 + i * 6, 600 + Math.sin(i / 9) * 40);
        await p.waitForTimeout(12);
      }
      await p.mouse.up();
    };
    await run("turning the whole instrument", turn);
    await look(p, 3);
    await run("sliding a fader up close", async () => {
      const a = await where(p, "spread");
      await p.mouse.move(...a);
      await p.mouse.down();
      for (let i = 0; i < 90; i++) {
        await p.mouse.move(a[0] + Math.sin(i / 10) * 140, a[1]);
        await p.waitForTimeout(12);
      }
      await p.mouse.up();
    });
  },
};
const line = [...parts],
  work = async () => {
    for (let n; (n = line.shift());)
      await PART[n]().catch((e) => ok(n + " ran to its end", false, String(e.stack || e).slice(0, 500)));
  };
await Promise.all([work(), work()]);
clearTimeout(timer);
await Promise.race([Promise.all(browsers.map((b) => b.close())), new Promise((r) => setTimeout(r, 3000))]);
console.log(bad ? `${bad} FAILED` : "ALL PASS");
process.exit(bad ? 1 : 0);
