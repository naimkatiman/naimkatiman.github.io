// A camera lens for a small world: what you look at is sharp, what is far before or behind it goes soft, as in a photograph of a model.
import * as THREE from "three";

const quad = "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }";
// how far out of focus a pixel is, 0 to 1, from its distance to the lens
const FOCUS = `
uniform sampler2D tDepth; uniform vec2 uClip; uniform vec3 uFocus;
float soft(vec2 p){ float d=texture2D(tDepth,p).r*2.-1., z=2.*uClip.x*uClip.y/(uClip.y+uClip.x-d*(uClip.y-uClip.x)); return smoothstep(uFocus.y,uFocus.z,abs(z-uFocus.x)/uFocus.x); }`;

export function makeLens(renderer, cam) {
  const depth = new THREE.DepthTexture(1, 1);
  const full = new THREE.WebGLRenderTarget(1, 1, { samples: 4, depthTexture: depth, colorSpace: THREE.SRGBColorSpace, generateMipmaps: false });
  const half = () => new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false, type: THREE.HalfFloatType });
  const a = half(), b = half();
  const u = { tFull: { value: full.texture }, tDepth: { value: depth }, tBlur: { value: b.texture }, uClip: { value: new THREE.Vector2(cam.near, cam.far) }, uFocus: { value: new THREE.Vector3(60, 0.1, 0.4) }, uPx: { value: new THREE.Vector2() } };
  const pass = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ vertexShader: quad, fragmentShader, uniforms, depthTest: false, depthWrite: false });
  // only soft pixels go into the blur, so a sharp roof never smears its colour over the hill behind it
  const gather = pass(`varying vec2 vUv; uniform sampler2D tFull; ${FOCUS} void main(){ float k=soft(vUv); gl_FragColor=vec4(texture2D(tFull,vUv).rgb*k,k); }`, u);
  const blur = (from, dir) => pass(`varying vec2 vUv; uniform sampler2D tFrom; uniform vec2 uPx;
void main(){ vec2 s=uPx*vec2(${dir}); vec4 c=texture2D(tFrom,vUv)*.2042;
c+=(texture2D(tFrom,vUv+s*1.38)+texture2D(tFrom,vUv-s*1.38))*.3040; c+=(texture2D(tFrom,vUv+s*3.23)+texture2D(tFrom,vUv-s*3.23))*.0709; c+=(texture2D(tFrom,vUv+s*5.1)+texture2D(tFrom,vUv-s*5.1))*.0230; gl_FragColor=c; }`, { tFrom: { value: from.texture }, uPx: u.uPx });
  const across = blur(a, "1.,0."), down = blur(b, "0.,1.");
  const out = pass(`varying vec2 vUv; uniform sampler2D tFull,tBlur; ${FOCUS}
void main(){ vec4 c=texture2D(tFull,vUv), q=texture2D(tBlur,vUv); float k=soft(vUv); c.rgb=mix(c.rgb,q.rgb/max(q.a,1e-3),smoothstep(.0,.55,k)*step(1e-3,q.a)); gl_FragColor=vec4(c.rgb,1.);
#include <colorspace_fragment>
}`, u);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), out), stage = new THREE.Scene(), eye = new THREE.Camera(), was = new THREE.Vector2(), size = new THREE.Vector2();
  mesh.frustumCulled = false;
  renderer.info.autoReset = false; // one frame is several passes; count them together
  stage.add(mesh);
  const run = (material, target) => { mesh.material = material; renderer.setRenderTarget(target); renderer.render(stage, eye); };
  return {
    focus: u.uFocus.value,
    on: true,
    // builds what a scene will need, for this lens, without drawing it
    warm(scene) { const t = renderer.getRenderTarget(); renderer.setRenderTarget(full); renderer.compileAsync(scene, cam).catch(() => {}); renderer.setRenderTarget(t); },
    render(scene) {
      renderer.info.reset();
      renderer.getDrawingBufferSize(size);
      if (!size.equals(was)) {
        was.copy(size);
        full.setSize(size.x, size.y);
        const w = Math.max(1, size.x >> 1), h = Math.max(1, size.y >> 1);
        a.setSize(w, h); b.setSize(w, h);
        const r = (h / 450) * 1.15;
        u.uPx.value.set(r / w, r / h);
      }
      u.uClip.value.set(cam.near, cam.far);
      renderer.setRenderTarget(full);
      renderer.render(scene, cam);
      if (this.on) {
        const redraw = renderer.shadowMap.needsUpdate;
        renderer.shadowMap.needsUpdate = false;
        run(gather, a); run(across, b); run(down, a);
        u.tBlur.value = a.texture;
        renderer.shadowMap.needsUpdate = redraw;
      }
      run(out, null);
    },
  };
}
