// The big readout: a hundred dollars as posted, everything that was taken, and the real number.
import * as THREE from "three";
import { kit } from "./kit.js";
import { block, glass, digits, words, RED, DIGIT, DIM, MW, MD } from "../parts.js";
import { statement, usd } from "../core/statement.js";

// what the big number means, in words
export const left = (real) =>
  real > 0 ? `${usd(real)} is left` : real ? `The win loses ${usd(-real)}` : "Nothing is left";
const W = 7.1,
  D = 4.74,
  LEAN = 0.23;
export function readout(ctx) {
  const k = kit(ctx, {
    ink: (g) => {
      words(g, "Real number =", -3.62, 2.84, 0.41, { weight: 600 });
      words(g, "$100 \u2212 costs \u2212 late entry", -3.62, 3.32, 0.41, { weight: 600 });
    },
    pad: { x: 2.4, z: 2.95, w: 2.44, d: 0.88, size: 0.4 },
    keys: [{ id: "run", text: "Run the trade", press: () => ctx.run() }],
  });
  const head = new THREE.Group();
  head.position.set(0, 0.84, -0.25);
  head.rotation.x = LEAN;
  k.root.add(head);
  k.add(block(7.62, 5.3, 0.5, 0.2, 0.06), ctx.mats.body, 0, 0, 0, head);
  k.add(block(7.1, 1.5, 1.4, 0.12, 0.05), ctx.mats.dark, 0, 0.9, -1.7);
  const s = glass(ctx.shared, W, D, Math.round(ctx.glassRes * 0.75));
  s.mesh.position.y = 0.012;
  head.add(s.mesh);
  k.grip(
    s.mesh,
    "statement",
    () => ({
      up(inside) {
        if (inside) ctx.openStatement();
      },
    }),
    { key: true },
  );

  const parts = ["spread", "slippage", "fees", "late"],
    NAMES = { spread: "Spread", slippage: "Slippage", fees: "Fees", late: "Late entry" };
  const shown = Object.fromEntries(parts.map((p) => [p, k.spr(0, 70, 1)]));
  let last = "",
    since = 0,
    taking = null; // the part that leaves right now; its name is lit
  const ui = ctx.controls("readout");
  ui.run.addEventListener("click", () => {
    k.caps[0].press();
    ctx.run();
  });
  function paint() {
    const v = parts.map((p) => Math.round(shown[p].x)),
      real = 100 - v.reduce((a, b) => a + b, 0),
      key = v.join() + ctx.S().late + taking;
    if (key === last) return;
    last = key;
    s.paint((g) => {
      g.fillStyle = DIM;
      words(g, "Posted win", 0.36, 0.68, 0.4);
      g.fillStyle = DIGIT;
      words(g, "$100", 2.32, 0.68, 0.4, { weight: 600 });
      g.fillStyle = DIM;
      words(g, "Example trade", W - 0.36, 0.68, 0.38, { align: "right" });
      g.fillStyle = real < 0 ? RED : DIGIT;
      digits(g, usd(real), 0.28, 2.7, [2.3, 2.3, 2.3, 2.2, 1.9][usd(real).length - 1] ?? 1.7, { weight: 500 });
      g.fillStyle = DIM;
      (real > 0 ? ["the real", "number"] : real ? ["a win", "that loses"] : ["nothing", "is left"]).forEach((w, i) =>
        words(g, w, W - 0.36, 2.26 + i * 0.44, 0.4, { align: "right" }),
      );
      // one hundred ticks, one for each dollar
      const x0 = 0.36,
        span = W - 0.72,
        step = span / 100,
        kept = Math.max(0, real);
      for (let i = 0; i < 100; i++) {
        g.fillStyle = i < kept ? DIGIT : RED;
        g.fillRect(x0 + i * step, 3.09, step * 0.62, 0.46);
      }
      const col = span / 4;
      parts.forEach((p, i) => {
        g.fillStyle = p === taking ? RED : DIM;
        words(g, NAMES[p], x0 + i * col, 3.98, 0.4, p === taking ? { weight: 600 } : {});
        g.fillStyle = v[i] ? DIGIT : DIM;
        digits(g, v[i] ? usd(-v[i]) : "$0", x0 + i * col, 4.47, 0.46, { weight: 600 });
      });
    });
  }
  return {
    ...k,
    id: "readout",
    name: "The real number",
    take(part) {
      taking = part;
      last = "";
      ctx.wake();
    },
    ran() {
      k.caps[0].set("Run again");
      ui.run.textContent = "Run again";
    },
    set() {
      const t = statement(ctx.S());
      for (const p of parts) shown[p].to = t[p];
      ui.say(left(t.real));
    },
    tick(dt) {
      const busy = k.tick(dt);
      since += dt;
      if (!busy || since > 0.032) {
        since = 0;
        paint();
      }
      return busy;
    },
    settle() {
      k.settle();
      paint();
    },
  };
}
