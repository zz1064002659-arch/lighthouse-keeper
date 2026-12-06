import * as THREE from 'three';
import { mesh, smooth, addOutline, lathe } from '../util.js';
import { glow } from '../world/props.js';

const S = (r, w = 24, h = 16) => new THREE.SphereGeometry(r, w, h);
const UP = new THREE.Vector3(0, 1, 0);

function part(geo, mat, x, y, z, parent, sx = 1, sy = 1, sz = 1) {
  const m = mesh(geo, mat, x, y, z, parent);
  m.scale.set(sx, sy, sz);
  return m;
}

const EYE = smooth('#2a1c1c', { roughness: 0.15 });
const WHITE = new THREE.MeshBasicMaterial({ color: '#ffffff' });
const SCLERA = smooth('#fffaf2', { roughness: 0.4 });
const BLUSH = new THREE.MeshBasicMaterial({ color: '#ff8fa6', transparent: true, opacity: 0.55, depthWrite: false });
const MOUTH = smooth('#7a2a3a');

// Big glossy eyes, blush and a mouth that can open. Returns handles for blinking and chewing.
export function addFace(parent, {
  y = 0, z = 0.4, spread = 0.13, eye = 0.055, blush = true, mouthY = -0.085, scale = 1, sclera = false, tilt = 0, R = null,
} = {}) {
  const g = new THREE.Group();
  g.position.set(0, y, z);
  g.scale.setScalar(scale);
  parent.add(g);
  // Wrap features around a head of radius R so nothing floats off the cheeks.
  const rad = R ?? Math.max(z, 0.2) * 1.08;
  const wrap = (o, x) => {
    const k = Math.max(-0.9, Math.min(0.9, x / rad));
    o.position.z += rad * (Math.sqrt(1 - k * k) - 1);
    o.rotation.y = Math.asin(k);
    return o;
  };
  const eyes = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Group();
    e.position.set(s * spread, 0, 0);
    e.rotation.z = -s * tilt;
    wrap(e, s * spread);
    g.add(e);
    if (sclera) part(S(eye * 1.55, 16, 12), SCLERA, 0, 0, -eye * 0.5, e, 1, 1.1, 0.6);
    part(S(eye * 1.15, 16, 12), EYE, 0, 0, 0, e, 1, 1.28, 0.55);
    part(S(eye * 0.42, 10, 8), WHITE, eye * 0.3, eye * 0.55, eye * 0.52, e);
    part(S(eye * 0.2, 8, 6), WHITE, -eye * 0.38, -eye * 0.5, eye * 0.55, e);
    e.userData.sy = 1;
    eyes.push(e);
    if (blush) {
      const bx = s * (spread + eye * 1.9);
      wrap(part(new THREE.CircleGeometry(eye * 1.1, 14), BLUSH, bx, -eye * 1.5, eye * 0.25, g, 1.25, 0.7, 1), bx);
    }
  }
  const mouth = part(S(eye * 0.62, 12, 8), MOUTH, 0, mouthY, eye * 0.1, g, 1.25, 0.42, 0.45);
  g.traverse((o) => {
    o.userData.noOutline = true;
    o.castShadow = false;
  });
  return { mouth, eyes, group: g };
}

function chain(parent, count, radius, len, mat, x, y, z) {
  const root = new THREE.Group();
  root.position.set(x, y, z);
  parent.add(root);
  const segs = [];
  let p = root;
  for (let j = 0; j < count; j++) {
    const s = new THREE.Group();
    s.position.y = j === 0 ? 0 : -len;
    p.add(s);
    const r = radius * (1 - (j / (count + 0.5)) * 0.85);
    mesh(new THREE.CapsuleGeometry(r, len * 0.75, 4, 10), mat, 0, -len / 2, 0, s);
    segs.push(s);
    p = s;
  }
  return { root, segs };
}

function fin(mat, w, h, parent, x, y, z) {
  const p = new THREE.Group();
  p.position.set(x, y, z);
  parent.add(p);
  part(S(0.5, 16, 10), mat, w * 0.45, 0, 0, p, w, h, 0.09);
  return p;
}

const glowMat = (color, emissive, night, day, extra = {}) => {
  const m = new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: day, roughness: 0.4, ...extra });
  glow(m, night, day);
  return m;
};

// ------------------------------------------------------------------ small yokai

function jelly() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = glowMat('#b7e3ff', '#5fb8ff', 1.0, 0.3, { transparent: true, opacity: 0.82, side: THREE.DoubleSide, roughness: 0.2 });
  const pale = glowMat('#eefaff', '#a6e4ff', 1.6, 0.6, { transparent: true, opacity: 0.9 });
  const pts = [[0.001, 0.46], [0.16, 0.45], [0.31, 0.39], [0.43, 0.27], [0.5, 0.12], [0.52, 0.0], [0.5, -0.07], [0.45, -0.1], [0.4, -0.06]]
    .map(([x, y]) => new THREE.Vector2(x, y));
  const bell = mesh(lathe(new THREE.SplineCurve(pts).getPoints(24), 36), skin, 0, 0, 0, body);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    part(S(0.085, 12, 8), pale, Math.cos(a) * 0.47, -0.08, Math.sin(a) * 0.47, bell, 1, 0.75, 1).castShadow = false;
  }
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26 + 0.4;
    part(S(0.05, 10, 8), pale, Math.cos(a) * 0.22, 0.4 - (i % 2) * 0.03, Math.sin(a) * 0.22 - 0.05, bell, 1, 0.4, 1).castShadow = false;
  }
  part(S(0.2), pale, 0, 0.14, 0, body).castShadow = false;
  const face = addFace(body, { y: 0.16, z: 0.46, spread: 0.15, eye: 0.062 });
  const arms = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.6;
    arms.push(chain(body, 4, 0.065, 0.16, pale, Math.cos(a) * 0.13, -0.02, Math.sin(a) * 0.13));
  }
  const tents = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    tents.push(chain(body, 5, 0.028, 0.15, skin, Math.cos(a) * 0.38, -0.08, Math.sin(a) * 0.38));
  }
  return {
    root, body, face, hover: 0.22,
    update(t) {
      const p = 1 + Math.sin(t * 3) * 0.07;
      bell.scale.set(p, 1 / p, p);
      arms.forEach((c, i) => c.segs.forEach((s, j) => {
        s.rotation.x = Math.sin(t * 2.4 + i * 1.7 + j * 0.8) * 0.22;
        s.rotation.z = Math.cos(t * 2 + i + j * 0.6) * 0.2;
      }));
      tents.forEach((c, i) => c.segs.forEach((s, j) => {
        s.rotation.x = Math.sin(t * 3 + i + j * 0.7) * 0.3 + Math.sin(i * 0.785) * 0.12 * (j === 0 ? 1 : 0);
        s.rotation.z = Math.cos(t * 2.4 + i * 1.3 + j) * 0.24;
      }));
    },
  };
}

function puffer() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = smooth('#f4cf63');
  const belly = smooth('#fff5d8');
  const dark = smooth('#c98f35');
  const finMat = smooth('#f5a94e');
  const ball = part(S(0.46, 28, 20), skin, 0, 0, 0, body);
  part(S(0.43, 24, 16), belly, 0, -0.1, 0.07, ball, 1, 0.82, 1);
  for (let i = 0; i < 22; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 22);
    const th = Math.PI * (1 + Math.sqrt(5)) * i;
    const n = new THREE.Vector3(Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th));
    if (n.z > 0.45) continue;
    const s = mesh(new THREE.ConeGeometry(0.045, 0.15, 10), n.y < -0.2 ? belly : dark, n.x * 0.47, n.y * 0.47, n.z * 0.47, ball);
    s.quaternion.setFromUnitVectors(UP, n);
  }
  for (let i = 0; i < 6; i++) {
    part(S(0.05, 10, 8), dark, Math.cos(i * 1.9) * 0.26, 0.36 - (i % 3) * 0.05, -0.12 + Math.sin(i * 1.9) * 0.16, ball, 1, 0.35, 1).castShadow = false;
  }
  const dorsal = fin(finMat, 0.3, 0.42, body, 0, 0.42, -0.12);
  dorsal.rotation.set(0, Math.PI / 2, 0.5);
  const fins = [-1, 1].map((s) => {
    const p = fin(finMat, 0.34, 0.38, body, s * 0.42, -0.02, 0.06);
    p.rotation.y = s > 0 ? 0 : Math.PI;
    p.userData.base = p.rotation.y;
    return p;
  });
  const tail = new THREE.Group();
  tail.position.set(0, 0, -0.44);
  body.add(tail);
  for (const s of [-1, 1]) {
    const lobe = fin(finMat, 0.36, 0.3, tail, 0, s * 0.05, 0);
    lobe.rotation.set(0, Math.PI / 2, s * 0.5);
  }
  const face = addFace(body, { y: 0.08, z: 0.43, spread: 0.17, eye: 0.062, sclera: true, mouthY: -0.13 });
  const lips = smooth('#f59a9a');
  for (const s of [-1, 1]) part(S(0.035, 10, 8), lips, 0, -0.13 + s * 0.028, 0.02, face.group, 1.5, 0.7, 0.8).userData.noOutline = true;
  return {
    root, body, face, hover: 0.18,
    update(t, ctx) {
      fins.forEach((f, i) => (f.rotation.y = f.userData.base + Math.sin(t * 12 + i * 3) * 0.55));
      tail.rotation.y = Math.sin(t * 8) * 0.45;
      const puff = ctx.eating ? 1.14 + Math.sin(t * 10) * 0.04 : 1 + Math.sin(t * 2) * 0.03;
      ball.scale.setScalar(puff);
    },
  };
}

function hermit() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const shellA = smooth('#f6b3c6');
  const shellB = smooth('#fff0e2');
  const red = smooth('#ec6a4c');
  const redDark = smooth('#c94a34');
  const shell = new THREE.Group();
  shell.position.set(0, 0.16, -0.14);
  shell.rotation.x = -0.35;
  body.add(shell);
  for (let i = 0; i < 6; i++) {
    const r = 0.37 * 0.78 ** i;
    const a = i * 1.15;
    part(S(r, 20, 14), i % 2 ? shellB : shellA, Math.cos(a) * 0.05 * i, 0.03 + i * 0.125, Math.sin(a) * 0.05 * i, shell, 1, 0.8, 1);
  }
  const lip = mesh(new THREE.TorusGeometry(0.27, 0.05, 10, 24), shellB, 0, -0.04, 0.24, shell);
  lip.rotation.x = 0.5;
  part(S(0.25), red, 0, -0.06, 0.24, body, 1.1, 0.85, 1);
  const stalks = [-1, 1].map((s) => {
    const p = new THREE.Group();
    p.position.set(s * 0.1, 0.08, 0.38);
    body.add(p);
    mesh(new THREE.CapsuleGeometry(0.028, 0.16, 4, 8), red, 0, 0.1, 0, p);
    part(S(0.075, 14, 10), SCLERA, 0, 0.25, 0.01, p);
    const pupil = part(S(0.045, 12, 8), EYE, 0, 0.25, 0.05, p, 1, 1.15, 0.6);
    const hi = part(S(0.018, 8, 6), WHITE, 0.018, 0.275, 0.085, p);
    pupil.userData.noOutline = hi.userData.noOutline = true;
    return p;
  });
  const claws = [-1, 1].map((s) => {
    const c = new THREE.Group();
    c.position.set(s * 0.3, -0.12, 0.34);
    body.add(c);
    part(S(0.1, 14, 10), red, 0, 0, 0, c, 1, 0.85, 1.2);
    const up = mesh(new THREE.ConeGeometry(0.06, 0.2, 10), redDark, 0, 0.04, 0.14, c);
    up.rotation.x = 1.25;
    const down = mesh(new THREE.ConeGeometry(0.045, 0.16, 10), redDark, 0, -0.04, 0.12, c);
    down.rotation.x = 1.8;
    c.userData.up = up;
    return c;
  });
  for (let i = 0; i < 4; i++) {
    const s = i < 2 ? -1 : 1;
    const leg = mesh(new THREE.CapsuleGeometry(0.03, 0.14, 4, 8), redDark, s * (0.2 + (i % 2) * 0.07), -0.22, 0.2 - (i % 2) * 0.14, body);
    leg.rotation.z = s * 0.6;
  }
  const gem = mesh(new THREE.OctahedronGeometry(0.13, 0), glowMat('#ffe28a', '#ffc94a', 2.2, 1.2, { roughness: 0.2, flatShading: true }), 0, 0.98, -0.34, body);
  gem.userData.noOutline = true;
  const mouth = part(S(0.035, 10, 8), MOUTH, 0, -0.04, 0.49, body, 1.3, 0.5, 0.5);
  mouth.userData.noOutline = true;
  part(new THREE.CircleGeometry(0.04, 12), BLUSH, -0.13, -0.02, 0.47, body).userData.noOutline = true;
  part(new THREE.CircleGeometry(0.04, 12), BLUSH, 0.13, -0.02, 0.47, body).userData.noOutline = true;
  return {
    root, body, face: { mouth, eyes: [] }, hover: 0.12, gem,
    update(t) {
      stalks.forEach((p, i) => (p.rotation.z = Math.sin(t * 3 + i * 2) * 0.2));
      claws.forEach((c, i) => {
        c.rotation.x = Math.sin(t * 5 + i) * 0.25;
        c.userData.up.rotation.x = 1.1 + Math.abs(Math.sin(t * 4 + i * 2)) * 0.35;
      });
      gem.rotation.y = t * 2;
      gem.position.y = 0.98 + Math.sin(t * 3) * 0.05;
    },
  };
}

function seahorse() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const mat = glowMat('#73dccb', '#3fbfa8', 0.8, 0.22, { roughness: 0.5 });
  const bellyMat = smooth('#e9fff4');
  const pts = [
    [0, 0.34, 0], [0, 0.18, 0.07], [0, 0.0, 0.03], [0, -0.16, -0.07], [0, -0.32, -0.03],
    [0, -0.42, 0.09], [0, -0.54, 0.12], [0, -0.62, 0.03], [0, -0.55, -0.05],
  ].map((p) => new THREE.Vector3(...p));
  const curve = new THREE.CatmullRomCurve3(pts);
  const RAD = 12;
  const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.1, RAD, false);
  const pos = tubeGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const t = Math.floor(i / (RAD + 1)) / 48;
    const k = 1.3 - t * 0.95;
    const c = curve.getPointAt(Math.min(t, 1));
    pos.setX(i, c.x + (pos.getX(i) - c.x) * k);
    pos.setZ(i, c.z + (pos.getZ(i) - c.z) * k);
  }
  tubeGeo.computeVertexNormals();
  mesh(tubeGeo, mat, 0, 0, 0, body);
  for (let i = 0; i < 4; i++) {
    const p = curve.getPointAt(0.1 + i * 0.1);
    part(S(0.075 - i * 0.008, 12, 8), bellyMat, 0, p.y, p.z + 0.075 - i * 0.004, body, 1, 0.55, 0.6);
  }
  const head = new THREE.Group();
  head.position.set(0, 0.44, 0.04);
  body.add(head);
  part(S(0.19, 20, 14), mat, 0, 0, 0, head, 1, 1, 1.05);
  const snout = mesh(new THREE.CylinderGeometry(0.04, 0.065, 0.2, 14), mat, 0, -0.04, 0.24, head);
  snout.rotation.x = Math.PI / 2 + 0.25;
  mesh(new THREE.TorusGeometry(0.042, 0.014, 8, 14), bellyMat, 0, -0.065, 0.335, head).rotation.x = 0.25;
  const finMat = glowMat('#fff2a8', '#ffe07a', 0.8, 0.35, { transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  const dorsal = mesh(new THREE.CircleGeometry(0.17, 12, 0, Math.PI), finMat, 0, 0.08, -0.11, body);
  dorsal.rotation.set(0, Math.PI / 2, -0.3);
  const cheeks = [-1, 1].map((s) => {
    const f = mesh(new THREE.CircleGeometry(0.08, 10), finMat, s * 0.17, -0.02, -0.04, head);
    f.rotation.y = s * 1.1;
    return f;
  });
  const gold = smooth('#ffd86a', { metalness: 0.3, roughness: 0.35 });
  const crown = new THREE.Group();
  crown.position.set(0, 0.19, -0.02);
  head.add(crown);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    mesh(new THREE.ConeGeometry(0.028, 0.1, 8), gold, Math.cos(a) * 0.055, 0.03, Math.sin(a) * 0.055, crown);
  }
  mesh(new THREE.TorusGeometry(0.06, 0.016, 8, 16), gold, 0, -0.01, 0, crown).rotation.x = Math.PI / 2;
  const ribbon = smooth('#ef6f7f');
  part(S(0.05, 10, 8), ribbon, 0, 0.26, 0.13, body);
  for (const s of [-1, 1]) part(S(0.07, 12, 8), ribbon, s * 0.08, 0.27, 0.12, body, 1, 0.7, 0.4).rotation.z = s * 0.4;
  const face = addFace(head, { y: 0.03, z: 0.165, spread: 0.105, eye: 0.05, mouthY: -0.5 });
  face.mouth.position.set(0, -0.095, 0.2);
  face.mouth.scale.set(0.7, 0.3, 0.4);
  return {
    root, body, face, hover: 0.6,
    update(t) {
      dorsal.rotation.z = -0.3 + Math.sin(t * 14) * 0.22;
      cheeks.forEach((f, i) => (f.rotation.y = (i ? 1 : -1) * (1.1 + Math.sin(t * 10) * 0.3)));
      body.rotation.x = Math.sin(t * 1.5) * 0.07;
      crown.rotation.y = t * 0.8;
      head.rotation.z = Math.sin(t * 1.1) * 0.08;
    },
  };
}

function octo() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = smooth('#ee8f70');
  const under = smooth('#ffd9c4');
  const head = part(S(0.41, 28, 20), skin, 0, 0.2, -0.02, body, 1, 1.12, 1.02);
  part(S(0.3, 20, 14), skin, 0, -0.08, 0, body, 1.15, 0.6, 1.1);
  const tents = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.39;
    const c = chain(body, 5, 0.075, 0.12, skin, Math.cos(a) * 0.24, -0.14, Math.sin(a) * 0.24);
    c.root.rotation.set(Math.sin(a) * 1.0, 0, -Math.cos(a) * 1.0);
    c.segs.forEach((s, j) => {
      if (j > 0 && j < 4) part(S(0.022, 8, 6), under, 0, -0.06, 0, s, 1, 1, 1).position.add(new THREE.Vector3(-Math.cos(a) * 0.05, 0, -Math.sin(a) * 0.05));
    });
    c.a = a;
    tents.push(c);
  }
  const straw = smooth('#e2c078');
  const hatPts = [[0.001, 0.2], [0.1, 0.165], [0.3, 0.07], [0.5, -0.02], [0.52, -0.045], [0.48, -0.04], [0.28, 0.03], [0.001, 0.1]].map(([x, y]) => new THREE.Vector2(x, y));
  const hat = mesh(lathe(hatPts, 32), straw, 0, 0.68, -0.02, body);
  hat.rotation.z = 0.12;
  for (const r of [0.2, 0.36]) mesh(new THREE.TorusGeometry(r, 0.008, 6, 28), smooth('#b8934c'), 0, 0.145 - r * 0.36, 0, hat).rotation.x = Math.PI / 2;
  part(S(0.03, 8, 6), smooth('#c8402f'), 0, 0.21, 0, hat);
  const beadMat = smooth('#7a3b2b', { roughness: 0.35 });
  const beads = new THREE.Group();
  beads.position.set(0, -0.04, 0.03);
  beads.rotation.x = 0.28;
  body.add(beads);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    part(S(i === 4 ? 0.058 : 0.04, 10, 8), i === 4 ? smooth('#d9a441') : beadMat, Math.cos(a) * 0.36, 0, Math.sin(a) * 0.36, beads);
  }
  const face = addFace(body, { y: 0.17, z: 0.385, spread: 0.15, eye: 0.065 });
  return {
    root, body, face, hover: 0.36,
    update(t) {
      tents.forEach((c, i) => c.segs.forEach((s, j) => {
        s.rotation.x = Math.sin(t * 2.5 + i * 1.1 + j * 0.8) * 0.3 - Math.sin(c.a) * 0.28 * (j > 1 ? 1 : 0);
        s.rotation.z = Math.cos(c.a) * 0.28 * (j > 1 ? 1 : 0);
      }));
      hat.rotation.y = Math.sin(t) * 0.2;
      head.scale.y = 1.12 + Math.sin(t * 2.2) * 0.02;
    },
  };
}

function angler() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = smooth('#44579a', { roughness: 0.5 });
  const belly = smooth('#8a9cd2');
  const finMat = smooth('#6276bd');
  part(S(0.45, 28, 20), skin, 0, 0, 0, body, 1, 0.94, 1.06);
  part(S(0.4, 24, 16), belly, 0, -0.1, 0.06, body, 0.98, 0.78, 1.02);
  const jaw = part(new THREE.SphereGeometry(0.3, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), belly, 0, -0.1, 0.24, body, 1.05, 0.8, 0.95);
  const mouth = part(S(0.2, 20, 12), smooth('#2a1830'), 0, -0.09, 0.37, body, 1.15, 0.35, 0.5);
  mouth.userData.noOutline = true;
  const tooth = smooth('#fffdf2');
  for (let i = 0; i < 6; i++) {
    const x = -0.17 + i * 0.068;
    const t = mesh(new THREE.ConeGeometry(0.026, 0.085, 10), tooth, x, -0.115, 0.5 - Math.abs(x) * 0.45, body);
    t.userData.noOutline = true;
    t.rotation.x = -0.15;
  }
  const stalkCurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0.38, 0.05), new THREE.Vector3(0, 0.92, 0.18), new THREE.Vector3(0, 0.66, 0.66));
  mesh(new THREE.TubeGeometry(stalkCurve, 20, 0.024, 10), skin, 0, 0, 0, body);
  const bulbMat = glowMat('#fff3b0', '#ffd86a', 3.2, 1.3);
  const bulb = part(S(0.095, 16, 12), bulbMat, 0, 0.63, 0.68, body);
  bulb.castShadow = false;
  bulb.userData.noOutline = true;
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTexture(), color: '#ffd98a', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.setScalar(0.7);
  bulb.add(halo);
  for (let i = 0; i < 3; i++) {
    const sp = mesh(new THREE.ConeGeometry(0.04, 0.2 - i * 0.03, 10), finMat, 0, 0.4 - i * 0.06, -0.14 - i * 0.14, body);
    sp.rotation.x = -0.5 - i * 0.25;
  }
  const fins = [-1, 1].map((s) => {
    const p = fin(finMat, 0.34, 0.36, body, s * 0.42, -0.04, 0);
    p.rotation.y = s > 0 ? 0 : Math.PI;
    p.userData.base = p.rotation.y;
    return p;
  });
  const tail = new THREE.Group();
  tail.position.set(0, 0, -0.44);
  body.add(tail);
  for (const s of [-1, 1]) fin(finMat, 0.4, 0.3, tail, 0, s * 0.06, 0).rotation.set(0, Math.PI / 2, s * 0.55);
  const face = addFace(body, { y: 0.17, z: 0.4, spread: 0.19, eye: 0.06, blush: false, sclera: true, mouthY: -0.5 });
  face.mouth.visible = false;
  face.mouth = mouth;
  return {
    root, body, face, hover: 0.22,
    update(t, ctx) {
      bulb.position.y = 0.63 + Math.sin(t * 3) * 0.03;
      halo.material.opacity = 0.4 + Math.sin(t * 4) * 0.12;
      fins.forEach((f, i) => (f.rotation.y = f.userData.base + Math.sin(t * 9 + i * 3) * 0.5));
      tail.rotation.y = Math.sin(t * 5) * 0.4;
      jaw.position.y = -0.1 - (ctx.eating ? Math.abs(Math.sin(t * 11)) * 0.06 : 0);
    },
  };
}

let haloTex = null;
function haloTexture() {
  if (haloTex) return haloTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.45)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  haloTex = new THREE.CanvasTexture(c);
  return haloTex;
}

function seabunny() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const fur = smooth('#fdf9f2', { roughness: 1 });
  const black = smooth('#2a2626');
  const b = mesh(new THREE.CapsuleGeometry(0.31, 0.34, 8, 20), fur, 0, 0, 0, body);
  b.rotation.x = Math.PI / 2;
  b.scale.set(1.02, 1, 0.9);
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4;
    const zz = -0.36 + (i / 26) * 0.66;
    const up = 0.35 + 0.65 * Math.abs(Math.sin(i * 1.7));
    const px = Math.cos(a) * 0.29 * Math.sqrt(1 - up * up * 0.6);
    part(S(0.055, 10, 8), fur, px, 0.05 + up * 0.2, zz, body, 1, 0.8, 1).userData.noOutline = true;
    if (i % 2 === 0) {
      const d = part(S(0.026, 8, 6), black, px * 1.03, 0.09 + up * 0.22, zz + 0.03, body);
      d.userData.noOutline = true;
      d.castShadow = false;
    }
  }
  const ears = [-1, 1].map((s) => {
    const p = new THREE.Group();
    p.position.set(s * 0.12, 0.24, 0.27);
    body.add(p);
    mesh(new THREE.CapsuleGeometry(0.052, 0.17, 4, 10), fur, 0, 0.11, 0, p);
    part(S(0.057, 12, 8), black, 0, 0.235, 0, p, 1, 0.9, 1);
    return p;
  });
  const gillMat = smooth('#f7a348');
  const gills = new THREE.Group();
  gills.position.set(0, 0.27, -0.32);
  body.add(gills);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const gp = mesh(new THREE.ConeGeometry(0.032, 0.15, 10), gillMat, Math.cos(a) * 0.06, 0.05, Math.sin(a) * 0.06, gills);
    gp.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
  }
  part(S(0.07, 10, 8), fur, 0, 0.02, -0.5, body);
  const face = addFace(body, { y: 0.03, z: 0.52, spread: 0.12, eye: 0.052 });
  return {
    root, body, face, hover: 0.26,
    update(t) {
      ears.forEach((p, i) => (p.rotation.z = (i ? -1 : 1) * (0.2 + Math.sin(t * 2.5 + i) * 0.14)));
      gills.rotation.y = Math.sin(t * 1.5) * 0.3;
      body.scale.set(1 + Math.sin(t * 2) * 0.03, 1 - Math.sin(t * 2) * 0.03, 1);
    },
  };
}

// ------------------------------------------------------------------ great yokai

function whale() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = smooth('#f6f2ea', { roughness: 0.55 });
  const under = smooth('#e2dccf');
  const markMat = smooth('#c8402f');
  part(S(1, 40, 28), skin, 0, 0, 0, body, 1.15, 0.92, 1.9);
  part(S(0.62, 28, 20), skin, 0, 0.3, 1.25, body, 1.05, 0.8, 1);
  part(S(0.9, 32, 20), under, 0, -0.26, 0.25, body, 1.02, 0.66, 1.7);
  for (let i = 0; i < 5; i++) {
    const gr = mesh(new THREE.TorusGeometry(0.5 + i * 0.07, 0.012, 6, 30, Math.PI * 0.7), smooth('#cfc8ba'), 0, -0.32, 0.9 - i * 0.24, body);
    gr.rotation.set(0, 0, Math.PI * 1.15);
    gr.userData.noOutline = true;
  }
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.1, -1.6);
  body.add(tailPivot);
  mesh(new THREE.CylinderGeometry(0.2, 0.55, 1.2, 20), skin, 0, 0, -0.45, tailPivot).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) {
    const lobe = part(S(0.5, 24, 14), skin, s * 0.44, 0, -1.12, tailPivot, 1, 0.1, 0.52);
    lobe.rotation.y = s * 0.4;
  }
  const fins = [-1, 1].map((s) => {
    const f = part(S(0.45, 22, 14), skin, s * 1.15, -0.38, 0.55, body, 1, 0.12, 0.5);
    f.rotation.z = s * 0.4;
    return f;
  });
  // Sacred rope: marks it as a spirit of the sea.
  const rope = mesh(new THREE.TorusGeometry(1.0, 0.06, 10, 40), smooth('#e8d9a8'), 0, 0.02, 0.62, body);
  rope.scale.set(1.12, 0.94, 1);
  const paper = new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 0.9 });
  const shide = [];
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (0.2 + i * 0.15);
    const p = new THREE.Group();
    p.position.set(Math.cos(a) * 1.13, Math.sin(a) * 0.95 + 0.02, 0.66);
    body.add(p);
    for (let k = 0; k < 3; k++) mesh(new THREE.PlaneGeometry(0.11, 0.13), paper, (k % 2) * 0.05 - 0.025, -0.07 - k * 0.12, 0, p).castShadow = false;
    shide.push(p);
  }
  const mask = new THREE.Group();
  mask.position.set(0, 0.2, 1.72);
  body.add(mask);
  const face = addFace(mask, { y: 0.0, z: 0.02, spread: 0.42, eye: 0.085, mouthY: -0.26, tilt: 0.1, R: 0.64 });
  face.mouth.scale.set(2.2, 0.35, 0.45);
  for (const s of [-1, 1]) {
    const m = part(S(0.09, 12, 8), markMat, s * 0.4, 0.2, -0.07, mask, 1.5, 0.35, 0.35);
    m.rotation.set(0, s * 0.4, s * 0.25);
    m.userData.noOutline = true;
  }
  const brow = part(S(0.11, 14, 10), markMat, 0, 0.28, 0.06, mask, 1, 1.5, 0.3);
  brow.userData.noOutline = true;
  part(S(0.05, 10, 8), markMat, 0, 0.47, 0.01, mask, 1, 1, 0.3).userData.noOutline = true;
  const orbMat = glowMat('#fff6dc', '#ffe2a0', 2, 0.6, { transparent: true, opacity: 0.8 });
  const orbs = [];
  for (let i = 0; i < 6; i++) {
    const o = part(S(0.11, 12, 8), orbMat, 0, 0, 0, root);
    o.castShadow = false;
    orbs.push(o);
  }
  root.scale.setScalar(1.25);
  return {
    root, body, face, hover: 0, big: true,
    update(t) {
      tailPivot.rotation.x = Math.sin(t * 1.4) * 0.25;
      fins.forEach((f, i) => (f.rotation.x = Math.sin(t * 1.4 + i) * 0.2));
      body.rotation.z = Math.sin(t * 0.7) * 0.05;
      shide.forEach((p, i) => (p.rotation.x = Math.sin(t * 2 + i) * 0.25));
      orbs.forEach((o, i) => {
        const a = t * 0.6 + (i / orbs.length) * Math.PI * 2;
        o.position.set(Math.cos(a) * 2.0, Math.sin(t * 1.3 + i) * 0.4 + 0.4, Math.sin(a) * 2.6);
      });
    },
  };
}

function dragon() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const jade = smooth('#4fb394', { roughness: 0.45 });
  const belly = smooth('#f4e09a');
  const gold = smooth('#e9bd52', { metalness: 0.35, roughness: 0.35 });
  const mane = smooth('#f27d4c');
  const segs = [];
  const N = 20;
  for (let i = 0; i < N; i++) {
    const r = 0.38 * (1 - i / (N + 3)) + 0.05;
    const s = new THREE.Group();
    part(S(r, 18, 14), jade, 0, 0, 0, s);
    part(S(r * 0.8, 14, 10), belly, 0, -r * 0.32, 0, s, 1, 0.62, 1);
    const tuft = mesh(new THREE.ConeGeometry(r * 0.3, r * (i % 2 ? 0.75 : 1.05), 10), mane, 0, r * 0.95, 0, s);
    tuft.rotation.x = -0.45;
    if (i === 3 || i === 11) {
      for (const sd of [-1, 1]) {
        const leg = mesh(new THREE.CapsuleGeometry(r * 0.26, r * 0.5, 4, 8), jade, sd * r * 0.85, -r * 0.6, 0, s);
        leg.rotation.z = sd * 0.5;
        part(S(r * 0.3, 10, 8), gold, sd * r * 1.05, -r * 1.05, 0.04, s, 1, 0.7, 1.2);
      }
    }
    if (i === N - 1) {
      for (let k = 0; k < 3; k++) mesh(new THREE.ConeGeometry(0.06, 0.34, 10), mane, 0, (k - 1) * 0.08, -0.16, s).rotation.x = -Math.PI / 2 + (k - 1) * 0.5;
    }
    body.add(s);
    segs.push(s);
  }
  const head = new THREE.Group();
  body.add(head);
  part(S(0.43, 26, 18), jade, 0, 0, 0, head, 1, 0.92, 1.08);
  part(S(0.27, 20, 14), jade, 0, -0.07, 0.4, head, 0.98, 0.66, 1.1);
  part(S(0.24, 18, 12), belly, 0, -0.16, 0.36, head, 0.9, 0.5, 1.05);
  for (const s of [-1, 1]) {
    part(S(0.03, 8, 6), EYE, s * 0.08, -0.02, 0.68, head).userData.noOutline = true;
    const horn = new THREE.Group();
    horn.position.set(s * 0.2, 0.3, -0.08);
    horn.rotation.set(-0.5, 0, -s * 0.35);
    head.add(horn);
    mesh(new THREE.ConeGeometry(0.055, 0.5, 12), gold, 0, 0.25, 0, horn);
    const tine = mesh(new THREE.ConeGeometry(0.035, 0.22, 10), gold, s * 0.07, 0.24, 0.03, horn);
    tine.rotation.z = -s * 0.9;
    const tine2 = mesh(new THREE.ConeGeometry(0.03, 0.16, 10), gold, -s * 0.04, 0.36, -0.03, horn);
    tine2.rotation.z = s * 0.7;
    const ear = fin(jade, 0.26, 0.2, head, s * 0.36, 0.08, -0.08);
    ear.rotation.set(0, s > 0 ? -0.5 : Math.PI + 0.5, s * 0.3);
    for (let k = 0; k < 3; k++) {
      const m = mesh(new THREE.ConeGeometry(0.07, 0.3, 10), mane, s * 0.26, 0.12 - k * 0.13, -0.3 - k * 0.04, head);
      m.rotation.set(-1.2, 0, s * 0.8);
    }
    const brow = part(S(0.07, 10, 8), smooth('#2f7f66'), s * 0.19, 0.25, 0.35, head, 1.5, 0.3, 0.5);
    brow.rotation.z = s * 0.45;
    brow.userData.noOutline = true;
  }
  const whiskers = [-1, 1].map((s) => {
    const c = chain(head, 5, 0.02, 0.15, gold, s * 0.2, -0.08, 0.6);
    c.root.rotation.set(-1.0, 0, s * 1.2);
    c.s = s;
    return c;
  });
  const face = addFace(head, { y: 0.12, z: 0.38, spread: 0.19, eye: 0.075, mouthY: -0.27, tilt: -0.12 });
  face.mouth.position.z += 0.24;
  const pearlMat = glowMat('#e6fff6', '#9ff0d8', 2.6, 1);
  const pearl = part(S(0.17, 20, 14), pearlMat, 0, 0, 0, root);
  pearl.userData.noOutline = true;
  const pHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTexture(), color: '#a8ffe6', transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending }));
  pHalo.scale.setScalar(1.1);
  pearl.add(pHalo);
  root.scale.setScalar(1.3);
  const tmp = new THREE.Vector3();
  return {
    root, body, face, hover: 0, big: true,
    update(t) {
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const u = i * 0.3;
        pts.push(new THREE.Vector3(Math.sin(t * 1.6 - i * 0.42) * 0.5, Math.sin(t * 2.1 - i * 0.5) * 0.35, 1.6 - u));
      }
      head.position.copy(pts[0]);
      tmp.copy(pts[0]).sub(pts[1]).normalize();
      head.lookAt(head.position.clone().add(tmp));
      for (let i = 0; i < N; i++) {
        segs[i].position.copy(pts[i + 1]);
        segs[i].lookAt(pts[i]);
      }
      whiskers.forEach((c) => c.segs.forEach((s, j) => {
        s.rotation.x = Math.sin(t * 3 + j * 0.9) * 0.25;
        s.rotation.z = c.s * Math.cos(t * 2.2 + j) * 0.2;
      }));
      pearl.position.set(Math.sin(t * 1.2) * 0.4, 1.2 + Math.sin(t * 2) * 0.15, 2.2);
    },
  };
}

const BUILDERS = { jelly, puffer, hermit, seahorse, octo, angler, seabunny, whale, dragon };

const RIM = new THREE.Color('#fff4dc');
function addRim(mat) {
  if (mat.userData.rim) return;
  mat.userData.rim = true;
  if (mat.color.getHSL({}).l < 0.15) return;
  const strength = mat.transparent ? 0.5 : 0.3;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uRim = { value: RIM.clone().multiplyScalar(strength) };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uRim;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float rimF = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        totalEmissiveRadiance += uRim * pow(rimF, 2.6);`);
  };
  mat.customProgramCacheKey = () => `rim${strength}`;
  mat.needsUpdate = true;
}

export function makeYokai(model) {
  const m = BUILDERS[model]();
  m.root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = !o.material.transparent;
    if (o.material.isMeshStandardMaterial) addRim(o.material);
  });
  addOutline(m.root, m.big ? 0.016 : 0.02);
  const base = m.update;
  const seed = Math.random() * 10;
  m.update = (t, ctx = {}) => {
    base(t, ctx);
    const k = (t * 0.31 + seed) % 1;
    const lid = k > 0.955 ? 0.12 : 1;
    for (const e of m.face.eyes) e.scale.y = lid;
  };
  return m;
}
