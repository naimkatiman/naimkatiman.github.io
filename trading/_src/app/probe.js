// What check.mjs and pictures.mjs ask the page: where things are, how fast it is, and a picture with a clear background.
import * as THREE from "three";
import { statement } from "./core/statement.js";

export function makeProbe(lab) {
  const { studio, renderer, scene, view, hands, focus, modules, change, wake, boxes, page, canvas } = lab,
    [, posts] = modules,
    root = document.documentElement;
  const onScreen = (v) => {
    const p = v.project(view.cam),
      { W, H } = lab.size;
    return [((p.x + 1) / 2) * W, ((1 - p.y) / 2) * H];
  };
  return {
    ...{ studio, renderer, scene, view, focus, modules, change, wake, clear: lab.clear },
    get state() {
      return lab.state;
    },
    sum: () => statement(lab.state),
    settle() {
      lab.endIntro();
      lab.light(true);
      for (const m of modules) (m.set(), m.settle(), m.tick(0.001));
      view.tick(9);
      studio.fill(64);
      renderer.render(scene, view.cam);
    },
    info() {
      const { cols, at, sharp, drawn } = lab.size,
        { calls, triangles } = renderer.info.render;
      return { sharp, drawn, frames: [...lab.frames], calls, triangles, cols, at, scale: hands.scale() };
    },
    where(id, dx = 0) {
      const p = hands.grips.find((m) => m.userData.grip.id === id).getWorldPosition(new THREE.Vector3());
      p.x += dx;
      return onScreen(p);
    },
    under(x, y) {
      const p = hands.onBench(hands.cast(x, y));
      return p && [p.x, p.z];
    },
    corners() {
      const { min, max } = lab.HOME();
      return [min.x, max.x].flatMap((x) => [min.z, max.z].map((z) => onScreen(new THREE.Vector3(x, 0, z))));
    },
    safe() {
      const { cols } = lab.size,
        s = page.safe(false, cols),
        e = cols === 3 ? 44 : 12;
      return { l: s.l - e, r: s.r + e, t: s.t - e, b: s.b + e };
    },
    // how tall the digits of each module stand; a digit is 0.7 of its type size
    tall: () =>
      modules.slice(1).map(({ screen: s, big }) => {
        const at = (v) => onScreen(s.mesh.localToWorld(new THREE.Vector3(1 - s.w / 2, 0, v - s.d / 2))),
          [a, b] = [at(0.95), at(0.95 - big * 0.7)];
        return Math.hypot(a[0] - b[0], a[1] - b[1]);
      }),
    // one picture with a clear background: the whole instrument (0) or one module in a case of its own
    picture(i, { opening = false, theme = "light", turn, tilt, safe, clip, fades = true } = {}) {
      lab.posed(opening);
      studio.grain.value = 0;
      root.dataset.studio = theme;
      lab.dress(theme);
      lab.endIntro();
      lab.posed(opening);
      if (opening) for (const m of modules) m.set();
      for (const m of modules) (m.settle(), m.tick(0.001));
      if (opening) {
        posts.low();
        posts.tick(0.0001);
      }
      if (i) {
        lab.alone(i);
        view.put(view.frame(boxes.all, turn, tilt, safe));
      } else if (safe) view.put(view.frame(boxes.all, turn, tilt, safe));
      else view.put(opening ? lab.openPose() : view.frame(lab.HOME(), ...lab.SIDE(), page.safe(false, lab.size.cols)));
      studio.fill(160);
      renderer.render(scene, view.cam);
      const { W, H } = lab.size,
        s = clip || { l: 0, t: 0, r: W, b: H },
        k = canvas.width / W,
        c = document.createElement("canvas");
      c.width = (s.r - s.l) * k;
      c.height = (s.b - s.t) * k;
      const g = c.getContext("2d", { willReadFrequently: true });
      g.drawImage(canvas, -s.l * k, -s.t * k);
      // the bench is never perfectly lit, so its faint shade is taken off and the last strip fades: no box shows round the picture
      const im = g.getImageData(0, 0, c.width, c.height),
        q = im.data,
        low = fades ? q[3] + 5 : 5,
        fade = fades ? 44 * k : 0.001;
      for (let y = 0, j = 3; y < c.height; y++)
        for (let x = 0; x < c.width; x++, j += 4)
          if (q[j] < 250)
            q[j] =
              Math.max(0, ((q[j] - low) * 255) / (255 - low)) *
              Math.min(1, Math.min(x, y, c.width - 1 - x, c.height - 1 - y) / fade);
      g.putImageData(im, 0, 0);
      return c.toDataURL("image/webp", 0.8);
    },
  };
}
