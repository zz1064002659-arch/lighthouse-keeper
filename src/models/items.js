import * as THREE from 'three';
import { std, mesh } from '../util.js';
import { glow } from '../world/props.js';
import { ITEMS, RECIPES } from '../data.js';

function fish(color, glowing = false) {
  const g = new THREE.Group();
  const mat = glowing
    ? new THREE.MeshStandardMaterial({ color, emissive: '#9fc8ff', emissiveIntensity: 0.8, flatShading: true })
    : std(color);
  const b = mesh(new THREE.SphereGeometry(0.18, 10, 8), mat, 0, 0.08, 0, g);
  b.scale.set(1.6, 0.6, 0.5);
  const t = mesh(new THREE.ConeGeometry(0.12, 0.18, 4), mat, -0.34, 0.08, 0, g);
  t.rotation.z = Math.PI / 2;
  t.scale.z = 0.3;
  mesh(new THREE.SphereGeometry(0.025, 5, 4), std('#111'), 0.2, 0.11, 0.07, g);
  g.rotation.x = Math.PI / 2 * 0.95;
  g.rotation.z = 0.2;
  return g;
}

const BUILDERS = {
  fish: () => fish(ITEMS.fish.color),
  moonfish: () => fish(ITEMS.moonfish.color, true),
  kelp: () => {
    const g = new THREE.Group();
    const m = std(ITEMS.kelp.color);
    for (let i = 0; i < 4; i++) {
      const r = mesh(new THREE.BoxGeometry(0.1, 0.02, 0.6), m, (i - 1.5) * 0.08, 0.03, 0, g);
      r.rotation.y = (i - 1.5) * 0.35;
    }
    return g;
  },
  clam: () => {
    const g = new THREE.Group();
    const m = std(ITEMS.clam.color);
    const a = mesh(new THREE.SphereGeometry(0.15, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), m, 0, 0.02, 0, g);
    a.scale.y = 0.5;
    const b = mesh(new THREE.SphereGeometry(0.15, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), std('#c9a37a'), 0.04, 0.05, -0.03, g);
    b.scale.y = 0.4;
    b.rotation.x = -0.5;
    return g;
  },
  shrimp: () => {
    const g = new THREE.Group();
    const m = std(ITEMS.shrimp.color);
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.2, 0.08, 0), new THREE.Vector3(0, 0.3, 0), new THREE.Vector3(0.2, 0.06, 0));
    mesh(new THREE.TubeGeometry(curve, 10, 0.07, 6), m, 0, 0, 0, g);
    return g;
  },
  grape: () => {
    const g = new THREE.Group();
    const m = std(ITEMS.grape.color, { flatShading: false, roughness: 0.3 });
    for (let i = 0; i < 9; i++) mesh(new THREE.SphereGeometry(0.06, 6, 5), m, Math.cos(i * 2.2) * 0.1, 0.06 + (i % 3) * 0.04, Math.sin(i * 2.2) * 0.1, g);
    return g;
  },
  snail: () => {
    const g = new THREE.Group();
    const c = mesh(new THREE.ConeGeometry(0.15, 0.4, 8), std(ITEMS.snail.color), 0, 0.12, 0, g);
    c.rotation.z = 1.3;
    return g;
  },
  wood: () => {
    const g = new THREE.Group();
    const l = mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.9, 6), std(ITEMS.wood.color), 0, 0.1, 0, g);
    l.rotation.z = Math.PI / 2;
    const k = mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.3, 5), std('#8a6a48'), 0.15, 0.16, 0.1, g);
    k.rotation.x = 1;
    return g;
  },
  iron: () => {
    const g = new THREE.Group();
    const m = std(ITEMS.iron.color, { metalness: 0.6, roughness: 0.5 });
    const gear = mesh(new THREE.TorusGeometry(0.16, 0.06, 4, 8), m, 0, 0.06, 0, g);
    gear.rotation.x = Math.PI / 2;
    mesh(new THREE.BoxGeometry(0.1, 0.1, 0.4), std('#8a5a3a', { metalness: 0.3 }), 0.12, 0.06, 0.1, g).rotation.y = 0.7;
    return g;
  },
  algae: () => {
    const g = new THREE.Group();
    const m = glow(new THREE.MeshStandardMaterial({ color: ITEMS.algae.color, emissive: '#5ff0c0', emissiveIntensity: 0.6, flatShading: true }), 2.2, 0.6);
    for (let i = 0; i < 5; i++) mesh(new THREE.IcosahedronGeometry(0.07, 0), m, Math.cos(i * 1.3) * 0.1, 0.06, Math.sin(i * 1.3) * 0.1, g);
    return g;
  },
  gift: () => {
    const g = new THREE.Group();
    const cloth = std('#d8617a');
    mesh(new THREE.BoxGeometry(0.4, 0.3, 0.4), cloth, 0, 0.15, 0, g);
    const knot = mesh(new THREE.SphereGeometry(0.1, 8, 6), cloth, 0, 0.34, 0, g);
    knot.scale.set(1.6, 0.7, 0.8);
    mesh(new THREE.BoxGeometry(0.25, 0.02, 0.15), std('#fff7e0'), 0.12, 0.31, 0.1, g).rotation.y = 0.5;
    return g;
  },
  crate: () => {
    const g = new THREE.Group();
    mesh(new THREE.BoxGeometry(0.5, 0.4, 0.4), std('#8f6a44'), 0, 0.2, 0, g);
    mesh(new THREE.BoxGeometry(0.52, 0.06, 0.42), std('#5a3e26'), 0, 0.3, 0, g);
    return g;
  },
};

const QUALITY_COLORS = [null, '#ffd36a', '#d79bff'];

export function makeTideItem(id, quality = 0) {
  const g = new THREE.Group();
  const model = (BUILDERS[id] || BUILDERS.crate)();
  g.add(model);
  if (quality > 0) {
    const beamMat = new THREE.MeshBasicMaterial({
      color: QUALITY_COLORS[quality], transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 2.4, 10, 1, true), beamMat);
    beam.position.y = 1.2;
    g.add(beam);
    g.userData.beam = beam;
  }
  return g;
}

export function makeDish(recipeId) {
  const r = RECIPES[recipeId];
  const g = new THREE.Group();
  mesh(new THREE.CylinderGeometry(0.2, 0.13, 0.1, 12), std('#f3ede0', { flatShading: false }), 0, 0.05, 0, g);
  mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.02, 12), std(r.color, { flatShading: false }), 0, 0.1, 0, g);
  if (recipeId === 'skewer') {
    const s = mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.4, 4), std('#e8d2a0'), 0, 0.14, 0, g);
    s.rotation.z = Math.PI / 2;
    for (let i = 0; i < 3; i++) mesh(new THREE.SphereGeometry(0.05, 6, 5), std('#b8743c'), -0.1 + i * 0.1, 0.14, 0, g);
  }
  return g;
}

// Building models; origin at cell center, ground at y=0.
export function makeBuilding(type) {
  const g = new THREE.Group();
  const wood = std('#8a5a36');
  const dark = std('#4a2f1e');
  if (type === 'table') {
    mesh(new THREE.BoxGeometry(1.05, 0.08, 0.75), wood, 0, 0.42, -0.15, g);
    for (const [x, z] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.15], [0.45, 0.15]]) mesh(new THREE.BoxGeometry(0.08, 0.4, 0.08), dark, x, 0.2, z, g);
    const cushion = mesh(new THREE.BoxGeometry(0.6, 0.12, 0.55), std('#c8402f', { flatShading: false }), 0, 0.08, 0.5, g);
    cushion.scale.set(1, 1, 1);
    mesh(new THREE.BoxGeometry(0.62, 0.02, 0.57), std('#e8c06a'), 0, 0.145, 0.5, g);
    g.userData.seatOffset = new THREE.Vector3(0, 0, 0.5);
    g.userData.dishOffset = new THREE.Vector3(0, 0.46, -0.05);
  } else if (type === 'lanternPost') {
    mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.3, 6), dark, 0, 1.15, 0, g);
    mesh(new THREE.BoxGeometry(0.7, 0.06, 0.06), dark, 0.3, 2.2, 0, g);
    const mat = glow(std('#e0533a', { emissive: '#ff6a3d', flatShading: false }), 2.4, 0.12);
    const l = mesh(new THREE.SphereGeometry(0.24, 12, 10), mat, 0.55, 1.85, 0, g);
    l.scale.y = 1.3;
    mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 8), std('#2a1c14'), 0.55, 2.17, 0, g);
    mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 8), std('#2a1c14'), 0.55, 1.53, 0, g);
    g.userData.swing = l;
  } else if (type === 'stoneLantern') {
    const s = std('#9a958c');
    mesh(new THREE.BoxGeometry(0.6, 0.15, 0.6), s, 0, 0.08, 0, g);
    mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.7, 6), s, 0, 0.5, 0, g);
    mesh(new THREE.BoxGeometry(0.5, 0.1, 0.5), s, 0, 0.9, 0, g);
    mesh(new THREE.BoxGeometry(0.36, 0.34, 0.36), glow(std('#ffe2a0', { emissive: '#ffb34d' }), 2, 0), 0, 1.12, 0, g);
    const roof = mesh(new THREE.ConeGeometry(0.48, 0.32, 4), s, 0, 1.45, 0, g);
    roof.rotation.y = Math.PI / 4;
    mesh(new THREE.SphereGeometry(0.07, 6, 5), s, 0, 1.66, 0, g);
  } else if (type === 'pine') {
    mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.32, 10), std('#4a6a8a'), 0, 0.16, 0, g);
    const trunk = mesh(new THREE.CylinderGeometry(0.04, 0.07, 0.6, 5), std('#6b4a32'), 0.05, 0.55, 0, g);
    trunk.rotation.z = -0.25;
    const leaf = std('#3f7a4a');
    [[0.15, 0.85, 0.32], [-0.1, 0.72, 0.26], [0.2, 0.62, 0.22]].forEach(([x, y, r]) => {
      const c = mesh(new THREE.SphereGeometry(r, 7, 5), leaf, x, y, 0, g);
      c.scale.y = 0.45;
    });
  } else if (type === 'chime') {
    mesh(new THREE.BoxGeometry(0.06, 1.6, 0.06), dark, -0.3, 0.8, 0, g);
    mesh(new THREE.BoxGeometry(0.06, 1.6, 0.06), dark, 0.3, 0.8, 0, g);
    mesh(new THREE.BoxGeometry(0.72, 0.06, 0.06), dark, 0, 1.6, 0, g);
    const bell = new THREE.Group();
    bell.position.set(0, 1.57, 0);
    g.add(bell);
    mesh(new THREE.SphereGeometry(0.12, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#cfeaff', transparent: true, opacity: 0.7, side: THREE.DoubleSide }), 0, -0.12, 0, bell);
    const strip = mesh(new THREE.PlaneGeometry(0.1, 0.35), std('#f2a9bf', { side: THREE.DoubleSide }), 0, -0.38, 0, bell);
    strip.castShadow = false;
    g.userData.swing = bell;
  }
  g.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  return g;
}
