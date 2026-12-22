// How each machine moves. Ranges and gear ratios come from the model sidecars (trading/models/*.json).
import { Vector3 } from "three";
const two = (i) => String(i).padStart(2, "0");
const rot = (p, v) => p && (p.rotation[p.userData.axis || "y"] = v);
const up = (p, v) => p && (p.position.y = p.userData.home.y + v);
const across = (p, v) => p && (p.position.x = p.userData.home.x + v);
const tall = (p, v) => p && (p.scale.y = v);

export const rig = {
  look: {
    tower: (m, i, h) => tall(m.parts["tower_" + two(i)], Math.min(1.5, Math.max(0.35, h))),
    telescope: (m, a) => rot(m.parts.telescope, a),
  },
  // cab floor heights, 0.4 to 3.0
  test(m, strategy, hold) {
    for (const [k, v] of [["strategy", strategy], ["hold", hold]]) {
      up(m.parts["lift_" + k], v);
      rot(m.parts["wheel_" + k], -v / 0.275);
      tall(m.parts["rope_" + k], (3.31 - v) / 3.31);
    }
    rot(m.parts.drum, -(strategy + hold) / 0.4);
  },
  cost: {
    lever: (m, k, a) => rot(m.parts["lever_" + k], a),
    // share of the full scale taken by costs, 0 to 1
    needle: (m, share) => rot(m.parts.needle, 2.094 - 4.188 * share),
  },
  replay(m, a) {
    for (const k of ["arm", "ring_gear", "gear_a"]) rot(m.parts[k], a);
    rot(m.parts.gear_b, -6 * a); rot(m.parts.gear_c, (-28 / 6) * a); rot(m.parts.crank, 6 * a);
    rot(m.parts.reel, -4 * a); rot(m.parts.reel_takeup, -6.8 * a);
    rot(m.parts.drum, a);
  },
  // trolley offset, cable stretch (0.6 up, 1.4 at the tiles), jaw opening 0..1
  audit(m, x, reach, open) {
    const drop = -(reach - 1) * 0.85, axis = new Vector3();
    for (const k of ["trolley", "cable", "claw_hub", "jaw_a", "jaw_b", "jaw_c"]) across(m.parts[k], x);
    tall(m.parts.cable, reach);
    for (const k of ["claw_hub", "jaw_a", "jaw_b", "jaw_c"]) up(m.parts[k], drop);
    for (const k of ["jaw_a", "jaw_b", "jaw_c"]) { const p = m.parts[k]; if (p) p.quaternion.setFromAxisAngle(axis.fromArray(p.userData.axisVec || [1, 0, 0]), 0.14 - 0.63 * open); }
  },
};

// What a station does while nobody is touching it.
export const idle = {
  look(m, t) {
    for (let i = 0; i < 16; i++) rig.look.tower(m, i, 0.94 + 0.26 * Math.sin(t * 0.55 + i * 1.7) * Math.sin(t * 0.23 + i * 0.9));
    rig.look.telescope(m, Math.sin(t * 0.3) * 0.6);
  },
  test: (m, t) => rig.test(m, 1.7 + Math.sin(t * 0.42) * 0.9 + Math.sin(t * 1.3) * 0.2, 1.6 + Math.sin(t * 0.42 - 0.7) * 0.75),
  cost(m, t) {
    const a = ["spread", "slippage", "delay"].map((k, i) => { const v = 0.5 + 0.5 * Math.sin(t * 0.5 + i * 1.3); rig.cost.lever(m, k, (v - 0.5) * 0.7); return v; });
    rig.cost.needle(m, (a[0] + a[1] + a[2]) / 3);
  },
  replay(m, t) { const was = m.idleAt ?? t; m.idleAt = t; rig.replay(m, (m.parts.arm?.rotation.y ?? 0) - Math.min(0.05, t - was) * 0.3); }, // goes on from where the arm stands
  audit: (m, t) => rig.audit(m, 0.35 + Math.sin(t * 0.35) * 0.95, 0.95 + Math.sin(t * 0.8) * 0.25, 0.5 + 0.5 * Math.sin(t * 0.8 + 1)),
};
