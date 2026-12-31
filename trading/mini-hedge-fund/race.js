// The race on Mini Hedge Fund's page: call the winner, then watch 250 days of made-up prices play out.
// Money is the ground: each racer runs on a track of blocks, one for every 5 days, that sits above the
// bright $10,000 line it started from when it has gained and below it when it has lost. The robot is a plain version of
// the fund's Daily Trend rule (20-day and 50-day averages), charged 0.26% fee and 0.05% slippage per
// trade, against simply buying and holding.
import * as THREE from "./three.module.min.js";
import { ROBOT, HOLD, loadRacers, pose, studio, gate } from "./world.js";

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
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400);
const W = 40, H = 2.6, ZR = -1.25, ZH = 1.25; // track length, height of a full swing, the two lanes (robot left, holding right, as in the VS bar)

if (renderer) { // soft panels of light baked into a reflection map, so metal looks like metal
  const env = new THREE.Scene(), panel = (c, x, y, z, s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(0xffffff, 0, 8, 2, 8); panel(0xffd9a0, -8, 3, 4, 6); panel(0x9cc8f0, 8, 2, -5, 6); panel(0x222222, 0, -6, 0, 12);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(env, 0.04).texture;
}
scene.background = new THREE.Color(0x07090c); scene.fog = new THREE.Fog(0x07090c, 24, 70);
scene.add(new THREE.HemisphereLight(0x8fa6c8, 0x0a0a0a, 0.35));
// one strong key light from above, like a studio lamp, that follows the racers
const sun = new THREE.SpotLight(0xffe2bf, 240, 40, 0.62, 0.55, 1.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004;
scene.add(sun, sun.target);
const rim = new THREE.DirectionalLight(0x9cc8ff, 1.8); scene.add(rim, rim.target); // cool light from the coin's side
const warm = new THREE.DirectionalLight(0xffb45e, 2.2); scene.add(warm, warm.target); // warm light from the robot's side
const floor = studio(scene, W);

// ---------- the ground is money: two tracks of floating blocks, one block for every 5 days ----------
const PER = 5, NB = Math.ceil(DAYS / PER), BL = W / NB;
const blockGeo = (() => { // a block with softly rounded corners and edges, so the light runs along them
  const w = BL * 0.9, d = 0.92, r = 0.07, b = 0.035, sh = new THREE.Shape();
  sh.moveTo(-w / 2 + r, -d / 2); sh.lineTo(w / 2 - r, -d / 2); sh.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r); sh.lineTo(w / 2, d / 2 - r); sh.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2);
  sh.lineTo(-w / 2 + r, d / 2); sh.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r); sh.lineTo(-w / 2, -d / 2 + r); sh.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.16 - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b * 0.8, bevelSegments: 3, curveSegments: 3 });
  g.rotateX(-Math.PI / 2); g.translate(0, -(0.16 - 2 * b) / 2, 0); g.computeVertexNormals(); return g;
})(), ribGeo = new THREE.BoxGeometry(0.05, 1, 0.05);
function track(hex, z, glass) { // solid blocks: the robot's brushed gold, the coin's glossy blue
  const top = new THREE.InstancedMesh(blockGeo, new THREE.MeshStandardMaterial(glass ? { color: 0xffffff, roughness: 0.25, metalness: 0.1, envMapIntensity: 0.8 } : { color: 0xffffff, roughness: 0.38, metalness: 0.45, envMapIntensity: 0.9 }), NB);
  const rib = new THREE.InstancedMesh(ribGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(0.45) }), NB); // a thin stem from the $10,000 line up to each block
  top.castShadow = top.receiveShadow = true; top.frustumCulled = rib.frustumCulled = false; rib.visible = false; scene.add(top, rib); // floating blocks, no stems
  return { top, rib, z, up: new THREE.Color(hex), dn: new THREE.Color(0xe5483b), y: new Float32Array(NB) };
}
const robotTrack = track(ROBOT, ZR, false), holdTrack = track(HOLD, ZH, true);
// the $10,000 line both started from: one thin bright line, and a faint glass sheet so above and below read at a glance
const line = new THREE.Mesh(new THREE.BoxGeometry(W + 2, 0.022, 0.022), new THREE.MeshBasicMaterial({ color: 0xdff3ff }));
line.position.set(W / 2 - 1, 0, 0); scene.add(line);
const sheet = new THREE.Mesh(new THREE.PlaneGeometry(W + 2, 3.6), new THREE.MeshBasicMaterial({ color: 0x9fd4ff, transparent: true, opacity: 0.035, depthWrite: false, side: THREE.DoubleSide }));
sheet.rotation.x = -Math.PI / 2; sheet.position.set(W / 2 - 1, 0, 0); scene.add(sheet);
const startTag = (() => { // "$10,000 start" on the line itself, just ahead of the racers
  const c = document.createElement("canvas"); c.width = 512; c.height = 128; const x = c.getContext("2d");
  x.fillStyle = "rgba(223,243,255,0.95)"; x.beginPath(); x.roundRect(8, 20, 496, 88, 44); x.fill();
  x.fillStyle = "#0b0f18"; x.font = "700 56px Barlow, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("$10,000 start", 256, 66);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, fog: false, sizeAttenuation: false })); s.scale.set(0.12, 0.03, 1); /* the same size on screen however near */ s.renderOrder = 5; scene.add(s); return s;
})();

// a money tag over each racer's head while they run, the same size on screen however near
function moneyTag(hex) {
  const c = document.createElement("canvas"); c.width = 320; c.height = 96; const x = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, fog: false, sizeAttenuation: false }));
  s.scale.set(0.1, 0.03, 1); s.renderOrder = 6; s.visible = false; scene.add(s);
  let shown = "";
  s.userData.set = (text, below) => {
    const key = text + (below ? "-" : "+"); if (key === shown) return; shown = key;
    x.clearRect(0, 0, 320, 96); x.fillStyle = "rgba(11,13,16,0.85)"; x.beginPath(); x.roundRect(6, 10, 308, 76, 38); x.fill();
    x.fillStyle = below ? "#ff8b7d" : hex; x.font = "700 52px Barlow, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 160, 50); tex.needsUpdate = true;
  };
  return s;
}
const robotTag = moneyTag("#ffc552"), coinTag = moneyTag("#b9defb"); // red text while under $10,000, like the blocks
let run = null, frame = 0, picked = null, scale = 1, speed = 1, shareText = "", shot = null;
const xOf = (i) => (i / (DAYS - 1)) * W;
const hOf = (v) => ((v / START - 1) / scale) * H; // $10,000 is the bright line at height 0
const bOf = (x) => Math.max(0, Math.min(NB - 1, Math.floor(x / BL)));
// the height of the block under x: the average of the days in that block that have been raced so far
function blockV(series, upto, b) { // the average money over the days in that block raced so far
  if (!series) return START;
  const a = b * PER, e = Math.min(upto, a + PER - 1); if (e < a) return START;
  let t = 0; for (let i = a; i <= e; i++) t += series[i]; return t / (e - a + 1);
}
const blockH = (series, upto, b) => hOf(blockV(series, upto, b));
const laneH = (series, upto, x) => (x < 0 ? 0 : blockH(series, upto, bOf(x)) + 0.08);
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3();
function shapeLand(upto) {
  for (const [tr, series] of [[robotTrack, run && run.r.robot], [holdTrack, run && run.r.hold]]) {
    const last = run ? bOf(xOf(upto)) : 0;
    for (let b = 0; b < NB; b++) {
      const on = b <= last, y = on ? blockH(series, upto, b) : 0;
      tr.y[b] += (y - tr.y[b]) * (still || !on ? 1 : 0.35);
      const yy = tr.y[b], x = (b + 0.5) * BL;
      M.compose(P.set(x, yy, tr.z), Q, S.set(1, on ? 1 : 0.0001, on ? 1 : 0.0001)); tr.top.setMatrixAt(b, M);
      tr.top.setColorAt(b, !on || !series || series[Math.min(upto, b * PER + PER - 1)] >= START * 0.998 ? tr.up : tr.dn); // red while the block's latest money is below $10,000, so the block under a racer matches its score
      const hgt = Math.max(0.0001, Math.abs(yy) - 0.08);
      M.compose(P.set(x, yy / 2 - Math.sign(yy) * 0.04, tr.z), Q, S.set(on ? 1 : 0.0001, on ? hgt : 0.0001, on ? 1 : 0.0001)); tr.rib.setMatrixAt(b, M);
    }
    tr.top.instanceMatrix.needsUpdate = tr.rib.instanceMatrix.needsUpdate = true; tr.top.instanceColor.needsUpdate = true;
  }
  line.visible = sheet.visible = gateG.visible = !!run; // the start photo is just the two of them
  startTag.visible = !!run && !run.done && upto < 45; // only while the start is still in view
  if (run) { startTag.position.set(Math.min(W - 2, xOf(upto) + 11), 0.12, 0); gateG.userData.glow(run.done ? 1 : Math.min(1, Math.max(0, (upto / (DAYS - 1) - 0.75) / 0.2))); }
}

// fee flags: a small amber flag where the robot traded; tap one to see what it cost
const posts = new THREE.Group(); scene.add(posts);
const postMat = new THREE.MeshBasicMaterial({ color: 0xffa51f }); // bright amber, whatever the light
const poleMat = new THREE.MeshStandardMaterial({ color: 0xdedede, metalness: 0.6, roughness: 0.3 });
function makePost(m) {
  const g = new THREE.Group(), pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.1, 8), poleMat), flag = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.03), postMat);
  pole.position.y = 0.55; flag.position.set(0.24, 0.96, 0); g.add(pole, flag); g.userData = m; g.traverse((o) => (o.castShadow = true)); g.scale.setScalar(1.4);
  const x = xOf(m.day); g.position.set(x, blockH(run.r.robot, DAYS - 1, bOf(x)) + 0.08, ZR - 0.5); g.visible = false; posts.add(g); // on the far side of the robot's track, so a flag never covers it
}
const gateG = gate(W); scene.add(gateG);

// ---------- racers ----------
let robot = null, coin = null;
const ready = renderer ? loadRacers().then((r) => { robot = r.robot; coin = r.coin; scene.add(robot, coin); robot.scale.setScalar(1.5); coin.scale.setScalar(1.25); /* the robot model is smaller, so it gets more scale to match the coin */ stage.dataset.ready = "1"; window.__raceReadyAt = performance.now(); }) : Promise.resolve();

// ---------- camera: close at the start, behind and above the racers during the race, from the finish after ----------
const cam = { p: new THREE.Vector3(-6, 2, -1), l: new THREE.Vector3(0, 0.6, 0), yaw: 0 };
function want() {
  const narrow = stage.clientWidth < 720, f = Math.floor(frame);
  let p, l;
  if (!run) { // before the start: the two racers side by side at the line, turned to you
    p = narrow ? new THREE.Vector3(-6.6, 1.7, -0.5) : new THREE.Vector3(-4.0, 1.6, -2.2); l = narrow ? new THREE.Vector3(0, 0.85, 0.07) : new THREE.Vector3(0.8, 0.9, 0); // on a phone, aimed a little toward the coin so neither racer is cut at the edge
  } else if (!run.done) { // racing: behind, above and to one side, far enough back to show the gap between them
    const x = xOf(f), yr = robot ? robot.position.y : 0, yh = coin ? coin.position.y : 0, mid = Math.max(-1.2, (yr + yh) / 2), gap = Math.abs(yr - yh);
    p = narrow ? new THREE.Vector3(x - 9.8, mid + 3.4, 2.2) : new THREE.Vector3(x - 8.0, mid + 2.6, 0.8); // on desktop, centred between the lanes
    l = new THREE.Vector3(x + (narrow ? 1.6 : 2.6), mid + 0.3, narrow ? -0.4 : -0.2); // aim so the two racers sit the same distance either side of the centre
    // key moments move the camera: a side-on look when the lead changes, a quick push in on the robot at a fee
    if (shot) {
      const k = Math.sin(Math.min(1, shot.t / shot.len) * Math.PI);
      if (shot.k === "lead") { p.lerp(new THREE.Vector3(x + 0.6, mid + 1.0, narrow ? 7.6 : 8.4), k * 0.85); l.lerp(new THREE.Vector3(x, mid + 0.5, 0), k * 0.85); }
      else { p.lerp(robot.position.clone().add(new THREE.Vector3(-3.0, 1.6, 2.4)), k * 0.45); l.lerp(robot.position.clone().add(new THREE.Vector3(0.6, 0.8, 0)), k * 0.45); }
    }
    clearLift(p, mid);
  } else {
    p = new THREE.Vector3(W + 1.2, 3.4, 8.8); l = new THREE.Vector3(W - 3.2, 0.5, 0);
  }
  // drag to look around: swing the camera round the point it looks at
  const d = p.clone().sub(l); d.applyAxisAngle(new THREE.Vector3(0, 1, 0), cam.yaw); p = l.clone().add(d);
  return { p, l };
}
// lift the camera until no block stands between it and either racer: every block the line of sight passes over sits below it
function clearLift(p, mid) {
  if (!robot) return;
  let cy = p.y;
  for (const r of [robot, coin]) {
    const ty = r.position.y + 0.55, dx = r.position.x - p.x; if (dx < 1) continue;
    for (const tr of [robotTrack, holdTrack]) for (let b = 0; b < NB; b++) {
      const xb = (b + 0.5) * BL, t = (xb - p.x) / dx; if (t <= 0 || t >= 1 || Math.abs(xb - r.position.x) < BL * 1.2) continue;
      const zr = p.z + t * (r.position.z - p.z); if (Math.abs(zr - tr.z) > 0.6) continue;
      cy = Math.max(cy, (tr.y[b] + 0.25 - t * ty) / (1 - t));
    }
  }
  p.y = Math.min(cy, mid + 9);
}
// after the race: fit both racers into the part of the screen the verdict card leaves free
function fitDone() {
  const narrow = stage.clientWidth < 720, w2 = stage.clientWidth, h2 = stage.clientHeight;
  const card = $("#race-result").getBoundingClientRect(), st = stage.getBoundingClientRect();
  const box = narrow ? { x0: 0.06, x1: 0.94, y0: Math.max(0.05, ($(".running").getBoundingClientRect().bottom - st.top + 10) / h2), y1: (card.top - st.top - 8) / h2 } : { x0: (card.right - st.left + 30) / w2, x1: 0.96, y0: 0.24, y1: 0.94 };
  const pts = [];
  for (const m of [robot, coin]) for (const dz of [-0.9, 0.9]) pts.push(m.position.clone().add(new THREE.Vector3(0, 0, dz)), m.position.clone().add(new THREE.Vector3(0, 1.9, dz))); // with room for arms
  // from in front, looking back through the gate, so its light frames the two of them from behind
  for (const m of [robot, coin]) pts.push(new THREE.Vector3(W - 5, m.position.y, m.position.z));
  const dir = new THREE.Vector3(0.94, 0.3, 0.16).normalize(), L = robot.position.clone().add(coin.position).multiplyScalar(0.5).add(new THREE.Vector3(0, 0.7, 0));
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
  floor.position.x = cam.l.x; sun.position.set(cam.l.x - 4, cam.l.y + 11, cam.l.z + 5); sun.target.position.copy(cam.l); rim.position.set(cam.l.x + 10, cam.l.y + 5, cam.l.z + 9); warm.position.set(cam.l.x + 6, cam.l.y + 4, cam.l.z - 10); warm.target.position.copy(cam.l); rim.target.position.copy(cam.l);
  const narrow = stage.clientWidth < 720, state = stage.dataset.state, w2 = stage.clientWidth, h2 = stage.clientHeight;
  camera.aspect = w2 / h2; camera.fov = narrow && state === "running" ? 54 : 40; // a wider lens on a phone during the race, so both lanes fit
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
  if (!renderer) return; // no 3D on this device: nothing to float it from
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
    while (nextMark < run.r.marks.length && run.r.marks[nextMark].day <= f) { const m = run.r.marks[nextMark]; posts.children[nextMark].visible = true; nextMark++; if (!still && !run.done && f < DAYS - 1) { stumble = 0.45; popFee(m); if (!shot && speed === 1) shot = { k: "fee", t: 0, len: 1.1 }; } }
    $("#vs-robot").textContent = money(run.r.robot[f]); $("#vs-hold").textContent = money(run.r.hold[f]);
    $("#vs-fee").textContent = `${money(run.r.fees[f])} fees`;
    robotTag.userData.set(money(run.r.robot[f]), run.r.robot[f] < START * 0.998); coinTag.userData.set(money(run.r.hold[f]), run.r.hold[f] < START * 0.998);
    const lead = run.r.robot[f] > run.r.hold[f] ? "robot" : "hold";
    if (run.lead && lead !== run.lead && f > 10 && f < DAYS - 12 && !still && !(shot && shot.k === "lead")) shot = { k: "lead", t: 0, len: 2.2 };
    run.lead = lead; $("#vs").dataset.lead = lead;
    day.textContent = `Day ${f + 1} of ${DAYS} · made-up prices${f < 45 ? " · both started at $10,000" : ""}`; bar.style.width = `${((f + 1) / DAYS) * 100}%`;
    if (f === DAYS - 1 && !run.done && !run.stop) finish();
  }
  if (robot) {
    const x = run ? xOf(f) : -0.2;
    const spread = run ? Math.min(1, frame / 12) : 0, zr = -0.55 + (ZR + 0.55) * spread, zh = 0.55 + (ZH - 0.55) * spread; // side by side for the start photo, then into their lanes
    const ky = still ? 1 : 0.22; // ease up and down the steps
    robot.position.set(x, robot.position.y + ((run ? laneH(run.r.robot, f, x) : 0.08) - robot.position.y) * ky, zr); coin.position.set(x, coin.position.y + ((run ? laneH(run.r.hold, f, x) : 0.08) - coin.position.y) * ky, zh);
    const tags = !!run && !run.done && f > 2 && f < DAYS - 28; // money over their heads while they run, gone before the FINISH sign comes close
    robotTag.visible = coinTag.visible = tags;
    if (tags) {
      robotTag.position.set(x, robot.position.y + 2.35, zr); coinTag.position.set(x, coin.position.y + 1.8, zh);
      // a tag that would land on the finish arch's beam and sign on screen is left out, so it never reads as part of the sign
      const a = new THREE.Vector3(W, 4.2 + 0.55, -2.9).project(camera), b = new THREE.Vector3(W, 4.2 - 0.5, 2.9).project(camera);
      for (const tg of [robotTag, coinTag]) { const v = tg.position.clone().project(camera); if (v.x > Math.min(a.x, b.x) - 0.08 && v.x < Math.max(a.x, b.x) + 0.08 && v.y > Math.min(a.y, b.y) - 0.05 && v.y < Math.max(a.y, b.y) + 0.05) tg.visible = false; }
    }
    const faceCam = !run || run.done;
    for (const m of [robot, coin]) {
      const toCam = Math.atan2(-(camera.position.z - m.position.z), camera.position.x - m.position.x), ahead = m === robot ? -0.85 : 0;
      let d = toCam - ahead; d = Math.atan2(Math.sin(d), Math.cos(d)); // the shorter way round
      const want = faceCam ? toCam : ahead + (m === robot ? d * 0.42 : 0); // while running, the robot turns part way to you so its face and chart show (a flat coin seen part-turned would look edge-on)
      let r = want - m.rotation.y; r = Math.atan2(Math.sin(r), Math.cos(r));
      m.rotation.y += r * (still ? 1 : 0.1);
    }
    stumble = Math.max(0, stumble - dt);
    const won = run && run.done ? run.robotWon : null;
    pose(robot, still ? 0.3 : t, !run ? "idle" : run.done ? (won ? "win" : "lose") : stumble > 0 ? "stumble" : "run", stumble / 0.45);
    pose(coin, still ? 0.6 : t + 0.4, !run ? "idle" : run.done ? (won ? "lose" : "win") : "run");
  }
  if (shot) { shot.t += dt; if (shot.t > shot.len || !run || run.done) shot = null; }
  if (ringT >= 0) { ringT += dt; const k = Math.min(ringT / 1.4, 1); ring.scale.setScalar(1 + k * 5); ring.material.opacity = 0.9 * (1 - k); if (k >= 1) ringT = -1; }
  for (let i = pops.length - 1; i >= 0; i--) {
    const p = pops[i]; if (!p.hold) p.t += dt; const v = robot.position.clone(); v.y += 2.1 + p.t * 0.8; v.project(camera);
    p.el.style.transform = `translate(${(v.x * 0.5 + 0.5) * stage.clientWidth - 40}px,${(-v.y * 0.5 + 0.5) * stage.clientHeight}px)`; p.el.style.opacity = String(Math.max(0, 1 - p.t / 1.2));
    if (p.t > 1.2) { p.el.remove(); pops.splice(i, 1); }
  }
  frameCamera();
  if (run && !run.done && robot) {
    const v = new THREE.Vector3(xOf(f) + 5, 0, ZH + 0.9).project(camera), el = $("#water-tag");
    el.style.transform = `translate(${Math.min(Math.max(8, (v.x * 0.5 + 0.5) * stage.clientWidth - 60), stage.clientWidth - el.offsetWidth - 8)}px,${(-v.y * 0.5 + 0.5) * stage.clientHeight}px)`; el.dataset.on = "0"; // the day row says it instead
  } else $("#water-tag").dataset.on = "0";
  renderer.render(scene, camera);
}

async function start(choice) {
  await ready;
  picked = choice; speed = 1; $("#ctl-fast").textContent = "Faster"; $("#ctl-fast").setAttribute("aria-pressed", false);
  const seed = still ? +(params.get("seed") || 7) : (Math.random() * 2 ** 31) | 0;
  const r = race(seed), all = r.robot.concat(r.hold);
  scale = Math.max(...all.map((v) => Math.abs(v / START - 1)), 0.3);
  run = { r, done: false }; frame = 0; nextMark = 0; shot = null;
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
  $("#res-sum").innerHTML = `<b class="r">${money(a)}</b> robot · <b class="h">${money(b)}</b> holding · ${run.r.trades} trades, ${money(run.r.fees[DAYS - 1])} fees`; // numbers only, no outside text
  $("#res-tally").textContent = score.calls ? `You've called ${score.right} of ${score.calls} right.` : "";
  $("#race-result").hidden = false; stage.dataset.state = "done";
  ring.position.set(W - BL / 2, laneH(robotWon ? run.r.robot : run.r.hold, DAYS - 1, W - 0.01), robotWon ? ZR : ZH); ringT = still ? 0.4 : 0;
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
ready.then(() => { if (still && params.get("pick")) start(params.get("pick")).then(() => { const f = Math.floor(frame), m = run && params.get("day") && +params.get("day") < DAYS && run.r.marks.filter((k) => k.day <= f && k.day > f - 9).pop(); if (m) { popFee(m); pops[pops.length - 1].t = 0.25; pops[pops.length - 1].hold = true; } }); });
requestAnimationFrame(tick);
