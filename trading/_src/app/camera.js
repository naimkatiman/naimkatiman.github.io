// The camera: drag to turn, scroll to zoom to the pointer, right drag or two fingers to move. It never leaves the bench.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export function makeCamera(canvas, wake, still) {
  const cam = new THREE.PerspectiveCamera(24, 1, 1, 260),
    c = new OrbitControls(cam, canvas);
  cam.position.set(0, 40, 30);
  c.enableDamping = true;
  c.dampingFactor = 0.09;
  c.rotateSpeed = 0.4;
  c.zoomToCursor = true;
  c.zoomSpeed = 1.1;
  c.screenSpacePanning = false;
  c.minPolarAngle = 0.04;
  c.maxPolarAngle = 1.36;
  c.minDistance = 7;
  c.keyPanSpeed = 18;
  c.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  const half = new THREE.Vector2(12, 7),
    size = new THREE.Vector2(1, 1),
    far = new THREE.Vector3(); // the last framed aim, which may lie past the edge
  let tween = null,
    homeDist = 60,
    homeView = null;
  c.addEventListener("change", wake);
  c.addEventListener("start", () => {
    tween = null;
  });

  const dirOf = (turn, tilt) =>
    new THREE.Vector3(Math.sin(turn) * Math.sin(tilt), Math.cos(tilt), Math.cos(turn) * Math.sin(tilt));
  const probe = new THREE.PerspectiveCamera(),
    v = new THREE.Vector3();
  // Where to stand so that a box on the bench fills a rectangle of the window, seen from a given side.
  function frame(box, turn, tilt, safe) {
    probe.copy(cam);
    const dir = dirOf(turn, tilt),
      target = box.getCenter(new THREE.Vector3());
    let dist = 60;
    const pts = [];
    for (const x of [box.min.x, box.max.x])
      for (const y of [box.min.y, box.max.y])
        for (const z of [box.min.z, box.max.z]) pts.push(new THREE.Vector3(x, y, z));
    for (let i = 0; i < 14; i++) {
      probe.position.copy(target).addScaledVector(dir, dist);
      probe.lookAt(target);
      probe.updateMatrixWorld();
      let l = 9,
        r = -9,
        b = 9,
        t = -9;
      for (const p of pts) {
        v.copy(p).project(probe);
        l = Math.min(l, v.x);
        r = Math.max(r, v.x);
        b = Math.min(b, v.y);
        t = Math.max(t, v.y);
      }
      const L = (safe.l / size.x) * 2 - 1,
        R = (safe.r / size.x) * 2 - 1,
        T = 1 - (safe.t / size.y) * 2,
        B = 1 - (safe.b / size.y) * 2;
      dist *= Math.max((r - l) / (R - L), (t - b) / (T - B));
      const hy = Math.tan((cam.fov * Math.PI) / 360) * dist,
        hx = hy * cam.aspect,
        right = new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 0),
        fwd = new THREE.Vector3(-Math.sin(turn), 0, -Math.cos(turn));
      target
        .addScaledVector(right, ((l + r) / 2 - (L + R) / 2) * hx)
        .addScaledVector(fwd, (((t + b) / 2 - (T + B) / 2) * hy) / Math.max(0.3, Math.cos(tilt)));
    }
    const up = target.y / dir.y; // the same view, aimed at the bench itself, where the camera keeps its aim
    return { target: target.addScaledVector(dir, -up).setY(0), dist: dist + up, turn, tilt };
  }
  const now = () => {
    const s = new THREE.Spherical().setFromVector3(v.copy(cam.position).sub(c.target));
    return { target: c.target.clone(), dist: s.radius, turn: s.theta, tilt: s.phi };
  };
  // the momentum of a drag that ran into a limit would play out later, so it ends here
  const calm = () => {
    c.enableDamping = false;
    c.update();
    c.enableDamping = true;
  };
  function put(p) {
    calm();
    c.target.copy(p.target);
    cam.position.copy(p.target).addScaledVector(dirOf(p.turn, p.tilt), p.dist);
    cam.lookAt(p.target);
    cam.updateMatrixWorld();
    wake();
  }
  return {
    cam,
    controls: c,
    frame,
    now,
    put,
    probeSize: size,
    get gliding() {
      return !!tween;
    },
    get homeDist() {
      return homeDist;
    },
    get homeView() {
      return homeView;
    },
    resize(w, h) {
      size.set(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    },
    bench(x, z) {
      half.set(x, z);
    },
    home(p, far) {
      homeDist = p.dist;
      homeView = p;
      c.maxDistance = far * 1.18;
    },
    reach(p) {
      far.copy(p);
    },
    stop() {
      tween = null;
    },
    go(p, seconds = 1.05) {
      if (still()) {
        tween = null;
        put(p);
        return;
      }
      const a = now();
      put(a);
      p = { ...p, turn: a.turn + Math.atan2(Math.sin(p.turn - a.turn), Math.cos(p.turn - a.turn)) };
      tween = { a, b: p, t: 0, seconds };
      wake();
    },
    nudge(dx, dz, dt) {
      const p = now(),
        s = p.dist * 0.75 * dt,
        sn = Math.sin(p.turn),
        cs = Math.cos(p.turn);
      tween = null;
      const mx = (dx * cs + dz * sn) * s,
        mz = (-dx * sn + dz * cs) * s;
      c.target.x += mx;
      c.target.z += mz;
      cam.position.x += mx;
      cam.position.z += mz;
      wake();
    },
    orbit(d, tilt, zoom, dt) {
      const p = now();
      tween = null;
      p.turn += d * dt * 1.4;
      p.tilt = Math.min(c.maxPolarAngle, Math.max(c.minPolarAngle, p.tilt + tilt * dt));
      p.dist = Math.min(c.maxDistance, Math.max(c.minDistance, p.dist * (1 + zoom * dt * 1.3)));
      put(p);
    },
    tick(dt) {
      if (tween) {
        tween.t += dt / tween.seconds;
        const { a, b } = tween,
          f = Math.min(1, tween.t),
          e = f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2;
        put({
          target: a.target.clone().lerp(b.target, e),
          dist: Math.exp(Math.log(a.dist) + (Math.log(b.dist) - Math.log(a.dist)) * e),
          turn: a.turn + (b.turn - a.turn) * e,
          tilt: a.tilt + (b.tilt - a.tilt) * e,
        });
        if (f >= 1) tween = null;
        return true;
      }
      const moved = c.update(dt),
        x = THREE.MathUtils.clamp(c.target.x, Math.min(-half.x, far.x), Math.max(half.x, far.x)),
        z = THREE.MathUtils.clamp(c.target.z, Math.min(-half.y, far.z), Math.max(half.y, far.z)),
        y = -c.target.y;
      if (x !== c.target.x || z !== c.target.z || y) {
        cam.position.x += x - c.target.x;
        cam.position.z += z - c.target.z;
        cam.position.y += y;
        c.target.set(x, 0, z);
      }
      return moved;
    },
  };
}
