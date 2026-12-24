// One instrument on a bench. State goes one way: a hand or a key changes it, every module and every line of text reads it.
import * as THREE from "three";
import { makeStudio, LOOK, FLOOR } from "./studio.js";
import { finish, flat, plate, rrect, hole, MW, MD, RED } from "./parts.js";
import { makeCamera } from "./camera.js";
import { makeHands } from "./hands.js";
import { makePage } from "./page.js";
import { makeProbe } from "./probe.js";
import { sound } from "./sound.js";
import { START, EXAMPLE, setCost, setLate, setChecked, statement, usd } from "./core/statement.js";
import { MINUTES } from "./core/replay.js";
import { readout, left } from "./modules/readout.js";
import { look } from "./modules/look.js";
import { raceModule } from "./modules/race.js";
import { cost } from "./modules/cost.js";
import { replay } from "./modules/replay.js";
import { audit } from "./modules/audit.js";

const root = document.documentElement,
  canvas = document.querySelector("#bench"),
  stage = document.querySelector(".stage");
const calm = matchMedia("(prefers-reduced-motion: reduce)"),
  still = () => calm.matches,
  coarse = matchMedia("(pointer: coarse)");
const KEEP = "lab-instrument";

const mark = (n) => performance.mark("lab-" + n);
async function start() {
  mark("start");
  const small = Math.min(screen.width, screen.height) < 700;
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "high-performance" });
  if (!context) return root.classList.add("flat");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.setClearColor(0, 0);
  const fonts = ["500", "600"].map((w) => document.fonts.load(`${w} 40px "Barlow Semi Condensed"`));
  await Promise.race([Promise.all(fonts), new Promise((r) => setTimeout(r, 3000))]).catch(() => {}); // a font may fail or hang

  mark("fonts");
  const scene = new THREE.Scene(),
    studio = makeStudio(renderer, scene, small),
    shared = studio.shared;
  const make = (o) => finish(shared, o),
    color = { plate: new THREE.Color(), ink: { value: new THREE.Color() } };
  const mats = {
    steel: make({ color: "#dfe1e0", rough: 0.27, bead: 0.05 }),
    hold: make({ color: "#74797c", rough: 0.4 }),
    body: make({ color: "#25282b", rough: 0.46, metal: 0.75, base: FLOOR }),
    dark: make({ color: "#0b0c0d", rough: 0.8, metal: 0 }),
    key: make({ color: "#1d1f22", rough: 0.5, metal: 0.15, bead: 0.12 }),
    knob: make({ color: "#2b2e31", rough: 0.34, metal: 0.9 }),
    white: flat(shared, { color: "#ffffff" }),
    red: flat(shared, { color: RED, toneMapped: false }),
    ghost: new THREE.MeshBasicMaterial({ visible: false }),
  };

  // ---- state
  let state = START,
    awake = true;
  try {
    const s = JSON.parse(sessionStorage.getItem(KEEP));
    if (s) {
      for (const k of ["spread", "slippage", "fees"]) state = setCost(state, k, s[k]);
      state = setLate(state, s.late);
      state.checked.forEach((_, i) => {
        if (s.checked?.[i] === true) state = setChecked(state, i);
      });
    }
  } catch (_) {
    /* storage can be off */
  }
  const kept = state !== START,
    used = new Set();
  const wake = () => {
    awake = true;
  };
  const change = (f) => {
    const next = f(state);
    if (next === state) return;
    state = next;
    for (const m of modules) m.set();
    if (still()) for (const i of [0, 1, 2]) modules[i].settle(); // the readout and the two modules that change it
    page.show(state);
    try {
      if (!intro && (only < 0 || used.size)) sessionStorage.setItem(KEEP, JSON.stringify(state));
    } catch (_) {
      /* then it lasts as long as the page */
    }
    wake();
  };
  const page = makePage({
    sound,
    still,
    go: (i) => focus(i),
    refit: () => refit(),
    theme: (n) => dress(n),
    change: (f) => change(f),
    held: (on) => {
      if (on && drawn !== best) {
        paper(best);
        renderer.render(scene, view.cam);
      }
      asleep = on;
      wake();
    },
  });
  const print = (w, d) => {
    // a printed panel at the bottom of a well
    const px = small ? 90 : 150,
      c = document.createElement("canvas");
    c.width = w * px;
    c.height = d * px;
    const g = c.getContext("2d"),
      t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2),
      make({ color: "#ffffff", rough: 0.75, metal: 0, bead: 0.02, map: t }),
    );
    return {
      mesh,
      paint(f) {
        g.setTransform(px, 0, 0, px, 0, 0);
        g.fillStyle = "#131517";
        g.fillRect(0, 0, w, d);
        f(g, w, d);
        t.needsUpdate = true;
      },
    };
  };
  const head = new THREE.Shape().absarc(0, 0, 0.088, 0, Math.PI * 2);
  head.holes.push(
    new THREE.Path(
      [0, 1, 2, 3, 4, 5].map((i) =>
        new THREE.Vector2(Math.cos((i * Math.PI) / 3), Math.sin((i * Math.PI) / 3)).multiplyScalar(0.046),
      ),
    ),
  );
  const ctx = {
    screw: plate(head, 0.07, 0.016, 10),
    shared,
    mats,
    color,
    finish: make,
    flat: (o) => flat(shared, o),
    print,
    res: small ? 128 : 256,
    glassRes: small ? 110 : 190,
    S: () => state,
    change,
    wake,
    still,
    sound,
    used: (id) => {
      used.add(id);
      endIntro();
      page.hint(false);
    },
    run: () => runAgain(),
    controls: page.controls,
    openStatement: () => page.statement(true),
    telling: () => !!intro || state === START, // before the opening and during a run the settings are not the visitor's
  };
  let intro = null,
    asleep = false,
    roaming = false;
  const modules = [];
  modules.push(readout(ctx), cost(ctx), replay(ctx), look(ctx), raceModule(ctx), audit(ctx)); // in the order of tools.mjs
  const [money, , , posts] = modules,
    only = modules.findIndex((m, i) => i && m.id === new URLSearchParams(location.search).get("only"));
  const bench = new THREE.Group();
  scene.add(bench);
  modules.forEach((m) => bench.add(m.root));

  mark("modules");
  // ---- the chassis is cut to fit: three by two on a wide window, two by three on a tall one, one column on a phone
  let cols = 0,
    chassis = null,
    at = -1;
  const lamp = { to: 0, spot: new THREE.Vector4(0, 0, 99, 99) };
  let lone = 0,
    low = false; // a phone on its side
  const boxes = [],
    stirred = new THREE.Box3();
  function build(n, short = false) {
    if (cols === n && low === short && !lone) return false;
    cols = n;
    low = short;
    lone = 0;
    const rows = 6 / n;
    const fresh = studio.cover(n === 1);
    modules.forEach((m, i) => {
      const x = ((i % n) - (n - 1) / 2) * MW,
        z = (Math.floor(i / n) - (rows - 1) / 2) * MD;
      m.root.position.set(x, 0, z);
      boxes[i] = new THREE.Box3(
        new THREE.Vector3(x - MW / 2, 0, z - MD / 2),
        new THREE.Vector3(x + MW / 2, 0.5, z + MD / 2),
      );
    });
    cut(n * MW + 0.62, rows * MD + 0.62);
    boxes.pair = boxes[0].clone().union(boxes[1]);
    boxes.pair.min.x -= 0.3;
    boxes.pair.max.x += 0.3;
    boxes.pair.max.y = 0.9;
    bench.traverse((o) => {
      if (o.isMesh && !o.userData.nocast) o.layers.enable(1);
    });
    return fresh;
  }
  function cut(w, d) {
    chassis?.children[0].geometry.dispose();
    chassis?.geometry.dispose();
    chassis?.removeFromParent();
    const rim = rrect(0, 0, w, d, 0.55);
    rim.holes.push(hole(0, 0, w - 0.66, d - 0.66, 0.1)); // open in the middle, so the wells of the modules can go down
    chassis = new THREE.Mesh(plate(rim, 1.62, 0.12, 48), mats.body);
    chassis.position.y = -0.1;
    const pan = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.5, d - 0.5).rotateX(-Math.PI / 2), mats.dark);
    pan.position.y = -0.7;
    chassis.add(pan); // closes the case, so no light comes up between the modules
    bench.add(chassis);
    boxes.all = new THREE.Box3(new THREE.Vector3(-w / 2, -1.3, -d / 2), new THREE.Vector3(w / 2, 0.9, d / 2));
    view.bench(w / 2, d / 2);
    chassis.layers.enable(1);
  }

  // ---- hands. Their listeners come before the camera's, so a control in the hand never turns the view.
  let W = 1,
    H = 1;
  const app = {
    boxes,
    get W() {
      return W;
    },
    get H() {
      return H;
    },
    get state() {
      return state;
    },
    freed() {
      if (intro) intro.free = true;
    },
    settle: () => endIntro(),
    restore: (s) => change(() => s),
    tap(i) {
      if (i === 0) page.statement(true);
      else focus(i > 0 && i !== at ? i : i === at ? at : -1);
    },
  };
  const hands = makeHands({ canvas, root, modules, only, coarse, wake, app });
  const view = makeCamera(canvas, wake, still);
  hands.join(view);
  // At the whole view and past it, a wheel that moves on belongs to the page.
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (only > 0 || scrollY > 0 || (e.deltaY > 0 && view.now().dist > view.homeDist * 0.995))
        e.stopImmediatePropagation();
      else app.freed();
    },
    { capture: true, passive: true },
  );

  // ---- views
  const SIDE = () => (cols === 3 ? [-0.07, 0.6] : [-0.05, 0.4]),
    NEAR = () => (cols === 3 ? [-0.06, 0.52] : [0, 0.4]);
  const HOME = () => (cols === 1 || low ? boxes.pair : boxes.all); // a phone starts close enough to read
  const SHOWN = (i) => (i === 1 && cols < 3 ? boxes.pair : boxes[i]); // on a tall window the costs come with the number they change
  function light(now) {
    const { spot, dim } = shared,
      b = at > 0 ? SHOWN(at) : null;
    lamp.to = b ? 0.62 : 0;
    if (b) {
      lamp.spot.set((b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2, (b.max.x - b.min.x) / 2, (b.max.z - b.min.z) / 2);
      if (now || dim.value < 0.02) spot.value.copy(lamp.spot);
    }
    if (now || still()) {
      dim.value = lamp.to;
      spot.value.copy(lamp.spot);
    }
    modules.forEach((m, n) => {
      if (m.screen) m.screen.mesh.material.emissiveIntensity = only > 0 || n === at ? 1 : 0.8;
    });
    wake(); // in the whole view one number leads
  }
  function relight(dt) {
    const { spot, dim } = shared,
      e = 1 - Math.exp(-dt * 5);
    if (Math.abs(lamp.to - dim.value) < 0.004) {
      dim.value = lamp.to;
      if (spot.value.toArray().every((v, k) => Math.abs(v - lamp.spot.getComponent(k)) < 0.01) || !lamp.to)
        return false;
    }
    dim.value += (lamp.to - dim.value) * e;
    spot.value.lerp(lamp.spot, e);
    return true;
  }
  let framed = 0, // the height the view of a tool was last framed for
    pose = null, // and where the camera stood for it
    there = false, // it has arrived there since
    stale = false; // the caption changed while a hand or a run was busy
  const stand = (p) => {
    pose = p;
    view.reach(p.target);
    return p;
  };
  function focus(i, seconds) {
    if (root.classList.contains("flat")) return;
    at = i;
    framed = H;
    there = stale = false;
    endIntro(true);
    const s = page.safe(i >= 0, cols, i),
      p = i < 0 ? view.frame(HOME(), ...SIDE(), s) : view.frame(SHOWN(i), ...NEAR(), s);
    if (i < 0) view.home(p, HOME() === boxes.pair ? view.frame(boxes.all, ...SIDE(), s).dist : p.dist);
    view.go(stand(p), seconds);
    light();
    page.at(i);
  }
  // The caption of the tool in view got higher or lower. The module moves into the free room, still seen from the side
  // the visitor chose. A hand or a run comes first, and a view that was moved or zoomed stays.
  function refit() {
    stale = at > 0 && !page.snug(at);
    if (!stale || intro || hands.holding || root.classList.contains("turning")) return;
    stale = false;
    const s = page.safe(true, cols, at),
      v = view.now(),
      [turn, tilt] = there ? [v.turn, v.tilt] : NEAR();
    if (there && (Math.abs(v.dist / pose.dist - 1) > 0.05 || v.target.distanceTo(pose.target) > 0.5)) return;
    view.go(stand(view.frame(SHOWN(at), turn, tilt, s)));
  }
  function size() {
    if (root.classList.contains("flat")) return;
    const w = W,
      c = cols,
      glide = view.gliding,
      finer = ratio();
    if (W === stage.clientWidth && H === stage.clientHeight && !finer) return; // the watcher also reports the size it starts with
    W = stage.clientWidth;
    H = stage.clientHeight;
    paper(sharp);
    view.resize(W, H);
    view.stop();
    if (only > 0) {
      alone(only);
      view.put(view.frame(boxes.all, -0.3, 0.62, { l: W * 0.0673, r: W * 0.9327, t: H * 0.0625, b: H * 0.9167 }));
      wake();
      return;
    }
    const wide = W / H > 1.02,
      fresh = build(wide ? 3 : W < 600 ? 1 : 2, wide && H < 560);
    if (cols !== c) hands.release();
    const p = view.frame(HOME(), ...SIDE(), page.safe(false, cols));
    view.home(p, HOME() === boxes.pair ? view.frame(boxes.all, ...SIDE(), page.safe(false, cols)).dist : p.dist);
    const same = cols === c && !glide,
      bar = same && coarse.matches && W === w && Math.abs(H - framed) < 140; // the address bar of a phone comes and goes
    if (at < 0) {
      if (!(same && roaming)) view.put(p);
    } else if (!bar) {
      view.put(stand(view.frame(SHOWN(at), ...NEAR(), page.safe(true, cols, at))));
      framed = H;
    }
    if (fresh && root.classList.contains("ready")) studio.fill(small ? 32 : 48);
    page.at(at);
    light(true);
    wake();
  }
  // one module in a case of its own, as on the tool pages
  function alone(i) {
    if (lone === i) return;
    cols = 0;
    build(3);
    cols = 0;
    lone = i;
    modules.forEach((m, n) => {
      m.root.visible = n === i;
    });
    modules[i].root.position.set(0, 0, 0);
    boxes[i] = new THREE.Box3(new THREE.Vector3(-MW / 2, 0, -MD / 2), new THREE.Vector3(MW / 2, 0.5, MD / 2));
    cut(MW + 0.62, MD + 0.62);
  }
  function dress(name) {
    const l = studio.set(name);
    color.plate.set(l.plate);
    color.ink.value.set(l.ink);
    mats.body.color.set(l.body);
    mats.hold.color.set(l.hold);
    wake();
  }

  // ---- keys: arrows walk the tools, W A S D moves, Q and E turn, R and F tilt, plus and minus zoom
  addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || page.busy() || only > 0 || root.classList.contains("flat")) return;
    if (/^(Tab|Arrow)/.test(e.key) && !root.classList.contains("keyed")) {
      root.classList.add("keyed");
      if (!intro && at < 0) page.hint(true);
    }
    if (e.key === "Escape" && (at >= 0 || roaming)) return focus(-1);
    if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (scrollY > innerHeight * 0.5) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const d = e.key === "ArrowRight" ? 1 : -1;
      focus(at < 0 ? (d > 0 ? 1 : 5) : ((at - 1 + d + 5) % 5) + 1);
      e.preventDefault();
      return;
    }
    hands.key(e);
  });

  // ---- the trade: a posted $100 win, then every part that is taken from it, one at a time and with its name
  // The opening starts low and to one side, so the light runs over the metal. The camera is at rest before the money leaves.
  const openPose = () => {
    const s = page.safe(false, cols);
    return view.frame(HOME(), cols === 3 ? 0.34 : 0.2, cols === 3 ? 1.02 : 0.72, { ...s, t: s.t + 26 });
  }; // seen this low, the leaning readout stands taller than its box
  const PARTS = ["spread", "slippage", "fees", "late"],
    BEAT = 0.9;
  const put = (s, k, from) => (k === "late" ? setLate(s, from.late) : setCost(s, k, from[k])),
    story = (k, n) =>
      ({
        spread: `Spread takes ${usd(n)}.`,
        slippage: `Slippage takes ${usd(n)}.`,
        fees: `Fees take ${usd(n)}.`,
        late: `Getting in ${intro.goal.late * MINUTES} minutes late takes ${usd(n)}.`,
      })[k];
  // goal: the settings the trade ends with; start: seconds before the first part leaves
  function runTrade(goal, start, free, first = []) {
    const t = statement(goal),
      took = PARTS.filter((k) => t[k]),
      end = start + took.length * BEAT;
    page.tell("A trade is posted as a $100 win.");
    const take = (k) => () => {
      page.tell(story(k, t[k]));
      money.take(k);
      change((s) => put(s, k, goal));
    };
    intro = {
      ...{ t: 0, i: 0, goal, free, ran: true },
      cues: [
        ...first,
        ...took.map((k, i) => [start + i * BEAT, take(k)]),
        [
          end,
          () => {
            money.take(null);
            page.tell(took.length ? left(t.real) + "." : "Nothing is taken. All $100 is left.");
          },
        ],
        [end + 1.5, () => endIntro()],
      ],
    };
    for (const m of modules) m.set(); // the example key waits until the run is over
    wake();
  }
  function openScene() {
    const rest = view.now();
    view.put(openPose());
    runTrade(EXAMPLE, 1.7, false, [
      [0.05, () => posts.low()],
      [
        0.1,
        () => {
          if (!intro.free) view.go(view.homeView || rest, 1.4);
        },
      ],
    ]);
  }
  // the key on the readout: the same story with the settings of the visitor
  function runAgain() {
    endIntro(true);
    const goal = state;
    intro = { goal }; // so the empty settings are not kept
    change((s) => PARTS.reduce((a, k) => put(a, k, START), s));
    runTrade(goal, 0.9, true);
    ctx.sound.thud();
  }
  // free: the visitor has taken the camera, so it stays where they put it
  function endIntro(free = false) {
    if (!intro) return;
    const { goal, ran } = intro;
    free ||= intro.free;
    intro = null;
    page.tell(null);
    money.take(null);
    if (!free && at < 0 && !view.gliding && view.homeView) view.go(view.homeView, 0.9);
    change((s) => PARTS.reduce((a, k) => put(a, k, goal), s));
    for (const m of modules) m.set();
    if (ran) money.ran();
    page.hint(!used.size);
  }

  // ---- one loop, and it sleeps when nothing moves
  let best = Math.min(devicePixelRatio || 1, 2),
    rest = Math.min(devicePixelRatio || 1, 3);
  const paper = (r) => {
    drawn = r;
    renderer.setPixelRatio(r);
    renderer.setSize(W, H, false);
  };
  // drawn by the processor, with no graphics chip: start low, and sharpen once at rest
  const chip = (() => {
      const g = renderer.getContext(),
        x = g.getExtension("WEBGL_debug_renderer_info");
      return String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER));
    })(),
    bare = /swiftshader|llvmpipe|software|basic render/i.test(chip);
  if (bare) studio.hurry(true, 12);
  let sharp = bare ? 0.75 : best,
    drawn = best,
    last = 0,
    slow = 0,
    lite = bare,
    beat = 0,
    frames = [],
    fast = 0,
    warm = 0;
  function ratio() {
    const d = devicePixelRatio || 1;
    if (rest === Math.min(d, 3)) return false;
    best = Math.min(d, 2);
    rest = Math.min(d, 3);
    if (!bare) {
      sharp = best;
      if (lite) studio.hurry((lite = false));
    }
    return true;
  } // zoomed, or moved to another screen
  function tick(ms) {
    requestAnimationFrame(tick);
    const raw = (ms - last) / 1000,
      dt = Math.min(0.12, raw),
      real = Math.min(0.3, raw);
    last = ms; // the opening and the camera keep to the clock, also when frames are few
    if (asleep || document.hidden || scrollY > H) return;
    if (stale) refit();
    if (!awake && studio.settled) {
      slow = 0;
      warm = 5;
      if (drawn !== rest) (paper(rest), renderer.render(scene, view.cam));
      return;
    } // at rest there is time for one picture at full sharpness
    if (drawn !== sharp && (awake || !studio.settled)) paper(sharp);
    let moving = false;
    if (intro) {
      intro.t += real;
      moving = true;
      while (intro && intro.i < intro.cues.length && intro.t > intro.cues[intro.i][0]) intro.cues[intro.i++][1]();
    }
    stirred.makeEmpty();
    modules.forEach((m, i) => {
      if (m.tick(real)) {
        moving = true;
        stirred.union(boxes[i]);
      }
    });
    stirred.expandByScalar(1.6);
    const flying = hands.steer(dt),
      glow = relight(dt),
      glide = view.tick(real);
    if ((moving || !studio.settled) && !(lite && awake && (beat = (beat + 1) % 3))) studio.step(moving, stirred);
    renderer.render(scene, view.cam);
    awake = moving || flying || glide || glow || hands.holding;
    if (only < 0) {
      if (at > 0 && !intro && !view.gliding) {
        // the visitor moved on from the tool: its caption goes, and the way back to the whole view comes
        // where the free room is off the middle of the window, the camera aims beside the module to show it whole
        const { min, max } = SHOWN(at).clone().expandByPoint(pose.target),
          t = view.now().target,
          out = t.x < min.x - 0.5 || t.x > max.x + 0.5 || t.z < min.z - 0.5 || t.z > max.z + 0.5;
        if (!out) there = true;
        else if (there) {
          at = -1;
          light();
          page.at(-1);
        }
      }
      const p = view.now(),
        h = view.homeView,
        off =
          at < 0 &&
          (!intro || intro.free) &&
          !view.gliding &&
          (p.target.distanceTo(h.target) > 0.5 ||
            Math.abs(p.dist / h.dist - 1) > 0.05 ||
            Math.abs(p.turn - h.turn) > 0.1 ||
            Math.abs(p.tilt - h.tilt) > 0.1);
      if (off !== roaming) page.roam((roaming = off));
    }
    if (raw < 0.2) {
      frames.push(raw * 1000);
      if (frames.length > 240) frames.shift();
    }
    if (warm > 0) {
      warm--;
      return;
    } // the first frames after a rest say nothing about speed
    if (raw < 0.02) {
      if (sharp < best && !bare && ++fast > 200) {
        fast = -600;
        sharp = Math.min(best, sharp + 0.25);
        if (sharp > 1 || sharp === best) studio.hurry((lite = false));
      }
    } else if (raw > 0.024) fast = Math.min(fast, 0);
    if (raw > 0.024 && raw < 8 && (moving || glide || glow)) {
      slow += raw > 0.2 ? 30 : raw > 0.05 ? 4 : 1;
      if (slow > 50 && sharp > 0.75) {
        if (sharp <= 1) studio.hurry((lite = true));
        sharp = Math.max(lite ? 0.75 : 1, sharp - 0.25);
        slow = 0;
      }
    } else slow = Math.max(0, slow - 1);
  }
  mark("wired");
  size();
  page.start();
  mark("env");
  for (const m of modules) m.set();
  page.show(state);
  const calm = still() || bare; // without a graphics chip the opening would be a slide show, so the page starts at its end
  if ((calm || only > 0) && !kept) {
    intro = { goal: EXAMPLE };
    endIntro();
  }
  if (calm || kept || only > 0) for (const m of modules) (m.settle(), m.tick(0.001));
  else {
    for (const m of modules) (m.settle(), m.tick(0.001));
    posts.low();
    posts.tick(0.0001);
  }
  await renderer.compileAsync(scene, view.cam).catch(() => {});
  mark("shaders"); // off the main thread, so the list below can be read meanwhile
  studio.fill(small ? 32 : 48);
  mark("light");
  renderer.render(scene, view.cam);
  renderer.getContext().finish();
  mark("picture");
  root.classList.add("ready");
  if (only > 0) {
    view.controls.enableZoom = view.controls.enablePan = false;
    parent.postMessage("lab-ready", location.origin);
    addEventListener("message", (e) => {
      const n = e.source === parent && e.origin === location.origin && /^lab-studio:(light|dark)$/.exec(e.data);
      if (n) page.studio(n[1]);
    });
  }
  if (!calm && !kept && only < 0) openScene();
  addEventListener("resize", size);
  new ResizeObserver(size).observe(stage);
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    if (only < 0) page.statement(false);
    at = -1;
    page.at(-1);
    root.classList.remove("ready", "close", "roam", "reading");
    root.classList.add("flat");
    if (only > 0) parent.postMessage("lab-lost", location.origin);
  });
  canvas.addEventListener("webglcontextrestored", () => {
    try {
      if (only < 0 && !sessionStorage.getItem("lab-again")) {
        sessionStorage.setItem("lab-again", "1");
        location.reload();
      }
    } catch (_) {
      /* the list stays */
    }
  }); // once: a chip that keeps failing gets the plain page
  // a tool page links to its module: /trading/#cost
  const linked = () => {
    const i = modules.findIndex(
      (m, n) => n && m.root && document.querySelectorAll(".cap")[n - 1]?.id === location.hash.slice(1),
    );
    if (i > 0 && only < 0) {
      endIntro();
      scrollTo({ top: 0, behavior: "instant" });
      focus(i);
    }
  };
  linked();
  addEventListener("hashchange", linked);
  requestAnimationFrame((ms) => {
    last = ms;
    tick(ms);
  });
  window.__lab = makeProbe({
    ...{ studio, renderer, scene, view, hands, focus, modules, change, wake, boxes, page, canvas },
    ...{ endIntro, light, alone, dress, openPose, HOME, SIDE },
    get state() {
      return state;
    },
    get size() {
      return { W, H, cols, at, sharp, drawn };
    },
    get frames() {
      return frames;
    },
    clear() {
      frames = [];
    },
    posed(opening) {
      asleep = true;
      if (opening) state = START;
    },
  });
}
start().catch((e) => {
  console.error(e);
  root.classList.add("flat");
});
