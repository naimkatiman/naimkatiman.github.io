// The race on Mini Hedge Fund's page: call the winner, then watch 250 days of made-up prices play out.
// Money shapes the land: each racer runs on a path that climbs when it gains and sinks below the
// water line, which is the $10,000 it started with, when it loses. The robot is a plain version of
// the fund's Daily Trend rule (20-day and 50-day averages), charged 0.26% fee and 0.05% slippage per
// trade, against simply buying and holding.
import * as THREE from "./three.module.min.js";
import { ROBOT, HOLD, loadRacers, pose, sky, hills, gate } from "./world.js";

const DAYS = 250, WARM = 60, FEE = 0.0026, SLIP = 0.0005, START = 10000;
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
    if (up && !units) { const fee = cash * (FEE + SLIP); paid += fee; units = cash * (1 - FEE) / (px[i] * (1 + SLIP)); cash = 0; trades++; marks.push({ day: i - WARM, fee, side: "bought" }); }
    else if (!up && units) { const fee = units * px[i] * (FEE + SLIP); paid += fee; cash = units * px[i] * (1 - SLIP) * (1 - FEE); units = 0; trades++; marks.push({ day: i - WARM, fee, side: "sold" }); }
    robot.push(cash + units * px[i]); fees.push(paid);
    hold.push(START * (1 - FEE) * px[i] / buy);
  }
  return { robot, hold, trades, marks, fees };
}
function race(seed) { // keep races believable: holding ends between -45% and +90%
  for (let k = 0; k < 40; k++) { const r = raceOnce(seed + k * 7919); const h = r.hold[DAYS - 1] / START; if (h > 0.55 && h < 1.9) return r; }
  return raceOnce(seed);
}

// ---------- renderer and light ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.2; renderer.outputColorSpace = THREE.SRGBColorSpace;
} catch (e) { stage.classList.add("flat"); }
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x141a26, 30, 95);
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400);
const W = 40, H = 2.6, ZR = -0.8, ZH = 0.8; // track length, height of a full swing, the two lanes (robot left, holding right, as in the VS bar)

if (renderer) { // soft panels of light baked into a reflection map, so metal looks like metal
  const env = new THREE.Scene(), panel = (c, x, y, z, s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(0xffffff, 0, 8, 2, 8); panel(0xffd9a0, -8, 3, 4, 6); panel(0x9cc8f0, 8, 2, -5, 6); panel(0x222222, 0, -6, 0, 12);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(env, 0.04).texture;
}
scene.add(new THREE.HemisphereLight(0x9fb6d8, 0x1a120c, 0.6));
const sun = new THREE.DirectionalLight(0xffe0b8, 2.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); sun.shadow.bias = -0.0005;
scene.add(sun, sun.target);
const rim = new THREE.DirectionalLight(0xffc89a, 2.4); rim.position.set(-20, 8, -14); scene.add(rim);
sky(scene); hills(scene, W / 2);

// ---------- the land: a height field shaped by both racers' money ----------
const NX = 260, NZ = 56, Z0 = -7, Z1 = 7, X0 = -6, X1 = W + 8;
const land = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, NX - 1, NZ - 1); land.rotateX(-Math.PI / 2); land.translate((X0 + X1) / 2, 0, (Z0 + Z1) / 2);
const landCol = new Float32Array(NX * NZ * 3); land.setAttribute("color", new THREE.BufferAttribute(landCol, 3));
const ground = new THREE.Mesh(land, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.0 }));
ground.receiveShadow = true; scene.add(ground);
const noise = (x, z) => Math.sin(x * 0.37 + z * 0.9) * 0.18 + Math.sin(x * 0.11 - z * 0.47) * 0.28 + Math.sin(z * 1.7 + x * 0.05) * 0.08;
const water = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x1d5a8a, metalness: 0.2, roughness: 0.12, transparent: true, opacity: 0.62, emissive: 0x0a2a44, emissiveIntensity: 0.5 }));
water.rotation.x = -Math.PI / 2; water.position.y = -0.02; scene.add(water);

// the path each racer runs on: a lit strip along the top of its ridge, laid as it runs
function path(hex) {
  const N = DAYS * 4, geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  const idx = [];
  for (let i = 0; i < DAYS - 1; i++) for (const [u, v] of [[1, 2], [0, 1], [2, 3]]) { const a = i * 4 + u, b = i * 4 + v, c = a + 4, d = b + 4; idx.push(a, c, b, b, c, d); }
  geo.setIndex(idx);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 1.1, roughness: 0.35, metalness: 0.2, side: THREE.DoubleSide }));
  m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; scene.add(m); return m;
}
const robotPath = path(ROBOT), holdPath = path(HOLD);

let run = null, frame = 0, picked = null, scale = 1, speed = 1, shareText = "";
const xOf = (i) => (i / (DAYS - 1)) * W;
const hOf = (v) => ((v / START - 1) / scale) * H; // $10,000 is the water line
function laneH(series, upto, x) {
  if (!series) return 0.12;
  const i = (x / W) * (DAYS - 1); if (i < 0) return 0.12; if (i > upto) return 0.12;
  const a = Math.floor(i), b = Math.min(a + 1, upto), t = i - a;
  return hOf(series[a]) * (1 - t) + hOf(series[b]) * t;
}
const sand = new THREE.Color(0x8a6a44), grass = new THREE.Color(0x3f6a4a), high = new THREE.Color(0x9c8a5a), deep = new THREE.Color(0x0f3a4a), gold = new THREE.Color(0xc58a2a), blue = new THREE.Color(0x2f6fa8);
function shapeLand(upto) {
  const pos = land.attributes.position.array, rs = run && run.r.robotS, hs = run && run.r.holdS, c = new THREE.Color();
  for (let k = 0, n = pos.length / 3; k < n; k++) {
    const x = pos[k * 3], z = pos[k * 3 + 2];
    const base = 0.32 + noise(x, z) * (Math.abs(z) > 2.0 ? 1.6 : 0.35) + Math.max(0, Math.abs(z) - 3.4) * 0.7;
    const wr = Math.exp(-((z - ZR) ** 2) / 0.22), wh = Math.exp(-((z - ZH) ** 2) / 0.22);
    const hr = laneH(rs, upto, x), hh = laneH(hs, upto, x);
    let y = base * (1 - Math.max(wr, wh)) + hr * wr + hh * wh;
    if (x < 0 || x > W) y = Math.max(y, base);
    pos[k * 3 + 1] = y;
    c.copy(y < 0 ? deep : y < 0.22 ? sand : grass); if (y > 1.2) c.lerp(high, Math.min(1, (y - 1.2) / 1.5));
    c.lerp(gold, wr * 0.35); c.lerp(blue, wh * 0.35);
    landCol.set([c.r, c.g, c.b], k * 3);
  }
  land.attributes.position.needsUpdate = true; land.attributes.color.needsUpdate = true; land.computeVertexNormals();
  for (const [m, series, z] of [[robotPath, rs, ZR], [holdPath, hs, ZH]]) {
    const a = m.geometry.attributes.position.array;
    for (let i = 0; i < DAYS; i++) { const k = Math.min(i, upto), x = xOf(k), y = series ? laneH(series, upto, x) + 0.09 : 0.15; a.set([x, y - 0.5, z + 0.2, x, y, z + 0.2, x, y, z - 0.2, x, y - 0.5, z - 0.2], i * 12); }
    m.geometry.attributes.position.needsUpdate = true; m.geometry.computeVertexNormals(); m.visible = !!run;
  }
}

// fee flags: a small amber flag where the robot traded; tap one to see what it cost
const posts = new THREE.Group(); scene.add(posts);
const postMat = new THREE.MeshStandardMaterial({ color: ROBOT, emissive: ROBOT, emissiveIntensity: 1.8 });
const poleMat = new THREE.MeshStandardMaterial({ color: 0xdedede, metalness: 0.6, roughness: 0.3 });
function makePost(m) {
  const g = new THREE.Group(), pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.5, 8), poleMat), flag = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.36, 0.04), postMat);
  pole.position.y = 0.75; flag.position.set(0.31, 1.3, 0); g.add(pole, flag); g.userData = m; g.traverse((o) => (o.castShadow = true));
  const x = xOf(m.day); g.position.set(x, Math.max(0, laneH(run.r.robotS, DAYS - 1, x)), ZR + 0.55); g.visible = false; posts.add(g);
}
const gateG = gate(W); scene.add(gateG);

// ---------- racers ----------
let robot = null, coin = null;
const ready = renderer ? loadRacers().then((r) => { robot = r.robot; coin = r.coin; scene.add(robot, coin); for (const m of [robot, coin]) m.scale.setScalar(1.25); stage.dataset.ready = "1"; window.__raceReadyAt = performance.now(); }) : Promise.resolve();

// ---------- camera: close at the start, behind and above the racers during the race, from the finish after ----------
const cam = { p: new THREE.Vector3(-6, 2, -1), l: new THREE.Vector3(0, 0.6, 0), yaw: 0 };
function want() {
  const narrow = stage.clientWidth < 720, f = Math.floor(frame);
  let p, l;
  if (!run) { // before the start: the two racers side by side at the line, turned to you
    p = narrow ? new THREE.Vector3(-5.8, 1.6, -0.5) : new THREE.Vector3(-4.0, 1.6, -2.2); l = narrow ? new THREE.Vector3(0, 0.85, 0) : new THREE.Vector3(0.8, 0.9, 0);
  } else if (!run.done) { // racing: a chase camera behind and above, looking down the track to the gate
    const x = xOf(f), y = Math.max(0, (laneH(run.r.robotS, f, x) + laneH(run.r.holdS, f, x)) / 2);
    p = narrow ? new THREE.Vector3(x - 7.6, y + 3.8, 0.35) : new THREE.Vector3(x - 5.4, y + 2.8, 2.0); l = new THREE.Vector3(x + (narrow ? 1.2 : 2.2), y + 0.4, 0);
  } else { // after: from beyond the gate, looking back at the racers and the land the race made
    const y = Math.max(0, (hOf(run.r.robotS[DAYS - 1]) + hOf(run.r.holdS[DAYS - 1])) / 2);
    p = narrow ? new THREE.Vector3(W + 1.5, y + 4.2, 10.5) : new THREE.Vector3(W + 1.2, y + 3.4, 8.8); l = new THREE.Vector3(W - (narrow ? 1.8 : 3.2), y + 0.5, 0);
  }
  // drag to look around: swing the camera round the point it looks at
  const d = p.clone().sub(l); d.applyAxisAngle(new THREE.Vector3(0, 1, 0), cam.yaw); p = l.clone().add(d);
  return { p, l };
}
// after the race: fit both racers into the part of the screen the verdict card leaves free
function fitDone() {
  const narrow = stage.clientWidth < 720, w2 = stage.clientWidth, h2 = stage.clientHeight;
  const card = $("#race-result").getBoundingClientRect(), st = stage.getBoundingClientRect();
  const box = narrow ? { x0: 0.06, x1: 0.94, y0: ($(".running").getBoundingClientRect().bottom - st.top + 10) / h2, y1: (card.top - st.top - 8) / h2 } : { x0: (card.right - st.left + 30) / w2, x1: 0.96, y0: 0.24, y1: 0.94 };
  const pts = [];
  for (const m of [robot, coin]) { pts.push(m.position.clone(), m.position.clone().add(new THREE.Vector3(0, 1.7, 0))); }
  pts.push(new THREE.Vector3(W, 0, 2.4), new THREE.Vector3(W - 3, 0, -1.5));
  const dir = new THREE.Vector3(0.55, 0.42, 0.72).normalize(), L = robot.position.clone().add(coin.position).multiplyScalar(0.5).add(new THREE.Vector3(0, 0.7, 0));
  let d = 9; camera.aspect = w2 / h2; camera.clearViewOffset(); camera.updateProjectionMatrix();
  for (let i = 0; i < 10; i++) {
    camera.position.copy(L).addScaledVector(dir, d); camera.lookAt(L); camera.updateMatrixWorld();
    let x0 = 1, x1 = -1, y0 = 1, y1 = -1;
    for (const q of pts) { const v = q.clone().project(camera); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    const tx0 = box.x0 * 2 - 1, tx1 = box.x1 * 2 - 1, ty0 = 1 - box.y1 * 2, ty1 = 1 - box.y0 * 2;
    const k = Math.max((x1 - x0) / (tx1 - tx0), (y1 - y0) / (ty1 - ty0));
    // move the look point so the racers' centre lands on the box's centre, then size the shot
    const half = Math.tan((camera.fov * Math.PI) / 360) * d, right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
    L.addScaledVector(right, (((x0 + x1) / 2 - (tx0 + tx1) / 2) * half * camera.aspect)).addScaledVector(up, (((y0 + y1) / 2 - (ty0 + ty1) / 2) * half));
    d *= Math.min(Math.max(k / 0.9, 0.6), 1.6);
  }
  return { p: L.clone().addScaledVector(dir, d), l: L };
}
function frameCamera() {
  const done = run && run.done && robot, w = done ? fitDone() : want(), k = still ? 1 : done ? 0.05 : 0.07;
  if (done && cam.yaw) { const dd = w.p.clone().sub(w.l); dd.applyAxisAngle(new THREE.Vector3(0, 1, 0), cam.yaw); w.p.copy(w.l).add(dd); }
  cam.p.lerp(w.p, k); cam.l.lerp(w.l, k);
  camera.position.copy(cam.p); camera.lookAt(cam.l);
  sun.position.set(cam.l.x - 6, 12, cam.l.z + 7); sun.target.position.copy(cam.l); rim.position.set(cam.l.x + 14, 7, cam.l.z - 3);
  const narrow = stage.clientWidth < 720, state = stage.dataset.state, w2 = stage.clientWidth, h2 = stage.clientHeight;
  camera.aspect = w2 / h2;
  // on a wide screen the words sit on the left, so the scene's centre moves right
  if (done) camera.clearViewOffset();
  else if (!narrow) camera.setViewOffset(w2, h2, -w2 * (state === "running" ? 0.1 : 0.2), 0, w2, h2);
  else camera.setViewOffset(w2, h2, 0, state === "ask" ? -h2 * 0.08 : -h2 * 0.04, w2, h2);
  camera.updateProjectionMatrix();
}
function resize() { if (!renderer) return; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(stage.clientWidth, stage.clientHeight, false); }
addEventListener("resize", resize);

// drag to look around, tap a fee flag to see what it cost
let down = null;
canvas.addEventListener("pointerdown", (e) => { down = { x: e.clientX, yaw: cam.yaw, moved: false }; });
addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 6) down.moved = true; cam.yaw = Math.max(-1.1, Math.min(1.1, down.yaw - dx * 0.006)); });
addEventListener("pointerup", (e) => {
  if (down && !down.moved && run) {
    const r = canvas.getBoundingClientRect(), v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(v, camera);
    const hit = ray.intersectObjects(posts.children.filter((p) => p.visible), true)[0];
    if (hit) { let g = hit.object; while (g.parent !== posts) g = g.parent; showTip(g, e.clientX - r.left, e.clientY - r.top); }
  }
  down = null;
});
const tip = $("#fee-tip");
function showTip(g, x, y) {
  const m = g.userData; tip.textContent = `Day ${m.day + 1}: the robot ${m.side}, and paid ${money(m.fee)} in fees`;
  tip.style.transform = `translate(${Math.max(8, Math.min(x - 110, stage.clientWidth - 240))}px,${y - 56}px)`; tip.hidden = false; clearTimeout(tip.t); tip.t = setTimeout(() => (tip.hidden = true), 2600);
}

// ---------- labels over the scene ----------
const day = $("#race-day"), bar = $("#race-bar i");
const money = (v) => "$" + Math.round(v).toLocaleString("en-US");
const pops = [];
function popFee(m) { // a "−$14 fee" that floats up from the robot when it pays a fee
  const el = document.createElement("span"); el.className = "pop"; el.setAttribute("aria-hidden", "true"); el.textContent = `−${money(m.fee)} fee`; stage.appendChild(el); pops.push({ el, t: 0 });
}
const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.04, 8, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
ring.rotation.x = Math.PI / 2; scene.add(ring);

let lastT = 0, stumble = 0, nextMark = 0, ringT = -1;
function tick(tms) {
  requestAnimationFrame(tick);
  if (!renderer) return;
  const t = tms / 1000, dt = Math.min(0.05, t - lastT || 0.016); lastT = t;
  if (run && !run.stop && frame < DAYS - 1) frame = Math.min(DAYS - 1, frame + (reduce ? DAYS : 60 * dt * 1.25 * speed));
  const f = Math.floor(frame);
  if (!down) cam.yaw *= still ? 0 : 0.96; // let go and the view swings back
  shapeLand(run ? f : 0);
  if (run) {
    while (nextMark < run.r.marks.length && run.r.marks[nextMark].day <= f) { const m = run.r.marks[nextMark]; posts.children[nextMark].visible = true; nextMark++; if (!still && !run.done && f < DAYS - 1) { stumble = 0.45; popFee(m); } }
    $("#vs-robot").textContent = money(run.r.robot[f]); $("#vs-hold").textContent = money(run.r.hold[f]);
    $("#vs-fee").textContent = `${money(run.r.fees[f])} fees`;
    $("#vs").dataset.lead = run.r.robot[f] > run.r.hold[f] ? "robot" : "hold";
    day.textContent = `Day ${f + 1} of ${DAYS}`; bar.style.width = `${((f + 1) / DAYS) * 100}%`;
    if (f === DAYS - 1 && !run.done && !run.stop) finish();
  }
  if (robot) {
    const x = run ? xOf(f) : -0.2;
    const spread = run ? Math.min(1, frame / 12) : 0, zr = -0.55 + (ZR + 0.55) * spread, zh = 0.55 + (ZH - 0.55) * spread; // side by side for the start photo, then into their lanes
    robot.position.set(x, run ? laneH(run.r.robotS, f, x) : 0.12, zr); coin.position.set(x, run ? laneH(run.r.holdS, f, x) : 0.12, zh);
    const faceCam = !run || run.done;
    for (const m of [robot, coin]) { const toCam = Math.atan2(-(camera.position.z - m.position.z), camera.position.x - m.position.x); m.rotation.y += ((faceCam ? toCam : 0) - m.rotation.y) * (still ? 1 : 0.1); }
    stumble = Math.max(0, stumble - dt);
    const won = run && run.done ? run.robotWon : null;
    pose(robot, still ? 0.3 : t, !run ? "idle" : run.done ? (won ? "win" : "lose") : stumble > 0 ? "stumble" : "run", stumble / 0.45);
    pose(coin, still ? 0.6 : t + 0.4, !run ? "idle" : run.done ? (won ? "lose" : "win") : "run");
  }
  if (ringT >= 0) { ringT += dt; const k = Math.min(ringT / 1.4, 1); ring.scale.setScalar(1 + k * 5); ring.material.opacity = 0.9 * (1 - k); if (k >= 1) ringT = -1; }
  for (let i = pops.length - 1; i >= 0; i--) {
    const p = pops[i]; p.t += dt; const v = robot.position.clone(); v.y += 2.1 + p.t * 0.8; v.project(camera);
    p.el.style.transform = `translate(${(v.x * 0.5 + 0.5) * stage.clientWidth - 40}px,${(-v.y * 0.5 + 0.5) * stage.clientHeight}px)`; p.el.style.opacity = String(Math.max(0, 1 - p.t / 1.2));
    if (p.t > 1.2) { p.el.remove(); pops.splice(i, 1); }
  }
  frameCamera();
  if (run && !run.done && robot) {
    const v = new THREE.Vector3(Math.max(0.5, xOf(f) - 1.2), 0, -2.0).project(camera), el = $("#water-tag");
    el.style.transform = `translate(${Math.min(Math.max(8, (v.x * 0.5 + 0.5) * stage.clientWidth - 60), stage.clientWidth - 290)}px,${(-v.y * 0.5 + 0.5) * stage.clientHeight}px)`; el.dataset.on = f < 90 ? "1" : "0";
  } else $("#water-tag").dataset.on = "0";
  renderer.render(scene, camera);
}

async function start(choice) {
  await ready;
  picked = choice; speed = 1; $("#ctl-fast").textContent = "Faster"; $("#ctl-fast").setAttribute("aria-pressed", false);
  const seed = still ? +(params.get("seed") || 7) : (Math.random() * 2 ** 31) | 0;
  const r = race(seed), all = r.robot.concat(r.hold);
  const smooth = (a) => { let e = a[0]; return a.map((v) => (e += (v - e) * 0.35)); };
  r.robotS = smooth(r.robot); r.holdS = smooth(r.hold);
  scale = Math.max(...all.map((v) => Math.abs(v / START - 1)), 0.3);
  run = { r, done: false }; frame = 0; nextMark = 0;
  posts.clear(); r.marks.forEach(makePost);
  if (still) { const d = +(params.get("day") || DAYS); frame = Math.min(DAYS, d) - 1; if (d < DAYS) run.stop = true; }
  stage.dataset.state = "running"; $("#race-result").hidden = true;
  $("#your-pick").textContent = `Your pick: ${choice === "robot" ? "the robot" : "just holding"}`;
  if (stage.clientWidth < 720 && !still) stage.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (!renderer) { frame = DAYS - 1; finish(); } // no 3D on this device: go straight to the verdict
}
function countUp(el, to, text) {
  if (still || reduce) { el.textContent = text(to); return; }
  const t0 = performance.now();
  const step = (t) => { const k = Math.min(1, (t - t0) / 700), e = 1 - (1 - k) ** 3; el.textContent = text(to * e); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const score = { calls: 0, right: 0 };
try { Object.assign(score, JSON.parse(localStorage.getItem("mhf-race") || "{}")); } catch (e) {}
function finish() {
  run.done = true;
  const a = Math.round(run.r.robot[DAYS - 1]), b = Math.round(run.r.hold[DAYS - 1]), robotWon = a > b;
  run.robotWon = robotWon;
  const right = picked === (robotWon ? "robot" : "hold");
  if (!still) { score.calls++; score.right += right; try { localStorage.setItem("mhf-race", JSON.stringify(score)); } catch (e) {} }
  const you = $("#res-you"); you.textContent = right ? "You called it" : "Not this time"; you.dataset.right = right;
  const who = robotWon ? "The robot" : "Holding";
  countUp($("#res-head"), Math.abs(a - b), (v) => `${who} wins by ${money(v)}`);
  $("#res-robot").textContent = money(a); $("#res-hold").textContent = money(b);
  $("#res-trades").textContent = `${run.r.trades} trades · ${money(run.r.fees[DAYS - 1])} fees`;
  $("#res-tally").textContent = score.calls ? `You've called ${score.right} of ${score.calls} right.` : "";
  $("#race-result").hidden = false; stage.dataset.state = "done";
  ring.position.set(W, Math.max(0, hOf((robotWon ? run.r.robotS : run.r.holdS)[DAYS - 1])) + 0.05, robotWon ? ZR : ZH); ringT = still ? 0.4 : 0;
  shareText = `${right ? "I called it" : "I got it wrong"}: ${who.toLowerCase()} won by ${money(Math.abs(a - b))} in Mini Hedge Fund's 250-day race. Your turn:`;
}

document.querySelectorAll("[data-call]").forEach((b) => b.addEventListener("click", () => start(b.dataset.call)));
$("#res-again").addEventListener("click", () => { run = null; frame = 0; posts.clear(); stage.dataset.state = "ask"; $("#race-result").hidden = true; });
$("#ctl-fast").addEventListener("click", () => { speed = speed === 1 ? 3 : 1; $("#ctl-fast").setAttribute("aria-pressed", speed > 1); $("#ctl-fast").textContent = speed > 1 ? "Normal speed" : "Faster"; });
$("#ctl-skip").addEventListener("click", () => { if (run && !run.done) frame = DAYS - 1; });
$("#res-share").addEventListener("click", async () => {
  const url = location.origin + location.pathname, btn = $("#res-share");
  try { if (navigator.share) await navigator.share({ text: shareText, url }); else { await navigator.clipboard.writeText(`${shareText} ${url}`); btn.textContent = "Copied"; setTimeout(() => (btn.textContent = "Share"), 1600); } } catch (e) {}
});

resize();
ready.then(() => { if (still && params.get("pick")) start(params.get("pick")); });
requestAnimationFrame(tick);
