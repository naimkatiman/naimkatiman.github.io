// TradeClaw: a claw crane over twelve posted calls. Nothing says which ones are bad until the crane turns them over.
import * as THREE from "three";
import { sound } from "../sound.js";

// ---- the example channel: made up from one seed, then judged by the same three rules for every call
const SEED = 11, HOVER = 0.98, GRAB = 0.51, HIGH = 1.24, BIN_X = 2.5;
function channel() {
  let s = SEED;
  const rnd = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const kinds = ["edited", "edited", "nostop", "nostop", "late", "late", "won", "won", "won", "lost", "lost", "lost"];
  for (let i = kinds.length - 1; i > 0; i--) { const j = int(0, i); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
  return kinds.map((k) => {
    const posted = int(8 * 60, 20 * 60), stop = int(20, 45);
    return { won: k !== "lost", posted, entered: posted - (k === "late" ? int(9, 28) : 0), edited: k === "edited" ? posted + int(24, 95) : null, stop: k === "nostop" ? null : stop };
  });
}
const judge = (c) => (c.edited !== null ? "edited" : c.stop === null ? "nostop" : c.entered < c.posted ? "late" : null);
const say = (c) => ({ edited: `Edited ${c.edited - c.posted} min after posting.`, nostop: "Posted without a stop loss.", late: `Posted ${c.posted - c.entered} min after entry.` })[c.bad] || (c.won ? "Honest win. It stays." : "Honest loss. It stays.");

// ---- printed faces: one texture, one draw call for all twenty-four
const FACE = { won: 0, lost: 1, wonOk: 2, lostOk: 3, edited: 4, nostop: 5, late: 6, honest: 7 };
const CW = 320, CH = 200, WORD = { edited: "EDITED", nostop: "NO STOP", late: "LATE", honest: "HONEST" };
function paint(g) {
  const cell = (k, bg, fg, draw) => {
    const n = FACE[k];
    g.save(); g.translate((n % 4) * CW, (n >> 2) * CH);
    g.clearRect(0, 0, CW, CH);
    if (bg) { g.fillStyle = bg; g.beginPath(); g.roundRect(6, 6, CW - 12, CH - 12, 38); g.fill(); }
    g.strokeStyle = g.fillStyle = fg; g.lineCap = g.lineJoin = "round"; draw(); g.restore();
  };
  const line = (w, ...p) => { g.lineWidth = w; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
  const tick = () => line(42, [72, 106], [132, 164], [250, 38]), cross = () => { line(42, [92, 40], [228, 160]); line(42, [228, 40], [92, 160]); };
  cell("won", null, "#0f7a72", tick); cell("lost", null, "#d6127e", cross);
  cell("wonOk", "#0f7a72", "#fff", tick); cell("lostOk", "#d6127e", "#fff", cross);
  const under = (k, bg, fg, icon) => cell(k, bg, fg, () => {
    icon();
    g.textAlign = "center"; g.font = "900 66px Overpass, system-ui, sans-serif";
    g.fillText(WORD[k], CW / 2, 176, CW - 36);
  });
  under("edited", "#d6127e", "#fff", () => { line(13, [118, 104], [126, 76], [178, 24], [200, 46], [148, 98], [118, 104]); line(11, [162, 42], [183, 63]); });
  under("nostop", "#d6127e", "#fff", () => { line(13, [143, 20], [177, 20], [203, 46], [203, 80], [177, 106], [143, 106], [117, 80], [117, 46], [143, 20]); line(13, [131, 34], [189, 92]); });
  under("late", "#d6127e", "#fff", () => { g.lineWidth = 13; g.beginPath(); g.arc(160, 63, 42, 0, 7); g.stroke(); line(12, [160, 38], [160, 64], [180, 76]); });
  under("honest", "#13242e", "#fff", () => line(22, [122, 66], [150, 96], [202, 32]));
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = (k) => k * k * (3 - 2 * k);
const spring = (s, goal, w, z, h) => { s.v += ((goal - s.p) * w * w - 2 * z * w * s.v) * h; s.p += s.v * h; };

export function auditPlay({ m, panel }) {
  const P = m.parts, root = m.root, calls = channel();
  const $ = (s) => panel.querySelector(s), count = $("[data-count]"), word = $("[data-word]"), finding = $("[data-finding]"), all = $("[data-all]"), pads = [...panel.querySelectorAll("[data-call]")];
  const X0 = P.trolley?.userData.home.x ?? -0.83, Z0 = 0.1, TOP = 3.2, handles = [];
  let camera = null, touched = false, hand = null, aimed = null, cur = null, phase = "rest", clock = 0, rate = 1, sweep = false, awake = 2, binned = 0, todo = 12;
  const queue = [];

  // ---- cable, hub and jaws hang from one pivot on the drum, so the whole claw can swing
  const swing = new THREE.Group();
  root.add(swing);
  const hung = ["cable", "claw_hub", "jaw_a", "jaw_b", "jaw_c"].filter((k) => P[k]);
  for (const k of hung) swing.add(P[k]);
  const jaws = hung.filter((k) => k.startsWith("jaw")).map((k) => ({ part: P[k], axis: new THREE.Vector3().fromArray(P[k].userData.axisVec) }));
  const ghost = new THREE.MeshBasicMaterial({ visible: false });
  const grip = (part, w, h, d, y, z, data) => { if (!part) return; const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), ghost); o.position.set(0, y, z); Object.assign(o.userData, data); part.add(o); handles.push(o); };
  grip(P.claw_hub, 1.15, 1.5, 1.15, -0.55, 0, { claw: "claw" });
  grip(P.trolley, 1, 0.7, 1, 0.1, 0, { claw: "cart" });
  // the lens is only needed to turn a finger into a place on the tray; the renderer hands it over
  P.trolley?.children.forEach((o) => (o.onBeforeRender = (_, __, c) => (camera = c)));

  // ---- tiles
  const tiles = calls.map((c, i) => {
    const part = P["call_" + String(i).padStart(2, "0")] || new THREE.Group(), home = part.userData.home || new THREE.Vector3();
    let wide = 1;
    for (const o of part.children) {
      if (o.material?.name === "ink") o.visible = false; // the printed face replaces the blank ink marks
      else if (o.geometry) { o.geometry.computeBoundingBox(); wide = (o.geometry.boundingBox.max.x - o.geometry.boundingBox.min.x) / 0.58; }
    }
    m.anchors["call_" + i] = [home.x, home.y + 0.13, home.z];
    const o = { i, ...c, bad: judge(c), part, home, wide, mode: "tray", done: false, slot: 0, k: 1, dur: 1, wait: 0, arc: 0, fp: new THREE.Vector3(), fq: new THREE.Quaternion(), fs: 1, hop: { p: 0, v: 0 }, squash: { p: 0, v: 0 } };
    grip(part, 0.68, 0.34, 0.57, 0.08, 0, { tile: o });
    return o;
  });
  const posted = tiles.filter((t) => t.won).length;

  const art = document.createElement("canvas");
  art.width = CW * 4; art.height = CH * 2;
  const ink = art.getContext("2d"), map = new THREE.CanvasTexture(art);
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  paint(ink);
  document.fonts?.load("900 66px Overpass").then(() => { paint(ink); map.needsUpdate = true; }).catch(() => {});
  const faces = new THREE.BufferGeometry(), N = tiles.length * 2, fp = new THREE.BufferAttribute(new Float32Array(N * 12), 3), fn = new THREE.BufferAttribute(new Float32Array(N * 12), 3), fu = new THREE.BufferAttribute(new Float32Array(N * 8), 2);
  faces.setAttribute("position", fp); faces.setAttribute("normal", fn); faces.setAttribute("uv", fu);
  faces.setIndex(Array.from({ length: N }, (_, q) => [0, 1, 2, 0, 2, 3].map((v) => v + q * 4)).flat());
  const sheet = new THREE.Mesh(faces, new THREE.MeshLambertMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  sheet.frustumCulled = false; sheet.receiveShadow = true;
  root.add(sheet);
  const face = (q, k) => { const n = FACE[k], u = (n % 4) / 4, v = 1 - (n >> 2) / 2; for (let c = 0; c < 4; c++) fu.setXY(q * 4 + c, u + (c === 1 || c === 2 ? 0.25 : 0), v - (c < 2 ? 0.5 : 0)); fu.needsUpdate = true; };
  const print = (t) => { face(t.i * 2, (t.won ? "won" : "lost") + (t.done && !t.bad ? "Ok" : "")); face(t.i * 2 + 1, t.bad || "honest"); };

  // ---- the crane: a trolley with limits on push and brake, a pendulum under it
  const x = { p: 0, v: 0, to: 0 }, y = { p: HOVER, v: 0, to: HOVER, w: 11 }, open = { p: 0.7, v: 0, to: 0.7 }, lean = { p: 0, v: 0, to: 0 }, sway = { p: 0, v: 0 }, flip = { p: 0, v: 0, to: 0 }, grow = { p: 1, v: 0, to: 1 };
  const hook = new THREE.Vector3(), v = new THREE.Vector3(), w = new THREE.Vector3(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e = new THREE.Euler(), ray = new THREE.Raycaster(), m2 = new THREE.Vector2(), plane = new THREE.Plane(), hits = [];
  // rejected calls end up as cards stuck in a wastebasket, reason side out: two in front, two behind and higher, two more
  const BIN = [[-0.1, 1.12, 0.36, -1.95, -0.2, 0.14], [0.3, 1.16, 0.32, -2.05, 0, -0.16], [-0.13, 1.35, 0.2, -1.85, -0.25, -0.1], [0.28, 1.4, 0.17, -1.95, 0.05, 0.13], [-0.06, 1.58, 0.04, -1.85, -0.2, 0.17], [0.34, 1.62, 0.01, -1.8, 0.02, -0.13]];

  function move(t, mode, dur, arc = 0, wait = 0) {
    t.fp.copy(t.part.position); t.fq.copy(t.part.quaternion); t.fs = t.part.scale.x;
    t.mode = mode; t.k = 0; t.dur = dur; t.arc = arc; t.wait = wait;
  }
  function pose(t) {
    let s = 1;
    if (t.mode === "held") {
      let yaw = -0.42;
      if (camera) yaw = clamp(Math.atan2(camera.position.x - root.position.x - hook.x, camera.position.z - root.position.z - hook.z), -1.1, 1.1);
      q.setFromEuler(e.set(-2.05 * flip.p, yaw * flip.p, 0, "YXZ")).premultiply(swing.quaternion);
      s = grow.p;
      // flat, the claw holds the middle of the tile; turned over, it pinches the edge
      v.set(0, 0.15 - 0.09 * flip.p, -0.03 + 0.17 * flip.p).multiplyScalar(s).applyQuaternion(q);
      v.subVectors(hook, v);
    } else if (t.mode === "bin") {
      const b = BIN[t.slot % BIN.length];
      v.set(1.74 + b[0], b[1] + t.hop.p, Z0 + b[2]); q.setFromEuler(e.set(b[3], b[4], b[5], "YXZ")); s = 0.8;
    } else { v.copy(t.home); v.y += t.hop.p; q.identity(); }
    if (t.k < 1) {
      const k = ease(clamp(t.k, 0, 1));
      t.part.position.lerpVectors(t.fp, v, k); t.part.position.y += Math.sin(Math.PI * k) * t.arc;
      t.part.quaternion.slerpQuaternions(t.fq, q, k); s = t.fs + (s - t.fs) * k;
    } else { t.part.position.copy(v); t.part.quaternion.copy(q); }
    t.part.scale.set(s * (1 - t.squash.p * 0.35), s * (1 + t.squash.p), s * (1 - t.squash.p * 0.35));
  }
  function sync() {
    const depth = TOP - y.p, z = lean.p, L = Math.hypot(depth, z), reach = 1 + (L - 2.35) / 0.85, drop = (1 - reach) * 0.85;
    const slide = clamp(z, -0.16, 0.16); // the rope winds along the drum first, the rest is swing
    swing.quaternion.setFromEuler(e.set(-Math.atan2(z - slide, depth), 0, sway.p, "XYZ"));
    v.set(X0 + x.p, TOP, Z0);
    swing.position.set(0, 0, slide).add(v).sub(w.copy(v).applyQuaternion(swing.quaternion));
    hook.set(0, -L, 0).applyQuaternion(swing.quaternion).add(v); hook.z += slide;
    if (P.trolley) P.trolley.position.x = X0 + x.p;
    for (const k of hung) { const o = P[k]; o.position.x = o.userData.home.x + x.p; if (k !== "cable") o.position.y = o.userData.home.y + drop; }
    if (P.cable) P.cable.scale.y = reach;
    for (const j of jaws) j.part.quaternion.setFromAxisAngle(j.axis, 0.14 - 0.63 * open.p);
    const a = m.anchors.hook; a[0] = hook.x; a[1] = hook.y; a[2] = hook.z;
    for (const t of tiles) {
      pose(t);
      const o = t.part;
      for (let side = 0; side < 2; side++) {
        const n = (t.i * 2 + side) * 4, W = 0.262 * t.wide, D = 0.164, d = side ? 1 : -1;
        w.set(0, -d, 0).applyQuaternion(o.quaternion);
        for (let c = 0; c < 4; c++) {
          v.set(c === 1 || c === 2 ? W : -W, side ? -0.002 : 0.127, -0.04 + (c < 2 ? -D : D) * d).multiply(o.scale).applyQuaternion(o.quaternion).add(o.position);
          fp.setXYZ(n + c, v.x, v.y, v.z); fn.setXYZ(n + c, w.x, w.y, w.z);
        }
      }
    }
    fp.needsUpdate = fn.needsUpdate = true;
  }

  // ---- what the visitor is told
  const left = () => tiles.filter((t) => !t.done);
  function pad(t) {
    const b = pads[t.i], held = t === cur && !t.done, seen = t.done || t.seen;
    b.className = [!t.won && "lost", queue.includes(t) && "next", held && "held", t.done && (t.bad ? "out" : "kept")].filter(Boolean).join(" ");
    b.firstElementChild.firstElementChild.setAttribute("href", "#au-" + ((seen && t.bad) || (t.won ? "won" : "lost")));
    b.setAttribute("aria-label", `Call ${t.i + 1}, posted as ${t.won ? "won" : "lost"}. ${seen ? say(t) : "Not checked."}`);
  }
  function verdict() {
    todo = left().length;
    const wins = posted - tiles.filter((t) => t.done && t.bad && t.won).length, text = `${wins} of ${tiles.length}`, open = todo;
    if (count.textContent !== text) { count.textContent = text; count.classList.remove("knock"); void count.offsetWidth; count.classList.add("knock"); }
    word.textContent = open === tiles.length ? "won, as posted." : open ? `won, ${tiles.length - open} checked.` : "won honestly.";
    panel.classList.toggle("lost", wins * 2 < tiles.length);
    all.textContent = !open ? "Start again" : sweep ? "Stop" : "Check them all";
  }
  function reveal(t) { t.seen = true; finding.textContent = say(t); pad(t); }
  function settle(t) {
    t.done = true;
    if (cur === t) cur = null;
    print(t); pad(t);
    if (!left().length) { sweep = false; finding.setAttribute("aria-live", "polite"); const out = tiles.filter((o) => o.bad).length; finding.textContent = `${posted} claimed wins, ${tiles.filter((o) => !o.bad && o.won).length} real. ${out} thrown out.`; }
    verdict();
  }
  function ask(t) {
    touched = true; awake = 2;
    if (t.done || t === cur) { if (t.done) { finding.textContent = say(t); t.hop.v = 1.3; } return; }
    if (queue.includes(t)) return;
    queue.push(t); pad(t);
  }
  function again() {
    let n = 0;
    for (const t of tiles) { if (t.mode === "bin") move(t, "tray", 0.7, 1.1, n++ * 0.08); t.done = t.seen = false; print(t); pad(t); }
    binned = 0; x.to = 0; lean.to = 0; open.to = 0.7; finding.textContent = "Lift one. Look underneath."; verdict();
  }
  all.addEventListener("click", () => {
    touched = true; awake = 2;
    if (!left().length) return again();
    if (sweep) { sweep = false; const was = queue.splice(0); was.forEach(pad); finding.setAttribute("aria-live", "polite"); return verdict(); }
    sweep = true; finding.setAttribute("aria-live", "off");
    for (const t of tiles) if (!t.done && t !== cur && !queue.includes(t)) { queue.push(t); pad(t); }
    verdict();
  });
  pads.forEach((b, i) => {
    b.tabIndex = i ? -1 : 0;
    b.addEventListener("click", () => ask(tiles[i]));
    b.addEventListener("pointerenter", () => { aimed = tiles[i]; awake = 2; });
    b.addEventListener("pointerleave", () => { if (!hand) aimed = null; awake = 2; });
    b.addEventListener("focus", () => { pads.forEach((o) => (o.tabIndex = o === b ? 0 : -1)); aimed = tiles[i]; awake = 2; });
    b.addEventListener("blur", () => { if (!hand) aimed = null; awake = 2; });
    b.addEventListener("keydown", (ev) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + 6, ArrowUp: i - 6, Home: 0, End: 11 }[ev.key];
      if (to === undefined) return;
      ev.preventDefault(); ev.stopPropagation(); pads[clamp(to, 0, 11)].focus();
    });
  });

  // ---- one call: go there, drop, grab, turn it over, then the bin or the stamp
  const step = (p) => { phase = p; clock = 0; };
  const nearest = (px, pz) => { let best = null, d = 1e9; for (const t of tiles) if (!t.done && t !== cur) { const g = Math.hypot(t.home.x - px, t.home.z - pz); if (g < d) (d = g), (best = t); } return best; };
  function work(h) {
    clock += h;
    const t = cur;
    if (phase === "rest") {
      if (queue.length) { cur = queue.shift(); cur.seen = false; pad(cur); step("travel"); }
      else if (hand && hand.live) { x.to = hand.x; lean.to = hand.z; y.to = hand.y; y.w = hand.grip ? 24 : 11; open.to = 1; }
    } else if (phase === "travel") {
      x.to = t.home.x - X0; lean.to = t.home.z - Z0; y.to = HOVER; y.w = 11; open.to = 1;
      if (clock > 0.16 && Math.abs(x.to - x.p) < 0.05 && Math.abs(x.v) < 0.6) step("down");
    } else if (phase === "down") {
      y.to = GRAB - 0.02; y.w = 15;
      if (y.p < GRAB + 0.02) { open.to = 0.12; sound.tick(0.6); step("grip"); }
    } else if (phase === "grip") {
      if (clock > 0.13) { flip.p = flip.v = 0; grow.p = 1; grow.v = 0; move(t, "held", 0.12); step("up"); }
    } else if (phase === "up") {
      y.to = HIGH; y.w = 9; lean.to = 0;
      if (clock > 0.2) { flip.to = 1; grow.to = innerWidth < 900 ? 2.15 : 1.8; x.to = Math.max(x.to, 0.1); }
      if (!t.seen && flip.p > 0.6) reveal(t);
      if (clock > 0.62) step("show");
    } else if (phase === "show") {
      if (clock > (sweep ? 0.6 : 0.75)) { if (!t.bad) flip.to = 0; grow.to = t.bad ? 0.85 : 1; step(t.bad ? "haul" : "lower"); }
    } else if (phase === "haul") {
      if (clock > 0.05) x.to = BIN_X;
      y.to = 1.36; open.to = 0.12;
      if (x.p > BIN_X - 0.55) { t.slot = binned++; move(t, "bin", 0.3, 0.22); open.to = 1; y.v += 0.7; step("toss"); }
    } else if (phase === "toss") {
      if (clock > 0.3) { for (const o of tiles) if (o.mode === "bin") o.hop.v = o === t ? 0.4 : 0.8; sound.thud(); settle(t); step("home"); }
    } else if (phase === "lower") {
      x.to = t.home.x - X0; lean.to = t.home.z - Z0;
      if (flip.p < 0.2) { y.to = GRAB; y.w = 12; }
      if (y.p < GRAB + 0.03 && Math.abs(x.to - x.p) < 0.05) { move(t, "tray", 0.1); open.to = 0.8; step("loose"); }
    } else if (phase === "loose") {
      if (clock > 0.1) { y.to = 1.05; y.w = 14; if (clock > 0.2) open.to = 0; }
      if (clock > 0.38) step("slam");
    } else if (phase === "slam") {
      y.to = 0.3; y.w = 17; // a closed claw makes a good rubber stamp
      if (y.p < 0.56) {
        y.p = 0.56; y.v = 1.6; t.squash.v = -7;
        for (const o of tiles) if (o !== t && o.mode === "tray") o.hop.v = 1.15 / (1 + 2.2 * Math.hypot(o.home.x - t.home.x, o.home.z - t.home.z));
        sound.tick(0.1); settle(t); y.to = HOVER; y.w = 10; step("home");
      }
    } else if (phase === "home" && clock > 0.12) {
      y.to = HOVER; y.w = 9; lean.to = 0; open.to = 0.7;
      const n = !queue.length && nearest(X0 + Math.min(x.p, 1.4), Z0);
      if (n) x.to = n.home.x - X0; else if (!queue.length) { x.to = 0; open.to = 0; }
      step("rest");
    }
  }
  let live = 0;
  const hookX = () => x.p + (TOP - y.p) * Math.sin(sway.p);
  function physics(h) {
    // the trolley pushes hard and brakes hard: the claw keeps going for a moment
    const held = phase === "rest" && hand?.live && hand.grip, top = held ? 12 : phase === "haul" ? 5.6 : 4.4, push = held ? 90 : 15;
    const gap = x.to - x.p, goal = Math.sign(gap) * Math.min(top, Math.sqrt(push * 1.07 * Math.abs(gap)), 14 * Math.abs(gap)), dv = clamp(goal - x.v, -push * h, push * h);
    x.v += dv; x.p += x.v * h;
    if (held === "claw") {
      // the hand has the claw itself: it stays under the finger, the cable leans, the trolley runs after it
      const to = Math.asin(clamp((hand.x - x.p) / (TOP - y.p), -0.52, 0.52)), k = 1 - Math.exp(-90 * h), was = sway.p;
      sway.p += (to - sway.p) * k; sway.v += (clamp((sway.p - was) / h, -2.2, 2.2) - sway.v) * 0.2;
      lean.p += (lean.to - lean.p) * k; lean.v = 0;
    } else {
      const calm = phase === "down" || phase === "grip" || phase === "slam" ? 0.9 : 0.28;
      sway.v += (-24 * sway.p - 2 * calm * 4.9 * sway.v - dv / h / 6.5) * h; sway.p = clamp(sway.p + sway.v * h, -0.55, 0.55);
      spring(lean, lean.to, 9, 0.55, h);
    }
    if (!touched) sway.p = sway.v = 0; // the idle routine may take over at any moment
    spring(y, y.to, y.w, 0.85, h); spring(open, open.to, 22, 0.6, h);
    spring(flip, flip.to, 13, 0.62, h); spring(grow, grow.to, 13, 0.8, h);
    if (!cur) flip.to = 0;
    live = Math.abs(gap) + Math.abs(x.v) + Math.abs(sway.p) + Math.abs(sway.v) + Math.abs(y.v) + Math.abs(y.to - y.p) + Math.abs(lean.v) + Math.abs(open.v);
    for (const t of tiles) {
      const up = t.mode === "tray" && !t.done && (t === aimed || queue.includes(t)) ? 0.13 : 0;
      spring(t.hop, up, 17, 0.38, h); spring(t.squash, 0, 24, 0.3, h);
      if (t.mode !== "held" && t.hop.p < 0) { t.hop.p = 0; t.hop.v *= -0.35; }
      if (t.wait > 0) t.wait -= h; else if (t.k < 1) t.k = Math.min(1, t.k + h / t.dur);
      live += Math.abs(t.hop.v) + Math.abs(up - t.hop.p) + Math.abs(t.squash.v) + (t.k < 1 ? 1 : 0);
    }
  }
  // the finger as a line into the scene, and where that line meets a flat (y) or an upright (z) plane, in station units
  const flat = new THREE.Vector3(0, 1, 0), upright = new THREE.Vector3(0, 0, 1), at = new THREE.Vector3();
  function look(ev) {
    if (!camera) return false;
    const b = document.getElementById("world").getBoundingClientRect();
    ray.setFromCamera(m2.set(((ev.clientX - b.left) / b.width) * 2 - 1, 1 - ((ev.clientY - b.top) / b.height) * 2), camera);
    return true;
  }
  const meet = (normal, d) => { plane.normal.copy(normal); plane.constant = -d - normal.dot(root.position); return ray.ray.intersectPlane(plane, at) && at.sub(root.position); };
  const under = () => { hits.length = 0; ray.intersectObjects(handles, false, hits); for (const c of hits) if (c.object.userData.tile) return c.object.userData.tile; return null; };

  tiles.forEach((t) => { print(t); pad(t); });
  verdict();
  sync();
  m.anchors.claw = [X0, 3.3, Z0]; // above the winch, so the words never cover the thing to grab
  return {
    handles, hint: "claw", hintText: "Drag the claw",
    get touched() { return touched; },
    get busy() { return awake > 0; },
    grab(o, ev) {
      const tile = o.userData.tile, on = look(ev);
      // a tap that lands on the claw means the call you can see behind it
      let seen = tile || (on ? under() : null);
      if (seen?.done) seen = tile;
      // hold it where it was touched: same height, same offset
      let high = 0.5, dx = 0, dz = 0;
      if (!tile && on) {
        hits.length = 0; ray.intersectObject(o, false, hits);
        if (hits.length) { at.copy(hits[0].point).sub(root.position); high = at.y; dx = (o.userData.claw === "claw" ? hookX() : x.p) + X0 - at.x; dz = lean.p + Z0 - at.z; }
      }
      touched = true; awake = 2;
      const me = (hand = { x: x.p, y: HOVER, z: lean.p, live: false, grip: o.userData.claw });
      aimed = tile && !tile.done ? tile : nearest(X0 + x.p, Z0 + lean.p);
      const end = (e2, moved) => {
        if (hand !== me) return;
        const t = seen && !moved ? seen : aimed;
        hand = aimed = null; awake = 2;
        removeEventListener("pointerup", lost); removeEventListener("pointercancel", lost);
        if (e2?.type !== "pointercancel" && t) ask(t);
      };
      // a second finger makes the page forget the first one; the claw still has to be let go
      const lost = (e2) => { if (e2.pointerId === ev.pointerId) end(e2, me.live); };
      addEventListener("pointerup", lost); addEventListener("pointercancel", lost);
      return {
        move(px, py, e2) {
          if (e2.pointerId !== ev.pointerId || (Math.hypot(px, py) <= 6 && !me.live) || !look(e2) || !meet(flat, high)) return;
          awake = 2;
          if (!me.live) {
            me.live = true;
            // taking the claw while it is still on its way to a call takes it off that job
            if (me.grip && !sweep && cur && phase === "travel") { const was = cur; cur = null; pad(was); step("rest"); }
          }
          const far = at.z + dz - Z0;
          me.z = clamp(far, -0.66, 0.62);
          const t = me.grip && Math.abs(far - me.z) > 0.4 ? under() : null; // the finger has left the claw and points at a call
          if (t && !t.done) me.z = t.home.z - Z0;
          if (meet(upright, me.z + Z0 - dz)) { me.x = clamp(at.x + dx - X0, -0.85, 1.6); me.y = me.grip ? HOVER + clamp(at.y - high, -0.26, 0.16) : HOVER; }
          aimed = t && !t.done && t !== cur ? t : nearest(X0 + me.x, Z0 + me.z);
        },
        end,
      };
    },
    enter() { awake = 2; if (!touched) { x.p = clamp((P.trolley?.position.x ?? X0) - X0, -0.7, 1.4); y.p = 0.85 * (2 - (P.cable?.scale.y ?? 1)); x.to = x.v = y.v = 0; } },
    tick(dt, t, still) {
      if (still) {
        if (awake <= 0) return;
        awake--;
        while (cur || queue.length) { const c = cur || queue.shift(); cur = c; reveal(c); if (c.bad) { c.slot = binned++; c.mode = "bin"; } else c.mode = "tray"; settle(c); x.p = c.home.x - X0; }
        for (const c of tiles) { c.k = 1; c.wait = 0; c.squash.p = 0; c.hop.p = !c.done && c === aimed && c.mode === "tray" ? 0.13 : 0; }
        if (hand?.live) { x.p = hand.x; lean.p = hand.z; } else lean.p = 0;
        x.to = x.p; y.p = HOVER; open.p = 0.7; sway.p = 0; phase = "rest";
        return sync();
      }
      if (awake <= 0 && !cur && !queue.length && !hand) return;
      // one call takes its time; a queue makes the operator hurry, a full sweep more with every call
      const want = sweep ? 3 + 2.4 * (1 - todo / tiles.length) : hand && cur ? 2.6 : queue.length ? 1.9 : 1;
      rate += (want - rate) * (1 - Math.exp(-4 * dt));
      let time = dt * rate;
      live = 0;
      while (time > 1e-5) { const h = Math.min(time, 1 / 120); work(h); physics(h); time -= h; }
      sync();
      if (cur || queue.length || hand || live > 0.02) awake = 2; else awake--;
    },
  };
}
