import * as THREE from 'three';
import { std, mesh } from '../util.js';
import { glow } from '../world/props.js';
import { addFace } from './yokai.js';

export function makePlayerModel() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = std('#f4d5bb', { flatShading: false });
  const shirt = std('#f3efe4', { flatShading: false });
  const coat = std('#35507a', { flatShading: false });
  const pants = std('#4b3c33', { flatShading: false });
  const hair = std('#2a201b', { flatShading: false });
  const shoe = std('#2b2522');

  const torso = mesh(new THREE.CapsuleGeometry(0.27, 0.42, 4, 10), shirt, 0, 1.02, 0, body);
  torso.scale.set(1, 1, 0.8);
  const vest = mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.62, 10, 1, true), coat, 0, 1.0, 0, body);
  vest.scale.z = 0.82;
  mesh(new THREE.TorusGeometry(0.29, 0.05, 6, 14), std('#c8402f'), 0, 0.74, 0, body).rotation.x = Math.PI / 2;

  const headG = new THREE.Group();
  headG.position.y = 1.62;
  body.add(headG);
  mesh(new THREE.SphereGeometry(0.3, 16, 12), skin, 0, 0, 0, headG);
  const cap = mesh(new THREE.SphereGeometry(0.32, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), hair, 0, 0.03, -0.02, headG);
  cap.rotation.x = -0.25;
  for (let i = 0; i < 5; i++) {
    const b = mesh(new THREE.ConeGeometry(0.07, 0.2, 4), hair, -0.16 + i * 0.08, 0.13, 0.25, headG);
    b.rotation.x = 2.6;
  }
  mesh(new THREE.SphereGeometry(0.1, 8, 6), hair, 0, 0.05, -0.32, headG);
  addFace(headG, { y: -0.02, z: 0.27, spread: 0.11, eye: 0.045, mouthY: -0.11 });

  const limb = (r, len, mat, x, y) => {
    const p = new THREE.Group();
    p.position.set(x, y, 0);
    body.add(p);
    mesh(new THREE.CapsuleGeometry(r, len, 4, 8), mat, 0, -len / 2 - r * 0.5, 0, p);
    return p;
  };
  const armL = limb(0.075, 0.42, coat, -0.36, 1.3);
  const armR = limb(0.075, 0.42, coat, 0.36, 1.3);
  for (const a of [armL, armR]) mesh(new THREE.SphereGeometry(0.08, 8, 6), skin, 0, -0.62, 0, a);
  const legL = limb(0.09, 0.44, pants, -0.13, 0.72);
  const legR = limb(0.09, 0.44, pants, 0.13, 0.72);
  for (const l of [legL, legR]) mesh(new THREE.BoxGeometry(0.17, 0.1, 0.26), shoe, 0, -0.66, 0.04, l);

  const lantern = new THREE.Group();
  lantern.position.set(0, -0.68, 0.06);
  armR.add(lantern);
  mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.16, 4), std('#3a2a1f'), 0, -0.06, 0, lantern);
  const paperMat = new THREE.MeshStandardMaterial({ color: '#ffe0a0', emissive: '#ffb04a', emissiveIntensity: 0.3 });
  glow(paperMat, 2.4, 0.3);
  const paper = mesh(new THREE.SphereGeometry(0.11, 10, 8), paperMat, 0, -0.2, 0, lantern);
  paper.scale.y = 1.25;
  const light = new THREE.PointLight('#ffb866', 0, 7, 1.8);
  light.position.set(0, -0.2, 0);
  lantern.add(light);

  return { root, body, armL, armR, legL, legR, headG, lantern, paperMat, light };
}

export function makeStoveModel() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const clay = std('#b8683c', { flatShading: false });
  mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.36, 12), clay, 0, 0.28, 0, body);
  mesh(new THREE.TorusGeometry(0.27, 0.04, 6, 16), std('#7a3f22'), 0, 0.46, 0, body).rotation.x = Math.PI / 2;
  const grill = std('#3a3a40', { metalness: 0.5 });
  for (let i = -2; i <= 2; i++) mesh(new THREE.BoxGeometry(0.5, 0.02, 0.025), grill, 0, 0.48, i * 0.09, body);
  mesh(new THREE.BoxGeometry(0.16, 0.1, 0.03), std('#2a1a12'), 0, 0.22, 0.23, body);
  addFace(body, { y: 0.34, z: 0.25, spread: 0.08, eye: 0.04, mouthY: -0.06 });
  const feet = [-1, 1].map((s) => mesh(new THREE.SphereGeometry(0.06, 8, 6), clay, s * 0.12, 0.06, 0.02, root));
  const flameMat = new THREE.MeshStandardMaterial({ color: '#ffb347', emissive: '#ff7a1a', emissiveIntensity: 2.5, transparent: true, opacity: 0.9 });
  const flames = new THREE.Group();
  flames.position.y = 0.5;
  body.add(flames);
  for (let i = 0; i < 3; i++) {
    const f = mesh(new THREE.ConeGeometry(0.07, 0.24, 6), flameMat, (i - 1) * 0.1, 0.1, 0, flames);
    f.castShadow = false;
  }
  flames.visible = false;
  const potGroup = new THREE.Group();
  potGroup.position.y = 0.52;
  body.add(potGroup);
  mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.14, 12), std('#c58a4a', { metalness: 0.6, roughness: 0.3 }), 0, 0.07, 0, potGroup);
  potGroup.visible = false;
  return { root, body, feet, flames, potGroup };
}

export function makeHumanModel(coatColor = '#7a5a3a') {
  const root = new THREE.Group();
  const skin = std('#e9c4a2', { flatShading: false });
  const coat = std(coatColor, { flatShading: false });
  mesh(new THREE.CylinderGeometry(0.28, 0.42, 1.2, 10), coat, 0, 0.75, 0, root);
  mesh(new THREE.SphereGeometry(0.27, 14, 10), skin, 0, 1.62, 0, root);
  const hat = mesh(new THREE.ConeGeometry(0.62, 0.32, 14), std('#d9b46a'), 0, 1.92, 0, root);
  hat.castShadow = true;
  mesh(new THREE.BoxGeometry(0.55, 0.65, 0.3), std('#5a4030'), 0, 1.05, -0.32, root);
  addFace(root, { y: 1.6, z: 0.25, spread: 0.1, eye: 0.04, blush: false, mouthY: -0.1 });
  mesh(new THREE.BoxGeometry(0.22, 0.05, 0.05), std('#3a2a20'), 0, 1.47, 0.25, root);
  return { root };
}

export function makeBoat() {
  const g = new THREE.Group();
  const hull = std('#6b4a30');
  const shape = new THREE.Shape();
  shape.moveTo(-3.2, 0);
  shape.lineTo(3.2, 0);
  shape.quadraticCurveTo(4.4, 0.6, 4.6, 1.3);
  shape.lineTo(-3.6, 1.3);
  shape.quadraticCurveTo(-3.6, 0.5, -3.2, 0);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 2.2, bevelEnabled: false });
  geo.translate(0, -0.6, -1.1);
  mesh(geo, hull, 0, 0, 0, g);
  mesh(new THREE.BoxGeometry(7.6, 0.12, 2.0), std('#a17a50'), 0.4, 0.66, 0, g);
  mesh(new THREE.CylinderGeometry(0.1, 0.12, 5.5, 6), std('#4a3220'), 0, 3.4, 0, g);
  const sail = mesh(new THREE.PlaneGeometry(3, 3.8), std('#efe2c2', { side: THREE.DoubleSide }), 0, 3.6, 0.05, g);
  sail.rotation.y = Math.PI / 2;
  mesh(new THREE.BoxGeometry(1.6, 1.0, 1.4), std('#8a2f25'), -2.2, 1.2, 0, g);
  const lampMat = glow(std('#ffd27a', { emissive: '#ffae47' }), 2.5, 0.2);
  mesh(new THREE.BoxGeometry(0.3, 0.4, 0.3), lampMat, 3.8, 1.8, 0, g);
  for (let i = 0; i < 3; i++) mesh(new THREE.BoxGeometry(0.6, 0.5, 0.6), std('#b08a5e'), 1.2 + i * 0.75, 0.95, (i % 2) * 0.4 - 0.2, g);
  return g;
}

export function makeRobotModel() {
  const root = new THREE.Group();
  const metal = std('#d8dde3', { metalness: 0.4, roughness: 0.4 });
  const accent = std('#e07a3a');
  mesh(new THREE.BoxGeometry(0.6, 0.5, 0.5), metal, 0, 0.55, 0, root);
  mesh(new THREE.BoxGeometry(0.42, 0.34, 0.38), metal, 0, 1.0, 0, root);
  const eyeMat = new THREE.MeshStandardMaterial({ color: '#7af0ff', emissive: '#3ad8ff', emissiveIntensity: 1.6 });
  mesh(new THREE.SphereGeometry(0.07, 8, 6), eyeMat, 0, 1.02, 0.2, root);
  mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.3, 4), metal, 0, 1.3, 0, root);
  const tip = mesh(new THREE.SphereGeometry(0.05, 6, 5), accent, 0, 1.47, 0, root);
  for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.16, 0.26, 0.6), std('#3a3a40'), s * 0.32, 0.18, 0, root);
  const basket = mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.24, 10, 1, true), accent, 0, 0.9, -0.3, root);
  basket.material.side = THREE.DoubleSide;
  return { root, tip };
}

export function makeRaiderModel() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const mat = new THREE.MeshStandardMaterial({ color: '#1a1630', roughness: 0.4, emissive: '#2a1f55', emissiveIntensity: 0.5, transparent: true, opacity: 0.92 });
  const blob = mesh(new THREE.IcosahedronGeometry(0.5, 2), mat, 0, 0.55, 0, body);
  const drips = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const d = mesh(new THREE.ConeGeometry(0.12, 0.5, 6), mat, Math.cos(a) * 0.32, 0.18, Math.sin(a) * 0.32, body);
    d.rotation.x = Math.PI;
    drips.push(d);
  }
  const eyeMat = new THREE.MeshStandardMaterial({ color: '#ffe066', emissive: '#ffcc33', emissiveIntensity: 3 });
  for (const s of [-1, 1]) {
    const e = mesh(new THREE.SphereGeometry(0.08, 8, 6), eyeMat, s * 0.16, 0.66, 0.42, body);
    e.scale.set(1, 0.6, 0.5);
    e.castShadow = false;
  }
  const carry = new THREE.Group();
  carry.position.set(0, 1.25, 0);
  root.add(carry);
  return { root, body, blob, mat, drips, carry };
}
