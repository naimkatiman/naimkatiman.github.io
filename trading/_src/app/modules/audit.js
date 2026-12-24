// TradeClaw: twelve posted calls. Every one shows how it was posted; turn it over to see what really happened.
import * as THREE from "three";
import { kit, READ } from "./kit.js";
import { block, digits, words, RED, DIGIT, DIM } from "../parts.js";
import { CALLS, POSTED_WINS, fault, finding, wins } from "../core/audit.js";
import { setChecked } from "../core/statement.js";

const PX = 1.21,
  PZ = 1.98,
  TW = 1.09,
  TD = 1.8,
  TH = 0.3,
  spot = (i) => [((i % 6) - 2.5) * PX, -1.38 + Math.floor(i / 6) * PZ];
const WORD = { edited: "Edited", nostop: "No stop", late: "Late" },
  CW = 220,
  CH = 364;
const short = (c) =>
  ({
    edited: `Edited ${c.edited - c.posted} min on`,
    nostop: "No stop loss",
    late: `${c.posted - c.entered} min late`,
  })[fault(c)] || finding(c);

export function audit(ctx) {
  const k = kit(ctx, {
    name: "TradeClaw",
    ask: "Is the channel honest?",
    holes: CALLS.map((_, i) => [...spot(i), TW + 0.05, TD + 0.05, 0.09]),
    keys: [{ id: "all", text: "Check all", press: () => all() }],
  });
  const ui = ctx.controls("audit"),
    c = document.createElement("canvas");
  c.width = CW * 12;
  c.height = CH * 2;
  const g = c.getContext("2d"),
    tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  CALLS.forEach((q, i) => {
    const f = fault(q);
    const side = (row, bg, ink, big, small, mark) => {
      g.setTransform(1, 0, 0, 1, i * CW, row * CH);
      g.fillStyle = bg;
      g.fillRect(0, 0, CW, CH);
      g.fillStyle = g.strokeStyle = ink;
      g.lineWidth = 15;
      g.lineCap = "butt";
      g.lineJoin = "miter";
      g.beginPath();
      mark.forEach((l) => l.forEach(([a, b], j) => (j ? g.lineTo(a, b) : g.moveTo(a, b))));
      g.stroke();
      words(g, big, 20, small ? 252 : 312, small ? 74 : 88, { weight: 600, max: CW - 34 });
      g.globalAlpha = 0.9;
      words(g, small, 20, 330, 74, { max: CW - 34 });
      g.globalAlpha = 1;
    };
    const tick = [
        [
          [34, 92],
          [76, 134],
          [160, 42],
        ],
      ],
      cross = [
        [
          [40, 42],
          [138, 140],
        ],
        [
          [138, 42],
          [40, 140],
        ],
      ],
      bar = [
        [
          [34, 92],
          [150, 92],
        ],
      ];
    side(0, "#1b1d20", DIGIT, q.won ? "Won" : "Lost", "", q.won ? tick : cross);
    side(
      1,
      f ? RED : "#e4e5e2",
      f ? "#ffffff" : "#15171a",
      f ? WORD[f] : "Honest",
      f
        ? f === "nostop"
          ? "no exit"
          : f === "edited"
            ? `+${q.edited - q.posted} min`
            : `${q.posted - q.entered} min`
        : q.won
          ? "win"
          : "loss",
      f ? bar : q.won ? tick : cross,
    );
  });
  const plain = ctx.finish({ color: "#ffffff", rough: 0.42, metal: 0.05, bead: 0.04, map: tex });
  const body = block(TW, TD, TH, 0.09, 0.04),
    q2 = (row, i) => {
      const p = new THREE.PlaneGeometry(TW - 0.12, TD - 0.12).rotateX(-Math.PI / 2),
        u = p.attributes.uv;
      for (let j = 0; j < 4; j++)
        u.setXY(j, (i + 0.03 + u.getX(j) * 0.94) / 12, 1 - (row + 0.02 + (1 - u.getY(j)) * 0.95) / 2);
      return p;
    };
  const tiles = CALLS.map((q, i) => {
    const [X, Z] = spot(i),
      t = new THREE.Group(),
      s = k.spr(0, 60, 0.78),
      hop = k.spr(0, 240, 0.6);
    t.position.set(X, 0, Z);
    k.root.add(t);
    const b = k.add(body, ctx.mats.key, 0, TH / 2, 0, t);
    k.add(q2(0, i), plain, 0, TH / 2 + 0.004, 0, t);
    const r = k.add(q2(1, i), plain, 0, -TH / 2 - 0.004, 0, t);
    r.rotation.x = Math.PI;
    k.grip(
      b,
      "call" + i,
      () => {
        hop.to = -0.08;
        ctx.sound.tick(0.5);
        return {
          up(inside) {
            hop.to = 0;
            if (inside) press(i);
          },
        };
      },
      { key: true },
    );
    return { t, s, hop };
  });
  let last = null,
    queue = [],
    wait = 0,
    key = "";
  function flip(i, on = !ctx.S().checked[i]) {
    last = on ? i : null;
    ctx.change((s) => setChecked(s, i, on));
  }
  function press(i) {
    ctx.used("audit");
    flip(i);
  }
  function all() {
    ctx.used("audit");
    const any = ctx.S().checked.some((v) => !v);
    queue = CALLS.map((_, i) => i)
      .filter((i) => ctx.S().checked[i] !== any)
      .map((i) => [i, any]);
    if (ctx.still()) {
      for (const [i, v] of queue) flip(i, v);
      queue = [];
    }
    ctx.wake();
  }
  ui.all.addEventListener("click", () => {
    k.caps[0].press();
    all();
  });
  ui.call.forEach((b, i) => b.addEventListener("click", () => press(i)));
  function set() {
    const s = ctx.S(),
      seen = s.checked.filter(Boolean).length,
      n = wins(s.checked);
    tiles.forEach((t, i) => (t.s.to = s.checked[i] ? 1 : 0));
    ui.call.forEach((b, i) => {
      b.setAttribute("aria-pressed", s.checked[i]);
      b.setAttribute(
        "aria-label",
        `Call ${i + 1}, posted as ${CALLS[i].won ? "won" : "lost"}${s.checked[i] ? ": " + finding(CALLS[i]) : ""}`,
      );
    });
    k.caps[0].set(seen === 12 ? "Turn back" : "Check all");
    const now = s.checked.join() + last;
    if (now === key) return;
    key = now;
    k.screen.paint((g2) => {
      g2.fillStyle = n < POSTED_WINS ? RED : DIGIT;
      digits(g2, `${n} of 12`, 0.2, 0.93, 0.98);
      g2.fillStyle = DIGIT;
      words(g2, seen ? "wins still stand" : "won, as posted", READ.w - 0.2, 0.53, 0.4, { align: "right", max: 2 });
      g2.fillStyle = DIM;
      words(
        g2,
        last !== null && seen < 12 ? short(CALLS[last]) : seen ? `${seen} of 12 checked` : "Example channel",
        READ.w - 0.2,
        0.98,
        0.4,
        { align: "right", max: 2 },
      );
    });
    ui.say(`${n} of 12 wins${seen ? " still stand, " + seen + " checked" : ", as posted"}`);
  }
  return {
    ...k,
    id: "audit",
    big: 0.98,
    set,
    tick(dt) {
      let b = k.tick(dt);
      if (queue.length) {
        b = true;
        wait -= dt;
        if (wait <= 0) {
          wait = 0.09;
          const [i, v] = queue.shift();
          flip(i, v);
          ctx.sound.tick(0.4);
        }
      }
      for (const t of tiles) {
        const f = t.s.x;
        t.t.rotation.x = -Math.PI * f;
        t.t.position.y = 0.02 + t.hop.x + Math.sin(Math.PI * Math.min(1, Math.max(0, f))) * 1.05;
      }
      return b;
    },
    settle() {
      for (const [i, v] of queue) flip(i, v);
      queue = [];
      k.settle();
    },
  };
}
