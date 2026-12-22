// One number runs the light: 1 is noon, 0 is night. In between the sun really sets and the moon rises on the other side.
import * as THREE from "three";
import { RAIL_Y, STATIONS } from "./field.js";
import { RISE_GLSL } from "./rise.js";
const C = (s) => new THREE.Color(s);
const mixIn = (stops, k, out) => { const x = k * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(x)); return out.copy(stops[i]).lerp(stops[i + 1], x - i); };
const NIGHT_TO_DAY = {
  far: ["#0a1d33", "#5b4a78", "#1f8fb6"], deep: ["#0a1d33", "#5b4a78", "#1f8fb6"], mid: ["#12365a", "#a65f7d", "#3fb4c9"], shallow: ["#1f5a78", "#f0a07e", "#8fe0dc"], haze: ["#16304f", "#c08a92", "#93d0da"], line: ["#8fc4e6", "#ffe3bf", "#f4fffb"],
  sky: ["#6f92d8", "#ffb9a0", "#c4e4ff"], soil: ["#1b2748", "#8a4f5c", "#a9925f"], sun: ["#a9c6ff", "#ff9a55", "#ffdca6"],
};
for (const k in NIGHT_TO_DAY) NIGHT_TO_DAY[k] = NIGHT_TO_DAY[k].map(C);

// Lamps light the printed ground around them. Done in the land's own shader, so a dozen lamps cost one draw call and no lights.
export const LAMPS = 12;
export function lampGround(material, uniforms) {
  const before = material.onBeforeCompile;
  material.onBeforeCompile = (s, r) => {
    before?.call(material, s, r);
    Object.assign(s.uniforms, uniforms);
    if (!s.vertexShader.includes("vLamp")) s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vLamp; uniform float uT;\n#ifndef USE_INSTANCING\nattribute float aLayer;\n#endif").replace("#include <begin_vertex>", "#include <begin_vertex>" + RISE_GLSL).replace("#include <project_vertex>", "#include <project_vertex>\nvec4 lp=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nlp=instanceMatrix*lp;\n#endif\nvLamp=(modelMatrix*lp).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vLamp; uniform vec4 uLamps[${LAMPS}]; uniform float uGlow;`)
      .replace("#include <opaque_fragment>", `if(uGlow>0.){float lit=0.; for(int i=0;i<${LAMPS};i++){float q=distance(vLamp,uLamps[i].xyz)/uLamps[i].w; lit+=max(0.,1.-q)*max(0.,1.-q);}\noutgoingLight+=(diffuseColor.rgb*vec3(1.5,.74,.3)+vec3(.17,.06,.012))*min(lit,1.1)*uGlow;}\n#include <opaque_fragment>`);
  };
}

export function makeDaylight({ scene, sun, hemi, water, lamps, lampMaterials, beam }) {
  const uniforms = { uLamps: { value: Array.from({ length: LAMPS }, (_, i) => lamps[i] || new THREE.Vector4(0, -99, 0, 1)) }, uGlow: { value: 0 } };
  const local = new THREE.PointLight("#ffbe6b", 0, 13, 1.6);
  scene.add(local);
  const base = lampMaterials.map((m) => m.emissive.clone());
  let k = 1, to = 1;
  const c = C("#fff"), root = document.documentElement;
  function apply() {
    const T = NIGHT_TO_DAY;
    mixIn(T.far, k, scene.background); mixIn(T.haze, k, scene.fog.color);
    mixIn(T.far, k, water.uFar.value); mixIn(T.deep, k, water.uDeep.value); mixIn(T.mid, k, water.uMid.value); mixIn(T.shallow, k, water.uShallow.value); mixIn(T.line, k, water.uLine.value);
    mixIn(T.sky, k, hemi.color); mixIn(T.soil, k, hemi.groundColor); mixIn(T.sun, k, sun.color);
    hemi.intensity = 0.78 + 0.47 * k;
    const day = k > 0.46, h = day ? (k - 0.46) / 0.54 : 1 - k / 0.46; // height of whichever body is up
    const el = (day ? 9 + 29 * h : 9 + 40 * h) * (Math.PI / 180), az = day ? -1.45 + 0.54 * h : 1.25 - 0.45 * h;
    sun.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el) * 0.95).multiplyScalar(48);
    sun.intensity = Math.min(1, h * 3.2) * (day ? 4.5 : 1.05);
    const dark = 1 - THREE.MathUtils.smoothstep(k, 0.35, 0.72);
    uniforms.uGlow.value = dark;
    lampMaterials.forEach((m, i) => m.emissive.copy(base[i]).multiplyScalar(0.55 + 1.5 * dark));
    local.intensity = 26 * dark;
    local.visible = dark > 0.004; // a lamp that is off should cost nothing
    beam.material.opacity = 0.26 * dark; beam.visible = dark > 0.02;
    mixIn(T.far, k, c);
    root.style.setProperty("--sea", "#" + c.getHexString());
  }
  return {
    uniforms, local, apply,
    get night() { return to === 0; }, get k() { return k; },
    set(night, now) { to = night ? 0 : 1; if (now) { k = to; apply(); } root.classList.toggle("night", night); },
    // returns true while the light is changing, so shadows are redrawn
    tick(dt, t) {
      beam.rotation.y = t * 0.55;
      if (k === to) return false;
      k = to > k ? Math.min(1, k + dt / 2.4) : Math.max(0, k - dt / 2.4);
      apply();
      return true;
    },
  };
}
export const lampSpots = (st, lighthouse, houses) => {
  const out = [];
  st.forEach((m, i) => {
    for (const [name, a] of Object.entries(m.anchors)) if (/^lamp/.test(name) && out.length < 8) out.push(new THREE.Vector4(STATIONS[i].x + a[0], RAIL_Y + a[1] * 0.4, STATIONS[i].z + a[2], 3.4));
    out.push(new THREE.Vector4(STATIONS[i].x, RAIL_Y + 0.6, STATIONS[i].z + 0.6, 4.6));
  });
  for (const h of houses) out.push(new THREE.Vector4(h[0], h[1] + 0.3, h[2], 1.9));
  return out.slice(0, LAMPS);
};
