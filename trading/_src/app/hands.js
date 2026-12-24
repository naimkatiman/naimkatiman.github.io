// Hands and keys: who gets a press, a control, the camera or the page.
// A mouse decides at once. A finger or a pen decides with its first 8 px: up or down scrolls the page, sideways takes the
// control under it or turns the view. Until then nothing moves, so a scroll never changes anything.
import * as THREE from "three";

const SLOP = 8;
export function makeHands({ canvas, root, modules, only, coarse, wake, app }) {
  const ray = new THREE.Raycaster(),
    ndc = new THREE.Vector2(),
    bench = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
    grips = (only > 0 ? [modules[only]] : modules).flatMap((m) => m.grips);
  let view = null, // the camera is made after these listeners, so that they come first
    hold = null, // the control in the hand
    wait = null, // a finger that has not shown yet what it wants
    turn = null, // a finger that turns the view
    press = null, // what may still become a tap
    relay = false;

  const cast = (x, y) => {
    ray.setFromCamera(ndc.set((x / app.W) * 2 - 1, 1 - (y / app.H) * 2), view.cam);
    return ray.ray;
  };
  const aim = (e) => {
    const b = canvas.getBoundingClientRect();
    return cast(((e.clientX - b.left) / b.width) * app.W, ((e.clientY - b.top) / b.height) * app.H);
  };
  const onBench = (r) => r.intersectPlane(bench, new THREE.Vector3());
  // pixels per unit in the middle of the view; from too far away a finger cannot hit a control, except the wide key that runs the trade
  const scale = () => app.H / (2 * Math.tan((view.cam.fov * Math.PI) / 360) * view.now().dist);
  const pick = (e) => {
    aim(e);
    const h = ray.intersectObjects(grips, false)[0];
    return h && (h.object.userData.grip.id === "run" || !(coarse.matches && scale() < 30)) ? h : null;
  };
  const far = (a, e) => Math.hypot(e.clientX - a.x0, e.clientY - a.y0);

  function take(hit, at) {
    const g = hit.object.userData.grip;
    if (!g.key && !g.upright) app.settle(); // a control in the hand ends what plays by itself
    view.controls.enabled = false;
    canvas.setPointerCapture(at.id);
    hold = { ...at, g, before: app.state, act: g.down(hit.point, view.cam) || {} };
    root.classList.add("holding");
    wake();
  }
  function letGo(inside = false) {
    const h = hold;
    h.act.up?.(inside);
    hold = press = null;
    view.controls.enabled = true;
    root.classList.remove("holding");
    wake();
    return h;
  }
  // The camera gets a press that is already under way. `view` makes pageY count the scroll, as a real press does.
  function lend({ id, type, x, y }) {
    app.freed();
    root.classList.add("turning");
    if (type !== "mouse") turn = { id, pose: view.now() };
    view.controls.enabled = true;
    relay = true;
    const init = { pointerId: id, pointerType: type, clientX: x, clientY: y, isPrimary: true, button: 0, buttons: 1 };
    canvas.dispatchEvent(new PointerEvent("pointerdown", { ...init, view: window }));
    relay = false;
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (relay) return;
    const touch = e.pointerType !== "mouse" && e.button === 0;
    if (!e.isPrimary) {
      // a second finger is never a tap. It makes a pinch: the camera gets both fingers
      press = turn = null;
      if (!touch || !(hold || wait)) return;
      const first = hold ? letGo() : wait;
      wait = null;
      lend(first);
      turn = null;
      return;
    }
    if (hold) return;
    const at = { id: e.pointerId, type: e.pointerType, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY };
    press = { ...at, t: performance.now() };
    const hit = e.button === 0 && !e.shiftKey && !e.ctrlKey ? pick(e) : null,
      g = hit?.object.userData.grip;
    if (hit && (!touch || g.key || g.upright)) return take(hit, at);
    if (touch) {
      wait = { ...at, hit };
      view.controls.enabled = false;
      return;
    }
    root.classList.add("turning");
    app.freed();
  });

  function move(e) {
    if (wait?.id === e.pointerId && !wait.gone && far(wait, e) > SLOP) {
      const w = wait,
        sideways = Math.abs(e.clientX - w.x0) > Math.abs(e.clientY - w.y0);
      w.gone = !sideways; // the page scrolls; this finger gets nothing any more
      if (w.gone) return;
      wait = press = null;
      if (w.hit) take(w.hit, w);
      else lend({ ...w, x: e.clientX, y: e.clientY });
    }
    if (hold?.type === "mouse" && !e.buttons) return void letGo(); // the button came up over a menu or another window
    if (hold?.id === e.pointerId) {
      hold.x = e.clientX;
      hold.y = e.clientY;
      if (!hold.g.key && (!hold.g.upright || hold.sure)) return hold.act.move?.(aim(e));
      if (far(hold, e) <= SLOP) return;
      const sideways = Math.abs(e.clientX - hold.x0) > Math.abs(e.clientY - hold.y0);
      if (hold.g.upright && !sideways) {
        // a post only goes up and down
        app.settle();
        hold.sure = true;
        hold.before = app.state;
        return hold.act.move?.(aim(e));
      }
      // a press on a key that moves on is a turn of the view, or a scroll; so is a post that is pulled sideways
      const h = letGo();
      if (h.type === "mouse") lend({ ...h, x: h.x0, y: h.y0 });
      else if (sideways) lend(h);
      return;
    }
    if (e.pointerType === "mouse" && !e.buttons) {
      const g = pick(e)?.object.userData.grip;
      canvas.style.cursor = g ? (g.key ? "pointer" : "grab") : "";
    }
  }

  function moduleAt(e) {
    const p = onBench(aim(e));
    return p ? app.boxes.findIndex((b) => p.x > b.min.x && p.x < b.max.x && p.z > b.min.z && p.z < b.max.z) : -1;
  }
  function drop(e) {
    const up = e.type === "pointerup",
      tap = up && press?.id === e.pointerId && far(press, e) < 7 && performance.now() - press.t < 450;
    root.classList.remove("turning");
    if (hold?.id === e.pointerId) {
      const h = letGo(up && pick(e)?.object.userData.grip.id === hold.g.id);
      if (!up && !h.g.key) app.restore(h.before); // the browser took the finger for a scroll after all
      return;
    }
    if (turn?.id === e.pointerId) {
      if (!up) view.put(turn.pose);
      turn = null;
    }
    const held = wait?.hit;
    if (wait) view.controls.enabled = true;
    wait = press = null;
    if (tap && !held && only < 0 && e.button === 0) app.tap(moduleAt(e));
  }

  // Keys are known by where they sit, so that letting go of Shift first cannot leave one behind.
  const down = new Map();
  function steer(dt) {
    if (!down.size) return false;
    const held = [...down.values()],
      h = (k) => (held.includes(k) ? 1 : 0),
      x = h("d") - h("a"),
      z = h("s") - h("w"),
      around = h("e") - h("q"),
      tilt = h("f") - h("r"),
      zoom = h("-") - (h("+") || h("="));
    if (x || z) view.nudge(x, z, dt);
    if (around || tilt || zoom) view.orbit(around, tilt, zoom, dt);
    return true;
  }
  addEventListener("keyup", (e) => down.delete(e.code));
  addEventListener("blur", () => down.clear());

  return {
    steer,
    scale,
    cast,
    onBench,
    grips,
    get holding() {
      return !!hold;
    },
    // a key of the camera: W A S D moves, Q and E turn, R and F tilt, plus and minus zoom
    key(e) {
      const k = e.key.toLowerCase();
      if (k.length !== 1 || !"wasdqerf+=-".includes(k)) return;
      app.freed();
      down.set(e.code, k);
      wake();
    },
    release() {
      if (hold) letGo();
      wait = press = null;
      view.controls.enabled = true;
    },
    join(camera) {
      view = camera;
      canvas.addEventListener("contextmenu", (e) => e.preventDefault());
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", drop);
      canvas.addEventListener("pointercancel", drop);
      canvas.style.touchAction = "pan-y"; // the camera sets none
      const mine = (e) => (e.touches.length > 1 || hold?.g.upright) && e.preventDefault();
      canvas.addEventListener("touchstart", mine, { passive: false });
    },
  };
}
