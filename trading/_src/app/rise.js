// The way in: the island is stacked out of the sea, layer by layer, and the railway draws itself across it.
// Everything reads one clock. Any touch, key or scroll ends it at once; reduced motion and direct links never see it.
import { BRIDGE } from "./field.js";
const DONE = 2.7;
const part = (t, a, d) => Math.min(1, Math.max(0, (t - a) / d));
const back = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
const fall = (x) => (x < 0.62 ? 1 - (x / 0.62) ** 2 : 0.13 * Math.sin(((x - 0.62) / 0.38) * Math.PI)); // drops, one small bounce

// added to the ground and scenery shaders; uT is the clock
export const RISE_GLSL = `
#ifdef USE_INSTANCING
{float k=instanceMatrix[3].y/.6-1.; float h=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*43758.5); float q=clamp((uT-.45-k*.11-h*.35)/.38,0.,1.)-1.; transformed*=1.+2.4*q*q*q+1.4*q*q;}
#else
{float a=1.-clamp((uT-aLayer*.11)/.55,0.,1.); transformed.y-=a*a*a*(aLayer*.6+1.3);}
#endif`;

export function makeRise({ rail, stations, tram, coins, extras, shadow }) {
  const uniforms = { uT: { value: 99 } }, full = new Map();
  for (const o of rail.children) full.set(o, o.isInstancedMesh ? o.count : o.geometry.attributes.position.count);
  for (const o of rail.children) if (o.isInstancedMesh) o.computeBoundingSphere(); // measured while whole: three keeps the first answer, and an empty track would stay culled for good
  const arches = rail.children.filter((o) => o.isInstancedMesh)[1], sizes = extras.map((o) => o.scale.x);
  let t = DONE, on = false, stands = false;
  const hop = (x) => 1 + 0.09 * Math.sin(x * Math.PI);
  function pose() {
    uniforms.uT.value = on && !stands ? t : 99;
    const line = stands ? 1 : part(t, 0.55, 1.15);
    for (const [o, n] of full) {
      const k = o === arches ? part(line, BRIDGE[0], BRIDGE[1] - BRIDGE[0]) : line;
      if (o.isInstancedMesh) o.count = Math.floor(n * k); else o.geometry.setDrawRange(0, Math.floor((n * k) / 18) * 18);
      o.visible = k > 0;
    }
    stations.forEach((o, i) => { const s = stands ? hop(part(t, 0.75 + i * 0.2, 0.4)) : back(part(t, 0.75 + i * 0.2, 0.5)); o.visible = s > 0.01; o.scale.setScalar(Math.max(0.01, s)); });
    extras.forEach((o, i) => { const s = stands ? 1 : back(part(t, 0.9 + i * 0.2, 0.45)); o.visible = s > 0.01; o.scale.setScalar(Math.max(0.01, s * sizes[i])); });
    tram.visible = coins.visible = t > 1.75;
    shadow.intensity = stands ? 1 : part(t, 1.7, 0.6);
  }
  return {
    uniforms,
    get on() { return on; },
    get drop() { return on ? fall(part(t, 1.75, 0.6)) * 4 : 0; },
    start(up = false) { on = true; stands = up; t = 0; pose(); },
    finish() { if (!on) return; on = false; t = DONE; pose(); document.documentElement.classList.add("risen"); },
    tick(dt) { if (!on) return false; t += dt; if (t >= DONE) this.finish(); else { pose(); if (t > 1.6) document.documentElement.classList.add("risen"); } return true; },
  };
}
