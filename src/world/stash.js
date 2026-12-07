import * as THREE from 'three';
import { smooth, mesh, addOutline } from '../util.js';
import { DECK_HOME, LIGHTHOUSE_POS, heightAt } from './terrain.js';

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

function put(geo, mat, x, y, z, parent) {
  return mesh(geo, mat, x, y, z, parent);
}

// What Mum left at the foot of the tower: a sea chest, the building materials, and a sleeping stove.
export function makeStash() {
  const toDeck = new THREE.Vector3(DECK_HOME.x - LIGHTHOUSE_POS.x, 0, DECK_HOME.z - LIGHTHOUSE_POS.z).normalize();
  const a = Math.atan2(toDeck.x, toDeck.z) + 1.0;
  const pos = new THREE.Vector3(LIGHTHOUSE_POS.x + Math.sin(a) * 4.5, 0, LIGHTHOUSE_POS.z + Math.cos(a) * 4.5);
  pos.y = heightAt(pos.x, pos.z);
  const g = new THREE.Group();
  g.position.copy(pos);
  g.rotation.y = a + 0.25;
  const SCALE = 1.3;
  g.scale.setScalar(SCALE);

  const wood = smooth('#a5754a');
  const woodDark = smooth('#6b4630');
  const iron = smooth('#4a4a52', { metalness: 0.4, roughness: 0.5 });
  const gold = smooth('#e0b04a', { metalness: 0.55, roughness: 0.32 });

  // Chest
  put(box(1.1, 0.5, 0.7), wood, 0, 0.27, 0, g);
  for (const x of [-0.36, 0.36]) put(box(0.08, 0.54, 0.74), iron, x, 0.27, 0, g);
  const lid = new THREE.Group();
  lid.position.set(0, 0.52, -0.35);
  g.add(lid);
  const lidGeo = new THREE.CylinderGeometry(0.35, 0.35, 1.1, 16, 1, false, 0, Math.PI);
  lidGeo.rotateZ(Math.PI / 2);
  put(lidGeo, woodDark, 0, 0, 0.35, lid).scale.set(1, 0.62, 1);
  put(box(1.12, 0.06, 0.72), woodDark, 0, 0.02, 0.35, lid);
  for (const x of [-0.36, 0.36]) put(box(0.085, 0.07, 0.76), iron, x, 0.03, 0.35, lid);
  put(box(0.16, 0.2, 0.05), gold, 0, -0.04, 0.72, lid);

  // Building materials stacked beside it: timber, stone, copper, iron.
  const piles = new THREE.Group();
  g.add(piles);
  const log = smooth('#b08a5e');
  const logEnd = smooth('#e6c898');
  for (let i = 0; i < 6; i++) {
    const row = i < 3 ? 0 : i < 5 ? 1 : 2;
    const k = i < 3 ? i : i < 5 ? i - 3 + 0.5 : 1;
    const l = put(new THREE.CylinderGeometry(0.11, 0.11, 1.3, 10), log, 1.25 + k * 0.23, 0.12 + row * 0.2, 0.05, piles);
    l.rotation.x = Math.PI / 2;
    put(new THREE.CylinderGeometry(0.085, 0.085, 0.01, 10), logEnd, 0, 0.652, 0, l).userData.noOutline = true;
  }
  const stone = smooth('#bdb8ac', { roughness: 0.95 });
  [[-1.2, 0.17, 0.25, 0.1], [-1.55, 0.17, -0.15, -0.3], [-1.32, 0.5, 0.05, 0.4]].forEach(([x, y, z, r]) => {
    put(box(0.5, 0.34, 0.42), stone, x, y, z, piles).rotation.y = r;
  });
  const copper = smooth('#e89a5a', { metalness: 0.6, roughness: 0.3 });
  [[-0.2, 0.07, 0.75, 0.2], [0.15, 0.07, 0.8, -0.15], [-0.03, 0.2, 0.78, 0.5]].forEach(([x, y, z, r]) => {
    put(box(0.34, 0.13, 0.18), copper, x, y, z, piles).rotation.y = r;
  });
  const gear = smooth('#8a94a3', { metalness: 0.5, roughness: 0.45 });
  const g1 = put(new THREE.TorusGeometry(0.17, 0.06, 6, 8), gear, 0.7, 0.1, 0.72, piles);
  g1.rotation.x = Math.PI / 2;
  const g2 = put(new THREE.TorusGeometry(0.13, 0.05, 6, 8), gear, 0.82, 0.2, 0.6, piles);
  g2.rotation.set(1.1, 0.4, 0);
  // A folded oilskin and a basket of food on top of the timber.
  put(box(0.5, 0.1, 0.4), smooth('#f4c531'), 1.5, 0.62, 0.3, piles).rotation.y = 0.2;
  put(new THREE.CylinderGeometry(0.2, 0.16, 0.2, 14), smooth('#b98a4e'), 1.45, 0.6, -0.3, piles);
  put(new THREE.SphereGeometry(0.18, 12, 8), smooth('#8fc3e6'), 1.45, 0.7, -0.3, piles).scale.set(1, 0.5, 1);

  addOutline(g, 0.016);

  // Where the stove spirit naps: on the lid.
  const seat = new THREE.Vector3(0, 0.74 * SCALE, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), g.rotation.y).add(pos);
  const state = { open: false, k: 0 };
  return {
    group: g,
    pos,
    seat,
    anchor: new THREE.Vector3(pos.x, pos.y + 2.3, pos.z),
    obstacle: { x: pos.x, z: pos.z, r: 1.05 },
    setOpened(v) {
      state.open = v;
      state.k = v ? 1 : 0;
      lid.rotation.x = v ? -1.9 : 0;
      piles.visible = !v;
    },
    open() {
      state.open = true;
      piles.visible = false;
    },
    update(dt) {
      if (state.open && state.k < 1) {
        state.k = Math.min(1, state.k + dt * 2.2);
        const e = 1 - (1 - state.k) ** 3;
        lid.rotation.x = -1.9 * e;
      }
    },
  };
}