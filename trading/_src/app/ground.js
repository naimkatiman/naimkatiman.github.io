// What makes the printed island a place: shade where things meet the ground, drawn grass, tufts that sway, and clouds passing over.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { SIZE, STATIONS, STEP, ground, noise, railDistance, samples, smooth } from "./field.js";
import { CELL, nx, nz } from "./terrain.js";
import { NOISE, uNoise } from "./noise.js";

export const air = { uNoise, uTime: { value: 0 }, uCloud: { value: 1 }, uPoke: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, -99, 0)) } };
// a tap sends a gust outwards from where it fell: xy the place, z the moment, w the strength
export const POKE = "uniform vec4 uPoke[4]; vec2 poked(vec2 p){ vec2 s=vec2(0.); for(int i=0;i<4;i++){ vec2 d=p-uPoke[i].xy; float r=length(d), a=uTime-uPoke[i].z-r*.13; if(a>0.&&a<3.) s+=(d/(r+.6)+vec2(.35,.1))*sin(a*13.)*exp(-a*2.1-r*.42)*uPoke[i].w; } return s; }\n";
const COVER = "{vec2 q=vW2.xz*.052+uTime*vec2(.016,.006); vCl=smoothstep(.56,.68,vn(q)*.62+vn(q*2.3+3.7)*.38)*uCloud;}", SHADE = "diffuseColor.rgb*=mix(vec3(1.),vec3(.7,.78,.92),vCl);";

// Lets clouds pass over a material; extra code can come along. A cloud edge is wide and soft, so models work it out per corner and only the land per pixel.
export function under(material, { vertex = "", fragment = "", head = "", pixel = false } = {}) {
  if (material.userData.under) return material;
  material.userData.under = true;
  const before = material.onBeforeCompile;
  material.onBeforeCompile = (s, r) => {
    before?.call(material, s, r);
    Object.assign(s.uniforms, air, material.userData.uniforms);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vW2; varying vec3 vN2; varying float vY; uniform float uTime,uCloud;\n" + (pixel ? "" : "varying float vCl;\n" + NOISE) + head)
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvY=position.y;\n" + vertex)
      .replace("#include <project_vertex>", "#include <project_vertex>\n{vec4 q=vec4(transformed,1.); vec3 n=objectNormal;\n#ifdef USE_INSTANCING\nq=instanceMatrix*q; n=mat3(instanceMatrix)*n;\n#endif\nvW2=(modelMatrix*q).xyz; vN2=mat3(modelMatrix)*n;}" + (pixel ? "" : COVER));
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vW2; varying vec3 vN2; varying float vY; uniform float uTime,uCloud;\n" + (pixel ? "" : "varying float vCl;\n") + (head === POKE ? "" : head) + (pixel ? NOISE : ""))
      .replace("#include <color_fragment>", "#include <color_fragment>\n" + fragment + (pixel ? "float vCl;" + COVER : "") + SHADE);
  };
  material.customProgramCacheKey = () => "under" + pixel + vertex.length + "," + fragment.length + (material.userData.lamp ? "L" : "");
  return material;
}

const TW = nx * 2 + 1, TH = nz * 2 + 1, T = CELL / 2;
// Shade baked once: darker beside a wall of layers, and around the foot of everything that stands on the island.
function bake(g, feet) {
  const w = nx + 1, level = new Int8Array(TW * TH), a = new Float32Array(TW * TH);
  for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) {
    const p = Math.min(nx - 1, i >> 1), q = Math.min(nz - 1, j >> 1), f = i / 2 - p, k = j / 2 - q;
    const h = (g[q * w + p] * (1 - f) + g[q * w + p + 1] * f) * (1 - k) + (g[(q + 1) * w + p] * (1 - f) + g[(q + 1) * w + p + 1] * f) * k;
    level[j * TW + i] = h < 0 ? -1 : Math.floor(h / STEP);
  }
  const rays = [];
  for (let n = 0; n < 12; n++) for (const r of [1.5, 3, 5, 8]) rays.push([Math.round(Math.cos((n * Math.PI) / 6) * r), Math.round(Math.sin((n * Math.PI) / 6) * r), 1.5 / r]);
  const total = rays.reduce((s, r) => s + r[2], 0);
  for (let j = 8; j < TH - 8; j++) for (let i = 8; i < TW - 8; i++) {
    const L = level[j * TW + i];
    if (L < 0) continue;
    let s = 0;
    for (const [x, y, k] of rays) { const d = level[(j + y) * TW + i + x] - L; if (d > 0) s += k * Math.min(1.6, 0.6 + d * 0.4); }
    a[j * TW + i] = Math.min(0.9, (s / total) * 1.35);
  }
  for (const [x, z, r, soft, k] of feet) {
    const R = r + soft, i0 = Math.max(0, Math.floor((x - R + SIZE.x) / T)), i1 = Math.min(TW - 1, Math.ceil((x + R + SIZE.x) / T)), j0 = Math.max(0, Math.floor((z - R + SIZE.z) / T)), j1 = Math.min(TH - 1, Math.ceil((z + R + SIZE.z) / T));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = Math.hypot(i * T - SIZE.x - x, j * T - SIZE.z - z), v = k * (1 - smooth(r * 0.7, R, d)), n = j * TW + i; if (v > a[n]) a[n] = v; }
  }
  const out = new Uint8Array(TW * TH);
  for (let n = 0; n < a.length; n++) out[n] = Math.round(a[n] * 255);
  const tex = new THREE.DataTexture(out, TW, TH, THREE.RedFormat);
  tex.unpackAlignment = 1; tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
  return tex;
}

export function dressLand(land, g, spots, extra) {
  const feet = [...extra];
  for (const s of STATIONS) feet.push([s.x, s.z, 3.0, 0.75, 0.62]);
  for (const [k, list] of Object.entries(spots)) for (const [x, , z, s] of list) feet.push(k.startsWith("house") ? [x, z, 0.62 * s, 0.4, 0.6] : k.startsWith("tree") ? [x, z, 0.2 * s, 0.42 * s, 0.5] : [x, z, 0.16 * s, 0.24 * s, 0.5]);
  for (let i = 0; i < samples.length; i += 2) feet.push([samples[i].x, samples[i].z, 0.5, 0.3, 0.42]);
  const u = (land.material.userData.uniforms = { uShade: { value: bake(g, feet) } });
  under(land.material, {
    pixel: true,
    head: "varying float vL; uniform sampler2D uShade;\n",
    vertex: "vL=aLayer;",
    fragment: `
vec2 g2=vW2.xz; float px=length(fwidth(g2))+1e-4;
if(vN2.y>.9){
 // two flat tints wander over every layer, and grass is drawn on the green ones
 float m=vn(g2*.62)*.6+vn(g2*1.7+9.)*.4, e=px*.5+.006;
 diffuseColor.rgb*=1.+.075*smoothstep(.56-e,.56+e,m)-.075*(1.-smoothstep(.41-e,.41+e,m));
 float green=step(.5,vL)*step(vL,3.5), see=1.-smoothstep(.03,.1,px);
 if(green*see>0.){
  vec2 c=floor(g2*2.6),f=fract(g2*2.6)-.5; float h=hs(c+3.1);
  if(h>.52&&vn(c*.21+4.)>.42){ vec2 q=f-(vec2(hs(c),hs(c+7.))-.5)*.5; float ink=0.;
   for(int i=0;i<3;i++){float b=(float(i)-1.); vec2 o=q-vec2(b*.07,0.); o.x-=b*.35*(-o.y); float len=.13-.03*abs(b); ink=max(ink,(1.-smoothstep(.014,.014+px*3.,abs(o.x)))*step(-len,o.y)*step(o.y,.03));}
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.66,.8,.66),ink*see);}
 }
 float sh=texture2D(uShade,(g2+vec2(${SIZE.x.toFixed(1)},${SIZE.z.toFixed(1)}))/${T.toFixed(4)}/vec2(${TW}.,${TH}.)+.5/vec2(${TW}.,${TH}.)).r;
 diffuseColor.rgb*=mix(vec3(1.),vec3(.4,.45,.62),sh);
}else{
 // a wall is dark at its foot and catches light at its lip
 float y=clamp((vW2.y-vL*${STEP.toFixed(2)})/${STEP.toFixed(2)},0.,1.);
 diffuseColor.rgb*=mix(vec3(.6,.6,.72),vec3(1.08,1.05,1.),smoothstep(0.,.85,y));
 float ln=abs(fract(y*3.+vn(g2*.8)*.35)-.5); diffuseColor.rgb*=1.-.1*(1.-smoothstep(.05,.05+fwidth(y)*4.,ln));
}
`,
  });
  return u;
}

// Tufts and flowers around the stations and along the line, where people look closely.
export function tufts() {
  const group = new THREE.Group(), blades = [];
  for (let i = 0; i < 5; i++) {
    const a = i * 1.257, g = new THREE.ConeGeometry(0.022, 0.2 + (i % 3) * 0.05, 3, 1, true).translate(0, 0.1, 0).rotateZ(0.3 * Math.cos(a)).rotateX(0.3 * Math.sin(a)).translate(Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05);
    blades.push(g);
  }
  const tuft = mergeGeometries(blades), nor = tuft.attributes.normal;
  for (let i = 0; i < nor.count; i++) nor.setXYZ(i, nor.getX(i) * 0.35, 1, nor.getZ(i) * 0.35); // lit like the ground it grows from
  const bloom = mergeGeometries([new THREE.CylinderGeometry(0.008, 0.008, 0.17, 3).translate(0, 0.085, 0).toNonIndexed(), new THREE.IcosahedronGeometry(0.048, 0).scale(1, 0.7, 1).translate(0, 0.19, 0)]);
  let seed = 77;
  const r = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const A = [], B = [];
  for (let i = 0; i < 26000 && A.length < 2400; i++) {
    const x = (r() * 2 - 1) * 28, z = (r() * 2 - 1) * 13, s = Math.min(...STATIONS.map((q) => Math.hypot(q.x - x, q.z - z)));
    if (s < 3.15 || s > 9.5 || r() > 1.15 - s / 11 || noise(x * 0.8 + 3, z * 0.8) < 0.42) continue;
    const y = ground(x, z), l = Math.round(y / STEP);
    if (l < 2 || l > 4 || railDistance(x, z)[0] < 0.72) continue;
    if ([[0.13, 0], [-0.13, 0], [0, 0.13], [0, -0.13]].some(([a, b]) => ground(x + a, z + b) !== y)) continue;
    (noise(x * 1.1 + 20, z * 1.1) > 0.7 && r() > 0.45 ? B : A).push([x, y, z, 0.7 + r() * 0.75, r() * 6.28, l]);
  }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  const sway = "{float w=uTime*1.7+instanceMatrix[3].x*.9+instanceMatrix[3].z*.7; transformed.x+=(sin(w)+.4*sin(w*2.3))*.16*position.y; transformed.xz+=poked(instanceMatrix[3].xz)*1.3*position.y;}\n";
  for (const [list, geometry, tint] of [[A, tuft, (l) => c.set(["#6fae4c", "#4f9a4c", "#94a844"][l - 2])], [B, bloom, () => c.set(["#fff6dc", "#ffd24f", "#f48fc0", "#fffdf5"][Math.floor(r() * 4)])]]) {
    if (!list.length) continue;
    const o = new THREE.InstancedMesh(geometry, under(new THREE.MeshLambertMaterial({ color: "#ffffff" }), { head: POKE, vertex: sway, fragment: "diffuseColor.rgb*=mix(.62,1.12,smoothstep(0.,.2,vY));" }), list.length);
    list.forEach(([x, y, z, s, a, l], i) => { o.setMatrixAt(i, m.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, a), new THREE.Vector3(s, s, s))); o.setColorAt(i, tint(l).offsetHSL(0, 0, (r() - 0.5) * 0.08)); });
    o.receiveShadow = true;
    group.add(o);
  }
  return group;
}
