// Mini Hedge Fund: two ribbons of steel, two accounts. Call the winner, then watch 250 days draw themselves.
import * as THREE from "three";
import { kit, READ } from "./kit.js";
import { digits, words, face, DIGIT, DIM } from "../parts.js";
import { DAYS, START, prices, race, gap, decided } from "../core/race.js";

const EVERY = 2,
  BITS = Math.ceil((DAYS - 1) / EVERY); // the steel is cut every second day, the readout counts every day
const X0 = -2.78,
  X1 = 3.42,
  ZT = -2.12,
  ZB = 1.36,
  DEEP = -0.3,
  SECONDS = 4.6,
  BIG = 1.12; // the line starts right of its price labels
const NAME = { strategy: "Strategy", hold: "Holding" },
  TONE = { strategy: DIGIT, hold: "#8d9294" }, // each name in the tone of its ribbon
  BET = { strategy: "Bet strategy", hold: "Bet holding" };
export const money = (v) => "$" + v.toFixed(2);

export function raceModule(ctx) {
  const k = kit(ctx, {
    name: "Mini Hedge Fund",
    ask: "Does it beat holding?",
    holes: [[0, -0.38, 7.24, 3.86, 0.12]],
    keys: [
      { id: "strategy", text: BET.strategy, press: () => start("strategy") },
      { id: "hold", text: BET.hold, press: () => start("hold") },
    ],
  });
  const floor = ctx.print(7.3, 3.92),
    ui = ctx.controls("test");
  floor.mesh.position.set(0, DEEP, -0.38);
  k.root.add(floor.mesh);

  // a ribbon drawn day by day: five quads a day, so showing the first n days is only a draw range
  const ribbon = (mat, wide, high) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(BITS * 54), 3));
    g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(BITS * 54), 3));
    const m = k.add(g, mat, 0, DEEP, 0);
    m.frustumCulled = false;
    return { m, g, wide, high };
  };
  const hold = ribbon(ctx.mats.hold, 0.075, 0.18),
    strat = ribbon(ctx.mats.steel, 0.085, 0.3);
  const fill = (() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(BITS * 18), 3));
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(BITS * 18), 3));
    const m = k.add(g, ctx.flat({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false }), 0, DEEP + 0.012, 0);
    m.frustumCulled = false;
    m.userData.nocast = true;
    return { m, g };
  })();

  let run = null,
    seed = 20261223,
    bet = null,
    clock = -1,
    shownDay = DAYS - 1,
    log = [];
  const xOf = (d) => X0 + ((X1 - X0) * d) / (DAYS - 1);
  let zOf = () => 0;
  function lay(r, v) {
    const p = r.g.attributes.position.array,
      n = r.g.attributes.normal.array,
      a = new THREE.Vector3(),
      b = new THREE.Vector3(),
      c = new THREE.Vector3(),
      q = new THREE.Vector3();
    let o = 0;
    const quad = (A, B, C, D) => {
      q.crossVectors(b.copy(B).sub(A), c.copy(C).sub(A)).normalize();
      for (const V of [A, B, C, A, C, D]) {
        p[o] = V.x;
        n[o++] = q.x;
        p[o] = V.y;
        n[o++] = q.y;
        p[o] = V.z;
        n[o++] = q.z;
      }
    };
    const V = (x, y, z) => new THREE.Vector3(x, y, z),
      w = r.wide / 2,
      h = r.high;
    // each joint is offset along the mean of its two neighbours, so the band keeps one width and never frays
    const pt = Array.from({ length: BITS + 1 }, (_, i) => {
        const d = Math.min(DAYS - 1, i * EVERY);
        return [xOf(d), zOf(v[d])];
      }),
      unit = (i) => {
        const a = pt[Math.max(0, i)],
          b = pt[Math.min(BITS, i + 1)],
          dx = b[0] - a[0],
          dz = b[1] - a[1],
          l = Math.hypot(dx, dz) || 1;
        return [dx / l, dz / l];
      };
    const L = [],
      R = [];
    pt.forEach(([x, z], i) => {
      const u = unit(Math.max(0, i - 1)),
        t = unit(Math.min(BITS - 1, i));
      let nx = u[1] + t[1],
        nz = -u[0] - t[0];
      const l = Math.hypot(nx, nz) || 1,
        m = w * Math.min(1.35, 2 / l);
      nx = (nx / l) * m;
      nz = (nz / l) * m;
      L.push([x + nx, z + nz]);
      R.push([x - nx, z - nz]);
    });
    for (let d = 0; d < BITS; d++) {
      const [a, A] = [L[d], L[d + 1]],
        [b, B] = [R[d], R[d + 1]];
      quad(V(b[0], h, b[1]), V(B[0], h, B[1]), V(A[0], h, A[1]), V(a[0], h, a[1]));
      quad(V(b[0], 0, b[1]), V(B[0], 0, B[1]), V(B[0], h, B[1]), V(b[0], h, b[1]));
      quad(V(A[0], 0, A[1]), V(a[0], 0, a[1]), V(a[0], h, a[1]), V(A[0], h, A[1]));
    }
    r.g.attributes.position.needsUpdate = r.g.attributes.normal.needsUpdate = true;
  }
  const behind = new THREE.Color("#4a4f52"),
    ahead = new THREE.Color("#d9dbd8");
  function build() {
    run = race(prices(seed));
    let lo = Infinity,
      hi = -Infinity;
    for (const v of [run.strategy, run.hold]) for (const x of v) ((lo = Math.min(lo, x)), (hi = Math.max(hi, x)));
    const pad = (hi - lo) * 0.08;
    lo -= pad;
    hi += pad * 2.6; // room for the two names
    zOf = (v) => ZB - ((v - lo) / (hi - lo)) * (ZB - ZT);
    lay(strat, run.strategy);
    lay(hold, run.hold);
    const p = fill.g.attributes.position.array,
      c = fill.g.attributes.color.array;
    for (let k = 0; k < BITS; k++) {
      const d = k * EVERY,
        D = Math.min(DAYS - 1, d + EVERY),
        x = xOf(d),
        X = xOf(D),
        a = zOf(run.strategy[d]),
        A = zOf(run.strategy[D]),
        b = zOf(run.hold[d]),
        B = zOf(run.hold[D]);
      p.set([x, 0, a, X, 0, A, X, 0, B, x, 0, a, X, 0, B, x, 0, b], k * 18);
      const col = run.strategy[D] < run.hold[D] ? behind : ahead;
      for (let i = 0; i < 6; i++) col.toArray(c, k * 18 + i * 3);
    }
    fill.g.attributes.position.needsUpdate = fill.g.attributes.color.needsUpdate = true;
    floor.paint((g, w, h) => {
      const step = hi - lo > 60 ? 20 : hi - lo > 28 ? 10 : 5;
      g.lineWidth = 0.014;
      for (let v = Math.ceil(lo / step) * step; v < hi; v += step) {
        const y = zOf(v) + 0.38 + h / 2;
        g.strokeStyle = v === START ? "#8d9294" : "#2c3033";
        g.beginPath();
        g.moveTo(0.1, y);
        g.lineTo(w - 0.1, y);
        g.stroke();
        g.fillStyle = "#8d9294";
        words(g, "$" + v, 0.12, y - 0.07, 0.4, { max: 0.7 });
      }
      for (const [n, right] of [
        ["strategy", w - 1.86],
        ["hold", w - 0.2],
      ]) {
        g.fillStyle = TONE[n];
        words(g, NAME[n], right, 0.44, 0.38, { weight: 600, align: "right" });
        g.fillRect(right - (n === "hold" ? 1.52 : 1.62), 0.28, 0.24, 0.09);
      }
    });
  }
  const show = (d) => {
    shownDay = d;
    const k = d >= DAYS - 1 ? BITS : Math.floor(d / EVERY);
    strat.g.setDrawRange(0, k * 18);
    hold.g.setDrawRange(0, k * 18);
    fill.g.setDrawRange(0, k * 6);
  };
  let key = "";
  function paint() {
    const d = shownDay,
      live = clock >= 0,
      e = gap(run, d),
      now = [seed, d, live, bet, log.length].join();
    if (now === key) return;
    key = now;
    const hits = log.filter(Boolean).length;
    k.screen.paint((g) => {
      if (live) {
        for (const [i, n] of ["strategy", "hold"].entries()) {
          g.fillStyle = TONE[n];
          words(g, NAME[n], 0.22 + i * 2.1, 0.4, 0.36);
          g.fillStyle = DIGIT;
          digits(g, money(run[n][d]), 0.2 + i * 2.1, 0.98, 0.56, { weight: 600 });
        }
        g.fillStyle = DIM;
        words(g, "Day", READ.w - 0.24, 0.4, 0.36, { align: "right" });
        g.fillStyle = DIGIT;
        digits(g, String(d + 1), READ.w - 0.24, 0.98, 0.56, { align: "right" });
      } else {
        g.fillStyle = DIGIT;
        const [whole, cents] = money(e.usd).split(".");
        digits(g, "." + cents, 0.2 + digits(g, whole, 0.18, 0.99, BIG), 0.99, 0.72);
        g.fillStyle = DIGIT;
        words(g, e.ahead ? `${NAME[e.ahead]} ahead` : "Level to the cent", READ.w - 0.2, 0.53, 0.4, {
          align: "right",
          max: 2.2,
        });
        g.fillStyle = DIM;
        words(
          g,
          bet ? `${bet === e.ahead ? "Called it" : "Missed"}, ${hits} of ${log.length}` : "Example run",
          READ.w - 0.2,
          0.98,
          0.4,
          { align: "right", max: 2.2 },
        );
      }
    });
    if (!live) ui.say(e.ahead ? `${NAME[e.ahead]} ended ${money(e.usd)} ahead` : "Level to the cent");
  }
  function start(who) {
    bet = who;
    seed = decided((Math.random() * 0x7fffffff) | 0);
    build();
    clock = 0;
    show(0);
    ctx.used("test");
    k.caps.forEach((c, i) => c.set(Object.values(BET)[i], Object.keys(BET)[i] !== who));
    if (ctx.still()) finish();
    ctx.wake();
  }
  function finish() {
    clock = -1;
    show(DAYS - 1);
    log.push(gap(run).ahead === bet);
    ctx.sound.thud();
  }
  ui.strategy.addEventListener("click", () => {
    k.caps[0].press();
    start("strategy");
  });
  ui.hold.addEventListener("click", () => {
    k.caps[1].press();
    start("hold");
  });
  build();
  show(DAYS - 1);
  paint();
  return {
    ...k,
    id: "test",
    big: BIG,
    set() {},
    get run() {
      return run;
    },
    get score() {
      return log.length;
    },
    tick(dt) {
      let busy = k.tick(dt);
      if (clock >= 0) {
        clock += dt;
        busy = true;
        const f = Math.min(1, clock / SECONDS),
          d = Math.floor(f * (DAYS - 1));
        show(d);
        if (f >= 1) {
          finish();
        }
      }
      paint();
      return busy;
    },
    settle() {
      k.settle();
      if (clock >= 0) finish();
      paint();
    },
  };
}
