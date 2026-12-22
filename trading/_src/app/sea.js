// The sea, drawn the way old charts drew it: flat depth tints and fine shore lines that drift outward. It answers when you touch it.
import * as THREE from "three";
import { SIZE } from "./field.js";
import { CELL, nx, nz } from "./terrain.js";

const w = nx + 1, h = nz + 1, RINGS = 14;

// Distance to the coast. Every sea cell looks for its nearest real crossing of the shoreline, so the lines run as smoothly as the shore does.
function coast(g) {
  const px = new Float32Array(w * h).fill(1e6), pz = new Float32Array(w * h).fill(1e6);
  const far = (k, i, j) => (px[k] - i) ** 2 + (pz[k] - j) ** 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i;
    if (g[k] > 0) { px[k] = i; pz[k] = j; continue; }
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = i + a, y = j + b;
      if (x < 0 || y < 0 || x >= w || y >= h || g[y * w + x] <= 0) continue;
      const t = g[k] / (g[k] - g[y * w + x]);
      if ((a * t) ** 2 + (b * t) ** 2 < far(k, i, j)) (px[k] = i + a * t), (pz[k] = j + b * t);
    }
  }
  const ask = (i, j, a, b) => {
    const x = i + a, y = j + b;
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const k = j * w + i, n = y * w + x;
    if (far(n, i, j) < far(k, i, j)) (px[k] = px[n]), (pz[k] = pz[n]);
  };
  for (let round = 0; round < 2; round++) {
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) ask(i, j, -1, 0), ask(i, j, 0, -1), ask(i, j, -1, -1), ask(i, j, 1, -1);
      for (let i = w - 1; i >= 0; i--) ask(i, j, 1, 0);
    }
    for (let j = h - 1; j >= 0; j--) {
      for (let i = w - 1; i >= 0; i--) ask(i, j, 1, 0), ask(i, j, 0, 1), ask(i, j, 1, 1), ask(i, j, -1, 1);
      for (let i = 0; i < w; i++) ask(i, j, -1, 0);
    }
  }
  const d = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i; d[k] = g[k] > 0 ? 0 : Math.sqrt(far(k, i, j)) * CELL; }
  return d;
}

export function buildSea(g) {
  const data = coast(g), half = new Uint16Array(w * h);
  for (let i = 0; i < data.length; i++) half[i] = THREE.DataUtils.toHalfFloat(data[i]);
  const tex = new THREE.DataTexture(half, w, h, THREE.RedFormat, THREE.HalfFloatType);
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  const mat = new THREE.MeshLambertMaterial(), rings = Array.from({ length: RINGS }, () => new THREE.Vector4(0, 0, -100, 0));
  const u = { uCoast: { value: tex }, uTime: { value: 0 }, uNow: { value: 0 }, uRing: { value: rings }, uShallow: { value: new THREE.Color("#8fe0dc") }, uMid: { value: new THREE.Color("#3fb4c9") }, uDeep: { value: new THREE.Color("#1f8fb6") }, uLine: { value: new THREE.Color("#f4fffb") }, uFar: { value: new THREE.Color("#1f8fb6") } };
  const sx = (nx * CELL).toFixed(3), sz = (nz * CELL).toFixed(3);
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vW;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>
varying vec3 vW; uniform sampler2D uCoast; uniform float uTime,uNow; uniform vec4 uRing[${RINGS}]; uniform vec3 uShallow,uMid,uDeep,uLine,uFar;
vec2 g2(vec2 q){q=vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3)));return fract(sin(q)*43758.5453)*2.-1.;}
// slopes at the corners instead of heights: no plateaus, so no square corners in what it bends
float n2(vec2 p){vec2 i=floor(p),f=p-i,a=f*f*f*(f*(f*6.-15.)+10.);
return .5+.62*mix(mix(dot(g2(i),f),dot(g2(i+vec2(1,0)),f-vec2(1,0)),a.x),mix(dot(g2(i+vec2(0,1)),f-vec2(0,1)),dot(g2(i+vec2(1,1)),f-vec2(1,1)),a.x),a.y);}`)
      .replace("#include <color_fragment>", `
const vec2 span=vec2(${sx},${sz}); vec2 uv=(vW.xz+vec2(${SIZE.x.toFixed(1)},${SIZE.z.toFixed(1)}))/span*(1.-1./vec2(${w}.,${h}.))+.5/vec2(${w}.,${h}.);
vec2 cl=clamp(uv,.002,.998); float d=texture2D(uCoast,cl).r+length((uv-cl)*span);
// rings from every touch run out over the water and push the shore lines about as they pass
float ring=0.,push=0.;
for(int i=0;i<${RINGS};i++){vec4 q=uRing[i]; float age=uNow-q.z,life=1.1+2.3*q.w; if(q.w<=0.||age<0.||age>life)continue;
 float r=length(vW.xz-q.xy),a=1.-age/life,f=age*2.4/(1.+age*.22),x=r-f,px=fwidth(r)*1.2+.01,brk=smoothstep(.3,.46,n2(vW.xz*1.1+q.z));
 for(int j=0;j<2;j++){if(j==1&&q.w<.6)break; float wd=(.05+.1*q.w)*a*(1.-float(j)*.45); ring=max(ring,(1.-smoothstep(wd,wd+px,abs(x+float(j)*.8)))*min(1.,a*1.8)*brk*step(float(j)*.8,f));}
 push+=sin(x*4.)*exp(-x*x*.9)*q.w*a;}
float wob=(n2(vW.xz*.5+uTime*.1)-.5)*1.3+push*.3; float e=d+wob;
float aa=fwidth(e)*1.2+.004;
vec3 c=mix(uShallow,uMid,smoothstep(1.15-aa,1.15+aa,e)); c=mix(c,mix(uMid,uDeep,.5),smoothstep(3.1-aa,3.1+aa,e)); c=mix(c,uDeep,smoothstep(6.2-aa,6.2+aa,e));
float line=0.; for(int i=0;i<4;i++){float ph=fract(uTime*.055+float(i)*.25); float r=.12+ph*3.6; float wd=.05*(1.-ph)+.012; float brk=smoothstep(.4,.54,n2(vW.xz*.8+float(i)*7.3)); line=max(line,(1.-smoothstep(wd,wd+aa,abs(e-r)))*(1.-ph)*brk);}
line=max(line,(1.-smoothstep(.1,.1+aa,d+wob*.12))*.95);
float gl=smoothstep(.735,.75,n2(vec2(vW.x*.3+vW.z*.05+uTime*.14,vW.z*1.9)))*smoothstep(4.,9.,d)*(1.-smoothstep(14.,30.,d))*.3;
c=mix(c,uLine,clamp(max(line*.9,ring*.85)+gl,0.,1.)); diffuseColor.rgb=mix(c,uFar,smoothstep(16.,46.,d));`);
  };
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(420, 420).rotateX(-Math.PI / 2), mat);
  sea.receiveShadow = true;
  sea.name = "sea";
  // how far from land a point on the water is
  const depth = (x, z) => {
    const i = (x + SIZE.x) / CELL, j = (z + SIZE.z) / CELL, a = Math.min(nx - 1, Math.max(0, i)), b = Math.min(nz - 1, Math.max(0, j)), p = Math.floor(a), q = Math.floor(b), f = a - p, k = b - q, v = (m, n) => data[n * w + m];
    return (v(p, q) * (1 - f) + v(p + 1, q) * f) * (1 - k) + (v(p, q + 1) * (1 - f) + v(p + 1, q + 1) * f) * k + Math.hypot(i - a, j - b) * CELL;
  };
  let next = 0;
  const ripple = (x, z, power = 1) => rings[next++ % RINGS].set(x, z, u.uNow.value, power);
  return { sea, uniforms: u, depth, ripple };
}
