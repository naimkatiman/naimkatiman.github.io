// What every module has in common: the plate with its engraving, the readout at the front, the keys beside it, and the things a hand can hold.
import * as THREE from "three";
import { MW, MD, rrect, hole, plate, block, finish, engrave, glass, words, spring, pull, flat } from "../parts.js";

export const READ = { x: -0.86, z: 2.55, w: 5.5, d: 1.24 };
const KEYS = { x: 2.86, z: 2.55, w: 1.54, d: 1.24 };

export function kit(ctx, { name, ask, holes = [], ink = () => {}, keys = [], pad = KEYS }) {
  const { shared, mats, res } = ctx,
    root = new THREE.Group(),
    grips = [],
    springs = [];
  const add = (g, mat, x = 0, y = 0, z = 0, parent = root) => {
    const m = new THREE.Mesh(g, mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  const spr = (x, k = 180, z = 0.8) => {
    const s = spring(x);
    s.k = k;
    s.z = z;
    springs.push(s);
    return s;
  };

  const shape = rrect(0, 0, MW - 0.1, MD - 0.1, 0.16);
  const cuts = [...holes];
  if (name) cuts.push([READ.x, READ.z, READ.w, READ.d, 0.1]);
  const gap = 0.07,
    each = (pad.d - gap * (keys.length - 1)) / Math.max(1, keys.length);
  keys.forEach((k, i) =>
    cuts.push([
      pad.x,
      pad.z - pad.d / 2 + each / 2 + i * (each + gap),
      pad.w + 0.05,
      each + (keys.length > 1 ? 0.03 : 0.05),
      0.1,
    ]),
  );
  for (const c of cuts) shape.holes.push(hole(...c));
  const map = engrave(res, (g) => {
    if (name) {
      words(g, name, -3.62, -2.73, 0.5, { weight: 600 });
      words(g, ask, 3.62, -2.74, 0.38, { align: "right" });
    }
    ink(g);
  });
  const top = add(
    plate(shape, 0.34),
    finish(shared, { color: ctx.color.plate, ink: map, inkColor: ctx.color.ink, rough: 0.43 }),
  );
  top.material.color = ctx.color.plate;
  add(block(MW - 0.14, MD - 0.14, 0.2, 0.16), mats.dark, 0, -0.52, 0); // the black tray under every opening

  const screws = new THREE.InstancedMesh(ctx.screw, mats.steel, name ? 4 : 2),
    at = new THREE.Matrix4();
  [
    [-3.76, -3.26],
    [3.76, -3.26],
    [-3.76, 3.29],
    [3.76, 3.29],
  ]
    .slice(0, screws.count)
    .forEach(([x, z], i) => screws.setMatrixAt(i, at.makeRotationY(i * 1.3 + x).setPosition(x, 0.035, z)));
  root.add(screws);

  let screen = null;
  if (name) {
    screen = glass(shared, READ.w - 0.04, READ.d - 0.04, ctx.glassRes);
    screen.mesh.position.set(READ.x, -0.05, READ.z);
    root.add(screen.mesh);
  }

  // ---- things to hold. down() may return { move(ray), up() }; a plain press needs neither.
  const grip = (mesh, id, down, extra = {}) => {
    mesh.userData.grip = { id, down, ...extra };
    grips.push(mesh);
    return mesh;
  };
  const ghost = (w, h, d, x, y, z, id, down, extra, parent = root) =>
    grip(add(new THREE.BoxGeometry(w, h, d), mats.ghost, x, y, z, parent), id, down, extra);

  const caps = keys.map((k, i) => {
    const z = pad.z - pad.d / 2 + each / 2 + i * (each + gap),
      s = spr(0, 420, 0.62),
      label = glass(shared, pad.w - 0.16, each - 0.12, ctx.glassRes);
    const body = add(block(pad.w - 0.03, each - 0.05, 0.42, 0.09, 0.05), mats.key, pad.x, 0.15, z);
    const old = label.mesh.material;
    label.mesh.material = flat(shared, {
      map: old.emissiveMap,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    old.dispose();
    label.mesh.position.y = 0.006;
    label.mesh.userData.nocast = true;
    body.add(label.mesh);
    const key = {
      body,
      s,
      quiet: false,
      text: k.text,
      set(text, quiet = false) {
        if (text === key.text && quiet === key.quiet && key.done) return;
        key.done = true;
        key.text = text;
        key.quiet = quiet;
        label.paint((g) => {
          const w = pad.w - 0.16,
            h = each - 0.12;
          g.fillStyle = quiet ? "#8d9294" : "#f1f0ea";
          words(g, text, w / 2, h / 2 + 0.35 * (pad.size || 0.33), pad.size || 0.33, {
            weight: 600,
            align: "center",
            max: w - 0.1,
          });
        });
      },
      press() {
        s.x = -0.13;
        s.v = 0;
        ctx.wake();
      },
    };
    grip(
      body,
      k.id,
      () => {
        s.to = -0.16;
        ctx.sound.tick(0.7);
        return {
          up(inside) {
            s.to = 0;
            if (inside) k.press();
          },
        };
      },
      { key: true },
    );
    key.set(k.text);
    return key;
  });

  return {
    root,
    add,
    spr,
    grip,
    ghost,
    grips,
    screen,
    caps,
    tick(dt) {
      let busy = false;
      for (const s of springs) if (pull(s, dt, s.k, s.z)) busy = true;
      caps.forEach((c) => (c.body.position.y = 0.15 + c.s.x));
      return busy;
    },
    settle() {
      for (const s of springs) ((s.x = s.to), (s.v = 0));
    },
  };
}
