// Trees, houses, rocks, boats: placed by rule on the real ground, instanced so a full island stays cheap.
import * as THREE from "three";
import { SIZE, STATIONS, STEP, ground, height, noise, railDistance } from "./field.js";
import { pieces } from "./models.js";
import { lightTrees } from "./woods.js";
import { POKE, tufts, under } from "./ground.js";

function rng(seed) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
}
export function buildScenery(all) {
  const group = new THREE.Group(), r = rng(21), spots = {};
  const put = (k, x, y, z, s, a) => (spots[k] ||= []).push([x, y, z, s, a]);
  const taken = [];
  const free = (x, z, gap) => {
    for (const [a, b, g] of taken) if ((a - x) ** 2 + (b - z) ** 2 < Math.max(gap, g) ** 2) return false;
    return true;
  };
  // the printed layer must be level under the whole footprint, or a tree would hang over an edge
  const level = (x, z, w) => {
    const y = ground(x, z);
    for (let k = 0; k < 6; k++) if (Math.abs(ground(x + Math.cos(k * 1.047) * w, z + Math.sin(k * 1.047) * w) - y) > 0.01) return 0;
    return y;
  };
  for (const [k, n, gap, w, tMin, lo, hi, smin, smax] of [
    ["house_a", 9, 1.5, 0.75, 1.9, 1, 3, 0.85, 1.05], ["house_b", 9, 1.5, 0.75, 1.9, 1, 3, 0.85, 1.05], ["house_c", 7, 1.6, 0.75, 1.9, 1, 4, 0.85, 1.05],
    ["tree_round_a", 120, 0.62, 0.3, 1.1, 1, 4, 0.7, 1.25], ["tree_round_b", 110, 0.62, 0.3, 1.1, 1, 4, 0.7, 1.2],
    ["tree_pine_a", 110, 0.5, 0.26, 1.1, 3, 8, 0.7, 1.25], ["tree_pine_b", 100, 0.5, 0.26, 1.1, 3, 8, 0.7, 1.2],
    ["rock_a", 40, 0.6, 0.22, 1.1, 0, 9, 0.5, 1.2], ["rock_b", 34, 0.6, 0.22, 1.1, 0, 9, 0.5, 1.1],
  ]) {
    let made = 0;
    for (let i = 0; i < n * 60 && made < n; i++) {
      const x = (r() * 2 - 1) * SIZE.x, z = (r() * 2 - 1) * SIZE.z * 0.72;
      if (height(x, z) < 0.05 || Math.hypot(x - 27.4, z + 4.6) < 1.9) continue;
      const tree = k.startsWith("tree"), house = k.startsWith("house");
      if (tree && noise(x * 0.33 + 40, z * 0.33 + 17) < 0.47) continue; // woods and clearings, not an even sprinkle
      if (!free(x, z, gap) || railDistance(x, z)[0] < tMin) continue;
      if (STATIONS.some((s) => Math.hypot(s.x - x, s.z - z) < (tree ? 3.5 : 4.3))) continue;
      // keep the view from the camera to each station and its stretch of track open
      if (!k.startsWith("rock") && STATIONS.some((s) => z - s.z > 2 && z - s.z < 9.5 && Math.abs(x - s.x) < 4.6)) continue;
      if (house && !STATIONS.some((s) => Math.hypot(s.x - x, s.z - z) < 10)) continue;
      const y = level(x, z, w), l = y / STEP - 1;
      if (!y || l < lo || l > hi) continue;
      put(k, x, y, z, smin + r() * (smax - smin), house ? Math.round(r() * 3) * 0.5 - 0.6 : r() * 6.28);
      taken.push([x, z, gap]);
      made++;
    }
  }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  const light = lightTrees(), bark = under(new THREE.MeshLambertMaterial({ color: "#7a4a2a" }), { head: POKE, vertex: "transformed.xz+=poked(instanceMatrix[3].xz)*.55*position.y;\n" }), leaf = under(new THREE.MeshLambertMaterial({ color: "#ffffff" }), {
    head: POKE,
    vertex: "transformed.xz+=poked(instanceMatrix[3].xz)*.55*position.y;{float w=uTime*.9+instanceMatrix[3].x*.6+instanceMatrix[3].z*.4; transformed.x+=(sin(w)+.35*sin(w*2.7))*.022*position.y;}\n",
    fragment: "diffuseColor.rgb*=mix(vec3(.58,.62,.8),vec3(1.1,1.07,.98),smoothstep(.35,1.25,vY));", // a crown is dark underneath
  });
  const near = ([x, , z]) => STATIONS.some((s) => Math.hypot(s.x - x, s.z - z) < 6.4);
  const GREENS = ["#3f9b52", "#57ad4c", "#2f8a55", "#86bb47", "#4aa35d"], PINES = ["#1e6f57", "#27805a", "#1a6350", "#34885a"];
  const leafColor = (k, x, z) => {
    const n = noise(x * 5.3 + 3, z * 5.3), set = k.includes("pine") ? PINES : GREENS;
    if (!k.includes("pine") && noise(x * 0.5 + 9, z * 0.5) > 0.66) return c.set(n > 0.5 ? "#ef6fae" : "#f08fbe"); // blossom, in groves
    return c.set(set[Math.floor(n * 0.999 * set.length)]).offsetHSL(0, 0, (noise(x * 9, z * 9) - 0.5) * 0.07);
  };
  const jobs = [];
  for (const [k, list] of Object.entries(spots)) {
    if (!k.startsWith("tree")) { for (const p of pieces(all, k)) jobs.push([k, list, p.geometry, p.material]); continue; }
    const a = list.filter(near), b = list.filter((p) => !near(p));
    if (a.length) { jobs.push([k + "_leaf", a, all[k + "_leaf"]?.geometry, leaf], [k, a, all[k + "_trunk"]?.geometry, bark]); }
    jobs.push([k + "_leaf", b, light[k].leaf, leaf], [k, b, light[k].trunk, bark]);
  }
  for (const [k, list, geometry, material] of jobs) {
      if (!geometry || !list.length) continue;
      const o = new THREE.InstancedMesh(geometry, material, list.length);
      if (!k.startsWith("tree")) o.userData.k = k;
      list.forEach(([x, y, z, s, a], i) => {
        o.setMatrixAt(i, m.compose(new THREE.Vector3(x, y - 0.01, z), q.setFromAxisAngle(up, a), new THREE.Vector3(s, s, s)));
        if (k.endsWith("_leaf")) o.setColorAt(i, leafColor(k, x, z));
      });
      o.castShadow = o.receiveShadow = true;
      group.add(o);
    }
  const one = (k, x, y, z, s = 1, a = 0) => {
    const g = new THREE.Group();
    for (const { geometry, material } of pieces(all, k)) { const o = new THREE.Mesh(geometry, material); o.castShadow = o.receiveShadow = true; g.add(o); }
    g.position.set(x, y, z); g.scale.setScalar(s); g.rotation.y = a;
    group.add(g);
    return g;
  };
  group.add(tufts());
  const boats = [[-21, 12.9, 1.1, 0.5], [6.2, 15, 1.25, 2.3], [28.5, 11, 1, 1.2], [-31, -4, 0.95, 5], [6, 2.6, 0.85, 3.9]].map(([x, z, s, a]) => one("sailboat", x, 0, z, s, a));
  const lighthouse = one("lighthouse", 27.4, ground(27.4, -4.6), -4.6, 1.25, 0.4);
  const pier = one("pier", -27.2, 0, 10.6, 1.1, 0.7);
  return { group, spots, leafColor, boats, one, lighthouse, pier, houses: ["house_a", "house_b", "house_c"].flatMap((k) => spots[k] || []) };
}
