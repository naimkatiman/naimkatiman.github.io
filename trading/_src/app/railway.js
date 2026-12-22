// Track, sleepers, ballast and the viaduct.
import * as THREE from "three";
import { BRIDGE, RAIL_Y, curve, length } from "./field.js";

function ribbon(offset, w, y0, y1, n = 640) {
  const pos = [], idx = [], p = new THREE.Vector3(), t = new THREE.Vector3();
  for (let i = 0; i <= n; i++) {
    curve.getPointAt(i / n, p); curve.getTangentAt(i / n, t);
    const sx = -t.z, sz = t.x;
    for (const [o, y] of [[offset - w / 2, y0], [offset - w / 2, y1], [offset + w / 2, y1], [offset + w / 2, y0]]) pos.push(p.x + sx * o, y, p.z + sz * o);
    if (i < n) for (let k = 0; k < 3; k++) { const a = i * 4 + k, b = a + 4; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  return flat;
}

export function buildRailway(props) {
  const group = new THREE.Group();
  const add = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; group.add(o); return o; };
  const both = THREE.DoubleSide;
  add(ribbon(0, 1.02, RAIL_Y - 0.02, RAIL_Y + 0.05), new THREE.MeshStandardMaterial({ color: "#d6127e", roughness: 0.6, side: both }));
  const steel = new THREE.MeshStandardMaterial({ color: "#fdf6ea", roughness: 0.35, metalness: 0.2, side: both });
  add(ribbon(-0.3, 0.075, RAIL_Y + 0.08, RAIL_Y + 0.17), steel);
  add(ribbon(0.3, 0.075, RAIL_Y + 0.08, RAIL_Y + 0.17), steel);
  const n = Math.round(length / 0.42), m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3(), t = new THREE.Vector3();
  const sl = new THREE.InstancedMesh(new THREE.BoxGeometry(0.15, 0.06, 0.86), new THREE.MeshStandardMaterial({ color: "#5b1238", roughness: 0.8 }), n);
  for (let i = 0; i < n; i++) {
    curve.getPointAt((i + 0.5) / n, p); curve.getTangentAt((i + 0.5) / n, t);
    q.setFromAxisAngle(up, Math.atan2(-t.z, t.x));
    sl.setMatrixAt(i, m.compose(p.setY(RAIL_Y + 0.075), q, one));
  }
  sl.receiveShadow = true;
  group.add(sl);
  const arch = props?.bridge_arch;
  if (arch) {
    const a = BRIDGE[0] - 0.004, b = BRIDGE[1] + 0.004, k = Math.max(1, Math.round(((b - a) * length) / 2));
    const br = new THREE.InstancedMesh(arch.geometry, arch.material, k);
    const s = new THREE.Vector3(((b - a) * length) / k / 2 + 0.02, 1, 1.15);
    for (let i = 0; i < k; i++) {
      const at = a + ((i + 0.5) / k) * (b - a);
      curve.getPointAt(at, p); curve.getTangentAt(at, t);
      q.setFromAxisAngle(up, Math.atan2(-t.z, t.x));
      br.setMatrixAt(i, m.compose(p.setY(RAIL_Y - 2.42), q, s));
    }
    br.castShadow = br.receiveShadow = true;
    group.add(br);
  }
  return group;
}
