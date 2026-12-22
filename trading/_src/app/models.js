import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import look from "../../models/look.json";
import test from "../../models/test.json";
import cost from "../../models/cost.json";
import replay from "../../models/replay.json";
import audit from "../../models/audit.json";
import tram from "../../models/tram.json";

export const SIDE = { look, test, cost, replay, audit, tram };
const loader = new GLTFLoader();
// One missing model must not take the island down with it.
const load = (id) => loader.loadAsync(new URL(`../models/${id}.glb`, import.meta.url).href).catch((e) => (console.warn(`model ${id} did not load`, e.message), { scene: new THREE.Group() }));

// Sculta bakes positions into vertices, so every moving part gets a pivot group from the sidecar.
export async function model(id) {
  const { scene } = await load(id);
  const root = new THREE.Group(), parts = {};
  root.name = id;
  const meshes = [];
  scene.updateMatrixWorld(true);
  scene.traverse((o) => o.isMesh && meshes.push(o));
  for (const m of meshes) {
    let name = m.name;
    for (let p = m.parent; !(SIDE[id].parts[name]) && p && p !== scene; p = p.parent) name = p.name || name;
    m.geometry.applyMatrix4(m.matrixWorld);
    const o = new THREE.Mesh(m.geometry, m.material);
    o.castShadow = o.receiveShadow = true;
    const s = SIDE[id].parts[name];
    if (!s) { root.add(o); continue; }
    if (!parts[name]) {
      parts[name] = new THREE.Group();
      parts[name].name = name;
      parts[name].position.fromArray(s.pivot);
      parts[name].userData = { ...s, home: new THREE.Vector3().fromArray(s.pivot) };
      root.add(parts[name]);
    }
    o.position.fromArray(s.pivot).negate();
    parts[name].add(o);
  }
  return { id, root, parts, anchors: SIDE[id].anchors };
}

export async function props() {
  const { scene } = await load("props");
  const out = {};
  scene.updateMatrixWorld(true);
  scene.traverse((o) => {
    if (!o.isMesh) return;
    let name = o.name;
    for (let p = o.parent; p && p !== scene && !/_/.test(name) ; p = p.parent) name = p.name || name;
    o.geometry.applyMatrix4(o.matrixWorld);
    const { color, emissive } = o.material; // scenery is matte, so it can use the cheap light model
    out[name] = { geometry: o.geometry, material: new THREE.MeshLambertMaterial({ color, emissive, vertexColors: o.material.vertexColors }) };
  });
  return out;
}
export const pieces = (all, prefix) => Object.keys(all).filter((k) => k === prefix || k.startsWith(prefix + "_")).map((k) => all[k]);
