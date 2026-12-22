// Turns the height function into stacked, bevelled contour layers.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { SIZE, STEP, height } from "./field.js";

export const CELL = 0.32;
export const nx = Math.ceil((SIZE.x * 2) / CELL), nz = Math.ceil((SIZE.z * 2) / CELL);

export function sampleGrid() {
  const g = new Float32Array((nx + 1) * (nz + 1));
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) g[j * (nx + 1) + i] = height(-SIZE.x + i * CELL, -SIZE.z + j * CELL);
  return g;
}

function loops(g, level) {
  const at = (i, j) => (i <= 0 || j <= 0 || i >= nx || j >= nz ? -1 : g[j * (nx + 1) + i] - level);
  const next = new Map();
  const P = new Map();
  const cut = (i0, j0, i1, j1) => {
    // one key per grid edge, whichever cell asks
    const key = i0 + j0 * 4096 < i1 + j1 * 4096 ? `${i0},${j0},${i1},${j1}` : `${i1},${j1},${i0},${j0}`;
    if (!P.has(key)) {
      const a = at(i0, j0), b = at(i1, j1), t = Math.min(0.94, Math.max(0.06, a / (a - b)));
      P.set(key, [-SIZE.x + (i0 + (i1 - i0) * t) * CELL, -SIZE.z + (j0 + (j1 - j0) * t) * CELL]);
    }
    return key;
  };
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
      const s = c.map(([a, b]) => at(a, b) > 0);
      if (s[0] === s[1] && s[1] === s[2] && s[2] === s[3]) continue;
      const enter = [], leave = [];
      for (let k = 0; k < 4; k++) {
        const m = (k + 1) % 4;
        if (s[k] !== s[m]) (s[k] ? leave : enter).push([k, cut(...c[k], ...c[m])]);
      }
      // walk with the land on one side: each "leave" edge pairs with the nearest following "enter" edge
      for (const [k, a] of leave) {
        let best = null, bd = 9;
        for (const [m, b] of enter) {
          const d = (m - k + 4) % 4;
          if (d < bd) (bd = d), (best = b);
        }
        next.set(a, best);
      }
    }
  const out = [];
  while (next.size) {
    const start = next.keys().next().value;
    let k = start;
    const loop = [];
    while (next.has(k)) {
      loop.push(P.get(k));
      const n = next.get(k);
      next.delete(k);
      k = n;
    }
    if (loop.length > 9) out.push(soften(loop));
  }
  return out;
}
const soften = (l) => {
  for (let r = 0; r < 2; r++)
    l = l.map((p, i) => {
      const a = l[(i + l.length - 1) % l.length], b = l[(i + 1) % l.length];
      return [p[0] * 0.5 + (a[0] + b[0]) * 0.25, p[1] * 0.5 + (a[1] + b[1]) * 0.25];
    });
  return l;
};
const area = (l) => l.reduce((s, p, i) => { const q = l[(i + 1) % l.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
const inside = ([x, y], l) => {
  let r = false;
  for (let i = 0, j = l.length - 1; i < l.length; j = i++)
    if (l[i][1] > y !== l[j][1] > y && x < ((l[j][0] - l[i][0]) * (y - l[i][1])) / (l[j][1] - l[i][1]) + l[i][0]) r = !r;
  return r;
};

export const TINTS = ["#f3dfa2", "#8fc46b", "#6fb163", "#b9c964", "#ecc45a", "#e79a41", "#cf6f33", "#a94f28", "#8f4326", "#f7ead2", "#fffaf0", "#ffffff", "#ffffff"];

export function buildLand(g) {
  const caps = [], sides = [];
  const brown = new THREE.Color("#7a3d17");
  for (let k = 0; k < TINTS.length; k++) {
    const all = loops(g, k * STEP).filter((l) => Math.abs(area(l)) > 0.5);
    if (!all.length) break;
    const sign = Math.sign(area(all.reduce((a, b) => (Math.abs(area(a)) > Math.abs(area(b)) ? a : b))));
    const outer = all.filter((l) => Math.sign(area(l)) === sign), holes = all.filter((l) => Math.sign(area(l)) !== sign);
    for (const o of outer) {
      const shape = new THREE.Shape(o.map(([x, z]) => new THREE.Vector2(x, -z)));
      for (const h of holes) if (inside(h[0], o)) shape.holes.push(new THREE.Path(h.map(([x, z]) => new THREE.Vector2(x, -z))));
      const low = k === 0 ? 0.5 : 0.02, b = 0.045;
      const geo = new THREE.ExtrudeGeometry(shape, { depth: STEP + low - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 1 });
      geo.rotateX(-Math.PI / 2);
      geo.translate(0, k * STEP - low + b, 0);
      geo.deleteAttribute("uv");
      const n = geo.attributes.position.count, col = new Float32Array(n * 3);
      const tint = new THREE.Color(TINTS[k]), edge = tint.clone().lerp(brown, 0.42), nor = geo.attributes.normal;
      for (let i = 0; i < n; i++) (nor.getY(i) > 0.9 ? tint : edge).toArray(col, i * 3);
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      geo.setAttribute("aLayer", new THREE.BufferAttribute(new Float32Array(n).fill(k), 1));
      caps.push(geo);
    }
  }
  const land = new THREE.Mesh(mergeGeometries(caps.reverse()), /* the top layers first: what they cover is then never coloured in */ new THREE.MeshLambertMaterial({ vertexColors: true }));
  land.castShadow = land.receiveShadow = true;
  land.name = "land";
  land.renderOrder = 1; // after the machines and trees in front of it, for the same reason
  return land;
}
