// The end of the line. The number everybody posts stands up out of the sea, and what you did on the way knocks it down to the real one.
import * as THREE from "three";
import { Font } from "three/examples/jsm/loaders/FontLoader.js";
import DIGITS from "./digits.json";
import { usd } from "./ticket.js";

export const PLACE = { x: 0, y: 0, z: 17.6 };
const SIZE = 4.6, GAP = 0.16, TOP = SIZE * 0.72; // a capital is about 0.72 of the letter size
const font = new Font(DIGITS), K = SIZE / DIGITS.resolution;

export function makeFinale({ scene, sound, still, ripple, wave, burst, guest, says }) {
  const group = new THREE.Group(), front = new THREE.MeshLambertMaterial({ color: "#fffdf5", emissive: "#d9c394" }), side = new THREE.MeshLambertMaterial({ color: "#0f7a72", emissive: "#0d5a53" });
  group.position.set(PLACE.x, -9, PLACE.z); group.visible = false;
  scene.add(group);
  const forms = {};
  const form = (c) => (forms[c] ||= new THREE.ExtrudeGeometry(font.generateShapes(c, SIZE), { depth: 0.85, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 2, curveSegments: 6 }).translate((-DIGITS.glyphs[c].ha * K) / 2, -TOP / 2, -0.42));
  // one block per place, counted from the right, so the last digit stays the last digit when a sign or a hundred comes and goes
  const blocks = Array.from({ length: 5 }, () => { const o = new THREE.Mesh(form("0"), [front, side]); o.castShadow = o.receiveShadow = true; o.visible = false; group.add(o); return { o, c: "", to: "", x: 0, tx: 0, turn: 1, hit: 0 }; });
  const guests = Array.from({ length: 5 }, () => { const o = guest(); o.scale.setScalar(1.9); o.visible = false; group.add(o); return o; });
  let phase = "away", clock = 0, began = 0, value = 100, wide = 9, steps = [], next = 0, done = null, crowd = 0, y = -9, vy = 0, shown = null, wet = 0, sinks = false;

  function write(n, now) {
    value = n;
    const text = usd(n), w = [...text].map((c) => DIGITS.glyphs[c].ha * K + GAP);
    wide = w.reduce((a, b) => a + b, 0);
    let x = -wide / 2;
    const at = w.map((q) => { const c = x + q / 2; x += q; return c; });
    blocks.forEach((b, i) => {
      const k = text.length - 1 - i;
      const c = k >= 0 ? text[k] : "";
      if (k >= 0) { b.tx = at[k]; if (!b.c || now) b.x = b.tx; }
      if (now) { b.c = b.to = c; b.turn = 1; dress(b); }
      else if (c !== b.to) { b.to = c; b.turn = 0; }
    });
    const lost = n <= 0;
    side.color.set(lost ? "#d6127e" : "#0f7a72"); side.emissive.set(lost ? "#8a0f52" : "#0d5a53");
  }
  function dress(b) { b.o.visible = !!b.c; if (b.c) b.o.geometry = form(b.c); }
  const top = new THREE.Vector3();
  const spray = (n) => burst(top.set(PLACE.x + (Math.random() - 0.5) * wide * 0.7, y + TOP + 0.3, PLACE.z), n, () => "#ffc53d", 7, 0.2, 0, 0.6);

  // the count: the posted number, then each thing that comes off it, in a handful of knocks
  function plan({ costs, late, left }) {
    steps = [{ at: 0.8, say: "as posted" }];
    let t = 2, v = 100;
    for (const [n, word] of [[costs, "costs"], [late, "being late"]]) {
      if (!n) continue;
      const hits = Math.min(6, Math.abs(n)), from = v;
      for (let i = 1; i <= hits; i++) { steps.push({ at: t, v: Math.round(from - (n * i) / hits), say: `${n > 0 ? "less" : "plus"} ${usd(Math.abs(n))} for ${word}` }); t += 0.16; }
      v = from - n; t += 0.8;
    }
    steps.push({ at: t + 0.1, end: true, v: left, say: "is the real number" });
  }
  function rest() { // the last picture, at once
    if (plan.key) shown = plan.key;
    write(steps.length ? steps.at(-1).v : value, true);
    phase = "stand"; says("is the real number", value);
    const f = done; done = null; f?.();
  }
  return {
    get on() { return phase !== "away" && !sinks; },
    ready() { for (const c of "$0123456789-") form(c); },
    get counting() { return phase === "count"; },
    get wide() { return wide; }, get value() { return value; }, get phase() { return phase; },
    get moving() { return phase !== "away" && (phase === "count" || Math.abs(vy) > 0.02 || blocks.some((b) => b.turn < 1)); },
    // sum = what came off; fees = how many small thieves were caught; then = what happens once the number stands
    start(sum, fees, then) {
      const key = [sum.costs, sum.late, sum.left].join();
      crowd = fees; plan(sum); done = then; sinks = false;
      group.visible = true;
      if (still.matches || key === shown) { y = 0; vy = 0; if (!still.matches) { y = -6; } write(sum.left, true); group.position.y = y; plan.key = key; rest(); return; }
      phase = "count"; clock = 0; began = performance.now(); shown = null; plan.key = key; next = 0; wet = 0; y = -8; vy = 0;
      write(100, true); says("", 100);
    },
    skip() { if (phase === "count") rest(); },
    away() { if (phase === "away") return; done = null; phase = "stand"; sinks = true; if (still.matches) { phase = "away"; group.visible = false; } },
    tick(dt, t) {
      if (phase === "away") return;
      { const n = performance.now(); clock += Math.min(0.2, (n - began) / 1000); began = n; } // real time, so a slow machine does not count slower; but one long hitch must not swallow a step
      if (phase === "count") {
        while (next < steps.length && clock >= steps[next].at) {
          const s = steps[next++];
          if (s.v !== undefined && s.v !== value) { write(s.v); vy -= 3.2; spray(5); sound.coin(next); sound.thud(); wave(PLACE.x + (Math.random() - 0.5) * wide, PLACE.z + 1.2, 0.5); }
          says(s.say, value);
          if (s.end) { phase = "stand"; shown = plan.key; sound.bell(); spray(16); vy += 5; setTimeout(() => { const f = done; done = null; f?.(); }, 1400); }
        }
      }
      if (still.matches) { y = -0.42; vy = 0; }
      else {
        const goal = sinks ? -9 : -0.42 + Math.sin(t * 1.2) * 0.08;
        vy += ((goal - y) * (sinks ? 9 : 26) - vy * (sinks ? 6 : 5.5)) * dt; y += vy * dt;
        if (!wet && y > -TOP * 0.9) { wet = 1; for (const x of [-3, 0, 3]) wave(PLACE.x + x, PLACE.z + 1, 1); sound.plop(); }
        if (sinks && y < -7.5) { phase = "away"; group.visible = false; sinks = false; return; }
      }
      group.position.y = y + TOP / 2;
      group.rotation.x = still.matches ? 0 : Math.max(-0.12, Math.min(0.12, vy * 0.012));
      for (const b of blocks) {
        b.x += (b.tx - b.x) * (1 - Math.exp(-14 * dt));
        if (b.turn < 1) { const was = b.turn; b.turn = Math.min(1, b.turn + dt / 0.17); if (was < 0.5 && b.turn >= 0.5) { b.c = b.to; dress(b); } b.o.rotation.x = b.turn < 0.5 ? b.turn * Math.PI : (b.turn - 1) * Math.PI; } else b.o.rotation.x = 0;
        b.o.position.x = b.x;
      }
      // whoever took something sits on top and enjoys it
      const seats = blocks.filter((b) => b.c && b.c !== "-");
      guests.forEach((o, i) => {
        o.visible = i < crowd && phase === "stand" && seats.length > 0;
        if (!o.visible) return;
        const span = wide * 0.86, x = (crowd > 1 ? i / (crowd - 1) - 0.5 : 0) * span, hop = still.matches ? 0 : Math.max(0, Math.sin(t * 3.1 + i * 1.7)) ** 6 * 0.55;
        o.position.set(x, TOP / 2 + 0.02 + hop, 0); o.rotation.y = still.matches ? 0 : Math.sin(t * 1.4 + i) * 0.4;
      });
    },
  };
}
