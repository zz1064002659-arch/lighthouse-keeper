import * as THREE from 'three';
import { mesh, smooth, addOutline, lathe } from '../util.js';
import { glow } from '../world/props.js';
import { addFace } from './yokai.js';

const S = (r, w = 20, h = 14) => new THREE.SphereGeometry(r, w, h);

function part(geo, mat, x, y, z, parent, sx = 1, sy = 1, sz = 1) {
  const m = mesh(geo, mat, x, y, z, parent);
  m.scale.set(sx, sy, sz);
  return m;
}

function sailTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 160;
  const g = c.getContext('2d');
  g.fillStyle = '#f3e7cb';
  g.fillRect(0, 0, 128, 160);
  g.fillStyle = '#c8402f';
  g.fillRect(0, 22, 128, 16);
  g.fillRect(0, 122, 128, 16);
  g.strokeStyle = 'rgba(120,90,50,0.25)';
  for (let y = 0; y < 160; y += 32) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(128, y);
    g.stroke();
  }
  g.fillStyle = '#c8402f';
  g.beginPath();
  g.arc(64, 80, 20, 0, Math.PI * 2);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// The keeper: a small figure in a yellow oilskin and sou'wester, lantern in hand.
export function makePlayerModel() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = smooth('#f8dcc4');
  const coat = smooth('#f4c531', { roughness: 0.55 });
  const coatDark = smooth('#d9a41c', { roughness: 0.55 });
  const navy = smooth('#33456b');
  const boot = smooth('#2f4858', { roughness: 0.4 });
  const hair = smooth('#4a3024');
  const red = smooth('#d94f38');
  const wicker = smooth('#b98a4e');

  const coatMesh = part(lathe([
    [0.001, 1.15], [0.13, 1.14], [0.22, 1.07], [0.265, 0.93], [0.31, 0.74], [0.365, 0.53], [0.385, 0.45],
    [0.37, 0.415], [0.3, 0.41], [0.001, 0.43],
  ]), coat, 0, 0, 0, body, 1, 1, 0.86);
  part(new THREE.BoxGeometry(0.05, 0.56, 0.02), coatDark, 0, 0.76, 0.275, coatMesh).rotation.x = -0.14;
  for (let i = 0; i < 3; i++) part(S(0.026, 10, 8), navy, 0, 0.94 - i * 0.17, 0.262 + i * 0.027, body, 1, 1, 0.5);
  for (const s of [-1, 1]) {
    const pocket = part(S(0.085, 12, 8), coatDark, s * 0.2, 0.6, 0.255, body, 1, 0.85, 0.3);
    pocket.rotation.y = s * 0.55;
  }
  // Wicker creel on the back for the morning's catch.
  const creel = new THREE.Group();
  creel.position.set(0, 0.82, -0.3);
  creel.rotation.x = -0.1;
  body.add(creel);
  part(lathe([[0.001, -0.15], [0.13, -0.15], [0.17, 0.12], [0.185, 0.15], [0.15, 0.15], [0.001, 0.11]], 18), wicker, 0, 0, 0, creel, 1, 1, 0.8);
  for (const y of [-0.06, 0.04]) part(new THREE.TorusGeometry(0.155 + y * 0.12, 0.012, 6, 18), smooth('#8f6534'), 0, y, 0, creel, 1, 0.8, 1).rotation.x = Math.PI / 2;

  const scarf = part(new THREE.TorusGeometry(0.2, 0.075, 10, 22), red, 0, 1.13, 0, body, 1, 0.9, 1);
  scarf.rotation.x = Math.PI / 2;
  const scarfTail = new THREE.Group();
  scarfTail.position.set(-0.13, 1.1, -0.17);
  body.add(scarfTail);
  part(new THREE.CapsuleGeometry(0.055, 0.2, 4, 10), red, 0, -0.14, 0, scarfTail, 1, 1, 0.5);
  part(S(0.07, 10, 8), red, 0.13, 1.1, 0.17, body, 1, 1, 0.8);

  const headG = new THREE.Group();
  headG.position.y = 1.44;
  body.add(headG);
  part(S(0.33, 28, 20), skin, 0, 0, 0, headG, 1.04, 0.95, 1);
  for (const s of [-1, 1]) part(S(0.06, 10, 8), skin, s * 0.335, -0.03, 0, headG, 0.6, 1, 1);
  part(S(0.33, 22, 16), hair, 0, -0.01, -0.07, headG, 1.07, 0.98, 0.95);
  for (const [x, r, rz] of [[-0.19, 0.12, 0.5], [-0.05, 0.14, 0.12], [0.11, 0.13, -0.25], [0.22, 0.1, -0.6]]) {
    const b = part(S(r, 14, 10), hair, x, 0.165, 0.245 - Math.abs(x) * 0.25, headG, 1, 0.62, 0.42);
    b.rotation.set(-0.35, x * 1.6, rz);
  }
  for (const s of [-1, 1]) part(new THREE.CapsuleGeometry(0.055, 0.14, 4, 10), hair, s * 0.305, -0.08, 0.06, headG, 0.7, 1, 1);

  const hat = new THREE.Group();
  hat.position.set(0, 0.13, -0.02);
  hat.rotation.x = -0.16;
  headG.add(hat);
  part(new THREE.SphereGeometry(0.355, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), coat, 0, 0, 0, hat, 1.02, 0.88, 1.02);
  const brim = part(lathe([[0.3, 0.035], [0.43, -0.01], [0.55, -0.085], [0.565, -0.11], [0.54, -0.115], [0.42, -0.05], [0.3, -0.005]], 32), coat, 0, 0, -0.07, hat, 1, 1, 1.22);
  brim.rotation.x = -0.1;
  part(new THREE.TorusGeometry(0.352, 0.03, 8, 28), red, 0, 0.035, 0, hat, 1.02, 1.02, 1).rotation.x = Math.PI / 2;
  part(S(0.045, 10, 8), coatDark, 0, 0.315, 0, hat);
  const face = addFace(headG, { y: -0.045, z: 0.305, spread: 0.125, eye: 0.058, mouthY: -0.115, R: 0.33 });

  const limb = (x, y) => {
    const p = new THREE.Group();
    p.position.set(x, y, 0);
    body.add(p);
    return p;
  };
  const armL = limb(-0.27, 1.03);
  const armR = limb(0.27, 1.03);
  for (const [a, s] of [[armL, -1], [armR, 1]]) {
    const inner = new THREE.Group();
    inner.rotation.z = s * 0.2;
    a.add(inner);
    part(new THREE.CapsuleGeometry(0.085, 0.24, 4, 12), coat, 0, -0.17, 0, inner, 1, 1, 0.95);
    part(new THREE.TorusGeometry(0.08, 0.025, 8, 14), coatDark, 0, -0.33, 0, inner).rotation.x = Math.PI / 2;
    part(S(0.075, 14, 10), skin, 0, -0.39, 0, inner);
  }
  const legL = limb(-0.12, 0.5);
  const legR = limb(0.12, 0.5);
  for (const l of [legL, legR]) {
    part(new THREE.CapsuleGeometry(0.08, 0.16, 4, 10), navy, 0, -0.14, 0, l);
    part(new THREE.CylinderGeometry(0.105, 0.095, 0.22, 14), boot, 0, -0.33, 0, l);
    part(new THREE.TorusGeometry(0.1, 0.022, 8, 14), smooth('#f4c531'), 0, -0.225, 0, l).rotation.x = Math.PI / 2;
    part(S(0.11, 14, 10), boot, 0, -0.44, 0.045, l, 0.95, 0.55, 1.45);
  }

  const lantern = new THREE.Group();
  lantern.position.set(0.085, -0.42, 0.04);
  armR.add(lantern);
  const iron = smooth('#3a3038', { metalness: 0.4, roughness: 0.45 });
  part(new THREE.TorusGeometry(0.05, 0.01, 6, 16), iron, 0, -0.06, 0, lantern);
  part(lathe([[0.001, 0.06], [0.03, 0.05], [0.085, 0.0], [0.09, -0.015], [0.001, -0.015]], 14), iron, 0, -0.115, 0, lantern);
  const paperMat = new THREE.MeshStandardMaterial({ color: '#ffe6a8', emissive: '#ffb04a', emissiveIntensity: 0.3, roughness: 0.4 });
  glow(paperMat, 2.6, 0.35);
  const paper = part(new THREE.CylinderGeometry(0.07, 0.06, 0.15, 14), paperMat, 0, -0.205, 0, lantern);
  paper.userData.noOutline = true;
  paper.castShadow = false;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.78;
    part(new THREE.CylinderGeometry(0.007, 0.007, 0.16, 5), iron, Math.cos(a) * 0.072, -0.205, Math.sin(a) * 0.072, lantern).userData.noOutline = true;
  }
  part(new THREE.CylinderGeometry(0.075, 0.085, 0.03, 14), iron, 0, -0.295, 0, lantern);
  const light = new THREE.PointLight('#ffb866', 0, 7, 1.8);
  light.position.set(0, -0.2, 0);
  lantern.add(light);

  // A hatchet for the island's trees. It takes the lantern's place in her hand only while she is chopping.
  const axe = new THREE.Group();
  axe.position.set(0.085, -0.4, 0.02);
  axe.rotation.x = -0.3;
  armR.add(axe);
  part(new THREE.CylinderGeometry(0.02, 0.026, 0.56, 8), smooth('#a8743e'), 0, 0, 0.2, axe).rotation.x = Math.PI / 2;
  part(new THREE.BoxGeometry(0.05, 0.2, 0.13), iron, 0, -0.06, 0.42, axe);
  part(new THREE.BoxGeometry(0.024, 0.05, 0.17), smooth('#dfe6ea', { metalness: 0.5, roughness: 0.3 }), 0, -0.175, 0.42, axe);
  axe.visible = false;
  const lanternParts = lantern.children.filter((c) => c.isMesh);

  addOutline(root, 0.016);
  return { root, body, armL, armR, legL, legR, headG, lantern, lanternParts, axe, paperMat, light, face, scarfTail };
}

// A shichirin brazier that woke up one day and decided to follow you around.
export function makeStoveModel() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const clay = smooth('#c8744a');
  const clayDark = smooth('#8e4a2a');
  part(lathe([
    [0.001, 0.08], [0.2, 0.08], [0.25, 0.14], [0.285, 0.3], [0.3, 0.44], [0.31, 0.5], [0.27, 0.5], [0.24, 0.46], [0.001, 0.44],
  ], 24), clay, 0, 0, 0, body);
  part(new THREE.TorusGeometry(0.295, 0.03, 8, 24), clayDark, 0, 0.49, 0, body).rotation.x = Math.PI / 2;
  part(new THREE.TorusGeometry(0.262, 0.018, 8, 24), clayDark, 0, 0.2, 0, body).rotation.x = Math.PI / 2;
  const vent = part(S(0.07, 12, 8), smooth('#2a1612'), 0, 0.15, 0.235, body, 1.2, 0.6, 0.4);
  vent.userData.noOutline = true;
  const grill = smooth('#3a3a40', { metalness: 0.5, roughness: 0.4 });
  for (let i = -2; i <= 2; i++) {
    const bar = part(new THREE.CylinderGeometry(0.01, 0.01, 0.5 - Math.abs(i) * 0.06, 6), grill, 0, 0.5, i * 0.09, body);
    bar.rotation.z = Math.PI / 2;
    bar.userData.noOutline = true;
  }
  for (const s of [-1, 1]) {
    const h = part(new THREE.TorusGeometry(0.06, 0.018, 6, 12, Math.PI), grill, s * 0.3, 0.38, 0, body);
    h.rotation.set(0, Math.PI / 2, s * -Math.PI / 2);
  }
  const face = addFace(body, { y: 0.35, z: 0.292, spread: 0.095, eye: 0.045, mouthY: -0.07, R: 0.3 });
  const feet = [-1, 1].map((s) => part(S(0.075, 12, 8), clayDark, s * 0.13, 0.06, 0.03, root, 1, 0.7, 1.3));
  const flameMat = new THREE.MeshStandardMaterial({ color: '#ffc45e', emissive: '#ff7a1a', emissiveIntensity: 2.5, transparent: true, opacity: 0.92 });
  const flames = new THREE.Group();
  flames.position.y = 0.5;
  body.add(flames);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const f = part(lathe([[0.001, 0.26], [0.03, 0.17], [0.06, 0.07], [0.045, 0.0], [0.001, -0.02]], 10), flameMat, Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1, flames);
    f.castShadow = false;
  }
  flames.visible = false;
  const potGroup = new THREE.Group();
  potGroup.position.y = 0.53;
  body.add(potGroup);
  const copper = smooth('#d0914a', { metalness: 0.55, roughness: 0.3 });
  part(lathe([[0.001, 0], [0.15, 0], [0.21, 0.06], [0.22, 0.15], [0.2, 0.16], [0.001, 0.15]], 20), copper, 0, 0, 0, potGroup);
  part(S(0.19, 16, 10), smooth('#8a5a36'), 0, 0.15, 0, potGroup, 1, 0.3, 1);
  part(S(0.035, 10, 8), smooth('#3a2418'), 0, 0.22, 0, potGroup);
  for (const s of [-1, 1]) part(S(0.035, 8, 6), copper, s * 0.23, 0.12, 0, potGroup, 1.4, 0.6, 1);
  potGroup.visible = false;
  addOutline(root, 0.014);
  return { root, body, feet, flames, potGroup, face };
}

// The travelling merchant from the human side: straw kasa, travel robe and a towering pack.
export function makeHumanModel(coatColor = '#7a5a3a') {
  const root = new THREE.Group();
  const skin = smooth('#ecc9a8');
  const robe = smooth(coatColor);
  const robeDark = smooth(new THREE.Color(coatColor).multiplyScalar(0.72));
  const straw = smooth('#dcb96c');
  const wood = smooth('#7a5236');
  part(lathe([
    [0.001, 1.2], [0.14, 1.19], [0.24, 1.1], [0.28, 0.9], [0.33, 0.55], [0.4, 0.12], [0.39, 0.05], [0.3, 0.03], [0.001, 0.04],
  ]), robe, 0, 0, 0, root, 1, 1, 0.88);
  part(new THREE.TorusGeometry(0.29, 0.045, 8, 22), smooth('#e8c06a'), 0, 0.72, 0, root, 1, 0.88, 1).rotation.x = Math.PI / 2;
  const lapel = part(new THREE.TorusGeometry(0.17, 0.035, 8, 18, Math.PI), robeDark, 0, 1.12, 0.1, root);
  lapel.rotation.set(-0.5, 0, Math.PI);
  for (const s of [-1, 1]) {
    const arm = part(new THREE.CapsuleGeometry(0.085, 0.3, 4, 10), robe, s * 0.3, 0.86, 0.06, root);
    arm.rotation.set(-0.5, 0, s * 0.2);
    part(S(0.07, 12, 8), skin, s * 0.33, 0.68, 0.17, root);
    part(S(0.1, 12, 8), smooth('#3a2a20'), s * 0.13, 0.05, 0.1, root, 1, 0.5, 1.5);
  }
  const head = new THREE.Group();
  head.position.y = 1.46;
  root.add(head);
  part(S(0.29, 24, 18), skin, 0, 0, 0, head, 1.03, 0.96, 1);
  part(S(0.29, 18, 14), smooth('#3b3030'), 0, 0.02, -0.06, head, 1.04, 0.95, 0.95);
  const face = addFace(head, { y: -0.03, z: 0.27, spread: 0.11, eye: 0.042, blush: false, mouthY: -0.5, R: 0.29 });
  face.mouth.visible = false;
  for (const s of [-1, 1]) {
    const m = part(S(0.06, 12, 8), smooth('#3b3030'), s * 0.055, -0.115, 0.275, head, 1.35, 0.42, 0.4);
    m.rotation.z = -s * 0.3;
    m.userData.noOutline = true;
  }
  part(S(0.035, 10, 8), smooth('#e0a98a'), 0, -0.07, 0.295, head).userData.noOutline = true;
  const kasa = part(lathe([[0.001, 0.26], [0.06, 0.24], [0.62, -0.02], [0.63, -0.05], [0.56, -0.04], [0.001, 0.12]], 30), straw, 0, 0.2, 0, head);
  kasa.rotation.x = -0.08;
  for (const r of [0.2, 0.36, 0.52]) part(new THREE.TorusGeometry(r, 0.008, 5, 28), smooth('#b5903f'), 0, 0.245 - r * 0.435, 0, kasa).rotation.x = Math.PI / 2;
  // Pack frame piled with goods.
  const pack = new THREE.Group();
  pack.position.set(0, 0.95, -0.36);
  root.add(pack);
  part(new THREE.BoxGeometry(0.52, 0.7, 0.3), wood, 0, 0, 0, pack);
  part(new THREE.BoxGeometry(0.56, 0.06, 0.34), smooth('#5a3a26'), 0, 0.2, 0, pack);
  part(new THREE.BoxGeometry(0.56, 0.06, 0.34), smooth('#5a3a26'), 0, -0.2, 0, pack);
  const roll = part(new THREE.CapsuleGeometry(0.11, 0.5, 4, 12), smooth('#7fae8a'), 0, 0.47, 0, pack);
  roll.rotation.z = Math.PI / 2;
  part(S(0.14, 14, 10), smooth('#d8617a'), 0.12, 0.66, 0.02, pack, 1, 0.85, 1);
  const lampMat = glow(new THREE.MeshStandardMaterial({ color: '#ffe0a0', emissive: '#ffae47' }), 2.4, 0.25);
  part(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 5), wood, -0.3, 0.5, 0, pack).rotation.z = 0.5;
  const lamp = part(S(0.075, 12, 8), lampMat, -0.44, 0.6, 0, pack, 1, 1.2, 1);
  lamp.userData.noOutline = true;
  addOutline(root, 0.016);
  return { root, face };
}

export function makeBoat() {
  const g = new THREE.Group();
  const hullMat = smooth('#7a4f32');
  const trim = smooth('#c8402f');
  const deckMat = smooth('#b98d5e');
  const shape = new THREE.Shape();
  shape.moveTo(-3.3, 0.1);
  shape.quadraticCurveTo(0, -0.35, 3.3, 0.05);
  shape.quadraticCurveTo(4.5, 0.6, 5.0, 1.6);
  shape.lineTo(4.4, 1.45);
  shape.quadraticCurveTo(0, 1.05, -3.9, 1.5);
  shape.quadraticCurveTo(-3.75, 0.6, -3.3, 0.1);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.7, bevelEnabled: true, bevelThickness: 0.28, bevelSize: 0.22, bevelSegments: 4, curveSegments: 16 });
  geo.translate(0, -0.6, -0.85);
  mesh(geo, hullMat, 0, 0, 0, g);
  const stripe = new THREE.ExtrudeGeometry(shape, { depth: 1.7, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.25, bevelSegments: 3, curveSegments: 16 });
  stripe.translate(0, -0.6, -0.85);
  part(stripe, trim, 0, 0.62, 0, g, 1.0, 0.16, 1.0);
  part(new THREE.BoxGeometry(7.3, 0.1, 1.9), deckMat, 0.3, 0.6, 0, g);
  // Cabin with a barrel roof.
  part(new THREE.BoxGeometry(1.8, 0.9, 1.5), smooth('#efe3cc'), -2.0, 1.1, 0, g);
  const roofGeo = new THREE.CylinderGeometry(0.95, 0.95, 2.1, 20, 1, false, 0, Math.PI);
  roofGeo.rotateZ(Math.PI / 2);
  part(roofGeo, smooth('#3f6d5d'), -2.0, 1.5, 0, g, 1, 0.5, 0.9);
  const winMat = glow(new THREE.MeshStandardMaterial({ color: '#ffe3a0', emissive: '#ffb64d' }), 1.8, 0.1);
  for (const s of [-1, 1]) part(S(0.22, 14, 10), winMat, -2.0, 1.15, s * 0.76, g, 1, 1, 0.15);
  // Mast and junk sail.
  const mastMat = smooth('#4a3220');
  part(new THREE.CylinderGeometry(0.08, 0.11, 5.4, 10), mastMat, 0.4, 3.3, 0, g);
  const sailGeo = new THREE.PlaneGeometry(3.2, 3.8, 1, 10);
  const sp = sailGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) sp.setZ(i, Math.cos(sp.getX(i) * 0.9) * 0.3 + Math.sin(sp.getY(i) * 3.3) * 0.04);
  sailGeo.computeVertexNormals();
  const sail = mesh(sailGeo, new THREE.MeshStandardMaterial({ map: sailTexture(), side: THREE.DoubleSide, roughness: 0.95 }), 0.4, 3.75, 0, g);
  sail.rotation.y = Math.PI / 2 - 0.25;
  for (let i = 0; i < 5; i++) {
    const batten = part(new THREE.CylinderGeometry(0.03, 0.03, 3.3, 6), mastMat, 0, -1.9 + i * 0.95, 0.26, sail);
    batten.rotation.z = Math.PI / 2;
  }
  const flag = part(new THREE.ConeGeometry(0.2, 0.7, 3), trim, 0.75, 5.85, 0, g, 1, 1, 0.1);
  flag.rotation.z = -Math.PI / 2;
  // Cargo and bow lantern.
  const crate = smooth('#b08a5e');
  part(new THREE.BoxGeometry(0.62, 0.52, 0.62), crate, 1.7, 0.93, 0.3, g);
  part(new THREE.BoxGeometry(0.5, 0.42, 0.5), smooth('#96744c'), 2.35, 0.88, -0.3, g).rotation.y = 0.3;
  part(new THREE.CylinderGeometry(0.28, 0.24, 0.6, 14), smooth('#8a5a3a'), 1.5, 0.96, -0.42, g);
  part(S(0.26, 14, 10), smooth('#d8617a'), 2.9, 0.85, 0.25, g, 1, 0.8, 1);
  part(new THREE.CylinderGeometry(0.035, 0.035, 1.3, 6), mastMat, 4.35, 1.75, 0, g).rotation.z = -0.3;
  const lampMat = glow(new THREE.MeshStandardMaterial({ color: '#ffd27a', emissive: '#ffae47' }), 2.6, 0.25);
  part(S(0.2, 14, 10), lampMat, 4.6, 2.1, 0, g, 1, 1.25, 1).castShadow = false;
  return g;
}

// A wind-up helper from the human side. The gleaner carries a basket on its back; the cook (kind 'chef')
// wears a toque and a red apron and holds a tray out in front.
export function makeRobotModel(kind = 'gleaner') {
  const chef = kind === 'chef';
  const root = new THREE.Group();
  const shell = smooth('#eef0ea', { roughness: 0.35, metalness: 0.15 });
  const dark = smooth('#3d4250', { roughness: 0.5, metalness: 0.3 });
  const accent = smooth(chef ? '#d2452f' : '#e9813f');
  part(new THREE.CapsuleGeometry(0.3, 0.2, 6, 18), shell, 0, 0.58, 0, root, 1, 1, 0.92);
  part(new THREE.TorusGeometry(0.3, 0.03, 8, 22), accent, 0, 0.5, 0, root, 1, 0.92, 1).rotation.x = Math.PI / 2;
  part(S(0.27, 22, 16), shell, 0, 1.08, 0, root, 1.05, 0.82, 1);
  const visor = part(S(0.22, 20, 12), smooth('#1f2a38', { roughness: 0.15, metalness: 0.4 }), 0, 1.07, 0.09, root, 1.05, 0.62, 0.9);
  visor.userData.noOutline = true;
  const eyeMat = new THREE.MeshStandardMaterial({ color: '#9af4ff', emissive: '#3ad8ff', emissiveIntensity: 2 });
  for (const s of [-1, 1]) {
    const e = part(S(0.05, 12, 8), eyeMat, s * 0.09, 1.08, 0.275, root, 1, 1.25, 0.4);
    e.userData.noOutline = true;
    e.castShadow = false;
  }
  const tipMat = new THREE.MeshStandardMaterial({ color: chef ? '#d2452f' : '#e9813f', emissive: '#000000', emissiveIntensity: 2 });
  let tip;
  if (chef) {
    // Toque: a pleated band and a puffed crown, with the signal bulb pinned to the front of the band.
    const cloth = smooth('#fffaf2', { roughness: 0.9 });
    part(new THREE.CylinderGeometry(0.2, 0.19, 0.2, 18), cloth, 0, 1.36, 0, root);
    part(S(0.24, 18, 12), cloth, 0, 1.52, 0, root, 1, 0.62, 1);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      part(S(0.1, 10, 8), cloth, Math.cos(a) * 0.15, 1.53, Math.sin(a) * 0.15, root, 1, 0.75, 1).userData.noOutline = true;
    }
    tip = part(S(0.04, 10, 8), tipMat, 0, 1.34, 0.2, root);
    // Apron.
    part(S(0.27, 16, 10), accent, 0, 0.55, 0.1, root, 0.92, 0.9, 0.75);
  } else {
    part(new THREE.CylinderGeometry(0.014, 0.014, 0.26, 6), dark, 0, 1.4, 0, root);
    tip = part(S(0.055, 12, 8), tipMat, 0, 1.55, 0, root);
  }
  for (const s of [-1, 1]) {
    const tread = part(new THREE.CapsuleGeometry(0.11, 0.36, 4, 12), dark, s * 0.3, 0.13, 0, root, 0.75, 1, 1);
    tread.rotation.x = Math.PI / 2;
    for (const z of [-0.18, 0, 0.18]) part(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), accent, s * 0.385, 0.13, z, root).rotation.z = Math.PI / 2;
    const arm = part(new THREE.CapsuleGeometry(0.04, 0.2, 4, 8), dark, s * (chef ? 0.3 : 0.36), 0.62, 0.12, root);
    arm.rotation.x = chef ? -1.35 : -1.0;
    part(S(0.06, 10, 8), chef ? smooth('#fffaf2') : accent, s * (chef ? 0.3 : 0.36), chef ? 0.61 : 0.56, chef ? 0.3 : 0.27, root);
  }
  let basket = null;
  let tray = null;
  if (chef) {
    // The tray it carries dishes on; whatever is being served is parented to it.
    tray = new THREE.Group();
    tray.position.set(0, 0.68, 0.42);
    root.add(tray);
    const steel = smooth('#cfd6dc', { roughness: 0.25, metalness: 0.6 });
    part(new THREE.CylinderGeometry(0.21, 0.18, 0.025, 20), steel, 0, 0, 0, tray);
    part(new THREE.TorusGeometry(0.21, 0.012, 6, 22), steel, 0, 0.012, 0, tray).rotation.x = Math.PI / 2;
  } else {
    basket = part(new THREE.CylinderGeometry(0.2, 0.16, 0.26, 16, 1, true), new THREE.MeshStandardMaterial({ color: '#b98a4e', side: THREE.DoubleSide, roughness: 0.9 }), 0, 0.72, -0.38, root);
    part(new THREE.TorusGeometry(0.2, 0.02, 6, 16), smooth('#8f6534'), 0, 0.13, 0, basket).rotation.x = Math.PI / 2;
  }
  const key = part(new THREE.TorusGeometry(0.07, 0.02, 6, 14), accent, 0.33, 0.78, -0.12, root);
  key.rotation.y = Math.PI / 2;
  addOutline(root, 0.014);
  return { root, tip, basket, tray };
}

// ---------- night raiders: the sea's own rank and file ----------
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const whisker = (pts, r, mat, parent) => {
  const m = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, r, 6), mat, 0, 0, 0, parent);
  m.userData.noOutline = true;
  return m;
};

// Shell that still reads in the dark: a faint ember of its own colour, and a white flash when struck.
function shellMats(defs) {
  const mats = defs.map(([color, glowColor, opts]) => smooth(color, { roughness: 0.42, emissive: glowColor, emissiveIntensity: 0.32, ...opts }));
  const rest = mats.map((m) => m.emissive.clone());
  let lit = false;
  return {
    mats,
    flash(on) {
      if (on === lit) return;
      lit = on;
      mats.forEach((m, i) => {
        m.emissive.copy(on ? WHITE_HOT : rest[i]);
        m.emissiveIntensity = on ? 1.6 : 0.32;
      });
    },
  };
}
const WHITE_HOT = new THREE.Color('#ffffff');

function glareEye(parent, x, y, z, r, side) {
  const eyeMat = new THREE.MeshStandardMaterial({ color: '#fff3a8', emissive: '#ffc82e', emissiveIntensity: 2.6 });
  const e = part(S(r, 14, 10), eyeMat, x, y, z, parent);
  e.userData.noOutline = true;
  e.castShadow = false;
  const pupil = part(S(r * 0.45, 8, 6), new THREE.MeshBasicMaterial({ color: '#20101a' }), 0, -r * 0.05, r * 0.72, e);
  pupil.castShadow = false;
  // A slanted lid makes the scowl.
  const lid = part(new THREE.BoxGeometry(r * 2.5, r * 0.8, r * 1.6), new THREE.MeshBasicMaterial({ color: '#3a1410' }), -side * r * 0.1, r * 0.82, r * 0.35, e);
  lid.rotation.z = side * 0.5;
  lid.castShadow = false;
  return e;
}

function tridentHead(mat) {
  const g = new THREE.Group();
  part(new THREE.CylinderGeometry(0.02, 0.02, 0.36, 6), mat, 0, 0, 0, g).rotation.z = Math.PI / 2;
  for (const x of [-0.17, 0, 0.17]) part(new THREE.ConeGeometry(0.04, x ? 0.26 : 0.36, 8), mat, x, x ? 0.14 : 0.19, 0, g);
  return g;
}

// 虾兵: a shrimp soldier standing on its curled tail, spear in claw.
export function makeShrimpSoldier() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const shell = shellMats([['#e2533a', '#6a1608'], ['#f79a78', '#6a2410'], ['#ffe2c8', '#5a3020'], ['#38323a', '#18141c', { metalness: 0.5, roughness: 0.4 }]]);
  const [red, pale, belly, iron] = shell.mats;
  const gold = smooth('#f0c45a', { metalness: 0.55, roughness: 0.3, emissive: '#6a4a10', emissiveIntensity: 0.4 });
  // Tail fan up front, then the body arching back and up to the head.
  const spine = [[0.16, 0.34, 0.1], [0.2, 0.12, 0.14], [0.34, -0.05, 0.18], [0.54, -0.13, 0.21], [0.76, -0.11, 0.235], [0.98, -0.02, 0.25]];
  spine.forEach(([y, z, r], i) => {
    part(S(r, 16, 12), i % 2 ? pale : red, 0, y, z, body, 0.92, 0.82, 1);
    if (i > 1) part(S(r * 0.8, 12, 10), belly, 0, y - 0.02, z + r * 0.42, body, 0.8, 0.75, 0.7).userData.noOutline = true;
  });
  for (const a of [-0.55, 0, 0.55]) {
    const fin = part(new THREE.SphereGeometry(0.13, 12, 8), red, Math.sin(a) * 0.13, 0.15, 0.42 + Math.cos(a) * 0.08, body, 0.7, 0.22, 1.2);
    fin.rotation.y = a;
  }
  const head = new THREE.Group();
  head.position.set(0, 1.18, 0.1);
  body.add(head);
  part(S(0.25, 20, 14), red, 0, 0, 0, head, 0.95, 0.9, 1.15);
  const horn = part(new THREE.ConeGeometry(0.05, 0.42, 8), pale, 0, 0.12, 0.36, head);
  horn.rotation.x = 1.25;
  // Iron pot helmet with a gold crescent.
  part(new THREE.SphereGeometry(0.27, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.46), iron, 0, 0.03, -0.02, head, 1, 0.9, 1.1);
  part(new THREE.TorusGeometry(0.265, 0.025, 6, 22), gold, 0, 0.06, -0.02, head, 1, 1.1, 1).rotation.x = Math.PI / 2;
  const crest = part(new THREE.TorusGeometry(0.15, 0.028, 6, 16, Math.PI), gold, 0, 0.27, 0.1, head);
  crest.rotation.x = -0.2;
  crest.rotation.z = Math.PI;
  crest.position.y = 0.4;
  const eyes = [];
  for (const s of [-1, 1]) {
    part(new THREE.CylinderGeometry(0.022, 0.03, 0.14, 6), red, s * 0.13, -0.03, 0.24, head).rotation.x = 1.1;
    eyes.push(glareEye(head, s * 0.14, 0.0, 0.31, 0.075, s));
  }
  const feelers = [-1, 1].map((s) => {
    const f = new THREE.Group();
    f.position.set(s * 0.08, 0.02, 0.26);
    head.add(f);
    whisker([V3(0, 0, 0), V3(s * 0.16, 0.34, 0.14), V3(s * 0.3, 0.62, -0.2), V3(s * 0.36, 0.5, -0.62)], 0.014, pale, f);
    return f;
  });
  // Swimmerets rowing along the belly.
  const legs = [];
  for (let i = 0; i < 4; i++) {
    for (const s of [-1, 1]) {
      const l = new THREE.Group();
      l.position.set(s * 0.1, 0.4 + i * 0.16, 0.06 + i * 0.02);
      body.add(l);
      part(new THREE.CapsuleGeometry(0.022, 0.16, 3, 6), pale, 0, -0.02, 0.1, l).rotation.x = 1.25;
      legs.push(l);
    }
  }
  // Spear arm.
  const arm = new THREE.Group();
  arm.position.set(0.2, 0.92, 0.08);
  body.add(arm);
  part(new THREE.CapsuleGeometry(0.04, 0.2, 4, 8), red, 0.08, -0.04, 0.1, arm).rotation.set(1.2, 0, -0.5);
  part(S(0.07, 10, 8), pale, 0.16, -0.08, 0.22, arm);
  const spear = new THREE.Group();
  spear.position.set(0.16, -0.08, 0.22);
  spear.rotation.x = 0.22;
  arm.add(spear);
  part(new THREE.CylinderGeometry(0.02, 0.02, 1.7, 6), smooth('#7a5236'), 0, 0.25, 0, spear);
  const tip = tridentHead(gold);
  tip.position.y = 1.1;
  spear.add(tip);
  const off = part(new THREE.CapsuleGeometry(0.035, 0.16, 4, 8), red, -0.26, 0.86, 0.2, body);
  off.rotation.set(1.0, 0, 0.6);
  const carry = new THREE.Group();
  carry.position.set(0, 1.85, 0.05);
  root.add(carry);
  addOutline(root, 0.016);
  return {
    root, body, carry, flash: shell.flash,
    // t: seconds, k: 0..1 how hard it is moving, grab: rummaging through the loot
    pose(t, k, grab) {
      body.position.y = Math.abs(Math.sin(t * 7)) * 0.1 * k;
      body.rotation.x = 0.1 * k + (grab ? Math.sin(t * 22) * 0.1 : 0);
      body.rotation.z = Math.sin(t * 7) * 0.05 * k;
      legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 13 + i * 0.9) * 0.55));
      feelers.forEach((f, i) => (f.rotation.x = Math.sin(t * 3.1 + i * 2) * 0.16 - 0.1 * k));
      arm.rotation.x = grab ? -0.5 + Math.sin(t * 18) * 0.5 : Math.sin(t * 7) * 0.12 * k;
      head.rotation.y = Math.sin(t * 1.7) * 0.2;
    },
  };
}

// 蟹将: a crab general, broad as a door, one claw far too big.
export function makeCrabGeneral() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const shell = shellMats([['#b9382c', '#5a0f08'], ['#e8795a', '#6a2010'], ['#ffe6cc', '#5a3020'], ['#3c2f5a', '#1a1238', { metalness: 0.35, roughness: 0.4 }]]);
  const [red, pale, belly, lacquer] = shell.mats;
  const gold = smooth('#f0c45a', { metalness: 0.55, roughness: 0.3, emissive: '#6a4a10', emissiveIntensity: 0.4 });
  part(S(0.5, 24, 16), red, 0, 0.72, 0, body, 1.5, 0.62, 1.05);
  part(S(0.46, 20, 12), belly, 0, 0.62, 0.06, body, 1.4, 0.5, 1).userData.noOutline = true;
  // Lacquered back plate, like a breastplate worn the wrong way up.
  part(new THREE.SphereGeometry(0.5, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.36), lacquer, 0, 0.75, -0.04, body, 1.42, 0.62, 0.98);
  for (const x of [-0.56, -0.3, 0.3, 0.56]) {
    const spike = part(new THREE.ConeGeometry(0.06, 0.2, 8), pale, x, 0.9 - Math.abs(x) * 0.16, -0.3, body);
    spike.rotation.x = -0.7;
  }
  for (const x of [-0.42, -0.14, 0.14, 0.42]) part(S(0.035, 8, 6), gold, x, 0.97 - Math.abs(x) * 0.13, 0.2, body).userData.noOutline = true;
  // Crescent crest: every general needs one.
  const crest = part(new THREE.TorusGeometry(0.26, 0.04, 8, 20, Math.PI), gold, 0, 1.13, 0.1, body);
  crest.rotation.z = Math.PI;
  crest.position.y = 1.36;
  part(S(0.06, 10, 8), gold, 0, 1.1, 0.1, body);
  const eyes = [];
  const stalks = [-1, 1].map((s) => {
    const st = new THREE.Group();
    st.position.set(s * 0.2, 0.9, 0.38);
    body.add(st);
    part(new THREE.CylinderGeometry(0.03, 0.04, 0.24, 8), red, 0, 0.1, 0, st);
    eyes.push(glareEye(st, 0, 0.26, 0.02, 0.095, s));
    return st;
  });
  const mouth = part(S(0.09, 12, 8), new THREE.MeshBasicMaterial({ color: '#2a0c0a' }), 0, 0.62, 0.5, body, 1.5, 0.4, 0.4);
  mouth.castShadow = false;
  mouth.userData.noOutline = true;
  // Claws: shoulder -> forearm -> pincer whose lower jaw snaps.
  const claws = [];
  for (const s of [-1, 1]) {
    const big = s > 0 ? 1.35 : 0.95;
    const sh = new THREE.Group();
    sh.position.set(s * 0.68, 0.72, 0.22);
    body.add(sh);
    part(new THREE.CapsuleGeometry(0.075, 0.26, 4, 10), red, s * 0.12, 0.08, 0.1, sh).rotation.set(0.9, 0, -s * 0.9);
    part(S(0.09, 10, 8), pale, s * 0.24, 0.2, 0.2, sh);
    const hand = new THREE.Group();
    hand.position.set(s * 0.26, 0.26, 0.3);
    hand.scale.setScalar(big);
    sh.add(hand);
    part(S(0.2, 16, 12), red, 0, 0.06, 0.08, hand, 0.8, 1, 1.15);
    const upper = part(new THREE.ConeGeometry(0.11, 0.36, 10), pale, 0, 0.2, 0.34, hand, 0.8, 1, 1);
    upper.rotation.x = 1.25;
    const jaw = new THREE.Group();
    jaw.position.set(0, -0.02, 0.2);
    hand.add(jaw);
    part(new THREE.ConeGeometry(0.08, 0.3, 10), pale, 0, 0, 0.14, jaw, 0.8, 1, 1).rotation.x = 1.75;
    claws.push({ sh, jaw, s });
  }
  // Six walking legs.
  const legs = [];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const l = new THREE.Group();
      l.position.set(s * (0.58 + i * 0.04), 0.6, -0.2 + i * 0.2);
      l.rotation.y = s * (i - 1) * -0.45;
      body.add(l);
      part(new THREE.CapsuleGeometry(0.05, 0.3, 4, 8), red, s * 0.18, 0.06, 0, l).rotation.z = s * -1.0;
      part(new THREE.CapsuleGeometry(0.038, 0.4, 4, 8), pale, s * 0.42, -0.2, 0, l).rotation.z = s * 0.35;
      legs.push({ l, s, i });
    }
  }
  const carry = new THREE.Group();
  carry.position.set(0, 1.75, 0.1);
  root.add(carry);
  root.scale.setScalar(1.12);
  addOutline(root, 0.016);
  return {
    root, body, carry, flash: shell.flash,
    pose(t, k, grab) {
      body.position.y = Math.abs(Math.sin(t * 9)) * 0.06 * k;
      body.rotation.z = Math.sin(t * 9) * 0.07 * k + (grab ? Math.sin(t * 24) * 0.06 : 0);
      legs.forEach(({ l, s, i }) => (l.rotation.z = s * Math.sin(t * 11 + i * 2.1 + (s > 0 ? 0 : Math.PI)) * 0.3 * (0.3 + k)));
      claws.forEach(({ sh, jaw, s }, i) => {
        jaw.rotation.x = 0.25 + Math.max(0, Math.sin(t * (grab ? 16 : 4) + i * 1.7)) * 0.5;
        sh.rotation.z = s * (0.1 + Math.sin(t * 2.3 + i) * 0.12) + (grab ? s * 0.25 : 0);
        sh.rotation.x = grab ? -0.5 + Math.sin(t * 12 + i) * 0.3 : 0;
      });
      stalks.forEach((st, i) => (st.rotation.z = Math.sin(t * 2.2 + i * 1.4) * 0.14));
    },
  };
}

export function makeRaiderModel(kind = 'shrimp') {
  return kind === 'crab' ? makeCrabGeneral() : makeShrimpSoldier();
}
