// The race on Mini Hedge Fund's page: call the winner, then watch 250 days of made-up prices play out
// on a lit 3D track. The robot is a plain version of the fund's Daily Trend rule (20-day and 50-day
// averages), charged 0.26% fee and 0.05% slippage per trade, against simply buying and holding.
import * as THREE from "./three.module.min.js";

const DAYS = 250, WARM = 60, FEE = 0.0026, SLIP = 0.0005, START = 10000;
const ROBOT = 0xffb547, HOLD = 0x6fb2ec;
const $ = (s) => document.querySelector(s);
const stage = $("#race"), canvas = $("#race-canvas");
const params = new URLSearchParams(location.search);
const still = params.has("still"); // for pictures: no drift; ?pick= starts a race, ?day= stops it on that day
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- prices and the two contenders ----------
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function gauss(r) { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function raceOnce(seed) {
  const r = rng(seed), n = DAYS + WARM, px = [100];
  let drift = (r() - 0.5) * 0.003;
  for (let i = 1; i < n; i++) {
    if (r() < 1 / 50) drift = (r() - 0.5) * 0.004; // the market changes its mood now and then
    px.push(px[i - 1] * Math.exp(drift + gauss(r) * 0.022));
  }
  const ema = (p) => { const a = 2 / (p + 1); let e = px.slice(0, p).reduce((x, y) => x + y) / p; return px.map((v, i) => (i < p ? null : (e += a * (v - e)))); };
  const fast = ema(20), slow = ema(50);
  let cash = START, units = 0, trades = 0, paid = 0;
  const robot = [], hold = [], buy = px[WARM], marks = [], fees = [];
  for (let i = WARM; i < n; i++) {
    const up = fast[i] > slow[i];
    if (up && !units) { paid += cash * (FEE + SLIP); units = cash * (1 - FEE) / (px[i] * (1 + SLIP)); cash = 0; trades++; marks.push(i - WARM); }
    else if (!up && units) { paid += units * px[i] * (FEE + SLIP); cash = units * px[i] * (1 - SLIP) * (1 - FEE); units = 0; trades++; marks.push(i - WARM); }
    robot.push(cash + units * px[i]); fees.push(paid);
    hold.push(START * (1 - FEE) * px[i] / buy);
  }
  return { robot, hold, trades, marks, fees };
}
function race(seed) { // keep races believable: holding ends between -45% and +90%
  for (let k = 0; k < 40; k++) { const r = raceOnce(seed + k * 7919); const h = r.hold[DAYS - 1] / START; if (h > 0.55 && h < 1.9) return r; }
  return raceOnce(seed);
}

// ---------- renderer, light and a soft studio for reflections ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.15; renderer.outputColorSpace = THREE.SRGBColorSpace;
} catch (e) { stage.classList.add("flat"); }
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0d0f11, 0.045);
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 120);
const W = 10, H = 3.0, Z = 0.62, D = 0.17; // track length, height of a full swing, lane offset, half a ridge's depth

if (renderer) { // a few soft panels of light, baked into a reflection map so metal looks like metal
  const env = new THREE.Scene(), panel = (c, x, y, z, s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(0xffffff, 0, 8, 2, 8); panel(0xffe2b0, -8, 3, 4, 5); panel(0x9cc8f0, 8, 2, -5, 6); panel(0x333333, 0, -6, 0, 12);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(env, 0.04).texture;
}
scene.add(new THREE.HemisphereLight(0xcfd8e0, 0x0b0c0e, 0.35));
const key = new THREE.DirectionalLight(0xffffff, 1.8);
key.position.set(-5, 9, 7); key.castShadow = true; key.shadow.mapSize.set(2048, 1024);
Object.assign(key.shadow.camera, { left: -8, right: 8, top: 6, bottom: -6, near: 1, far: 30 }); key.shadow.radius = 5;
scene.add(key);
const rim = new THREE.DirectionalLight(0xcfe3ff, 0.6); rim.position.set(6, 4, -8); scene.add(rim);

const world = new THREE.Group(); scene.add(world);
// a floor that fades out into the page's dark, so there is no horizon line
const fade = (() => { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"); const r = g.createRadialGradient(128, 128, 20, 128, 128, 128); r.addColorStop(0, "#fff"); r.addColorStop(0.45, "#777"); r.addColorStop(1, "#000"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })();
const floor = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), new THREE.MeshStandardMaterial({ color: 0x0f1215, roughness: 0.42, metalness: 0.25, envMapIntensity: 0.08, alphaMap: fade, transparent: true, depthWrite: false }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; world.add(floor);
scene.fog = null;

// lane beds, day marks, a start line and a finish gate
const bedMat = new THREE.MeshStandardMaterial({ color: 0x262b31, roughness: 0.35, metalness: 0.5, envMapIntensity: 0.9 });
for (const z of [Z, -Z]) { const bed = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, 0.04, 0.62), bedMat); bed.position.set(0, 0.02, z); bed.receiveShadow = true; world.add(bed); }
const markMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.07 });
for (let i = 1; i < 10; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.002, 2.1), markMat); m.position.set(-W / 2 + (i * W) / 10, 0.045, 0); world.add(m); }
const postMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xcfe3f5, emissiveIntensity: 1.2 });
for (let dday = 0; dday <= 250; dday += 50) for (const z of [-1.12, 1.12]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 10), postMat); m.position.set(-W / 2 + (dday / 250) * W, 0.17, z); world.add(m); }
const lineMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.6 });
const startLine = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.01, 2.1), lineMat); startLine.position.set(-W / 2, 0.05, 0); world.add(startLine);
const dome = new THREE.Mesh(new THREE.SphereGeometry(60, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: "varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: "varying vec3 p; void main(){ float h = normalize(p).y; vec3 dark = vec3(0.035,0.04,0.046); vec3 glow = vec3(0.09,0.12,0.16); float g = exp(-pow((h - 0.02) * 9.0, 2.0)); gl_FragColor = vec4(mix(dark, glow, g), 1.0); }" }));
scene.add(dome);
const gate = new THREE.Group(); world.add(gate); gate.position.x = W / 2;
const gateMat = new THREE.MeshStandardMaterial({ color: 0xdfe3e6, metalness: 0.9, roughness: 0.25 });
const archMat = new THREE.MeshStandardMaterial({ color: 0xfff1d6, emissive: 0xffc46b, emissiveIntensity: 1.6, roughness: 0.3 });
const arch = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.06, 16, 80, Math.PI), archMat); arch.rotation.y = Math.PI / 2; arch.position.y = 0.02; gate.add(arch);
const archLight = new THREE.PointLight(0xffc46b, 3, 5, 2); archLight.position.set(-0.3, 1.2, 0); gate.add(archLight);
const finishGlow = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.012, 2.1), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1 })); finishGlow.position.y = 0.05; gate.add(finishGlow);

// ---------- the two racers ----------
function robotModel() {
  const g = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: 0xffc05a, metalness: 0.6, roughness: 0.3, emissive: 0x6a3a00, emissiveIntensity: 0.3 });
  const shell = new THREE.MeshStandardMaterial({ color: 0xf3efe6, metalness: 0.2, roughness: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x101214, metalness: 0.4, roughness: 0.25 });
  const glow = new THREE.MeshStandardMaterial({ color: ROBOT, emissive: ROBOT, emissiveIntensity: 3 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.12, 8, 24), gold); body.position.y = 0.26;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 20), shell); head.position.y = 0.55; head.scale.set(1, 0.9, 1);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.154, 32, 16, Math.PI - 0.8, 1.6, 1.2, 0.66), dark); visor.position.y = 0.55; visor.scale.set(1, 0.9, 1);
  g.userData.eyes = [];
  for (const z of [-0.048, 0.048]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.02, 16, 10), glow); e.position.set(0.15, 0.56, z); g.add(e); g.userData.eyes.push(e); }
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.12, 8), dark); stalk.position.y = 0.73;
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 10), glow); tip.position.y = 0.8;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.06, 32), dark); base.position.y = 0.04;
  g.add(body, head, visor, stalk, tip, base);
  g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  return g;
}
function coinModel() {
  const g = new THREE.Group();
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d");
  x.fillStyle = "#7cc0f5"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "#e6f3fd"; x.lineWidth = 14; x.beginPath(); x.arc(128, 128, 104, 0, 7); x.stroke();
  x.fillStyle = "#e6f3fd"; x.font = "700 150px Barlow, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("$", 128, 138);
  const face = new THREE.CanvasTexture(c); face.colorSpace = THREE.SRGBColorSpace;
  const side = new THREE.MeshStandardMaterial({ color: 0x7cc0f5, metalness: 0.6, roughness: 0.3, emissive: 0x0b3a66, emissiveIntensity: 0.35 });
  const edge = new THREE.MeshStandardMaterial({ color: 0xd8ecfb, metalness: 0.85, roughness: 0.22 });
  const top = new THREE.MeshStandardMaterial({ map: face, metalness: 0.4, roughness: 0.35, emissive: 0x0b3a66, emissiveIntensity: 0.25 });
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.06, 40), i === 5 ? [edge, top, side] : [i % 2 ? edge : side, side, side]);
    m.position.set(Math.sin(i * 1.7) * 0.012, 0.035 + i * 0.065, Math.cos(i * 2.3) * 0.012); m.castShadow = true; g.add(m);
  }
  return g;
}
function strip(mat) {
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(DAYS * 2 * 3), 3));
  const idx = []; for (let i = 0; i < DAYS - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  geo.setIndex(idx); const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; return m;
}
function lane(z, hex, model) {
  const side = new THREE.MeshStandardMaterial({ color: hex, metalness: 0.2, roughness: 0.45, transparent: true, opacity: 0.92, side: THREE.DoubleSide, envMapIntensity: 0.6 });
  const front = strip(side), back = strip(side);
  const top = strip(new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.55, metalness: 0.3, roughness: 0.3, side: THREE.DoubleSide }));
  const racer = model(); racer.scale.setScalar(1.45); const light = new THREE.PointLight(hex, 1.2, 2.2, 2);
  const g = new THREE.Group(); g.add(front, back, top, racer, light); g.position.z = z; world.add(g);
  return { front, back, top, racer, light };
}
const robotLane = lane(Z, ROBOT, robotModel), holdLane = lane(-Z, HOLD, coinModel);

// a glass sheet at $10,000: above it a racer is ahead of where it started, below it behind
const even = new THREE.Mesh(new THREE.PlaneGeometry(W, 2.0), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false }));
even.rotation.x = -Math.PI / 2; world.add(even);
const evenEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(W, 2.0)), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }));
evenEdge.rotation.x = -Math.PI / 2; world.add(evenEdge);
// a small amber pin wherever the robot traded and paid a fee
const pinGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.32, 16), pinMat = new THREE.MeshStandardMaterial({ color: ROBOT, emissive: ROBOT, emissiveIntensity: 2.2 });
const pins = new THREE.Group(); world.add(pins);
// a ring that pulses out from the winner at the finish
const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.025, 8, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
ring.rotation.x = Math.PI / 2; world.add(ring);
let ringT = -1;

// ---------- state ----------
let speed = 1;
let run = null, frame = 0, picked = null, scale = 1, shareText = "";
const cam = { y: 0.4, d: 9, x: -W / 2 + 0.6 };
const score = { calls: 0, right: 0 };
try { Object.assign(score, JSON.parse(localStorage.getItem("mhf-race") || "{}")); } catch (e) {}
const BASE = 0.05;
const yOf = (v) => Math.max(((v / START - 1) / scale) * H * 0.5 + H * 0.5, 0) * 0.9 + BASE; // $10,000 sits at mid height
const xOf = (i) => -W / 2 + (i / (DAYS - 1)) * W;

function placeEven() { const y = yOf(START); even.position.set(0, y, 0); evenEdge.position.set(0, y, 0); even.visible = evenEdge.visible = !!run; }
function draw(l, series, upto) {
  const f = l.front.geometry.attributes.position.array, b = l.back.geometry.attributes.position.array, t = l.top.geometry.attributes.position.array;
  for (let i = 0; i < DAYS; i++) {
    const k = Math.min(i, upto), x = xOf(k), y = series ? yOf(series[k]) : yOf(START) * Math.min(1, 0.02 + k * 0);
    f.set([x, BASE, D, x, y, D], i * 6); b.set([x, BASE, -D, x, y, -D], i * 6); t.set([x, y, D, x, y, -D], i * 6);
  }
  for (const m of [l.front, l.back, l.top]) { m.geometry.attributes.position.needsUpdate = true; m.geometry.computeVertexNormals(); }
  const x = xOf(upto), y = series ? yOf(series[upto]) : BASE;
  l.racer.position.set(x, y + 0.01, 0); l.light.position.set(x + 0.3, y + 0.6, 0);
  const prev = series && upto > 2 ? yOf(series[upto - 3]) : y;
  l.racer.rotation.z = 0; // racers stay upright on the ridge
}

// ---------- framing: the shot always fits a box on screen, clear of the words and the verdict ----------
function box() {
  const w = stage.clientWidth, h = stage.clientHeight, narrow = w < 720, s = stage.getBoundingClientRect();
  const r = (el) => el.getBoundingClientRect(), state = stage.dataset.state;
  if (narrow) {
    const top = (state === "ask" ? r($("#race-h")).bottom : state === "running" ? r($("#vs")).bottom + 22 : r($(".running")).bottom) - s.top + 4;
    const card = $("#race-result");
    const bottom = state === "ask" ? r($(".ask")).top - s.top + 30 : state === "done" && !card.hidden ? r(card).top - s.top - 4 : r($(".ctl")).top - s.top - 4;
    return { x: 0, y: top, w, h: Math.max(bottom - top, 160) };
  }
  const left = state === "running" ? Math.max(w * 0.3, 380) : Math.max(w * 0.42, 500);
  return { x: left, y: h * (state === "running" ? 0.3 : 0.18), w: w - left - 8, h: h * (state === "running" ? 0.68 : 0.8) };
}
function frameCamera(t) {
  const w = stage.clientWidth, h = stage.clientHeight, b = box(), aspect = b.w / b.h;
  const f = Math.floor(frame), racing = run && !run.done;
  // before the start: close on the racers; during the race: follow the leaders; after: the whole track
  let x0 = -W / 2 - 0.4, x1 = W / 2 + 0.4, lo = START, hi = START, look;
  if (!run) { x0 = -W / 2 - 0.35; x1 = -W / 2 + 0.9; look = -W / 2 + 0.3; }
  else {
    // during the race the camera rides just ahead of the racers, looking back at them, so they stay
    // big and the days behind them run away into the dark; after it, the whole track from the side
    const from = racing ? Math.max(0, f - 45) : DAYS - 110, to = racing ? f : DAYS - 1;
    x0 = xOf(from) - 0.2; x1 = racing ? xOf(to) + 0.55 : W / 2 + 0.5;
    for (let i = from; i <= to; i++) { lo = Math.min(lo, run.r.robot[i], run.r.hold[i]); hi = Math.max(hi, run.r.robot[i], run.r.hold[i]); }
    look = racing ? xOf(to) - 0.35 : (x0 + x1) / 2;
  }
  const yLo = 0, yHi = (run ? yOf(hi) : BASE) + 1.25, k = still ? 1 : run && !racing ? 0.035 : 0.06;
  cam.x += (look - cam.x) * k; cam.y += ((yLo + yHi) * 0.42 - cam.y) * k;
  const ang = (!run ? -1.0 : racing ? 1.12 : -0.8) + (reduce || still ? 0 : Math.sin(t / 9000) * 0.06);
  const pitch = !run ? 0.2 : racing ? 0.24 : 0.3;
  const corners = [];
  for (const x of [x0, x1]) for (const y of [yLo, yHi]) for (const z of (run ? [-1.0, 1.0] : [-0.95, 0.95])) corners.push(new THREE.Vector3(x, y, z));
  camera.aspect = aspect; camera.clearViewOffset(); camera.updateProjectionMatrix();
  const place = (d) => { camera.position.set(cam.x + Math.sin(ang) * d, cam.y + d * pitch, Math.cos(ang) * d); camera.lookAt(cam.x, cam.y, 0); camera.updateMatrixWorld(); };
  let d = cam.d;
  for (let i = 0; i < 6; i++) {
    place(d); let m = 0;
    for (const c of corners) { const v = c.clone().project(camera); if (v.z < 1) m = Math.max(m, Math.abs(v.x), Math.abs(v.y)); }
    d *= Math.min(Math.max(m / 0.9, 0.6), 1.6);
  }
  cam.d += (Math.max(d, 2.2) - cam.d) * k;
  place(cam.d);
  camera.setViewOffset(b.w, b.h, -b.x, -b.y, w, h);
  camera.updateProjectionMatrix();
}
function resize() { if (!renderer) return; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(stage.clientWidth, stage.clientHeight, false); }
addEventListener("resize", resize);

// ---------- labels over the scene ----------
const day = $("#race-day"), bar = $("#race-bar i");
const money = (v) => "$" + Math.round(v).toLocaleString("en-US");
function screenOf(l) { const p = l.racer.getWorldPosition(new THREE.Vector3()); p.y += 0.85; const v = p.project(camera); return { x: (v.x * 0.5 + 0.5) * stage.clientWidth, y: (-v.y * 0.5 + 0.5) * stage.clientHeight }; }
function placeTags() { // the $10,000 label rides the glass sheet's near corner
  const e = even.getWorldPosition(new THREE.Vector3()); e.x = -W / 2; e.z = 1.0; const v = e.project(camera);
  $("#even-tag").style.transform = `translate(${Math.max(8, (v.x * 0.5 + 0.5) * stage.clientWidth - 70)}px,${(-v.y * 0.5 + 0.5) * stage.clientHeight - 10}px)`;
}

function tick(t) {
  requestAnimationFrame(tick);
  if (!renderer) return;
  if (run && !run.stop && frame < DAYS - 1) frame = Math.min(DAYS - 1, frame + (reduce ? DAYS : 1.4 * speed));
  const f = Math.floor(frame);
  draw(robotLane, run && run.r.robot, run ? f : 0); draw(holdLane, run && run.r.hold, run ? f : 0);
  const blink = still ? 1 : (t % 3200) < 120 ? 0.15 : 1; robotLane.racer.userData.eyes.forEach((e) => (e.scale.y = blink));
  if (!run) { const bob = reduce || still ? 0 : Math.sin(t / 380) * 0.03; robotLane.racer.position.y += Math.max(bob, 0); holdLane.racer.rotation.y = still ? 0.4 : t / 1800; }
  else holdLane.racer.rotation.y = still ? 0.4 : t / 900;
  placeEven(); gate.visible = !!run && (run.done || frame < DAYS * 0.55);
  if (run) pins.children.forEach((m) => (m.visible = m.userData.day <= f));
  if (ringT >= 0) { ringT += 0.016; const k = Math.min(ringT / 1.2, 1); ring.scale.setScalar(1 + k * 4); ring.material.opacity = 0.95 * (1 - k); if (k >= 1) ringT = -1; }
  if (run) {
    $("#vs-robot").textContent = money(run.r.robot[f]); $("#vs-hold").textContent = money(run.r.hold[f]);
    $("#vs-fee").textContent = `${money(run.r.fees[f])} fees`;
    const lead = run.r.robot[f] - run.r.hold[f]; $("#vs").dataset.lead = lead > 0 ? "robot" : "hold";
    day.textContent = `Day ${f + 1} of ${DAYS}`; bar.style.width = `${((f + 1) / DAYS) * 100}%`;
    if (f === DAYS - 1 && !run.done) finish();
  }
  frameCamera(t);
  robotLane.racer.rotation.y += ((run ? 0 : Math.atan2(-(camera.position.z - Z), camera.position.x - robotLane.racer.position.x)) - robotLane.racer.rotation.y) * (still ? 1 : 0.08);
  renderer.render(scene, camera);
  placeTags();
}

function start(choice) {
  picked = choice; speed = 1; $("#ctl-fast").textContent = "Faster"; $("#ctl-fast").setAttribute("aria-pressed", false);
  const seed = still ? +(params.get("seed") || 7) : (Math.random() * 2 ** 31) | 0;
  const r = race(seed), all = r.robot.concat(r.hold);
  scale = Math.max(...all.map((v) => Math.abs(v / START - 1)), 0.3);
  run = { r, done: false }; frame = 0;
  pins.clear();
  for (const d of r.marks) { const m = new THREE.Mesh(pinGeo, pinMat); m.position.set(xOf(d), 0.2, Z + 0.36); m.userData.day = d; pins.add(m); }
  if (still) { const d = +(params.get("day") || DAYS); frame = Math.min(DAYS, d) - 1; if (d < DAYS) run.stop = true; }
  stage.dataset.state = "running"; $("#race-result").hidden = true;
  $("#your-pick").textContent = `Your pick: ${choice === "robot" ? "the robot" : "just holding"}`;
  if (!renderer) { frame = DAYS - 1; finish(); } // no 3D on this device: go straight to the verdict
}
function countUp(el, to, text) {
  if (still || reduce) { el.textContent = text(to); return; }
  const t0 = performance.now();
  const step = (t) => { const k = Math.min(1, (t - t0) / 700), e = 1 - (1 - k) ** 3; el.textContent = text(to * e); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function finish() {
  run.done = true;
  const a = Math.round(run.r.robot[DAYS - 1]), b = Math.round(run.r.hold[DAYS - 1]), robotWon = a > b;
  const right = picked === (robotWon ? "robot" : "hold");
  if (!still) { score.calls++; score.right += right; try { localStorage.setItem("mhf-race", JSON.stringify(score)); } catch (e) {} }
  const you = $("#res-you"); you.textContent = right ? "You called it" : "Not this time"; you.dataset.right = right;
  const who = robotWon ? "The robot" : "Holding";
  countUp($("#res-head"), Math.abs(a - b), (v) => `${who} wins by ${money(v)}`);
  $("#res-robot").textContent = money(a); $("#res-hold").textContent = money(b);
  $("#res-trades").textContent = `${run.r.trades} trades · ${money(run.r.fees[DAYS - 1])} fees`;
  $("#res-tally").textContent = score.calls ? `You've called ${score.right} of ${score.calls} right.` : "";
  $("#race-result").hidden = false; stage.dataset.state = "done";
  const wl = robotWon ? robotLane : holdLane; ring.position.set(wl.racer.position.x, wl.racer.position.y + 0.05, robotWon ? Z : -Z); ringT = still ? 0.35 : 0;
  shareText = `${right ? "I called it" : "I got it wrong"}: ${who.toLowerCase()} won by ${money(Math.abs(a - b))} in Mini Hedge Fund's 250-day race. Your turn:`;
}

document.querySelectorAll("[data-call]").forEach((b) => b.addEventListener("click", () => start(b.dataset.call)));
$("#res-again").addEventListener("click", () => { run = null; frame = 0; stage.dataset.state = "ask"; $("#race-result").hidden = true; });

$("#ctl-fast").addEventListener("click", () => { speed = speed === 1 ? 3 : 1; $("#ctl-fast").setAttribute("aria-pressed", speed > 1); $("#ctl-fast").textContent = speed > 1 ? "Normal speed" : "Faster"; });
$("#ctl-skip").addEventListener("click", () => { if (run && !run.done) frame = DAYS - 1; });
$("#res-share").addEventListener("click", async () => {
  const url = location.origin + location.pathname, btn = $("#res-share");
  try { if (navigator.share) await navigator.share({ text: shareText, url }); else { await navigator.clipboard.writeText(`${shareText} ${url}`); btn.textContent = "Copied"; setTimeout(() => (btn.textContent = "Share"), 1600); } } catch (e) {}
});

resize();
if (still && params.get("pick")) start(params.get("pick"));
requestAnimationFrame(tick);
