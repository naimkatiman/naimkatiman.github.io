import * as THREE from "three";
import { RAIL_FRONT, RAIL_Y, STATIONS, curve, length, stops } from "./field.js";
import { buildLand, buildSea, sampleGrid } from "./terrain.js";
import { buildRailway } from "./railway.js";
import { buildScenery } from "./scenery.js";
import { model, pieces, props } from "./models.js";
import { idle } from "./stations.js";

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $(".stage"), canvas = $("#world"), still = matchMedia("(prefers-reduced-motion: reduce)");
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
} catch (_) {
  // no WebGL: the page stays the plain list it already is
}
if (renderer) start().catch((e) => { console.error(e); document.documentElement.classList.remove("live"); });

async function start() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 1, 400);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.NoToneMapping;
  const far = new THREE.Color("#1f8fb6");
  scene.background = far;
  scene.fog = new THREE.Fog(far, 95, 210);
  scene.add(new THREE.HemisphereLight("#eaf7ff", "#c9a274", 1.55));
  const sun = new THREE.DirectionalLight("#fff0cf", 2.7);
  sun.position.set(-26, 34, 20);
  sun.castShadow = true;
  const small = Math.min(innerWidth, innerHeight) < 600;
  sun.shadow.mapSize.setScalar(small ? 2048 : 3072);
  Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 26, bottom: -26, near: 5, far: 95 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.035;
  sun.shadow.radius = 2.5;
  scene.add(sun);

  const grid = sampleGrid(), land = buildLand(grid), { sea, uniforms: water } = buildSea(grid);
  sea.position.y = 0.02;
  scene.add(land, sea);

  const [all, tram, ...st] = await Promise.all([props(), model("tram"), ...STATIONS.map((s) => model(s.id))]);
  const flat = (k) => pieces(all, k)[0];
  scene.add(buildRailway({ bridge_arch: flat("bridge_arch") }));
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

  // ---- state
  let at = -1, tramAt = 0.035, tramTo = 0.035, speed = 0, live = true, shadowDirty = 3, t = 0;
  const pins = $$(".pinlabel"), stopsUi = $$(".stop"), dock = $$(".dock button");
  const want = { x: 0, y: 0, z: 0, r: 60, a: 0, p: 0.8, sx: 0, sy: 0 }, now = { ...want }, drag = { a: 0, p: 0 };
  let W = 0, H = 0, sharp = Math.min(Math.max(devicePixelRatio, 1.6), small ? 1.75 : 2), beat = 0;

  function frame() {
    const tall = W / H < 0.8, wide = W >= 900;
    if (at < 0) Object.assign(want, tall ? { x: 0, y: 0, z: 0.6, r: Math.max(124, 58 / (W / H)), a: -1.3, p: 0.62, sx: 0.015, sy: -0.055 } : { x: 0, y: 0, z: 0.4, r: Math.max(72, 116 / (W / H)), a: 0, p: 0.9, sx: 0, sy: 0.055 });
    else {
      const s = STATIONS[at];
      Object.assign(want, { x: s.x, y: RAIL_Y + 1.35, z: s.z + 0.9, r: tall ? 21 : 15.5, a: [0.42, -0.32, 0.3, -0.36, -0.42][at], p: 1.05, sx: wide ? -0.17 : 0, sy: wide ? 0.02 : -0.16 });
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
  size();

  function go(i, push = true) {
    at = i;
    drag.a = drag.p = 0;
    document.documentElement.classList.toggle("focused", i >= 0);
    stopsUi.forEach((e, k) => { e.classList.toggle("on", k === i); e.inert = k !== i; });
    dock.forEach((e, k) => e.setAttribute("aria-pressed", String(k === i)));
    if (i >= 0) tramTo = stops[i];
    if (push) history.replaceState(null, "", i < 0 ? location.pathname : "#" + STATIONS[i].id);
    frame();
  }
  dock.forEach((b, i) => b.addEventListener("click", () => go(at === i ? -1 : i)));
  pins.forEach((b, i) => b.addEventListener("click", () => go(i)));
  $$("[data-back]").forEach((b) => b.addEventListener("click", () => { const f = at; go(-1); dock[f]?.focus(); }));
  $$("[data-step]").forEach((b) => b.addEventListener("click", () => go((at + Number(b.dataset.step) + 5) % 5)));
  addEventListener("keydown", (e) => {
    if (e.target.closest("input,textarea")) return;
    if (e.key === "Escape" && at >= 0) go(-1);
    else if (e.key === "ArrowRight") go(Math.min(4, at + 1));
    else if (e.key === "ArrowLeft") go(Math.max(-1, at - 1));
  });

  // ---- hands: drag to turn the island, tap a station to go there
  const ray = new THREE.Raycaster(), m2 = new THREE.Vector2();
  const pick = (e) => { const b = canvas.getBoundingClientRect(); m2.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2); ray.setFromCamera(m2, cam); return ray.intersectObjects(hit)[0]?.object.userData.stop; };
  let grab = null, hover = -1;
  canvas.addEventListener("pointerdown", (e) => { grab = { x: e.clientX, y: e.clientY, a: drag.a, p: drag.p, moved: false }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (!grab) { hover = pick(e) ?? -1; canvas.style.cursor = hover >= 0 ? "pointer" : "grab"; return; }
    const dx = e.clientX - grab.x, dy = e.clientY - grab.y;
    if (Math.hypot(dx, dy) > 6) grab.moved = true;
    if (!grab.moved) return;
    canvas.style.cursor = "grabbing";
    const lim = at < 0 ? 1.1 : 1.25;
    drag.a = Math.max(-lim, Math.min(lim, grab.a - dx * 0.0042));
    drag.p = Math.max(-0.45, Math.min(0.35, grab.p - dy * 0.003));
  });
  const drop = (e) => { if (grab && !grab.moved && e.type === "pointerup") { const i = pick(e); if (i !== undefined && i !== at) go(i); } grab = null; };
  canvas.addEventListener("pointerup", drop);
  canvas.addEventListener("pointercancel", drop);

  // ---- tick
  const pos = new THREE.Vector3(), tan = new THREE.Vector3(), eye = new THREE.Vector3(), lab = new THREE.Vector3();
  function camera(dt) {
    const k = still.matches ? 1e3 : 2.6;
    for (const f in now) now[f] = damp(now[f], f === "a" ? want.a + drag.a : f === "p" ? Math.min(1.32, want.p + drag.p) : want[f], grab ? 9 : k, dt);
    eye.set(Math.sin(now.a) * Math.sin(now.p), Math.cos(now.p), Math.cos(now.a) * Math.sin(now.p)).multiplyScalar(now.r);
    cam.position.set(now.x, now.y, now.z).add(eye);
    cam.lookAt(now.x, now.y, now.z);
    cam.setViewOffset(W, H, now.sx * W, -now.sy * H, W, H);
  }
  function labels() {
    pins.forEach((b, i) => {
      const a = st[i].anchors.label;
      lab.set(STATIONS[i].x + a[0], RAIL_Y + a[1] + 0.5, STATIONS[i].z + a[2]).project(cam);
      b.style.transform = `translate(${((lab.x + 1) / 2) * W}px,${((1 - lab.y) / 2) * H}px)`;
    });
  }
  function step(dt) {
    t += dt;
    const motion = !still.matches;
    if (motion) water.uTime.value = t;
    const gap = (tramTo - tramAt) * length;
    if (Math.abs(gap) > 0.004) {
      const goal = Math.sign(gap) * Math.min(15, Math.abs(gap) * 1.7);
      speed = still.matches ? 0 : damp(speed, goal, 4, dt);
      tramAt = still.matches ? tramTo : tramAt + (speed * dt) / length;
      shadowDirty = 2;
    } else speed = 0;
    curve.getPointAt(tramAt, pos); curve.getTangentAt(tramAt, tan);
    tram.root.position.set(pos.x, RAIL_Y + 0.17, pos.z);
    tram.root.rotation.y = Math.atan2(-tan.z, tan.x);
    for (const k in tram.parts) if (k.startsWith("wheel")) tram.parts[k].rotation.z -= (speed * dt) / 0.16;
    if (motion) {
      scenery.boats.forEach((b, i) => { b.position.y = Math.sin(t * 1.1 + i * 2) * 0.05 - 0.03; b.rotation.z = Math.sin(t * 0.9 + i) * 0.05; });
      st.forEach((m, i) => idle[m.id]?.(m, t, i === at));
      if (++beat % (at < 0 ? 4 : 2) === 0) shadowDirty = Math.max(shadowDirty, 1); // slow machinery does not need a new shadow every frame
    }
    camera(dt);
    labels();
    if (shadowDirty > 0) { renderer.shadowMap.needsUpdate = true; shadowDirty--; }
    renderer.render(scene, cam);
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
  const wake = () => { const on = !document.hidden && inView; if (on && !live) { live = true; last = 0; requestAnimationFrame(tick); } else if (!on) live = false; };
  let inView = true;
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; wake(); }).observe(stage);
  document.addEventListener("visibilitychange", wake);

  const h = STATIONS.findIndex((s) => "#" + s.id === location.hash);
  document.documentElement.classList.add("live");
  go(h, false);
  Object.assign(now, want);
  if (h >= 0) tramAt = tramTo;
  else if (!still.matches) { now.r *= 1.35; now.p = 0.5; }
  requestAnimationFrame(tick);
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("ready")));

  // measured by the release check
  window.__lab = { go, step, info: () => ({ sharp, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, median: [...ms].sort((a, b) => a - b)[ms.length >> 1] }), settle: () => { tramAt = tramTo; frame(); Object.assign(now, want, { a: want.a + drag.a, p: want.p + drag.p }); } };
}
