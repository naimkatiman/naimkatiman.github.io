// TradingRail: three levers, one hundred dollars. The visitor sets the costs, so the number is theirs, not a claim.
import * as THREE from "three";
import { COIN, COUNT } from "../coins.js";
import { rig } from "../stations.js";
import { sound } from "../sound.js";
export const MAX = { spread: 40, slippage: 35, delay: 45 };
const KEYS = Object.keys(MAX);

export function costPlay({ m, panel, coins, changed }) {
  const v = { spread: 0, slippage: 0, delay: 0 }, shown = { ...v }, inputs = {}, outs = {}, handles = [];
  const keep = panel.querySelector("[data-keep]"), word = panel.querySelector("[data-word]");
  let touched = false;
  const usd = (n) => (n < 0 ? "-$" : "$") + Math.abs(n);
  const notch = {}; // the ratchet clicks once per notch, whichever way the lever was moved
  const cost = (k) => Math.round(v[k] * MAX[k]);
  function update() {
    const total = KEYS.reduce((s, k) => s + cost(k), 0), left = 100 - total;
    // whole coins only: the rounding goes to the crate, the exact dollars are in the text
    const want = {}; let used = 0;
    for (const k of KEYS) { want[k] = Math.min(COUNT - used, Math.round(cost(k) / COIN)); used += want[k]; }
    if (left > 0 && used === COUNT) for (const k of [...KEYS].reverse()) if (want[k]) { want[k]--; break; }
    coins.share(want);
    for (const k of KEYS) { const n = Math.round(v[k] * 14); if (n !== notch[k]) { if (touched && k in notch) sound.tick(v[k]); notch[k] = n; } }
    for (const k of KEYS) { outs[k].textContent = "$" + cost(k); inputs[k].value = cost(k); inputs[k].style.setProperty("--v", v[k]); }
    keep.textContent = usd(left);
    word.textContent = left > 0 ? "is what you keep." : left < 0 ? "A win that loses." : "Nothing left.";
    panel.classList.toggle("lost", left <= 0);
    changed(left);
  }
  for (const k of KEYS) {
    inputs[k] = panel.querySelector(`[data-cost=${k}]`);
    outs[k] = panel.querySelector(`[data-out=${k}]`);
    inputs[k].addEventListener("input", () => { touched = true; v[k] = inputs[k].value / MAX[k]; update(); });
    const p = m.parts["lever_" + k];
    if (!p) continue;
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.9, 0.7), new THREE.MeshBasicMaterial({ visible: false }));
    h.position.y = 1; h.userData.key = k;
    p.add(h); handles.push(h);
  }
  return {
    handles, hint: "grip_slippage", hintText: "Pull a lever",
    get touched() { return touched; },
    get busy() { return coins.moving || KEYS.some((k) => Math.abs(shown[k] - v[k]) > 0.002); },
    grab(o) {
      const k = o.userData.key, was = v[k];
      touched = true;
      return { move(dx, dy) { v[k] = Math.min(1, Math.max(0, was + dy / 150)); update(); } };
    },
    leave() { if (!touched) coins.share({ spread: 0, slippage: 0, delay: 0 }); },
    enter() { if (!touched) Object.assign(v, { spread: 0.3, slippage: 0.2, delay: 0.25 }); update(); },
    tick(dt, t, still) {
      let sum = 0;
      for (const k of KEYS) {
        shown[k] = still ? v[k] : shown[k] + (v[k] - shown[k]) * (1 - Math.exp(-14 * dt));
        rig.cost.lever(m, k, (shown[k] - 0.5) * 1.15);
        sum += shown[k] * MAX[k];
      }
      rig.cost.needle(m, sum / 120);
    },
  };
}
