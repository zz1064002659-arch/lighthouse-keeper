import * as THREE from 'three';
import { std, mesh } from '../util.js';
import { glow } from '../world/props.js';

const sphere = (r, w = 14, h = 10) => new THREE.SphereGeometry(r, Math.max(w, 20), Math.max(h, 14));

const RIM = new THREE.Color('#fff4dc');

function addRim(mat) {
  if (mat.userData.rim) return;
  mat.userData.rim = true;
  mat.flatShading = false;
  mat.needsUpdate = true;
  const hsl = mat.color.getHSL({});
  if (hsl.l < 0.15) return;
  const strength = mat.transparent ? 0.5 : 0.32;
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

export function addFace(parent, { y = 0, z = 0.4, spread = 0.13, eye = 0.055, blush = true, mouthY = -0.085, scale = 1 } = {}) {
  const g = new THREE.Group();
  g.position.set(0, y, z);
  g.scale.setScalar(scale);
  parent.add(g);
  const eyeMat = std('#1b1820', { roughness: 0.3, flatShading: false });
  const hi = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const blushMat = new THREE.MeshBasicMaterial({ color: '#ff9db0', transparent: true, opacity: 0.75 });
  const eyes = [];
  for (const s of [-1, 1]) {
    const e = mesh(sphere(eye, 10, 8), eyeMat, s * spread, 0, 0, g);
    e.scale.z = 0.6;
    e.castShadow = false;
    eyes.push(e);
    mesh(sphere(eye * 0.36, 6, 6), hi, s * spread + eye * 0.3, eye * 0.35, eye * 0.5, g).castShadow = false;
    if (blush) {
      const b = mesh(sphere(eye * 0.95, 8, 6), blushMat, s * (spread + eye * 1.7), -eye * 1.3, -0.012, g);
      b.scale.set(1, 0.55, 0.3);
      b.castShadow = false;
    }
  }
  const mouth = mesh(sphere(eye * 0.7, 8, 6), std('#5a2030'), 0, mouthY, 0, g);
  mouth.scale.set(1.2, 0.45, 0.4);
  mouth.castShadow = false;
  return { mouth, eyes };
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
    const r = radius * (1 - j / (count + 1));
    mesh(new THREE.CapsuleGeometry(r, len * 0.7, 3, 6), mat, 0, -len / 2, 0, s);
    segs.push(s);
    p = s;
  }
  return { root, segs };
}

function jelly() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const mat = new THREE.MeshStandardMaterial({
    color: '#a9dcff', transparent: true, opacity: 0.85, emissive: '#5fb8ff', emissiveIntensity: 0.35,
    roughness: 0.25, side: THREE.DoubleSide,
  });
  const bell = mesh(new THREE.SphereGeometry(0.5, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), mat, 0, 0, 0, body);
  bell.scale.y = 0.9;
  glow(mat, 1.0, 0.35);
  const core = mesh(sphere(0.2), new THREE.MeshStandardMaterial({ color: '#eaf8ff', emissive: '#a6e4ff', emissiveIntensity: 0.6 }), 0, 0.12, 0, body);
  core.castShadow = false;
  const face = addFace(body, { y: 0.14, z: 0.44, spread: 0.14 });
  const tents = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    tents.push(chain(body, 4, 0.04, 0.17, mat, Math.cos(a) * 0.3, -0.07, Math.sin(a) * 0.3));
  }
  return {
    root, body, face, hover: 0.2,
    update(t) {
      const p = 1 + Math.sin(t * 3) * 0.06;
      bell.scale.set(p, 0.9 / p, p);
      tents.forEach((c, i) => c.segs.forEach((s, j) => {
        s.rotation.x = Math.sin(t * 3 + i + j * 0.7) * 0.28;
        s.rotation.z = Math.cos(t * 2.4 + i * 1.3 + j) * 0.22;
      }));
    },
  };
}

function puffer() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = std('#f2cf6a', { flatShading: false, roughness: 0.6 });
  const belly = std('#fff3cf', { flatShading: false });
  const ball = mesh(sphere(0.45, 16, 12), skin, 0, 0, 0, body);
  mesh(sphere(0.36, 14, 10), belly, 0, -0.14, 0.14, body).scale.set(1, 0.7, 1);
  const spikeMat = std('#d9a441');
  for (let i = 0; i < 16; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 16);
    const th = Math.PI * (1 + Math.sqrt(5)) * i;
    const n = new THREE.Vector3(Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th));
    if (n.z > 0.55) continue;
    const s = mesh(new THREE.ConeGeometry(0.05, 0.16, 14), spikeMat, n.x * 0.45, n.y * 0.45, n.z * 0.45, ball);
    s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
  }
  for (let i = 0; i < 5; i++) {
    const sp = mesh(sphere(0.045, 6, 5), std('#9a6a2c'), Math.cos(i * 1.7) * 0.3, 0.25 + (i % 2) * 0.08, -0.1 - i * 0.04, body);
    sp.castShadow = false;
  }
  const finMat = std('#f0a84a');
  const fins = [-1, 1].map((s) => {
    const p = new THREE.Group();
    p.position.set(s * 0.42, 0, 0.05);
    body.add(p);
    const f = mesh(new THREE.ConeGeometry(0.14, 0.3, 14), finMat, s * 0.12, 0, 0, p);
    f.rotation.z = -s * Math.PI / 2;
    f.scale.z = 0.3;
    return p;
  });
  const tail = mesh(new THREE.ConeGeometry(0.18, 0.3, 14), finMat, 0, 0, -0.55, body);
  tail.rotation.x = Math.PI / 2;
  tail.scale.x = 0.3;
  const face = addFace(body, { y: 0.06, z: 0.43, spread: 0.15, eye: 0.065 });
  return {
    root, body, face, hover: 0.15,
    update(t, ctx) {
      fins.forEach((f, i) => (f.rotation.y = Math.sin(t * 12 + i * 3) * 0.6));
      tail.rotation.y = Math.sin(t * 8) * 0.4;
      const puff = ctx.eating ? 1.12 + Math.sin(t * 10) * 0.04 : 1 + Math.sin(t * 2) * 0.03;
      ball.scale.setScalar(puff);
    },
  };
}

function hermit() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const shellMat = std('#f2a9bf');
  const stripe = std('#d97b9c');
  const shell = new THREE.Group();
  shell.position.set(0, 0.12, -0.12);
  body.add(shell);
  for (let i = 0; i < 4; i++) {
    const r = 0.36 - i * 0.075;
    mesh(sphere(r, 12, 10), i % 2 ? stripe : shellMat, Math.sin(i * 1.4) * 0.06, i * 0.15, -i * 0.05, shell);
  }
  const red = std('#e5634b');
  mesh(sphere(0.27, 12, 10), red, 0, -0.08, 0.2, body).scale.set(1.15, 0.8, 1);
  const stalks = [-1, 1].map((s) => {
    const p = new THREE.Group();
    p.position.set(s * 0.1, 0.05, 0.36);
    body.add(p);
    mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.22, 5), red, 0, 0.11, 0, p);
    mesh(sphere(0.06, 8, 6), std('#1b1820'), 0, 0.24, 0.01, p);
    mesh(sphere(0.022, 6, 5), new THREE.MeshBasicMaterial({ color: '#fff' }), 0.02, 0.26, 0.05, p);
    return p;
  });
  const claws = [-1, 1].map((s) => {
    const c = mesh(sphere(0.1, 8, 6), red, s * 0.27, -0.12, 0.33, body);
    c.scale.set(1, 0.8, 1.3);
    return c;
  });
  const gemMat = new THREE.MeshStandardMaterial({ color: '#ffe28a', emissive: '#ffc94a', emissiveIntensity: 1.3, roughness: 0.2 });
  const gem = mesh(new THREE.OctahedronGeometry(0.13, 0), gemMat, 0, 0.82, -0.2, body);
  const face = { mouth: mesh(sphere(0.04, 6, 5), std('#5a2030'), 0, -0.04, 0.46, body), eyes: [] };
  face.mouth.scale.set(1.3, 0.5, 0.5);
  return {
    root, body, face, hover: 0.1, gem,
    update(t) {
      stalks.forEach((p, i) => (p.rotation.z = Math.sin(t * 3 + i * 2) * 0.2));
      claws.forEach((c, i) => (c.rotation.x = Math.sin(t * 5 + i) * 0.3));
      gem.rotation.y = t * 2;
      gem.position.y = 0.82 + Math.sin(t * 3) * 0.05;
    },
  };
}

function seahorse() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const mat = new THREE.MeshStandardMaterial({ color: '#73dccb', emissive: '#3fbfa8', emissiveIntensity: 0.3, roughness: 0.5 });
  glow(mat, 0.9, 0.3);
  const pts = [
    [0, 0.34, 0], [0.06, 0.18, 0.02], [0.02, 0.0, 0.0], [-0.08, -0.16, 0], [-0.03, -0.32, 0],
    [0.09, -0.4, 0], [0.12, -0.52, 0], [0.03, -0.6, 0], [-0.04, -0.54, 0],
  ].map((p) => new THREE.Vector3(...p));
  const curve = new THREE.CatmullRomCurve3(pts);
  const tubeGeo = new THREE.TubeGeometry(curve, 40, 0.1, 8, false);
  const pos = tubeGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const t = Math.floor(i / 9) / 40;
    const k = 1.25 - t * 0.85;
    const c = curve.getPointAt(Math.min(t, 1));
    pos.setX(i, c.x + (pos.getX(i) - c.x) * k);
    pos.setZ(i, c.z + (pos.getZ(i) - c.z) * k);
  }
  tubeGeo.computeVertexNormals();
  mesh(tubeGeo, mat, 0, 0, 0, body);
  const head = mesh(sphere(0.17, 14, 10), mat, 0.02, 0.42, 0.02, body);
  const snout = mesh(new THREE.CylinderGeometry(0.035, 0.06, 0.2, 6), mat, 0.0, 0.4, 0.2, body);
  snout.rotation.x = Math.PI / 2;
  const finMat = new THREE.MeshStandardMaterial({ color: '#fff2a8', transparent: true, opacity: 0.8, side: THREE.DoubleSide, emissive: '#ffe07a', emissiveIntensity: 0.4 });
  const fin = mesh(new THREE.CircleGeometry(0.15, 8, 0, Math.PI), finMat, 0, 0.08, -0.1, body);
  fin.rotation.y = Math.PI / 2;
  const crown = mesh(new THREE.ConeGeometry(0.05, 0.14, 14), std('#ffd86a'), 0, 0.6, -0.02, body);
  const face = addFace(body, { y: 0.44, z: 0.15, spread: 0.1, eye: 0.045, mouthY: -0.06 });
  return {
    root, body, face, hover: 0.55,
    update(t) {
      fin.rotation.z = Math.sin(t * 14) * 0.25;
      body.rotation.z = Math.sin(t * 1.5) * 0.08;
      crown.rotation.y = t;
      head.rotation.x = Math.sin(t * 2) * 0.05;
    },
  };
}

function octo() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = std('#ec8f6e', { flatShading: false, roughness: 0.6 });
  const head = mesh(sphere(0.4, 16, 12), skin, 0, 0.18, 0, body);
  head.scale.y = 1.12;
  const tents = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    const c = chain(body, 4, 0.07, 0.13, skin, Math.cos(a) * 0.25, -0.12, Math.sin(a) * 0.25);
    c.root.rotation.set(Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9);
    tents.push(c);
  }
  const hat = mesh(new THREE.ConeGeometry(0.42, 0.18, 12), std('#d9b46a'), 0, 0.68, 0, body);
  hat.rotation.z = 0.15;
  const beads = mesh(new THREE.TorusGeometry(0.3, 0.035, 6, 16), std('#7a3b2b'), 0, -0.06, 0.02, body);
  beads.rotation.x = Math.PI / 2 + 0.2;
  const face = addFace(body, { y: 0.15, z: 0.38, spread: 0.14, eye: 0.06 });
  return {
    root, body, face, hover: 0.35,
    update(t) {
      tents.forEach((c, i) => c.segs.forEach((s, j) => {
        s.rotation.x = Math.sin(t * 2.5 + i * 1.1 + j * 0.8) * 0.35;
      }));
      hat.rotation.y = Math.sin(t) * 0.2;
    },
  };
}

function angler() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = std('#40528f', { flatShading: false, roughness: 0.5 });
  mesh(sphere(0.44, 16, 12), skin, 0, 0, 0, body).scale.set(1, 0.92, 1.05);
  mesh(sphere(0.34, 14, 10), std('#7d8fc4', { flatShading: false }), 0, -0.15, 0.12, body).scale.set(1, 0.6, 1);
  const mouth = mesh(new THREE.SphereGeometry(0.2, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std('#2a1830'), 0, -0.08, 0.38, body);
  mouth.scale.set(1.2, 0.6, 0.5);
  for (let i = 0; i < 5; i++) {
    const tooth = mesh(new THREE.ConeGeometry(0.025, 0.07, 14), std('#ffffff'), -0.14 + i * 0.07, -0.08, 0.45, body);
    tooth.rotation.x = Math.PI;
  }
  const stalkCurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0.38, 0.05), new THREE.Vector3(0, 0.85, 0.2), new THREE.Vector3(0, 0.65, 0.62));
  mesh(new THREE.TubeGeometry(stalkCurve, 12, 0.025, 5), skin, 0, 0, 0, body);
  const bulbMat = new THREE.MeshStandardMaterial({ color: '#fff3b0', emissive: '#ffd86a', emissiveIntensity: 1.2 });
  glow(bulbMat, 3, 1.2);
  const bulb = mesh(sphere(0.09, 10, 8), bulbMat, 0, 0.62, 0.64, body);
  bulb.castShadow = false;
  const fins = [-1, 1].map((s) => {
    const f = mesh(new THREE.ConeGeometry(0.13, 0.28, 14), std('#5a6db0'), s * 0.45, 0, 0, body);
    f.rotation.z = -s * Math.PI / 2;
    f.scale.z = 0.3;
    return f;
  });
  const face = addFace(body, { y: 0.16, z: 0.38, spread: 0.16, eye: 0.07, blush: false, mouthY: -0.5 });
  face.mouth.visible = false;
  face.mouth = mouth;
  return {
    root, body, face, hover: 0.2,
    update(t) {
      bulb.position.y = 0.62 + Math.sin(t * 3) * 0.03;
      fins.forEach((f, i) => (f.rotation.y = Math.sin(t * 9 + i * 3) * 0.5));
    },
  };
}

function seabunny() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const fur = std('#fbf7f0', { flatShading: false, roughness: 1 });
  const b = mesh(new THREE.CapsuleGeometry(0.3, 0.35, 6, 12), fur, 0, 0, 0, body);
  b.rotation.x = Math.PI / 2;
  b.scale.set(1, 1, 0.85);
  for (let i = 0; i < 12; i++) {
    const a = i * 2.3;
    const d = mesh(sphere(0.03, 6, 5), std('#2a2a2a'), Math.cos(a) * 0.26, 0.12 + Math.sin(i) * 0.1, -0.25 + (i / 12) * 0.5, body);
    d.castShadow = false;
  }
  const ears = [-1, 1].map((s) => {
    const p = new THREE.Group();
    p.position.set(s * 0.12, 0.25, 0.25);
    body.add(p);
    mesh(new THREE.CapsuleGeometry(0.05, 0.16, 4, 6), fur, 0, 0.1, 0, p);
    mesh(sphere(0.05, 6, 5), std('#2a2a2a'), 0, 0.22, 0, p);
    return p;
  });
  const gillMat = std('#f6a04d');
  for (let i = 0; i < 5; i++) {
    const g = mesh(new THREE.ConeGeometry(0.03, 0.12, 14), gillMat, Math.cos(i * 1.25) * 0.08, 0.28, -0.32 + Math.sin(i * 1.25) * 0.06, body);
    g.rotation.x = -0.4;
  }
  const face = addFace(body, { y: 0.04, z: 0.5, spread: 0.11, eye: 0.05 });
  return {
    root, body, face, hover: 0.25,
    update(t) {
      ears.forEach((p, i) => (p.rotation.z = (i ? -1 : 1) * (0.2 + Math.sin(t * 2.5 + i) * 0.12)));
      body.scale.set(1 + Math.sin(t * 2) * 0.03, 1 - Math.sin(t * 2) * 0.03, 1);
    },
  };
}

function whale() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = std('#f3efe6', { flatShading: false, roughness: 0.55 });
  const markMat = std('#c8402f', { flatShading: false });
  const torso = mesh(sphere(1, 24, 16), skin, 0, 0, 0, body);
  torso.scale.set(1.15, 0.9, 1.9);
  mesh(sphere(0.86, 20, 14), std('#dcd6ca', { flatShading: false }), 0, -0.3, 0.3, body).scale.set(1.0, 0.6, 1.6);
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.1, -1.7);
  body.add(tailPivot);
  mesh(new THREE.CylinderGeometry(0.22, 0.5, 1.1, 10), skin, 0, 0, -0.45, tailPivot).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) {
    const lobe = mesh(sphere(0.5, 20, 12), skin, s * 0.42, 0, -1.1, tailPivot);
    lobe.scale.set(1, 0.1, 0.5);
    lobe.rotation.y = s * 0.35;
  }
  const fins = [-1, 1].map((s) => {
    const f = mesh(sphere(0.45, 18, 12), skin, s * 1.15, -0.35, 0.5, body);
    f.scale.set(1, 0.12, 0.5);
    f.rotation.z = s * 0.4;
    return f;
  });
  const mask = new THREE.Group();
  mask.position.set(0, 0.15, 1.62);
  body.add(mask);
  for (const s of [-1, 1]) {
    const eye = mesh(sphere(0.11, 10, 8), std('#1b1820'), s * 0.36, 0.1, 0.12, mask);
    eye.scale.set(1.6, 0.45, 0.5);
    const m = mesh(new THREE.ConeGeometry(0.09, 0.4, 14), markMat, s * 0.36, 0.38, 0.06, mask);
    m.rotation.z = s * 0.3;
    m.scale.z = 0.3;
    const c = mesh(sphere(0.12, 10, 8), markMat, s * 0.55, -0.18, 0.02, mask);
    c.scale.set(1, 0.5, 0.3);
  }
  const brow = mesh(new THREE.TorusGeometry(0.55, 0.04, 6, 20, Math.PI), markMat, 0, 0.42, -0.1, mask);
  brow.rotation.x = -0.3;
  const mouthMesh = mesh(sphere(0.1, 10, 8), std('#5a2030'), 0, -0.25, 0.1, mask);
  mouthMesh.scale.set(2.2, 0.4, 0.5);
  const orbMat = new THREE.MeshStandardMaterial({ color: '#fff6dc', emissive: '#ffe2a0', emissiveIntensity: 0.6, transparent: true, opacity: 0.8 });
  glow(orbMat, 2, 0.6);
  const orbs = [];
  for (let i = 0; i < 5; i++) {
    const o = mesh(sphere(0.12, 8, 6), orbMat, 0, 0, 0, root);
    o.castShadow = false;
    orbs.push(o);
  }
  root.scale.setScalar(1.25);
  return {
    root, body, face: { mouth: mouthMesh, eyes: [] }, hover: 0, big: true,
    update(t) {
      tailPivot.rotation.x = Math.sin(t * 1.4) * 0.25;
      fins.forEach((f, i) => (f.rotation.x = Math.sin(t * 1.4 + i) * 0.2));
      body.rotation.z = Math.sin(t * 0.7) * 0.05;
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
  const jade = std('#4fae8f', { flatShading: false, roughness: 0.45 });
  const belly = std('#f2dc8a', { flatShading: false });
  const gold = std('#e7b84a', { metalness: 0.4, roughness: 0.35 });
  const segs = [];
  const N = 18;
  for (let i = 0; i < N; i++) {
    const r = 0.38 * (1 - i / (N + 3)) + 0.05;
    const s = new THREE.Group();
    mesh(sphere(r, 12, 10), jade, 0, 0, 0, s);
    mesh(sphere(r * 0.75, 10, 8), belly, 0, -r * 0.35, 0, s).scale.set(1, 0.6, 1);
    if (i % 3 === 1) {
      const fin = mesh(new THREE.ConeGeometry(r * 0.35, r * 0.9, 14), gold, 0, r * 0.9, 0, s);
      fin.scale.z = 0.4;
    }
    body.add(s);
    segs.push(s);
  }
  const head = new THREE.Group();
  body.add(head);
  mesh(sphere(0.42, 14, 12), jade, 0, 0, 0, head).scale.set(1, 0.9, 1.1);
  mesh(sphere(0.26, 16, 12), jade, 0, -0.06, 0.4, head).scale.set(0.95, 0.62, 1.1);
  mesh(sphere(0.07, 6, 5), std('#2a2a2a'), -0.12, 0.02, 0.62, head);
  mesh(sphere(0.07, 6, 5), std('#2a2a2a'), 0.12, 0.02, 0.62, head);
  for (const s of [-1, 1]) {
    const horn = mesh(new THREE.ConeGeometry(0.06, 0.45, 14), gold, s * 0.2, 0.42, -0.1, head);
    horn.rotation.set(-0.5, 0, -s * 0.3);
    const wh = new THREE.Group();
    wh.position.set(s * 0.2, -0.08, 0.55);
    head.add(wh);
    const w = mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.7, 8), gold, s * 0.3, -0.05, 0, wh);
    w.rotation.z = s * 1.3;
    for (let k = 0; k < 3; k++) {
      const mane = mesh(new THREE.ConeGeometry(0.07, 0.28, 14), std('#f07b4a'), s * 0.22, 0.12 - k * 0.12, -0.32 - k * 0.05, head);
      mane.rotation.set(-1.2, 0, s * 0.8);
    }
  }
  const face = addFace(head, { y: 0.12, z: 0.36, spread: 0.18, eye: 0.075, mouthY: -0.24 });
  const pearlMat = new THREE.MeshStandardMaterial({ color: '#e6fff6', emissive: '#9ff0d8', emissiveIntensity: 1 });
  glow(pearlMat, 2.5, 1);
  const pearl = mesh(sphere(0.16, 12, 10), pearlMat, 0, 0, 0, root);
  root.scale.setScalar(1.3);
  const tmp = new THREE.Vector3();
  return {
    root, body, face, hover: 0, big: true,
    update(t) {
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const u = i * 0.32;
        pts.push(new THREE.Vector3(Math.sin(t * 1.6 - i * 0.42) * 0.5, Math.sin(t * 2.1 - i * 0.5) * 0.35, 1.6 - u));
      }
      head.position.copy(pts[0]);
      tmp.copy(pts[0]).sub(pts[1]).normalize();
      head.lookAt(head.position.clone().add(tmp));
      for (let i = 0; i < N; i++) segs[i].position.copy(pts[i + 1]);
      pearl.position.set(Math.sin(t * 1.2) * 0.4, 1.2 + Math.sin(t * 2) * 0.15, 2.2);
    },
  };
}

const BUILDERS = { jelly, puffer, hermit, seahorse, octo, angler, seabunny, whale, dragon };

export function makeYokai(model) {
  const m = BUILDERS[model]();
  m.root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true;
    if (o.material.isMeshStandardMaterial) addRim(o.material);
  });
  return m;
}
