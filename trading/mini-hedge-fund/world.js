// The world of Mini Hedge Fund's race: land shaped by money, water at the $10,000 line, a sky, far
// hills and a lit finish gate, plus the two racers modelled in Blender (racers.bin.gz and racers.json).
import * as THREE from "./three.module.min.js";

export const ROBOT = 0xffb547, HOLD = 0x6fb2ec;

// ---------- the racers, read from the small binary Blender wrote ----------
const MATS = {
  gold: () => new THREE.MeshStandardMaterial({ color: 0xffb547, metalness: 0.75, roughness: 0.28, emissive: 0x3a2000, emissiveIntensity: 0.25 }),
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
  const unzip = (r) => new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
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

// ---------- the sky, far hills, stars and the finish gate ----------
export function sky(scene) {
  const dome = new THREE.Mesh(new THREE.SphereGeometry(200, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: "varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `varying vec3 p; void main(){ vec3 d = normalize(p); float h = d.y;
      vec3 top = vec3(0.02,0.03,0.07), mid = vec3(0.05,0.08,0.16), warm = vec3(0.55,0.3,0.14);
      float sun = pow(max(dot(d, normalize(vec3(1.0,0.05,-0.15))), 0.0), 18.0);
      vec3 c = mix(mid, top, smoothstep(0.0, 0.5, h)); c = mix(c, warm, exp(-pow(h * 7.0, 2.0)) * 0.55 + sun * 0.5);
      if (h < 0.0) c = mix(warm * 0.25, vec3(0.02,0.025,0.04), smoothstep(0.0, -0.15, h));
      gl_FragColor = vec4(c, 1.0); }`,
  }));
  scene.add(dome);
  const starGeo = new THREE.BufferGeometry(), sp = [];
  for (let i = 0; i < 500; i++) { const a = Math.random() * Math.PI * 2, e = 0.15 + Math.random() * 1.3; sp.push(Math.cos(a) * Math.cos(e) * 180, Math.sin(e) * 180, Math.sin(a) * Math.cos(e) * 180); }
  starGeo.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcfd8ff, size: 0.6, sizeAttenuation: true, transparent: true, opacity: 0.7, fog: false })));
}

export function hills(scene, cx) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0x141c28, roughness: 0.9, flatShading: true });
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + 0.2, r = 70 + (i % 3) * 12, h = 6 + ((i * 37) % 11);
    const m = new THREE.Mesh(new THREE.ConeGeometry(10 + (i % 4) * 3, h, 5), mat); m.position.set(cx + Math.cos(a) * r, h / 2 - 1.5, Math.sin(a) * r); m.rotation.y = i; g.add(m);
  }
  scene.add(g); return g;
}

export function gate(W) {
  const g = new THREE.Group(); g.position.x = W;
  const pylon = new THREE.MeshStandardMaterial({ color: 0x8a95a3, metalness: 0.7, roughness: 0.3 });
  const lit = new THREE.MeshStandardMaterial({ color: 0xfff1d6, emissive: 0xffc46b, emissiveIntensity: 2.2 });
  for (const z of [-2.3, 2.3]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.2, 0.35), pylon); p.position.set(0, 1.6, z); p.castShadow = true; g.add(p);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.0, 0.06), lit); strip.position.set(-0.19, 1.6, z); g.add(strip);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 5.0), pylon); beam.position.y = 3.35; g.add(beam);
  const sign = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 4.4), lit); sign.position.set(-0.21, 3.35, 0); g.add(sign);
  // a chequered finish line across both lanes
  const c = document.createElement("canvas"); c.width = 64; c.height = 512; const x = c.getContext("2d");
  for (let i = 0; i < 2; i++) for (let j = 0; j < 16; j++) { x.fillStyle = (i + j) % 2 ? "#f1f0ea" : "#15181b"; x.fillRect(i * 32, j * 32, 32, 32); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const line = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 4.4), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 })); line.rotation.x = -Math.PI / 2; line.position.y = 0.02; line.name = "finishLine"; g.add(line);
  const light = new THREE.PointLight(0xffc46b, 6, 9, 2); light.position.set(-0.6, 2.6, 0); g.add(light);
  return g;
}
