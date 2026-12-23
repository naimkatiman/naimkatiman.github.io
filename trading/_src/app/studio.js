// The photo studio: softboxes for the metal to reflect, and one soft light that is measured instead of guessed.
// Shadows live in a map seen from above. Every sample moves the lamp a little, so the edges come out as soft as a real softbox and have no grain.
import * as THREE from "three";

export const FLOOR = -1.5;
// the part of the studio floor the light map covers: a wide machine, or one long column on a phone
const WIDE = { w: 40, d: 32, lamp: 17 },
  LONG = { w: 24, d: 56, lamp: 27 };
const KEY = new THREE.Vector3(-0.42, 1, -0.5).normalize();

export const LOOK = {
  light: {
    wall: 0.42,
    top: 0.7,
    side: 3.6,
    flag: 0.015,
    key: 2.1,
    env: 1,
    plate: "#c6c8c8",
    body: "#25282b",
    hold: "#8a8f92",
    ink: "#15171a",
    shade: 0.42,
    exposure: 1,
  },
  dark: {
    wall: 0.05,
    top: 0.5,
    side: 4.6,
    flag: 0,
    key: 1,
    env: 0.8,
    plate: "#b4b7b8",
    body: "#33373b",
    hold: "#8a8f92",
    ink: "#0c0d0f",
    shade: 0.75,
    exposure: 1.05,
  },
};

function softboxes(look) {
  const s = new THREE.Scene(),
    glow = (v) => new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v * 1.01), side: THREE.DoubleSide });
  s.add(new THREE.Mesh(new THREE.BoxGeometry(40, 24, 40), Object.assign(glow(look.wall), { side: THREE.BackSide })));
  const card = (w, h, x, y, z, v) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glow(v));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  // overhead, in steps, so a flat plate shows a slow sweep from bright to dim and not one grey
  for (let i = 0; i < 7; i++) card(26, 3.1, 0, 11.4 - i * 0.55, -15 + i * 3.6, look.top * (1.66 - i * 0.24));
  card(5, 15, -18, 5, 2, look.side);
  card(3, 13, 18, 5, -5, look.side * 0.8);
  card(18, 2.2, 0, 3.2, 18, look.side * 0.5);
  // black flags give the edges something dark to reflect
  card(6, 16, -17, 4, -9, look.flag);
  card(7, 16, 17.5, 4, 5, look.flag);
  card(30, 3, 0, 1, -18, look.flag);
  return s;
}

// ---- the light map
const vert = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";
export function makeStudio(renderer, scene, small) {
  const pm = new THREE.PMREMGenerator(renderer),
    env = {};
  const key = new THREE.DirectionalLight("#fffdf8", 1);
  key.position.copy(KEY).multiplyScalar(30);
  scene.add(key, key.target);

  let SHEET = WIDE;
  const fine = small ? 32 : 51.2,
    D = small ? 768 : 1024,
    span = { value: new THREE.Vector2(SHEET.w, SHEET.d) };
  let W = Math.round(SHEET.w * fine),
    H = Math.round(SHEET.d * fine);
  const flat = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, generateMipmaps: false };
  const light = new THREE.WebGLRenderTarget(W, H, flat);
  const tall = new THREE.WebGLRenderTarget(W, H, {
    ...flat,
    depthBuffer: true,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
  });
  const depth = [0, 1].map(() => {
    const t = new THREE.WebGLRenderTarget(D, D, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    t.depthTexture = new THREE.DepthTexture(D, D, THREE.UnsignedIntType);
    return t;
  });
  const above = new THREE.OrthographicCamera(-SHEET.w / 2, SHEET.w / 2, SHEET.d / 2, -SHEET.d / 2, 0.1, 40);
  above.position.set(0, 20, 0);
  above.up.set(0, 0, -1);
  above.lookAt(0, 0, 0);
  above.layers.set(1);
  const lamps = [0, 1].map(() => {
    const c = new THREE.OrthographicCamera(-17, 17, 17, -17, 1, 70);
    c.layers.set(1);
    return c;
  });
  const heights = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    vertexShader:
      "varying float h; void main(){ vec4 p = vec4(position, 1.);\n#ifdef USE_INSTANCING\np = instanceMatrix * p;\n#endif\np = modelMatrix * p; h = p.y; gl_Position = projectionMatrix * viewMatrix * p; }",
    fragmentShader: "varying float h; void main(){ gl_FragColor = vec4(h, 0., 0., 1.); }",
  });
  const shape = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
  const quad = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: {
        span,
        tall: { value: tall.texture },
        d0: { value: depth[0].depthTexture },
        d1: { value: depth[1].depthTexture },
        m0: { value: new THREE.Matrix4() },
        m1: { value: new THREE.Matrix4() },
        a: { value: 1 },
      },
      vertexShader: vert,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      fragmentShader: `precision highp float; varying vec2 vUv; uniform vec2 span; uniform sampler2D tall, d0, d1; uniform mat4 m0, m1; uniform float a;
      float seen(sampler2D d, mat4 m, vec3 p){ vec3 q = (m * vec4(p, 1.)).xyz * .5 + .5; if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1.) return 1.;
        vec2 s = vec2(textureSize(d, 0)), t = q.xy * s - .5, f = fract(t), b = (floor(t) + .5) / s, e = 1. / s; float z = q.z - .0011;
        vec4 v = vec4(step(z, texture2D(d, b).r), step(z, texture2D(d, b + vec2(e.x, 0.)).r), step(z, texture2D(d, b + vec2(0., e.y)).r), step(z, texture2D(d, b + e).r));
        return mix(mix(v.x, v.y, f.x), mix(v.z, v.w, f.x), f.y); }
      void main(){ vec3 p = vec3((vUv.x - .5) * span.x, texture2D(tall, vUv).r + .012, (.5 - vUv.y) * span.y);
        gl_FragColor = vec4(seen(d0, m0, p), seen(d1, m1, p), p.y, a); } // blue keeps how high this spot is`,
    }),
  );
  quad.frustumCulled = false;
  const flatScene = new THREE.Scene(),
    flatCam = new THREE.Camera();
  flatScene.add(quad);

  // even spread of directions: the sky for the first channel, a softbox round the key for the second
  let n = 0,
    turn = 0,
    enough = 160;
  const dir = new THREE.Vector3(),
    side = new THREE.Vector3(),
    up = new THREE.Vector3(),
    CYCLE = 32;
  const halton = (i, b) => {
    let f = 1,
      r = 0;
    while (i > 0) {
      f /= b;
      r += f * (i % b);
      i = Math.floor(i / b);
    }
    return r;
  };
  function aim(cam, d) {
    cam.position.copy(d).multiplyScalar(35);
    cam.up.set(0, 0, -1);
    if (Math.abs(d.z) > 0.9) cam.up.set(0, 1, 0);
    cam.lookAt(0, 0, 0);
    cam.updateMatrixWorld();
  }
  side.crossVectors(KEY, new THREE.Vector3(0, 0, 1)).normalize();
  up.crossVectors(side, KEY);

  // box: the part of the bench that changed. Only that part of the map is measured again.
  function sample(count, box) {
    const cut = (t) => {
      t.scissorTest = !!box;
      if (box) {
        const x = (box.min.x / SHEET.w + 0.5) * W,
          y = (0.5 - box.max.z / SHEET.d) * H;
        t.scissor.set(
          Math.max(0, x),
          Math.max(0, y),
          ((box.max.x - box.min.x) / SHEET.w) * W,
          ((box.max.z - box.min.z) / SHEET.d) * H,
        );
      }
    };
    cut(light);
    cut(tall);
    const oldBg = scene.background,
      oldEnv = scene.environment,
      oldTarget = renderer.getRenderTarget(),
      auto = renderer.autoClear;
    scene.background = null;
    renderer.autoClear = true;
    scene.overrideMaterial = heights;
    renderer.setRenderTarget(tall);
    renderer.clear();
    renderer.getContext().clearBufferfv(6144, 0, [FLOOR, 0, 0, 1]); // an empty spot is as low as the studio floor
    renderer.autoClear = false;
    renderer.render(scene, above);
    renderer.autoClear = true;
    scene.overrideMaterial = shape;
    for (let k = 0; k < count; k++) {
      const i = (turn++ % (CYCLE * 4)) + 1,
        u = halton(i, 2),
        v = halton(i, 3),
        r = Math.sqrt(u) * 0.985,
        a = v * Math.PI * 2;
      aim(lamps[0], dir.set(r * Math.cos(a), Math.sqrt(1 - r * r), r * Math.sin(a)));
      const rr = Math.sqrt(halton(i, 5)) * 0.17,
        b = halton(i, 7) * Math.PI * 2;
      aim(
        lamps[1],
        dir
          .copy(KEY)
          .addScaledVector(side, rr * Math.cos(b))
          .addScaledVector(up, rr * Math.sin(b))
          .normalize(),
      );
      for (let j = 0; j < 2; j++) {
        renderer.setRenderTarget(depth[j]);
        renderer.render(scene, lamps[j]);
        quad.material.uniforms["m" + j].value.multiplyMatrices(lamps[j].projectionMatrix, lamps[j].matrixWorldInverse);
      }
      n++;
      quad.material.uniforms.a.value = 1 / n;
      renderer.autoClear = false;
      renderer.setRenderTarget(light);
      renderer.render(flatScene, flatCam);
      renderer.autoClear = true;
    }
    scene.overrideMaterial = null;
    scene.background = oldBg;
    scene.environment = oldEnv;
    renderer.setRenderTarget(oldTarget);
    renderer.autoClear = auto;
  }

  const shared = {
      span,
      sheet: { value: light.texture },
      spot: { value: new THREE.Vector4(0, 0, 99, 99) },
      dim: { value: 0 },
    },
    grain = { value: 1 };
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      uniforms: { span, sheet: shared.sheet, taps: { value: 24 }, k: { value: 0.4 }, grain },
      transparent: true,
      depthWrite: false,
      vertexShader:
        "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: `varying vec2 vUv; uniform sampler2D sheet; uniform vec2 span; uniform float k, grain, taps; float hash(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
      void main(){ vec2 v = texture2D(sheet, vUv).rg; float w = mix(.03, .55, min(v.r, v.g) * min(v.r, v.g)); v /= taps + 1.; // the softer the shadow, the wider the blur, so no step of the lamp shows
        for (int i = 0; i < 24; i++) { if (float(i) >= taps) break; float a = float(i) * 2.39996, far = sqrt((float(i) + .5) / taps); v += texture2D(sheet, vUv + vec2(cos(a), sin(a)) * w * far / span).rg / (taps + 1.); }
        vec2 e = smoothstep(vec2(0.), vec2(.16), min(vUv, 1. - vUv)); float s = (1. - v.r) * .62 + (1. - v.g) * .5; gl_FragColor = vec4(vec3(.02, .022, .026), min(.92, s * k * 1.6) * e.x * e.y + grain * (hash(gl_FragCoord.xy) - .5) / 255.); }`,
    }),
  );
  floor.scale.set(SHEET.w, 1, SHEET.d);
  floor.position.y = FLOOR;
  floor.renderOrder = -1;
  scene.add(floor);

  return {
    shared,
    floor,
    grain,
    // moving parts keep a short memory, a still scene keeps every sample
    get settled() {
      return n >= enough;
    },
    hurry(on, most = 40) {
      enough = on ? most : 160;
      floor.material.uniforms.taps.value = on ? 9 : 24;
    }, // a slow machine gets its sharp picture sooner
    step(moving, box) {
      if (moving) {
        const keep = enough < 160 ? 5 : 18;
        n = Math.min(n, keep);
        sample(2, box);
        n = Math.min(n, keep);
        return true;
      }
      if (n < enough) {
        sample(2);
        return true;
      }
      return false;
    },
    fill(count = 48) {
      n = 0;
      sample(count);
    },
    cover(long) {
      const s = long ? LONG : WIDE;
      if (s === SHEET) return false;
      SHEET = s;
      W = Math.round(s.w * fine);
      H = Math.round(s.d * fine);
      n = 0;
      light.setSize(W, H);
      tall.setSize(W, H);
      span.value.set(s.w, s.d);
      floor.scale.set(s.w, 1, s.d);
      above.left = -(above.right = s.w / 2);
      above.bottom = -(above.top = s.d / 2);
      above.updateProjectionMatrix();
      for (const c of lamps) {
        c.left = c.bottom = -(c.right = c.top = s.lamp);
        c.updateProjectionMatrix();
      }
      return true; // the map is empty now
    },
    set(name) {
      const look = LOOK[name];
      env[name] ||= pm.fromScene(softboxes(look), 0.012).texture;
      scene.environment = env[name];
      scene.environmentIntensity = look.env;
      key.intensity = look.key;
      floor.material.uniforms.k.value = look.shade;
      renderer.toneMappingExposure = look.exposure;
      return look;
    },
  };
}
