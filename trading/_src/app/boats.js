// Five sailing boats you can pick up and sail. They leave a wake, answer the rings and never cross the beach.
import * as THREE from "three";

const KEEP = 0.75, WIDE = 33, DEEP = 23; // clear water a hull needs, and how far out they may go
export function makeBoats({ boats, depth, ripple, still }) {
  const box = new THREE.BoxGeometry(2.6, 3, 2), clear = new THREE.MeshBasicMaterial({ visible: false });
  const fleet = boats.map((g, i) => {
    const o = new THREE.Mesh(box, clear);
    o.position.y = 1.1; o.userData.boat = i;
    g.add(o);
    return { g, o, vx: 0, vz: 0, yaw: g.rotation.y, heel: 0, run: 0, to: null, kick: 0 };
  });
  const turn = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));
  const wet = (x, z) => Math.abs(x) < WIDE && Math.abs(z) < DEEP && depth(x, z) > KEEP;
  return {
    handles: fleet.map((b) => b.o),
    get moving() { return fleet.some((b) => b.to || Math.hypot(b.vx, b.vz) > 0.03); },
    at: (i) => fleet[i].g.position,
    grab(o, p) {
      const b = fleet[o.userData.boat], dx = b.g.position.x - p.x, dz = b.g.position.z - p.z;
      b.to = { x: b.g.position.x, z: b.g.position.z };
      return { move: (q) => { b.to = { x: q.x + dx, z: q.z + dz }; }, end: () => { b.to = null; } };
    },
    // a ring that reaches a hull rocks it and nudges it along
    wave(x, z, power) { for (const b of fleet) { const dx = b.g.position.x - x, dz = b.g.position.z - z, r = Math.hypot(dx, dz) || 1; if (r < 6) (b.kick = Math.max(b.kick, power * (1 - r / 6))), (b.vx += (dx / r) * power * (1 - r / 6) * 1.1), (b.vz += (dz / r) * power * (1 - r / 6) * 1.1); } },
    tick(dt, t) {
      fleet.forEach((b, i) => {
        const p = b.g.position;
        if (b.to) {
          const dx = b.to.x - p.x, dz = b.to.z - p.z, r = Math.hypot(dx, dz), v = Math.min(9, r * 5), k = 1 - Math.exp(-7 * dt);
          b.vx += ((r ? dx / r : 0) * v - b.vx) * k; b.vz += ((r ? dz / r : 0) * v - b.vz) * k;
        } else { const k = Math.exp(-1.1 * dt); b.vx *= k; b.vz *= k; }
        // slide along the shore instead of climbing it
        const x = p.x + b.vx * dt, z = p.z + b.vz * dt;
        if (wet(x, z)) (p.x = x), (p.z = z);
        else if (wet(x, p.z)) (p.x = x), (b.vz *= 0.5);
        else if (wet(p.x, z)) (p.z = z), (b.vx *= 0.5);
        else b.vx = b.vz = 0;
        const v = Math.hypot(b.vx, b.vz);
        let lean = 0;
        if (v > 0.25) { const d = turn(Math.atan2(-b.vz, b.vx) - b.yaw); b.yaw += d * (1 - Math.exp(-Math.min(6, v * 2) * dt)); lean = Math.max(-0.35, Math.min(0.35, d * 0.5)); }
        b.heel += (lean - b.heel) * (1 - Math.exp(-5 * dt));
        b.kick *= Math.exp(-1.4 * dt);
        b.g.rotation.y = b.yaw;
        if (still.matches) { b.g.rotation.x = b.g.rotation.z = 0; return; }
        p.y = Math.sin(t * 1.1 + i * 2) * 0.05 - 0.03 + Math.sin(t * 6 + i) * 0.1 * b.kick;
        b.g.rotation.x = b.heel + Math.sin(t * 5.3 + i) * 0.22 * b.kick;
        b.g.rotation.z = Math.sin(t * 0.9 + i) * 0.05;
        if ((b.run += v * dt) > 1.25) { b.run = 0; ripple(p.x - Math.cos(b.yaw) * 0.7, p.z + Math.sin(b.yaw) * 0.7, Math.min(0.45, 0.16 + v * 0.05)); }
      });
    },
  };
}
