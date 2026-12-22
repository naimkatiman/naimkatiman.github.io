// Light trees for the far woods. The sculpted ones from the model set are kept for the ground around the stations.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
const bump = (g, k, seed) => {
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = Math.sin(v.x * 5.1 + seed) * Math.sin(v.y * 4.7 + seed * 2) * Math.sin(v.z * 5.3 + seed * 3); v.multiplyScalar(1 + n * k); p.setXYZ(i, v.x, v.y, v.z); }
  return g; // keeps the smooth normals of the source shape, so a lobe reads as a leafy mass and not as a gem
};
const trunk = (h, r) => new THREE.CylinderGeometry(r * 0.6, r, h, 5).translate(0, h / 2, 0);
export function lightTrees() {
  const round = (list) => mergeGeometries(list.map((a, i) => { const g = new THREE.IcosahedronGeometry(1, 1); bump(g, 0.12, i + a[0] * 9); return g.scale(a[3], a[3] * 0.88, a[3]).translate(a[0], a[1], a[2]); }));
  const pine = (tiers) => mergeGeometries(tiers.map(([y, r, h], i) => bump(new THREE.ConeGeometry(r, h, 10, 1), 0.1, i * 3 + 1).translate(0, y, 0)));
  return {
    tree_round_a: { leaf: round([[0, 1.0, 0, 0.36], [0.27, 0.8, 0.1, 0.27], [-0.25, 0.82, -0.08, 0.28], [0.02, 0.76, 0.28, 0.25], [0.04, 0.8, -0.27, 0.24]]), trunk: trunk(0.7, 0.07) },
    tree_round_b: { leaf: round([[0.05, 1.12, 0, 0.29], [-0.2, 0.86, 0.12, 0.3], [0.24, 0.8, -0.08, 0.27], [0, 0.72, -0.22, 0.24]]), trunk: trunk(0.66, 0.065) },
    tree_pine_a: { leaf: pine([[0.5, 0.4, 0.56], [0.82, 0.31, 0.5], [1.12, 0.22, 0.46], [1.4, 0.13, 0.36]]), trunk: trunk(0.36, 0.06) },
    tree_pine_b: { leaf: pine([[0.46, 0.36, 0.6], [0.86, 0.26, 0.58], [1.24, 0.15, 0.5]]), trunk: trunk(0.34, 0.06) },
  };
}
