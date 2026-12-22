// The signal the tram carries: twenty coins of $5. A coin is always in one place, on the crate or in somebody's bin.
import * as THREE from "three";
import { sound } from "./sound.js";
export const COIN = 5, COUNT = 20;
export function makeCoins() {
  const g = new THREE.CylinderGeometry(0.125, 0.125, 0.046, 20);
  const mesh = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: "#ffc53d", metalness: 0.35, roughness: 0.32, emissive: "#5a3500", emissiveIntensity: 0.35 }), COUNT);
  mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false;
  const list = Array.from({ length: COUNT }, (_, i) => ({ at: "crate", from: "crate", slot: i, old: i, k: 1, wait: 0 }));
  const places = {}, a = new THREE.Vector3(), b = new THREE.Vector3(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1);
  let moving = false;
  return {
    mesh, places,
    // want = { spread: 3, slippage: 2, delay: 1 }: how many coins each bin should hold. Everything else rides on the crate.
    share(want) {
      const have = { crate: [] };
      for (const k in want) have[k] = [];
      for (const c of list) (have[c.at] ||= []).push(c);
      for (const k in have) have[k].sort((x, y) => x.slot - y.slot);
      const send = (c, to) => { if (c.k >= 1) (c.from = c.at), (c.old = c.slot), (c.k = 0); c.at = to; have[to].push(c); };
      for (const k in have) if (k !== "crate") while (have[k].length > (want[k] || 0)) send(have[k].pop(), "crate");
      let n = 0;
      for (const k in want) while (have[k].length < want[k] && have.crate.length) { const c = have.crate.pop(); send(c, k); c.wait = n++ * 0.045; }
      for (const k in have) have[k].forEach((c, i) => { if (c.slot !== i && c.k >= 1) (c.from = c.at), (c.old = c.slot), (c.k = 0.6); c.slot = i; });
    },
    get moving() { return moving; },
    tick(dt, still) {
      moving = false;
      list.forEach((c, i) => {
        if (still) c.k = 1;
        if (c.k < 1) { moving = true; if (c.wait > 0) c.wait -= dt; else { c.k = Math.min(1, c.k + dt / 0.55); if (c.k === 1) sound.coin(c.slot); } }
        const to = places[c.at], from = places[c.from];
        if (!to) return;
        to(c.slot, b);
        if (c.k < 1 && from) {
          from(c.old, a);
          const s = c.k * c.k * (3 - 2 * c.k), up = Math.sin(Math.PI * s) * (0.5 + a.distanceTo(b) * 0.3);
          b.lerpVectors(a, b, s); b.y += up;
          q.setFromEuler(e.set(s * Math.PI * 4, 0, s * Math.PI * 2));
        } else q.identity();
        mesh.setMatrixAt(i, m.compose(b, q, one));
      });
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
