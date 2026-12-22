// Two kinds of noise, worked out once into a tile of 64 by 64 cells and then only looked up: red is value noise, green is gradient noise.
import * as THREE from "three";
const CELLS = 64, PER = 8, N = CELLS * PER;

function tile() {
  let s = 4711;
  const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const val = new Float32Array(CELLS * CELLS), gx = new Float32Array(CELLS * CELLS), gy = new Float32Array(CELLS * CELLS);
  for (let i = 0; i < val.length; i++) { val[i] = r(); gx[i] = r() * 2 - 1; gy[i] = r() * 2 - 1; }
  const out = new Uint16Array(N * N * 2), half = THREE.DataUtils.toHalfFloat;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = Math.floor(x / PER), j = Math.floor(y / PER), f = x / PER - i, k = y / PER - j;
    const a = j * CELLS + i, b = j * CELLS + ((i + 1) % CELLS), c = ((j + 1) % CELLS) * CELLS + i, d = ((j + 1) % CELLS) * CELLS + ((i + 1) % CELLS);
    const u = f * f * (3 - 2 * f), v = k * k * (3 - 2 * k), U = f * f * f * (f * (f * 6 - 15) + 10), V = k * k * k * (k * (k * 6 - 15) + 10);
    const value = (val[a] * (1 - u) + val[b] * u) * (1 - v) + (val[c] * (1 - u) + val[d] * u) * v;
    const slope = ((gx[a] * f + gy[a] * k) * (1 - U) + (gx[b] * (f - 1) + gy[b] * k) * U) * (1 - V) + ((gx[c] * f + gy[c] * (k - 1)) * (1 - U) + (gx[d] * (f - 1) + gy[d] * (k - 1)) * U) * V;
    const o = (y * N + x) * 2;
    out[o] = half(value); out[o + 1] = half(0.5 + 0.62 * slope);
  }
  const t = new THREE.DataTexture(out, N, N, THREE.RGFormat, THREE.HalfFloatType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}
export const uNoise = { value: tile() };
export const NOISE = `
uniform sampler2D uNoise;
float hs(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){return texture2D(uNoise,p*${(1 / CELLS).toFixed(8)}).r;}
float n2(vec2 p){return texture2D(uNoise,p*${(1 / CELLS).toFixed(8)}).g;}`;
