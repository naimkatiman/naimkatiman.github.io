// Holy Grail: one posted call on a flat steel chart. Slide the hairline to the minute you really got in and let the trade play out.
import * as THREE from "three";
import { kit, READ } from "./kit.js";
import { block, digits, words, RED, DIGIT, DIM } from "../parts.js";
import { CLOSE, HIGH, LOW, N, POSTED, TARGET, STOP, STEPS, MINUTES, trade } from "../core/replay.js";
import { setLate, usd } from "../core/statement.js";

const X0 = -3.36,
  PX = 6.72 / (N - 1),
  ZB = 0.62,
  ZT = -2.2,
  DEEP = -0.3,
  SLOT = 1.23;
const x = (i) => X0 + i * PX,
  z = (p) => ZB - ((p + 62) / 192) * (ZB - ZT);
export function replay(ctx) {
  const k = kit(ctx, {
    name: "Holy Grail",
    ask: "What does being late cost?",
    holes: [
      [0, -0.79, 7.24, 3.04, 0.12],
      [(x(POSTED) + x(POSTED + STEPS)) / 2, SLOT, PX * STEPS + 0.56, 0.13, 0.06],
    ],
    ink: (g) => {
      g.lineWidth = 0.018;
      for (let n = 0; n <= STEPS; n++) {
        const X = x(POSTED + n),
          big = n % 3 === 0;
        g.beginPath();
        g.moveTo(X, SLOT - 0.16);
        g.lineTo(X, SLOT - (big ? 0.31 : 0.23));
        g.stroke();
        if (big && n) words(g, String(n * MINUTES), X, SLOT + 0.55, 0.35, { weight: 600, align: "center" });
      }
      words(g, "min late", 3.66, SLOT + 0.55, 0.33, { weight: 600, align: "right", max: 0.94 });
    },
    keys: [{ id: "play", text: "Play", press: () => play() }],
  });
  const ui = ctx.controls("replay"),
    floor = ctx.print(7.3, 3.1);
  floor.mesh.position.set(0, DEEP, -0.79);
  k.root.add(floor.mesh);
  floor.paint((g, w, h) => {
    const y = (p) => z(p) + 0.79 + h / 2;
    g.lineWidth = 0.014;
    g.strokeStyle = "#2c3033";
    for (const p of [25, 50, 75, 125]) {
      g.beginPath();
      g.moveTo(0.1, y(p));
      g.lineTo(w - 0.1, y(p));
      g.stroke();
    }
    g.strokeStyle = "#8d9294";
    for (const p of [TARGET, 0, STOP]) {
      g.beginPath();
      g.moveTo(0.1, y(p));
      g.lineTo(w - 0.1, y(p));
      g.stroke();
    }
    g.fillStyle = "#b5b9ba";
    // past the hairline of the example, over the climb and under it, where nothing else stands
    const free = x(POSTED + 6) + 7.3 / 2 + PX * 0.62 + 0.12;
    words(g, "Target +$100", free, y(TARGET) - 0.07, 0.38);
    words(g, "Stop \u2212$50", free, y(STOP) - 0.07, 0.38);
    words(g, "Posted price", w / 2 + 0.78, y(0) + 0.35, 0.38);
  });
  const candles = CLOSE.map((c, i) => {
    const o = CLOSE[i - 1] ?? c - 4,
      a = Math.max(o, c),
      b = Math.min(o, c),
      rise = c >= o,
      mat = rise ? ctx.mats.steel : ctx.mats.hold,
      g = new THREE.Group();
    const body = new THREE.Mesh(block(PX * 0.74, Math.max(0.1, z(b) - z(a)), 0.34, 0.02, 0.018), mat),
      top = Math.max(HIGH[i], a),
      low = Math.min(LOW[i], b),
      wick = new THREE.Mesh(block(0.05, Math.max(0.05, z(low) - z(top)), 0.2, 0.01, 0.01), mat);
    body.position.set(0, 0.34, (z(a) + z(b)) / 2);
    wick.position.set(0, 0.2, (z(top) + z(low)) / 2);
    g.add(body, wick);
    g.position.set(x(i), DEEP, 0);
    k.root.add(g);
    return { g, s: k.spr(0, 200, 0.7) };
  });
  // the red bar is exactly what waiting took: the way from the posted price up to yours
  const bar = k.add(new THREE.BoxGeometry(PX * 0.9, 0.06, 1).translate(0, 0.03, 0.5), ctx.mats.red, 0, DEEP, 0);
  // the hairline: a steel frame that runs over the chart like the cursor of a slide rule
  const cart = new THREE.Group();
  k.root.add(cart);
  for (const s of [-1, 1]) k.add(block(0.05, 3.5, 0.06, 0.02, 0.012), ctx.mats.steel, s * PX * 0.62, 0.3, -0.62, cart);
  k.add(block(PX * 1.24 + 0.05, 0.07, 0.06, 0.02, 0.012), ctx.mats.steel, 0, 0.3, -2.36, cart);
  const cap = k.add(block(0.46, 0.42, 0.42, 0.07, 0.05), ctx.mats.knob, 0, 0.4, SLOT, cart);
  k.add(block(0.035, 0.4, 0.02, 0.01, 0.004), ctx.mats.white, 0, 0.006, 0, cap);
  const pos = k.spr(0, 320, 0.9),
    down = (hit, cam, jump = false) => {
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -hit.y),
        at = new THREE.Vector3(),
        off = jump ? 0 : k.root.worldToLocal(hit.clone()).x - cart.position.x;
      let last = ctx.S().late;
      if (clock >= 0) {
        clock = -1;
        set(); // a hand stops the playback, and the whole trade is on the chart again
      }
      if (jump) {
        choose((k.root.worldToLocal(hit.clone()).x - x(POSTED)) / PX);
        ctx.sound.tick(0.5);
      }
      return {
        move(ray) {
          if (!ray.intersectPlane(plane, at)) return;
          choose((k.root.worldToLocal(at).x - off - x(POSTED)) / PX);
          const n = ctx.S().late;
          if (n !== last) {
            ctx.sound.tick(n / STEPS);
            last = n;
          }
        },
      };
    };
  k.grip(cap, "late", down);
  k.ghost(0.8, 0.9, 1, 0, 0.35, SLOT, "late", down, {}, cart);
  k.ghost(0.5, 0.5, 3.4, 0, 0.1, -0.7, "late", down, {}, cart);
  k.ghost(
    PX * STEPS + 0.5,
    0.1,
    0.6,
    (x(POSTED) + x(POSTED + STEPS)) / 2,
    0,
    SLOT,
    "late",
    (hit) => ({
      up(inside) {
        if (inside) down(hit, null, true);
      },
    }),
    { key: true },
  );

  let clock = -1,
    key = "",
    seen = -1; // the entry that was played to its end; its result stays lit and the key offers it again
  const choose = (n) => {
    ctx.used("replay");
    ctx.change((q) => setLate(q, n));
  };
  function play() {
    ctx.used("replay"); // may end a run, and that settles this module
    clock = 0;
    ctx.wake();
  } // also with reduced motion: a playback that was asked for, and nothing else moves
  ui.late.addEventListener("input", () => choose(ui.late.value));
  ui.play.addEventListener("click", () => {
    k.caps[0].press();
    play();
  });
  function face(upTo) {
    const t = trade(ctx.S().late);
    candles.forEach((c, i) => (c.s.to = i <= Math.min(upTo, t.exit) ? 0 : -0.26));
  }
  function set() {
    const n = ctx.S().late,
      t = trade(n),
      lost = Math.max(0, CLOSE[t.entry]);
    pos.to = n;
    ui.late.value = n;
    ui.late.setAttribute("aria-valuetext", `${n * MINUTES} minutes late, ${usd(t.usd)}`);
    bar.visible = lost > 0;
    bar.scale.z = Math.max(0.001, z(0) - z(lost));
    bar.position.z = z(lost);
    if (clock < 0) face(N);
    paint();
  }
  function paint() {
    const n = ctx.S().late,
      t = trade(n),
      live = clock >= 0,
      day = live ? Math.min(t.exit, t.entry + Math.floor(clock / 0.13)) : t.exit,
      now = [n, live, day, seen].join();
    if (now === key) return;
    key = now;
    const v = live && day < t.exit ? CLOSE[day] - CLOSE[t.entry] : t.usd;
    k.screen.paint((g) => {
      g.fillStyle = v > 0 ? DIGIT : v < 0 ? RED : DIGIT;
      digits(g, (v > 0 ? "+" : "") + usd(v), 0.2, 0.92, 0.98);
      g.fillStyle = DIGIT;
      // the two lines add up to the number beside them
      const end = t.won ? TARGET : STOP,
        lost = end - t.usd;
      words(g, n ? `Entry ${usd(lost)} higher` : "On time", READ.w - 0.2, 0.53, 0.38, {
        align: "right",
        max: 2.6,
      });
      g.fillStyle = seen === n && !live ? DIGIT : DIM;
      words(
        g,
        live && day < t.exit ? "Trade open" : `${t.won ? "Target hit +" : "Stop hit "}${usd(end)}`,
        READ.w - 0.2,
        0.98,
        0.38,
        {
          align: "right",
          max: 2.6,
        },
      );
    });
    k.caps[0].set(seen === n && !live ? "Again" : "Play");
    if (!live)
      ui.say(`${n ? n * MINUTES + " minutes late" : "On time"}: ${t.won ? "target" : "stop"} hit, ${usd(t.usd)}`);
  }
  return {
    ...k,
    id: "replay",
    big: 0.98,
    set,
    tick(dt) {
      let b = k.tick(dt);
      if (clock >= 0) {
        clock += dt;
        b = true;
        const t = trade(ctx.S().late),
          i = t.entry + Math.floor(clock / 0.13);
        face(i);
        if (i > t.exit) {
          clock = -1;
          seen = ctx.S().late;
          face(N);
          ctx.sound.thud();
        }
        paint();
      }
      cart.position.x = x(POSTED + pos.x);
      bar.position.x = cart.position.x;
      for (const c of candles) c.g.position.y = DEEP + c.s.x;
      return b;
    },
    settle() {
      clock = -1;
      face(N);
      k.settle();
      paint();
    },
  };
}
