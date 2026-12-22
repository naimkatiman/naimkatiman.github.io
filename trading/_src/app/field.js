// The shape of the island: one height function shared by the terrain, the water, the trees and the bridge.
import { CatmullRomCurve3, Vector3 } from "three";

export const STEP = 0.6; // thickness of one contour layer
export const RAIL_Y = STEP * 2; // the railway runs level, on top of the second layer
export const RAIL_FRONT = 2.9; // distance from a station's centre to the track in front of it
export const STATIONS = [
  { id: "look", x: -17.5, z: 4.2 },
  { id: "test", x: -8.6, z: -5.6 },
  { id: "cost", x: 0.4, z: 3.4 },
  { id: "replay", x: 9.2, z: -6.6 },
  { id: "audit", x: 18, z: 2.2 },
];
export const SIZE = { x: 34, z: 25 }; // half extents of the field

const pts = [];
const v = (x, z) => pts.push(new Vector3(x, RAIL_Y, z));
v(-25.5, 8.8);
v(-23, 7.8);
for (const s of STATIONS) for (const dx of [-2.6, 0, 2.6]) v(s.x + dx, s.z + RAIL_FRONT);
v(23.6, 4.2);
v(26, 2.4);
export const curve = new CatmullRomCurve3(pts, false, "centripetal");
curve.arcLengthDivisions = 1200;
const N = 700;
export const samples = curve.getSpacedPoints(N);
export const length = curve.getLength();

export const stops = STATIONS.map((s) => {
  let best = 0, d = 1e9;
  samples.forEach((p, i) => {
    const q = (p.x - s.x) ** 2 + (p.z - s.z - RAIL_FRONT) ** 2;
    if (q < d) (d = q), (best = i);
  });
  return best / N;
});

// The track leaves the ground and crosses the inlet here.
const mid = (a, b, k) => stops[a] + (stops[b] - stops[a]) * k;
export const BRIDGE = [mid(2, 3, 0.3), mid(2, 3, 0.74)];

const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
export function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), w = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
}
const fbm = (x, y) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1 + 3) * 0.3 + noise(x * 4.3 + 1, y * 4.3 + 9) * 0.15;
export const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;

const HILLS = [
  [-16.4, -6.2, 5.2, 3.7], [-20.5, -3.2, 2.2, 3.2], [-0.6, -8.6, 5.4, 3.9], [3, -5.0, 1.7, 2.6],
  [18.6, -6.2, 4.6, 3.6], [23.2, -3.4, 1.9, 2.8], [-8.4, 7.6, 2.5, 3.6], [10.6, 5.4, 2.0, 3.2], [-26, 2.4, 1.6, 2.6],
];

export function railDistance(x, z) {
  let d = 1e9, at = 0;
  for (let i = 0; i <= N; i += 2) {
    const p = samples[i], q = (p.x - x) ** 2 + (p.z - z) ** 2;
    if (q < d) (d = q), (at = i / N);
  }
  return [Math.sqrt(d), at];
}

export function height(x, z) {
  const e = 1 - ((x + 0.5) / 28.5) ** 2 - ((z - 0.2) / 14.8) ** 2;
  let h = e * 2.7 + (fbm(x * 0.17 + 11, z * 0.17 + 5) - 0.5) * 2.5;
  for (const [hx, hz, k, r] of HILLS) {
    const q = Math.hypot(x - hx, (z - hz) * 1.12) / r;
    h += k * (0.72 * Math.exp(-q * q) + 0.5 * Math.exp(-q * 2.6)); // a broad foot and a real summit
  }
  // the inlet that the viaduct crosses, running in from the south
  const cx = 5.2 + Math.sin(z * 0.35) * 0.9;
  const inlet = Math.exp(-((x - cx) ** 2) / 4.2) * smooth(-6.2, -1.5, z);
  h -= inlet * 5.4;
  const [d, t] = railDistance(x, z);
  const over = smooth(BRIDGE[0] - 0.012, BRIDGE[0] + 0.012, t) * (1 - smooth(BRIDGE[1] - 0.012, BRIDGE[1] + 0.012, t));
  h = mix(h, STEP * 1.5, (1 - smooth(1.05, 3.4, d)) * (1 - over));
  for (const s of STATIONS) {
    const q = Math.hypot(x - s.x, z - s.z);
    h = mix(h, STEP * 1.5, 1 - smooth(3.3, 5.2, q));
  }
  return h;
}
// y of the printed surface a tree or a house stands on
export const ground = (x, z) => {
  const h = height(x, z);
  return h < 0 ? 0 : (Math.floor(h / STEP) + 1) * STEP;
};
