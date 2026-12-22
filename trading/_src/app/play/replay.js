// Holy Grail: one call, one price path. Wind the clock to the moment you acted, let go, and the clockwork plays the trade out.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { COIN, COUNT } from "../coins.js";
import { rig } from "../stations.js";
import { sound } from "../sound.js";

// The example: 24 five-minute closes in dollars against the posted entry. Up and down match the teal and magenta of the model.
// It climbs slowly to the target and then falls through the stop, so waiting costs a little, a little, and then everything.
const CLOSE = [-9, 4, 0, 10, 19, 17, 26, 34, 32, 40, 48, 46, 54, 59, 58, 56, 64, 62, 60, 77, 73, 8, 16, -58];
const POSTED = 2, TARGET = 100, STOP = -50, MINUTES = 5;
// Body top and wick tip of each candle as modelled, above the deck. The body shows the close, the wick is that candle's high.
const BODY = [0.3, 0.4, 0.38, 0.46, 0.58, 0.5, 0.66, 0.78, 0.66, 0.82, 0.94, 0.78, 1, 0.94, 0.88, 0.84, 0.62, 0.66, 0.58, 0.46, 0.48, 0.36, 0.38, 0.3];
const TIP = [0.38, 0.5, 0.5, 0.54, 0.7, 0.64, 0.76, 0.86, 0.82, 0.92, 1.02, 0.96, 1.1, 1.08, 0.98, 0.96, 0.76, 0.76, 0.7, 0.6, 0.56, 0.48, 0.48, 0.4];
const N = CLOSE.length, NOTCH = Math.PI / 12, CX = -0.45, CZ = -0.1, R = 1.35, DECK = 0.8;
const tall = (usd) => 0.46 + usd * 0.0055, SCALE = CLOSE.map((c, i) => tall(c) / BODY[i]);
const HIGH = SCALE.map((s, i) => (s * TIP[i] - 0.46) / 0.0055), LOW = CLOSE.map((c, i) => Math.min(c, CLOSE[i - 1] ?? c));

// Buy at the close of candle i with the target and stop the call was posted with. Same size, so only the time differs.
export function trade(i) {
  for (let j = i + 1; j < N; j++) {
    if (LOW[j] <= STOP) return { exit: j, usd: STOP - CLOSE[i], won: false };
    if (HIGH[j] >= TARGET) return { exit: j, usd: TARGET - CLOSE[i], won: true };
  }
  return null;
}
const RESULT = CLOSE.map((_, i) => (i < POSTED ? null : trade(i)));
const LAST = POSTED + 18; // the dial covers an hour and a half
const WORST = Math.max(...RESULT.slice(POSTED, LAST + 1).map((r) => Math.abs(r.usd)));
const clamp = (i) => Math.min(LAST, Math.max(POSTED, i));
// Past either end the stop pin gives a little, then holds.
const give = (x) => 0.35 * (1 - Math.exp(-x / 1.2));
const soft = (x) => (x < POSTED ? POSTED - give(POSTED - x) : x > LAST ? LAST + give(x - LAST) : x);
const wrap = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));
const paint = (g, hex) => { const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; };

export function replayPlay({ m, panel, coins, changed }) {
  const $ = (s) => panel.querySelector(s), big = $("[data-usd]"), when = $("[data-when]"), verdict = $("[data-verdict]"), slide = $("[data-act]"), say = $("[data-say]"), bars = $(".bars");
  const crank = m.parts.crank, candles = CLOSE.map((_, i) => m.parts["candle_" + String(i).padStart(2, "0")]);
  const at = (i, r, y, v) => v.set(CX - r * Math.sin(i * NOTCH), y, CZ + r * Math.cos(i * NOTCH));

  // ---- added to the model: the target and stop wires, the flag where the call was posted, the pin where you got in
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }), p = new THREE.Vector3();
  const add = (g, x, y, z) => { const o = new THREE.Mesh(g, mat); o.position.set(x, y, z); o.castShadow = true; m.root.add(o); return o; };
  const arc = (N - 0.5 - (POSTED - 0.5)) * NOTCH;
  const wire = (usd, hex) => add(paint(new THREE.TorusGeometry(R, 0.017, 6, 96, arc).rotateX(Math.PI / 2).rotateY(-Math.PI / 2 - (POSTED - 0.5) * NOTCH), hex), CX, DECK + tall(usd), CZ);
  const wires = { true: wire(TARGET, "#0f8f84"), false: wire(STOP, "#d6127e") };
  const posts = [];
  for (const i of [POSTED - 0.5, 7.5, 12.5, 17.5, N - 0.5]) { at(i, R, DECK + tall(TARGET) / 2, p); posts.push(paint(new THREE.CylinderGeometry(0.02, 0.02, tall(TARGET) + 0.03, 6).translate(p.x, p.y, p.z), "#13242e")); }
  at(POSTED, 1.93, 0, p);
  posts.push(paint(new THREE.CylinderGeometry(0.028, 0.028, 2.35, 8).translate(p.x, 1.27, p.z), "#13242e"));
  const cloth = new THREE.ExtrudeGeometry(new THREE.Shape([[0, 0], [-0.5, 0.05], [-0.38, 0.17], [-0.5, 0.29], [0, 0.34]].map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.03, bevelEnabled: false });
  posts.push(paint(cloth.translate(p.x, 2.08, p.z - 0.015), "#ffd866"));
  for (const g of posts) g.deleteAttribute("uv");
  add(mergeGeometries(posts), 0, 0, 0);
  const pin = add(mergeGeometries([paint(new THREE.SphereGeometry(0.115, 16, 12).translate(0, 0.34, 0), "#ffc53d"), paint(new THREE.CylinderGeometry(0.02, 0.012, 0.3, 6).translate(0, 0.13, 0), "#13242e")]), 0, 0, 0);
  pin.visible = false;
  // A candle that has not happened yet is a blank stub.
  const blank = new THREE.MeshStandardMaterial({ color: "#a59c86", roughness: 0.9 }), skins = candles.map((c) => c?.children.map((o) => o.material) ?? []);
  const size = new Float32Array(N), speed = new Float32Array(N), known = new Uint8Array(N).fill(1);
  SCALE.forEach((s, i) => (size[i] = s));

  // the money a late start leaves behind waits on the bench
  const base = m.root.position;
  coins.places.bench = (n, v) => v.set(base.x - 0.73 + (n % 2) * 0.28, base.y + 0.39 + (n >> 1) * 0.047, base.z + 1.87);

  // ---- state. pos is where the arm stands, in candles. act is the candle you bought.
  let act = POSTED + 6, pos = act, vel = 0, mode = "seek", wait = Infinity, clock = 0, front = N, touched = false, played = false, twang = 0, moving = true, shown, tagAt = null, here = 0, rock = 0, turned = 0;
  const bar = [];
  for (let i = POSTED; i <= LAST; i++) { const b = document.createElement("i"); b.style.left = ((i - POSTED) / (LAST - POSTED)) * 100 + "%"; bars.append((bar[i] = b)); }
  slide.max = LAST - POSTED;
  $("[data-best]").textContent = "$" + RESULT[POSTED].usd;
  const late = () => (act - POSTED) * MINUTES;
  function show(usd, word) {
    const key = usd + word + act;
    if (key === shown) return;
    shown = key;
    big.textContent = (usd < 0 ? "-$" : "+$") + Math.abs(usd);
    when.textContent = late() ? late() + " min late" : "On time";
    if (verdict.textContent !== word) verdict.textContent = word;
    panel.classList.toggle("lost", usd <= 0);
    if (!panel.inert) changed(usd, "+");
  }
  const verb = (r) => (r.won ? "Target hit" : "Stop hit"), spoken = (r) => (r.usd < 0 ? "loses $" : "makes $") + Math.abs(r.usd);
  const outcome = () => show(RESULT[act].usd, verb(RESULT[act]));
  const announce = () => { if (!panel.inert) say.textContent = verb(RESULT[act]) + ", " + spoken(RESULT[act]); };
  // every moment the arm has passed keeps its result standing in the strip
  function mark(i) {
    if (bar[i].dataset.usd) return;
    const r = RESULT[i];
    bar[i].dataset.usd = r.usd; bar[i].style.setProperty("--h", Math.abs(r.usd) / WORST); bar[i].classList.add(r.won ? "up" : "down");
  }
  function choose(i) {
    if (touched && i !== act) sound.tick(0.35);
    if (touched) for (let k = Math.min(i, act); k <= Math.max(i, act); k++) mark(k);
    const r = RESULT[(act = i)];
    slide.value = act - POSTED;
    slide.style.setProperty("--v", (act - POSTED) / (LAST - POSTED));
    slide.setAttribute("aria-valuetext", `${late() ? late() + " minutes late" : "On time"}: ${spoken(r)}`);
    bar.forEach((b, k) => b.classList.toggle("on", k === act));
    mark(act);
    const keep = Math.max(0, Math.round(r.usd / COIN));
    coins.share({ bench: COUNT - Math.min(COUNT, keep) });
    outcome();
  }
  // let go: settle on the notch, then run
  const release = (pause) => { say.textContent = ""; mode = "seek"; wait = pause; played = false; };
  slide.addEventListener("input", () => { touched = true; choose(POSTED + +slide.value); release(0.55); });
  $("[data-run]").addEventListener("click", () => { touched = true; outcome(); release(0); });

  // ---- hands. The pointer is put back on the thing it holds, so the machine turns by exactly the angle the finger does.
  let cam = null;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(), hitAt = new THREE.Vector3();
  const cast = (e) => { const b = e.target.getBoundingClientRect(); ray.setFromCamera(ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), cam); return ray; };
  const handle = (g, x, y, z, parent, key) => {
    const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ visible: false }));
    o.position.set(x, y, z); o.userData.key = key;
    o.raycast = function (rc, out) { cam = rc.camera; THREE.Mesh.prototype.raycast.call(this, rc, out); };
    parent?.add(o);
    return o;
  };
  const handles = [
    handle(new THREE.BoxGeometry(1.15, 1.15, 0.5), 0, 0, 0.08, crank, "crank"),
    handle(new THREE.BoxGeometry(0.95, 1.95, 0.9), 0, 0.82, R, m.parts.arm, "arm"),
    handle(new THREE.CylinderGeometry(1.86, 1.86, 1.0, 32), CX, 0.95, CZ, m.root, "ring"),
  ];
  const solid = [m.parts.ring_gear, ...candles].filter(Boolean);
  // Angle of the pointer round the mast or round the crank, or null when it is too close to the centre to mean anything.
  function angle(e, key) {
    if (!cast(e).ray.intersectPlane(plane, hitAt)) return null;
    hitAt.sub(base);
    if (key === "crank") { const x = hitAt.x - crank.position.x, y = hitAt.y - crank.position.y; return Math.hypot(x, y) < 0.09 ? null : -Math.atan2(y, x); }
    const x = hitAt.x - CX, z = hitAt.z - CZ;
    return Math.hypot(x, z) < 0.3 ? null : Math.atan2(-x, z);
  }
  function tapped(e) {
    const hit = cast(e).intersectObjects(candles.filter(Boolean), true)[0];
    if (hit) return candles.indexOf(hit.object.parent);
    plane.set(plane.normal.set(0, 1, 0), -(base.y + DECK));
    const a = angle(e, "ring");
    return a === null ? act : (Math.round(a / NOTCH) + N) % N;
  }

  panel.arm = () => -m.parts.arm.rotation.y / NOTCH; // measured by the release check

  return {
    handles, hint: "handle", hintText: "Turn the crank", park: 2.15,
    get touched() { return touched; },
    get early() { return here > 0.7; },
    get busy() { return moving; },
    // the price tag rides the arm, and stays with the candle that closed the trade
    tag: (v) => (tagAt ? v.copy(tagAt) : null),
    grab(o, e) {
      const key = o.userData.key, step = key === "crank" ? Math.PI / 2 : NOTCH, target = key === "crank" ? 0 : tapped(e);
      // hold the brass or the wood that is really under the finger, not the roomy box around it
      const held = cast(e).intersectObjects(key === "crank" ? [crank] : key === "arm" ? [m.parts.arm] : solid, true).find((h) => h.object.material.visible);
      if (key === "crank") plane.set(plane.normal.set(0, 0, 1), -(held ? held.point.z : base.z + crank.position.z + 0.1));
      else plane.set(plane.normal.set(0, 1, 0), -(held ? held.point.y : base.y + 0.84));
      let raw = (pos += rock), was = angle(e, key);
      rock = 0;
      touched = true; mode = "drag"; played = false; vel = 0;
      if (clamp(Math.round(raw)) !== act) choose(clamp(Math.round(raw))); else outcome();
      return {
        move(dx, dy, ev) {
          const a = angle(ev, key);
          if (a === null) return;
          if (was !== null) raw += wrap(a - was) / step;
          was = a;
          pos = soft(raw);
          const i = clamp(Math.round(raw));
          if (i !== act) choose(i);
        },
        end(ev, moved) {
          if (!moved && ev.type === "pointerup") choose(clamp(key === "crank" ? act + 1 : target));
          release(0);
        },
      };
    },
    leave() { if (!touched) coins.share({ bench: 0 }); },
    enter() {
      if (!touched) { const a = m.parts.arm?.rotation.y ?? 0; pos = (((-a / NOTCH) % N) + N) % N; if (pos - act > N / 2) pos -= N; vel = 0; front = Math.max(act, known.lastIndexOf(1)); }
      here = 0;
      mark(POSTED);
      shown = "";
      choose(act);
    },
    tick(dt, t, still) {
      const r = RESULT[act], from = pos + rock;
      here += dt;
      rock = 0;
      if (still) {
        if (mode !== "drag") { pos = act; if (wait !== Infinity && !played) { played = true; announce(); } mode = "rest"; outcome(); }
      } else if (mode === "seek") {
        vel = Math.max(-24, Math.min(24, vel + ((act - pos) * 190 - vel * 21) * dt)); pos += vel * dt; // heavy brass has a top speed
        wait -= dt;
        // untouched, the clockwork strains at the crank now and then: this is the part that moves
        if (!touched && Math.abs(act - pos) < 0.02) { const s = (here + 1.4) % 3; if (s < 0.9) rock = 0.17 * Math.sin((s * Math.PI * 2) / 0.45) * (1 - s / 0.9); }
        if (wait <= 0 && Math.abs(act - pos) < 0.04 && Math.abs(vel) < 1.5) { mode = "run"; clock = 0; }
      } else if (mode === "run") {
        // An escapement: jump a notch, tick, wait. The last notch takes its time.
        const steps = r.exit - act, beat = Math.min(0.2, 2.2 / steps), k = Math.min(steps - 1, Math.floor(clock)), f = Math.min(1, clock - k), x = Math.min(1, f / 0.62) - 1;
        pos = act + k + 1 + x * x * (2.4 * x + 1.4);
        if (f > 0.4 && front < act + k + 1) sound.tick(0.8);
        if (f > 0.4) front = Math.max(front, act + k + 1);
        if (f > 0.4 && k < steps - 1) show(CLOSE[act + k + 1] - CLOSE[act], "Running");
        else if (k === 0) show(CLOSE[act + 1] - CLOSE[act], "Running");
        clock += dt / (k === steps - 1 ? 0.36 : beat);
        if (clock >= steps) { mode = "land"; clock = 0; pos = r.exit; played = true; twang = 1; if (r.won) sound.bell(); else sound.thud(); outcome(); announce(); if (!panel.inert) big.animate?.([{ transform: "scale(1.16)" }, { transform: "scale(.97)", offset: 0.6 }, { transform: "none" }], { duration: 360, easing: "ease-out" }); }
      } else if (mode === "land") {
        if ((clock += dt) > 1.3) { mode = "back"; clock = 0; }
      } else if (mode === "back") {
        clock = Math.min(1, clock + dt / 0.85);
        pos = r.exit + (act - r.exit) * clock * clock * (3 - 2 * clock);
        if (clock === 1) mode = "rest";
      }

      // The past stands, the future is still flat in the deck.
      const until = played ? r.exit : mode === "run" ? front : act;
      if (front > until) front = still ? until : Math.max(until, front - dt * 45); else if (mode !== "run") front = until;
      let busy = mode === "drag" || Math.abs(pos + rock - from) > 1e-4;
      for (let i = 0; i < N; i++) {
        const c = candles[i], up = i <= front + 1e-3, goal = up ? SCALE[i] : 0.075 / BODY[i];
        if (!c) continue;
        if (still) { size[i] = goal; speed[i] = 0; }
        else { speed[i] += ((goal - size[i]) * 420 - speed[i] * 25) * Math.min(dt, 0.025); size[i] = Math.max(0.05, size[i] + speed[i] * Math.min(dt, 0.025)); }
        if (Math.abs(goal - size[i]) > 0.002) busy = true;
        c.scale.y = size[i];
        if (known[i] !== +up) { known[i] = +up; for (let k = 0; k < c.children.length; k++) c.children[k].material = up ? skins[i][k] : blank; }
      }
      turned = pos + rock;
      rig.replay(m, -turned * NOTCH);

      // the wire that ended the trade hums
      twang = still || twang < 0.01 ? 0 : twang * Math.exp(-4.5 * dt);
      wires[r.won].position.y = DECK + tall(r.won ? TARGET : STOP) + Math.sin(t * 70) * 0.045 * twang;
      wires[!r.won].position.y = DECK + tall(r.won ? STOP : TARGET);
      const away = Math.min(1, Math.max(0, Math.abs(pos - act) - 0.9) * 1.6);
      pin.visible = away > 0 && mode !== "drag" && mode !== "seek";
      if (pin.visible) { at(act, R, DECK + size[act] * TIP[act] - 0.02, pin.position); pin.scale.setScalar(away); }
      moving = busy || twang > 0;

      const parked = mode === "back" || (mode === "rest" && played);
      at(parked ? r.exit : turned, R, parked ? DECK + size[r.exit] * TIP[r.exit] + 0.22 : 2.86, p).add(base);
      if (!tagAt) tagAt = p.clone();
      else if (parked && !still) tagAt.lerp(p, 1 - Math.exp(-11 * dt));
      else tagAt.copy(p);
    },
  };
}
