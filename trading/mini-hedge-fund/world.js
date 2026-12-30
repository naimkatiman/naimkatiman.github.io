// The world of Mini Hedge Fund's race: land shaped by money, water at the $10,000 line, a sky, far
// hills and a lit finish gate, plus the two racers modelled in Blender (racers.bin.gz and racers.json).
import * as THREE from "./three.module.min.js";

export const ROBOT = 0xffb547, HOLD = 0x6fb2ec;

// ---------- the racers, read from the small binary Blender wrote ----------
const MATS = {
  gold: () => new THREE.MeshStandardMaterial({ color: 0xffc552, metalness: 0.9, roughness: 0.22, emissive: 0x5a3300, emissiveIntensity: 0.45, envMapIntensity: 1.5 }),
  shell: () => new THREE.MeshStandardMaterial({ color: 0xf3f0e8, metalness: 0.05, roughness: 0.32 }),
  glass: () => new THREE.MeshStandardMaterial({ color: 0x0c1014, metalness: 0.3, roughness: 0.08 }),
  eye: () => new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe2a8, emissiveIntensity: 3 }),
  glow: () => new THREE.MeshStandardMaterial({ color: ROBOT, emissive: ROBOT, emissiveIntensity: 2.4 }),
  dark: () => new THREE.MeshStandardMaterial({ color: 0x1a1d21, metalness: 0.4, roughness: 0.4 }),
  blue: () => new THREE.MeshStandardMaterial({ color: 0x5aa8e8, metalness: 0.7, roughness: 0.26, emissive: 0x06223f, emissiveIntensity: 0.4 }),
  silver: () => new THREE.MeshStandardMaterial({ color: 0xe2ecf4, metalness: 0.9, roughness: 0.18 }),
  navy: () => new THREE.MeshStandardMaterial({ color: 0x23466e, metalness: 0.3, roughness: 0.45 }),
};

export async function loadRacers() {
  // the shapes come gzipped, because a static host may not compress a binary file itself
  // if the host already unzipped it on the way (Content-Encoding: gzip), the bytes no longer start with 1f 8b
  const unzip = async (r) => { const raw = await r.arrayBuffer(), b = new Uint8Array(raw, 0, 2);
    return b[0] === 0x1f && b[1] === 0x8b ? new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : raw; };
  const [man, bin] = await Promise.all([fetch("racers.json").then((r) => r.json()), fetch("racers.bin.gz").then(unzip)]);
  const mats = {}, mat = (k) => (mats[k] ||= MATS[k]());
  const build = (prefix) => {
    const root = new THREE.Group(), parts = {};
    for (const [name, g] of Object.entries(man.groups)) {
      if (!name.startsWith(prefix + ".")) continue;
      const node = new THREE.Group(); node.position.fromArray(g.pivot); root.add(node); parts[name.slice(prefix.length + 1)] = node;
      for (const p of g.parts) {
        const pos = new Int16Array(bin, p.v, p.n * 3), nor = new Int8Array(bin, p.nv, p.n * 3), idx = new Uint16Array(bin, p.i, p.c);
        const P = new Float32Array(p.n * 3), N = new Float32Array(p.n * 3);
        for (let i = 0; i < P.length; i++) { P[i] = pos[i] * man.scale; N[i] = nor[i] / 127; }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(P, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(N, 3)); geo.setIndex(new THREE.BufferAttribute(idx, 1));
        const m = new THREE.Mesh(geo, mat(p.mat)); m.name = p.name; m.castShadow = true; node.add(m);

        if (p.name.startsWith("eye") || p.name.startsWith("cwhite") || p.name.startsWith("cpupil")) (root.userData.eyes ||= []).push(m);
      }
    }
    root.userData.parts = parts; return root;
  };
  return { robot: build("robot"), coin: build("coin") };
}

// a run cycle, a stumble when a fee is paid, a jump to win and a slump to lose
export function pose(racer, t, state, k = 1) {
  const p = racer.userData.parts, s = Math.sin(t * 11);
  const run = state === "run" ? 1 : 0;
  if (p.legL) { p.legL.rotation.z = s * 0.7 * run; p.legR.rotation.z = -s * 0.7 * run; }
  if (p.armL) {
    const up = state === "win" ? -2.6 : state === "lose" ? 0.25 : 0;
    p.armL.rotation.x = state === "win" ? -up * 0.5 : 0; p.armR.rotation.x = state === "win" ? up * 0.5 : 0;
    p.armL.rotation.z = -s * 0.6 * run + (state === "win" ? Math.sin(t * 8) * 0.3 : 0);
    p.armR.rotation.z = s * 0.6 * run - (state === "win" ? Math.sin(t * 8) * 0.3 : 0);
    if (state === "lose") { p.armL.rotation.x = 0.35; p.armR.rotation.x = -0.35; }
  }
  const core = p.core;
  core.position.y = run * Math.abs(Math.cos(t * 11)) * 0.05 + (state === "win" ? Math.abs(Math.sin(t * 6)) * 0.25 : 0);
  core.rotation.z = run * -0.12 + (state === "stumble" ? 0.35 * k : 0) + (state === "lose" ? 0.2 : 0);
  core.scale.y = state === "lose" ? 0.93 : 1;
  const blink = (t % 3.4) < 0.12 ? 0.15 : 1; (racer.userData.eyes || []).forEach((e) => (e.scale.y = blink));
}

// ---------- a dark studio: a glossy floor, a pool of light and a bright finish gate ----------
export function studio(scene, W) {
  const fade = (() => { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"); const r = g.createRadialGradient(128, 128, 10, 128, 128, 128); r.addColorStop(0, "#fff"); r.addColorStop(0.5, "#999"); r.addColorStop(1, "#000"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })();
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ color: 0x0d0f12, roughness: 0.55, metalness: 0.2, envMapIntensity: 0.15, alphaMap: fade, transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -3.0; floor.receiveShadow = true; floor.renderOrder = -1; scene.add(floor);
  // a lit backdrop far behind the finish: a warm glow low on a dark wall, so the stage reads as a place
  const c = document.createElement("canvas"); c.width = 512; c.height = 256; const x = c.getContext("2d");
  x.fillStyle = "#07090c"; x.fillRect(0, 0, 512, 256);
  let r = x.createRadialGradient(256, 210, 6, 256, 210, 260); r.addColorStop(0, "rgba(255,170,90,0.85)"); r.addColorStop(0.35, "rgba(200,110,70,0.35)"); r.addColorStop(1, "rgba(7,9,12,0)"); x.fillStyle = r; x.fillRect(0, 0, 512, 256);
  for (const cx of [60, 452]) { r = x.createRadialGradient(cx, 200, 4, cx, 200, 170); r.addColorStop(0, "rgba(90,160,230,0.35)"); r.addColorStop(1, "rgba(7,9,12,0)"); x.fillStyle = r; x.fillRect(0, 0, 512, 256); }
  x.fillStyle = "rgba(255,220,180,0.55)"; x.fillRect(0, 214, 512, 2);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(110, 55), new THREE.MeshBasicMaterial({ map: tex, fog: false }));
  wall.rotation.y = -Math.PI / 2; wall.position.set(W + 22, 13 - 3, 0); scene.add(wall);
  return floor;
}

export function gate(W) {
  // a solid arch across both tracks: dark metal pillars and beam, lit strips on their inner faces and a glowing FINISH sign
  const g = new THREE.Group(); g.position.x = W;
  const metal = new THREE.MeshStandardMaterial({ color: 0x3d444d, roughness: 0.3, metalness: 0.75, emissive: 0x1a1308, emissiveIntensity: 0.6 });
  const lit = new THREE.MeshBasicMaterial({ color: 0xfff1d8 });
  const TOP = 4.2, Z = 2.7, T = 0.34;
  for (const s of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(T, TOP + 3.2, T), metal); post.position.set(0, (TOP - 3.2) / 2, s * Z); post.castShadow = true; g.add(post);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(T * 0.5, TOP + 3.0, 0.03), lit); strip.position.set(0, (TOP - 3.2) / 2, s * (Z - T / 2 - 0.016)); g.add(strip);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(T, 0.7, Z * 2 + T), metal); beam.position.y = TOP; g.add(beam);
  const under = new THREE.Mesh(new THREE.BoxGeometry(T * 0.5, 0.03, Z * 2 - T), lit); under.position.y = TOP - 0.366; g.add(under);
  const c = document.createElement("canvas"); c.width = 1024; c.height = 160; const x = c.getContext("2d");
  x.fillStyle = "#14171b"; x.fillRect(0, 0, 1024, 160); x.fillStyle = "#ffe9c4"; x.font = "700 104px Barlow, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("FINISH", 512, 84);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const signMat = new THREE.MeshBasicMaterial({ map: tex });
  for (const s of [-1, 1]) { const sign = new THREE.Mesh(new THREE.PlaneGeometry(Z * 1.6, Z * 1.6 * 160 / 1024), signMat); sign.position.set(s * (T / 2 + 0.01), TOP, 0); sign.rotation.y = s * Math.PI / 2; g.add(sign); }
  // the sign and strips start dim and light up as the racers come near: k from 0 to 1
  g.userData.glow = (k) => { signMat.color.setScalar(0.5 + 0.5 * k); lit.color.setRGB(0.55 + 0.45 * k, 0.5 + 0.45 * k, 0.42 + 0.43 * k); light.intensity = 6 + 24 * k; }; // lit a little from the start, so it reads as a place
  const light = new THREE.PointLight(0xffd9a0, 30, 14, 2); light.position.set(-1.0, TOP - 1.0, 0); g.add(light);
  // a chequered finish line across both tracks
  const cv = document.createElement("canvas"); cv.width = 64; cv.height = 512; const k = cv.getContext("2d");
  for (let i = 0; i < 2; i++) for (let j = 0; j < 16; j++) { k.fillStyle = (i + j) % 2 ? "#f1f0ea" : "#15181b"; k.fillRect(i * 32, j * 32, 32, 32); }
  const ctex = new THREE.CanvasTexture(cv); ctex.colorSpace = THREE.SRGBColorSpace;
  const line = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, Z * 2), new THREE.MeshBasicMaterial({ map: ctex, transparent: true, opacity: 0.9 })); line.position.y = 0.01; g.add(line);
  return g;
}
