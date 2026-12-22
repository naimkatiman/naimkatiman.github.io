// Mini Bloomberg: a market you press with your hands. Sixteen towers, sixteen example markets. A tower at its own full height is at the start line.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { rig } from "../stations.js";
import { sound } from "../sound.js";

// tower: name, group, how far it usually moves in a day (%), then where its cap plate sits on the model: height and half width
const TOWERS = [
  ["Ether", "coins", 2.6, 0.5, 0.2],
  ["Bitcoin", "coins", 2.4, 0.8, 0.15],
  ["Gold", "goods", 1.0, 0.45, 0.255],
  ["Banks", "shares", 1.0, 1.02, 0.22],
  ["Chips", "shares", 1.8, 1.12, 0.19],
  ["Palm oil", "goods", 1.3, 1.08, 0.24],
  ["Oil", "goods", 1.7, 1.08, 0.23],
  ["Pound", "money", 0.7, 0.83, 0.235],
  ["Property", "shares", 0.9, 1.08, 0.235],
  ["Health", "shares", 0.8, 1.3, 0.17],
  ["Tech", "shares", 1.5, 1.71, 0.21],
  ["Yen", "money", 0.8, 1.29, 0.17],
  ["Silver", "goods", 1.6, 1.08, 0.24],
  ["Airlines", "shares", 1.3, 1.32, 0.17],
  ["Ringgit", "money", 0.6, 1.3, 0.2],
  ["Euro", "money", 0.6, 0.95, 0.235],
];
const N = TOWERS.length, MAX = 4, TALL = 0.115; // one percent is 11.5% of a tower's height
const ORDER = ["goods", "shares", "money", "coins"].flatMap((g) => TOWERS.flatMap((t, i) => (t[1] === g ? i : [])));
const FIRST = 10, FIRST_DAY = 63978;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const tenth = (v) => Math.round(v * 10) / 10;
export const pct = (v, d = 1) => { const s = Math.abs(v).toFixed(d); return (+s === 0 ? "" : v > 0 ? "+" : "\u2212") + s + "%"; };

// One example day: a push on the whole market, one on each group, and some of each tower's own. Centred on zero, so no day is favoured.
export function day(seed) {
  let s = (seed * 0x9e3779b9) >>> 0;
  const rnd = () => { s = (s + 0x6d2b79f5) >>> 0; let x = Math.imul(s ^ (s >>> 15), 1 | s); x ^= x + Math.imul(x ^ (x >>> 7), 61 | x); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const bell = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.7;
  const all = bell(), own = { goods: bell(), shares: bell(), money: bell(), coins: bell() };
  return TOWERS.map(([, g, vol]) => clamp(tenth(vol * (all * 0.5 + own[g] * 0.6 + bell() * 0.65)), -MAX, MAX));
}

export function lookPlay({ m, panel, spot, scene }) {
  const parts = TOWERS.map((_, i) => m.parts["tower_" + String(i).padStart(2, "0")]);
  const $ = (s) => panel.querySelector(s);
  const avgUi = $("[data-avg]"), upUi = $("[data-up]"), nameUi = $("[data-name]"), moveUi = $("[data-move]"), slider = $("[data-push]"), said = $("[data-said]");
  const goal = new Float64Array(N), bob = new Float64Array(N), bobV = new Float64Array(N), aim = new Float64Array(N), pos = new Float64Array(N), vel = new Float64Array(N), wait = new Float64Array(N), base = new Float64Array(N);
  const stiff = new Float64Array(N).fill(11), loose = new Float64Array(N).fill(0.3);
  let sel = FIRST, held = -1, hand = -1, visited = false, over = 0, seed = FIRST_DAY, touched = false, moving = false, find = 0, say = false, yaw = 0, spin = 0, cam = null;

  // ---- gain and loss, worn by the towers: a cap plate on every roof, and the roof trim in the same colour
  const slab = new THREE.BoxGeometry(2, 1, 2).translate(0, 0.5, 0);
  const caps = new THREE.InstancedMesh(slab, new THREE.MeshStandardMaterial({ roughness: 0.55 }), N);
  caps.castShadow = caps.receiveShadow = true; caps.frustumCulled = false; caps.raycast = () => {};
  const FLAT = new THREE.Color("#b9b3a2"), GAIN = new THREE.Color("#0a8f83"), LOSS = new THREE.Color("#d6127e"), tint = new THREE.Color(), mat = new THREE.Matrix4();
  const trims = parts.map((p) => {
    let own = null;
    p?.traverse((o) => { if (o.isMesh && /^(teal|magenta)$/.test(o.material.name)) o.material = own ||= Object.assign(o.material.clone(), { name: "trim" }); });
    return own;
  });
  // Reads the towers themselves just before every render, so the plates are right even while the station idles.
  const worn = new Float64Array(N);
  caps.updateMatrixWorld = function (force) {
    let fresh = false;
    for (let i = 0; i < N; i++) {
      const p = parts[i], h = p?.scale.y; if (!p || worn[i] === h) continue;
      worn[i] = h; fresh = true;
      const v = (h - 1) / TALL - bob[i], a = Math.abs(v), [, , , y, half] = TOWERS[i];
      caps.setMatrixAt(i, mat.makeScale(half, 0.075, half).setPosition(p.position.x, p.position.y + y * h, p.position.z));
      tint.lerpColors(FLAT, v > 0 ? GAIN : LOSS, Math.min(1, a / 0.1) * 0.6 + Math.min(1, a / 1.8) * 0.4);
      caps.setColorAt(i, tint);
      trims[i]?.color.copy(tint);
    }
    if (fresh) caps.instanceMatrix.needsUpdate = caps.instanceColor.needsUpdate = true;
    THREE.InstancedMesh.prototype.updateMatrixWorld.call(this, force);
  };
  m.root.add(caps);

  // The start line of the tower in your hand: a brass frame that stays put while the roof goes through it.
  const bar = 0.024, reach = 0.29, frame = [];
  for (const [x, z, w, d] of [[0, reach, reach * 2 + bar, bar], [0, -reach, reach * 2 + bar, bar], [reach, 0, bar, reach * 2], [-reach, 0, bar, reach * 2]]) frame.push(new THREE.BoxGeometry(w, bar * 1.5, d).translate(x, 0, z));
  const line = new THREE.Mesh(mergeGeometries(frame), new THREE.MeshStandardMaterial({ color: "#ffc53d", roughness: 0.4 }));
  line.castShadow = true; line.visible = false; line.raycast = () => {};
  m.root.add(line);

  // A tower pushed down behind its neighbours still shows the outline of its roof and its start line, through whatever stands in front. One draw call.
  const xray = new THREE.InstancedMesh(slab, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.95, depthWrite: false, depthFunc: THREE.GreaterDepth }), 8);
  xray.material.onBeforeCompile = (sh) => {
    // Tested half a unit nearer than it is, so a tower never counts as standing in front of itself.
    sh.vertexShader = sh.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nvec4 near4 = projectionMatrix * vec4(mvPosition.xyz * (1.0 - 0.5 / length(mvPosition.xyz)), 1.0);\ngl_Position.z = near4.z / near4.w * gl_Position.w;");
  };
  xray.frustumCulled = false; xray.visible = false; xray.raycast = () => {};
  for (let i = 0; i < 8; i++) { xray.setMatrixAt(i, mat.identity()); xray.setColorAt(i, tint.set("#ffc53d")); }
  m.root.add(xray);
  const square = (k, { x, z }, y, r, w) => {
    for (let i = 0; i < 4; i++) { const side = i & 1 ? -r : r; xray.setMatrixAt(k + i, i < 2 ? mat.makeScale(r + w, 0.036, w).setPosition(x, y, z + side) : mat.makeScale(w, 0.036, r - w).setPosition(x + side, y, z)); }
  };
  function through() {
    const p = parts[sel]; if (!(xray.visible = !!p && line.visible && pos[sel] < 0)) return; // above its line a tower hides nothing you need
    const [, , , y, half] = TOWERS[sel], start = p.position.y + y + 0.04 - bar * 0.75;
    square(0, p.position, start, reach, bar / 2);
    square(4, p.position, p.position.y + y * p.scale.y + 0.03, half - 0.02, 0.02);
    tint.copy(LOSS);
    for (let i = 4; i < 8; i++) xray.setColorAt(i, tint);
    xray.instanceMatrix.needsUpdate = xray.instanceColor.needsUpdate = true;
  }

  // ---- the name tag: a pin that stands in the roof and holds its label clear of every other roof
  const mark = () => { const el = document.createElement("div"), stem = document.createElement("i"), b = document.createElement("b"); el.className = "tag look-tag"; el.setAttribute("aria-hidden", "true"); el.append(stem, b); document.querySelector(".stage").append(el); return { el, stem, b, wide: 60, lift: 0, of: -1, on: null }; };
  const tag = mark(), peek = mark(), text = tag.b;
  peek.el.classList.add("flat", "peek");
  let over3d = -1; // the tower under the mouse
  const v3 = new THREE.Vector3(), size = new THREE.Vector2(), tipX = new Float64Array(N), tipY = new Float64Array(N), wideOf = new Float64Array(N);
  const project = (i, y) => v3.set(parts[i].position.x, parts[i].position.y + y, parts[i].position.z).applyMatrix4(m.root.matrixWorld).project(cam);
  const screenY = (i, y) => { project(i, y); return ((1 - v3.y) / 2) * size.y; };
  function stand(k, i) {
    let top = tipY[i];
    for (let j = 0; j < N; j++) if (Math.abs(tipX[j] - tipX[i]) < k.wide + wideOf[j]) top = Math.min(top, tipY[j]);
    let lift = Math.max(14, Math.min(tipY[i] - top + 10, tipY[i] - 44));
    if (k === peek && touched && Math.abs(tipX[sel] - tipX[i]) < tag.wide + k.wide + 4) { const taken = tipY[sel] - tag.lift; if (Math.abs(tipY[i] - lift - taken) < 38) lift = tipY[i] - taken + 38; } // two labels never share a place
    k.lift = k.of !== i || Math.abs(lift - k.lift) < 0.4 ? lift : k.lift + (lift - k.lift) * 0.3;
    k.of = i;
    k.el.style.transform = `translate(${tipX[i]}px,${tipY[i]}px)`;
    k.stem.style.transform = `scaleY(${k.lift})`;
    k.b.style.transform = `translate(-50%,-100%) translateY(${-k.lift}px)`;
  }
  caps.onBeforeRender = (r, s, c) => {
    if (c.isOrthographicCamera || !parts[sel]) return;
    cam = c; r.getSize(size);
    const here = panel.classList.contains("on"), other = here && over3d >= 0 && held < 0 && !(touched && over3d === sel);
    if (peek.on !== other) { peek.on = other; peek.el.classList.toggle("on", other); }
    if (!here || !(touched || other)) return;
    for (let i = 0; i < N; i++) {
      tipY[i] = screenY(i, parts[i].userData.height * parts[i].scale.y); tipX[i] = ((v3.x + 1) / 2) * size.x;
      wideOf[i] = (TOWERS[i][4] * size.y) / (2 * Math.tan((c.fov * Math.PI) / 360) * v3.set(parts[i].position.x, 1.5, parts[i].position.z).applyMatrix4(m.root.matrixWorld).distanceTo(c.position));
    }
    if (touched) stand(tag, sel);
    if (other) stand(peek, over3d);
  };

  // ---- hands
  const ghost = new THREE.MeshBasicMaterial({ visible: false }), handles = [];
  parts.forEach((p, i) => {
    if (!p) return;
    const roof = TOWERS[i][3] + 0.08, top = p.userData.height;
    for (const [w, a, b] of [[0.56, 0, roof], [0.3, roof, top + 0.06]]) {
      if (b <= a) continue;
      const h = new THREE.Mesh(new THREE.BoxGeometry(w, b - a, w), ghost);
      h.position.y = (a + b) / 2; h.userData.tower = i;
      p.add(h); handles.push(h);
    }
  });
  const first = day(FIRST_DAY);
  parts.forEach((p, i) => { if (p) m.anchors[TOWERS[i][0].toLowerCase()] = [p.position.x, p.position.y + p.userData.height * (1 + first[i] * TALL), p.position.z]; });

  // One hand at a time: a second finger must not take the tower out of the first. And a mouse passing over a tower reads its name.
  const canvas = document.querySelector("#world"), ray = new THREE.Raycaster(), m2 = new THREE.Vector2();
  for (const k of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) canvas.addEventListener(k, (e) => { if (held >= 0 && e.pointerId !== hand) e.stopImmediatePropagation(); });
  const pass = (i) => { if (i === over3d) return; over3d = i; if (i >= 0) { put(peek.b, TOWERS[i][0]); peek.wide = peek.b.offsetWidth / 2; } };
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || e.buttons || !cam || !panel.classList.contains("on")) return pass(-1);
    const b = canvas.getBoundingClientRect();
    ray.setFromCamera(m2.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), cam);
    pass(ray.intersectObjects(handles)[0]?.object.userData.tower ?? -1);
  });
  canvas.addEventListener("pointerleave", () => pass(-1));

  // The telescope at rest looks along (-0.743, 0.669).
  const eye = m.parts.telescope, bearing = (i) => (eye && parts[i] ? clamp(Math.atan2(parts[i].position.x - eye.position.x, parts[i].position.z - eye.position.z) - Math.atan2(-0.743, 0.669), -1.2, 1.2) : 0);

  function select(i) {
    sel = i; find = 0; base.set(goal); say = true;
    line.visible = touched && !!parts[i];
    if (parts[i]) line.position.copy(parts[i].position).y += TOWERS[i][3] + 0.04;
    through(); show();
    tag.wide = text.offsetWidth / 2;
  }
  // Push one tower to a value. The rest of its group goes a little of the way with it.
  function push(i, to) {
    const v = clamp(tenth(to), -MAX, MAX), d = v - base[i];
    if (v !== goal[i]) sound.tick((v + MAX) / (2 * MAX));
    for (let k = 0; k < N; k++) {
      if (TOWERS[k][1] !== TOWERS[i][1]) continue;
      goal[k] = k === i ? v : clamp(tenth(base[k] + d * 0.3), -MAX, MAX);
      if (k !== held && wait[k] <= 0) { stiff[k] = k === i ? 14 : 9; loose[k] = 0.32; }
      if (wait[k] <= 0) aim[k] = goal[k];
    }
    if (find > 0) find = 0; // your hand is on this one now: do not wander off to the biggest mover
    if (!line.visible) { touched = true; line.visible = !!parts[i]; }
    moving = say = touched = true;
    show();
  }
  function shake() {
    touched = true; sound.thud();
    seed++;
    const next = day(seed), from = parts[sel]?.position;
    let best = 0;
    for (let k = 0; k < N; k++) {
      goal[k] = next[k];
      wait[k] = 0.001 + (from ? Math.hypot(parts[k].position.x - from.x, parts[k].position.z - from.z) / 3.4 : 0);
      if (Math.abs(next[k]) > Math.abs(next[best])) best = k;
    }
    base.set(goal);
    find = 1.15; found = best; moving = say = true;
  }
  let found = FIRST;

  // ---- words. Everything is read off the towers, so the number is what you see.
  const seen = (i) => clamp(pos[i], -MAX, MAX);
  const put = (el, s) => { if (el.textContent !== s) el.textContent = s; };
  function show() {
    let sum = 0, up = 0;
    for (let i = 0; i < N; i++) { sum += seen(i); if (tenth(pos[i]) > 0) up++; }
    const avg = sum / N, move = pct(seen(sel)), name = TOWERS[sel][0];
    put(avgUi, pct(avg, 2)); put(upUi, `${up} of ${N} up`);
    put(nameUi, name); put(moveUi, move); put(text, `${name} ${move}`);
    panel.classList.toggle("lost", tenth(avg * 10) < 0);
    const now = tenth(pos[sel]);
    nameUi.parentNode.className = now < 0 ? "down" : now > 0 ? "" : "flat"; tag.el.classList.toggle("lost", now < 0); tag.el.classList.toggle("flat", now === 0);
    tag.el.classList.toggle("on", touched);
    const at = Math.round(goal[sel] * 10);
    if (+slider.value !== at) slider.value = at;
    const x = 50 + (goal[sel] / MAX) * 50;
    slider.style.setProperty("--a", Math.min(50, x) + "%"); slider.style.setProperty("--b", Math.max(50, x) + "%");
    slider.className = at < 0 ? "down" : "";
    slider.setAttribute("aria-label", name);
    slider.setAttribute("aria-valuetext", pct(goal[sel]));
  }
  slider.addEventListener("input", () => push(sel, slider.value / 10));
  const step = (d) => { touched = true; const k = (ORDER.indexOf(sel) + d + N) % N; select(ORDER[k]); bobV[sel] += 14; moving = true; };
  $("[data-prev]").addEventListener("click", () => step(-1));
  $("[data-next]").addEventListener("click", () => step(1));
  $(".which").addEventListener("keydown", (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (d) { e.preventDefault(); e.stopPropagation(); step(d); }
  });
  $("[data-shake]").addEventListener("click", shake);

  function settle() {
    for (let i = 0; i < N; i++) { wait[i] = 0; pos[i] = aim[i] = goal[i]; vel[i] = bob[i] = bobV[i] = 0; }
    if (find > 0) { find = 0; select(found); }
    yaw = bearing(sel); spin = 0; moving = false;
  }
  function pose() { for (let i = 0; i < N; i++) rig.look.tower(m, i, 1 + (pos[i] + bob[i]) * TALL); through(); rig.look.telescope(m, yaw); }

  return {
    handles, hint: "tech", hintText: "Push or pull Tech",
    // Once visited, the city keeps its example day while you look at the rest of the island, instead of snapping back to idling.
    get used() { return touched; },
    get touched() { return touched || (visited && !panel.classList.contains("on")); },
    get busy() { return moving; },
    grab(o, e) {
      const i = o.userData.tower, id = e.pointerId;
      touched = true;
      select(i);
      held = i; hand = id; over = 0;
      bobV[i] -= 14; moving = true; // the key goes down under the finger
      let gear = 14, from = null;
      if (cam) gear = Math.max(7.5, Math.abs(screenY(i, 0) - screenY(i, 1)) * parts[i].userData.height * TALL); // pixels for one percent: the roof goes where the finger goes
      return {
        move(dx, dy, ev) {
          if (ev.pointerId !== id || !panel.classList.contains("on")) return;
          if (from === null) {
            if (Math.hypot(dx, dy) <= 6) return; // a tap is allowed to tremble
            from = clamp(dy, -6, 6);
            base[i] = clamp(tenth(pos[i]), -MAX, MAX); // caught where it is, even in mid air
            wait[i] = 0; stiff[i] = 34; loose[i] = 0.75;
          }
          let to = base[i] - (dy - from) / gear;
          if (Math.abs(to) < 0.16) to = 0; // a small notch at the start line
          push(i, to);
          const past = to - clamp(to, -MAX, MAX);
          over = clamp(past * 0.12, -0.45, 0.45);
        },
        end() {
          if (held === i) held = -1;
          over = 0; moving = true;
          if (from !== null) { stiff[i] = 13; loose[i] = 0.34; }
          base.set(goal);
        },
      };
    },
    enter() {
      visited = true;
      if (touched) return;
      const d = day(seed);
      for (let i = 0; i < N; i++) { pos[i] = ((parts[i]?.scale.y ?? 1) - 1) / TALL; vel[i] = 0; goal[i] = aim[i] = d[i]; stiff[i] = 5; loose[i] = 0.5; }
      yaw = eye?.rotation.y ?? 0; moving = true;
      select(FIRST);
    },
    tick(dt, t, still) {
      if (still) { if (moving || yaw !== bearing(sel)) { settle(); pose(); show(); } speak(); return; }
      if (find > 0 && (find -= dt) <= 0) select(found);
      if (!moving && held < 0 && yaw === bearing(sel)) { speak(); return; }
      const steps = Math.max(1, Math.ceil(dt * 120)), h = dt / steps;
      moving = false;
      for (let i = 0; i < N; i++) {
        if (wait[i] > 0) { moving = true; if ((wait[i] -= dt) <= 0) { sound.tick((goal[i] + MAX) / (2 * MAX)); aim[i] = goal[i]; stiff[i] = 8.5; loose[i] = 0.22; vel[i] += 30; } }
        if (bob[i] !== 0 || bobV[i] !== 0) {
          for (let s = 0; s < steps; s++) { bobV[i] += (-bob[i] * 256 - 9.6 * bobV[i]) * h; bob[i] += bobV[i] * h; }
          if (Math.abs(bob[i]) < 0.005 && Math.abs(bobV[i]) < 0.05) bob[i] = bobV[i] = 0; else moving = true;
        }
        const to = aim[i] + (i === held ? over : 0), w = stiff[i], c = 2 * loose[i] * w;
        if (pos[i] === to && vel[i] === 0) continue;
        for (let s = 0; s < steps; s++) { vel[i] += ((to - pos[i]) * w * w - c * vel[i]) * h; pos[i] += vel[i] * h; }
        if (pos[i] > 4.34) { pos[i] = 4.34; vel[i] *= -0.3; } else if (pos[i] < -5.6) { pos[i] = -5.6; vel[i] *= -0.3; }
        if (Math.abs(to - pos[i]) < 0.005 && Math.abs(vel[i]) < 0.05) { pos[i] = to; vel[i] = 0; } else moving = true;
      }
      const goalYaw = bearing(sel);
      if (yaw !== goalYaw || spin !== 0) {
        for (let s = 0; s < steps; s++) { spin += ((goalYaw - yaw) * 42 - 5.4 * spin) * h; yaw += spin * h; }
        if (Math.abs(goalYaw - yaw) < 0.0005 && Math.abs(spin) < 0.002) { yaw = goalYaw; spin = 0; } else moving = true;
      }
      pose(); show(); speak();
    },
  };
  // One sentence for a screen reader, once the towers have come to rest.
  function speak() { if (say && !moving && held < 0 && find <= 0) { say = false; put(said, `${TOWERS[sel][0]} ${moveUi.textContent}. Market average ${avgUi.textContent}, ${upUi.textContent}.`); } }
}
