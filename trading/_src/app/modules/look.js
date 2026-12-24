// Mini Bloomberg: sixteen steel posts, sixteen example markets. Push one down or pull one up and the average moves with it.
import * as THREE from "three";
import { kit, READ } from "./kit.js";
import { block, digits, words, DIGIT, DIM } from "../parts.js";
import { MARKETS, LIMIT, FIRST_DAY, day, move, average, up } from "../core/market.js";

const COLS = 8,
  P = 0.9,
  SIZE = 0.72,
  HOME = 0.7,
  RISE = 0.14,
  Z = [-1.2, 0.66],
  BIG = 1.12;
export const pct = (v, d = 1) => {
  const s = Math.abs(v).toFixed(d);
  return (+s === 0 ? "" : v > 0 ? "+" : "\u2212") + s + "%";
};
const spot = (i) => [((i % COLS) - (COLS - 1) / 2) * P, Z[i >= COLS ? 1 : 0]];

export function look(ctx) {
  let seed = FIRST_DAY,
    moves = day(seed),
    sel = 6,
    asked = false;
  const k = kit(ctx, {
    name: "Mini Bloomberg",
    ask: "What moves the average?",
    holes: MARKETS.map((_, i) => [...spot(i), SIZE + 0.06, SIZE + 0.06, 0.05]),
    ink: (g) =>
      MARKETS.forEach(([, code], i) => {
        const [x, z] = spot(i);
        words(g, code, x, z + 0.78, 0.37, { weight: 600, align: "center" });
      }),
    keys: [{ id: "newday", text: "New day", press: () => shuffle() }],
  });
  const LONG = 2.4,
    geo = block(SIZE, SIZE, LONG, 0.05, 0.035),
    lid = block(SIZE, SIZE, 0.1, 0.05, 0.03);
  const posts = moves.map((m, i) => {
    const [x, z] = spot(i),
      body = k.add(geo, ctx.mats.steel, x, 0, z),
      cap = k.add(lid, ctx.mats.steel.clone(), x, 0, z),
      s = k.spr(HOME, 150, 0.62);
    cap.material.onBeforeCompile = ctx.mats.steel.onBeforeCompile;
    cap.material.customProgramCacheKey = ctx.mats.steel.customProgramCacheKey;
    cap.scale.set(1.004, 1, 1.004); // the lower edge of the lid is inside the post: one clean line and no gap
    const down = (hit, cam) => {
      const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(
          cam.getWorldDirection(new THREE.Vector3()).setY(0).normalize(),
          hit,
        ),
        at = new THREE.Vector3(),
        y0 = hit.y,
        v0 = moves[i];
      let last = v0;
      return {
        up(inside) {
          if (inside) select(i);
        },
        move(ray) {
          if (!ray.intersectPlane(plane, at)) return;
          if (sel !== i || !asked) select(i);
          const v = move(v0 + (at.y - y0) / RISE);
          if (v !== last) {
            ctx.sound.tick(0.3 + Math.abs(v) / 8);
            last = v;
          }
          push(i, v);
        },
      };
    };
    k.grip(body, "post" + i, down, { upright: true });
    k.grip(cap, "post" + i, down, { upright: true });
    return { body, cap, s };
  });
  const dull = new THREE.Color("#33373a"),
    bare = ctx.mats.steel.color,
    ui = ctx.controls("look");
  let key = "";
  function paint() {
    const now = moves.join() + sel + asked;
    if (now === key) return;
    key = now;
    const a = average(moves);
    k.screen.paint((g) => {
      g.fillStyle = DIGIT;
      const n = pct(a, 2).slice(0, -1);
      digits(g, "%", 0.26 + digits(g, n, 0.18, 0.99, BIG, { weight: 500 }), 0.99, 0.62);
      g.fillStyle = DIGIT;
      words(g, asked ? `${MARKETS[sel][0]} ${pct(moves[sel])}` : `${up(moves)} of 16 up`, READ.w - 0.2, 0.53, 0.4, {
        align: "right",
        max: 1.7,
      });
      g.fillStyle = DIM;
      words(g, "Example day", READ.w - 0.2, 0.98, 0.4, { align: "right", max: 1.7 });
    });
    ui.pick.value = sel;
    ui.push.value = moves[sel];
    ui.push.setAttribute("aria-valuetext", `${MARKETS[sel][0]} ${pct(moves[sel])}`);
    ui.say(`Example day: average ${pct(a, 2)}, ${up(moves)} of 16 up`);
  }
  function apply() {
    posts.forEach((p, i) => {
      p.s.to = HOME + moves[i] * RISE;
      p.cap.material.color.copy(moves[i] < 0 ? dull : bare);
    });
    paint();
    ctx.wake();
  } // down is dark: red is kept for money taken
  function select(i) {
    sel = i;
    asked = true;
    paint();
    ctx.wake();
  }
  function push(i, v) {
    moves = moves.map((m, j) => (j === i ? move(v) : m));
    ctx.used("look");
    apply();
  }
  function shuffle() {
    moves = day(++seed);
    asked = false;
    ctx.used("look");
    ctx.sound.thud();
    apply();
  }
  ui.pick.addEventListener("change", () => select(+ui.pick.value));
  ui.push.addEventListener("input", () => push(sel, +ui.push.value));
  ui.newday.addEventListener("click", () => {
    k.caps[0].press();
    shuffle();
  });
  apply();
  return {
    ...k,
    id: "look",
    big: BIG,
    set() {},
    get moves() {
      return moves;
    },
    LIMIT,
    low() {
      posts.forEach((p) => {
        p.s.x = 0.1;
      });
    }, // before the machine wakes the posts sit flush
    tick(dt) {
      const b = k.tick(dt);
      for (const p of posts) {
        p.body.position.y = p.s.x - 0.01;
        p.cap.position.y = p.s.x;
      }
      return b;
    },
  };
}
