// Mini Hedge Fund: call the race, then start it. Two cabs carry two accounts, and nobody knows the winner until day 250.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { rig } from "../stations.js";
import { sound } from "../sound.js";

// ---- the money. A driftless random walk has no edge to find, so neither cab is favoured by the prices, only charged by the fee.
export const DAYS = 250, WINDOW = 20, FEE = 0.001, VOL = 0.014, START = 100;
function random(a) {
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function prices(seed) {
  const r = random(seed), p = new Float64Array(WINDOW + DAYS); // the first days only warm up the average
  p[0] = 100;
  for (let i = 1; i < p.length; i++) p[i] = p[i - 1] * Math.exp(VOL * Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()) - VOL * VOL / 2);
  return p;
}
// Strategy: at each close, own the asset if the close is above its own 20-day average, otherwise sit in cash.
// Holding: buy on day 0. Both pay the same fee on every buy and sell, and both sell everything at the last close.
export function race(p) {
  const strategy = new Float64Array(DAYS), hold = new Float64Array(DAYS), inside = new Uint8Array(DAYS);
  let cash = START, units = 0, trades = 0, sum = 0;
  for (let i = 0; i < WINDOW - 1; i++) sum += p[i];
  const held = (START * (1 - FEE)) / p[WINDOW - 1];
  for (let d = 0; d < DAYS; d++) {
    const i = d + WINDOW - 1, close = p[i], last = d === DAYS - 1;
    sum += close;
    const buy = !last && close > sum / WINDOW;
    sum -= p[i - WINDOW + 1];
    if (buy && !units) (units = (cash * (1 - FEE)) / close), (cash = 0), trades++;
    else if (!buy && units) (cash = units * close * (1 - FEE)), (units = 0), trades++;
    strategy[d] = cash + units * close;
    hold[d] = held * close * (last ? 1 - FEE : 1);
    inside[d] = units ? 1 : 0;
  }
  return { strategy, hold, inside, trades };
}

// ---- the scale. One rule for both cabs: $5 a tick, $100 at the brass mark, stops at the ends of the shaft.
const LOW = 0.4, HIGH = 3, TICK = 0.13, HOME = LOW + 10 * TICK;
export const height = (usd) => Math.min(HIGH, Math.max(LOW, HOME + ((usd - START) / 5) * TICK));

const NAMES = { strategy: "Strategy", hold: "Holding" }, KEYS = ["strategy", "hold"];
const YELLOW = "#ffc53d", BRASS = "#c8923f", INK = "#22333c", STEEL = "#aab6bd";

// ---- small geometry helpers
function paint(g, color, light = 1) {
  const c = new THREE.Color(color).multiplyScalar(light), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(a, i * 3);
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  g.deleteAttribute("uv");
  return g.index ? g.toNonIndexed() : g;
}
const box = (w, h, d, x, y, z, color) => paint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), color);
const rod = (r0, r1, h, x, y, z, color) => paint(new THREE.CylinderGeometry(r1, r0, h, 12).translate(x, y, z), color);
// Lifts the triangles inside a box out of a baked mesh, so a figure or a bell can move on its own.
function cut(meshes, inside, keep = () => false) {
  const out = [], a = new THREE.Vector3();
  for (const m of meshes) {
    const g = m.geometry, P = g.attributes.position, N = g.attributes.normal, stay = [], pos = [], nor = [], col = [], n = g.index ? g.index.count : P.count;
    for (let t = 0; t < n; t += 3) {
      const v = [0, 1, 2].map((k) => (g.index ? g.index.getX(t + k) : t + k));
      a.set(0, 0, 0);
      for (const i of v) a.x += P.getX(i) / 3, a.y += P.getY(i) / 3, a.z += P.getZ(i) / 3;
      if (!inside.containsPoint(a) || keep(a, m)) { stay.push(...v); continue; }
      for (const i of v) pos.push(P.getX(i), P.getY(i), P.getZ(i)), nor.push(N.getX(i), N.getY(i), N.getZ(i)), col.push(m.material.color.r, m.material.color.g, m.material.color.b);
    }
    if (!pos.length) continue;
    if (stay.length) g.setIndex(stay); else m.removeFromParent();
    const h = new THREE.BufferGeometry();
    for (const [k, d] of [["position", pos], ["normal", nor], ["color", col]]) h.setAttribute(k, new THREE.Float32BufferAttribute(d, 3));
    out.push(h);
  }
  return out.length ? mergeGeometries(out) : null;
}
const spring = (x = 0) => ({ x, v: 0 });
function pull(s, to, k, zeta, dt) { // a damped spring, in steps small enough to stay stable on a slow frame
  const n = Math.ceil(dt / 0.012), h = dt / n, c = 2 * zeta * Math.sqrt(k);
  for (let i = 0; i < n; i++) (s.v += ((to - s.x) * k - s.v * c) * h), (s.x += s.v * h);
}
const calm = (s, to) => Math.abs(s.x - to) < 0.0015 && Math.abs(s.v) < 0.01;

export function testPlay({ m, panel }) {
  const $ = (q) => panel.querySelector(q);
  const verdict = $("[data-verdict]"), big = $("[data-big]"), word = $("[data-word]"), go = $("[data-go]"), tally = $("[data-tally]"), eg = $("[data-eg]"), block = $(".play");
  const buttons = {}, vals = {};
  for (const k of KEYS) { buttons[k] = $(`[data-cab=${k}]`); vals[k] = buttons[k].querySelector("[data-val]"); }

  // phase: call (waiting for a bet), reset (cabs glide back to $100), race, done
  let phase = "call", bet = null, run = null, clock = 0, span = 7, day = 0, winner = null, right = false, raced = false, since = 9, stir = true, fresh = false;
  const cabs = { strategy: spring(HOME), hold: spring(HOME) }, shown = { strategy: START, hold: START }, hand = { strategy: 0, hold: 0 };

  // ---- parts of the machine this toy adds or sets free
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.08, side: THREE.DoubleSide });
  const solid = (g, parent) => { const o = new THREE.Mesh(g, mat); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
  const hitbox = (parent, w, h, d, x, y, z, key) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ visible: false })); o.position.set(x, y, z); o.userData.key = key; parent.add(o); return o; };
  const people = {}, flags = {}, handles = [];
  for (const k of KEYS) {
    const lift = m.parts["lift_" + k];
    if (!lift) continue;
    const c = lift.userData.home.x, left = k === "strategy";
    // the passenger steps out of the baked cab; the suitcase of the one who just waits stays where it is
    const g = cut(lift.children.filter((o) => ["ink", "paper", "wood", "brass"].includes(o.material.name)), new THREE.Box3(new THREE.Vector3(c - 0.31, 0.0655, -0.15), new THREE.Vector3(c + 0.12, 0.47, 0.3)), (p, o) => !left && o.material.name === "wood" && p.y < 0.17);
    if (g) {
      const foot = left ? 0.066 : 0.166, body = new THREE.Group();
      body.position.set(-0.17, foot, 0.1);
      solid(g.translate(-(c - 0.17), -foot, -0.1), body);
      lift.add(body);
      people[k] = { body, foot, yaw: spring(), hop: 9 };
    }
    // your pennant, planted on the front edge of the roof
    const pole = new THREE.Group(), cloth = new THREE.PlaneGeometry(0.5, 0.31, 6, 1);
    cloth.translate(0.25, 0, 0);
    const q = cloth.attributes.position;
    for (let i = 0; i < q.count; i++) q.setY(i, q.getY(i) * (1 - (q.getX(i) / 0.5) * 0.86) + 0.45);
    for (let i = 0; i < q.count; i++) cloth.attributes.normal.setXYZ(i, -0.37, 0.74, 0.56); // thin cloth lets the sun through, so shade it as if it faced the sky
    const parts = [paint(cloth, YELLOW, 1.15), rod(0.017, 0.014, 0.62, 0, 0.31, 0, INK), paint(new THREE.SphereGeometry(0.032, 10, 8).translate(0, 0.63, 0), BRASS)];
    const mesh = solid(mergeGeometries(parts), pole);
    mesh.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
    pole.position.set(left ? -0.3 : 0.02, 0.46, 0.4);
    pole.scale.setScalar(0);
    pole.visible = false;
    lift.add(pole);
    flags[k] = { pole, mesh, n: parts[0].attributes.position.count, rest: mesh.geometry.attributes.position.array.slice(), size: spring(), limp: spring() };
    m.anchors["cab_" + k] = [c, HOME + 0.3, 0.4];
    handles.push(hitbox(lift, 1.02, 0.95, 1, 0, 0.32, 0.05, k));
  }

  // the bell, cut out of the baked brass and hung a little larger from its own bracket
  let bell = null;
  const swing = { x: 0, v: 0 };
  {
    const g = cut(m.root.children.filter((o) => o.isMesh && o.material.name === "brass"), new THREE.Box3(new THREE.Vector3(-0.9, 3.17, 0.42), new THREE.Vector3(-0.7, 3.42, 0.62)));
    if (g) {
      bell = new THREE.Group();
      bell.position.set(-0.8, 3.52, 0.63);
      g.translate(0.8, -3.4, -0.52).scale(1.75, 1.75, 1.75);
      solid(mergeGeometries([g, paint(new THREE.SphereGeometry(0.042, 10, 8).translate(0, -0.385, 0), INK)]), bell);
      m.root.add(bell);
    }
  }

  // the start lever on the deck, the brass $100 mark on the scale and the arm the bell hangs from
  // it stands beside the magenta shaft, never in front of it, so it cannot hide a cab that is losing
  const LX = -1.96, LZ = 1, GRIP = 0.9, DECK = 0.4, REST = -0.38, THROW = 1.16;
  solid(mergeGeometries([
    box(0.26, 0.07, 0.46, LX, DECK + 0.035, LZ, INK), box(0.05, 0.15, 0.36, LX - 0.09, DECK + 0.14, LZ, BRASS), box(0.05, 0.15, 0.36, LX + 0.09, DECK + 0.14, LZ, BRASS),
    box(0.25, 0.045, 0.03, -0.8, HOME + 0.05, 0.468, BRASS), box(0.05, 0.05, 0.24, -0.8, 3.53, 0.55, INK),
  ]), m.root);
  const lever = new THREE.Group();
  lever.position.set(LX, DECK + 0.12, LZ);
  cut(m.root.children.filter((o) => o.isMesh && o.material.name === "wood"), new THREE.Box3(new THREE.Vector3(-2.04, 0.405, 0.5), new THREE.Vector3(-1.92, 0.76, 1.24))); // the short handrail makes room for it
  let view = null, tall = 1;
  solid(mergeGeometries([rod(0.036, 0.028, 0.86, 0, 0.42, 0, STEEL), rod(0.05, 0.05, 0.05, 0, 0.72, 0, BRASS), paint(new THREE.SphereGeometry(0.115, 18, 12).translate(0, GRIP, 0), YELLOW)]), lever).onBeforeRender = (r, s, c) => { view = c; tall = r.domElement.clientHeight; };
  m.root.add(lever);
  handles.push(hitbox(lever, 0.6, 1.2, 0.66, -0.08, 0.56, 0, "lever"));
  const arm = spring(), held = { on: false, to: 0 };
  // Where the ball is on the screen at each point of its throw, so it can stay under the finger at any zoom or angle.
  const PATH = new Float32Array(25), ball = new THREE.Vector3();
  function path() {
    if (!view) return false;
    for (let i = 0; i < 25; i++) {
      const a = REST + THROW * i / 24;
      ball.set(LX, lever.position.y + GRIP * Math.cos(a), LZ + GRIP * Math.sin(a)).applyMatrix4(m.root.matrixWorld).project(view);
      PATH[i] = ((1 - ball.y) / 2) * tall;
    }
    return PATH[24] - PATH[0] > 24; // seen from straight above there is no way down to follow
  }
  function follow(from, dy) {
    if (!path()) return from + dy / 60;
    const f = Math.min(23.999, Math.max(0, from * 24)), k = Math.floor(f), y = PATH[k] + (PATH[k + 1] - PATH[k]) * (f - k) + dy;
    for (let i = 0; i < 24; i++) if (y < PATH[i + 1]) return Math.max(0, i + (y - PATH[i]) / (PATH[i + 1] - PATH[i])) / 24;
    return 1;
  }
  m.anchors.call = [-0.8, 0.62, 0.6]; // under the two cabs, clear of the bell
  m.anchors.grip = [LX, lever.position.y + GRIP * Math.cos(REST), LZ + GRIP * Math.sin(REST)];
  m.anchors.start = [LX, DECK + 1.02, LZ - 0.33];
  m.anchors.pull = [innerWidth < 900 ? -0.62 : -1, innerWidth < 900 ? 0.52 : 0.68, 0.66]; // the hint sits beside the ball, clear of the lever, the cabs and the phone panel

  // ---- the panel
  // every race of this visit, as one letter each. It outlives a reload, because one race proves nothing.
  const LOG = "lab-race-tally", dots = document.createElement("span"), count = document.createElement("span");
  let log = "";
  try { log = (sessionStorage.getItem(LOG) || "").replace(/[^sht]/g, ""); } catch (_) { /* storage can be off; the tally then lasts as long as the page */ }
  dots.className = "dots"; dots.setAttribute("aria-hidden", "true"); count.className = "count";
  tally.append(dots, count);
  function score() {
    if (!log) return;
    dots.replaceChildren(...[...log.slice(-60)].map((c) => { const i = document.createElement("i"); i.className = c; return i; }));
    dots.classList.toggle("many", log.length > 13);
    count.textContent = `Strategy won ${log.split("s").length - 1} of ${log.length}`;
  }
  const RULE = eg.textContent;
  const usd = (n) => "$" + Math.round(n);
  const text = (e, s) => { if (e.textContent !== s) e.textContent = s; };
  function say(b, w, tone) { verdict.className = "big " + tone; text(big, b); text(word, w); }
  function paintPanel() {
    stir = true;
    for (const k of KEYS) { buttons[k].setAttribute("aria-pressed", String(bet === k)); buttons[k].setAttribute("aria-disabled", String(phase === "race" || phase === "reset")); }
    values();
    // the rule is on show before and during every race; at the finish the score takes its place
    tally.classList.toggle("quiet", phase !== "done");
    text(eg, phase === "done" ? "Example: random prices, 0.1% fees." : RULE);
    verdict.setAttribute("aria-busy", String(phase === "race" || phase === "reset"));
    block.classList.toggle("racing", phase === "race" || phase === "reset");
    go.classList.toggle("wait", !bet);
    text(go, phase === "race" || phase === "reset" ? "Skip" : phase === "done" ? "Run it again" : "Start");
  }
  const said = { strategy: -1, hold: -1, day: -1 }; // text is only built when a number really changes
  function values() { for (const k of KEYS) { const n = Math.round(shown[k]); if (said[k] !== n) text(vals[k], usd((said[k] = n))); } }

  // ---- what you can do
  function call(k) {
    if (phase === "race" || phase === "reset") return;
    if (phase === "done") { phase = "call"; winner = null; shown.strategy = shown.hold = START; }
    bet = k; sound.tick(k === "hold" ? 0.3 : 0.7);
    if (people[k]) people[k].hop = 0;
    say(NAMES[k], "is your call.", k);
    paintPanel();
  }
  function start() {
    if (phase === "race" || phase === "reset") return false;
    if (!bet) {
      say("Call it first.", "", "ask");
      for (const k of KEYS) { cabs[k].v += 1.1; if (people[k]) people[k].hop = 0; }
      return false;
    }
    const seed = globalThis.crypto.getRandomValues(new Uint32Array(1))[0];
    panel.dataset.seed = seed; // anyone can replay the race from its seed
    run = race(prices(seed));
    raced = true; winner = null; day = 0; clock = 0; since = 0;
    span = log ? 5 : 7;
    shown.strategy = shown.hold = START;
    phase = "reset"; said.day = -1; sound.thud();
    say("Day 0", "of " + DAYS, "");
    paintPanel();
    return true;
  }
  function finish() {
    phase = "done"; since = 0;
    const s = run.strategy[DAYS - 1], h = run.hold[DAYS - 1], fine = Math.abs(s - h) < 1, unit = fine ? 100 : 1; // a photo finish is shown in cents, or rounding would invent a dollar
    const gap = Math.abs(Math.round(s * unit) - Math.round(h * unit)) / unit, money = (n) => "$" + (fine ? n.toFixed(2) : n);
    shown.strategy = s; shown.hold = h;
    winner = s === h ? null : s > h ? "strategy" : "hold";
    right = winner === bet;
    log += winner ? winner[0] : "t";
    try { sessionStorage.setItem(LOG, log); } catch (_) { /* see above */ }
    score();
    say(winner ? NAMES[winner] : "A tie", winner ? `won by ${gap ? money(gap) : "a hair"}.\n${right ? "You called it." : "You missed it."}` : "", winner || "");
    swing.v = right ? 11 : 7.5; sound.bell();
    for (const k of KEYS) if (people[k]) people[k].hop = k === winner ? 0 : 9;
    paintPanel();
    if (fine) for (const k of KEYS) text(vals[k], money(shown[k])), (said[k] = -1);
  }
  for (const k of KEYS) buttons[k].addEventListener("click", () => call(k));
  let pressed = 0; // real time, not frame time: a slow device must not swallow an honest press
  go.addEventListener("click", (e) => { if (e.timeStamp - pressed < 350) return; pressed = e.timeStamp; if (phase === "race" || phase === "reset") finish(); else start(); }); // a double click must not skip the race
  score();
  paintPanel();

  return {
    handles, hintText: "Tap a cab", hint: "call",
    get touched() { return raced; },
    get used() { return raced || !!bet; },
    get busy() { return fresh; }, // in motion the island already redraws shadows every other frame, and that is enough for a lift; standing still it needs telling
    grab(o) {
      const k = o.userData.key;
      if (phase === "race" || phase === "reset") return null; // the race is not yours to push
      if (k === "lever") {
        const from = Math.min(1, Math.max(0, arm.x));
        let fired = false;
        held.on = true; held.to = from;
        const fire = () => { fired = true; held.on = false; if (!start()) arm.v = -6; };
        return {
          move(dx, dy) { if (fired) return; stir = true; held.to = Math.min(1, follow(from, dy)); if (!bet) held.to *= 0.35; if (held.to > (bet ? 0.88 : 0.26)) fire(); }, // with no call made it is stiff, then kicks back
          end(e, moved) { if (!fired && !moved && e.type === "pointerup") fire(); else if (!fired && moved && !bet && held.to > 0.1) fire(); held.on = false; stir = true; },
        };
      }
      stir = true;
      hand[k] = -0.07; // the cab gives under your finger
      return {
        move(dx, dy) { stir = true; hand[k] = -0.07 + Math.tanh(-dy / 130) * 0.32; },
        end(e) { stir = true; hand[k] = 0; if (e.type === "pointerup") call(k); },
      };
    },
    enter() {
      // coming back from the idle show: glide from wherever the cabs were left
      if (!raced) for (const k of KEYS) { const p = m.parts["lift_" + k]; if (p) (cabs[k].x = p.position.y - p.userData.home.y), (cabs[k].v = 0); }
      stir = true;
    },
    tick(dt, t, still) {
      since += dt;
      if (still && (phase === "reset" || phase === "race")) finish();
      if (phase === "reset" && since > 0.35 && Math.abs(cabs.strategy.x - HOME) < 0.02 && Math.abs(cabs.hold.x - HOME) < 0.02) phase = "race";
      if (phase === "race") {
        clock = Math.min(1, clock + dt / span);
        day = (DAYS - 1) * (1 - Math.pow(1 - clock, 1.7)); // the last weeks take their time
        const i = Math.min(DAYS - 2, Math.floor(day)), f = day - i;
        for (const k of KEYS) shown[k] = run[k][i] + (run[k][i + 1] - run[k][i]) * f;
        if (clock >= 1) finish();
        else { const n = Math.floor(day) + 1; values(); if (said.day !== n) text(big, "Day " + (said.day = n)); }
      }
      const live = phase === "race";

      // cabs: a heavy box on a rope, tighter while it is carrying a price
      for (const k of KEYS) {
        const s = cabs[k], to = height(shown[k]) + hand[k];
        if (still) (s.x = to), (s.v = 0);
        else if (!calm(s, to)) pull(s, to, live ? 420 : 130, live ? 0.85 : 0.5, dt);
        else (s.x = to), (s.v = 0);
        if (s.x > HIGH + 0.03) (s.x = HIGH + 0.03), (s.v *= -0.3);
        if (s.x < LOW - 0.03) (s.x = LOW - 0.03), (s.v *= -0.3);
      }
      rig.test(m, cabs.strategy.x, cabs.hold.x);

      // passengers: the strategist turns away while in cash, whoever wins jumps
      for (const k of KEYS) {
        const p = people[k];
        if (!p) continue;
        const away = live && k === "strategy" && !run.inside[Math.floor(day)] ? 2.2 : 0;
        if (still) (p.yaw.x = 0), (p.hop = 9);
        else if (!calm(p.yaw, away)) pull(p.yaw, away, 90, 0.7, dt);
        p.hop += dt;
        const long = phase === "done" ? 2.1 : 0.42, h = p.hop < long ? Math.abs(Math.sin((p.hop / 0.42) * Math.PI)) : 0;
        p.body.position.y = p.foot + h * 0.065;
        p.body.rotation.set(0, p.yaw.x + (still ? 0 : k === "strategy" ? Math.sin(t * 0.7) * 0.25 : 0), h * 0.22 * (Math.floor(p.hop / 0.42) % 2 ? -1 : 1));
        p.body.rotation.x = phase === "done" && winner && k !== winner ? 0.2 : 0; // the other one looks at his shoes
      }

      // pennant: stands up for your call, dances when you were right, hangs limp from its pole when you were not
      for (const k of KEYS) {
        const f = flags[k];
        if (!f) continue;
        const size = bet === k ? 1 : 0, limp = phase === "done" && winner && !right ? 1 : 0;
        if (still) (f.size.x = size), (f.limp.x = limp), (f.size.v = f.limp.v = 0);
        else {
          if (!calm(f.size, size)) pull(f.size, size, 210, size ? 0.42 : 1, dt);
          if (!calm(f.limp, limp)) pull(f.limp, limp, 45, 0.45, dt);
        }
        f.pole.visible = f.size.x > 0.01;
        if (!f.pole.visible) continue;
        f.pole.scale.setScalar(Math.max(0.01, f.size.x));
        const joy = phase === "done" && right && !still ? Math.max(0, 1 - since / 2.6) : 0;
        f.pole.rotation.set(0.5, 0, joy ? Math.sin(since * 15) * 0.55 * joy : 0);
        const a = f.mesh.geometry.attributes.position, r = f.rest, L = f.limp.x;
        for (let i = 0; i < f.n; i++) {
          const x = r[i * 3], wave = still ? Math.sin(x * 14) * 0.03 : Math.sin(x * 14 - t * 7) * x * 0.13;
          a.array[i * 3] = x * (1 - 0.74 * L);
          a.array[i * 3 + 1] = r[i * 3 + 1] - x * 0.62 * L;
          a.array[i * 3 + 2] = wave * (1 - L) + Math.sin(x * 22) * 0.045 * L;
        }
        a.needsUpdate = true;
      }

      // lever: stays down while the race is on, springs back when the machine is ready again
      const down = phase === "race" || phase === "reset" ? 1 : held.on ? held.to : 0;
      if (still) (arm.x = down), (arm.v = 0);
      else if (!calm(arm, down)) pull(arm, down, held.on ? 3600 : 170, held.on ? 1 : 0.42, dt);
      lever.rotation.x = REST + THROW * Math.min(1.06, arm.x);

      // bell: a pendulum that somebody hit
      if (bell) {
        if (still) swing.x = swing.v = 0;
        else if (Math.abs(swing.x) > 0.002 || Math.abs(swing.v) > 0.02) pull(swing, 0, 130, 0.055, dt);
        bell.rotation.z = swing.x;
      }
      if (!raced) { this.hint = bet ? "pull" : "call"; this.hintText = bet ? "Pull to start" : "Tap a cab"; }
      fresh = still && stir;
      stir = false;
    },
  };
}
