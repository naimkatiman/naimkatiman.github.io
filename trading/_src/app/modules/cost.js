// TradingRail: twenty steel blocks are a hundred dollars. Three faders set the costs, and what they take sinks out of the row.
import * as THREE from "three";
import { kit, READ } from "./kit.js";
import { block, digits, words, RED, DIGIT, DIM } from "../parts.js";
import { COSTS, EXAMPLE, setCost, setLate, statement, usd, clearCosts } from "../core/statement.js";

const KINDS = ["spread", "slippage", "fees"],
  NAME = { spread: "Spread", slippage: "Slippage", fees: "Fees" };
const X0 = -1.5,
  X1 = 3.24,
  ZF = [-0.74, 0.26, 1.26],
  NB = 20,
  PITCH = 0.36,
  ZS = -1.86;
export function cost(ctx) {
  const k = kit(ctx, {
    name: "TradingRail",
    ask: "What is left after costs?",
    holes: [[0, ZS, NB * PITCH + 0.1, 0.92, 0.06], ...ZF.map((z) => [(X0 + X1) / 2, z, X1 - X0 + 0.56, 0.13, 0.06])],
    ink: (g) =>
      KINDS.forEach((n, i) => {
        const z = ZF[i];
        words(g, NAME[n], -3.62, z + 0.14, 0.42, { weight: 600 });
        g.lineWidth = 0.018;
        for (let v = 0; v <= COSTS[n]; v++) {
          const x = X0 + ((X1 - X0) * v) / COSTS[n],
            big = v % 10 === 0;
          if (!big && v % 5 && ctx.res < 200) continue;
          g.beginPath();
          g.moveTo(x, z - 0.17);
          g.lineTo(x, z - (big ? 0.31 : v % 5 ? 0.22 : 0.27));
          g.stroke();
          if (big) words(g, String(v), x, z + 0.52, 0.35, { weight: 600, align: "center" });
        }
      }),
    keys: [{ id: "reset", text: "Reset", press: () => reset() }],
  });
  const red = new THREE.Color(RED),
    geo = block(PITCH - 0.035, 0.82, 0.62, 0.03, 0.028),
    ui = ctx.controls("cost");
  const slugs = Array.from({ length: NB }, (_, i) => {
    const mat = ctx.mats.steel.clone();
    mat.onBeforeCompile = ctx.mats.steel.onBeforeCompile;
    mat.customProgramCacheKey = ctx.mats.steel.customProgramCacheKey;
    return { m: k.add(geo, mat, (i - (NB - 1) / 2) * PITCH, 0.3, ZS), s: k.spr(0, 170, 0.7) };
  });

  const capGeo = block(0.42, 0.42, 0.38, 0.07, 0.05),
    lineGeo = block(0.035, 0.38, 0.02, 0.01, 0.004),
    stem = block(0.16, 0.09, 0.4, 0.02, 0.01);
  const faders = KINDS.map((n, i) => {
    const cap = k.add(capGeo, ctx.mats.knob, X0, 0.3, ZF[i]),
      s = k.spr(0, 320, 0.9);
    k.add(lineGeo, ctx.mats.white, 0, 0.006, 0, cap);
    k.add(stem, ctx.mats.steel, 0, -0.42, 0, cap);
    const down = (hit, cam, jump = false) => {
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -hit.y),
        at = new THREE.Vector3(),
        off = jump ? 0 : k.root.worldToLocal(hit.clone()).x - cap.position.x;
      let last = ctx.S()[n];
      if (jump) {
        ctx.used("cost");
        ctx.change((q) => setCost(q, n, ((k.root.worldToLocal(hit.clone()).x - X0) / (X1 - X0)) * COSTS[n]));
        ctx.sound.tick(0.5);
      }
      return {
        move(ray) {
          if (!ray.intersectPlane(plane, at)) return;
          const v = ((k.root.worldToLocal(at).x - off - X0) / (X1 - X0)) * COSTS[n];
          ctx.used("cost");
          ctx.change((q) => setCost(q, n, v));
          const c = ctx.S()[n];
          if (c !== last) {
            ctx.sound.tick(c / COSTS[n]);
            last = c;
          }
        },
      };
    };
    k.grip(cap, n, down);
    k.ghost(0.8, 0.8, 0.9, 0, -0.1, 0, n, down, {}, cap);
    k.ghost(
      X1 - X0 + 0.5,
      0.1,
      0.6,
      (X0 + X1) / 2,
      0,
      ZF[i],
      n,
      (hit) => ({
        up(inside) {
          if (inside) down(hit, null, true);
        },
      }),
      { key: true },
    ); // a click on the track brings the fader there, a drag that starts on it turns the view
    ui[n].addEventListener("input", () => {
      ctx.used("cost");
      ctx.change((q) => setCost(q, n, ui[n].value));
    });
    return { cap, s, n };
  });
  // with nothing left to reset, the key brings the example back
  function reset() {
    const example = k.caps[0].text === "Example";
    ctx.used("cost");
    if (example)
      ctx.change((q) =>
        setLate(
          KINDS.reduce((a, n) => setCost(a, n, EXAMPLE[n]), q),
          EXAMPLE.late,
        ),
      );
    else ctx.change(clearCosts);
    ctx.sound.thud();
  }
  ui.reset.addEventListener("click", () => {
    k.caps[0].press();
    reset();
  });
  let key = "";
  function set() {
    const t = statement(ctx.S()),
      left = 100 - t.costs,
      name = t.costs || ctx.telling() ? "Reset" : "Example";
    k.caps[0].set(name);
    if (ui.reset.textContent !== name) ui.reset.textContent = name;
    faders.forEach((f) => {
      f.s.to = ctx.S()[f.n] / COSTS[f.n];
      ui[f.n].value = ctx.S()[f.n];
      ui[f.n].setAttribute("aria-valuetext", usd(ctx.S()[f.n]));
    });
    slugs.forEach((q, i) => {
      q.s.to = Math.min(1, Math.max(0, (5 * (i + 1) - left) / 5));
    });
    const now = String(t.costs) + KINDS.map((n) => ctx.S()[n]);
    if (now === key) return;
    key = now;
    k.screen.paint((g) => {
      g.fillStyle = left > 0 ? DIGIT : RED;
      digits(g, usd(left), 0.2, 0.92, 0.98);
      g.fillStyle = t.costs ? DIGIT : DIM;
      words(g, t.costs ? `${usd(t.costs)} taken` : "Nothing taken yet", READ.w - 0.24, 0.53, 0.36, { align: "right" });
      g.fillStyle = DIM;
      words(g, "of a $100 win", READ.w - 0.24, 0.98, 0.36, { align: "right" });
    });
    ui.say(`${usd(left)} left after ${usd(t.costs)} of costs`);
  }
  return {
    ...k,
    id: "cost",
    big: 0.98,
    set,
    tick(dt) {
      const b = k.tick(dt);
      for (const f of faders) f.cap.position.x = X0 + f.s.x * (X1 - X0);
      for (const q of slugs) {
        q.m.position.y = 0.3 - q.s.x * 0.52;
        q.m.material.color.lerpColors(
          ctx.mats.steel.color,
          red,
          (q.red = THREE.MathUtils.smoothstep(q.s.x, 0.44, 0.56)),
        );
        q.m.material.metalness = 1 - 0.9 * q.red; /* steel or red, never pink */
      }
      return b;
    },
  };
}
