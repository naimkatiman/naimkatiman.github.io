import * as THREE from "three";
import "./shade.js";
import { RAIL_Y, STATIONS, curve, ground, length, samples, stops } from "./field.js";
import { buildLand, sampleGrid } from "./terrain.js";
import { buildSea } from "./sea.js";
import { makeBoats } from "./boats.js";
import { buildRailway } from "./railway.js";
import { buildScenery } from "./scenery.js";
import { model, pieces, props } from "./models.js";
import { idle } from "./stations.js";
import { lampGround, lampSpots, makeDaylight } from "./daylight.js";
import { makeRise } from "./rise.js";
import { sound } from "./sound.js";
import { makeCoins } from "./coins.js";
import { makeLens } from "./lens.js";
import { makeBooth } from "./booth.js";
import { air, dressLand, under as clouded } from "./ground.js";
import { FEES, barrelSpot, makeLife } from "./life.js";
import { makeTicket } from "./ticket.js";
import { PLACE, makeFinale } from "./finale.js";
import { PLAYS } from "./play/index.js";

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $(".stage"), canvas = $("#world"), still = matchMedia("(prefers-reduced-motion: reduce)");
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

let renderer;
// a line too slow for the island still gets the five tools as a plain list
setTimeout(() => document.documentElement.classList.contains("live") || document.documentElement.classList.remove("soon"), 15000);
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
} catch (_) {
  document.documentElement.classList.remove("soon"); // no WebGL: the page is the plain list again
}
if (renderer) start().catch((e) => { console.error(e); document.documentElement.classList.remove("live", "soon"); });

async function start() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 1, 400);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.NoToneMapping;
  const lens = makeLens(renderer, cam), far = new THREE.Color("#1f8fb6");
  scene.background = far;
  scene.fog = new THREE.Fog(far, 95, 210);
  const hemi = new THREE.HemisphereLight("#eaf7ff", "#c9a274", 1.55);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight("#fff0cf", 2.7);
  sun.position.set(-26, 34, 20);
  sun.castShadow = true;
  const small = Math.min(innerWidth, innerHeight) < 600;
  sun.shadow.mapSize.setScalar(small ? 2048 : 3072);
  Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 26, bottom: -26, near: 5, far: 95 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.035;
  sun.shadow.radius = 4;
  scene.add(sun);

  const grid = sampleGrid(), land = buildLand(grid), { sea, uniforms: water, depth, ripple } = buildSea(grid);
  sea.position.y = 0.02;
  sea.renderOrder = 2;
  scene.add(land, sea);

  const [all, tram, ...st] = await Promise.all([props(), model("tram"), ...STATIONS.map((s) => model(s.id))]);
  const flat = (k) => pieces(all, k)[0];
  const rail = buildRailway({ bridge_arch: flat("bridge_arch") });
  scene.add(rail);
  const scenery = buildScenery(all);
  scene.add(scenery.group);
  const hit = [];
  st.forEach((m, i) => {
    m.root.position.set(STATIONS[i].x, RAIL_Y, STATIONS[i].z);
    m.root.traverse((o) => (o.userData.stop = i));
    scene.add(m.root);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.1, 4.4, 12), new THREE.MeshBasicMaterial({ visible: false }));
    h.position.set(STATIONS[i].x, RAIL_Y + 2.1, STATIONS[i].z);
    h.userData.stop = i;
    scene.add(h);
    hit.push(h);
  });
  scene.add(tram.root);

  const life = makeLife({ scene, scenery, sound, still, caught: (i, quiet) => fee(i, quiet) });
  const fleet = makeBoats({ boats: scenery.boats, depth, ripple, still });

  // ---- day and night
  const lampMaterials = new Set();
  scene.traverse((o) => { for (const m of [o.material].flat()) if (m?.emissive && m.emissive.r + m.emissive.g > 0.5) lampMaterials.add(m); });
  const beamGeo = new THREE.CylinderGeometry(0.12, 1.5, 30, 24, 8, true).rotateZ(-Math.PI / 2).translate(-15.4, 0, 0);
  const fade = new Float32Array(beamGeo.attributes.position.count * 3).map((_, i) => Math.max(0, 1 + beamGeo.attributes.position.getX(Math.floor(i / 3)) / 30) ** 1.6);
  beamGeo.setAttribute("color", new THREE.BufferAttribute(fade, 3));
  const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: "#ffdf9a", vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  const lh = new THREE.Box3().setFromObject(scenery.lighthouse);
  beam.position.set(scenery.lighthouse.position.x, lh.max.y - (lh.max.y - lh.min.y) * 0.17, scenery.lighthouse.position.z);
  beam.rotation.z = -0.07;
  scene.add(beam);
  dressLand(land, grid, scenery.spots, [scenery.lighthouse, scenery.pier].map((o) => [o.position.x, o.position.z, 0.8, 0.5, 0.55]).concat(FEES.map((_, i) => [...barrelSpot(i), 0.42, 0.35, 0.6])));
  for (const o of [...st.map((m) => m.root), rail, tram.root, scenery.group]) o.traverse((e) => { for (const m of [e.material].flat()) if (m?.isMeshStandardMaterial || m?.isMeshLambertMaterial) clouded(m); });
  const light = makeDaylight({ scene, sun, hemi, water, lamps: lampSpots(st, scenery.lighthouse, scenery.houses), lampMaterials: [...lampMaterials], beam });
  const coins = makeCoins();
  scene.add(coins.mesh);
  const rise = makeRise({ rail, stations: st.map((m) => m.root), tram: tram.root, coins: coins.mesh, extras: [scenery.pier, scenery.lighthouse], shadow: sun.shadow });
  const ground3 = { ...light.uniforms, ...rise.uniforms };
  lampGround(land.material, ground3);
  scenery.group.traverse((o) => o.isInstancedMesh && !o.material.userData.lamp && ((o.material.userData.lamp = 1), lampGround(o.material, ground3)));
  const dark = matchMedia("(prefers-color-scheme: dark)"), sky = $(".sky");
  light.set(dark.matches, true);
  const setSky = (n) => { light.set(n, still.matches); sky.setAttribute("aria-pressed", String(n)); shadowDirty = 3; };
  sky.setAttribute("aria-pressed", String(dark.matches));
  sky.addEventListener("click", () => setSky(!light.night));
  const ear = $(".ear");
  ear.addEventListener("click", () => ear.setAttribute("aria-pressed", String(sound.toggle())));
  dark.addEventListener("change", (e) => setSky(e.matches));

  // ---- state
  const START = 0.035, END = stops[4];
  let ride = false, drove = false, wheelAt = -1e9;
  let at = -1, tramAt = START, tramTo = START, speed = 0, live = true, shadowDirty = 3, t = 0;
  const pins = $$(".pinlabel"), stopsUi = $$(".stop"), dock = $$(".dock button[aria-controls]:not(.ticket)");
  let slip, finale = null, dusk = false, booth = null, covered = false;
  const want = { x: 0, y: 0, z: 0, r: 60, a: 0, p: 0.8, sx: 0, sy: 0 }, now = { ...want }, drag = { a: 0, p: 0 };
  let W = 0, H = 0, sharp = Math.min(Math.max(devicePixelRatio, 1.25), 1.5), beat = 0;

  // on a phone the machine stands in the middle of whatever the card leaves free, folded or not
  const between = (card) => Math.min(-0.1, Math.max(-0.3, (H - 116 - card) / (2 * H) - 0.445));
  function frame() {
    const tall = W / H < 0.8, wide = W >= 900;
    if (at < 0 && ride) {
      // sit behind the tram and a little to its right; the track always runs from left to right, so the angle never wraps
      curve.getPointAt(tramAt, pos); curve.getTangentAt(tramAt, tan);
      Object.assign(want, { x: pos.x + tan.x * (tall ? 0.4 : 1.6), y: RAIL_Y + 1.1, z: pos.z + tan.z * (tall ? 0.4 : 1.6), r: tall ? 21 : 14, a: (tall ? 0.8 : 0.6) * Math.atan2(-tan.x, -tan.z), p: 1.1, sx: 0, sy: 0.02 });
      return;
    }
    if (at < 0 && finale?.on) {
      // low over the water, the number in front and the island behind it; once the slip is out, the number moves over
      const out = document.documentElement.classList.contains("slipping"), fit = Math.max(1, finale.wide / 9.4);
      Object.assign(want, { x: PLACE.x, y: 2.6, z: PLACE.z, a: tall ? -0.1 : -0.16, p: 1.27 }, tall ? { r: (out ? 62 : 48) * fit, sx: 0, sy: out ? -0.3 : -0.03 } : { r: (out ? 34 : 25) * Math.max(1, 1.5 / (W / H)) * Math.max(1, fit * 0.86), sx: out ? 0.17 : 0, sy: 0.03 });
      return;
    }
    if (at < 0) Object.assign(want, tall ? { x: 0, y: 0, z: 0.6, r: Math.max(124, 58 / (W / H)), a: -1.3, p: 0.62, sx: 0.015, sy: -0.075 + (33 + (844 - H) * 0.14) / H } : { x: 0, y: 0, z: 0.4, r: Math.max(72, 116 / (W / H)), a: 0, p: 0.9, sx: 0, sy: 0.055 }, slip?.open && (tall ? { r: Math.max(96, 46 / (W / H)), sy: -0.24 } : { r: Math.max(92, 148 / (W / H)), sx: 0.15, sy: 0.02 }));
    else {
      const s = STATIONS[at];
      Object.assign(want, { x: s.x, y: RAIL_Y + 1.35, z: s.z + 0.9, r: tall ? 23 : 15.5, a: [0.42, -0.32, 0.3, PLAYS.replay ? 0.12 : -0.36, PLAYS.audit ? -0.12 : -0.42][at], p: 1.05, sx: wide ? -0.17 : 0, sy: wide ? 0.02 : between(stopsUi[at].firstElementChild.offsetHeight) }, booth?.open && { r: tall ? 12 : 9, sx: 0, sy: 0 });
    }
  }
  function size() {
    W = stage.clientWidth; H = stage.clientHeight;
    renderer.setPixelRatio(sharp);
    renderer.setSize(W, H, false);
    cam.aspect = W / H;
    frame();
  }
  new ResizeObserver(size).observe(stage);
  const grows = new ResizeObserver(() => frame());
  stopsUi.forEach((e) => grows.observe(e.firstElementChild));
  size();

  // ---- what each station lets you do
  const tag = $(".tag"), hint = $(".hint"), plays = {};
  let tagged = "";
  const worth = (n, plus = "") => { if (tagged === n + plus) return; tagged = n + plus; tag.firstChild.textContent = (n < 0 ? "-$" : plus + "$") + Math.abs(n); tag.lastChild.textContent = "after costs"; tag.classList.toggle("lost", n <= 0); };
  const cargo = tram.parts.cargo;
  coins.places.crate = (n, v) => cargo.localToWorld(v.set(((n >> 2) % 5 === 4 ? 0 : (n & 1) ? 0.14 : -0.14), 0.62 + (n >> 2) * 0.047, (n & 2) ? 0.14 : -0.14));
  const spot = (i, name) => { const a = st[i].anchors[name] || [0, 2, 0]; return [STATIONS[i].x + a[0], RAIL_Y + a[1], STATIONS[i].z + a[2]]; };
  for (const k of ["spread", "slippage", "delay"]) { const b = spot(2, "bin_" + k); coins.places[k] = (n, v) => v.set(b[0] + Math.sin(n * 2.4) * 0.03, b[1] - 0.04 + n * 0.047, b[2] + Math.cos(n * 2.4) * 0.03); }
  STATIONS.forEach((s, i) => { if (PLAYS[s.id]) plays[s.id] = PLAYS[s.id]({ m: st[i], panel: stopsUi[i], coins, changed: worth, spot: (name) => spot(i, name), scene }); });
  const play = () => (at >= 0 ? plays[STATIONS[at].id] : null);

  function setRide(on) { ride = on; document.documentElement.classList.toggle("riding", on); }
  function go(i, push = true) {
    slip?.close();
    if (at >= 0 && at !== i) play()?.leave?.();
    if (i < 0 && scrollY) scrollTo(0, 0);
    setRide(false);
    caught = -1; heading = 0; locked = false;
    at = i;
    drag.a = drag.p = 0;
    document.documentElement.classList.toggle("focused", i >= 0);
    stopsUi.forEach((e, k) => { e.classList.toggle("on", k === i); e.inert = k !== i; });
    dock.forEach((e, k) => e.setAttribute("aria-pressed", String(k === i)));
    if (i >= 0) tramTo = stops[i] + (play()?.park || 0) / length; // a machine may need the tram to stand clear of its handle
    if (push) history.replaceState(null, "", i < 0 ? location.pathname : "#" + STATIONS[i].id);
    frame();
    play()?.enter?.();
  }
  dock.forEach((b, i) => b.addEventListener("click", () => go(at === i ? -1 : i)));
  pins.forEach((b, i) => b.addEventListener("click", () => go(i)));
  $$("[data-back]").forEach((b) => b.addEventListener("click", () => { const f = at; go(-1); dock[f]?.focus(); }));
  addEventListener("keydown", (e) => {
    if (booth.open || (e.key !== "Escape" && e.target.closest("input,textarea"))) return;
    if (e.key === "Escape" && slip.open) slip.close(true);
    else if (e.key === "Escape" && (at >= 0 || ride)) go(-1);
    else if (e.key === "ArrowRight") go(Math.min(4, at + 1));
    else if (e.key === "ArrowLeft") go(Math.max(-1, at - 1));
  });

  // ---- the card says little: the small controls, and how to get the tool, open when asked
  $$("[data-get]").forEach((b) => b.addEventListener("click", () => b.setAttribute("aria-expanded", String(b.closest(".stop").classList.toggle("got")))));
  const tunes = $$("[data-tune]");
  tunes.forEach((b) => b.addEventListener("click", () => { const on = document.documentElement.classList.toggle("tuned"); tunes.forEach((e) => e.setAttribute("aria-pressed", String(on))); }));

  // ---- driving: the wheel moves the tram along the line, and the line ends where the page goes on
  const nearest = () => { let b = 0; stops.forEach((s, i) => { if (Math.abs(s - tramTo) < Math.abs(stops[b] - tramTo)) b = i; }); return b; };
  const gapTo = (i) => Math.abs(stops[i] - tramTo) * length;
  let caught = -1; // the station that has hold of the tram: it rolls in there and nowhere else
  function depart() {
    go(-1);
    const n = nearest();
    if (gapTo(n) < 3) tramTo = stops[n]; // a machine may have parked it a little short
    setRide(true); frame();
  }
  const ahead = (d) => { const i = d > 0 ? stops.findIndex((s) => s > tramTo + 1e-5) : stops.findLastIndex((s) => s < tramTo - 1e-5); return { i, s: i >= 0 ? stops[i] : d > 0 ? END : START }; };
  // One spin of the wheel, or one push on a trackpad and all its afterglow, goes one station and no further.
  let turned = -1e9, lockAt = -1e9, locked = false, anew = false, spin = 0, heading = 0, left = 0;
  const lock = () => { locked = true; anew = false; lockAt = performance.now(); };
  stage.addEventListener("wheel", (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const d = Math.max(-240, Math.min(240, e.deltaY * (e.deltaMode ? 32 : 1))), at_ = performance.now(), since = at_ - lockAt;
    if (scrollY > 2) { turned = at_; spin = Math.abs(d); return lock(); }
    if (locked && !(ride && caught >= 0)) {
      if (at_ - turned > 140 || (Math.abs(d) > 30 && Math.abs(d) > spin * 2)) anew = true; // a new push, not the end of the last one
      if ((anew && since > 250) || (since > 1200 && Math.abs(d) >= 40)) locked = false;
    }
    turned = at_; spin = Math.abs(d);
    if (locked) return e.preventDefault();
    if (d > 0 && tramTo >= END - 1e-4) return;
    if (d < 0 && at < 0 && !ride) return;
    e.preventDefault();
    if (d < 0 && tramTo <= START + 1e-4) { if (ride) go(-1); return; }
    drove = true; wheelAt = t;
    if (!ride) { depart(); left = tramTo; }
    heading = Math.sign(d);
    const n = ahead(d), to = tramTo + (d * 0.026) / length;
    caught = -1;
    if (d > 0 ? to < n.s : to > n.s) { tramTo = to; return; }
    tramTo = n.s; lock();
    if (n.i >= 0) caught = n.i; else go(-1);
  }, { passive: false });

  // Fingers: a swipe up rides to the next station, a swipe down to the one before. The tram follows the finger, a flick sends it on.
  // After the last station the page scrolls as pages do.
  let pull = null;
  const taken = (el) => { for (; el && el !== stage; el = el.parentElement) { const c = getComputedStyle(el); if (el.tagName === "INPUT" || (c.touchAction === "none") || (/auto|scroll/.test(c.overflowY) && el.scrollHeight > el.clientHeight + 1)) return true; } return false; };
  stage.addEventListener("touchstart", (e) => {
    if (e.touches.length > 1) { if (pull?.on) settleRide(false); pull = null; return; }
    const p = e.touches[0];
    pull = grab?.hand || slip.open || taken(e.target) ? null : { x: p.clientX, y: p.clientY, last: p.clientY, when: e.timeStamp, t0: e.timeStamp, v: 0, on: false };
  }, { passive: true });
  stage.addEventListener("touchmove", (e) => {
    if (!pull || grab?.hand) return;
    const p = e.touches[0], dy = p.clientY - pull.y;
    if (!pull.on) {
      const dx = p.clientX - pull.x;
      if (Math.hypot(dx, dy) < 3) return;
      const up = dy < 0, home = at >= 0 ? stops[at] : tramTo;
      if (Math.abs(dx) > Math.abs(dy) || !e.cancelable || scrollY > 2 || (up ? home >= END - 1e-4 : at < 0 && !ride)) { pull = null; return; }
      grab = null; // this finger drives now, it no longer turns the island
      const from = at;
      drove = true; caught = -1;
      if (!ride) depart();
      const n = ahead(-dy);
      Object.assign(pull, { on: true, up, from, start: tramTo, to: n.s, i: n.i });
    }
    e.preventDefault();
    wheelAt = t + 1e6;
    const dt = Math.max(1, e.timeStamp - pull.when);
    pull.v = pull.v * 0.4 + ((p.clientY - pull.last) / dt) * 0.6; pull.last = p.clientY; pull.when = e.timeStamp;
    pull.k = Math.min(1, Math.max(0, (pull.up ? -dy : dy) / (H * 0.42)));
    tramTo = pull.start + (pull.to - pull.start) * pull.k;
  }, { passive: false });
  function settleRide(done, quick) {
    const { up, k, v, i, from, start, to } = pull;
    pull = null; wheelAt = t;
    if (done && (k > 0.3 || quick || (up ? -v : v) > 0.3)) { tramTo = to; if (i >= 0) caught = i; else go(-1); }
    else { tramTo = start; if (from >= 0) caught = from; else go(-1); }
  }
  stage.addEventListener("touchend", (e) => { if (!pull?.on) { pull = null; return; } if (e.timeStamp - pull.when > 90) pull.v = 0; settleRide(true, e.timeStamp - pull.t0 < 320 && (pull.up ? -1 : 1) * (pull.last - pull.y) > 24); });
  stage.addEventListener("touchcancel", () => { if (pull?.on) settleRide(false); pull = null; });
  $(".tomap").addEventListener("click", () => go(-1));

  // the tram itself can be picked up and slid along the rails
  const tramBox = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.6, 2.4), new THREE.MeshBasicMaterial({ visible: false }));
  tramBox.position.y = 1.1;
  tram.root.add(tramBox);
  const rails = new THREE.Plane(new THREE.Vector3(0, 1, 0), -RAIL_Y - 0.4), under = new THREE.Vector3();
  function railAt(e) {
    aim(e);
    if (!ray.ray.intersectPlane(rails, under)) return tramTo;
    const n = samples.length - 1, c = Math.round(tramTo * n), w = Math.round((9 / length) * n); // stay on this stretch of line, never hop to the next bend
    let best = c, d = 1e9;
    for (let i = Math.max(0, c - w); i <= Math.min(n, c + w); i++) { const q = (samples[i].x - under.x) ** 2 + (samples[i].z - under.z) ** 2; if (q < d) (d = q), (best = i); }
    return best / n;
  }
  function holdTram(e) {
    const from = tramTo, off = tramTo - railAt(e), home = at;
    let way = 0;
    return {
      move(dx, dy, ev) {
        drove = true;
        if (home >= 0) { way = dx; tramTo = Math.min(END, Math.max(START, from + (Math.tanh(dx / 140) * 1.8) / length)); }
        else tramTo = Math.min(END, Math.max(START, railAt(ev) + off));
      },
      end(ev, moved) {
        if (home >= 0) { const n = home + Math.sign(way); if (moved && Math.abs(way) > 60 && n >= 0 && n < 5) go(n); else tramTo = from; return; }
        const n = nearest();
        if (!moved) go(Math.max(0, stops.findIndex((s) => s > tramTo + 0.004)));
        else if (gapTo(n) < 3.4) go(n);
      },
    };
  }

  // the small tram on the dock is a throttle: slide it and you ride along, which is how phones get the view from behind
  const grip = $(".line-grip"), slide = (e) => {
    const b = grip.getBoundingClientRect(), u = ((e.clientX - b.left) / b.width) * 5 - 0.5, i = Math.max(0, Math.min(3, Math.floor(u)));
    tramTo = u <= 0 ? Math.max(START, stops[0] + (stops[0] - START) * u * 2) : Math.min(END, stops[i] + (stops[i + 1] - stops[i]) * (u - i));
    drove = true; wheelAt = t + 1e6;
    if (!ride) { const to = tramTo; depart(); tramTo = to; }
    caught = -1; heading = 0;
  };
  grip.addEventListener("pointerdown", (e) => { grip.setPointerCapture(e.pointerId); slide(e); });
  grip.addEventListener("pointermove", (e) => { if (grip.hasPointerCapture(e.pointerId)) slide(e); });
  for (const k of ["pointerup", "pointercancel"]) grip.addEventListener(k, () => { wheelAt = t; });

  // ---- water: where the pointer meets it, unless a hill is in the way
  const level = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), wet = new THREE.Vector3(), probe = new THREE.Vector3();
  function waterAt(e, dry) {
    aim(e);
    if (!ray.ray.intersectPlane(level, wet)) return null;
    if (dry) return wet;
    if (depth(wet.x, wet.z) < 0.12) return null;
    for (let k = 0.6; k < 0.99; k += 0.02) { probe.lerpVectors(cam.position, wet, k); if (probe.y < 9 && ground(probe.x, probe.z) > probe.y) return null; }
    return wet;
  }
  function splash(p, power) { if (still.matches) return; ripple(p.x, p.z, power); if (power > 0.5) { fleet.wave(p.x, p.z, power); sound.plop(); } }
  let trailX = 1e9, trailZ = 0;
  function trail(e) { // the pointer draws on the water as it goes
    const p = e.pointerType === "mouse" && at < 0 && !ride && waterAt(e);
    if (p && Math.hypot(p.x - trailX, p.z - trailZ) > 2.4) { splash(p, 0.3); trailX = p.x; trailZ = p.z; }
  }
  const holdBoat = (o, e) => { const hand = fleet.grab(o, waterAt(e, true)); sound.plop(0.6); return { move(dx, dy, ev) { const p = waterAt(ev, true); if (p) hand.move(p); }, end: hand.end }; };

  // ---- hands: drag to turn the island, tap a station to go there
  const ray = new THREE.Raycaster(), m2 = new THREE.Vector2();
  const aim = (e) => { const b = canvas.getBoundingClientRect(); m2.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2); ray.setFromCamera(m2, cam); };
  const barrel = (e) => (aim(e), life.at(ray.ray, e.pointerType === "mouse" ? 1 : 1.5));
  const reach = (e) => { const p = play(); if (barrel(e) >= 0) return null; return (p && ray.intersectObjects(p.handles)[0]?.object) || (!ride && ray.intersectObject(tramBox, false).length ? tramBox : null) || (at < 0 && !ride && ray.intersectObjects(fleet.handles, false)[0]?.object) || null; };
  const pick = (e) => { const b = canvas.getBoundingClientRect(); m2.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2); ray.setFromCamera(m2, cam); return ray.intersectObjects(hit)[0]?.object.userData.stop; };
  let grab = null, hover = -1;
  canvas.addEventListener("touchstart", (e) => { if (grab?.hand) e.preventDefault(); }, { passive: false });
  const other = (e) => grab && grab.id !== e.pointerId && canvas.hasPointerCapture(grab.id); // a second finger must not steal or drop what the first one holds
  canvas.addEventListener("pointerdown", (e) => { if (other(e)) return; const o = reach(e); grab = { id: e.pointerId, hand: o && (o === tramBox ? holdTram(e) : o.userData.boat >= 0 ? holdBoat(o, e) : play().grab(o, e)), x: e.clientX, y: e.clientY, a: drag.a, p: drag.p, moved: false }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (other(e)) return;
    if (!grab) trail(e);
    if (!grab && reach(e)) { canvas.style.cursor = "grab"; return; }
    if (!grab) { hover = pick(e) ?? -1; canvas.style.cursor = hover >= 0 && hover !== at || barrel(e) >= 0 ? "pointer" : "grab"; return; }
    const dx = e.clientX - grab.x, dy = e.clientY - grab.y;
    if (Math.hypot(dx, dy) > 6) grab.moved = true;
    if (grab.hand) { canvas.style.cursor = "grabbing"; grab.hand.move(dx, dy, e); return; }
    if (!grab.moved) return;
    canvas.style.cursor = "grabbing";
    const lim = at < 0 ? 1.1 : 1.25;
    drag.a = Math.max(-lim, Math.min(lim, grab.a - dx * 0.0042));
    drag.p = Math.max(-0.45, Math.min(0.35, grab.p - dy * 0.003));
  });
  // where the pointer meets the land, or null
  const landAt = () => { const o = ray.ray.origin, d = ray.ray.direction; if (d.y > -0.02) return null; for (let k = Math.max(0, (o.y - 9) / -d.y), s = 0.12; k < 170; k += s) { probe.copy(d).multiplyScalar(k).add(o); if (probe.y < -0.1) return null; if (probe.y < ground(probe.x, probe.z)) return probe.clone(); } return null; };
  function touchWorld(e) {
    aim(e);
    const r = life.tap(ray.ray, landAt(), e.pointerType === "mouse" ? 1 : 1.5);
    if (r) shadowDirty = 3;
    return r;
  }
  const drop = (e) => { if (other(e)) return; if (grab?.hand) grab.hand.end?.(e, grab.moved); else if (grab && !grab.moved && e.type === "pointerup") { const i = pick(e); if (barrel(e) >= 0) touchWorld(e); else if (i !== undefined && i !== at) go(i); else { const p = waterAt(e); if (p) splash(p, 1); else touchWorld(e); } } grab = null; };
  canvas.addEventListener("pointerup", drop);
  canvas.addEventListener("pointercancel", drop);

  // ---- the ticket. A full one ends the visit: night falls and the tram runs the whole line past all five lit stations.
  function shoot(g, w, h) {
    renderer.setPixelRatio(1); renderer.setSize(w, h, false);
    cam.clearViewOffset(); cam.aspect = w / h; cam.updateProjectionMatrix();
    if (finale.on) { const r = 27 * Math.max(1, finale.wide / 10.5); cam.position.set(PLACE.x - Math.sin(0.16) * r, 2.2 + Math.cos(1.27) * r, PLACE.z + Math.cos(0.16) * r); cam.lookAt(PLACE.x, 2.9, PLACE.z); lens.focus.set(r, 0.3, 1.5); }
    else { cam.position.set(0, Math.cos(0.9) * 74, 0.4 + Math.sin(0.9) * 74); cam.lookAt(0, 0, 0.4); lens.focus.set(74, 0.3, 1); }
    lens.render(scene);
    g.drawImage(canvas, 0, 0, w, h);
    size(); camera(0); lens.render(scene);
  }
  const told_ = $(".count");
  finale = makeFinale({
    scene, sound, still, burst: life.burst, guest: life.guest,
    wave: (x, z, k) => still.matches || ripple(x, z, k),
    says(text, n) { if (told_.textContent === text) return; told_.textContent = text; told_.classList.remove("new"); void told_.offsetWidth; told_.classList.add("new"); },
  });
  // anybody in a hurry gets the result at once
  addEventListener("pointerdown", (e) => { if (finale.counting && !e.target.closest(".ticket")) finale.skip(); }, true);
  addEventListener("keydown", (e) => { if (finale.counting && [" ", "Enter"].includes(e.key)) { e.preventDefault(); finale.skip(); } }, true);
  slip = makeTicket({
    ids: STATIONS.map((s) => s.id), panels: stopsUi, dock, plays, go, shoot, sound, still,
    // the first result at a station is worth a handful of coins
    punched(i) { if (still.matches || at !== i) return; life.burst(lab.set(STATIONS[i].x, RAIL_Y + 3, STATIONS[i].z + 0.8), 22, () => "#ffc53d", 5, 0.1, 0, 1.3); now.r *= 0.95; sound.coin(i); },
    opened(open, full, show) {
      frame();
      const root = document.documentElement;
      if (open && full) {
        if (!light.night) { dusk = true; setSky(true); }
        tramTo = tramAt > (START + END) / 2 ? START : END;
        root.classList.add("ending");
        finale.start(slip.sum, slip.fees.size, () => { show(); frame(); });
        frame();
      } else if (open) show();
      else { root.classList.remove("ending"); finale.away(); if (dusk) { dusk = false; setSky(false); } }
    },
  });
  slip.fees.forEach((id) => life.find(STATIONS.findIndex((s) => s.id === id), true));

  // ---- tick
  const pos = new THREE.Vector3(), tan = new THREE.Vector3(), eye = new THREE.Vector3(), lab = new THREE.Vector3();
  let lift = 0;
  const near = [0.1, 0.36]; // how far from the focus things stay sharp, and where they are fully soft, as shares of the distance
  function camera(dt) {
    if (ride) frame();
    const k = still.matches ? 1e3 : 2.6;
    for (const f in now) now[f] = damp(now[f], f === "a" ? want.a + drag.a : f === "p" ? Math.min(1.32, want.p + drag.p) : want[f], still.matches ? 1e3 : grab && !grab.hand ? 9 : ride && (f === "x" || f === "z") ? 7 : k, dt);
    eye.set(Math.sin(now.a) * Math.sin(now.p), Math.cos(now.p), Math.cos(now.a) * Math.sin(now.p)).multiplyScalar(now.r);
    cam.position.set(now.x, now.y, now.z).add(eye);
    if (ride || lift > 0.01) {
      // never fly through a hill: rise over whatever stands between the eye and the tram
      let need = 0;
      if (ride) for (const k of [1, 0.75, 0.5]) need = Math.max(need, (ground(now.x + eye.x * k, now.z + eye.z * k) + 1.6 - (now.y + eye.y * k)) / k);
      lift = still.matches ? need : damp(lift, need, need > lift ? 6 : 2, dt);
      cam.position.y += lift;
    }
    cam.lookAt(now.x, now.y, now.z);
    scene.fog.near = now.r * 0.85; scene.fog.far = now.r * 1.7 + 36; // distance fades, however close you stand
    cam.setViewOffset(W, H, now.sx * W, -now.sy * H, W, H);
    lens.focus.set(now.r, near[0], near[1]);
    for (const i of [0, 1]) near[i] = damp(near[i], (booth?.open ? [-0.5, -0.05] : finale?.on ? [0.3, 1.5] : at >= 0 ? [0.2, 0.75] : ride || Math.abs(drag.a) > 0.12 ? [0.3, 1] : [0.1, 0.36])[i], still.matches ? 1e3 : 2.6, dt);
  }
  function place(el, v) { v.project(cam); el.style.transform = `translate(${((v.x + 1) / 2) * W}px,${((1 - v.y) / 2) * H}px)`; }
  const coarse = matchMedia("(pointer: coarse)").matches, dockEl = $(".dock");
  // where the tram is, told on the dock as well
  function onDock() {
    let i = 0; while (i < 4 && tramAt > stops[i + 1]) i++;
    const p = tramAt < stops[0] ? (tramAt - START) / (stops[0] - START) - 1 : i + (i < 4 ? (tramAt - stops[i]) / (stops[i + 1] - stops[i]) : 0);
    dockEl.style.setProperty("--at", Math.max(-0.4, p).toFixed(3));
  }
  // ---- a fee is found: it says what it takes, next to its barrel, and goes on the ticket
  const bubble = $(".fee");
  let told = -1, until = 0;
  function fee(i, quiet) {
    if (quiet) return;
    const n = slip.fee(i), box = document.createElement("div"), line = (k, s) => { const o = document.createElement(k); o.textContent = s; box.append(o); };
    line("b", FEES[i].name); line("p", FEES[i].text); line("small", n < FEES.length ? `Hidden fee ${n} of ${FEES.length}` : "That was the last one");
    bubble.replaceChildren(box);
    told = i; until = performance.now() + 6500; shadowDirty = 3;
    if (n === FEES.length) sound.bell(); else sound.coin(i * 2);
  }
  function tell() {
    if (told < 0) return;
    const box = bubble.firstElementChild;
    if (performance.now() > until || (at >= 0 && at !== told) || slip.open) { told = -1; box?.classList.add("gone"); return; }
    lab.copy(life.dens[told].g.position).y += 1.25;
    lab.project(cam);
    const x = ((lab.x + 1) / 2) * W, y = ((1 - lab.y) / 2) * H, k = Math.max(12 - x, Math.min(W - 232 - x, -110));
    bubble.style.transform = `translate(${x}px,${Math.max(150, y)}px)`;
    box.style.setProperty("--dx", `${Math.min(-14, Math.max(-206, k))}px`);
  }
  $$("[data-peek]").forEach((b, i) => b.addEventListener("click", () => life.find(i)));
  function labels() {
    tell();
    onDock();
    tram.root.updateMatrixWorld();
    if (at < 0 || (at !== 2 && at !== 3)) worth(slip.left); // away from the two stations that change it, the tram shows what is really left
    if (!play()?.tag?.(lab)) coins.places.crate(16, lab).y += 0.42;
    place(tag, lab);
    // on a phone the card pushes the view up as it grows, so it waits until the finger is off the machine
    const p = play(), li = at >= 0 && stopsUi[at];
    if (li && p && (p.used ?? p.touched) && (W >= 900 || !grab) && li.classList.contains("fresh")) { li.classList.remove("fresh"); li.classList.add("fed"); }
    const show = at < 0 ? !drove && !ride : p && !p.touched && (p.early || Math.abs(tramTo - tramAt) * length < 0.6);
    hint.classList.toggle("on", !!show);
    if (show && at < 0) {
      hint.dataset.text = coarse ? "Swipe up to ride" : "Scroll to ride";
      lab.copy(tram.root.position).project(cam);
      const y = ((1 - lab.y) / 2) * H;
      hint.style.transform = `translate(${Math.min(W - 84, Math.max(84, ((lab.x + 1) / 2) * W))}px,${Math.min(H - 118, y + (y + 66 > H - 112 ? -58 : 66))}px)`; // under the tram, or above it where the dock is close, and never behind the dock
    } else if (show) { if (hint.dataset.text !== p.hintText) hint.dataset.text = p.hintText; place(hint, lab.fromArray(spot(at, p.hint)).setY(lab.y + 0.35)); }
    pins.forEach((b, i) => {
      const a = st[i].anchors.label;
      lab.set(STATIONS[i].x + a[0], RAIL_Y + a[1] + 0.5, STATIONS[i].z + a[2]).project(cam);
      b.style.transform = `translate(${((lab.x + 1) / 2) * W}px,${((1 - lab.y) / 2) * H}px)`;
    });
  }
  function step(dt) {
    t += dt;
    const motion = !still.matches;
    if (motion) water.uTime.value = air.uTime.value = t;
    air.uCloud.value = light.k;
    water.uNow.value = t;
    fleet.tick(dt, t);
    if (fleet.moving) shadowDirty = 2;
    const gap = (tramTo - tramAt) * length;
    if (Math.abs(gap) > 0.004) {
      const held = grab?.hand && at < 0, goal = Math.sign(gap) * Math.min(held ? 60 : 15, Math.abs(gap) * (held ? 14 : ride ? 3 : 1.7));
      speed = still.matches ? 0 : damp(speed, goal, held ? 30 : ride ? 8 : 4, dt);
      tramAt = still.matches ? tramTo : tramAt + (speed * dt) / length;
      shadowDirty = 2;
    } else { if (speed && at >= 0) sound.bell(); speed = 0; }
    sound.frame(dt, t, speed, 1 - light.k, at >= 0);
    // let go of the wheel near a station and the tram rolls in
    if (ride && caught >= 0) { if (Math.abs(tramTo - tramAt) * length < 1.6) { const spun = locked; go(caught); if (spun) lock(); } }
    else if (ride && heading && t - wheelAt > 0.22) { // the wheel is still: roll on the way it was turned, or home again if it was hardly touched
      if (Math.abs(tramTo - left) * length < 1) heading *= -1;
      const n = ahead(heading);
      tramTo = n.s; heading = 0; lock();
      if (n.i >= 0) caught = n.i; else go(-1);
    } else if (ride && t - wheelAt > 0.22) { const n = nearest(); if (gapTo(n) < 3) { tramTo = stops[n]; if (Math.abs(tramTo - tramAt) * length < 1.6) go(n); } }
    curve.getPointAt(tramAt, pos); curve.getTangentAt(tramAt, tan);
    if (rise.tick(dt)) shadowDirty = 2;
    tram.root.position.set(pos.x, RAIL_Y + 0.17 + rise.drop, pos.z);
    tram.root.rotation.y = Math.atan2(-tan.z, tan.x);
    for (const k in tram.parts) if (k.startsWith("wheel")) tram.parts[k].rotation.z -= (speed * dt) / 0.15;
    if (motion) {
      st.forEach((m, i) => { const p = plays[m.id]; if (p && (p.touched || i === at)) p.tick(dt, t); else idle[m.id]?.(m, t); });
      if (++beat % (at < 0 ? 4 : 2) === 0) shadowDirty = Math.max(shadowDirty, 1); // slow machinery does not need a new shadow every frame
    }
    if (!motion) play()?.tick(dt, t, true);
    if (light.tick(dt, motion ? t : 0.8)) shadowDirty = 2;
    { const s = at >= 0 ? STATIONS[at] : null; if (s) light.local.position.set(s.x + 1.2, RAIL_Y + 3.4, s.z + 3.2); else light.local.position.set(pos.x, RAIL_Y + 2.2, pos.z); }
    if (motion) life.tick(dt, t, at);
    finale.tick(dt, t);
    if (life.moving || finale.moving) shadowDirty = 2;
    camera(dt);
    labels();
    slip.tick(dt);
    coins.tick(dt, !motion);
    if (coins.moving || play()?.busy) shadowDirty = 2;
    if (shadowDirty > 0) { renderer.shadowMap.needsUpdate = true; shadowDirty--; }
    lens.render(scene);
  }
  let last = 0;
  const ms = [];
  let seen = 0;
  function tick(now_) {
    if (!live) return;
    const dt = Math.min(0.05, (now_ - last) / 1000 || 0.016);
    last = now_;
    ms.push(dt * 1000); if (ms.length > 240) ms.shift();
    // If this device cannot keep up, give away sharpness before smoothness.
    if (++seen % 50 === 0 && sharp > 1) {
      const m = ms.slice(-45).sort((a, b) => a - b)[22];
      if (m > 19.5) { sharp = Math.max(1, sharp - 0.25); size(); }
    }
    step(dt);
    requestAnimationFrame(tick);
  }
  const wake = () => { const on = !document.hidden && inView && !covered; sound.sleep(!on); if (on && !live) { live = true; last = 0; requestAnimationFrame(tick); } else if (!on) live = false; };
  let inView = true;
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; wake(); }).observe(stage);
  document.addEventListener("visibilitychange", wake);
  let shut = 0;
  booth = makeBooth({
    still,
    station: () => { const v = lab.set(STATIONS[at].x, RAIL_Y + 1.6, STATIONS[at].z).project(cam); return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H]; },
    changed(open) { // once the tool stands in front, the island rests and leaves it the whole machine
      frame();
      document.documentElement.classList.toggle("boothed", open);
      clearTimeout(shut);
      if (open) shut = setTimeout(() => { covered = true; wake(); }, still.matches ? 60 : 900); else { covered = false; wake(); }
    },
  });

  const h = STATIONS.findIndex((s) => "#" + s.id === location.hash);
  document.documentElement.classList.add("live");
  // the hash names a station, not a place to scroll to
  if (h >= 0) { const top = () => scrollTo(0, 0); top(); requestAnimationFrame(top); if (document.readyState !== "complete") addEventListener("load", () => requestAnimationFrame(top), { once: true }); }
  go(h, false);
  Object.assign(now, want);
  if (h >= 0) tramAt = tramTo;
  else if (!still.matches) {
    // the picture is already up: the island takes its place, stations hop awake and the tram drops in. No picture yet: it is built from the sea.
    const img = $(".first img"), stands = img.complete && img.naturalWidth > 0;
    if (!stands) { now.r *= 1.35; now.p = 0.5; }
    rise.start(stands);
    for (const k of ["pointerdown", "wheel", "keydown"]) addEventListener(k, () => rise.finish(), { capture: true, passive: true }); }
  if (!rise.on) document.documentElement.classList.add("risen");
  requestAnimationFrame(tick);
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("ready")));
  // night (or day) is made ready while nothing else happens, so the first dusk does not stutter
  const calmly = window.requestIdleCallback || ((f) => setTimeout(f, 200));
  if (!window.__cold) setTimeout(() => calmly(() => { const l = light.local, v = l.visible; l.visible = !v; lens.warm(scene); l.visible = v; calmly(() => finale.ready()); }), 4000);

  // measured by the release check
  window.__lab = { lens, life, finale, touch: (x, y) => touchWorld({ clientX: x, clientY: y, pointerType: "mouse" }), den: (i) => { const v = lab.copy(life.dens[i].g.position).setY(life.dens[i].g.position.y + 0.45).project(cam); return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H]; }, bare: (on) => { tram.root.visible = coins.mesh.visible = !on; shadowDirty = 3; }, sharpen: (n) => { sharp = n; seen = NaN; size(); }, view: () => ({ ...want }), sea: { depth, rings: () => water.uRing.value.filter((q) => q.w > 0 && t - q.z < 4).length, boat: (i) => { const p = fleet.at(i), v = p.clone().setY(0.8).project(cam); return { x: p.x, z: p.z, px: ((v.x + 1) / 2) * W, py: ((1 - v.y) / 2) * H }; }, px: (x, z) => { const v = lab.set(x, 0, z).project(cam); return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H]; } }, track: () => rail.children.map((o) => (o.visible ? [o.isInstancedMesh ? o.count : o.geometry.drawRange.count, +((o.isInstancedMesh ? o : o.geometry).boundingSphere?.radius ?? 0).toFixed(1)] : [0, 0])), sound, put: (k) => { tramTo = tramAt = k; }, ride: (k) => { depart(); drove = true; wheelAt = 1e9; tramTo = tramAt = k; __lab.settle(); }, tram: () => { const v = lab.copy(tram.root.position).setY(RAIL_Y + 1).project(cam); return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H, tramAt * length]; }, rail: (k) => { const v = curve.getPointAt(k, lab).setY(RAIL_Y + 0.4).project(cam); return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H]; }, stops, start: START, sky: (n) => { light.set(n, true); shadowDirty = 3; }, screen: (i, name) => { const v = lab.fromArray(spot(i, name)).project(cam); return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H]; }, go, step, info: () => ({ sharp, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, median: [...ms].sort((a, b) => a - b)[ms.length >> 1] }), rise: () => { rise.start(); document.documentElement.classList.remove("risen"); }, settle: () => { rise.finish(); tramAt = tramTo; frame(); Object.assign(now, want, { a: want.a + drag.a, p: want.p + drag.p }); } };
}
