// The island answers. A tap sends a gust through the trees, houses hop and smoke, birds fly up.
// And in a barrel at every station hides somebody who takes a little: the fees nobody mentions.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { STATIONS, ground } from "./field.js";
import { air, under } from "./ground.js";

export const FEES = [
  { id: "look", name: "Currency conversion", text: "Buy in another currency and the exchange rate hides a cut." },
  { id: "test", name: "Commission", text: "Charged when you buy, then again when you sell." },
  { id: "cost", name: "Withdrawal fee", text: "Some brokers charge you to take out your own money." },
  { id: "replay", name: "Swap", text: "Hold a trade overnight and many brokers charge you, every night." },
  { id: "audit", name: "Subscription", text: "A paid channel costs the same in a losing month." },
];
// beside the platform; a phone sees only a narrow strip, so there it stands in front of the track
const TALL = innerWidth / innerHeight < 0.8, SPOT = TALL ? [[1.2, 4.1], [0.35, 4.1], [1.2, 4.1], [-1.2, 4.1], [1.2, 4.1]] : [[-3.2, 2], [-3.1, 2], [-3.1, 2], [-3.1, 2], [-3.1, 2]];
export const barrelSpot = (i) => [STATIONS[i].x + SPOT[i][0], STATIONS[i].z + SPOT[i][1]];

const paint = (g, color) => { const c = new THREE.Color(color), q = g.index ? g.toNonIndexed() : g, a = new Float32Array(q.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) c.toArray(a, i); q.setAttribute("color", new THREE.BufferAttribute(a, 3)); q.deleteAttribute("uv"); return q; };
const ball = (r, x, y, z, color, sx = 1, sy = 1, sz = 1, d = 12) => paint(new THREE.SphereGeometry(r, d, Math.ceil(d * 0.7)).scale(sx, sy, sz).translate(x, y, z), color);
const tube = (a, b, h, y, color, n = 14) => paint(new THREE.CylinderGeometry(a, b, h, n).translate(0, y, 0), color);

function burglar() {
  const parts = [tube(0.19, 0.2, 0.1, 0.05, "#13242e"), tube(0.19, 0.19, 0.1, 0.15, "#fff6dc"), tube(0.185, 0.19, 0.1, 0.25, "#13242e"), tube(0.17, 0.185, 0.1, 0.35, "#fff6dc"),
    ball(0.2, 0, 0.53, 0, "#f0bd8f"), ball(0.207, 0, 0.555, 0, "#13242e", 1, 0.36, 1), ball(0.206, 0, 0.62, -0.012, "#d6127e", 1.02, 0.72, 1.02), ball(0.05, 0, 0.79, -0.01, "#fff6dc")];
  for (const s of [-1, 1]) parts.push(ball(0.062, s * 0.078, 0.555, 0.172, "#ffffff"), ball(0.03, s * 0.07, 0.553, 0.222, "#13242e"), ball(0.06, s * 0.21, 0.33, 0.1, "#f0bd8f"));
  parts.push(paint(new THREE.CylinderGeometry(0.1, 0.1, 0.035, 14).rotateX(Math.PI / 2).translate(0.2, 0.36, 0.17), "#f0b429"));
  return mergeGeometries(parts);
}
function barrel() {
  const wall = [[0.27, 0], [0.33, 0.18], [0.345, 0.3], [0.33, 0.42], [0.28, 0.6], [0.24, 0.6], [0.24, 0.1], [0, 0.1]].map(([x, y]) => new THREE.Vector2(x, y));
  return mergeGeometries([paint(new THREE.LatheGeometry(wall, 14), "#9a5a30"), paint(new THREE.TorusGeometry(0.336, 0.022, 6, 18).rotateX(Math.PI / 2).translate(0, 0.17, 0), "#c98a1b"), paint(new THREE.TorusGeometry(0.336, 0.022, 6, 18).rotateX(Math.PI / 2).translate(0, 0.43, 0), "#c98a1b")]);
}
const lid = () => mergeGeometries([tube(0.29, 0.29, 0.05, 0.025, "#b06a38"), ball(0.05, 0, 0.07, 0, "#c98a1b")]);

export function makeLife({ scene, scenery, sound, still, caught }) {
  const wood = under(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  const forms = [barrel(), burglar(), lid()], v = new THREE.Vector3(), w = new THREE.Vector3(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s3 = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  const make = (g) => { const o = new THREE.Mesh(g, wood); o.castShadow = o.receiveShadow = true; return o; };
  let busy = 0, clock = 0;

  // ---- the barrels
  const dens = FEES.map((f, i) => {
    const g = new THREE.Group(), [x, z] = barrelSpot(i), who = make(forms[1]), top = make(forms[2]);
    g.add(make(forms[0]), who, top);
    g.position.set(x, ground(x, z), z); g.scale.setScalar(1.05); g.rotation.y = -0.25 * Math.sign(SPOT[i][0]);
    scene.add(g);
    return { g, who, top, out: 0, v: 0, open: false, since: 99, next: 1.5 + i * 0.9 };
  });
  function pose(d, t) {
    const y = d.out;
    d.who.position.y = -0.42 + y * 0.78; d.who.visible = y > 0.04;
    if (d.open) return;
    d.top.position.y = 0.6 + Math.max(0, y - 0.18) * 0.62; d.top.rotation.x = -0.22 * Math.min(1, y * 2);
    d.who.rotation.y = Math.sin(t * 1.9) * 0.5 * Math.min(1, y * 2);
  }
  function open(i, quiet) {
    const d = dens[i];
    if (d.open) return false;
    d.open = true; d.since = 0;
    if (still.matches || quiet) { d.out = 1; d.top.position.set(0.5, 0.03, 0.18); d.top.rotation.set(0.12, 0, 0); pose(d, 0); d.since = 99; busy = 0.2; }
    else { sound.thud(); d.v = 5; burst(v.copy(d.g.position).setY(d.g.position.y + 0.9), 9, () => "#f0b429", 2.6, 0.075, 0); }
    return true;
  }

  // ---- small things that fly for a moment: leaves, coins, smoke
  const N = 60, bits = [], leafGeo = new THREE.CircleGeometry(1, 5), leafy = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), flat = new THREE.InstancedMesh(leafGeo, leafy, N);
  // a leaf is thin: it takes the light of the sky whichever way it turns
  leafy.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <defaultnormal_vertex>", "#include <defaultnormal_vertex>\ntransformedNormal=normalMatrix*vec3(0.,1.,0.);"); s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "vec3 normal=normalize(vNormal), nonPerturbedNormal=normal;"); };
  const PUFFS = 14, puffs = [], cloud = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshLambertMaterial({ color: "#fff8ea", emissive: "#5a6a70" }), PUFFS);
  for (const o of [flat, cloud]) { o.frustumCulled = false; o.count = 0; scene.add(o); }
  for (let i = 0; i < N; i++) flat.setColorAt(i, c.set("#fff"));
  function burst(p, n, color, power, size, drift = 1, wide = 0) {
    if (still.matches) return;
    for (let i = 0; i < n; i++) {
      if (bits.length >= N) bits.shift();
      const a = Math.random() * 6.28, k = power * (0.35 + Math.random() * 0.65);
      bits.push({ x: p.x + Math.cos(a) * wide, y: p.y + (Math.random() - 0.2) * wide, z: p.z + Math.sin(a) * wide, vx: Math.cos(a) * k * 0.5, vy: k, vz: Math.sin(a) * k * 0.5, a: Math.random() * 6, s: size * (0.75 + Math.random() * 0.5), age: 0, drift, floor: ground(p.x, p.z), c: new THREE.Color(color()) });
    }
  }
  function smoke(x, y, z) { for (let i = 0; i < 4; i++) { if (puffs.length >= PUFFS) puffs.shift(); puffs.push({ x, y, z, wait: i * 0.22, age: 0, a: Math.random() * 6 }); } }

  // ---- birds that were sitting there all along
  const wing = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array([0, 0, 0.06, 0.15, 0.05, 0.05, 0, 0, -0.06, 0.15, 0.05, 0.05, 0.14, 0.05, -0.05, 0, 0, -0.06, 0.15, 0.05, 0.05, 0.36, 0.01, -0.07, 0.14, 0.05, -0.05]), 3));
  const trunk = new THREE.SphereGeometry(1, 8, 6).scale(0.035, 0.032, 0.13);
  const birds = Array.from({ length: 5 }, () => { const g = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ color: "#fffdf5", side: THREE.DoubleSide }), l = new THREE.Mesh(wing, mat), r = new THREE.Mesh(wing, mat); r.scale.x = -1; g.add(l, r, new THREE.Mesh(trunk, mat)); g.visible = false; scene.add(g); return { g, l, r, age: 9 }; });
  function fly(p, n) { for (const b of birds) if (n > 0 && b.age > 4) { n--; b.age = -n * 0.12; b.p = p.clone(); b.a = Math.random() * 6.28; b.g.position.copy(p); b.k = 0.8 + Math.random() * 0.5; } }

  // ---- what stands on the island, as simple balls the finger can meet
  const things = [];
  for (const [k, list] of Object.entries(scenery.spots)) list.forEach((p, i) => { const tree = k.startsWith("tree"), house = k.startsWith("house"); things.push({ k, i, p, tree, house, y: p[1] + (tree ? 0.75 : house ? 0.6 : 0.15) * p[3], r: (tree ? 0.45 : house ? 0.75 : 0.32) * p[3] }); });
  const hops = [], sheets = {};
  scenery.group.children.forEach((o) => o.userData.k && (sheets[o.userData.k] ||= []).push(o));
  let gust = 0;
  function blow(x, z, k) { if (still.matches) return; air.uPoke.value[gust++ % 4].set(x, z, air.uTime.value, k); busy = Math.max(busy, 1.6); }

  return {
    dens, open, burst, guest: () => make(forms[1]),
    get moving() { return busy > 0; },
    // the barrel under the pointer, or -1
    at(ray, wide = 1) { return dens.findIndex((d) => ray.distanceToPoint(v.copy(d.g.position).setY(d.g.position.y + 0.45)) < 0.52 * wide); },
    // the ray, and where it meets the ground if it does; says what it touched
    tap(ray, land, wide = 1) {
      const far = land ? land.distanceTo(ray.origin) + 0.9 : 1e9;
      let best = null, near = far;
      const den = this.at(ray, wide);
      if (den >= 0) return this.find(den) ? "fee" : "barrel";
      for (const o of things) { v.set(o.p[0], o.y, o.p[2]); const t = w.copy(v).sub(ray.origin).dot(ray.direction); if (t < near && ray.distanceSqToPoint(v) < o.r * o.r) (near = t), (best = o); }
      if (!best) { if (!land) return null; blow(land.x, land.z, 0.55); sound.tick(0.2); return "grass"; }
      const [x, , z, s] = best.p;
      v.set(x, best.y, z);
      if (best.tree) { blow(x, z, 1); sound.tick(0.6); burst(v, 14, () => scenery.leafColor(best.k, x, z), 1.7, 0.1, 1, 0.5 * s); if (Math.random() < 0.55) { fly(v, 1 + Math.floor(Math.random() * 3)); } return "tree"; }
      if (still.matches) return best.house ? "house" : "rock";
      if (!hops.some((h) => h.o === best)) hops.push({ o: best, t: 0 });
      sound.thud();
      if (best.house) smoke(x + 0.2 * s, best.p[1] + 1.25 * s, z);
      return best.house ? "house" : "rock";
    },
    find(i, quiet) { if (!open(i, quiet)) { if (!still.matches) dens[i].v = 3; return false; } caught(i, quiet); return true; },
    tick(dt, t, here) {
      clock += dt;
      if (busy > 0) busy -= dt;
      dens.forEach((d, i) => {
        d.since += dt;
        // closed: now and then a pair of eyes under the lid, more often while you stand there
        let to = d.open ? 1 : 0;
        if (!d.open) { const k = clock - d.next; if (k > 0) to = k < 1.7 ? 0.42 : 0; if (k > 2.4) d.next = clock + (here === i ? 1.6 : 4) + Math.random() * 2; }
        d.v += ((to - d.out) * 90 - d.v * 9) * dt; d.out += d.v * dt;
        if (d.open && d.since < 1.3) { const u = Math.min(1, d.since / 0.7); d.top.position.set(0.5 * u, 0.6 + 2.6 * u * (1 - u) * 1.6 - 0.57 * u, 0.18 * u); d.top.rotation.set(u * 6.4 + 0.12 * u, 0, 0); d.who.rotation.y = Math.max(0, 1 - d.since) * 9; }
        else if (d.open) d.who.rotation.y = Math.sin(t * 2.2 + i) * 0.25;
        if (Math.abs(d.v) > 0.05) busy = Math.max(busy, 0.1);
        pose(d, t);
      });
      for (let i = hops.length; i--;) {
        const h = hops[i], [x, y, z, s, a] = h.o.p; h.t += dt;
        const u = Math.min(1, h.t / 0.55), k = h.o.house ? 0.4 : 0.55, j = Math.sin(u * Math.PI) * k * (1 - u * 0.4), sq = 1 + 0.16 * Math.sin(u * 9.4) * (1 - u);
        m.compose(v.set(x, y - 0.01 + j, z), q.setFromAxisAngle(up, a + (h.o.house ? 0 : u * 1.2)), s3.set(s / Math.sqrt(sq), s * sq, s / Math.sqrt(sq)));
        if (u >= 1) { m.compose(v.set(x, y - 0.01, z), q.setFromAxisAngle(up, a), s3.set(s, s, s)); hops.splice(i, 1); }
        for (const o of sheets[h.o.k] || []) { o.setMatrixAt(h.o.i, m); o.instanceMatrix.needsUpdate = true; }
        busy = Math.max(busy, 0.1);
      }
      for (let i = bits.length; i--;) { const b = bits[i]; b.age += dt; if (b.age > 2.6) { bits.splice(i, 1); continue; } b.vy -= (b.drift ? 2.4 : 9) * dt; if (b.drift && b.vy < -0.55) b.vy = -0.55; const f = Math.exp(-(b.drift ? 1.2 : 0.4) * dt); b.vx *= f; b.vz *= f; b.x += (b.vx + b.drift * Math.sin(b.age * 5 + b.a) * 0.35) * dt; b.z += b.vz * dt; b.y += b.vy * dt; if (b.y < b.floor + 0.02) { b.y = b.floor + 0.02; b.vx = b.vz = 0; b.vy = 0; } }
      flat.count = bits.length;
      bits.forEach((b, i) => { const lying = b.y <= b.floor + 0.021, s = b.s * Math.min(1, (2.6 - b.age) * 2.5); flat.setMatrixAt(i, m.compose(v.set(b.x, b.y, b.z), q.setFromEuler(lying ? e.set(-1.57, 0, b.a) : e.set(b.age * 5 + b.a, b.age * 3, b.a)), s3.setScalar(Math.max(0.001, s)))); flat.setColorAt(i, b.c); });
      if (bits.length) { flat.instanceMatrix.needsUpdate = true; flat.instanceColor.needsUpdate = true; }
      for (let i = puffs.length; i--;) { const p = puffs[i]; if (p.wait > 0) { p.wait -= dt; continue; } p.age += dt; if (p.age > 1.9) puffs.splice(i, 1); }
      cloud.count = puffs.length;
      puffs.forEach((p, i) => { const u = p.age / 1.9; cloud.setMatrixAt(i, m.compose(v.set(p.x + u * 0.5 + Math.sin(p.a + u * 5) * 0.06, p.y + u * 1.25, p.z), q.identity(), s3.setScalar(p.wait > 0 ? 0.001 : 0.26 * Math.sin(Math.PI * Math.min(1, u * 1.02)) ** 0.7 + 0.001))); });
      if (puffs.length) cloud.instanceMatrix.needsUpdate = true;
      for (const b of birds) {
        b.age += dt; b.g.visible = b.age > 0 && b.age < 4;
        if (!b.g.visible) continue;
        const f = b.age, r = f * 1.5 * b.k; b.a += dt * 0.5; w.copy(b.g.position);
        b.g.position.set(b.p.x + Math.cos(b.a) * r, b.p.y + 0.5 + f * 1.5 * b.k, b.p.z + Math.sin(b.a) * r - f * 2.4); // up and away from whoever is looking
        b.g.rotation.y = Math.atan2(b.g.position.x - w.x, b.g.position.z - w.z); b.g.scale.setScalar(Math.min(1, (4 - f) * 1.5, f * 5));
        b.l.rotation.z = Math.sin(f * 17) * 0.75; b.r.rotation.z = -b.l.rotation.z;
      }
    },
  };
}
