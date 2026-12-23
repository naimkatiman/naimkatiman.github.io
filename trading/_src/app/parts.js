// The workshop: machined shapes with real chamfers, the finishes, engraving and the black glass readouts.
import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const MW = 8,
  MD = 7;
export const RED = "#e0391a",
  DIGIT = "#f1f0ea",
  DIM = "#8d9294";

export function rrect(x, z, w, d, r, path = new THREE.Shape()) {
  const l = x - w / 2,
    t = -z - d / 2,
    R = x + w / 2,
    b = -z + d / 2;
  path.moveTo(l + r, t);
  path.lineTo(R - r, t);
  path.absarc(R - r, t + r, r, -Math.PI / 2, 0);
  path.lineTo(R, b - r);
  path.absarc(R - r, b - r, r, 0, Math.PI / 2);
  path.lineTo(l + r, b);
  path.absarc(l + r, b - r, r, Math.PI / 2, Math.PI);
  path.lineTo(l, t + r);
  path.absarc(l + r, t + r, r, Math.PI, Math.PI * 1.5);
  return path;
}
export const hole = (x, z, w, d, r) => rrect(x, z, w, d, r, new THREE.Path());
// A plate cut from a shape: its top is at y = 0, it goes down by `deep`, and every edge has a chamfer.
export function plate(shape, deep, bevel = 0.045, curve = 6) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: deep - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 2,
    curveSegments: curve,
  });
  g.rotateX(-Math.PI / 2).translate(0, bevel - deep, 0);
  g.deleteAttribute("uv");
  // smooth round the corners, but a flat face stays exactly flat up to its edge
  const s = toCreasedNormals(g, 0.7),
    p = s.attributes.position,
    n = s.attributes.normal,
    a = new THREE.Vector3(),
    b = new THREE.Vector3(),
    c = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i);
    b.fromBufferAttribute(p, i + 1).sub(a);
    c.fromBufferAttribute(p, i + 2).sub(a);
    b.cross(c).normalize();
    if (Math.abs(b.y) > 0.999 || (Math.abs(b.y) < 0.001 && Math.max(Math.abs(b.x), Math.abs(b.z)) > 0.9999))
      for (let k = 0; k < 3; k++) n.setXYZ(i + k, b.x, b.y, b.z);
  }
  return s;
}
export const block = (w, d, deep, r = 0.06, bevel = 0.04) => plate(rrect(0, 0, w, d, r), deep, bevel, 4);

// ---- finishes
let grain = null;
function speckle() {
  if (grain) return grain;
  const n = 256,
    a = new Uint8Array(n * n);
  let s = 7;
  for (let i = 0; i < a.length; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    a[i] = 96 + ((s >>> 16) % 160);
  }
  grain = new THREE.DataTexture(a, n, n, THREE.RedFormat);
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  grain.minFilter = THREE.LinearMipmapLinearFilter;
  grain.magFilter = THREE.LinearFilter;
  grain.generateMipmaps = true;
  grain.anisotropy = 4;
  grain.needsUpdate = true;
  return grain;
}
// What lies outside the tool in view is dimmed. spot: its middle and half its size on the bench.
const SPOT = "uniform vec4 spot; uniform float dim;",
  STEP_BACK =
    "{ vec2 far = abs(vAt.xz - spot.xy) - spot.zw; outgoingLight *= 1. - dim * smoothstep(0., .14, max(far.x, far.y)); }\n#include <opaque_fragment>";
export function flat(shared, o) {
  const m = new THREE.MeshBasicMaterial(o);
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { spot: shared.spot, dim: shared.dim });
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vAt;")
      .replace(
        "#include <project_vertex>",
        "#include <project_vertex>\nvAt = (modelMatrix * vec4(transformed, 1.)).xyz;",
      );
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vAt; " + SPOT)
      .replace("#include <opaque_fragment>", STEP_BACK);
  };
  m.customProgramCacheKey = () => "flat";
  return m;
}
// base: how low the part's own surroundings lie, so its sides brighten with height. ink: an engraving, laid over the plate from above.
export function finish(
  shared,
  {
    color,
    rough = 0.42,
    metal = 1,
    base = 0,
    ink = null,
    inkColor = { value: new THREE.Color("#15171a") },
    bead = 0.1,
    lamp = 0.42,
    ...more
  },
) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...more });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, {
      sheet: shared.sheet,
      span: shared.span,
      spot: shared.spot,
      dim: shared.dim,
      grain: { value: speckle() },
      base: { value: base },
      bead: { value: bead },
      lamp: { value: lamp },
      ink: { value: ink },
      inkColor,
    });
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vAt, vUpN; varying vec2 vIn;")
      .replace(
        "#include <project_vertex>",
        "#include <project_vertex>\nvec4 at4 = vec4(transformed, 1.); vec3 n4 = objectNormal; vIn = position.xz;\n#ifdef USE_INSTANCING\nat4 = instanceMatrix * at4; n4 = mat3(instanceMatrix) * n4;\n#endif\nvAt = (modelMatrix * at4).xyz; vUpN = mat3(modelMatrix) * n4;",
      );
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vAt, vUpN; varying vec2 vIn; uniform sampler2D sheet, grain, ink; uniform vec2 span; uniform float base, bead, lamp; uniform vec3 inkColor; " +
          SPOT,
      )
      .replace("#include <opaque_fragment>", STEP_BACK)
      .replace(
        "#include <metalnessmap_fragment>",
        `#include <metalnessmap_fragment>
        float gr = texture2D(grain, vAt.xz * 1.7 + vAt.y).r + texture2D(grain, vAt.zx * .37 + vAt.y * .5).r - 1.38;
        diffuseColor.rgb *= 1. + gr * bead; roughnessFactor = clamp(roughnessFactor * (1. + gr * bead * 1.5), .03, 1.);
        ${
          ink
            ? `float line = texture2D(grain, vec2(vAt.x * .035, vAt.z * 3.1)).r + texture2D(grain, vec2(vAt.x * .09 + .3, vAt.z * 7.3)).r - 1.38; // the brush ran from left to right
        roughnessFactor *= 1. + line * .4; diffuseColor.rgb *= 1. + line * .07;
        if (vUpN.y > .5) { vec2 cell = vec2(${MW.toFixed(1)}, -${MD.toFixed(1)}); float k = texture2D(ink, vIn / cell + .5).r, lip = texture2D(ink, (vIn - vec2(.02, .027)) / cell + .5).r * (1. - k); // the far wall of a cut letter catches the lamp
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), lip); roughnessFactor = mix(roughnessFactor, .24, lip); diffuseColor.rgb = mix(diffuseColor.rgb, inkColor, k); metalnessFactor *= 1. - k; roughnessFactor = mix(roughnessFactor, .7, k); }`
            : ""
        }`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>${ink ? "\nif (vUpN.y > .5) normal = normalize(normal + (viewMatrix * vec4(0., 0., line * .09, 0.)).xyz);" : ""}`,
      )
      .replace(
        "#include <lights_fragment_end>",
        `#include <lights_fragment_end>
        { vec3 un = normalize(vUpN); float wall = 1. - abs(un.y); vec2 q = vAt.xz + un.xz * wall * ${ink ? ".035" : ".07"}; // a plate's own openings are narrow: look into the gap, not at the key behind it
          vec3 at = texture2D(sheet, vec2(q.x / span.x + .5, .5 - q.y / span.y)).rgb;
          vec2 lit = at.rg * (1. - .95 * smoothstep(.06, .22, at.b - vAt.y)); // the map is seen from above: under something, it holds the light of what lies on top
          lit = mix(lit, vec2(1.), wall * smoothstep(base, base + 1.5, vAt.y) * .85);
          float open = mix(.1, 1., lit.r * lit.r * .35 + lit.r * .65);
          reflectedLight.directDiffuse *= lit.g; reflectedLight.directSpecular *= lit.g * lamp; // the lamp is a wide softbox: a sweep on the metal, never a burnt patch
          reflectedLight.indirectDiffuse *= open; reflectedLight.indirectSpecular *= mix(open, 1., .12) * (.72 + .28 * lit.g) * (un.y < -.2 ? .12 : 1.); }`,
      );
  };
  m.customProgramCacheKey = () => "finish" + (ink ? "-ink" : "");
  return m;
}

// ---- type. Digits sit in equal cells, so a number that counts never shakes.
export const face = (px, weight = 500) => `${weight} ${px}px "Barlow Semi Condensed", "Arial Narrow", sans-serif`;
export function digits(g, text, x, y, px, { weight = 500, align = "left" } = {}) {
  g.font = face(px, weight);
  g.textAlign = "center";
  const cell = g.measureText("0").width * 1.04,
    wide = (c) => (/\d/.test(c) ? cell : g.measureText(c).width + px * 0.03),
    total = [...text].reduce((s, c) => s + wide(c), 0);
  let at = align === "right" ? x - total : align === "center" ? x - total / 2 : x;
  for (const c of text) {
    const w = wide(c);
    g.fillText(c, at + w / 2, y);
    at += w;
  }
  g.textAlign = "left";
  return total;
}
export function words(g, text, x, y, px, { weight = 500, align = "left", max } = {}) {
  g.font = face(px, weight);
  g.textAlign = align;
  g.fillText(text, x, y, max);
  const w = g.measureText(text).width;
  g.textAlign = "left";
  return w;
}

// The engraving of one module. draw(g) works in units of the module, with the origin in its centre.
export function engrave(res, draw) {
  const c = document.createElement("canvas");
  c.width = MW * res;
  c.height = MD * res;
  const g = c.getContext("2d", { willReadFrequently: false });
  g.fillStyle = "#000";
  g.fillRect(0, 0, c.width, c.height);
  g.setTransform(res, 0, 0, res, c.width / 2, c.height / 2);
  g.fillStyle = g.strokeStyle = "#fff";
  g.textBaseline = "alphabetic";
  draw(g);
  const t = new THREE.CanvasTexture(c);
  t.format = THREE.RedFormat;
  t.anisotropy = 8;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}
// Black glass with a picture behind it. paint(draw) redraws it, in units, from the top left corner.
export function glass(shared, w, d, res) {
  const c = document.createElement("canvas");
  c.width = Math.round(w * res);
  c.height = Math.round(d * res);
  const g = c.getContext("2d", { willReadFrequently: true }),
    t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const mat = finish(shared, {
    color: "#07080a",
    rough: 0.09,
    metal: 0,
    bead: 0,
    lamp: 0.003 /* a sheen that never hides a figure */,
    emissive: "#ffffff",
    emissiveMap: t,
    emissiveIntensity: 1,
    envMapIntensity: 0.3,
  });
  mat.customProgramCacheKey = () => "glass";
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), mat);
  return {
    mesh,
    w,
    d,
    paint(draw) {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = "#000";
      g.fillRect(0, 0, c.width, c.height);
      g.setTransform(res, 0, 0, res, 0, 0);
      g.textBaseline = "alphabetic";
      g.fillStyle = DIGIT;
      draw(g);
      t.needsUpdate = true;
    },
  };
}

// ---- movement: a damped spring, in steps small enough to stay stable on a slow frame
export const spring = (x = 0) => ({ x, v: 0, to: x });
export function pull(s, dt, k = 180, zeta = 0.8) {
  if (Math.abs(s.x - s.to) < 0.0004 && Math.abs(s.v) < 0.004) {
    s.x = s.to;
    s.v = 0;
    return false;
  }
  const n = Math.max(1, Math.ceil(dt / 0.008)),
    h = dt / n,
    c = 2 * zeta * Math.sqrt(k);
  for (let i = 0; i < n; i++) ((s.v += ((s.to - s.x) * k - s.v * c) * h), (s.x += s.v * h));
  return true;
}
